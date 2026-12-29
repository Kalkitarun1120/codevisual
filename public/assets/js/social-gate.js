/* CodeVisual — Option 1: Real-Time YouTube Data API v3 Subscription Check + Instagram Follow Step */
(function () {
  const YOUTUBE_URL = 'https://www.youtube.com/@Know_migo';
  const INSTAGRAM_URL = 'https://www.instagram.com/know_migo/';
  const MODAL_ID = 'cv-social-gate-modal';
  const STYLE_ID = 'cv-social-gate-style';

  const YT_ICON = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>`;
  const IG_ICON = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;
  const CHECK_ICON = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;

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
        padding: 16px;
        background: rgba(9, 8, 17, 0.80);
        backdrop-filter: blur(8px);
        font-family: Inter, system-ui, -apple-system, sans-serif;
      }
      .cv-sg-card {
        width: min(460px, 100%);
        background: #292536;
        border: 1.5px solid rgba(200, 197, 209, 0.45);
        border-radius: 18px;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65), 0 0 40px rgba(118, 84, 184, 0.22);
        color: #F8F6FC;
        padding: 26px;
        position: relative;
      }
      .cv-sg-close {
        position: absolute;
        top: 14px;
        right: 14px;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 0;
        background: transparent;
        color: #C8C5D1;
        font-size: 22px;
        line-height: 1;
        cursor: pointer;
      }
      .cv-sg-close:hover { background: #13111E; color: #B9A0F5; }
      .cv-sg-brand {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 14px;
      }
      .cv-sg-brand img {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 1.5px solid rgba(185, 160, 245, 0.6);
        object-fit: cover;
      }
      .cv-sg-badge {
        font: 700 10.5px/1 "JetBrains Mono", monospace;
        letter-spacing: 0.9px;
        text-transform: uppercase;
        color: #B9A0F5;
        background: rgba(185, 160, 245, 0.14);
        border: 1px solid rgba(185, 160, 245, 0.45);
        padding: 5px 9px;
        border-radius: 999px;
      }
      .cv-sg-card h2 {
        margin: 0 0 8px;
        font-size: 22px;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: #F8F6FC;
      }
      .cv-sg-sub {
        margin: 0 0 16px;
        font-size: 13.5px;
        line-height: 1.55;
        color: #C8C5D1;
      }
      .cv-sg-steps {
        display: grid;
        gap: 11px;
        margin-bottom: 16px;
      }
      .cv-sg-step {
        padding: 13px 14px;
        border-radius: 12px;
        background: #13111E;
        border: 1px solid rgba(200, 197, 209, 0.25);
        transition: border-color 0.15s ease, background 0.15s ease;
      }
      .cv-sg-step.done {
        border-color: #B9A0F5;
        background: rgba(185, 160, 245, 0.10);
      }
      .cv-sg-step-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .cv-sg-step-info {
        display: flex;
        align-items: center;
        gap: 11px;
        min-width: 0;
      }
      .cv-sg-icon {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        color: #FFFFFF;
      }
      .cv-sg-icon.yt { background: #FF0033; }
      .cv-sg-icon.ig {
        background: linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
      }
      .cv-sg-step-info b { display: block; font-size: 13.5px; color: #F8F6FC; }
      .cv-sg-step-info span { display: block; font-size: 11.5px; color: #C8C5D1; }
      .cv-sg-btns { display: flex; gap: 6px; flex-shrink: 0; }
      .cv-sg-action {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 33px;
        padding: 0 11px;
        border-radius: 8px;
        border: 1px solid rgba(200, 197, 209, 0.35);
        background: #292536;
        color: #F8F6FC;
        font: 700 12px Inter, system-ui, sans-serif;
        text-decoration: none;
        white-space: nowrap;
        cursor: pointer;
      }
      .cv-sg-action:hover { border-color: #B9A0F5; color: #B9A0F5; }
      .cv-sg-action.verify {
        background: rgba(118, 84, 184, 0.28);
        border-color: rgba(185, 160, 245, 0.55);
        color: #F8F6FC;
      }
      .cv-sg-step.done .cv-sg-status { color: #B9A0F5; }
      .cv-sg-status {
        margin-top: 8px;
        font-size: 11.5px;
        line-height: 1.45;
        color: #C8C5D1;
        display: flex;
        align-items: center;
        gap: 5px;
      }
      .cv-sg-unlock {
        width: 100%;
        height: 44px;
        border-radius: 10px;
        border: 1px solid #B9A0F5;
        background: #B9A0F5;
        color: #090811;
        font: 800 14px Inter, system-ui, sans-serif;
        cursor: pointer;
      }
      .cv-sg-unlock:hover:not(:disabled) { background: #F8F6FC; border-color: #F8F6FC; }
      .cv-sg-unlock:disabled {
        background: #13111E;
        border-color: rgba(200, 197, 209, 0.22);
        color: #7D7A8A;
        cursor: not-allowed;
      }
      .cv-sg-error {
        margin: 0 0 12px;
        padding: 8px 10px;
        border-radius: 8px;
        font-size: 12.5px;
        line-height: 1.45;
        color: #F8F6FC;
        background: rgba(118, 84, 184, 0.20);
        border-left: 3px solid #7654B8;
      }
      .cv-sg-progress {
        margin-top: 10px;
        text-align: center;
        font-size: 11.5px;
        color: #C8C5D1;
        opacity: 0.8;
      }
    `;
    document.head.appendChild(style);
  }

  async function getStatus() {
    try {
      const res = await fetch('/api/social/status', { credentials: 'include', cache: 'no-store' });
      if (res.ok) return await res.json();
    } catch {}
    return { requiresGoogleSignIn: true, youtubeClicked: false, youtubeVerified: false, instagramClicked: false, unlocked: false, admin: false };
  }

  async function recordStep(platform) {
    try {
      const res = await fetch('/api/social/step', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ platform }),
      });
      if (res.ok) return await res.json();
    } catch {}
    return null;
  }

  async function verifyYouTubeApi(accessToken) {
    const res = await fetch('/api/social/verify-youtube', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(accessToken ? { accessToken } : {}),
    });
    const data = await res.json();
    return { ok: res.ok, httpStatus: res.status, data };
  }

  async function completeUnlock() {
    const res = await fetch('/api/social/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({}),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Complete both steps first.');
    return data;
  }

  function removeModal() {
    const el = document.getElementById(MODAL_ID);
    if (el) el.remove();
  }

  function open(opts = {}) {
    injectStyles();
    removeModal();

    return new Promise(async (resolve) => {
      let state = await getStatus();
      if (state.unlocked) {
        if (typeof opts.onUnlocked === 'function') opts.onUnlocked(state);
        return resolve(state);
      }

      let ytNote = state.requiresGoogleSignIn
        ? 'Sign in with Google and subscribe — verified live via YouTube API.'
        : state.youtubeVerified
          ? 'Verified subscriber via YouTube Data API v3'
          : 'Subscribe on YouTube, then click "Check" to verify live.';
      let checking = false;
      let errMsg = '';

      const overlay = document.createElement('div');
      overlay.id = MODAL_ID;

      const render = () => {
        const doneCount = (state.youtubeVerified ? 1 : 0) + (state.instagramClicked ? 1 : 0);
        const bothDone = !!state.youtubeVerified && !!state.instagramClicked;
        overlay.innerHTML = `
          <div class="cv-sg-card" role="dialog" aria-modal="true" aria-labelledby="cv-sg-title">
            <button type="button" class="cv-sg-close" aria-label="Close">&times;</button>
            <div class="cv-sg-brand">
              <img src="/assets/knowmigo-logo.png" alt="KnowMigo" />
              <span class="cv-sg-badge">Real-Time YouTube Check · Free</span>
            </div>
            <h2 id="cv-sg-title">Subscribe &amp; Follow to Unlock</h2>
            <p class="cv-sg-sub">Subscribe to <strong>@Know_migo</strong> on YouTube (verified live) and follow on Instagram to unlock unlimited code visualization.</p>
            <div class="cv-sg-steps">
              <div class="cv-sg-step ${state.youtubeVerified ? 'done' : ''}">
                <div class="cv-sg-step-top">
                  <div class="cv-sg-step-info">
                    <div class="cv-sg-icon yt">${YT_ICON}</div>
                    <div>
                      <b>1. YouTube · @Know_migo</b>
                      <span>Real-time subscription check</span>
                    </div>
                  </div>
                  <div class="cv-sg-btns">
                    <a class="cv-sg-action" id="cv-sg-yt-open" href="${YOUTUBE_URL}" target="_blank" rel="noopener noreferrer">Open</a>
                    <button type="button" class="cv-sg-action verify" id="cv-sg-yt-check" ${checking ? 'disabled' : ''}>
                      ${state.youtubeVerified ? CHECK_ICON + 'Verified' : checking ? 'Checking…' : state.requiresGoogleSignIn ? 'Sign in & Check' : 'Check'}
                    </button>
                  </div>
                </div>
                <div class="cv-sg-status">${state.youtubeVerified ? CHECK_ICON : ''}${ytNote}</div>
              </div>
              <div class="cv-sg-step ${state.instagramClicked ? 'done' : ''}">
                <div class="cv-sg-step-top">
                  <div class="cv-sg-step-info">
                    <div class="cv-sg-icon ig">${IG_ICON}</div>
                    <div>
                      <b>2. Instagram · @know_migo</b>
                      <span>Support our page</span>
                    </div>
                  </div>
                  <div class="cv-sg-btns">
                    <a class="cv-sg-action" id="cv-sg-ig-open" href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">
                      ${state.instagramClicked ? CHECK_ICON + 'Followed' : 'Follow'}
                    </a>
                  </div>
                </div>
                <div class="cv-sg-status">Instagram does not provide a follower-check API, so we trust your follow.</div>
              </div>
            </div>
            ${errMsg ? `<div class="cv-sg-error" role="alert">${errMsg}</div>` : ''}
            <button type="button" class="cv-sg-unlock" id="cv-sg-unlock-btn" ${bothDone ? '' : 'disabled'}>
              ${bothDone ? 'Unlock CodeVisual Free' : `Complete both steps (${doneCount}/2)`}
            </button>
            <div class="cv-sg-progress">Visualization stays locked until your YouTube subscription is verified.</div>
          </div>
        `;

        overlay.querySelector('.cv-sg-close').addEventListener('click', () => close(state));

        overlay.querySelector('#cv-sg-yt-open').addEventListener('click', async () => {
          state.youtubeClicked = true;
          const updated = await recordStep('youtube');
          if (updated) state = { ...state, ...updated };
        });

        overlay.querySelector('#cv-sg-yt-check').addEventListener('click', async () => {
          errMsg = '';
          checking = true;
          ytNote = 'Checking your YouTube subscription live…';
          render();
          try {
            if (state.requiresGoogleSignIn && window.CodeLensAuth) {
              await window.CodeLensAuth.openSignIn();
              state.requiresGoogleSignIn = false;
            }
            let result = await verifyYouTubeApi();
            if (result.data && result.data.needsReauth && window.CodeLensAuth && window.CodeLensAuth.requestYouTubeAccessToken) {
              const ytToken = await window.CodeLensAuth.requestYouTubeAccessToken();
              result = await verifyYouTubeApi(ytToken);
            }
            if (!result.ok) {
              errMsg = result.data.error || 'Could not verify YouTube subscription.';
              ytNote = 'Verification incomplete — please try again.';
            } else {
              state = result.data.status || state;
              if (result.data.verified) {
                ytNote = 'Verified subscriber via YouTube Data API v3!';
              } else {
                errMsg = 'Not subscribed yet. Open @Know_migo on YouTube, click Subscribe, then press Check again.';
                ytNote = 'Not subscribed yet (checked live just now).';
              }
            }
          } catch (err) {
            errMsg = err && err.message || 'Sign-in cancelled.';
            ytNote = 'Sign in with Google to verify your YouTube subscription.';
          } finally {
            checking = false;
            render();
          }
        });

        overlay.querySelector('#cv-sg-ig-open').addEventListener('click', async () => {
          state.instagramClicked = true;
          render();
          const updated = await recordStep('instagram');
          if (updated) { state = updated; render(); }
        });

        overlay.querySelector('#cv-sg-unlock-btn').addEventListener('click', async () => {
          if (!state.youtubeVerified || !state.instagramClicked) return;
          try {
            const updated = await completeUnlock();
            state = updated;
            close(state);
            if (typeof opts.onUnlocked === 'function') opts.onUnlocked(state);
          } catch (err) {
            errMsg = err.message;
            render();
          }
        });
      };

      const onKey = (e) => { if (e.key === 'Escape') close(state); };
      const close = (result) => {
        removeModal();
        document.removeEventListener('keydown', onKey);
        resolve(result);
      };
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close(state);
      });
      document.addEventListener('keydown', onKey);

      render();
      document.body.appendChild(overlay);
    });
  }

  window.CodeVisualSocialGate = {
    YOUTUBE_URL,
    INSTAGRAM_URL,
    getStatus,
    open,
  };
})();
