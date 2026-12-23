'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const auth = require('./auth');
const payments = require('./payments');
const runners = require('./runners');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const MAX_BODY_BYTES = 2 * 1024 * 1024;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.wasm': 'application/wasm',
};

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('Request payload too large.'));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error('Invalid JSON body.'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, obj, setCookie) {
  const body = JSON.stringify(obj);
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
  };
  if (setCookie) headers['Set-Cookie'] = setCookie;
  res.writeHead(status, headers);
  res.end(body);
}

function serveStatic(res, pathname) {
  let cleanPath = decodeURIComponent(pathname);
  if (cleanPath === '/' || cleanPath === '') cleanPath = '/index.html';

  const resolved = path.resolve(PUBLIC_DIR, '.' + cleanPath);
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  let filePath = resolved;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    if (!path.extname(cleanPath)) {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found: ' + cleanPath);
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl = ['.html', '.js', '.css'].includes(ext) ? 'no-cache' : 'public, max-age=3600';
  const data = fs.readFileSync(filePath);
  res.writeHead(200, {
    'Content-Type': mime,
    'Cache-Control': cacheControl,
    'Content-Length': data.length,
  });
  res.end(data);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;

    // Health check
    if (pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, java: true, python: true, msvc: runners.hasMsvc() });
    }

    // Admin-only Excel / CSV export of all payment data
    if (req.method === 'GET' && pathname === '/api/payments/export') {
      const user = auth.getSessionUser(req);
      if (!payments.isAdminUser(user)) {
        return sendJson(res, 403, { error: 'Admin access required.' });
      }
      payments.exportNow();
      const format = (url.searchParams.get('format') || 'xlsx').toLowerCase();
      if (format === 'csv') {
        if (!fs.existsSync(payments.CSV_PATH)) {
          return sendJson(res, 404, { error: 'CSV export not available yet.' });
        }
        const data = fs.readFileSync(payments.CSV_PATH);
        res.writeHead(200, {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="codevisual-payments.csv"',
          'Cache-Control': 'no-store',
          'Content-Length': data.length,
        });
        return res.end(data);
      }
      if (!fs.existsSync(payments.XLSX_PATH)) {
        return sendJson(res, 404, { error: 'Excel export not available yet.' });
      }
      const data = fs.readFileSync(payments.XLSX_PATH);
      res.writeHead(200, {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="codevisual-payments.xlsx"',
        'Cache-Control': 'no-store',
        'Content-Length': data.length,
      });
      return res.end(data);
    }

    // Auth API
    if (pathname === '/api/auth/config') {
      return sendJson(res, 200, auth.authConfig());
    }

    if (pathname === '/api/auth/me') {
      const user = auth.getSessionUser(req);
      return sendJson(res, 200, {
        user: auth.publicUser(user),
        session: user ? auth.buildSessionPayload(user) : null,
        recent: auth.listRecentUsers(),
        ...auth.authConfig(),
      });
    }

    if (req.method === 'POST' && pathname === '/api/auth/google') {
      const body = await readJsonBody(req);
      let userData;
      if (body.accessToken) {
        if (!auth.authConfig().googleClientId) {
          return sendJson(res, 400, { error: 'GOOGLE_CLIENT_ID is not configured on this server.' });
        }
        try {
          userData = await auth.verifyGoogleAccessToken(String(body.accessToken));
        } catch (err) {
          return sendJson(res, 401, { error: err.message || 'Invalid Google access token.' });
        }
      } else if (body.credential) {
        if (!auth.authConfig().googleClientId) {
          return sendJson(res, 400, { error: 'GOOGLE_CLIENT_ID is not configured on this server.' });
        }
        try {
          userData = await auth.verifyGoogleIdToken(String(body.credential));
        } catch (err) {
          return sendJson(res, 401, { error: err.message || 'Invalid Google credential.' });
        }
      } else {
        const email = String(body.email || '').trim().toLowerCase();
        const name = String(body.name || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return sendJson(res, 400, { error: 'Enter a valid Gmail or email address.' });
        }
        userData = {
          email,
          displayName: name || email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
          provider: 'local-gmail',
          emailVerified: false,
        };
      }
      const user = auth.upsertUser(userData);
      const cookie = auth.createSession(user);
      return sendJson(res, 200, { user: auth.publicUser(user), session: auth.buildSessionPayload(user) }, cookie);
    }

    if (req.method === 'POST' && pathname === '/api/auth/logout') {
      const cookie = auth.clearSession(req);
      return sendJson(res, 200, { ok: true }, cookie);
    }

    // CodeLens app API
    if (pathname === '/api/lens') {
      const action = url.searchParams.get('action') || '';
      const user = auth.getSessionUser(req);
      if (action === 'public') {
        return sendJson(res, 200, {
          config: auth.authConfig(),
          payments: false,
          manual: payments.getUpiConfig().enabled,
          local: true,
        });
      }
      if (action === 'session') {
        return sendJson(res, 200, auth.buildSessionPayload(user));
      }
      if (action === 'members') {
        if (!payments.isAdminUser(user)) {
          return sendJson(res, 403, { error: 'Admin access required.' });
        }
        const members = auth.listMembers();
        return sendJson(res, 200, { members, count: members.length, activeOnly: false });
      }
      if (action === 'manualCheckout') {
        const body = await readJsonBody(req);
        try {
          return sendJson(res, 200, payments.createManualCheckout(user, body.plan));
        } catch (err) {
          return sendJson(res, err.status || 400, { error: err.message });
        }
      }
      if (action === 'submitManual') {
        const body = await readJsonBody(req);
        try {
          return sendJson(res, 200, payments.submitManualUtr(user, body));
        } catch (err) {
          return sendJson(res, err.status || 400, { error: err.message });
        }
      }
      if (action === 'reviewList') {
        const body = req.method === 'POST' ? await readJsonBody(req) : {};
        try {
          return sendJson(res, 200, payments.listReviews(user, body));
        } catch (err) {
          return sendJson(res, err.status || 403, { error: err.message });
        }
      }
      if (action === 'decideManual') {
        const body = await readJsonBody(req);
        try {
          return sendJson(res, 200, payments.decideManual(user, body));
        } catch (err) {
          return sendJson(res, err.status || 400, { error: err.message });
        }
      }
      if (action === 'debug') {
        if (!payments.hasDebugAccess(user)) {
          return sendJson(res, 403, { error: 'Unlock a plan to use visual debugging.' });
        }
        const body = req.method === 'POST' ? await readJsonBody(req) : {};
        const lang = String(body.language || 'java');
        return sendJson(res, 200, { recorder: lang === 'java' ? runners.JAVA_RECORDER : `local-${lang}-tracer` });
      }
      return sendJson(res, 200, { ok: true, local: true });
    }

    // Code execution endpoints (free Run for everyone; visual tracing requires active plan or admin)
    if (req.method === 'POST' && pathname === '/api/execute/java') {
      return sendJson(res, 200, await runners.runJava(await readJsonBody(req)));
    }
    if (req.method === 'POST' && pathname === '/api/execute/python') {
      const body = await readJsonBody(req);
      if (body.trace && !payments.hasDebugAccess(auth.getSessionUser(req))) {
        return sendJson(res, 403, { error: 'Unlock a plan to use visual debugging.' });
      }
      return sendJson(res, 200, await runners.runPython(body));
    }
    if (req.method === 'POST' && pathname === '/api/execute/cpp') {
      const body = await readJsonBody(req);
      if (body.trace && !payments.hasDebugAccess(auth.getSessionUser(req))) {
        return sendJson(res, 403, { error: 'Unlock a plan to use visual debugging.' });
      }
      return sendJson(res, 200, await runners.runNative('cpp', body));
    }
    if (req.method === 'POST' && pathname === '/api/execute/c') {
      const body = await readJsonBody(req);
      if (body.trace && !payments.hasDebugAccess(auth.getSessionUser(req))) {
        return sendJson(res, 403, { error: 'Unlock a plan to use visual debugging.' });
      }
      return sendJson(res, 200, await runners.runNative('c', body));
    }

    return serveStatic(res, pathname);
  } catch (err) {
    sendJson(res, 500, { error: String((err && err.message) || err) });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`CodeVisual live server running at http://${HOST}:${PORT}`);
  console.log(`MSVC C/C++ compiler: ${runners.hasMsvc() ? 'FOUND' : 'not found'}`);
  console.log(`Auth mode: ${auth.authConfig().mode === 'google-oauth' ? 'Direct Google OAuth 2.0' : 'Local Gmail (add GOOGLE_CLIENT_ID to .env for direct Google login)'}`);
  const upi = payments.getUpiConfig();
  console.log(`Payments: ${upi.enabled ? `Manual UPI QR (${upi.upiId}) | Admin: ${upi.adminEmail} | Instant access on UTR: ${upi.instantAccess}` : 'Disabled (set UPI_ID in .env)'}`);
  runners.warmMsvc();
});
