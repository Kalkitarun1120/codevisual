/* CodeLens Local Python Worker (runs real Python via /api/execute/python) */
self.onmessage = async (event) => {
  const msg = event.data || {};
  if (msg.warm) {
    return;
  }
  try {
    self.postMessage({ status: msg.recorder ? 'Recording steps' : 'Running Python' });
    const res = await fetch('/api/execute/python', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: msg.source || '',
        input: msg.input || '',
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
