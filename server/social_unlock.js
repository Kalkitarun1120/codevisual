'use strict';

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const STORE_PATH = path.join(DATA_DIR, 'social_unlock.json');

const YOUTUBE_URL = 'https://www.youtube.com/@Know_migo';
const INSTAGRAM_URL = 'https://www.instagram.com/know_migo/';
const RECHECK_TTL_MS = 10 * 60 * 1000; // Re-verify YouTube subscription every 10 minutes

let resolvedChannelIdCache = null;

function getYoutubeConfig() {
  return {
    channelId: (process.env.YOUTUBE_CHANNEL_ID || '').trim(),
    handle: (process.env.YOUTUBE_HANDLE || 'Know_migo').trim().replace(/^@/, ''),
  };
}

function loadStore() {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {}
  return {};
}

function saveStore(store) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not persist social unlock store:', err.message);
  }
}

const store = loadStore();

function isAdminUser(user) {
  if (!user || !user.email) return false;
  const adminEmail = (process.env.ADMIN_EMAIL || 'knowmigo1120@gmail.com').trim().toLowerCase();
  return user.email.trim().toLowerCase() === adminEmail;
}

function keysFor(user, visitorId) {
  const keys = [];
  if (user && user.uid) keys.push('user:' + user.uid);
  if (visitorId) keys.push('guest:' + visitorId);
  if (!keys.length) keys.push('guest:anon');
  return keys;
}

function primaryKey(user, visitorId) {
  if (user && user.uid) return 'user:' + user.uid;
  if (visitorId) return 'guest:' + visitorId;
  return 'guest:anon';
}

function getMergedRecord(user, visitorId) {
  let youtubeClicked = false;
  let youtubeVerified = false;
  let youtubeCheckedAt = 0;
  let instagramClicked = false;
  let unlockedAt = null;
  // Prefer user:<uid> record for youtubeVerified so signing into a non-subscribed account cannot inherit another account's verification
  const userRec = user && user.uid ? store['user:' + user.uid] : null;
  if (userRec) {
    youtubeClicked = !!userRec.youtubeClicked;
    youtubeVerified = !!userRec.youtubeVerified;
    youtubeCheckedAt = Number(userRec.youtubeCheckedAt || 0);
    instagramClicked = !!userRec.instagramClicked;
    unlockedAt = userRec.unlockedAt || null;
  }
  for (const k of keysFor(user, visitorId)) {
    const rec = store[k];
    if (!rec) continue;
    if (rec.youtubeClicked) youtubeClicked = true;
    if (rec.instagramClicked) instagramClicked = true;
  }
  return { youtubeClicked, youtubeVerified, youtubeCheckedAt, instagramClicked, unlockedAt };
}

function isRecordUnlocked(user, visitorId) {
  if (isAdminUser(user)) return true;
  if (!user || !user.uid) return false; // Must be signed in with Google for real-time YouTube verification
  const rec = getMergedRecord(user, visitorId);
  return !!(rec.youtubeVerified && rec.instagramClicked);
}

function needsYoutubeRecheck(user, visitorId) {
  if (isAdminUser(user)) return false;
  if (!user || !user.uid) return false;
  const rec = getMergedRecord(user, visitorId);
  if (!rec.youtubeVerified) return true;
  return (Date.now() - rec.youtubeCheckedAt) > RECHECK_TTL_MS;
}

function getStatus(user, visitorId) {
  const admin = isAdminUser(user);
  const rec = getMergedRecord(user, visitorId);
  const ytVerified = admin || (!!(user && user.uid) && rec.youtubeVerified);
  const unlocked = admin || (ytVerified && rec.instagramClicked);
  return {
    youtubeUrl: YOUTUBE_URL,
    instagramUrl: INSTAGRAM_URL,
    requiresGoogleSignIn: !admin && !(user && user.uid),
    youtubeClicked: admin || rec.youtubeClicked,
    youtubeVerified: ytVerified,
    youtubeCheckedAt: rec.youtubeCheckedAt || null,
    instagramClicked: admin || rec.instagramClicked,
    unlocked,
    unlockedAt: rec.unlockedAt,
    admin,
  };
}

function isUnlocked(user, visitorId) {
  return isRecordUnlocked(user, visitorId);
}

function recordStep(user, visitorId, platform) {
  const now = Date.now();
  const prev = getMergedRecord(user, visitorId);
  const k = primaryKey(user, visitorId);
  store[k] = {
    ...(store[k] || {}),
    youtubeClicked: prev.youtubeClicked || platform === 'youtube',
    instagramClicked: prev.instagramClicked || platform === 'instagram',
    youtubeVerified: user && user.uid ? prev.youtubeVerified : false,
    youtubeCheckedAt: user && user.uid ? prev.youtubeCheckedAt : 0,
    email: user ? user.email : '',
    updatedAt: now,
  };
  saveStore(store);
  return getStatus(user, visitorId);
}

async function resolveChannelId(accessToken) {
  const cfg = getYoutubeConfig();
  if (cfg.channelId) return cfg.channelId;
  if (resolvedChannelIdCache) return resolvedChannelIdCache;

  const url = 'https://www.googleapis.com/youtube/v3/channels?part=id&forHandle=' + encodeURIComponent(cfg.handle);
  const resp = await fetch(url, {
    headers: { Authorization: 'Bearer ' + accessToken },
  });
  const text = await resp.text();
  let data = {};
  try { data = JSON.parse(text); } catch {}
  if (!resp.ok) {
    const reason = data?.error?.errors?.[0]?.reason || '';
    const err = new Error(
      reason === 'accessNotConfigured'
        ? 'YouTube Data API v3 is not enabled in Google Cloud Console yet. Enable it under APIs & Services → Library.'
        : data?.error?.message || `YouTube channel lookup failed (HTTP ${resp.status}).`
    );
    err.status = resp.status === 401 ? 401 : 502;
    err.needsReauth = resp.status === 401;
    err.reason = reason;
    throw err;
  }
  const id = data?.items?.[0]?.id;
  if (!id) {
    const err = new Error(`Could not find YouTube channel @${cfg.handle}. Set YOUTUBE_CHANNEL_ID in .env.`);
    err.status = 404;
    throw err;
  }
  resolvedChannelIdCache = id;
  return id;
}

async function verifyYouTubeSubscription(user, visitorId, accessToken) {
  if (isAdminUser(user)) {
    return { verified: true, status: getStatus(user, visitorId) };
  }
  if (!user || !user.uid) {
    const err = new Error('Sign in with Google first so we can verify your YouTube subscription.');
    err.status = 401;
    err.needsReauth = true;
    throw err;
  }
  if (!accessToken) {
    const err = new Error('Please sign in with Google again to grant YouTube read-only permission.');
    err.status = 401;
    err.needsReauth = true;
    throw err;
  }

  const channelId = await resolveChannelId(accessToken);
  const url = 'https://www.googleapis.com/youtube/v3/subscriptions?part=id&mine=true&forChannelId=' + encodeURIComponent(channelId);
  const resp = await fetch(url, {
    headers: { Authorization: 'Bearer ' + accessToken },
  });
  const text = await resp.text();
  let data = {};
  try { data = JSON.parse(text); } catch {}

  if (!resp.ok) {
    const reason = data?.error?.errors?.[0]?.reason || '';
    const msg = data?.error?.message || '';
    if (resp.status === 401 || reason === 'insufficientPermissions' || reason === 'authError') {
      const err = new Error('Please allow YouTube read-only permission when signing in with Google.');
      err.status = 401;
      err.needsReauth = true;
      throw err;
    }
    if (reason === 'accessNotConfigured') {
      const err = new Error('YouTube Data API v3 is not enabled in Google Cloud Console yet. Enable it under APIs & Services → Library.');
      err.status = 502;
      err.reason = reason;
      throw err;
    }
    const err = new Error(msg || `YouTube verification failed (HTTP ${resp.status}).`);
    err.status = 502;
    throw err;
  }

  const subscribed = Array.isArray(data.items) && data.items.length > 0;
  const now = Date.now();
  const k = 'user:' + user.uid;
  const prev = getMergedRecord(user, visitorId);
  store[k] = {
    ...(store[k] || {}),
    youtubeClicked: prev.youtubeClicked || subscribed,
    youtubeVerified: subscribed,
    youtubeCheckedAt: now,
    instagramClicked: prev.instagramClicked,
    unlockedAt: subscribed && prev.instagramClicked ? (prev.unlockedAt || now) : null,
    email: user.email,
    updatedAt: now,
  };
  saveStore(store);

  return {
    verified: subscribed,
    channelId,
    status: getStatus(user, visitorId),
  };
}

function completeUnlock(user, visitorId) {
  const status = getStatus(user, visitorId);
  if (status.admin) return status;
  if (!(user && user.uid)) {
    const err = new Error('Sign in with Google first to verify your YouTube subscription.');
    err.status = 401;
    err.needsReauth = true;
    throw err;
  }
  if (!status.youtubeVerified) {
    const err = new Error('YouTube subscription is not verified yet. Subscribe to @Know_migo and click "Check Subscription".');
    err.status = 403;
    throw err;
  }
  if (!status.instagramClicked) {
    const err = new Error('Please follow @know_migo on Instagram first.');
    err.status = 400;
    throw err;
  }
  const now = Date.now();
  const k = 'user:' + user.uid;
  store[k] = {
    ...(store[k] || {}),
    youtubeClicked: true,
    youtubeVerified: true,
    instagramClicked: true,
    unlockedAt: status.unlockedAt || now,
    email: user.email,
    updatedAt: now,
  };
  saveStore(store);
  return getStatus(user, visitorId);
}

module.exports = {
  YOUTUBE_URL,
  INSTAGRAM_URL,
  isAdminUser,
  isUnlocked,
  needsYoutubeRecheck,
  getStatus,
  recordStep,
  verifyYouTubeSubscription,
  completeUnlock,
};
