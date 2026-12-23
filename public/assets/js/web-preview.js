import { D as __toESM, w as __reactMod } from "./app.js";

const React = __toESM(__reactMod(), 1);
const h = React.createElement;

function buildJsInstrumenter(jsCode) {
  // Lightweight, reliable JS statement instrumenter that runs inside the sandboxed iframe
  // and posts real step-by-step execution frames back to the parent window.
  const lines = String(jsCode || '').split('\n');
  const tracked = new Set();
  const reserved = new Set([
    'if','else','for','while','do','switch','case','default','return','break','continue',
    'try','catch','finally','throw','function','class','const','let','var','new','this',
    'true','false','null','undefined','console','document','window','Math','Array','Object',
    'String','Number','Boolean','Map','Set','JSON','Promise','Error','RegExp','Date','parseInt','parseFloat'
  ]);

  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const lineNo = i + 1;
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
      out.push(raw);
      continue;
    }

    // Track variable declarations: let x = ..., const y = ..., var z = ...
    const dm = trimmed.match(/^(?:let|const|var)\s+([A-Za-z_$][\w$]*)\s*=/);
    if (dm && !reserved.has(dm[1])) {
      tracked.add(dm[1]);
    }
    const fm = trimmed.match(/^for\s*\(\s*(?:let|const|var)\s+([A-Za-z_$][\w$]*)\s+(?:of|in|=)/);
    if (fm && !reserved.has(fm[1])) {
      tracked.add(fm[1]);
    }

    const snapExpr = [...tracked].slice(-12).map(name =>
      `(function(){try{return [${JSON.stringify(name)}, typeof ${name} === "undefined" ? undefined : ${name}];}catch(_){return null;}})()`
    ).join(',');

    const recordStmt = `__clStep(${lineNo}, ${JSON.stringify(trimmed.slice(0, 200))}, "execute", [${snapExpr}]);`;

    if (fm && trimmed.includes('{')) {
      out.push(raw);
      out.push(recordStmt);
    } else if (trimmed.endsWith(';') && !trimmed.startsWith('for') && !trimmed.startsWith('if') && !trimmed.startsWith('while') && !trimmed.startsWith('return') && !trimmed.startsWith('throw')) {
      out.push(raw);
      out.push(recordStmt);
    } else {
      out.push(raw);
    }
  }
  return out.join('\n');
}

function buildSrcDoc(project, debugging, runId) {
  const html = project?.html || '';
  const css = project?.css || '';
  const rawJs = project?.javascript || '';
  const jsToRun = debugging ? buildJsInstrumenter(rawJs) : rawJs;

  const runtimeScript = `
<script>
(function() {
  const RUN_ID = ${JSON.stringify(runId)};
  const DEBUGGING = ${JSON.stringify(!!debugging)};
  const MAX_STEPS = 400;
  let output = '';
  let frames = [];
  let limited = false;
  let errorMsg = '';

  function formatArg(a) {
    if (typeof a === 'string') return a;
    if (a === undefined) return 'undefined';
    if (a === null) return 'null';
    try { return typeof a === 'object' ? JSON.stringify(a) : String(a); } catch (_) { return String(a); }
  }

  function encodeVal(val, heap, seen, budget) {
    if (val === undefined) return 'undefined';
    if (val === null) return 'null';
    const t = typeof val;
    if (t === 'boolean' || t === 'number') return String(val);
    if (t === 'string') {
      const s = val.length > 100 ? val.slice(0, 97) + '...' : val;
      return JSON.stringify(s);
    }
    if (t === 'function') return '<function>';
    if (val instanceof Element) return '<' + val.tagName.toLowerCase() + (val.id ? '#' + val.id : '') + '>';
    if (seen.has(val)) return seen.get(val);
    if (budget.n <= 0 || heap.length >= 80) return '[object]';
    const id = heap.length;
    seen.set(val, id);
    heap.push(['object', '', [], 0]);
    budget.n--;
    if (Array.isArray(val)) {
      const items = val.slice(0, 60).map(x => encodeVal(x, heap, seen, budget));
      heap[id] = ['array', 'Array', items, val.length];
    } else if (val instanceof Map) {
      const items = [];
      let i = 0;
      for (const [k, v] of val.entries()) {
        if (i++ >= 60) break;
        items.push(encodeVal(k, heap, seen, budget), encodeVal(v, heap, seen, budget));
      }
      heap[id] = ['map', 'Map', items, val.size];
    } else if (val instanceof Set) {
      const items = [];
      let i = 0;
      for (const v of val.values()) {
        if (i++ >= 60) break;
        items.push(encodeVal(v, heap, seen, budget));
      }
      heap[id] = ['set', 'Set', items, val.size];
    } else {
      const keys = Object.keys(val).slice(0, 60);
      const items = [];
      for (const k of keys) {
        items.push(k, encodeVal(val[k], heap, seen, budget));
      }
      heap[id] = ['object', val.constructor && val.constructor.name || 'Object', items, keys.length];
    }
    return id;
  }

  function typeName(val) {
    if (val === null) return 'null';
    if (Array.isArray(val)) return 'Array';
    if (val instanceof Map) return 'Map';
    if (val instanceof Set) return 'Set';
    return typeof val;
  }

  window.__clStep = function(line, code, action, entries) {
    if (!DEBUGGING || limited) return;
    if (frames.length >= MAX_STEPS) { limited = true; return; }
    const heap = [];
    const seen = new WeakMap();
    const budget = { n: 600 };
    const vars = [];
    for (const item of entries) {
      if (!item) continue;
      const [name, val] = item;
      if (val === undefined) continue;
      vars.push({ name, type: typeName(val), value: encodeVal(val, heap, seen, budget) });
    }
    frames.push({
      line, code, scope: [], phase: '', action,
      calls: ['script.js'],
      vars, heap,
      outputLength: output.length
    });
  };

  function send() {
    if (frames.length && !limited) {
      frames[frames.length - 1].outputLength = output.length;
    }
    parent.postMessage({
      __codelensWeb: true,
      runId: RUN_ID,
      result: {
        output,
        frames,
        error: errorMsg,
        limited,
        warning: limited ? 'Trace limit reached.' : ''
      }
    }, '*');
  }

  const origLog = console.log.bind(console);
  const origWarn = console.warn.bind(console);
  const origErr = console.error.bind(console);
  console.log = function() {
    const line = Array.from(arguments).map(formatArg).join(' ') + '\\n';
    output += line;
    origLog.apply(console, arguments);
    send();
  };
  console.warn = function() {
    const line = '[warn] ' + Array.from(arguments).map(formatArg).join(' ') + '\\n';
    output += line;
    origWarn.apply(console, arguments);
    send();
  };
  console.error = function() {
    const line = '[error] ' + Array.from(arguments).map(formatArg).join(' ') + '\\n';
    output += line;
    origErr.apply(console, arguments);
    send();
  };
  window.addEventListener('error', function(e) {
    errorMsg = 'script.js:' + (e.lineno || 1) + ': ' + (e.message || 'Runtime error');
    send();
  });
  window.addEventListener('DOMContentLoaded', function() {
    setTimeout(send, 20);
  });
})();
<\\/script>`.replace('<\\/script>', '</script>');

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>${css}</style>
${runtimeScript}
</head>
<body>
${html}
<script>
try {
${jsToRun}
} catch (err) {
  window.dispatchEvent(new ErrorEvent('error', { message: err && err.message || String(err), lineno: 1 }));
}
<\\/script>
</body>
</html>`.replace('<\\/script>', '</script>');
}

export default function WebPreview(props) {
  const { project, revision, onResult, debugging, modes, expanded, expand, rerun } = props;
  const runId = React.useMemo(() => 'run-' + (revision || 0) + '-' + (debugging ? 'd' : 'r'), [revision, debugging]);
  const srcDoc = React.useMemo(() => buildSrcDoc(project, debugging, runId), [project?.html, project?.css, project?.javascript, debugging, runId]);
  const onResultRef = React.useRef(onResult);
  onResultRef.current = onResult;

  React.useEffect(() => {
    function handleMsg(e) {
      const d = e.data;
      if (d && d.__codelensWeb && d.runId === runId && onResultRef.current) {
        onResultRef.current(d.result);
      }
    }
    window.addEventListener('message', handleMsg);
    return () => window.removeEventListener('message', handleMsg);
  }, [runId]);

  return h('div', {
    className: 'webPreviewWrap',
    style: {
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      height: debugging ? '44%' : '100%',
      minHeight: '180px',
      borderBottom: debugging ? '2px solid rgba(200, 197, 209, 0.28)' : 'none',
      background: '#090811',
    }
  },
    h('div', {
      className: 'bar vizBar',
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '8px',
        padding: '0 10px',
      }
    },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
        !debugging && modes,
        h('span', { style: { fontSize: '12px', color: '#B9A0F5', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' } }, 'Live preview')
      ),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
        rerun && h('button', {
          type: 'button',
          onClick: rerun,
          title: 'Reload preview',
          style: {
            background: '#13111E',
            color: '#F8F6FC',
            border: '2px solid rgba(200, 197, 209, 0.35)',
            borderRadius: '999px',
            padding: '4px 11px',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer'
          }
        }, 'Reload'),
        expand && h('button', {
          type: 'button',
          onClick: expand,
          title: expanded ? 'Restore editor' : 'Expand preview',
          style: {
            background: '#13111E',
            color: '#F8F6FC',
            border: '2px solid rgba(200, 197, 209, 0.35)',
            borderRadius: '999px',
            padding: '4px 11px',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer'
          }
        }, expanded ? 'Restore' : 'Expand')
      )
    ),
    h('iframe', {
      key: runId,
      title: 'Live web preview',
      sandbox: 'allow-scripts',
      srcDoc,
      style: {
        flex: 1,
        width: '100%',
        border: 'none',
        background: '#ffffff',
      }
    })
  );
}
