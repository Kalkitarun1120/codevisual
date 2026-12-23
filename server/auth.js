'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Load optional .env file from project root (without external dependencies)
(function loadDotEnv() {
  const envPath = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(envPath)) return;
  try {
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const raw of lines) {
      const line = raw.trim();
      if (!line || line.startsWith('#')) continue;
      const eq = line.indexOf('=');
      if (eq <= 0) continue;
      const key = line.slice(0, eq).trim();
      let val = line.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = val;
    }
  } catch (err) {
    console.warn('Could not read .env file:', err.message);
  }
})();

const GOOGLE_CLIENT_ID = (process.env.GOOGLE_CLIENT_ID || '').trim();
const DATA_DIR = path.join(__dirname, '..', 'data');
const AUTH_STORE_PATH = path.join(DATA_DIR, 'auth_store.json');
const SESSION_COOKIE = 'cl_session';
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

function loadAuthStore() {
  try {
    if (fs.existsSync(AUTH_STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(AUTH_STORE_PATH, 'utf8'));
      return {
        users: parsed.users && typeof parsed.users === 'object' ? parsed.users : {},
        sessions: parsed.sessions && typeof parsed.sessions === 'object' ? parsed.sessions : {},
      };
    }
  } catch {}
  return { users: {}, sessions: {} };
}

function saveAuthStore(store) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(AUTH_STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not persist auth store:', err.message);
  }
}

const authStore = loadAuthStore();

function parseCookies(req) {
  const map = {};
  const header = req.headers.cookie || '';
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      map[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return map;
}

function getSessionUser(req) {
  const sid = parseCookies(req)[SESSION_COOKIE];
  if (!sid) return null;
  const sess = authStore.sessions[sid];
  if (!sess) return null;
  if (sess.expiresAt && sess.expiresAt < Date.now()) {
    delete authStore.sessions[sid];
    saveAuthStore(authStore);
    return null;
  }
  const user = authStore.users[sess.uid];
  if (!user) return null;
  user.lastActiveAt = Date.now();
  return user;
}

function createSession(user) {
  const sid = crypto.randomBytes(32).toString('hex');
  authStore.sessions[sid] = {
    uid: user.uid,
    createdAt: Date.now(),
    expiresAt: Date.now() + SESSION_TTL_MS,
  };
  saveAuthStore(authStore);
  return `${SESSION_COOKIE}=${sid}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`;
}

function clearSession(req) {
  const sid = parseCookies(req)[SESSION_COOKIE];
  if (sid && authStore.sessions[sid]) {
    delete authStore.sessions[sid];
    saveAuthStore(authStore);
  }
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

function makeAvatarDataUrl(name, email) {
  const label = ((name || email || 'U').trim()[0] || 'U').toUpperCase();
  const palette = ['#7654B8', '#5e4199', '#4b347a', '#6d4fa8', '#3c2a61', '#8361c7'];
  let hash = 0;
  for (const ch of (email || label)) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const bg = palette[hash % palette.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="${bg}" stroke="#B9A0F5" stroke-width="2"/><text x="32" y="40" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="28" font-weight="800" fill="#F8F6FC">${label}</text></svg>`;
  return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
}

function publicUser(user) {
  if (!user) return null;
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL || makeAvatarDataUrl(user.displayName, user.email),
    emailVerified: !!user.emailVerified,
    provider: user.provider || 'local-gmail',
    lastLoginAt: user.lastLoginAt,
  };
}

function buildSessionPayload(user) {
  const payments = require('./payments');
  const now = Date.now();
  const manual = payments.getUpiConfig().enabled;
  if (!user) {
    return {
      uid: 'guest',
      email: '',
      admin: false,
      manual,
      subscription: null,
      review: null,
      now,
    };
  }
  const admin = payments.isAdminUser(user);
  const subscription = payments.getSubscription(user.uid);
  const review = payments.getLatestReview(user.uid);
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
    admin,
    manual,
    subscription,
    review,
    now,
  };
}

function listRecentUsers(limit = 5) {
  return Object.values(authStore.users)
    .sort((a, b) => (b.lastLoginAt || 0) - (a.lastLoginAt || 0))
    .slice(0, limit)
    .map(publicUser);
}

function listMembers() {
  return Object.values(authStore.users)
    .sort((a, b) => (b.lastLoginAt || 0) - (a.lastLoginAt || 0))
    .map((u) => ({
      uid: u.uid,
      name: u.displayName,
      email: u.email,
      photo: u.photoURL,
      plan: 'max',
      lastLoginAt: u.lastLoginAt,
      active: (Date.now() - (u.lastActiveAt || 0)) < 180000,
    }));
}

function upsertUser({ uid, email, displayName, photoURL, provider, emailVerified }) {
  const now = Date.now();
  const normalizedEmail = String(email).trim().toLowerCase();
  const key = uid || ('gmail-' + crypto.createHash('sha256').update(normalizedEmail).digest('hex').slice(0, 16));
  const existing = authStore.users[key] || {};
  const name = (displayName || existing.displayName || normalizedEmail.split('@')[0] || 'Developer').trim().slice(0, 80);
  const user = {
    uid: key,
    email: normalizedEmail,
    displayName: name,
    photoURL: photoURL || existing.photoURL || makeAvatarDataUrl(name, normalizedEmail),
    provider: provider || existing.provider || 'local-gmail',
    emailVerified: !!emailVerified,
    createdAt: existing.createdAt || now,
    lastLoginAt: now,
    lastActiveAt: now,
    signInCount: (existing.signInCount || 0) + 1,
  };
  authStore.users[key] = user;
  saveAuthStore(authStore);
  return user;
}

async function verifyGoogleIdToken(idToken) {
  const resp = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken));
  if (!resp.ok) throw new Error('Google token verification failed.');
  const data = await resp.json();
  if (GOOGLE_CLIENT_ID && data.aud !== GOOGLE_CLIENT_ID) {
    throw new Error('Google token audience mismatch.');
  }
  if (data.email_verified !== 'true' && data.email_verified !== true) {
    throw new Error('Please use a verified Google email address.');
  }
  return {
    uid: 'google-' + data.sub,
    email: data.email,
    displayName: data.name || data.given_name || data.email.split('@')[0],
    photoURL: data.picture || '',
    provider: 'google-oauth',
    emailVerified: true,
  };
}

async function verifyGoogleAccessToken(accessToken) {
  const resp = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: 'Bearer ' + accessToken },
  });
  if (!resp.ok) throw new Error('Google access token verification failed.');
  const data = await resp.json();
  if (!data.email) throw new Error('Could not read email from Google account.');
  if (data.email_verified === false || data.email_verified === 'false') {
    throw new Error('Please use a verified Google email address.');
  }
  return {
    uid: 'google-' + data.sub,
    email: data.email,
    displayName: data.name || data.given_name || data.email.split('@')[0],
    photoURL: data.picture || '',
    provider: 'google-oauth',
    emailVerified: true,
  };
}

function authConfig() {
  return {
    googleClientId: GOOGLE_CLIENT_ID || null,
    mode: GOOGLE_CLIENT_ID ? 'google-oauth' : 'local-gmail',
  };
}

module.exports = {
  authConfig,
  getSessionUser,
  createSession,
  clearSession,
  publicUser,
  buildSessionPayload,
  listRecentUsers,
  listMembers,
  upsertUser,
  verifyGoogleIdToken,
  verifyGoogleAccessToken,
};
