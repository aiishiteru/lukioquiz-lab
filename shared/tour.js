/* Onboarding tour: a reusable spotlight + tooltip walkthrough with no dependencies (2026-11-24).
   OP.tour(cfg) returns { start(i), stop(reason), active() }.
   cfg: { steps, ensure(step) (optional: get the page ready for a step, e.g. switch view), closeSheets() (optional), returnFocus (selector, optional),
          onEnd({ result: 'done' | 'skipped', step }), labels (optional overrides) }
   step: { id, title, body (HTML), target: selector | [selectors] | () => Element, placement: 'auto' | 'bottom' | 'top' | 'right' | 'left',
           when: () => bool (include this step? checked at start), next: 'button label',
           try: { hint, done: () => bool, ok } (the user can try the feature; the spotlit element stays clickable) }
   The page underneath is re-rendered freely: targets are looked up again on every layout pass (resize, scroll, DOM changes).
   A step whose target can't be found shows as a centred card, so the tour never gets stuck. */
(() => {
const OP = window.OP = window.OP || {};
const L0 = { prev: 'Edellinen', next: 'Seuraava', done: 'Valmis', skip: 'Ohita tutoriaali', of: '/', step: 'Vaihe', close: 'Sulje opastus',
  paused: 'Opastus odottaa, kunnes suljet ikkunan.', resume: 'Palaa opastukseen' };
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const visible = el => !!el && el.isConnected && el.getClientRects().length > 0 && el.getBoundingClientRect().width > 0;
const reduced = () => !!(OP.reducedMotion && OP.reducedMotion());

OP.tour = cfg => {
  const L = Object.assign({}, L0, cfg.labels);
  let steps = [], i = 0, root = null, els = {}, raf = 0, mo = null, active = false, lastFocus = null, scrolledFor = -1, found = false, waitT = 0, tried = false, paused = false;

  const find = st => {
    if (!st.target) return null;
    try {
      if (typeof st.target === 'function') { const el = st.target(); return visible(el) ? el : null; }
      for (const sel of [].concat(st.target)) { const el = [...document.querySelectorAll(sel)].find(e => visible(e) && !e.closest('.tour')); if (el) return el; }
    } catch (e) { /* a bad selector must not stop the tour */ }
    return null;
  };
  const appSheetOpen = () => [...document.querySelectorAll('.sheet, .scrim')].some(e => !e.closest('.tour') && visible(e));

  const build = () => {
    root = document.createElement('div'); root.className = 'tour'; root.setAttribute('data-tour', '');
    root.innerHTML = `<div class="tour-block t"></div><div class="tour-block r"></div><div class="tour-block b"></div><div class="tour-block l"></div><div class="tour-catch"></div>
      <div class="tour-hole" aria-hidden="true"></div>
      <div class="tour-pop" role="dialog" aria-modal="false" tabindex="-1" aria-labelledby="tour-t" aria-describedby="tour-b">
        <span class="tour-arrow" aria-hidden="true"></span>
        <div class="tour-head"><span class="tour-count" aria-live="polite"></span><button type="button" class="tour-x icon-btn" data-t="skip" aria-label="${L.close}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
        <h2 id="tour-t" class="tour-title"></h2><div id="tour-b" class="tour-body"></div>
        <p class="tour-try" hidden><span class="tour-try-ic" aria-hidden="true"></span><span class="tour-try-txt"></span></p>
        <div class="tour-dots" aria-hidden="true"></div>
        <div class="tour-foot"><button type="button" class="tour-skip link-btn" data-t="skip">${L.skip}</button><span class="tour-sp"></span>
          <button type="button" class="btn" data-t="prev">${L.prev}</button><button type="button" class="btn primary" data-t="next">${L.next}</button></div>
      </div>
      <div class="tour-mini" role="status" hidden><span>${L.paused}</span><button type="button" class="btn sm" data-t="resume">${L.resume}</button></div>`;
    document.body.appendChild(root);
    ['t', 'r', 'b', 'l'].forEach(k => { els[k] = root.querySelector('.tour-block.' + k); });
    Object.assign(els, { catch: root.querySelector('.tour-catch'), hole: root.querySelector('.tour-hole'), pop: root.querySelector('.tour-pop'), arrow: root.querySelector('.tour-arrow'),
      count: root.querySelector('.tour-count'), title: root.querySelector('.tour-title'), body: root.querySelector('.tour-body'), trybox: root.querySelector('.tour-try'),
      trytxt: root.querySelector('.tour-try-txt'), dots: root.querySelector('.tour-dots'), prev: root.querySelector('[data-t=prev]'), next: root.querySelector('[data-t=next]'),
      skip: root.querySelector('.tour-skip'), mini: root.querySelector('.tour-mini') });
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-t]'); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      ({ prev: () => go(i - 1), next: () => (i >= steps.length - 1 ? stop('done') : go(i + 1)), skip: () => stop('skipped'),
        resume: () => { try { cfg.closeSheets && cfg.closeSheets(); } catch (err) {} schedule(); } })[b.dataset.t]();
    });
  };

  /* ---------- layout ---------- */
  /* rAF for smoothness, plus a timer in case rAF is throttled (background tabs, embedded previews) */
  let pending = false;
  const schedule = () => {
    if (!active || pending) return; pending = true;
    const run = () => { if (!pending) return; pending = false; cancelAnimationFrame(raf); clearTimeout(tm); layout(); };
    let tm = setTimeout(run, 120); raf = requestAnimationFrame(run);
  };
  const setBox = (el, x, y, w, h) => { el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.width = Math.max(0, w) + 'px'; el.style.height = Math.max(0, h) + 'px'; };
  const layout = () => {
    if (!active) return;
    const st = steps[i];
    /* the user opened one of the page's own dialogs while trying something: step aside until it closes */
    const pause = !!st.try && appSheetOpen();
    if (pause !== paused) { paused = pause; root.classList.toggle('paused', paused); els.mini.hidden = !paused; if (!paused) focusPop(); }
    if (paused) return;
    if (st.try && !tried) { let ok = false; try { ok = !!st.try.done(); } catch (e) {} if (ok) { tried = true; showTried(st); } }

    /* on zoomed large screens (--z in a3/style.css) rects are in screen pixels but styles in page pixels */
    const Z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    const vw = document.documentElement.clientWidth / Z, vh = window.innerHeight / Z, el = find(st);
    if (st.target && !el && !found && Date.now() < waitT) { schedule(); return; } /* give a fresh render a moment */
    found = found || !!el;
    if (el && scrolledFor !== i) {
      scrolledFor = i; const r = el.getBoundingClientRect();
      if (r.top / Z < 70 || r.bottom / Z > vh - 20) { el.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' }); setTimeout(schedule, reduced() ? 30 : 420); }
    }
    let hole = null;
    if (el) { const q = el.getBoundingClientRect(), r = { left: q.left / Z, top: q.top / Z, right: q.right / Z, bottom: q.bottom / Z }, p = st.pad != null ? st.pad : 8;
      hole = { x: Math.max(4, r.left - p), y: Math.max(4, r.top - p) }; hole.w = Math.min(vw - 4, r.right + p) - hole.x; hole.h = Math.min(vh - 4, r.bottom + p) - hole.y;
      if (hole.w <= 0 || hole.h <= 0) hole = null; }
    root.classList.toggle('modal', !hole);
    if (hole) {
      setBox(els.hole, hole.x, hole.y, hole.w, hole.h);
      setBox(els.t, 0, 0, vw, hole.y); setBox(els.b, 0, hole.y + hole.h, vw, vh - hole.y - hole.h);
      setBox(els.l, 0, hole.y, hole.x, hole.h); setBox(els.r, hole.x + hole.w, hole.y, vw - hole.x - hole.w, hole.h);
      setBox(els.catch, hole.x, hole.y, hole.w, hole.h); els.catch.hidden = !!st.try;
    } else {
      setBox(els.hole, vw / 2, vh / 2, 0, 0); setBox(els.t, 0, 0, vw, vh); [els.b, els.l, els.r].forEach(e => setBox(e, 0, 0, 0, 0)); els.catch.hidden = true;
    }
    placePop(hole, vw, vh, st.placement || 'auto');
  };
  const placePop = (h, vw, vh, pref) => {
    const pop = els.pop, M = 12, G = 14;
    pop.classList.remove('dock-top', 'dock-bottom', 'centered'); pop.style.left = pop.style.top = pop.style.right = pop.style.bottom = '';
    els.arrow.className = 'tour-arrow';
    if (!h) { pop.classList.add('centered'); return; }
    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    if (vw < 640) { /* phones: dock the card to the edge away from the spotlight */
      const top = h.y + h.h / 2 > vh * 0.5 && h.y > ph + 24;
      pop.classList.add(top ? 'dock-top' : 'dock-bottom'); return;
    }
    const fits = { bottom: h.y + h.h + G + ph < vh - M, top: h.y - G - ph > M, right: h.x + h.w + G + pw < vw - M, left: h.x - G - pw > M };
    const order = pref !== 'auto' && fits[pref] ? [pref] : ['bottom', 'top', 'right', 'left'];
    const side = order.find(s => fits[s]);
    if (!side) { pop.classList.add('dock-bottom'); return; }
    let x, y;
    if (side === 'bottom' || side === 'top') { x = h.x + h.w / 2 - pw / 2; y = side === 'bottom' ? h.y + h.h + G : h.y - G - ph; }
    else { y = h.y + h.h / 2 - ph / 2; x = side === 'right' ? h.x + h.w + G : h.x - G - pw; }
    x = Math.min(Math.max(M, x), vw - pw - M); y = Math.min(Math.max(M, y), vh - ph - M);
    pop.style.left = x + 'px'; pop.style.top = y + 'px';
    els.arrow.classList.add('at-' + side);
    if (side === 'bottom' || side === 'top') els.arrow.style.left = Math.min(Math.max(18, h.x + h.w / 2 - x), pw - 18) + 'px', els.arrow.style.top = '';
    else els.arrow.style.top = Math.min(Math.max(18, h.y + h.h / 2 - y), ph - 18) + 'px', els.arrow.style.left = '';
  };

  /* ---------- steps ---------- */
  const showTried = st => { root.classList.add('tried'); els.trybox.hidden = false; els.trybox.classList.add('ok'); els.trytxt.textContent = st.try.ok || 'Hienoa!'; els.next.classList.add('nudge'); };
  const focusPop = () => { if (els.pop && active && !paused) els.pop.focus({ preventScroll: true }); };
  const go = n => {
    if (!active) return;
    i = Math.min(Math.max(0, n), steps.length - 1);
    const st = steps[i];
    found = false; tried = false; scrolledFor = -1; waitT = Date.now() + 1500;
    try { cfg.ensure && cfg.ensure(st); } catch (e) { /* keep going: the step falls back to a centred card */ }
    els.count.textContent = `${L.step} ${i + 1} ${L.of} ${steps.length}`;
    els.title.textContent = st.title; els.body.innerHTML = st.body || '';
    els.trybox.hidden = !st.try; els.trybox.classList.remove('ok'); els.next.classList.remove('nudge');
    if (st.try) els.trytxt.textContent = st.try.hint;
    els.dots.innerHTML = steps.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'seen' : ''}"></i>`).join('');
    els.prev.hidden = i === 0;
    els.next.textContent = i === steps.length - 1 ? L.done : (st.next || L.next);
    els.skip.hidden = i === steps.length - 1;
    els.pop.setAttribute('aria-modal', st.target ? 'false' : 'true');
    root.classList.toggle('trying', !!st.try); root.classList.remove('tried');
    els.pop.classList.remove('in'); void els.pop.offsetWidth; els.pop.classList.add('in');
    layout(); focusPop();
  };

  /* ---------- keyboard: Esc skips, arrows move, Tab stays inside the card (and the spotlit element while trying) ---------- */
  const onKey = e => {
    if (!active || paused) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return stop('skipped'); }
    const inPop = els.pop.contains(document.activeElement);
    if (inPop && !e.target.closest('input, textarea, select')) {
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); return i >= steps.length - 1 ? stop('done') : go(i + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); return go(i - 1); }
    }
    if (e.key === 'Tab') {
      const st = steps[i], t = st.try && find(st);
      const list = [...els.pop.querySelectorAll(FOCUSABLE)].filter(visible).concat(t ? (t.matches(FOCUSABLE) ? [t] : [...t.querySelectorAll(FOCUSABLE)].filter(visible)) : []);
      if (!list.length) return;
      const k = list.indexOf(document.activeElement);
      e.preventDefault(); e.stopPropagation();
      list[(k + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus();
    } else if (!inPop && !(steps[i].try && find(steps[i]) && find(steps[i]).contains(document.activeElement))) {
      /* keys meant for the page (quiz shortcuts etc.) stay off while the tour runs */
      if (!e.target.closest('input, textarea, select')) e.stopPropagation();
    }
  };

  const start = (n = 0) => {
    if (active) stop('restart');
    steps = (cfg.steps || []).filter(s => { try { return !s.when || s.when(); } catch (e) { return false; } });
    if (!steps.length) return false;
    lastFocus = document.activeElement; active = true; paused = false;
    build();
    if (reduced()) root.classList.add('still');
    addEventListener('resize', schedule); addEventListener('scroll', schedule, true); document.addEventListener('keydown', onKey, true);
    mo = new MutationObserver(m => { if (m.some(r => !(r.target.closest && r.target.closest('.tour')))) schedule(); });
    mo.observe(document.body, { childList: true, subtree: true });
    go(n);
    return true;
  };
  const stop = reason => {
    if (!active) return;
    active = false; cancelAnimationFrame(raf);
    removeEventListener('resize', schedule); removeEventListener('scroll', schedule, true); document.removeEventListener('keydown', onKey, true);
    mo && mo.disconnect(); mo = null;
    const st = steps[i];
    if (root) { const r = root; r.classList.add('out'); setTimeout(() => r.remove(), reduced() ? 0 : 180); root = null; }
    /* give focus back where it was, or (when that element was re-rendered away) to cfg.returnFocus */
    const back = lastFocus && lastFocus.isConnected && lastFocus !== document.body ? lastFocus : cfg.returnFocus && [...document.querySelectorAll(cfg.returnFocus)].find(visible);
    if (back && back.focus) back.focus({ preventScroll: true });
    if (reason !== 'restart') try { cfg.onEnd && cfg.onEnd({ result: reason === 'done' ? 'done' : 'skipped', step: st && st.id }); } catch (e) {}
  };
  return { start, stop, active: () => active };
};
})();
