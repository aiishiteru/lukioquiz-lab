/* ---------- Kaavaeditori / formula editor (2026-12-10) ----------
   Like the equation editor in Abitti and the Sanoma Pro math books: the student writes formulas (fractions, powers,
   roots, integrals …) in a WYSIWYG field and sees them rendered. Library: MathLive 0.111.4 (MIT, Arno Gourdol),
   self-hosted in shared/vendor/mathlive/ (no CDN) and loaded only when a math, physics or chemistry task needs it.
   Two uses:
   - ME.answer(input, opts): the answer field of an open calculation (type num) becomes a math field. Its LaTeX is
     converted with OP.latexToMath (shared/engine.js) into the plain form OP.checkTyped already reads, and written back
     into the original <input>, so automatic checking works exactly as before.
   - ME.text(textarea, opts): written answers (type open, YO written tasks) and the scratch pad ("Laskupaperi", every
     maa/mab/fy/ke task) become a text box where Ctrl+E (as in Abitti) or the ∑ button puts a math field at the caret;
     it stays in the answer as a rendered formula. Stored as text with $…$ LaTeX in the original (hidden) textarea.
   ME.renderAll(root) renders [data-me] elements (own answers shown back to the student).
   If the library cannot load (offline), the plain input and textarea keep working. */
(function () {
  const OP = window.OP, esc = OP.esc;
  const ME = window.ME = {};
  ME.SUBJECTS = ['maa', 'mab', 'fy', 'ke'];
  ME.on = sid => ME.SUBJECTS.includes(sid);
  const dir = () => new URL((/\/arkisto\//.test(location.pathname) ? '../../' : '../') + 'shared/vendor/mathlive/', document.baseURI).href;
  let loading = null;
  ME.ready = () => !!(window.MathfieldElement && window.MathLive);
  ME.load = () => loading || (loading = new Promise((res, rej) => {
    if (ME.ready()) return res();
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = dir() + 'mathlive-static.css'; document.head.appendChild(css);
    const sc = document.createElement('script'); sc.src = dir() + 'mathlive.min.js';
    sc.onload = () => {
      try {
        const M = window.MathfieldElement;
        M.fontsDirectory = dir() + 'fonts/'; M.soundsDirectory = null; M.plonkSound = null; M.keypressSound = null;
        M.decimalSeparator = ',';
        const kb = window.mathVirtualKeyboard;
        if (kb) kb.addEventListener('geometrychange', () => { const h = kb.visible ? Math.round(kb.boundingRect.height) : 0;
          document.body.style.paddingBottom = h ? h + 'px' : ''; const a = document.activeElement; if (h && a && a.tagName === 'MATH-FIELD') setTimeout(() => a.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 50); });
        res();
      } catch (e) { rej(e); }
    };
    sc.onerror = () => { loading = null; rej(new Error('Kaavaeditori ei latautunut')); };
    document.head.appendChild(sc);
  }));
  const tex = l => { try { return window.MathLive.convertLatexToMarkup(l); } catch (e) { return `<code>${esc(l)}</code>`; } };
  /* text with $…$ formulas → HTML; formulas get data-k (their index) so a click can edit them */
  const split = s => { const parts = []; const re = /\$([^$]+)\$/g; let last = 0, m; while ((m = re.exec(s))) { parts.push({ t: s.slice(last, m.index) }, { f: m[1], at: m.index, len: m[0].length }); last = re.lastIndex; } parts.push({ t: s.slice(last) }); return parts; };
  ME.html = (s, edit) => { let k = 0; return split(String(s || '')).map(p => p.f != null
    ? `<span class="me-f"${edit ? ` data-k="${k++}" role="button" tabindex="0" title="Muokkaa kaavaa"` : ''}>${ME.ready() ? tex(p.f) : esc('$' + p.f + '$')}</span>`
    : esc(p.t).replace(/\n/g, '<br>')).join(''); };
  ME.has = s => /\$[^$]+\$/.test(String(s || ''));
  ME.renderAll = (root = document) => { const els = [...root.querySelectorAll('[data-me]:not(textarea):not(input)')].filter(e => ME.has(e.textContent)); if (!els.length) return;
    ME.load().then(() => els.forEach(e => { if (e.isConnected && !e.dataset.meDone) { e.innerHTML = ME.html(e.textContent); e.dataset.meDone = '1'; } })).catch(() => {}); };

  const mkField = (value, label) => { const mf = new window.MathfieldElement(); mf.setAttribute('math-virtual-keyboard-policy', 'auto'); mf.setAttribute('aria-label', label || 'Kaava');
    mf.className = 'me-mf'; mf.smartFence = true; mf.value = value || ''; return mf; };
  /* Enter (and Shift/Alt+Enter) handled before MathLive sees it */
  const onEnter = (mf, f) => mf.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); f(e); } }, { capture: true });
  /* symbol buttons shared by the answer field and the formula panel; # marks where the cursor goes */
  ME.ANS_KEYS = 6; /* the answer field shows only the first ones (no integral, subscript or degree sign) */
  ME.KEYS = [['a/b', '\\frac{#@}{#?}', 'Murtoluku'], ['xⁿ', '#@^{#?}', 'Potenssi'], ['√', '\\sqrt{#0}', 'Neliöjuuri'], ['ⁿ√', '\\sqrt[#?]{#0}', 'Juuri'], ['π', '\\pi', 'Pii'],
    ['·10ⁿ', '\\cdot10^{#?}', 'Kymmenpotenssi'], ['∫', '\\int_{#?}^{#?}#0\\,\\mathrm{d}x', 'Integraali'], ['xₙ', '#@_{#?}', 'Alaindeksi'], ['°', '^{\\circ}', 'Aste']];
  const keysHTML = (extra, n) => `<div class="me-keys" role="toolbar" aria-label="Kaavasymbolit">${ME.KEYS.slice(0, n || ME.KEYS.length).concat(extra || []).map(([l, t, a]) => `<button type="button" class="btn sm ghost" data-me-key="${esc(t)}" aria-label="${esc(a)}" title="${esc(a)}">${esc(l)}</button>`).join('')}</div>`;
  const wireKeys = (box, mf) => box.querySelectorAll('[data-me-key]').forEach(b => { b.onmousedown = e => e.preventDefault();
    b.onclick = e => { e.preventDefault(); mf.executeCommand(['insert', b.dataset.meKey, { selectionMode: 'placeholder', focus: true }]); mf.focus(); mf.dispatchEvent(new Event('input')); }; });

  /* ---- answer field of an open calculation ---- */
  ME.answer = (input, o = {}) => {
    if (!input || input.dataset.me) return;
    input.dataset.me = '1';
    ME.load().then(() => {
      if (!input.isConnected) return;
      const mf = mkField(o.latex != null ? o.latex : input.value, 'Vastaus kaavana');
      const sync = () => { const l = mf.value; input.value = OP.latexToMath(l); if (o.onInput) o.onInput(input.value, l); };
      mf.addEventListener('input', sync); input.meSync = sync; /* the check button reads the field even after a programmatic change */
      onEnter(mf, () => { sync(); if (o.onEnter) o.onEnter(); });
      const focused = document.activeElement === input;
      input.hidden = true; input.tabIndex = -1; input.after(mf);
      const syms = o.syms; if (syms) { syms.innerHTML = keysHTML(o.many ? [['tai', '\\text{ tai }', 'Toinen ratkaisu']] : [], ME.ANS_KEYS).replace(/^<div[^>]*>|<\/div>$/g, ''); wireKeys(syms, mf); }
      const lbl = document.querySelector(`label[for="${input.id}"]`); if (lbl) lbl.onclick = e => { e.preventDefault(); mf.focus(); };
      if (o.latex == null && input.value) sync();
      if (focused || o.focus) mf.focus();
      o.ready && o.ready(mf);
    }).catch(() => { input.dataset.me = ''; });
  };

  /* ---- text with formulas (written answers, the scratch pad): Abitti-style ----
     The <textarea> stays as the stored value (text with $…$ formulas) but is hidden; the student writes in a
     contenteditable box. Ctrl+E (or the ∑ button) puts a math field right at the caret, inside the text, and it stays
     there as a rendered, editable formula. Enter, Esc, Ctrl+E or an arrow key at its edge goes back to the text. */
  const ZW = '​';
  const isBox = n => n && n.nodeType === 1 && n.classList.contains('me-box');
  ME.text = (ta, o = {}) => {
    if (!ta || ta.dataset.me) return;
    ta.dataset.me = '1';
    ME.load().then(() => {
      if (!ta.isConnected) return;
      const wrap = document.createElement('div'); wrap.className = 'me-ed';
      wrap.innerHTML = `<div class="me-bar"><button type="button" class="btn sm" data-me-open title="Lisää kaava (Ctrl+E)">∑ Kaava</button><span class="muted xs">Ctrl+E lisää kaavan kursorin kohdalle · Enter tai nuolinäppäin palaa tekstiin</span></div>
        <div class="me-rich ${esc(ta.className)}" contenteditable="true" role="textbox" aria-multiline="true" spellcheck="${ta.getAttribute('spellcheck') || 'false'}" data-ph="${esc(ta.placeholder || '')}"></div>${keysHTML()}`;
      const rich = wrap.querySelector('.me-rich'), keys = wrap.querySelector('.me-keys');
      rich.setAttribute('aria-label', o.label || ta.getAttribute('aria-label') || 'Vastaus');
      keys.hidden = true;
      let active = null, range = null, pending = null;
      /* contenteditable → text with $…$ */
      const ser = n => { let out = ''; n.childNodes.forEach(c => {
        if (c.nodeType === 3) out += c.data;
        else if (isBox(c)) { const v = c.firstChild.value.trim(); if (v) out += '$' + v + '$'; }
        else if (c.nodeName === 'BR') out += '\n';
        else { if (/^(DIV|P)$/.test(c.nodeName) && out && !out.endsWith('\n')) out += '\n'; out += ser(c); } }); return out; };
      const value = () => { let v = ser(rich).replace(/​/g, ''); if (rich.lastChild && rich.lastChild.nodeName === 'BR') v = v.replace(/\n$/, ''); return v; };
      const sync = () => { const v = value(); if (v !== ta.value) { ta.value = v; ta.dispatchEvent(new Event('input', { bubbles: true })); } rich.classList.toggle('empty', !v); };
      const caret = (node, off) => { const r = document.createRange(); r.setStart(node, off); r.collapse(true); rich.focus({ preventScroll: true }); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); range = r.cloneRange(); };
      /* caret right after / before a formula box: into the zero-width text node next to it */
      const beside = (b, after) => { let t = after ? b.nextSibling : b.previousSibling;
        if (!t || t.nodeType !== 3) { t = document.createTextNode(ZW); after ? b.after(t) : b.before(t); }
        caret(t, after ? (t.data.startsWith(ZW) ? 1 : 0) : t.data.length - (t.data.endsWith(ZW) ? 1 : 0)); };
      /* removes a formula box and leaves the caret where it was */
      const drop = b => { const p = b.previousSibling, n = b.nextSibling; b.remove(); sync(); keys.hidden = true; active = null;
        if (p && p.nodeType === 3) caret(p, p.data.length); else if (n && n.nodeType === 3) caret(n, 0);
        else { const r = document.createRange(); r.selectNodeContents(rich); r.collapse(false); rich.focus(); getSelection().removeAllRanges(); getSelection().addRange(r); } };
      const leave = (b, after) => { const mf = b.firstChild;
        if (!mf.value.trim()) return drop(b);
        beside(b, after);
        keys.hidden = true; active = null; };
      /* erases one character (or line break, or a symbol of the next formula) on the text side of a formula box */
      const erase = (b, back) => {
        let n = back ? b.previousSibling : b.nextSibling;
        while (n) {
          const next = back ? n.previousSibling : n.nextSibling;
          if (n.nodeType === 3) { const ch = [...n.data.replace(/\u200b/g, '')]; if (ch.length) { back ? ch.pop() : ch.shift(); n.data = ch.join('') || ZW; caret(n, back ? n.data.length : 0); sync(); return; } n.remove(); n = next; continue; }
          if (n.nodeName === 'BR') { n.remove(); beside(b, !back); sync(); return; }
          if (isBox(n)) { const mf = n.firstChild; mf.focus(); mf.executeCommand(back ? 'moveToMathfieldEnd' : 'moveToMathfieldStart'); mf.executeCommand(back ? 'deleteBackward' : 'deleteForward'); if (!mf.value.trim()) drop(n); else sync(); return; }
          n = next;
        }
        beside(b, !back); };
      /* the formula box next to a collapsed caret in the text (zero-width spaces do not count), or null */
      const near = fwd => { const sel = getSelection(); if (!sel.isCollapsed || !sel.rangeCount) return null;
        const n = sel.anchorNode, off = sel.anchorOffset; let x = null;
        if (n.nodeType === 3) { const rest = fwd ? n.data.slice(off) : n.data.slice(0, off); if (rest.replace(/\u200b/g, '') === '') x = fwd ? n.nextSibling : n.previousSibling; }
        else x = n.childNodes[fwd ? off : off - 1];
        return isBox(x) ? x : null; };
      const box = latex => {
        const b = document.createElement('span'); b.className = 'me-box'; b.contentEditable = 'false';
        const mf = mkField(latex, 'Kaava'); b.appendChild(mf);
        mf.addEventListener('input', sync);
        mf.addEventListener('focus', () => { active = mf; keys.hidden = false; });
        mf.addEventListener('blur', () => setTimeout(() => { if (document.activeElement === mf) return; if (active === mf) { active = null; keys.hidden = true; }
          if (b.isConnected && !mf.value.trim()) { b.remove(); sync(); } }, 200));
        mf.addEventListener('keydown', e => { const k = e.key;
          if (k === 'Enter' || k === 'Escape' || k === 'Tab' || ((e.ctrlKey || e.metaKey) && (k === 'e' || k === 'E'))) { e.preventDefault(); e.stopPropagation(); leave(b, !(k === 'Tab' && e.shiftKey)); return; }
          /* erasing like text: Backspace in an empty formula removes it; at its start (or Delete at its end) it goes on erasing the text beside it */
          if ((k === 'Backspace' || k === 'Delete') && !e.ctrlKey && !e.metaKey && !e.altKey) { const back = k === 'Backspace';
            if (!mf.value.trim()) { e.preventDefault(); e.stopPropagation(); drop(b); }
            else if (mf.selectionIsCollapsed && mf.position === (back ? 0 : mf.lastOffset)) { e.preventDefault(); e.stopPropagation(); keys.hidden = true; active = null; erase(b, back); } } }, { capture: true });
        mf.addEventListener('move-out', e => { const d = e.detail && e.detail.direction; if (d === 'forward' || d === 'backward') { e.preventDefault(); leave(b, d === 'forward'); } });
        return b; };
      const fill = s => { rich.textContent = ''; split(s).forEach(p => {
        if (p.f != null) { rich.appendChild(box(p.f)); rich.appendChild(document.createTextNode(ZW)); }
        else p.t.split('\n').forEach((line, i) => { if (i) rich.appendChild(document.createElement('br')); if (line) rich.appendChild(document.createTextNode(line)); }); });
        if (rich.lastChild && rich.lastChild.nodeName === 'BR') rich.appendChild(document.createElement('br')); rich.classList.toggle('empty', !s); };
      const insert = () => {
        let r = range && rich.contains(range.startContainer) ? range : null;
        if (!r) { r = document.createRange(); r.selectNodeContents(rich); r.collapse(false); }
        r.deleteContents(); const b = box(''), z = document.createTextNode(ZW); r.insertNode(z); r.insertNode(b);
        sync(); const mf = b.firstChild; active = mf; keys.hidden = false; b.scrollIntoView({ block: 'nearest' });
        /* a new math field takes about 100 ms before it accepts focus: keys typed meanwhile are kept and passed on */
        pending = { mf, buf: '' }; let n = 0;
        const go = () => { mf.focus(); if (document.activeElement === mf || ++n > 40) { const p = pending; pending = null; if (p && document.activeElement === mf) { if (p.buf) { mf.executeCommand(['typedText', p.buf]); sync(); } if (p.out) leave(mf.parentNode, true); } else if (p && p.buf) { mf.value = p.buf; sync(); } } else setTimeout(go, 16); }; /* a timer, not requestAnimationFrame: that never fires in a hidden tab */
        go(); };
      fill(ta.value);
      ta.hidden = true; ta.after(wrap); ta.me = { insert, focus: () => rich.focus() };
      const lbl = ta.id && document.querySelector(`label[for="${ta.id}"]`); if (lbl) lbl.onclick = e => { e.preventDefault(); rich.focus(); };
      const ob = wrap.querySelector('[data-me-open]'); ob.onmousedown = e => e.preventDefault(); ob.onclick = e => { e.preventDefault(); insert(); };
      keys.querySelectorAll('[data-me-key]').forEach(k => { k.onmousedown = e => e.preventDefault();
        k.onclick = e => { e.preventDefault(); const mf = active; if (!mf) return; mf.executeCommand(['insert', k.dataset.meKey, { selectionMode: 'placeholder', focus: true }]); mf.focus(); sync(); }; });
      const track = () => { if (!rich.isConnected) return document.removeEventListener('selectionchange', track); const sel = getSelection(); if (sel.rangeCount && rich.contains(sel.anchorNode)) range = sel.getRangeAt(0).cloneRange(); };
      document.addEventListener('selectionchange', track);
      rich.addEventListener('input', sync);
      rich.addEventListener('beforeinput', e => { if (pending) { e.preventDefault(); if (e.data) pending.buf += e.data; } }); /* text that arrives without key events (IME, autocomplete) */
      rich.addEventListener('paste', e => { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text/plain')); });
      rich.addEventListener('keydown', e => {
        if (pending) { e.preventDefault(); if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) pending.buf += e.key; else if (e.key === 'Enter' || e.key === 'Escape') pending.out = true; return; }
        if ((e.ctrlKey || e.metaKey) && (e.key === 'e' || e.key === 'E')) { e.preventDefault(); track(); insert(); return; }
        if (e.key === 'Enter') { e.preventDefault(); document.execCommand('insertLineBreak'); return; }
        /* Backspace right after a formula (Delete right before it) erases into it one symbol at a time, like text */
        if ((e.key === 'Backspace' || e.key === 'Delete') && !e.ctrlKey && !e.metaKey && !e.altKey) { const back = e.key === 'Backspace', b = near(!back);
          if (b) { e.preventDefault(); const mf = b.firstChild; mf.focus(); mf.executeCommand(back ? 'moveToMathfieldEnd' : 'moveToMathfieldStart'); mf.executeCommand(back ? 'deleteBackward' : 'deleteForward');
            if (!mf.value.trim()) drop(b); else sync(); return; } }
        /* an arrow key next to a formula goes into it */
        if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.shiftKey) { const fwd = e.key === 'ArrowRight', next = near(fwd);
          if (isBox(next)) { e.preventDefault(); const mf = next.firstChild; mf.focus(); mf.executeCommand(fwd ? 'moveToMathfieldStart' : 'moveToMathfieldEnd'); } }
      });
      if (o.focus) rich.focus();
    }).catch(() => { ta.dataset.me = ''; });
  };
})();
