/* ---------- Laskin / scientific calculator (2026-12-10) ----------
   In every math, physics and chemistry task (the subjects of a/mathed.js). Runs entirely in the browser: no library,
   nothing is saved to Supabase. The open/closed choice is remembered in localStorage 'eduvia.calc'.
   - CALC.eval(str, deg): parses and evaluates an expression → number (NaN if unreadable).
     Decimal comma or point; + − × ÷ * / ^ ² ³, parentheses, implicit multiplication (2π, 3(4+1), 2sin30),
     sin cos tan and their inverses (asin / sin⁻¹), ln, log (base 10), √ and sqrt, |abs|, x!, x%, π, e, Ans.
   - CALC.fmt(v): number → Finnish display (comma, ·10ⁿ for very large or small values).
   - CALC.tex(v): number → LaTeX for the formula editor's answer field (2{,}5 and 1{,}2\cdot10^{-3}).
   - CALC.html(o): the panel markup; CALC.mount(root, o) binds it. The panel keeps its state in CALC.st, so the app
     can re-render it at any time; key presses only update the panel, never re-render the app. */
(function () {
  const OP = window.OP, esc = OP.esc;
  const CALC = window.CALC = {};
  const KEY = 'eduvia.calc';
  CALC.isOpen = () => { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  CALC.setOpen = v => { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {} };
  const st = CALC.st = { expr: '', res: null, err: false, ans: 0, hist: [], deg: true, done: false };
  try { const d = localStorage.getItem(KEY + '.deg'); if (d === '0') st.deg = false; } catch (e) {}

  /* ---- engine ---- */
  const FN = { sin: 1, cos: 1, tan: 1, asin: 1, acos: 1, atan: 1, ln: 1, log: 1, sqrt: 1, abs: 1 };
  const norm = s => String(s == null ? '' : s)
    .replace(/sin⁻¹|arcsin/g, 'asin').replace(/cos⁻¹|arccos/g, 'acos').replace(/tan⁻¹|arctan/g, 'atan').replace(/\blg\b/g, 'log')
    .replace(/[×·⋅∙*]/g, '*').replace(/[÷:∶]/g, '/').replace(/[−–—]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/\s+/g, '');
  function tokens(s) {
    const out = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      const num = s.slice(i).match(/^(\d+([.,]\d*)?|[.,]\d+)(E[+-]?\d+)?/);
      if (num) { out.push({ t: 'n', v: parseFloat(num[0].replace(',', '.')) }); i += num[0].length; continue; }
      const id = s.slice(i).match(/^(Ans|asin|acos|atan|sin|cos|tan|ln|log|sqrt|abs|pi|e)/);
      if (id) { const w = id[0]; out.push(w === 'pi' ? { t: 'n', v: Math.PI } : w === 'e' ? { t: 'n', v: Math.E } : w === 'Ans' ? { t: 'ans' } : { t: 'f', v: w }); i += w.length; continue; }
      if (c === 'π') { out.push({ t: 'n', v: Math.PI }); i++; continue; }
      if (c === '√') { out.push({ t: 'f', v: 'sqrt' }); i++; continue; }
      if ('+-*/^()!%|'.includes(c)) { out.push({ t: c }); i++; continue; }
      throw new Error('merkki ' + c);
    }
    return out;
  }
  const fact = n => { if (n < 0 || n !== Math.floor(n) || n > 170) return NaN; let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; };
  const snap = v => (Math.abs(v) < 1e-12 ? 0 : v);
  CALC.eval = (str, deg = st.deg, ans = st.ans) => {
    let tk, i = 0;
    try { tk = tokens(norm(str)); } catch (e) { return NaN; }
    if (!tk.length) return NaN;
    const peek = () => tk[i] || {}, take = t => { if (peek().t === t) { i++; return true; } return false; };
    const toRad = x => (deg ? x * Math.PI / 180 : x), fromRad = x => (deg ? x * 180 / Math.PI : x);
    const apply = (f, x) => {
      switch (f) {
        case 'sin': return snap(Math.sin(toRad(x)));
        case 'cos': return snap(Math.cos(toRad(x)));
        case 'tan': { if (deg && Math.abs(((x % 180) + 180) % 180 - 90) < 1e-9) return NaN; return snap(Math.tan(toRad(x))); }
        case 'asin': return fromRad(Math.asin(x));
        case 'acos': return fromRad(Math.acos(x));
        case 'atan': return fromRad(Math.atan(x));
        case 'ln': return Math.log(x);
        case 'log': return Math.log10(x);
        case 'sqrt': return Math.sqrt(x);
        case 'abs': return Math.abs(x);
      }
      return NaN;
    };
    const startsPrimary = () => { const t = peek().t; return t === 'n' || t === 'ans' || t === 'f' || t === '('; };
    function expr() { let v = term(); for (;;) { if (take('+')) v += term(); else if (take('-')) v -= term(); else return v; } }
    function term() { let v = unary(); for (;;) { if (take('*')) v *= unary(); else if (take('/')) v /= unary(); else if (startsPrimary() || (peek().t === '|' && absOpen === 0)) v *= unary(); else return v; } }
    function unary() { if (take('-')) return -unary(); if (take('+')) return unary(); return power(); }
    function power() { const b = postfix(); if (take('^')) return Math.pow(b, unary()); return b; }
    function postfix() { let v = primary(); for (;;) { if (take('!')) v = fact(v); else if (take('%')) v /= 100; else return v; } }
    let absOpen = 0;
    function primary() {
      const t = tk[i++] || {};
      if (t.t === 'n') return t.v;
      if (t.t === 'ans') return ans;
      if (t.t === '(') { const v = expr(); take(')'); return v; } /* a missing ")" at the end is forgiven, as on a pocket calculator */
      if (t.t === '|') { absOpen++; const v = expr(); absOpen--; if (!take('|')) throw new Error('|'); return Math.abs(v); }
      if (t.t === 'f') { if (peek().t === '(') { i++; const v = expr(); take(')'); return apply(t.v, v); } return apply(t.v, power()); }
      throw new Error('odotettiin lukua');
    }
    try { const v = expr(); if (i !== tk.length) return NaN; return isFinite(v) ? v : NaN; } catch (e) { return NaN; }
  };

  /* ---- formatting ---- */
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const parts = v => { /* → { m: '1,2345', e: -5 } or { m: '17,31', e: 0 } */
    if (v === 0) return { m: '0', e: 0 };
    const a = Math.abs(v);
    if (a >= 1e10 || a < 1e-6) { const [m, e] = v.toExponential(9).split('e'); return { m: m.replace(/\.?0+$/, '').replace('.', ','), e: +e }; }
    return { m: String(Number(v.toPrecision(10))).replace('.', ','), e: 0 };
  };
  CALC.fmt = v => { if (!isFinite(v)) return 'Virhe'; const p = parts(v); const m = p.m.replace('-', '−'); return p.e ? m + '·10' + String(p.e).split('').map(c => SUP[c]).join('') : m; };
  CALC.tex = v => { const p = parts(v), m = p.m.replace(',', '{,}'); return p.e ? m + '\\cdot10^{' + p.e + '}' : m; };
  CALC.plain = v => { const p = parts(v); return p.e ? p.m + '*10^(' + p.e + ')' : p.m; };

  /* ---- panel ---- */
  /* [label, inserted text, class, aria-label] */
  const KEYS = [
    ['sin', 'sin(', 'fn'], ['cos', 'cos(', 'fn'], ['tan', 'tan(', 'fn'], ['log', 'log(', 'fn', 'Kymmenkantainen logaritmi'], ['ln', 'ln(', 'fn', 'Luonnollinen logaritmi'], ['√', '√(', 'fn', 'Neliöjuuri'],
    ['7', '7'], ['8', '8'], ['9', '9'], ['÷', '÷', 'op', 'Jaettuna'], ['(', '(', 'fn'], [')', ')', 'fn'],
    ['4', '4'], ['5', '5'], ['6', '6'], ['×', '×', 'op', 'Kertaa'], ['x²', '²', 'fn', 'Toiseen'], ['xʸ', '^', 'fn', 'Potenssiin'],
    ['1', '1'], ['2', '2'], ['3', '3'], ['−', '−', 'op', 'Miinus'], ['π', 'π', 'fn', 'Pii'], ['Ans', 'Ans', 'fn', 'Edellinen tulos'],
    ['0', '0'], [',', ',', '', 'Desimaalipilkku'], ['⌫', '#back', 'fn', 'Poista merkki'], ['+', '+', 'op', 'Plus'], ['#deg', '#deg', 'fn'], ['=', '#eq', 'eq', 'Laske']];
  CALC.html = (o = {}) => `<aside class="calc-pane ${o.inline ? 'inline' : ''}" id="calc-pane" aria-label="Laskin">
    <div class="calc-h"><b>${o.icon || ''}Laskin</b><span class="muted xs">Kirjoita tai paina, Enter laskee</span><button type="button" class="icon-btn sm" data-act="calcToggle" aria-label="Sulje laskin" title="Sulje laskin">${o.close || '×'}</button></div>
    <div class="calc-d"><input id="calc-in" class="calc-in" type="text" inputmode="none" autocomplete="off" spellcheck="false" aria-label="Lasku" value="${esc(st.expr)}">
      <output class="calc-r ${st.err ? 'err' : ''}" id="calc-r" aria-live="polite">${st.err ? 'Laskua ei voitu laskea' : st.res == null ? '0' : esc(CALC.fmt(st.res))}</output></div>
    <div class="calc-g">${KEYS.map(([l, t, c, a]) => t === '#deg'
      ? `<button type="button" class="ck fn" data-ck="#deg" title="Kulmayksikkö: paina vaihtaaksesi" aria-label="Kulmayksikkö ${st.deg ? 'asteet' : 'radiaanit'}">${st.deg ? 'DEG' : 'RAD'}</button>`
      : `<button type="button" class="ck ${c || ''}" data-ck="${esc(t)}"${a ? ` aria-label="${esc(a)}"` : ''}>${esc(l)}</button>`).join('')}</div>
    <div class="calc-f"><button type="button" class="btn sm" data-ck="#clear">C</button>${o.target ? `<button type="button" class="btn sm primary grow" data-ck="#use">Vie tulos vastaukseen</button>` : ''}</div>
    ${st.hist.length ? `<ol class="calc-hist" aria-label="Laskuhistoria">${st.hist.slice(0, 4).map((h, k) => `<li><button type="button" data-ck="#hist" data-k="${k}" title="Käytä tätä laskua"><span>${esc(h.e)}</span><b>${esc(CALC.fmt(h.v))}</b></button></li>`).join('')}</ol>` : ''}
  </aside>`;

  /* binds the panel the app rendered with CALC.html(o); redraw = after "=", to show the new history row */
  CALC.mount = (root, o = {}, redraw) => {
    let pane = root && root.querySelector('#calc-pane'); if (!pane) return;
    if (redraw) { const tmp = document.createElement('div'); tmp.innerHTML = CALC.html(o); const n = tmp.firstElementChild; pane.replaceWith(n); pane = n; }
    const inp = pane.querySelector('#calc-in'), out = pane.querySelector('#calc-r');
    /* on a phone the system keyboard would cover the panel: the on-screen keys are used instead (inputmode=none);
       with a real keyboard the field is typed into directly */
    if (matchMedia('(pointer: fine)').matches) inp.removeAttribute('inputmode');
    const show = () => { out.classList.toggle('err', st.err); out.textContent = st.err ? 'Laskua ei voitu laskea' : st.res == null ? '0' : CALC.fmt(st.res); };
    const preview = () => { st.expr = inp.value; st.done = false; st.err = false; const v = CALC.eval(st.expr); if (!isNaN(v)) st.res = v; show(); };
    const put = t => {
      /* after "=", a number starts a new calculation and an operator continues from the result */
      if (st.done) { st.done = false; if (/^[+\-−×÷*/^²%!]/.test(t)) inp.value = 'Ans'; else inp.value = ''; }
      const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a;
      inp.value = inp.value.slice(0, a) + t + inp.value.slice(b);
      const p = a + t.length; preview(); if (matchMedia('(pointer: fine)').matches) inp.focus(); inp.setSelectionRange(p, p);
    };
    const eq = () => {
      const e = inp.value.trim(); if (!e) return;
      const v = CALC.eval(e);
      if (isNaN(v)) { st.err = true; show(); return; }
      st.res = v; st.ans = v; st.err = false; st.done = true; st.expr = e;
      if (!st.hist.length || st.hist[0].e !== e) st.hist.unshift({ e, v }); st.hist.length = Math.min(st.hist.length, 20);
      CALC.mount(root, o, true);
    };
    inp.addEventListener('input', preview);
    if (redraw && matchMedia('(pointer: fine)').matches) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    inp.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); eq(); } else if (e.key === 'Escape') { e.preventDefault(); inp.blur(); } });
    pane.querySelectorAll('[data-ck]').forEach(b => {
      b.onmousedown = e => e.preventDefault(); /* keep the caret in the expression */
      b.onclick = e => {
        e.preventDefault(); const k = b.dataset.ck;
        if (k === '#eq') return eq();
        if (k === '#clear') { inp.value = ''; st.expr = ''; st.res = null; st.err = false; st.done = false; show(); return; }
        if (k === '#back') { st.done = false; const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a, head = inp.value.slice(0, a);
          const n = a !== z ? 0 : ((['asin(', 'acos(', 'atan(', 'sin(', 'cos(', 'tan(', 'log(', 'ln(', '√(', 'Ans'].find(w => head.endsWith(w)) || head.slice(-1)).length);
          inp.value = head.slice(0, a - n) + inp.value.slice(z); inp.setSelectionRange(a - n, a - n); preview(); return; }
        if (k === '#deg') { st.deg = !st.deg; try { localStorage.setItem(KEY + '.deg', st.deg ? '1' : '0'); } catch (x) {} b.textContent = st.deg ? 'DEG' : 'RAD'; b.setAttribute('aria-label', 'Kulmayksikkö ' + (st.deg ? 'asteet' : 'radiaanit')); preview(); return; }
        if (k === '#hist') { const h = st.hist[+b.dataset.k]; if (h) { inp.value = h.e; st.done = false; preview(); inp.focus(); } return; }
        if (k === '#use') { if (st.res == null || st.err) { const v = CALC.eval(inp.value); if (isNaN(v)) { st.err = true; show(); return; } st.res = v; }
          if (o.onUse) o.onUse(st.res); return; }
        put(k);
      };
    });
  };
})();
