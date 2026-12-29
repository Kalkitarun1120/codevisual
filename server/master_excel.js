'use strict';

/**
 * Unified Master Excel Synchronizer for CodeVisual.
 * Keeps ONE live workbook (`data/codevisual_master.xlsx`) containing:
 *   Summary, Users, Login History, Payments, Active Subscriptions, QR Orders.
 *
 * If Excel currently has `codevisual_master.xlsx` locked open on Windows,
 * writes the fresh update to `data/codevisual_master_pending.xlsx` and
 * automatically retries every 5 seconds until Excel closes, then swaps it in!
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const DATA_DIR = path.join(__dirname, '..', 'data');
const MASTER_XLSX_PATH = path.join(DATA_DIR, 'codevisual_master.xlsx');
const PENDING_XLSX_PATH = path.join(DATA_DIR, 'codevisual_master_pending.xlsx');
const EXPORTER_SCRIPT = path.join(__dirname, 'export_master_excel.py');

let retryTimer = null;

function readJsonSafe(filePath, fallback) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch {}
  return fallback;
}

function buildCombinedPayload() {
  const authData = readJsonSafe(path.join(DATA_DIR, 'auth_store.json'), { users: {}, logins: [] });
  const payData = readJsonSafe(path.join(DATA_DIR, 'payments_store.json'), {
    orders: {},
    reviews: [],
    subscriptions: {},
    trials: {},
  });

  const adminEmail = (process.env.ADMIN_EMAIL || 'knowmigo1120@gmail.com').trim().toLowerCase();
  const parsedTrials = Number(process.env.FREE_TRIALS);
  const freeTrials = Number.isFinite(parsedTrials) && parsedTrials >= 0 ? Math.floor(parsedTrials) : 3;
  const now = Date.now();

  const users = Object.values(authData.users || {})
    .sort((a, b) => (b.lastLoginAt || 0) - (a.lastLoginAt || 0))
    .map((u) => {
      const sub = payData.subscriptions && payData.subscriptions[u.uid];
      const activeSub = sub && (!sub.end || sub.end > now) ? sub : null;
      const isAdmin = String(u.email || '').trim().toLowerCase() === adminEmail;
      const tEntry = payData.trials && payData.trials['user:' + u.uid];
      const used = Number((tEntry && tEntry.used) || 0);
      const remaining = isAdmin || activeSub ? 'UNLIMITED' : Math.max(0, freeTrials - used);
      return {
        ...u,
        plan: isAdmin ? 'ADMIN' : (activeSub ? activeSub.plan : 'FREE'),
        planExpiresAt: activeSub ? activeSub.end : null,
        trialsUsed: used,
        trialsRemaining: remaining,
      };
    });

  // Only include non-expired active subscriptions
  const activeSubs = {};
  for (const [uid, s] of Object.entries(payData.subscriptions || {})) {
    if (!s.end || s.end > now) activeSubs[uid] = s;
  }

  return {
    users,
    logins: Array.isArray(authData.logins) ? authData.logins : [],
    reviews: Array.isArray(payData.reviews) ? payData.reviews : [],
    subscriptions: activeSubs,
    orders: payData.orders || {},
  };
}

function tryFlushPending() {
  if (!fs.existsSync(PENDING_XLSX_PATH)) {
    if (retryTimer) {
      clearInterval(retryTimer);
      retryTimer = null;
    }
    return true;
  }
  try {
    fs.renameSync(PENDING_XLSX_PATH, MASTER_XLSX_PATH);
    if (retryTimer) {
      clearInterval(retryTimer);
      retryTimer = null;
    }
    console.log('Master Excel updated after file lock released: data/codevisual_master.xlsx');
    return true;
  } catch {
    return false;
  }
}

function scheduleRetry() {
  if (retryTimer) return;
  retryTimer = setInterval(tryFlushPending, 5000);
  retryTimer.unref();
}

function syncMasterExcel() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const payload = buildCombinedPayload();
    const tmpPath = MASTER_XLSX_PATH + '.tmp';
    const pyBin = process.platform === 'win32' ? 'python' : 'python3';
    const res = spawnSync(pyBin, [EXPORTER_SCRIPT, tmpPath], {
      input: JSON.stringify(payload),
      encoding: 'utf8',
      timeout: 10000,
      windowsHide: true,
    });
    if (res.status !== 0 || !fs.existsSync(tmpPath)) {
      if (res.stderr) console.warn('Master Excel exporter error:', res.stderr.trim());
      return { ok: false, path: MASTER_XLSX_PATH };
    }
    try {
      fs.renameSync(tmpPath, MASTER_XLSX_PATH);
      // Clean up any stale pending file now that main file is updated
      if (fs.existsSync(PENDING_XLSX_PATH)) {
        try { fs.unlinkSync(PENDING_XLSX_PATH); } catch {}
      }
      if (retryTimer) {
        clearInterval(retryTimer);
        retryTimer = null;
      }
      return { ok: true, path: MASTER_XLSX_PATH, locked: false };
    } catch {
      // Main file is open in Excel on Windows — store pending copy & retry automatically until closed
      try {
        fs.renameSync(tmpPath, PENDING_XLSX_PATH);
        scheduleRetry();
        return { ok: true, path: PENDING_XLSX_PATH, locked: true };
      } catch {
        try { fs.unlinkSync(tmpPath); } catch {}
        return { ok: false, path: MASTER_XLSX_PATH, locked: true };
      }
    }
  } catch (err) {
    console.warn('Could not sync master Excel:', err.message);
    return { ok: false, path: MASTER_XLSX_PATH };
  }
}

function getLatestMasterBuffer() {
  const result = syncMasterExcel();
  const target = result.locked && fs.existsSync(PENDING_XLSX_PATH) ? PENDING_XLSX_PATH : MASTER_XLSX_PATH;
  if (!fs.existsSync(target)) return null;
  return fs.readFileSync(target);
}

module.exports = {
  MASTER_XLSX_PATH,
  PENDING_XLSX_PATH,
  syncMasterExcel,
  getLatestMasterBuffer,
};
