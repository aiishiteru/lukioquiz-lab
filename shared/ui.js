/* Shared UI plumbing: icons, tiny view router with event delegation, toasts, confetti,
   rewarded-ad overlay and the floating prototype switcher. Styling is left to each prototype
   through CSS variables (see shared.css). */
(function () {
const OP = window.OP;
const P = {
  home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22"/><path d="M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  right: '<path d="m9 18 6-6-6-6"/>', left: '<path d="m15 18-6-6 6-6"/>',
  arrowLeft: '<path d="m12 19-7-7 7-7M19 12H5"/>', arrowRight: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/>',
  play: '<path d="M6 3l14 9-14 9z"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  tv: '<rect x="2" y="7" width="20" height="15" rx="2"/><path d="m17 2-5 5-5-5"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2A3 3 0 0 0 12.2 8h-.9a2.3 2.3 0 0 0 0 4.6h1.4a2.3 2.3 0 0 1 0 4.6h-.9a3 3 0 0 1-2.6-1.2M12 6v2M12 17.2V19"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.8 9.8 0 0 0-6.7 2.7L3 8"/><path d="M3 3v5h5"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  sword: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/>',
  crown: '<path d="m2 6 4 12h12l4-12-6 5-4-7-4 7z"/><path d="M6 21h12"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A5.6 5.6 0 0 0 22 9.8C22 5.5 17.5 2 12 2z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
  refresh: '<path d="M21 12a9 9 0 0 1-15 6.7L3 16M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5M3 21v-5h5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  sidebar: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9.5 4v16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  swap: '<path d="m16 3 4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>',
  map: '<path d="M14.1 5.1 9.9 2.9a2 2 0 0 0-1.8 0L3.6 5.1a1 1 0 0 0-.6.9v14.4a1 1 0 0 0 1.4.9l3.7-1.9a2 2 0 0 1 1.8 0l4.2 2.2a2 2 0 0 0 1.8 0l4.5-2.2a1 1 0 0 0 .6-.9V4.1a1 1 0 0 0-1.4-.9l-3.7 1.9a2 2 0 0 1-1.8 0zM9 3v16M15 5v16"/>',
  half: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><path d="M22 10v6"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 15h10"/>'
};
OP.ic = (name, size = 18, cls = '') => `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;

OP.params = new URLSearchParams(location.search);
OP.embedded = OP.params.get('embed') === '1';
OP.reducedMotion = () => document.documentElement.hasAttribute('data-lite') || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
/* ---------- light mode (2026-12-14) ----------
   Without hardware acceleration the browser draws everything on the CPU, and the animations, moving gradients and
   transparent layers then make the page lag badly. The WebGL renderer tells it: no WebGL at all, or a software renderer
   (SwiftShader, llvmpipe, Microsoft Basic Render Driver). Then <html data-lite> turns animations, transitions and blur
   off (a/style.css), OP.reducedMotion() is true (count-ups, confetti, coin counter, closing menus), and the app shows how
   to turn acceleration on (liteBar in a/app.js). Profiili → Ulkoasu → Kevyt tila: auto | on | off (localStorage
   'eduvia.lite'). The test page's fake server (tools/test/fake-supabase.js) sets EDUVIA_LITE_DEFAULT = 'off' (?lite=auto or
   ?lite=on to try it), because the smoke test's headless Chrome draws in software. */
OP.gpuInfo = (() => { let v = null; return () => {
  if (v) return v; v = { soft: false, name: '' };
  try {
    const c = document.createElement('canvas'), gl = c.getContext('webgl') || c.getContext('experimental-webgl');
    if (!gl) v.soft = true;
    else {
      const x = gl.getExtension('WEBGL_debug_renderer_info'); v.name = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
      v.soft = /swiftshader|llvmpipe|softpipe|basic render|software|mesa offscreen/i.test(v.name);
      const l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext();
    }
  } catch (e) { /* no answer: assume acceleration is on */ }
  return v; }; })();
OP.liteSetting = () => { let v = null; try { v = localStorage.getItem('eduvia.lite'); } catch (e) {} return v || window.EDUVIA_LITE_DEFAULT || 'auto'; };
OP.liteAuto = () => OP.liteSetting() === 'auto' && OP.gpuInfo().soft;
OP.applyLite = () => { const s = OP.liteSetting(), on = s === 'on' || (s === 'auto' && OP.gpuInfo().soft); document.documentElement.toggleAttribute('data-lite', on); return on; };
OP.setLite = v => { try { if (v === 'auto') localStorage.removeItem('eduvia.lite'); else localStorage.setItem('eduvia.lite', v); } catch (e) {} return OP.applyLite(); };
OP.applyLite();

/* ---------- router ---------- */
OP.makeApp = cfg => {
  const app = { view: cfg.start || 'home', p: {}, stack: [], cleanups: [], store: cfg.store, state: cfg.state || {} };
  const cleanup = () => { app.cleanups.forEach(f => { try { f(); } catch (e) {} }); app.cleanups = []; };
  app.onLeave = f => app.cleanups.push(f);
  app.go = (view, p = {}, opt = {}) => {
    if (!cfg.views[view]) { console.warn('Unknown view', view); return; }
    cleanup();
    if (!opt.replace) app.stack.push({ view: app.view, p: app.p });
    if (app.stack.length > 30) app.stack.shift();
    app.view = view; app.p = p; app.render();
    if (!opt.keepScroll) window.scrollTo({ top: 0 });
  };
  app.back = fallback => { cleanup(); const prev = app.stack.pop(); app.view = prev ? prev.view : (fallback || cfg.start); app.p = prev ? prev.p : {}; app.render(); window.scrollTo({ top: 0 }); };
  /* 2026-12-14: every click redraws the whole page, so entry animations (a card's rise, a sheet's backdrop fade and pop)
     replayed on everything already on screen and the page seemed to flash behind an open sheet. An element that was there
     before the redraw (same first class, same animation, same start of text) is shown at once; new or changed ones
     (the next question, a right/wrong answer with its own animation, a newly opened sheet) still animate. A state class
     (.on, .sel) does not make an element new: the first class and the text say what it is. Classes with an entry
     animation are learned from the animations that run, so no list of them has to be kept here. */
  const entryClasses = new Set();
  const textKey = el => (el.textContent || '').replace(/\s+/g, ' ').slice(0, 120);
  const firstClass = el => ((el.getAttribute('class') || '').trim().split(/\s+/)[0]) || '';
  const entrySnap = () => {
    const m = new Map();
    entryClasses.forEach(c => cfg.root.querySelectorAll('.' + CSS.escape(c)).forEach(el => {
      if (firstClass(el) !== c) return;
      const names = getComputedStyle(el).animationName; if (!names || names === 'none') return;
      const t = textKey(el); names.split(/,\s*/).forEach(n => { const k = c + '\u0001' + n + '\u0001' + t; m.set(k, (m.get(k) || 0) + 1); });
    }));
    return m;
  };
  const entryCalm = before => {
    if (typeof CSSAnimation === 'undefined' || !document.getAnimations) return;
    document.getAnimations().forEach(a => {
      const fx = a.effect, el = fx && fx.target;
      if (!(a instanceof CSSAnimation) || !el || fx.pseudoElement || !cfg.root.contains(el) || fx.getTiming().iterations === Infinity) return;
      const c = firstClass(el); if (!c) return;
      entryClasses.add(c);
      const k = c + '\u0001' + a.animationName + '\u0001' + textKey(el), n = before.get(k);
      if (n) { before.set(k, n - 1); a.finish(); }
    });
  };
  app.render = () => {
    const body = cfg.views[app.view](app.p, app);
    const before = entrySnap();
    cfg.root.innerHTML = cfg.layout ? cfg.layout(body, app) : body;
    cfg.root.dataset.view = app.view;
    entryCalm(before);
    if (cfg.after) cfg.after(app);
  };
  app.refresh = () => { const y = window.scrollY; app.render(); window.scrollTo({ top: y }); };
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-go],[data-act]');
    if (!el || el.closest('.op-switch') || el.disabled) return;
    e.preventDefault();
    const d = Object.assign({}, el.dataset);
    if (d.go === 'back') return app.back();
    if (d.go) return app.go(d.go, d);
    const f = cfg.actions && cfg.actions[d.act];
    if (f) f(d, el, e, app); else console.warn('Missing action', d.act);
  });
  if (cfg.onKey) document.addEventListener('keydown', e => { if (!e.target.closest('input,textarea,select,[contenteditable],math-field')) cfg.onKey(e, app); });
  app.render();
  setTimeout(() => {
    const v = OP.params.get('view');
    if (v && cfg.views[v]) app.go(v, {}, { replace: true });
    /* not on eduvia.fi: demo modes change the signed-in user's XP and results */
    if (OP.params.get('demo') && cfg.demo && !/(^|\.)eduvia\.fi$/.test(location.hostname)) cfg.demo(OP.params.get('demo'), app);
  }, 0);
  return app;
};

/* ---------- feedback helpers ---------- */
OP.toast = (html, kind = '') => {
  let box = document.querySelector('.op-toasts');
  if (!box) { box = document.createElement('div'); box.className = 'op-toasts'; box.setAttribute('role', 'status'); document.body.appendChild(box); }
  const t = document.createElement('div'); t.className = 'op-toast ' + kind; t.innerHTML = html; box.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 2800);
};
OP.confetti = (colors = ['#ffd43b', '#4dabf7', '#69db7c', '#ff8787', '#b197fc'], count = 120) => {
  if (OP.reducedMotion() || OP.embedded) return;
  const c = document.createElement('canvas'); c.className = 'op-confetti';
  const dpr = window.devicePixelRatio || 1; c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  document.body.appendChild(c); const g = c.getContext('2d'); g.scale(dpr, dpr);
  const parts = Array.from({ length: count }, () => ({ x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 13 - 4,
    s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, col: colors[Math.floor(Math.random() * colors.length)] }));
  let f = 0;
  const tick = () => {
    g.clearRect(0, 0, innerWidth, innerHeight);
    parts.forEach(p => { p.vy += 0.38; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.col; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); });
    if (++f < 150) requestAnimationFrame(tick); else c.remove();
  };
  tick();
};
/* animated number counter for reward screens */
OP.countUp = (el, to, ms = 900) => {
  if (!el) return; if (OP.reducedMotion() || OP.embedded) { el.textContent = OP.fmt(to); return; }
  const t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / ms); el.textContent = OP.fmt(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};

/* ---------- real rewarded ads (2026-12-12): Google H5 Games Ads, adBreak({ type: 'reward' }) ----------
   On the published site (tools/build-private.mjs adds the adsbygoogle loader and the adBreak shim) a reward button asks
   Google for a rewarded ad. If one is available, beforeReward() offers it and the student starts it with a click; the
   reward comes only from adViewed() (watched to the end). Dismissed early: no reward. No ad (Google said no, the
   account is not approved for H5 ads yet, or nothing came in 8 s): a message, and nothing is used up.
   Locally and in tests there is no adBreak, so the simulated demo ad below is shown instead. */
OP.h5 = () => typeof window.adBreak === 'function';
const h5Offer = (reward, label, onYes) => {
  const wrap = document.createElement('div');
  wrap.className = 'op-ad'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-label', 'Palkintomainos');
  wrap.innerHTML = `<div class="op-ad-box"><div class="op-ad-top"><span class="op-ad-tag">Palkintomainos</span></div>
    <p class="op-ad-offer">Katso lyhyt mainos loppuun, niin saat <b>+${OP.esc(String(reward))} ${OP.esc(label)}</b>. Jos suljet mainoksen kesken, palkintoa ei tule.</p>
    <div class="op-ad-actions"><button class="op-ad-skip" type="button">Ei nyt</button><button class="op-ad-claim" type="button">Katso mainos</button></div></div>`;
  document.body.appendChild(wrap);
  const close = () => { wrap.classList.add('out'); setTimeout(() => wrap.remove(), 250); };
  wrap.querySelector('.op-ad-skip').onclick = close;
  const go = wrap.querySelector('.op-ad-claim'); go.focus();
  go.onclick = () => { close(); onYes(); };
};
OP.h5Reward = ({ name = 'palkinto', reward, label, onReward }) => {
  let offered = false, settled = false;
  const none = () => { if (offered || settled) return; settled = true; OP.toast('Mainosta ei ole juuri nyt saatavilla. Yritä hetken päästä uudelleen.', 'bad'); };
  const timer = setTimeout(none, 8000);
  OP.toast('Haetaan mainosta…');
  window.adBreak({ type: 'reward', name,
    beforeReward: show => { if (settled) return; offered = true; clearTimeout(timer); h5Offer(reward, label, () => show()); },
    adViewed: () => { if (settled) return; settled = true; onReward && onReward(reward); },
    adDismissed: () => { if (settled) return; settled = true; OP.toast('Mainos suljettiin ennen loppua, joten palkintoa ei tullut.', 'bad'); },
    adBreakDone: () => { clearTimeout(timer); none(); } });
};
/* a full-screen ad between screens (H5 'next'): onDone always runs once, also when there is no ad (at most 2.5 s wait) */
OP.h5Break = (name, onDone) => {
  let done = false, shown = false;
  const fin = () => { if (done) return; done = true; onDone && onDone(); };
  const timer = setTimeout(() => { if (!shown) fin(); }, 2500);
  window.adBreak({ type: 'next', name, beforeAd: () => { shown = true; clearTimeout(timer); }, adBreakDone: () => { clearTimeout(timer); fin(); } });
};

/* ---------- rewarded ad (simulated, never shown during a quiz) ---------- */
OP.rewardedAd = ({ reward = OP.AD_REWARD, label = 'kolikkoa', onReward, seconds = 5, creative, name } = {}) => {
  if (OP.h5()) return OP.h5Reward({ name, reward, label, onReward });
  const cr = creative || { brand: 'Lukulamppu', line: 'Kirjaston e-kirjat ja äänikirjat lukiolaisille.' };
  const wrap = document.createElement('div');
  wrap.className = 'op-ad'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-label', 'Palkintomainos');
  wrap.innerHTML = `<div class="op-ad-box">
    <div class="op-ad-top"><span class="op-ad-tag">Mainos · demo</span><span class="op-ad-count" aria-live="polite">${seconds}</span></div>
    <div class="op-ad-creative" ${cr.art ? `style="${OP.adArt(cr)}"` : ''}><div class="op-ad-art"><span></span><span></span><span></span></div>
      <div class="op-ad-copy"><b>${OP.esc(cr.brand)}</b><p>${OP.esc(cr.line)} Kuvitteellinen esimerkkimainos.</p></div></div>
    <div class="op-ad-bar"><i></i></div>
    <div class="op-ad-actions"><button class="op-ad-skip" type="button">Sulje ilman palkintoa</button>
      <button class="op-ad-claim" type="button" disabled>Lunasta +${reward} ${label}</button></div></div>`;
  document.body.appendChild(wrap);
  const claim = wrap.querySelector('.op-ad-claim'), count = wrap.querySelector('.op-ad-count'), bar = wrap.querySelector('.op-ad-bar i');
  const t0 = performance.now(); let done = false, raf;
  const loop = () => {
    const k = Math.min(1, (performance.now() - t0) / (seconds * 1000));
    bar.style.width = (k * 100) + '%'; count.textContent = Math.ceil(seconds * (1 - k));
    if (k >= 1) { claim.disabled = false; count.textContent = 'valmis'; claim.focus(); return; }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  const close = () => { cancelAnimationFrame(raf); wrap.classList.add('out'); setTimeout(() => wrap.remove(), 250); };
  wrap.querySelector('.op-ad-skip').onclick = close;
  claim.onclick = () => { if (done) return; done = true; close(); onReward && onReward(reward); };
};

/* ---------- floating prototype switcher ---------- */
OP.PROTOS = [
  { id: 'a', name: 'Eduvia', tag: 'A' }, { id: 'a2', name: 'Eduvia Aggressive', tag: 'A+' }, { id: 'a3', name: 'Eduvia Lumo', tag: 'A3' }, { id: 'b', name: 'Kärki Arena', tag: 'B' }, { id: 'c', name: 'Lumo', tag: 'C' },
  { id: 'd', name: 'Kipinä', tag: 'D' }, { id: 'e', name: 'Revontuli', tag: 'E' }, { id: 'f', name: 'Virta', tag: 'F' }];
/* The prototype menu is hidden now that Eduvia Lumo (A3) is the product. Bring it back with ?protos=1
   (remembered in localStorage) or by setting OP.SHOW_PROTOS = true; ?protos=0 hides it again. */
OP.SHOW_PROTOS = false;
OP.mountSwitcher = current => {
  if (OP.embedded) return;
  try {
    const q = new URLSearchParams(location.search).get('protos');
    if (q === '1') localStorage.setItem('eduvia.protos', '1'); else if (q === '0') localStorage.removeItem('eduvia.protos');
    if (!OP.SHOW_PROTOS && localStorage.getItem('eduvia.protos') !== '1') return;
  } catch (e) { if (!OP.SHOW_PROTOS) return; }
  /* archived 2026-12-08: A+ and B-F and the hub are in arkisto/, A and A3 at the repo root */
  const up = /\/arkisto\/[^/]+\/[^/]*$/.test(location.pathname) ? '../../' : '../';
  const dir = id => up + (id === 'a' || id === 'a3' ? '' : 'arkisto/') + id;
  const el = document.createElement('nav'); el.className = 'op-switch'; el.setAttribute('aria-label', 'Prototyypit');
  el.innerHTML = `<button class="op-switch-btn" type="button" aria-expanded="false" title="Vaihda prototyyppiä">${OP.ic('swap', 16)}<span>${current.toUpperCase()}</span></button>
    <div class="op-switch-menu"><a href="${up}arkisto/prototyypit.html" class="op-switch-home">Kaikki prototyypit</a>
    ${OP.PROTOS.map(p => `<a href="${dir(p.id)}/index.html" class="${p.id === current ? 'on' : ''}"><b>${p.tag}</b>${p.name}</a>`).join('')}</div>`;
  document.body.appendChild(el);
  const btn = el.querySelector('.op-switch-btn');
  /* inside the review hub's switcher: switch tabs there instead of nesting pages */
  el.querySelectorAll('.op-switch-menu a').forEach(a => a.addEventListener('click', e => {
    try {
      const hub = window.parent !== window && window.parent.__hubShow ? window.parent : null;
      if (!hub) return;
      e.preventDefault(); el.classList.remove('open');
      const m = a.getAttribute('href').match(/(?:^|\/)([a-f][23]?)\/index\.html/);
      if (m) hub.__hubShow(m[1]); else hub.__hubClose();
    } catch (err) { /* cross-origin: fall back to normal navigation */ }
  }));
  btn.onclick = () => { const o = el.classList.toggle('open'); btn.setAttribute('aria-expanded', o); };
  document.addEventListener('click', e => { if (!el.contains(e.target)) { el.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
};
})();
