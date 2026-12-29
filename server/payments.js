'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const DATA_DIR = path.join(__dirname, '..', 'data');
const STORE_PATH = path.join(DATA_DIR, 'payments_store.json');
const CSV_PATH = path.join(DATA_DIR, 'payments.csv');
const XLSX_PATH = path.join(DATA_DIR, 'payments.xlsx');
const EXCEL_SCRIPT = path.join(__dirname, 'export_excel.py');

const PLANS = Object.freeze({
  pro: { id: 'pro', name: 'Pro', amount: 900, months: 1 },
  max: { id: 'max', name: 'Max', amount: 4900, months: 6 },
});

function getUpiConfig() {
  const upiId = (process.env.UPI_ID || '').trim();
  const payeeName = (process.env.UPI_PAYEE_NAME || 'CodeVisual').trim() || 'CodeVisual';
  const adminEmail = (process.env.ADMIN_EMAIL || 'knowmigo1120@gmail.com').trim().toLowerCase();
  const instantAccess = String(process.env.INSTANT_ACCESS_ON_UTR || 'false').trim().toLowerCase() === 'true';
  const parsedTrials = Number(process.env.FREE_TRIALS);
  const freeTrials = Number.isFinite(parsedTrials) && parsedTrials >= 0 ? Math.floor(parsedTrials) : 3;
  return {
    upiId,
    payeeName,
    adminEmail,
    instantAccess,
    freeTrials,
    enabled: !!upiId,
  };
}

function loadStore() {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
      return {
        orders: parsed.orders && typeof parsed.orders === 'object' ? parsed.orders : {},
        reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
        subscriptions: parsed.subscriptions && typeof parsed.subscriptions === 'object' ? parsed.subscriptions : {},
        trials: parsed.trials && typeof parsed.trials === 'object' ? parsed.trials : {},
      };
    }
  } catch {}
  return { orders: {}, reviews: [], subscriptions: {}, trials: {} };
}

function csvCell(val) {
  const s = val === null || val === undefined ? '' : String(val);
  return `"${s.replace(/"/g, '""')}"`;
}

function fmtIst(ts) {
  if (!ts) return '';
  const d = new Date(Number(ts) + 5.5 * 3600 * 1000);
  return d.toISOString().replace('T', ' ').slice(0, 19) + ' IST';
}

function exportSpreadsheets(storeData) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    // 1. Write UTF-8 BOM CSV (opens directly in Excel)
    const headers = [
      'Review ID', 'Status', 'Name', 'Email', 'Plan', 'Amount (INR)',
      'UTR (12 digits)', 'Payment Note', 'Instant Access',
      'Submitted (IST)', 'Reviewed (IST)', 'Expires (IST)', 'Rejection Reason',
    ];
    const lines = [headers.map(csvCell).join(',')];
    for (const r of storeData.reviews || []) {
      lines.push([
        r.id || '',
        String(r.status || '').toUpperCase(),
        r.name || '',
        r.email || '',
        String(r.plan || '').toUpperCase(),
        ((r.amount || 0) / 100).toFixed(2),
        r.utr ? `="${r.utr}"` : '', // preserves all 12 digits in Excel without scientific notation
        r.note || '',
        r.instantAccess ? 'YES' : 'NO',
        fmtIst(r.submittedAt),
        fmtIst(r.reviewedAt),
        fmtIst(r.expiresAt),
        r.reason || '',
      ].map(csvCell).join(','));
    }
    fs.writeFileSync(CSV_PATH, '\uFEFF' + lines.join('\r\n') + '\r\n', 'utf8');

    // 2. Write real multi-sheet Microsoft Excel .xlsx workbook
    const tmpXlsx = XLSX_PATH + '.tmp';
    const pyBin = process.platform === 'win32' ? 'python' : 'python3';
    const res = spawnSync(pyBin, [EXCEL_SCRIPT, tmpXlsx], {
      input: JSON.stringify(storeData),
      encoding: 'utf8',
      timeout: 8000,
      windowsHide: true,
    });
    if (res.status === 0 && fs.existsSync(tmpXlsx)) {
      try {
        fs.renameSync(tmpXlsx, XLSX_PATH);
      } catch {
        // Fallback if user currently has payments.xlsx open in Excel (locked on Windows)
        const latestCopy = path.join(DATA_DIR, 'payments_latest.xlsx');
        try { fs.renameSync(tmpXlsx, latestCopy); } catch {}
      }
    }
  } catch (err) {
    console.warn('Could not export payments spreadsheet:', err.message);
  }
}

function saveStore(store) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
    exportSpreadsheets(store);
    try { require('./master_excel').syncMasterExcel(); } catch {}
  } catch (err) {
    console.warn('Could not persist payments store:', err.message);
  }
}

const store = loadStore();
// Ensure Excel & CSV files exist immediately on startup
if (!fs.existsSync(XLSX_PATH) || !fs.existsSync(CSV_PATH)) {
  exportSpreadsheets(store);
}

function isAdminUser(user) {
  if (!user || !user.email) return false;
  const { adminEmail } = getUpiConfig();
  return user.email.trim().toLowerCase() === adminEmail;
}

function getSubscription(uid) {
  if (!uid) return null;
  const sub = store.subscriptions[uid];
  if (!sub) return null;
  if (sub.end && sub.end < Date.now()) {
    delete store.subscriptions[uid];
    saveStore(store);
    return null;
  }
  return sub;
}

function getLatestReview(uid) {
  if (!uid) return null;
  const matches = store.reviews.filter((r) => r.uid === uid);
  if (!matches.length) return null;
  matches.sort((a, b) => (b.submittedAt || 0) - (a.submittedAt || 0));
  return matches[0];
}

const TRACE_PASS_TTL_MS = 60 * 1000;
const activeTracePasses = new Map();

function trialKeyFor(user, visitorId) {
  if (user && user.uid) return 'user:' + user.uid;
  if (visitorId) return 'guest:' + visitorId;
  return 'guest:anon';
}

function getTrialStatus(user, visitorId) {
  const limit = getUpiConfig().freeTrials;
  const key = trialKeyFor(user, visitorId);
  const used = Number((store.trials && store.trials[key] && store.trials[key].used) || 0);
  const remaining = Math.max(0, limit - used);
  return { used, limit, remaining };
}

function consumeDebugAccess(user, visitorId) {
  // Paid users and admins always have unlimited visual debugging
  if (hasDebugAccess(user)) {
    return { allowed: true, usedTrial: false, paid: true, trials: getTrialStatus(user, visitorId) };
  }
  const key = trialKeyFor(user, visitorId);
  const status = getTrialStatus(user, visitorId);
  if (status.remaining <= 0) {
    return { allowed: false, usedTrial: false, paid: false, trials: status };
  }
  if (!store.trials) store.trials = {};
  store.trials[key] = {
    used: status.used + 1,
    email: user ? user.email : '',
    lastUsedAt: Date.now(),
  };
  saveStore(store);
  // Grant a short-lived trace pass so /api/execute/{python,cpp,c} does not double-charge this click
  activeTracePasses.set(key, Date.now() + TRACE_PASS_TTL_MS);
  return { allowed: true, usedTrial: true, paid: false, trials: getTrialStatus(user, visitorId) };
}

function canExecuteTrace(user, visitorId) {
  if (hasDebugAccess(user)) return true;
  const key = trialKeyFor(user, visitorId);
  const exp = activeTracePasses.get(key) || 0;
  if (exp > Date.now()) return true;
  activeTracePasses.delete(key);
  return false;
}

function hasDebugAccess(user) {
  if (!user) return false;
  if (isAdminUser(user)) return true;
  if (getSubscription(user.uid)) return true;
  const rev = getLatestReview(user.uid);
  if (rev && rev.status === 'pending' && rev.instantAccess === true && PLANS[rev.plan]) {
    return true;
  }
  return false;
}

function addMonths(timestampMs, months) {
  const d = new Date(timestampMs);
  d.setMonth(d.getMonth() + months);
  return d.getTime();
}

function formatIstDay(ts) {
  const ist = new Date(ts + 5.5 * 3600 * 1000);
  return ist.toISOString().slice(0, 10);
}

function buildUpiUrl({ upiId, payeeName, amountPaise, note }) {
  // Exact 5 params expected by CodeVisual frontend validator w_()
  const params = new URLSearchParams();
  params.set('pa', upiId);
  params.set('pn', payeeName);
  params.set('am', (amountPaise / 100).toFixed(2));
  params.set('cu', 'INR');
  params.set('tn', note);
  return 'upi://pay?' + params.toString();
}

function createManualCheckout(user, planId) {
  if (!user) {
    const err = new Error('Sign in with Google to continue.');
    err.status = 401;
    throw err;
  }
  const cfg = getUpiConfig();
  if (!cfg.upiId) {
    const err = new Error('UPI_ID is not configured on this server.');
    err.status = 500;
    throw err;
  }
  const plan = PLANS[planId];
  if (!plan) {
    const err = new Error('Invalid plan selected.');
    err.status = 400;
    throw err;
  }

  // Generate unique 12-char payment note (CL + 10 uppercase hex chars)
  let note;
  do {
    note = 'CL' + crypto.randomBytes(5).toString('hex').toUpperCase();
  } while (store.orders[note]);

  const url = buildUpiUrl({
    upiId: cfg.upiId,
    payeeName: 'CodeVisual', // must match frontend validator r.get('pn') === 'CodeVisual'
    amountPaise: plan.amount,
    note,
  });

  store.orders[note] = {
    note,
    uid: user.uid,
    email: user.email,
    name: user.displayName || user.email,
    plan: plan.id,
    amount: plan.amount,
    status: 'created',
    createdAt: Date.now(),
  };
  saveStore(store);

  return {
    plan: plan.id,
    amount: plan.amount,
    note,
    url,
  };
}

function submitManualUtr(user, { plan: planId, note, utr }) {
  if (!user) {
    const err = new Error('Sign in with Google to continue.');
    err.status = 401;
    throw err;
  }
  const cleanNote = String(note || '').trim().toUpperCase();
  const cleanUtr = String(utr || '').trim();
  const plan = PLANS[planId];

  if (!plan) {
    const err = new Error('Invalid plan selected.');
    err.status = 400;
    throw err;
  }
  if (!/^\d{12}$/.test(cleanUtr)) {
    const err = new Error('Enter a valid 12-digit UTR number from your receipt.');
    err.status = 400;
    throw err;
  }

  const order = store.orders[cleanNote];
  if (!order || order.uid !== user.uid || order.plan !== plan.id) {
    const err = new Error('Payment note not found for this account. Reopen checkout and try again.');
    err.status = 400;
    throw err;
  }

  const existingPending = store.reviews.find((r) => r.uid === user.uid && r.status === 'pending');
  if (existingPending) {
    const err = new Error('You already have a payment awaiting review.');
    err.status = 409;
    throw err;
  }

  const duplicateUtr = store.reviews.find((r) => r.utr === cleanUtr && r.status !== 'rejected');
  if (duplicateUtr) {
    const err = new Error('This UTR has already been submitted.');
    err.status = 409;
    throw err;
  }

  const cfg = getUpiConfig();
  const review = {
    id: 'rev-' + crypto.randomBytes(6).toString('hex'),
    uid: user.uid,
    name: user.displayName || user.email,
    email: user.email,
    plan: plan.id,
    amount: plan.amount,
    note: cleanNote,
    utr: cleanUtr,
    status: 'pending',
    instantAccess: cfg.instantAccess,
    submittedAt: Date.now(),
    reviewedAt: null,
    expiresAt: null,
    reason: '',
  };

  order.status = 'submitted';
  order.utr = cleanUtr;
  store.reviews.unshift(review);
  saveStore(store);

  return review;
}

function listReviews(adminUser, { history = false, day = '', cursor = null } = {}) {
  if (!isAdminUser(adminUser)) {
    const err = new Error('Admin access required.');
    err.status = 403;
    throw err;
  }

  if (day) {
    const rows = store.reviews.filter(
      (r) => r.status === 'approved' && r.reviewedAt && formatIstDay(r.reviewedAt) === day
    );
    const total = rows.reduce((sum, r) => sum + (r.amount || 0), 0);
    return { day, total, rows, cursor: null };
  }

  const filtered = store.reviews.filter((r) => (history ? r.status !== 'pending' : r.status === 'pending'));
  const start = cursor ? Number(cursor) : 0;
  const pageSize = 30;
  const rows = filtered.slice(start, start + pageSize);
  const nextCursor = start + pageSize < filtered.length ? String(start + pageSize) : null;
  return { rows, cursor: nextCursor };
}

function decideManual(adminUser, { id, decision, verified, reason }) {
  if (!isAdminUser(adminUser)) {
    const err = new Error('Admin access required.');
    err.status = 403;
    throw err;
  }
  const rev = store.reviews.find((r) => r.id === id);
  if (!rev) {
    const err = new Error('Payment record not found.');
    err.status = 404;
    throw err;
  }
  if (rev.status !== 'pending') {
    const err = new Error('This payment has already been reviewed.');
    err.status = 409;
    throw err;
  }

  const now = Date.now();
  if (decision === 'approved') {
    if (!verified) {
      const err = new Error('Confirm that you matched the credit and UTR in your bank account.');
      err.status = 400;
      throw err;
    }
    const plan = PLANS[rev.plan];
    const current = getSubscription(rev.uid);
    const baseTime = current && current.end > now ? current.end : now;
    const end = addMonths(baseTime, plan.months);
    rev.status = 'approved';
    rev.reviewedAt = now;
    rev.expiresAt = end;
    rev.reason = '';
    store.subscriptions[rev.uid] = {
      plan: plan.id,
      start: current ? current.start : now,
      end,
      approvedBy: adminUser.email,
      utr: rev.utr,
    };
  } else if (decision === 'rejected') {
    rev.status = 'rejected';
    rev.reviewedAt = now;
    rev.reason = String(reason || 'Credit not found').trim().slice(0, 120);
  } else {
    const err = new Error('Invalid decision.');
    err.status = 400;
    throw err;
  }

  if (store.orders[rev.note]) {
    store.orders[rev.note].status = rev.status;
  }
  saveStore(store);
  return rev;
}

module.exports = {
  PLANS,
  CSV_PATH,
  XLSX_PATH,
  getUpiConfig,
  isAdminUser,
  getSubscription,
  getLatestReview,
  hasDebugAccess,
  getTrialStatus,
  consumeDebugAccess,
  canExecuteTrace,
  createManualCheckout,
  submitManualUtr,
  listReviews,
  decideManual,
  exportNow: () => exportSpreadsheets(store),
};
