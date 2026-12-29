'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const auth = require('./auth');
const payments = require('./payments');
const socialUnlock = require('./social_unlock');
const masterExcel = require('./master_excel');
const runners = require('./runners');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');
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
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || String(req.socket?.remoteAddress || 'local');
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
  // Google Identity Services requires sending origin in Referer to validate Authorized JavaScript origins
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  if (isHtml) {
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' https://accounts.google.com https://accounts.google.com/gsi/ https://apis.google.com blob:",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com https://accounts.google.com/gsi/",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' data: blob: https://*.googleusercontent.com https://accounts.google.com",
        "connect-src 'self' https://accounts.google.com https://accounts.google.com/gsi/ https://oauth2.googleapis.com https://www.googleapis.com",
        "worker-src 'self' blob:",
        "frame-src 'self' https://accounts.google.com https://accounts.google.com/gsi/",
        "frame-ancestors 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join('; ')
    );
  }
}

const ALLOWED_HOSTS = new Set(
  [
    'codevisual-rho.vercel.app',
    'codevisual-u6sh.onrender.com',
    ...(process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '')).filter(Boolean),
  ]
);

function isSameOriginPost(req) {
  const origin = req.headers.origin;
  const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase();
  if (!origin) return fetchSite !== 'cross-site';
  try {
    const o = new URL(origin);
    const originHost = o.host.toLowerCase();
    const host = String(req.headers.host || '').toLowerCase();
    const fwdHost = String(req.headers['x-forwarded-host'] || '').split(',')[0].trim().toLowerCase();
    if (originHost === host || (fwdHost && originHost === fwdHost) || ALLOWED_HOSTS.has(originHost)) {
      return true;
    }
    return false;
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
      let accessToken = '';
      if (body.accessToken) {
        if (!auth.authConfig().googleClientId) {
          return sendJson(res, 400, { error: 'GOOGLE_CLIENT_ID is not configured on this server.' });
        }
        try {
          accessToken = String(body.accessToken);
          userData = await auth.verifyGoogleAccessToken(accessToken);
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
      const { visitorId } = auth.getOrCreateVisitorId(req);
      // Automatically run real-time YouTube subscription check right on Google login
      if (accessToken && !socialUnlock.isAdminUser(user)) {
        try {
          await socialUnlock.verifyYouTubeSubscription(user, visitorId, accessToken);
        } catch {}
      }
      const cookie = auth.createSession(user, accessToken);
      return sendJson(res, 200, { user: auth.publicUser(user), session: auth.buildSessionPayload(user, visitorId) }, cookie);
    }

    if (req.method === 'POST' && pathname === '/api/auth/logout') {
      const cookie = auth.clearSession(req);
      return sendJson(res, 200, { ok: true }, cookie);
    }

    // Social Follow & Subscribe Unlock API (YouTube @Know_migo + Instagram @know_migo)
    if (req.method === 'GET' && pathname === '/api/social/status') {
      const user = auth.getSessionUser(req);
      const { visitorId, setCookie } = auth.getOrCreateVisitorId(req);
      return sendJson(res, 200, socialUnlock.getStatus(user, visitorId), setCookie);
    }

    if (req.method === 'POST' && pathname === '/api/social/step') {
      const body = await readJsonBody(req);
      const platform = body.platform === 'youtube' ? 'youtube' : body.platform === 'instagram' ? 'instagram' : '';
      if (!platform) return sendJson(res, 400, { error: 'Invalid platform.' });
      const user = auth.getSessionUser(req);
      const { visitorId, setCookie } = auth.getOrCreateVisitorId(req);
      return sendJson(res, 200, socialUnlock.recordStep(user, visitorId, platform), setCookie);
    }

    if (req.method === 'POST' && pathname === '/api/social/verify-youtube') {
      const body = await readJsonBody(req);
      const user = auth.getSessionUser(req);
      const { visitorId, setCookie } = auth.getOrCreateVisitorId(req);
      const token = String(body.accessToken || auth.getSessionGoogleToken(req) || '').trim();
      if (body.accessToken && user) auth.setSessionGoogleToken(req, token);
      try {
        const result = await socialUnlock.verifyYouTubeSubscription(user, visitorId, token);
        return sendJson(res, 200, result, setCookie);
      } catch (err) {
        return sendJson(res, err.status || 400, {
          error: err.message,
          needsReauth: !!err.needsReauth,
          reason: err.reason || '',
          status: socialUnlock.getStatus(user, visitorId),
        }, setCookie);
      }
    }

    if (req.method === 'POST' && pathname === '/api/social/unlock') {
      const user = auth.getSessionUser(req);
      const { visitorId, setCookie } = auth.getOrCreateVisitorId(req);
      try {
        return sendJson(res, 200, socialUnlock.completeUnlock(user, visitorId), setCookie);
      } catch (err) {
        return sendJson(res, err.status || 400, { error: err.message }, setCookie);
      }
    }

    // CodeLens app API
    if (pathname === '/api/lens') {
      const action = url.searchParams.get('action') || '';
      const user = auth.getSessionUser(req);
      const { visitorId, setCookie: visitorCookie } = auth.getOrCreateVisitorId(req);
      if (action === 'public') {
        return sendJson(res, 200, {
          config: auth.authConfig(),
          payments: false,
          manual: false,
          socialGate: true,
          social: socialUnlock.getStatus(user, visitorId),
          local: true,
        }, visitorCookie);
      }
      if (action === 'session') {
        return sendJson(res, 200, auth.buildSessionPayload(user, visitorId), visitorCookie);
      }
      if (action === 'members') {
        if (!socialUnlock.isAdminUser(user)) {
          return sendJson(res, 403, { error: 'Admin access required.' });
        }
        const members = auth.listMembers();
        return sendJson(res, 200, { members, count: members.length, activeOnly: false });
      }
      if (action === 'debug') {
        if (!socialUnlock.isAdminUser(user) && socialUnlock.needsYoutubeRecheck(user, visitorId)) {
          const tok = auth.getSessionGoogleToken(req);
          if (tok) {
            try { await socialUnlock.verifyYouTubeSubscription(user, visitorId, tok); } catch {}
          }
        }
        if (!socialUnlock.isUnlocked(user, visitorId)) {
          return sendJson(res, 403, {
            error: 'Subscribe on YouTube (@Know_migo) and verify live, plus follow on Instagram (@know_migo) to unlock code visualization.',
            social: socialUnlock.getStatus(user, visitorId),
          }, visitorCookie);
        }
        const body = req.method === 'POST' ? await readJsonBody(req) : {};
        const lang = String(body.language || 'java');
        return sendJson(res, 200, {
          recorder: lang === 'java' ? runners.JAVA_RECORDER : `local-${lang}-tracer`,
          social: socialUnlock.getStatus(user, visitorId),
        }, visitorCookie);
      }
      return sendJson(res, 200, { ok: true, local: true });
    }

    // Code execution endpoints (require YouTube subscribe + Instagram follow unlock or admin)
    if (req.method === 'POST' && pathname === '/api/execute/java') {
      const { visitorId } = auth.getOrCreateVisitorId(req);
      if (!socialUnlock.isUnlocked(auth.getSessionUser(req), visitorId)) {
        return sendJson(res, 403, { error: 'Subscribe on YouTube (@Know_migo) and follow on Instagram (@know_migo) to unlock code visualization.' });
      }
      return sendJson(res, 200, await runners.runJava(await readJsonBody(req)));
    }
    if (req.method === 'POST' && pathname === '/api/execute/python') {
      const body = await readJsonBody(req);
      const { visitorId } = auth.getOrCreateVisitorId(req);
      if (!socialUnlock.isUnlocked(auth.getSessionUser(req), visitorId)) {
        return sendJson(res, 403, { error: 'Subscribe on YouTube (@Know_migo) and follow on Instagram (@know_migo) to unlock code visualization.' });
      }
      return sendJson(res, 200, await runners.runPython(body));
    }
    if (req.method === 'POST' && pathname === '/api/execute/cpp') {
      const body = await readJsonBody(req);
      const { visitorId } = auth.getOrCreateVisitorId(req);
      if (!socialUnlock.isUnlocked(auth.getSessionUser(req), visitorId)) {
        return sendJson(res, 403, { error: 'Subscribe on YouTube (@Know_migo) and follow on Instagram (@know_migo) to unlock code visualization.' });
      }
      return sendJson(res, 200, await runners.runNative('cpp', body));
    }
    if (req.method === 'POST' && pathname === '/api/execute/c') {
      const body = await readJsonBody(req);
      const { visitorId } = auth.getOrCreateVisitorId(req);
      if (!socialUnlock.isUnlocked(auth.getSessionUser(req), visitorId)) {
        return sendJson(res, 403, { error: 'Subscribe on YouTube (@Know_migo) and follow on Instagram (@know_migo) to unlock code visualization.' });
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
  console.log(`Access gate: Subscribe YouTube (${socialUnlock.YOUTUBE_URL} | ID: ${process.env.YOUTUBE_CHANNEL_ID || 'auto-resolve'}) + Follow Instagram (${socialUnlock.INSTAGRAM_URL})`);
  runners.warmMsvc();
});
