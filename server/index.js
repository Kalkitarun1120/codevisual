'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const auth = require('./auth');
const payments = require('./payments');
const masterExcel = require('./master_excel');
const runners = require('./runners');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const MAX_BODY_BYTES = 2 * 1024 * 1024;
const RATE_BUCKETS = new Map();

// Clean up expired rate-limit buckets periodically
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of RATE_BUCKETS) {
    if (v.resetAt <= now) RATE_BUCKETS.delete(k);
  }
}, 60 * 1000).unref();

function getClientIp(req) {
  return String(req.socket?.remoteAddress || 'local');
}

function checkRateLimit(req, bucketName, maxPerMinute) {
  const key = `${bucketName}:${getClientIp(req)}`;
  const now = Date.now();
  let entry = RATE_BUCKETS.get(key);
  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: now + 60 * 1000 };
    RATE_BUCKETS.set(key, entry);
  }
  entry.count += 1;
  return entry.count <= maxPerMinute;
}

function applySecurityHeaders(res, isHtml = false) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  if (isHtml) {
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' https://accounts.google.com https://apis.google.com blob:",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' data: blob: https://*.googleusercontent.com",
        "connect-src 'self' https://accounts.google.com https://oauth2.googleapis.com https://www.googleapis.com",
        "worker-src 'self' blob:",
        "frame-src 'self' https://accounts.google.com",
        "frame-ancestors 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join('; ')
    );
  }
}

function isSameOriginPost(req) {
  const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase();
  if (fetchSite === 'cross-site') return false;
  const origin = req.headers.origin;
  if (!origin) return true; // non-browser curl/same-origin clients without Origin header
  try {
    const o = new URL(origin);
    const host = String(req.headers.host || '').toLowerCase();
    return o.host.toLowerCase() === host;
  } catch {
    return false;
  }
}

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
  applySecurityHeaders(res, false);
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
  };
  if (setCookie) headers['Set-Cookie'] = setCookie;
  res.writeHead(status, headers);
  res.end(body);
}

function serveStatic(req, res, pathname) {
  applySecurityHeaders(res, false);

  let cleanPath;
  try {
    cleanPath = decodeURIComponent(pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('Bad request');
    return;
  }

  // Block null bytes, hidden dotfiles (.env, .git), and source-map/backup probes
  if (cleanPath.includes('\0') || /\/\.[^/]/.test(cleanPath) || /\.(?:map|bak|orig|env|sql|xlsx|csv)$/i.test(cleanPath)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  // Block cross-site hotlinking of app JS & workers
  const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase();
  if (fetchSite === 'cross-site' && /^\/(?:assets\/js|assets\/workers|java)\//i.test(cleanPath)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Hotlinking forbidden');
    return;
  }

  if (cleanPath === '/' || cleanPath === '') cleanPath = '/index.html';

  const resolved = path.resolve(PUBLIC_DIR, '.' + cleanPath);
  if (resolved !== PUBLIC_DIR && !resolved.startsWith(PUBLIC_DIR + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  let filePath = resolved;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    if (!path.extname(cleanPath)) {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.html') applySecurityHeaders(res, true);
  const mime = MIME_TYPES[ext] || 'application/octet-stream';
  const cacheControl = ['.html', '.js', '.css'].includes(ext) ? 'no-cache, no-store, must-revalidate' : 'public, max-age=3600';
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

    // CSRF & cross-site API protection on state-changing requests
    if (req.method === 'POST' && pathname.startsWith('/api/') && !isSameOriginPost(req)) {
      return sendJson(res, 403, { error: 'Cross-origin request blocked.' });
    }

    // Per-IP rate limiting
    if (pathname.startsWith('/api/execute/') && !checkRateLimit(req, 'exec', 25)) {
      return sendJson(res, 429, { error: 'Too many execution requests. Please wait a minute.' });
    }
    if (pathname.startsWith('/api/auth/') && !checkRateLimit(req, 'auth', 30)) {
      return sendJson(res, 429, { error: 'Too many sign-in requests. Please wait a minute.' });
    }
    if (pathname === '/api/lens' && !checkRateLimit(req, 'lens', 60)) {
      return sendJson(res, 429, { error: 'Too many requests. Please slow down.' });
    }

    // Health check
    if (pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, java: true, python: true, msvc: runners.hasMsvc() });
    }

    // Admin-only unified Master Excel workbook (Users + Login History + Payments + Subscriptions + QR Orders + Summary)
    if (req.method === 'GET' && pathname === '/api/export/master') {
      const user = auth.getSessionUser(req);
      if (!payments.isAdminUser(user)) {
        return sendJson(res, 403, { error: 'Admin access required.' });
      }
      const data = masterExcel.getLatestMasterBuffer();
      if (!data) {
        return sendJson(res, 404, { error: 'Master Excel export not available yet.' });
      }
      applySecurityHeaders(res, false);
      res.writeHead(200, {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="codevisual-master.xlsx"',
        'Cache-Control': 'no-store',
        'Content-Length': data.length,
      });
      return res.end(data);
    }

    // Admin-only Excel / CSV export of all signed-in users & login history
    if (req.method === 'GET' && pathname === '/api/users/export') {
      const user = auth.getSessionUser(req);
      if (!payments.isAdminUser(user)) {
        return sendJson(res, 403, { error: 'Admin access required.' });
      }
      const format = (url.searchParams.get('format') || 'xlsx').toLowerCase();
      if (format === 'csv') {
        auth.exportUsersNow();
        if (!fs.existsSync(auth.USERS_CSV_PATH)) {
          return sendJson(res, 404, { error: 'CSV export not available yet.' });
        }
        const data = fs.readFileSync(auth.USERS_CSV_PATH);
        applySecurityHeaders(res, false);
        res.writeHead(200, {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="codevisual-users.csv"',
          'Cache-Control': 'no-store',
          'Content-Length': data.length,
        });
        return res.end(data);
      }
      const data = masterExcel.getLatestMasterBuffer();
      if (!data) {
        return sendJson(res, 404, { error: 'Master Excel export not available yet.' });
      }
      applySecurityHeaders(res, false);
      res.writeHead(200, {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="codevisual-master.xlsx"',
        'Cache-Control': 'no-store',
        'Content-Length': data.length,
      });
      return res.end(data);
    }

    // Admin-only Excel / CSV export of all payment data
    if (req.method === 'GET' && pathname === '/api/payments/export') {
      const user = auth.getSessionUser(req);
      if (!payments.isAdminUser(user)) {
        return sendJson(res, 403, { error: 'Admin access required.' });
      }
      const format = (url.searchParams.get('format') || 'xlsx').toLowerCase();
      if (format === 'csv') {
        payments.exportNow();
        if (!fs.existsSync(payments.CSV_PATH)) {
          return sendJson(res, 404, { error: 'CSV export not available yet.' });
        }
        const data = fs.readFileSync(payments.CSV_PATH);
        applySecurityHeaders(res, false);
        res.writeHead(200, {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="codevisual-payments.csv"',
          'Cache-Control': 'no-store',
          'Content-Length': data.length,
        });
        return res.end(data);
      }
      const data = masterExcel.getLatestMasterBuffer();
      if (!data) {
        return sendJson(res, 404, { error: 'Master Excel export not available yet.' });
      }
      applySecurityHeaders(res, false);
      res.writeHead(200, {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="codevisual-master.xlsx"',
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
      const { visitorId, setCookie } = auth.getOrCreateVisitorId(req);
      return sendJson(res, 200, {
        user: auth.publicUser(user),
        session: auth.buildSessionPayload(user, visitorId),
        recent: auth.listRecentUsers(),
        ...auth.authConfig(),
      }, setCookie);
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
      const { visitorId, setCookie: visitorCookie } = auth.getOrCreateVisitorId(req);
      if (action === 'public') {
        const upi = payments.getUpiConfig();
        return sendJson(res, 200, {
          config: auth.authConfig(),
          payments: false,
          manual: upi.enabled,
          freeTrials: upi.freeTrials,
          trials: payments.getTrialStatus(user, visitorId),
          local: true,
        }, visitorCookie);
      }
      if (action === 'session') {
        return sendJson(res, 200, auth.buildSessionPayload(user, visitorId), visitorCookie);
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
        const access = payments.consumeDebugAccess(user, visitorId);
        if (!access.allowed) {
          return sendJson(res, 403, {
            error: `Your ${access.trials.limit} free visual debug trials are used. Choose Pro (₹9) or Max (₹49) to continue.`,
            trials: access.trials,
          }, visitorCookie);
        }
        const body = req.method === 'POST' ? await readJsonBody(req) : {};
        const lang = String(body.language || 'java');
        return sendJson(res, 200, {
          recorder: lang === 'java' ? runners.JAVA_RECORDER : `local-${lang}-tracer`,
          trials: access.trials,
          usedTrial: access.usedTrial,
        }, visitorCookie);
      }
      return sendJson(res, 200, { ok: true, local: true });
    }

    // Code execution endpoints (require active plan, admin, or active free-trial pass)
    if (req.method === 'POST' && pathname === '/api/execute/java') {
      const { visitorId } = auth.getOrCreateVisitorId(req);
      if (!payments.canExecuteTrace(auth.getSessionUser(req), visitorId)) {
        return sendJson(res, 403, { error: 'Your 3 free trials are used. Choose Pro (₹9 / 1 month) or Max (₹49 / 6 months) to continue.' });
      }
      return sendJson(res, 200, await runners.runJava(await readJsonBody(req)));
    }
    if (req.method === 'POST' && pathname === '/api/execute/python') {
      const body = await readJsonBody(req);
      const { visitorId } = auth.getOrCreateVisitorId(req);
      if (!payments.canExecuteTrace(auth.getSessionUser(req), visitorId)) {
        return sendJson(res, 403, { error: 'Your 3 free trials are used. Choose Pro (₹9 / 1 month) or Max (₹49 / 6 months) to continue.' });
      }
      return sendJson(res, 200, await runners.runPython(body));
    }
    if (req.method === 'POST' && pathname === '/api/execute/cpp') {
      const body = await readJsonBody(req);
      const { visitorId } = auth.getOrCreateVisitorId(req);
      if (!payments.canExecuteTrace(auth.getSessionUser(req), visitorId)) {
        return sendJson(res, 403, { error: 'Your 3 free trials are used. Choose Pro (₹9 / 1 month) or Max (₹49 / 6 months) to continue.' });
      }
      return sendJson(res, 200, await runners.runNative('cpp', body));
    }
    if (req.method === 'POST' && pathname === '/api/execute/c') {
      const body = await readJsonBody(req);
      const { visitorId } = auth.getOrCreateVisitorId(req);
      if (!payments.canExecuteTrace(auth.getSessionUser(req), visitorId)) {
        return sendJson(res, 403, { error: 'Your 3 free trials are used. Choose Pro (₹9 / 1 month) or Max (₹49 / 6 months) to continue.' });
      }
      return sendJson(res, 200, await runners.runNative('c', body));
    }

    return serveStatic(req, res, pathname);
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
