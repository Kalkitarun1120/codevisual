/* CodeVisual Gmail / Google Sign-In UI (works locally out-of-the-box + supports real Google OAuth when GOOGLE_CLIENT_ID is set) */
(function () {
  const STYLE_ID = 'cl-auth-modal-style';
  const MODAL_ID = 'cl-auth-modal';

  const GOOGLE_ICON = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="#4285f4" d="M22.6 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6a5.1 5.1 0 0 1-2.3 3.4v2.9h3.7c2.1-2 3.2-4.9 3.2-8.4Z"/>
    <path fill="#34a853" d="M12 23c3 0 5.5-1 7.4-2.7l-3.7-2.8A6.7 6.7 0 0 1 5.8 14H2v3a11 11 0 0 0 10 6Z"/>
    <path fill="#fbbc05" d="M5.8 14a6.6 6.6 0 0 1 0-4V7H2a11 11 0 0 0 0 10l3.8-3Z"/>
    <path fill="#ea4335" d="M12 5.3c1.7 0 3.1.6 4.3 1.7l3.3-3.2A11 11 0 0 0 2 7l3.8 3A6.6 6.6 0 0 1 12 5.3Z"/>
  </svg>`;

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      #${MODAL_ID} {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(9, 8, 17, 0.78);
        backdrop-filter: blur(10px);
        padding: 16px;
        font-family: Inter, system-ui, -apple-system, sans-serif;
      }
      .cl-auth-card {
        width: min(430px, 100%);
        background: #292536;
        border: 3px solid rgba(200, 197, 209, 0.55);
        border-radius: 26px;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65), 0 0 42px rgba(118, 84, 184, 0.25);
        color: #F8F6FC;
        padding: 28px;
        position: relative;
      }
      .cl-auth-close {
        position: absolute;
        top: 14px;
        right: 14px;
        background: transparent;
        border: 0;
        color: #C8C5D1;
        font-size: 22px;
        line-height: 1;
        cursor: pointer;
        width: 30px;
        height: 30px;
        border-radius: 999px;
      }
      .cl-auth-close:hover {
        background: #13111E;
        color: #B9A0F5;
      }
      .cl-auth-brand {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 14px;
        font-family: "JetBrains Mono", monospace;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.04em;
        color: #B9A0F5;
      }
      .cl-auth-card h2 {
        margin: 0 0 6px;
        font-size: 23px;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: #F8F6FC;
      }
      .cl-auth-sub {
        margin: 0 0 20px;
        font-size: 13.5px;
        line-height: 1.5;
        color: #C8C5D1;
      }
      .cl-auth-label {
        display: block;
        font-size: 12.5px;
        font-weight: 600;
        color: #C8C5D1;
        margin-bottom: 6px;
      }
      .cl-auth-input {
        width: 100%;
        box-sizing: border-box;
        background: #13111E;
        border: 2px solid rgba(200, 197, 209, 0.35);
        border-radius: 12px;
        color: #F8F6FC;
        padding: 11px 13px;
        font: 14px Inter, system-ui, sans-serif;
        margin-bottom: 14px;
        outline: none;
        transition: border-color 0.15s ease, box-shadow 0.15s ease;
      }
      .cl-auth-input:focus {
        border-color: #B9A0F5;
        box-shadow: 0 0 0 3px rgba(185, 160, 245, 0.22);
      }
      .cl-auth-submit {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        background: #B9A0F5;
        color: #090811;
        border: 2px solid #B9A0F5;
        border-radius: 999px;
        padding: 12px 16px;
        font: 800 14px Inter, system-ui, sans-serif;
        cursor: pointer;
        box-shadow: 0 0 22px rgba(185, 160, 245, 0.35);
        transition: transform 0.1s ease, background 0.15s ease;
      }
      .cl-auth-submit:hover { background: #F8F6FC; border-color: #F8F6FC; }
      .cl-auth-submit:disabled { opacity: 0.65; cursor: wait; }
      .cl-auth-error {
        margin: -6px 0 12px;
        font-size: 12.5px;
        color: #C8C5D1;
        border-left: 3px solid #7654B8;
        padding-left: 8px;
      }
      .cl-auth-recent {
        margin-bottom: 18px;
      }
      .cl-auth-recent-title {
        font-family: "JetBrains Mono", monospace;
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #B9A0F5;
        margin-bottom: 8px;
      }
      .cl-auth-account {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 9px 12px;
        margin-bottom: 7px;
        background: #13111E;
        border: 2px solid rgba(200, 197, 209, 0.28);
        border-radius: 14px;
        color: #F8F6FC;
        text-align: left;
        cursor: pointer;
        transition: border-color 0.15s ease, box-shadow 0.15s ease;
      }
      .cl-auth-account:hover {
        border-color: #B9A0F5;
        box-shadow: 0 0 16px rgba(185, 160, 245, 0.22);
      }
      .cl-auth-account img {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .cl-auth-account b {
        display: block;
        font-size: 13.5px;
        font-weight: 700;
      }
      .cl-auth-account span {
        display: block;
        font-size: 12px;
        color: #C8C5D1;
      }
      .cl-auth-note {
        margin-top: 14px;
        font-size: 11.5px;
        line-height: 1.45;
        color: #C8C5D1;
        opacity: 0.72;
      }
      .cl-gis-slot {
        display: flex;
        justify-content: center;
        margin: 12px 0 8px;
        min-height: 44px;
      }
    `;
    document.head.appendChild(style);
  }

  function toFirebaseLikeUser(u) {
    if (!u) return null;
    return {
      uid: u.uid,
      email: u.email,
      displayName: u.displayName,
      photoURL: u.photoURL,
      emailVerified: !!u.emailVerified,
      getIdToken: async () => 'session-' + u.uid,
    };
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  let cachedConfig = null;
  let gisLoadPromise = null;
  let prebuiltTokenClient = null;
  let activePopupCallbacks = null;

  function loadGoogleGis() {
    if (gisLoadPromise) return gisLoadPromise;
    gisLoadPromise = new Promise((resolve, reject) => {
      if (window.google && window.google.accounts && window.google.accounts.oauth2) return resolve();
      const existing = document.querySelector('script[src*="accounts.google.com/gsi/client"]');
      if (existing) {
        let tries = 0;
        const poll = setInterval(() => {
          tries++;
          if (window.google && window.google.accounts && window.google.accounts.oauth2) {
            clearInterval(poll);
            resolve();
          } else if (tries > 80) {
            clearInterval(poll);
            gisLoadPromise = null;
            reject(new Error('Could not initialize Google Sign-In script.'));
          }
        }, 100);
        return;
      }
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.defer = true;
      s.onload = () => resolve();
      s.onerror = () => {
        gisLoadPromise = null;
        reject(new Error('Could not load Google Sign-In script.'));
      };
      document.head.appendChild(s);
    });
    return gisLoadPromise;
  }

  function ensureTokenClient(clientId) {
    if (prebuiltTokenClient) return prebuiltTokenClient;
    if (!(window.google && window.google.accounts && window.google.accounts.oauth2)) return null;
    prebuiltTokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: 'openid email profile',
      prompt: 'select_account',
      callback: async (tokenResp) => {
        const cb = activePopupCallbacks;
        activePopupCallbacks = null;
        if (!cb) return;
        if (!tokenResp || tokenResp.error || !tokenResp.access_token) {
          return cb.reject(new Error((tokenResp && tokenResp.error_description) || 'Google sign-in was cancelled.'));
        }
        try {
          const auth = await postGoogleAuth({ accessToken: tokenResp.access_token });
          cb.resolve(auth);
        } catch (err) {
          cb.reject(err);
        }
      },
      error_callback: (err) => {
        const cb = activePopupCallbacks;
        activePopupCallbacks = null;
        if (!cb) return;
        const type = err && err.type;
        if (type === 'popup_closed') {
          cb.reject(new Error('The Google window closed. You can sign in again.'));
        } else if (type === 'popup_failed_to_open') {
          // Automatically fall back to official Google rendered button (works with FedCM / popup blockers)
          openOfficialGoogleButtonFallback(clientId).then(cb.resolve, cb.reject);
        } else {
          cb.reject(new Error('Google sign-in could not start. Check your Authorized JavaScript origins.'));
        }
      },
    });
    return prebuiltTokenClient;
  }

  function openOfficialGoogleButtonFallback(clientId) {
    injectStyles();
    removeModal();
    return new Promise(async (resolve, reject) => {
      const is127 = location.hostname === '127.0.0.1';
      const localhostUrl = location.href.replace('127.0.0.1', 'localhost');
      const overlay = document.createElement('div');
      overlay.id = MODAL_ID;
      overlay.innerHTML = `
        <div class="cl-auth-card" role="dialog" aria-modal="true" aria-labelledby="cl-auth-title">
          <button type="button" class="cl-auth-close" aria-label="Close">&times;</button>
          <div class="cl-auth-brand">${GOOGLE_ICON}<span>Google Sign-In · CodeVisual</span></div>
          <h2 id="cl-auth-title">Sign in with Google</h2>
          <p class="cl-auth-sub">Click Google's official button below to sign in:</p>
          <div class="cl-gis-slot" id="cl-gis-fallback-btn"></div>
          <div class="cl-auth-error" id="cl-auth-err" role="alert" hidden></div>
          ${is127 ? `<a class="cl-auth-account" href="${escapeHtml(localhostUrl)}" style="text-decoration:none;justify-content:center;font-weight:600;color:#B9A0F5;">Switch to ${escapeHtml(localhostUrl)}</a>` : ''}
          <div class="cl-auth-note">
            If the Google button stays blank:<br/>
            1. Add <code>${escapeHtml(location.origin)}</code> to Google Cloud → Credentials → <b>Authorized JavaScript origins</b>.<br/>
            2. Allow popups / disable ad-blockers for this site and press <code>Ctrl+Shift+R</code>.
          </div>
        </div>
      `;
      let settled = false;
      const onKey = (e) => { if (e.key === 'Escape') close(true); };
      const close = (cancelled) => {
        removeModal();
        document.removeEventListener('keydown', onKey);
        if (cancelled && !settled) {
          settled = true;
          reject(new Error('Google sign-in cancelled.'));
        }
      };
      overlay.querySelector('.cl-auth-close').addEventListener('click', () => close(true));
      overlay.addEventListener('click', (e) => { if (e.target === overlay) close(true); });
      document.addEventListener('keydown', onKey);
      document.body.appendChild(overlay);

      try {
        await loadGoogleGis();
        const slot = overlay.querySelector('#cl-gis-fallback-btn');
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: async (resp) => {
            try {
              const auth = await postGoogleAuth({ credential: resp.credential });
              settled = true;
              close(false);
              resolve(auth);
            } catch (err) {
              const errEl = overlay.querySelector('#cl-auth-err');
              if (errEl) { errEl.textContent = err.message; errEl.hidden = false; }
            }
          },
        });
        window.google.accounts.id.renderButton(slot, {
          theme: 'outline',
          size: 'large',
          text: 'continue_with',
          shape: 'pill',
          width: 320,
        });
        setTimeout(() => {
          if (slot && !slot.querySelector('iframe') && !slot.querySelector('[role="button"]')) {
            const errEl = overlay.querySelector('#cl-auth-err');
            if (errEl) {
              errEl.textContent = `Google button did not load for ${location.origin}. Check Authorized JavaScript origins in Google Cloud Console or open on http://localhost:3000.`;
              errEl.hidden = false;
            }
          }
        }, 1800);
      } catch (err) {
        const errEl = overlay.querySelector('#cl-auth-err');
        if (errEl) {
          errEl.textContent = err.message || 'Could not load Google Sign-In script. Check your internet connection or ad-blocker.';
          errEl.hidden = false;
        }
      }
    });
  }

  // Eagerly fetch auth config, load Google GIS, and pre-initialize the token client synchronously
  (async function preloadAuth() {
    try {
      const res = await fetch('/api/auth/config', { cache: 'no-store' });
      if (res.ok) {
        cachedConfig = await res.json();
        if (cachedConfig.mode === 'google-oauth' && cachedConfig.googleClientId) {
          loadGoogleGis().then(() => ensureTokenClient(cachedConfig.googleClientId)).catch(() => {});
        }
      }
    } catch {}
  })();

  function removeModal() {
    const el = document.getElementById(MODAL_ID);
    if (el) el.remove();
  }

  async function fetchMe() {
    const res = await fetch('/api/auth/me', { credentials: 'include', cache: 'no-store' });
    if (!res.ok) return { user: null, session: null, recent: [], mode: 'local-gmail', googleClientId: null };
    const data = await res.json();
    cachedConfig = { mode: data.mode, googleClientId: data.googleClientId };
    return data;
  }

  async function postGoogleAuth(payload) {
    const res = await fetch('/api/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not sign in.');
    return { user: toFirebaseLikeUser(data.user), session: data.session };
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    try { sessionStorage.removeItem('cl1.guest'); } catch {}
  }

  function openGooglePopupDirectly(clientId) {
    // Call synchronously using prebuilt tokenClient to preserve the user click gesture
    const readyClient = ensureTokenClient(clientId);
    if (readyClient) {
      return new Promise((resolve, reject) => {
        activePopupCallbacks = { resolve, reject };
        try {
          readyClient.requestAccessToken({ prompt: 'select_account' });
        } catch (err) {
          activePopupCallbacks = null;
          openOfficialGoogleButtonFallback(clientId).then(resolve, reject);
        }
      });
    }
    // GIS wasn't ready yet — open the official rendered Google button fallback (never silently fails with popup blocked!)
    return openOfficialGoogleButtonFallback(clientId);
  }

  function openSignIn() {
    // One-click direct Google account chooser when Google OAuth is configured
    if (cachedConfig && cachedConfig.mode === 'google-oauth' && cachedConfig.googleClientId) {
      return openGooglePopupDirectly(cachedConfig.googleClientId);
    }

    injectStyles();
    removeModal();

    return new Promise(async (resolve, reject) => {
      let info;
      try {
        info = await fetchMe();
      } catch {
        info = { recent: [], mode: 'local-gmail', googleClientId: null };
      }

      if (info.mode === 'google-oauth' && info.googleClientId) {
        try {
          const auth = await openGooglePopupDirectly(info.googleClientId);
          return resolve(auth);
        } catch (err) {
          return reject(err);
        }
      }

      const overlay = document.createElement('div');
      overlay.id = MODAL_ID;

      const isOAuth = info.mode === 'google-oauth' && !!info.googleClientId;
      const recentHtml = !isOAuth && Array.isArray(info.recent) && info.recent.length
        ? `<div class="cl-auth-recent">
             <div class="cl-auth-recent-title">Recent Gmail accounts</div>
             ${info.recent.map((r, i) => `
               <button type="button" class="cl-auth-account" data-idx="${i}">
                 <img src="${escapeHtml(r.photoURL)}" alt="" />
                 <div>
                   <b>${escapeHtml(r.displayName)}</b>
                   <span>${escapeHtml(r.email)}</span>
                 </div>
               </button>
             `).join('')}
           </div>`
        : '';

      overlay.innerHTML = `
        <div class="cl-auth-card" role="dialog" aria-modal="true" aria-labelledby="cl-auth-title">
          <button type="button" class="cl-auth-close" aria-label="Close">&times;</button>
          <div class="cl-auth-brand">${GOOGLE_ICON}<span>Google Sign-In · CodeVisual</span></div>
          <h2 id="cl-auth-title">Sign in with Google</h2>
          <p class="cl-auth-sub">${isOAuth
            ? 'Choose your Google account to continue to CodeVisual.'
            : 'Enter your Gmail address to create or resume your CodeVisual account on this server.'}</p>
          ${isOAuth ? `<div class="cl-gis-slot" id="cl-gis-btn"></div>` : `
            ${recentHtml}
            <form id="cl-gmail-form" novalidate>
              <label class="cl-auth-label" for="cl-email">Gmail address</label>
              <input class="cl-auth-input" id="cl-email" type="email" autocomplete="email" placeholder="you@gmail.com" required />
              <label class="cl-auth-label" for="cl-name">Name (optional)</label>
              <input class="cl-auth-input" id="cl-name" type="text" autocomplete="name" placeholder="Your name" />
              <div class="cl-auth-error" id="cl-auth-err" role="alert" hidden></div>
              <button type="submit" class="cl-auth-submit" id="cl-auth-submit">${GOOGLE_ICON}<span>Continue with Gmail</span></button>
            </form>
          `}
          <div class="cl-auth-note">${isOAuth
            ? 'Verified securely with Google OAuth 2.0.'
            : 'Local session mode. Your account is saved on this machine in <code>data/auth_store.json</code>. Set <code>GOOGLE_CLIENT_ID</code> to enable live Google OAuth 2.0 verification.'}</div>
        </div>
      `;

      const close = (cancelled) => {
        removeModal();
        document.removeEventListener('keydown', onKey);
        if (cancelled) reject(new Error('Sign-in cancelled.'));
      };
      const onKey = (e) => { if (e.key === 'Escape') close(true); };
      document.addEventListener('keydown', onKey);

      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close(true);
      });
      overlay.querySelector('.cl-auth-close').addEventListener('click', () => close(true));

      document.body.appendChild(overlay);

      if (isOAuth) {
        try {
          await loadGoogleGis();
          window.google.accounts.id.initialize({
            client_id: info.googleClientId,
            callback: async (resp) => {
              try {
                const auth = await postGoogleAuth({ credential: resp.credential });
                close(false);
                resolve(auth);
              } catch (err) {
                close(false);
                reject(err);
              }
            },
          });
          window.google.accounts.id.renderButton(document.getElementById('cl-gis-btn'), {
            theme: 'filled_blue',
            size: 'large',
            text: 'continue_with',
            width: 340,
          });
        } catch (err) {
          close(false);
          reject(err);
        }
        return;
      }

      const emailInput = overlay.querySelector('#cl-email');
      const nameInput = overlay.querySelector('#cl-name');
      const errEl = overlay.querySelector('#cl-auth-err');
      const submitBtn = overlay.querySelector('#cl-auth-submit');

      function showErr(msg) {
        errEl.textContent = msg;
        errEl.hidden = false;
      }

      overlay.querySelectorAll('.cl-auth-account').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const acc = info.recent[Number(btn.dataset.idx)];
          if (!acc) return;
          try {
            btn.disabled = true;
            const auth = await postGoogleAuth({ email: acc.email, name: acc.displayName });
            close(false);
            resolve(auth);
          } catch (err) {
            btn.disabled = false;
            showErr(err.message);
          }
        });
      });

      overlay.querySelector('#cl-gmail-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        errEl.hidden = true;
        const email = emailInput.value.trim().toLowerCase();
        const name = nameInput.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showErr('Please enter a valid Gmail address (e.g. you@gmail.com).');
          emailInput.focus();
          return;
        }
        submitBtn.disabled = true;
        try {
          const auth = await postGoogleAuth({ email, name });
          close(false);
          resolve(auth);
        } catch (err) {
          submitBtn.disabled = false;
          showErr(err.message);
        }
      });

      setTimeout(() => emailInput && emailInput.focus(), 40);
    });
  }

  function requestYouTubeAccessToken() {
    return new Promise(async (resolve, reject) => {
      let clientId = cachedConfig && cachedConfig.googleClientId;
      if (!clientId) {
        try {
          const info = await fetchMe();
          clientId = info && info.googleClientId;
        } catch {}
      }
      if (!clientId) {
        return reject(new Error('GOOGLE_CLIENT_ID is not configured on this server.'));
      }
      let settled = false;
      const done = (fn, val) => {
        if (settled) return;
        settled = true;
        fn(val);
      };
      const start = () => {
        try {
          const client = window.google.accounts.oauth2.initTokenClient({
            client_id: clientId,
            scope: 'https://www.googleapis.com/auth/youtube.readonly',
            prompt: 'consent',
            callback: (resp) => {
              if (!resp || resp.error || !resp.access_token) {
                return done(reject, new Error(resp && resp.error_description || 'YouTube permission was cancelled.'));
              }
              done(resolve, resp.access_token);
            },
            error_callback: (err) => {
              const type = err && err.type;
              if (type === 'popup_closed') done(reject, new Error('Google window closed before checking YouTube.'));
              else if (type === 'popup_failed_to_open') done(reject, new Error('Popup blocked. Allow popups for this site and try again.'));
              else done(reject, new Error('Could not open YouTube verification popup.'));
            },
          });
          client.requestAccessToken({ prompt: 'consent' });
        } catch (err) {
          done(reject, err);
        }
      };
      if (window.google && window.google.accounts && window.google.accounts.oauth2) start();
      else loadGoogleGis().then(start).catch((err) => done(reject, err));
    });
  }

  window.CodeLensAuth = {
    openSignIn,
    requestYouTubeAccessToken,
    fetchMe: async () => {
      const data = await fetchMe();
      return { ...data, user: toFirebaseLikeUser(data.user) };
    },
    logout,
  };
})();
