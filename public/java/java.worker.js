/* CodeLens Local Java Worker (runs against JDK 17 via /api/execute/java) */
let apiOrigin = '';

self.onmessage = async (event) => {
  const msg = event.data || {};
  if (msg.cmd === 'init') {
    try {
      const base = new URL(msg.baseUrl || self.location.href);
      apiOrigin = base.origin;
      self.postMessage({ type: 'progress', stage: 'ready', detail: 'JDK 17 ready' });
      self.postMessage({ type: 'initialized', initMs: 1 });
    } catch (err) {
      self.postMessage({ type: 'init-error', error: String(err && err.message || err) });
    }
    return;
  }

  if (msg.cmd === 'run') {
    try {
      self.postMessage({ type: 'progress', stage: 'compile', detail: 'Compiling with JDK 17' });
      const res = await fetch(apiOrigin + '/api/execute/java', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: msg.source || '',
          input: msg.input || '',
          mainClass: msg.mainClass || 'Main',
        }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || ('HTTP ' + res.status));
      }
      const data = await res.json();
      self.postMessage({
        type: 'result',
        ok: !!data.ok,
        stdout: data.stdout || '',
        stderr: data.stderr || '',
        error: data.error || '',
        exitCode: data.exitCode ?? (data.ok ? 0 : 1),
        compileMs: data.compileMs,
        generateMs: 0,
        runMs: data.runMs,
      });
    } catch (err) {
      self.postMessage({
        type: 'result',
        ok: false,
        stdout: '',
        stderr: String(err && err.message || err),
        error: String(err && err.message || err),
        exitCode: 1,
        compileMs: null,
        generateMs: 0,
        runMs: null,
      });
    }
  }
};
