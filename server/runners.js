'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn } = require('child_process');
const { instrumentCpp, instrumentC, parseTraceOutput } = require('./tracers/clang-tracer');

const TRACERS_DIR = path.join(__dirname, 'tracers');
const JAVA_RECORDER = fs.readFileSync(path.join(TRACERS_DIR, 'java-recorder.java'), 'utf8');
const PYTHON_TRACER_PATH = path.join(TRACERS_DIR, 'python-tracer.py');

const MAX_SOURCE_CHARS = 50000;
const EXEC_TIMEOUT_MS = 15000;
const MAX_RAW_OUTPUT = 2 * 1024 * 1024;

const VCVARS_CANDIDATES = [
  'C:\\Program Files (x86)\\Microsoft Visual Studio\\2022\\BuildTools\\VC\\Auxiliary\\Build\\vcvars64.bat',
  'C:\\Program Files (x86)\\Microsoft Visual Studio\\18\\BuildTools\\VC\\Auxiliary\\Build\\vcvars64.bat',
  'C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\VC\\Auxiliary\\Build\\vcvars64.bat',
  'C:\\Program Files\\Microsoft Visual Studio\\2022\\Professional\\VC\\Auxiliary\\Build\\vcvars64.bat',
  'C:\\Program Files\\Microsoft Visual Studio\\2022\\Enterprise\\VC\\Auxiliary\\Build\\vcvars64.bat',
];

let cachedMsvcEnvPromise = null;

function findVcvars() {
  for (const p of VCVARS_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function getMsvcEnv() {
  if (cachedMsvcEnvPromise) return cachedMsvcEnvPromise;
  cachedMsvcEnvPromise = new Promise((resolve, reject) => {
    const vcvars = findVcvars();
    if (!vcvars) {
      return reject(new Error('MSVC vcvars64.bat not found on this machine.'));
    }
    const child = spawn('cmd.exe', ['/d', '/s', '/c', `"call "${vcvars}" >nul && set"`], {
      windowsHide: true,
      windowsVerbatimArguments: true,
    });
    let out = '';
    let err = '';
    child.stdout.on('data', (d) => { out += d.toString(); });
    child.stderr.on('data', (d) => { err += d.toString(); });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code !== 0) {
        return reject(new Error('Failed to initialize MSVC environment: ' + (err || code)));
      }
      const env = {};
      for (const line of out.split(/\r?\n/)) {
        const eq = line.indexOf('=');
        if (eq > 0) env[line.slice(0, eq)] = line.slice(eq + 1);
      }
      resolve(env);
    });
  });
  cachedMsvcEnvPromise.catch(() => { cachedMsvcEnvPromise = null; });
  return cachedMsvcEnvPromise;
}

function warmMsvc() {
  if (findVcvars()) {
    getMsvcEnv()
      .then(() => console.log('MSVC environment ready.'))
      .catch((e) => console.warn('MSVC warm failed:', e.message));
  }
}

function runProcess(cmd, args, opts = {}) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    let settled = false;

    const child = spawn(cmd, args, {
      cwd: opts.cwd,
      env: opts.env || process.env,
      windowsHide: true,
    });

    const timer = setTimeout(() => {
      timedOut = true;
      try { child.kill('SIGKILL'); } catch {}
    }, opts.timeoutMs || EXEC_TIMEOUT_MS);

    child.stdout.on('data', (chunk) => {
      if (stdout.length < (opts.maxOutput || MAX_RAW_OUTPUT)) {
        stdout += chunk.toString('utf8');
      }
    });
    child.stderr.on('data', (chunk) => {
      if (stderr.length < 100000) stderr += chunk.toString('utf8');
    });

    if (opts.stdin !== undefined && opts.stdin !== null) {
      try { child.stdin.write(opts.stdin); child.stdin.end(); } catch {}
    } else {
      try { child.stdin.end(); } catch {}
    }

    const done = (code, err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        code: err ? -1 : (code ?? 0),
        stdout,
        stderr: err ? String(err.message || err) : stderr,
        timedOut,
        ms: Date.now() - t0,
      });
    };

    child.on('error', (err) => done(-1, err));
    child.on('close', (code) => done(code));
  });
}

function makeTempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function cleanupDir(dir) {
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
}

async function runJava(body) {
  const source = String(body.source || '');
  const input = String(body.input || '');
  const mainClass = String(body.mainClass || 'Main').replace(/[^\w.$]/g, '') || 'Main';

  if (source.length > MAX_SOURCE_CHARS + 30000 || input.length > MAX_SOURCE_CHARS) {
    return { ok: false, stdout: '', stderr: 'Source or input too large.', error: 'Source or input too large.', exitCode: 1 };
  }

  const parts = mainClass.split('.');
  const simpleName = parts[parts.length - 1] || 'Main';
  const pkgPath = parts.length > 1 ? path.join(...parts.slice(0, -1)) : '';
  const dir = makeTempDir('codelens-java-');

  try {
    const srcDir = pkgPath ? path.join(dir, pkgPath) : dir;
    fs.mkdirSync(srcDir, { recursive: true });
    const srcFile = path.join(srcDir, simpleName + '.java');
    fs.writeFileSync(srcFile, source, 'utf8');

    const compile = await runProcess('javac', ['-encoding', 'UTF-8', '-d', dir, srcFile], {
      cwd: dir,
      timeoutMs: EXEC_TIMEOUT_MS,
    });
    if (compile.timedOut) {
      return { ok: false, stdout: '', stderr: 'Compilation timed out.', error: 'Compilation timed out.', exitCode: 1, compileMs: compile.ms };
    }
    if (compile.code !== 0) {
      const msg = (compile.stderr || compile.stdout || 'Compilation failed')
        .replaceAll(dir + path.sep, '')
        .replaceAll(srcFile, simpleName + '.java')
        .trim();
      return { ok: false, stdout: '', stderr: msg, error: msg, exitCode: compile.code || 1, compileMs: compile.ms };
    }

    const run = await runProcess('java', ['-Xmx256m', '-Dfile.encoding=UTF-8', '-cp', dir, mainClass], {
      cwd: dir,
      stdin: input,
      timeoutMs: EXEC_TIMEOUT_MS,
    });
    if (run.timedOut) {
      return { ok: false, stdout: run.stdout, stderr: 'Stopped after 15 seconds. Check your loops and input.', error: 'Stopped after 15 seconds. Check your loops and input.', exitCode: 1, compileMs: compile.ms, runMs: run.ms };
    }
    const errText = (run.stderr || '').trim();
    return {
      ok: run.code === 0,
      stdout: run.stdout,
      stderr: errText,
      output: run.stdout,
      error: errText,
      exitCode: run.code,
      compileMs: compile.ms,
      runMs: run.ms,
    };
  } finally {
    cleanupDir(dir);
  }
}

const PYTHON_BIN = process.platform === 'win32' ? 'python' : 'python3';
const IS_WIN = process.platform === 'win32';

async function runPython(body) {
  const source = String(body.source || '');
  const input = String(body.input || '');
  const trace = !!body.trace;

  if (source.length > MAX_SOURCE_CHARS || input.length > MAX_SOURCE_CHARS) {
    return { output: '', frames: [], error: 'Limit code and input to 50,000 characters each.', limited: false, warning: '' };
  }

  const run = await runProcess(PYTHON_BIN, [PYTHON_TRACER_PATH], {
    stdin: JSON.stringify({ source, input, trace }),
    timeoutMs: EXEC_TIMEOUT_MS,
  });

  if (run.timedOut) {
    return { output: '', frames: [], error: 'Stopped after 15 seconds. Check your loops and input.', limited: false, warning: '' };
  }
  if (run.code !== 0 && !run.stdout.trim()) {
    return { output: '', frames: [], error: run.stderr.trim() || 'Python execution failed.', limited: false, warning: '' };
  }
  try {
    return JSON.parse(run.stdout);
  } catch {
    return { output: '', frames: [], error: (run.stderr || run.stdout || 'Invalid tracer output.').trim().slice(0, 4000), limited: false, warning: '' };
  }
}

async function compileAndRunNative(dir, srcFile, exeFile, isCpp, input, env) {
  const compiler = IS_WIN ? 'cl.exe' : (isCpp ? 'g++' : 'gcc');
  const args = IS_WIN
    ? (isCpp
      ? ['/nologo', '/std:c++17', '/EHsc', '/utf-8', '/O1', `/Fe:${exeFile}`, srcFile]
      : ['/nologo', '/std:c11', '/utf-8', '/O1', `/Fe:${exeFile}`, srcFile])
    : (isCpp
      ? ['-std=c++17', '-O1', '-o', exeFile, srcFile]
      : ['-std=c11', '-O1', '-o', exeFile, srcFile]);

  const compile = await runProcess(compiler, args, { cwd: dir, env: IS_WIN ? env : process.env, timeoutMs: EXEC_TIMEOUT_MS });
  if (compile.timedOut) {
    return { stage: 'compile', ok: false, error: 'Compilation timed out.', stdout: '', stderr: '', ms: compile.ms };
  }
  if (compile.code !== 0) {
    const rawErr = (compile.stderr + '\n' + compile.stdout)
      .replaceAll(dir + path.sep, '')
      .replaceAll(srcFile, isCpp ? 'main.cpp' : 'main.c')
      .split(/\r?\n/)
      .filter((l) => l.trim() && !/^(?:main\.(?:cpp|c)|Generating Code)/i.test(l.trim()))
      .join('\n')
      .trim();
    return { stage: 'compile', ok: false, error: rawErr || 'Compilation failed.', stdout: '', stderr: rawErr, ms: compile.ms };
  }

  const run = await runProcess(exeFile, [], { cwd: dir, env: IS_WIN ? env : process.env, stdin: input, timeoutMs: EXEC_TIMEOUT_MS });
  if (run.timedOut) {
    return { stage: 'run', ok: false, stdout: run.stdout, stderr: 'Stopped after 15 seconds. Check your loops and input.', error: 'Stopped after 15 seconds. Check your loops and input.', ms: run.ms };
  }
  return { stage: 'run', ok: run.code === 0, stdout: run.stdout, stderr: run.stderr.trim(), error: run.stderr.trim(), code: run.code, ms: run.ms };
}

async function runNative(lang, body) {
  const isCpp = lang === 'cpp';
  const source = String(body.source || '');
  const input = String(body.input || '');
  const token = String(body.token || '@@codelens@@');
  const trace = !!body.trace;

  if (source.length > MAX_SOURCE_CHARS || input.length > MAX_SOURCE_CHARS) {
    return { output: '', frames: [], error: 'Limit code and input to 50,000 characters each.', limited: false, warning: '' };
  }

  let env = process.env;
  if (IS_WIN) {
    try { env = await getMsvcEnv(); } catch (err) {
      return { output: '', frames: [], error: err.message, limited: false, warning: '' };
    }
  }

  const dir = makeTempDir(`codelens-${lang}-`);
  const ext = isCpp ? '.cpp' : '.c';
  const plainSrc = path.join(dir, 'main' + ext);
  const plainExe = path.join(dir, 'plain.exe');

  try {
    fs.writeFileSync(plainSrc, source, 'utf8');

    if (trace) {
      const inst = isCpp ? instrumentCpp(source, token) : instrumentC(source, token);
      fs.writeFileSync(path.join(dir, inst.headerName), inst.headerContent, 'utf8');
      const tracedSrc = path.join(dir, 'traced' + ext);
      const tracedExe = path.join(dir, 'traced.exe');
      fs.writeFileSync(tracedSrc, inst.source, 'utf8');

      const tracedRes = await compileAndRunNative(dir, tracedSrc, tracedExe, isCpp, input, env);
      if (tracedRes.stage === 'run') {
        const parsed = parseTraceOutput(tracedRes.stdout, token);
        const warning = parsed.limited ? 'Trace limit reached. The console still shows the final output at the last step.' : '';
        const err = tracedRes.error || (!tracedRes.ok ? `Process exited with code ${tracedRes.code}.` : '');
        return {
          output: parsed.output.slice(0, 50000),
          frames: parsed.frames,
          error: err.slice(0, 5000),
          limited: parsed.limited,
          warning,
          runMs: tracedRes.ms,
        };
      }

      const fallback = await compileAndRunNative(dir, plainSrc, plainExe, isCpp, input, env);
      return {
        output: (fallback.stdout || '').slice(0, 50000),
        frames: [],
        error: (fallback.error || '').slice(0, 5000),
        limited: false,
        warning: fallback.stage === 'run' && fallback.ok
          ? 'This program ran without a trace. Some ' + (isCpp ? 'C++' : 'C') + ' syntax cannot be instrumented.'
          : '',
        runMs: fallback.ms,
      };
    }

    const plainRes = await compileAndRunNative(dir, plainSrc, plainExe, isCpp, input, env);
    return {
      output: (plainRes.stdout || '').slice(0, 50000),
      frames: [],
      error: (plainRes.error || '').slice(0, 5000),
      limited: false,
      warning: '',
      runMs: plainRes.ms,
    };
  } finally {
    cleanupDir(dir);
  }
}

module.exports = {
  JAVA_RECORDER,
  hasMsvc: () => !!findVcvars(),
  warmMsvc,
  runJava,
  runPython,
  runNative,
};
