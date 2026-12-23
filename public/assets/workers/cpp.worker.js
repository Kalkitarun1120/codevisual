/* CodeLens Local C/C++ Worker (runs native MSVC cl.exe via /api/execute/cpp or /c) */
self.onmessage = async (event) => {
  const msg = event.data || {};
  if (msg.warm || msg.compileOnly) {
    return;
  }
  const lang = msg.language === 'c' ? 'c' : 'cpp';
  try {
    self.postMessage({ status: msg.recorder ? 'Compiling & tracing ' + (lang === 'c' ? 'C' : 'C++') : 'Compiling ' + (lang === 'c' ? 'C' : 'C++') });
    const res = await fetch('/api/execute/' + lang, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: msg.source || '',
        input: msg.input || '',
        token: msg.token || '@@codelens@@',
        trace: !!msg.recorder,
      }),
    });
    if (!res.ok) {
      throw new Error((await res.text()) || ('HTTP ' + res.status));
    }
    const result = await res.json();
    self.postMessage({ result });
  } catch (err) {
    self.postMessage({ error: String(err && err.message || err) });
  }
};
