/* Shared game engine: content index, quiz sessions, scoring, progression, dailies,
   achievements, shop, ads, leaderboards and ranked tiers. UI-agnostic; every prototype uses it. */
(function () {
const OP = window.OP;
const D = OP.DATA;

/* ---------- utilities ---------- */
OP.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* Integral limits in escaped HTML: '∫₀^∞', '∫ₐᵇ', '[F]₀^π', '[eˣ]₀^(ln 3)' get stacked or raised limits instead of
   plain sub/superscript characters, which some fonts draw badly (₀ looked like the letter o). Only touches text after ∫ or ]. */
OP.mathHTML = (() => {
  const SUB = '₀₁₂₃₄₅₆₇₈₉₋₊ₐₑₓₙᵢₜ', SUBN = '0123456789−+aexnit', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵃᵇᵉⁿˣ', SUPN = '0123456789−+abenx';
  const plain = (s, from, to) => [...s].map(c => { const i = from.indexOf(c); return i < 0 ? c : to[i]; }).join('');
  const re = /([∫\]])([₀₁₂₃₄₅₆₇₈₉₋₊ₐₑₓₙᵢₜ,]*[₀₁₂₃₄₅₆₇₈₉ₐₑₓₙᵢₜ])(?:\^(\([^()]*\)|[^\s,.;:)\]]+)|([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵃᵇᵉⁿˣ]+))?/g;
  return h => String(h).replace(re, (m, sign, lo, upCaret, upSup) => {
    const low = plain(lo, SUB, SUBN), up = upCaret ? upCaret.replace(/^\((.*)\)$/, '$1') : upSup ? plain(upSup, SUP, SUPN) : '';
    return sign === '∫' ? `∫<span class="int-lim"><span>${up}</span><span>${low}</span></span>`
      : `]<span class="int-lim ev"><span>${up}</span><span>${low}</span></span>`;
  });
})();
OP.fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
OP.pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
OP.hash = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
OP.rng = seed => { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
OP.shuffle = (arr, rnd = Math.random) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
OP.dayKey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
/* Monday of the current week as a day key: weekly scores belong to it (state.weekId) and reset when it changes.
   The leaderboard function on the server uses the same Monday (Europe/Helsinki). */
/* ---------- events: XP / coin multipliers the admin page sets ("2x XP -viikonloppu"), loaded in a/progress.js ---------- */
OP.EVENTS = [];
OP.activeEvent = (t = Date.now()) => {
  const on = OP.EVENTS.filter(e => Date.parse(e.starts_at) <= t && t < Date.parse(e.ends_at));
  if (!on.length) return null;
  return { name: on.map(e => e.name).join(' + '), xp: Math.max(...on.map(e => +e.xp_mult || 1)), coins: Math.max(...on.map(e => +e.coin_mult || 1)),
    ends: Math.min(...on.map(e => Date.parse(e.ends_at))) };
};
OP.evXp = n => { const e = OP.activeEvent(); return e && n > 0 ? Math.round(n * e.xp) : n; };
OP.evCoins = n => { const e = OP.activeEvent(); return e && n > 0 ? Math.round(n * e.coins) : n; };
OP.weekStart = (d = new Date()) => { const m = new Date(d); m.setDate(m.getDate() - ((m.getDay() + 6) % 7)); return OP.dayKey(m); };
OP.today = () => OP.dayKey();
OP.daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
OP.initials = name => name.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
OP.firstName = name => name.split(/\s+/)[0];
OP.timeAgo = ts => {
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 1) return 'juuri nyt'; if (m < 60) return m + ' min sitten';
  const h = Math.round(m / 60); if (h < 24) return h + ' h sitten';
  const d = Math.round(h / 24); return d === 1 ? 'eilen' : d + ' pv sitten';
};
OP.secs = ms => (ms / 1000).toFixed(1).replace('.', ',') + ' s';
OP.greeting = () => { const h = new Date().getHours(); return h < 10 ? 'Hyvää huomenta' : h < 17 ? 'Hyvää päivää' : h < 22 ? 'Hyvää iltaa' : 'Hyvää yötä'; };
OP.DIFF = { 1: 'Helppo', 2: 'Keskitaso', 3: 'Vaikea' };

/* ---------- content index ---------- */
OP.subjects = D.subjects;
/* national optional modules (valtakunnalliset valinnaiset) of LOPS 2019/2021 among the courses in the app, from the
   `pakollinen` flag in the ePerusteet data; the rest are compulsory. ENB31–ENB38 are the B3 modules (VKB31–VKB38), all optional.
   FY4 "Energia ja lämpö" and TE2 "Terveys, yhteisöt ja yhteiskunta" match LOPS FY3 and TE3 by content; optional either way. */
OP.OPTIONAL_COURSES = new Set(['ENA7', 'ENA8', 'ENB31', 'ENB32', 'ENB33', 'ENB34', 'ENB35', 'ENB36', 'ENB37', 'ENB38',
  'MAA10', 'MAA11', 'MAA12', 'MAB8', 'MAB9', 'RUB16', 'RUB17', 'HI4', 'HI5', 'HI6', 'YH4', 'BI4', 'BI5', 'BI6', 'FY3', 'FY4', 'FY5', 'FY6', 'FY7', 'FY8', 'KE3', 'KE4', 'KE5', 'KE6', 'UE3', 'UE4', 'UE5', 'UE6', 'ET3', 'ET4', 'ET5', 'ET6', 'ÄI9', 'ÄI10', 'ÄI11', 'GE2', 'GE3', 'GE4', 'FI3', 'FI4', 'PS2', 'PS3', 'PS4', 'PS5', 'TE2', 'TE3',
  /* school-specific review courses (2026-12-11), all optional */
  'YH5', 'HI7', 'BI7', 'GE5', 'PS6', 'FI5', 'TE4', 'UE7', 'ET7', 'ÄI12', 'ENA9', 'ENB39', 'RUB18', 'MAA13', 'MAB10', 'FY9', 'KE7']);
const Q_TYPES = ['mc', 'num', 'fill', 'open']; /* same order in tools/bank.mjs */
const chapterIndex = {}, courseIndex = {};
OP.subjects.forEach(s => {
  s.qCount = 0;
  s.courses.forEach((c, ci) => {
    c.id = s.id + '.' + ci; c.subject = s; c.qCount = 0; courseIndex[c.id] = c;
    c.optional = OP.OPTIONAL_COURSES.has(c.code);
    c.chapters.forEach((ch, hi) => {
      ch.id = c.id + '.' + hi; ch.course = c; ch.subject = s; chapterIndex[ch.id] = ch;
      /* optional 6th field = task meta (math, 2026-11-26): { t: 'mc'|'num'|'fill'|'open', k: kind, steps, crit, model, miss, fig, … } */
      /* split bank (tools/bank.mjs): only type and difficulty are known until OP.loadQuestions has fetched the subject */
      if (!ch.qs) ch.questions = [...ch.k].map((k, qi) => { const n = parseInt(k, 12); return { id: ch.id + '.' + qi, d: n % 3 + 1, t: Q_TYPES[Math.floor(n / 3)], chapter: ch }; });
      else ch.questions = ch.qs.map((q, qi) => ({ id: ch.id + '.' + qi, q: q[0], a: q[1], c: q[2], d: q[3], e: q[4], x: q[5] || null, t: (q[5] && q[5].t) || 'mc', chapter: ch }));
      c.qCount += ch.questions.length; s.qCount += ch.questions.length;
    });
  });
});
OP.subject = id => OP.subjects.find(s => s.id === id);
OP.course = id => courseIndex[id];
OP.chapter = id => chapterIndex[id];
OP.totalQuestions = OP.subjects.reduce((n, s) => n + s.qCount, 0);
/* ---------- questions by subject (2026-12-30) ----------
   The published app starts with an index of the bank (OP.BANK, tools/bank.mjs) and fetches a subject's questions when a
   quiz, duel, cards, YO practice or the question of the day needs them. Until then a question has only id, d, t and
   chapter, which is enough for counts and progress. The source pages load everything, so there every subject is ready. */
const bankLoads = {}, bankReady = new Set(OP.BANK ? [] : OP.subjects.map(s => s.id));
OP.questionsReady = ids => [].concat(ids).every(id => bankReady.has(id));
OP.loadQuestions = ids => Promise.all([].concat(ids).map(id => {
  if (bankReady.has(id)) return null;
  return bankLoads[id] = bankLoads[id] || fetch(`${OP.BANK.base}${id}.json?v=${OP.BANK.v[id]}`).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(bank => {
    const chapters = OP.subject(id).courses.flatMap((c, ci) => c.chapters.map((ch, hi) => [ch, bank[ci] && bank[ci][hi]]));
    /* a page left open over a publish gets the newer file: questions are only added to chapter ends, so the ones it knows are still there */
    if (chapters.some(([ch, qs]) => !qs || qs.length < ch.questions.length)) throw new Error('the bank has changed');
    chapters.forEach(([ch, qs]) => ch.questions.forEach((q, i) => { const n = qs[i]; Object.assign(q, { q: n[0], a: n[1], c: n[2], d: n[3], e: n[4], x: n[5] || null, t: (n[5] && n[5].t) || 'mc' }); }));
    bankReady.add(id);
  }).catch(e => { delete bankLoads[id]; throw e; });
}));
const subjectQuestions = s => s.courses.flatMap(c => c.chapters.flatMap(ch => ch.questions));
const courseQuestions = c => c.chapters.flatMap(ch => ch.questions);

/* ---------- task types (math, 2026-11-26) ----------
   mc   = multiple choice (every older question; the only type duels, question of the day, cards and timed quizzes use)
   num  = open calculation: the student types the result, checked numerically (x.ans = accepted value(s), x.dp / x.tol),
          typical wrong results in x.miss = [[value(s), 'where it went wrong'], …], worked solution in x.steps
   fill = complete a line (code or expression): x.acc = accepted answers, compared without spaces
   open = written reasoning / proof / applied task: the student writes, then checks against x.crit with x.model; self-assessed */
OP.isMC = q => !q.t || q.t === 'mc';
OP.TASK_KIND = { lasku: 'Avoin lasku', perustelu: 'Perustelu', todistus: 'Todistus', sovellus: 'Soveltava ongelma', aineisto: 'Kuvaaja ja aineisto', ohjelmointi: 'Ohjelmointi' };
OP.OPEN_PASS = 0.6; /* a self-assessed task counts as passed from 60 % of its criteria */
/* reads a typed number or simple expression: "3,5", "−7/2", "2√3", "3π/4", "1,2·10^3", "x = 4", "12 €". NaN if unreadable */
OP.parseMath = (str, units = []) => {
  /* calculator E notation ("6,63E-34", 2026-12-11) before lower-casing: a lower-case e stays Euler's number (2e − 1) */
  let s = String(str == null ? '' : str).trim().replace(/(\d)\s*E\s*([+\-−]?\d+)/g, '$1*10^($2)').toLowerCase();
  if (!s) return NaN;
  /* superscript exponents ("10⁻⁵", "5²") become ^-5, ^2 */
  s = s.replace(/[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + m.replace(/[⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => ({ '⁻': '-', '⁺': '', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' })[c]));
  s = s.replace(/[−–]/g, '-').replace(/[·×∙]/g, '*').replace(/÷|:/g, '/');
  s = s.replace(/^[a-zα-ω][0-9₀-₉_]*\s*(\(.*?\))?\s*(=|≈)\s*/, '').replace(/^(≈|=)\s*/, '');
  units.concat(['€', 'eur', 'euroa', '%', '°', 'astetta', 'kpl']).sort((a, b) => b.length - a.length).forEach(u => { const i = s.lastIndexOf(u.toLowerCase()); if (u && i > 0 && i === s.length - u.length) s = s.slice(0, i).trim(); });
  s = s.replace(/(\d)\s+(?=\d{3}\b)/g, '$1');
  /* mixed number: "2 1/2" is 2 + 1/2 (2026-12-23) */
  s = s.replace(/(^|[^\d.,^√/\s])\s*(\d+)\s+(\d+\/\d+)(?![\d.,])/g, '$1($2+$3)').replace(/,/g, '.').replace(/\s+/g, '').replace(/pi/g, 'π');
  if (!/^[0-9.+\-*/^()√πe]+$/.test(s)) return NaN;
  let i = 0;
  const peek = () => s[i], eat = c => (s[i] === c ? (i++, true) : false);
  const atomStart = c => c != null && /[0-9.(√πe]/.test(c);
  function expr() { let v = term(); for (;;) { if (eat('+')) v += term(); else if (eat('-')) v -= term(); else return v; } }
  function term() { let v = unary(); for (;;) { if (eat('*')) v *= unary(); else if (eat('/')) v /= unary(); else if (atomStart(peek())) v *= unary(); else return v; } }
  function unary() { if (eat('-')) return -unary(); if (eat('+')) return unary(); return power(); }
  function power() { const b = atom(); if (eat('^')) return Math.pow(b, unary()); return b; }
  function atom() {
    if (eat('(')) { const v = expr(); if (!eat(')')) throw 0; return v; }
    if (eat('√')) return Math.sqrt(atom());
    if (eat('π')) return Math.PI;
    if (eat('e')) return Math.E;
    const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/); if (!m) throw 0; i += m[0].length; return Number(m[0]);
  }
  try { const v = expr(); return i === s.length && isFinite(v) ? v : NaN; } catch (e) { return NaN; }
};
/* LaTeX from the formula editor (a/mathed.js, MathLive) → the plain form OP.parseMath reads (2026-12-10):
   \frac{7}{2} → 7/2, \sqrt{3} → √3, \sqrt[3]{8} → 8^(1/3), 2{,}5 → 2,5, 1{,}2\cdot10^{-3} → 1,2*10^(-3), \pi → π,
   2\frac{1}{2} → 2 1/2, x_{1}=3 → x=3 (subscripts dropped), \text{ tai } → tai. An unknown command stays as \name, so parseMath gives NaN. */
OP.latexToMath = latex => {
  const s = String(latex == null ? '' : latex);
  let i = 0;
  const simple = g => /^[0-9.,]+$|^[a-zA-Zπ]$/.test(g);
  const wrap = g => (simple(g) ? g : '(' + g + ')');
  const CMD = { pi: 'π', cdot: '*', times: '*', ast: '*', cdotp: '*', div: '/', approx: '≈', degree: '°', circ: '°', pm: '±', exponentialE: 'e', lbrace: '{', rbrace: '}',
    ',': ' ', ';': ' ', ':': ' ', '!': '', ' ': ' ', quad: ' ', qquad: ' ', '%': '%', '{': '(', '}': ')', lt: '<', gt: '>', le: '≤', ge: '≥', infty: '∞', ne: '≠' };
  const name = () => { if (/[a-zA-Z]/.test(s[i] || '')) { const m = s.slice(i).match(/^[a-zA-Z]+/)[0]; i += m.length; return m; } return s[i++] || ''; };
  const arg = () => { while (s[i] === ' ') i++; if (s[i] === '{') { i++; const g = seq('}'); i++; return g; } if (s[i] === '\\') { i++; return cmd(name()); } return s[i++] || ''; };
  /* digits of two separate parts must not run together (2026-12-23): 2\frac{1}{2} → 2 1/2 (mixed number), 2^{3}\frac{1}{2} → 2^3*1/2 */
  const seq = end => {
    let out = '', group = false; /* group: the previous part was a command or an exponent, not a typed digit */
    while (i < s.length && s[i] !== end) {
      const g = s[i] === '\\' || s[i] === '^', frac = /^\\[dtc]?frac/.test(s.slice(i, i + 6)), t = item();
      if ((g || group) && /\d\s*$/.test(out) && /^\d/.test(t)) out += frac && !group && /(^|[^\d.,])\d+\s*$/.test(out) && /^\d+\/\d+$/.test(t) ? ' ' : '*';
      out += t; if (t.trim()) group = g;
    }
    return out;
  };
  function cmd(n) {
    if (/^[dtc]?frac$/.test(n)) { const a = arg(), b = arg(); return wrap(a) + '/' + wrap(b); }
    if (n === 'sqrt') { let k = ''; if (s[i] === '[') { i++; k = seq(']'); i++; } const a = arg(); return k ? wrap(a) + '^(1/' + wrap(k) + ')' : '√' + wrap(a); }
    if (n === 'left' || n === 'right' || n === 'bigl' || n === 'bigr') { if (s[i] === '.') { i++; return ''; } return ''; }
    if (/^(text|textrm|mathrm|mathit|mathbf|mathsf|operatorname|unit|mbox|textit|mathnormal)$/.test(n)) return arg();
    if (n === 'placeholder') { if (s[i] === '[') { seq(']'); i++; } arg(); return ''; }
    if (n === 'mathring' || n === 'overline' || n === 'vec' || n === 'hat') return arg();
    if (n === 'sin' || n === 'cos' || n === 'tan' || n === 'ln' || n === 'log' || n === 'lg') return n;
    return n in CMD ? CMD[n] : '\\' + n;
  }
  function item() {
    const c = s[i++];
    if (c === '\\') return cmd(name());
    if (c === '{') { const g = seq('}'); i++; return g; }
    if (c === '^') { const g = arg(); return g === '°' ? g : '^' + wrap(g); }
    if (c === '_') { arg(); return ''; }
    if (c === '~') return ' ';
    return c;
  }
  let out = seq(undefined);
  /* "tai" typed letter by letter in the math field becomes the separator OP.parseMathList splits on */
  out = out.replace(/\s*tai\s*/g, ' tai ').replace(/\s+/g, ' ').trim();
  return out;
};
/* several values ("x = −2 tai x = 3", "2; 3") → array of numbers (NaN where unreadable) */
OP.parseMathList = (str, units) => String(str == null ? '' : str).split(/;|\btai\b|\bja\b|\n|,(?=\s*[a-z][0-9₀-₉_]*\s*=)/i).map(t => t.trim()).filter(Boolean).map(t => OP.parseMath(t, units));
const near = (v, a, x) => { const tol = x.tol != null ? x.tol : x.dp != null ? 0.5 * Math.pow(10, -x.dp) + 1e-9 : 1e-6 * Math.max(1, Math.abs(a)); return Math.abs(v - a) <= tol; };
const sameSet = (vals, want, x) => { if (vals.length !== want.length) return false; const left = want.slice(); return vals.every(v => { const j = left.findIndex(a => near(v, a, x)); if (j < 0) return false; left.splice(j, 1); return true; }); };
const normFill = t => String(t == null ? '' : t).replace(/[“”"]/g, "'").replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/;$/, '');
/* checks a typed answer: { ok, empty, parse (unreadable), miss (diagnosis of a known mistake) } */
OP.checkTyped = (q, input) => {
  const x = q.x || {}, raw = String(input == null ? '' : input).trim();
  if (!raw) return { ok: false, empty: true };
  if (q.t === 'fill') {
    const v = normFill(raw), ok = (x.acc || []).some(a => normFill(a) === v);
    const m = !ok && (x.miss || []).find(([w]) => [].concat(w).some(a => normFill(a) === v));
    return { ok, miss: m ? m[1] : null };
  }
  const want = [].concat(x.ans), vals = OP.parseMathList(raw, x.units);
  if (vals.some(v => isNaN(v))) return { ok: false, parse: true };
  const ok = sameSet(vals, want, x);
  const m = !ok && (x.miss || []).find(([w]) => sameSet(vals, [].concat(w), Object.assign({}, x, { tol: x.tol != null ? x.tol : x.dp != null ? 0.5 * Math.pow(10, -x.dp) + 1e-9 : 1e-6 })));
  return { ok, miss: m ? m[1] : null };
};

/* ---------- quiz session & scoring ---------- */
OP.BASE = { 1: 100, 2: 150, 3: 200 };
OP.LENGTHS = [5, 10, 12];
OP.multFor = streak => 1 + Math.min(Math.max(streak - 1, 0), 5) * 0.2; // 1.0x … 2.0x
OP.createQuiz = (opts = {}) => {
  const s = OP.subject(opts.subjectId || 'maa');
  if (!OP.questionsReady(s.id)) throw new Error('createQuiz: load the questions of ' + s.id + ' first (OP.loadQuestions)');
  const course = opts.courseId ? OP.course(opts.courseId) : null;
  const ch = opts.chapterId ? OP.chapter(opts.chapterId) : null;
  const length = opts.length || 5;
  const tiers = [];
  /* only multiple choice unless the caller can show the other task types (opts.rich: untimed quizzes in A, A+, A3) */
  const fits = opts.rich ? () => true : OP.isMC;
  if (ch) tiers.push(ch.questions.filter(fits));
  if (opts.only) tiers.push(opts.only.flatMap(id => OP.chapter(id).questions).filter(fits)); /* some chapters of opts.courseId (a teacher's task) */
  if (course || ch) tiers.push(courseQuestions(course || ch.course).filter(fits));
  tiers.push(subjectQuestions(s).filter(fits));
  let picked = [];
  const pref = opts.difficulty || 'all';
  const rank = q => pref === 'easy' ? q.d : pref === 'hard' ? -q.d : 0;
  /* optional OP.qWeight(q): lower = picked first (A uses it so unseen and missed questions come before recently seen ones) */
  const w = typeof OP.qWeight === 'function' ? OP.qWeight : () => 0;
  tiers.forEach(t => {
    const rest = OP.shuffle(t.filter(q => !picked.includes(q))).sort((a, b) => w(a) - w(b) || rank(a) - rank(b));
    picked = picked.concat(rest);
  });
  picked = picked.slice(0, Math.min(length, picked.length));
  if (pref === 'all') picked.sort((a, b) => a.d - b.d); // gentle ramp
  const questions = picked.map(q => {
    if (!OP.isMC(q)) return Object.assign({}, q, { answers: [], correct: -1 });
    const order = OP.shuffle(q.a.map((_, i) => i));
    return Object.assign({}, q, { answers: order.map(i => q.a[i]), correct: order.indexOf(q.c) });
  });
  const label = ch ? ch.name : course ? course.code + ' ' + course.name : s.name;
  return { opts: Object.assign({ timer: 0 }, opts, { subjectId: s.id }), subject: s, chapter: ch, course: course || (ch && ch.course), label,
    key: ch ? ch.id : course ? course.id : s.id, questions, i: 0, score: 0, streak: 0, best: 0, log: [], answered: false, last: null,
    hidden: [], done: false, qStart: performance.now(), startedAt: Date.now() };
};
OP.quizCurrent = quiz => quiz.questions[quiz.i];
OP.quizBegin = quiz => { quiz.qStart = performance.now(); };
OP.quizAnswer = (quiz, choice, extra = {}) => {
  if (quiz.answered || quiz.done) return quiz.last;
  const q = quiz.questions[quiz.i];
  const time = extra.time != null ? extra.time : performance.now() - quiz.qStart;
  const correct = choice === q.correct;
  const base = OP.BASE[q.d];
  let speed = 0, mult = 1, pts = 0;
  const conf = extra.conf || 1;
  if (q.retry) {
    /* a repeated question: half base points when fixed, no speed bonus, streak left untouched */
    if (correct) pts = Math.round(base * OP.RETRY_SHARE);
  } else if (correct) {
    quiz.streak++;
    mult = OP.multFor(quiz.streak);
    const limit = quiz.opts.timer * 1000;
    speed = limit ? Math.round(base * 0.5 * Math.max(0, 1 - time / limit)) : time < 8000 ? Math.round(base * 0.3 * (1 - time / 8000)) : 0;
    pts = Math.round((base + speed) * mult * conf);
  } else if (!extra.keepStreak) quiz.streak = 0; /* F: a declared guess protects the streak */
  quiz.best = Math.max(quiz.best, quiz.streak);
  quiz.score += pts;
  const entry = { qi: quiz.i, choice, correct, time, base, speed, mult, conf, level: extra.level || 0, pts, timedOut: choice === -1, streak: quiz.streak, d: q.d, correctIndex: q.correct,
    retry: !!q.retry, origin: q.retry ? q.origin : quiz.i };
  quiz.log.push(entry); quiz.answered = true; quiz.last = entry;
  return entry;
};
/* typed and written tasks. res: { ok, input, attempt (1|2), share (open: self-assessed share of criteria 0–1) }
   num/fill: full base points × streak multiplier, half on the second attempt, no speed bonus (typing takes time).
   open: base × share of criteria; self-assessed, so it never changes the streak. Passed (correct) from OP.OPEN_PASS. */
OP.quizAnswerTyped = (quiz, res) => {
  if (quiz.answered || quiz.done) return quiz.last;
  const q = quiz.questions[quiz.i], base = OP.BASE[q.d], time = performance.now() - quiz.qStart, open = q.t === 'open';
  const share = open ? Math.max(0, Math.min(1, res.share || 0)) : 1;
  const correct = open ? share >= OP.OPEN_PASS : !!res.ok;
  let mult = 1, pts = 0;
  if (open) pts = Math.round(base * share * (q.retry ? OP.RETRY_SHARE : 1));
  else if (q.retry) { if (correct) pts = Math.round(base * OP.RETRY_SHARE * (res.attempt > 1 ? 0.5 : 1)); }
  else if (correct) { quiz.streak++; mult = OP.multFor(quiz.streak); pts = Math.round(base * mult * (res.attempt > 1 ? 0.5 : 1)); }
  else quiz.streak = 0;
  quiz.best = Math.max(quiz.best, quiz.streak);
  quiz.score += pts;
  const entry = { qi: quiz.i, choice: -2, input: res.input == null ? '' : String(res.input), correct, time, base, speed: 0, mult, conf: 1, level: 0, pts, timedOut: false, streak: quiz.streak, d: q.d,
    correctIndex: -1, t: q.t, attempt: res.attempt || 1, self: open, share: open ? share : null, retry: !!q.retry, origin: q.retry ? q.origin : quiz.i };
  quiz.log.push(entry); quiz.answered = true; quiz.last = entry;
  return entry;
};
OP.quizNext = quiz => {
  quiz.i++; quiz.answered = false; quiz.last = null; quiz.hidden = [];
  if (quiz.i >= quiz.questions.length) { quiz.done = true; quiz.i = quiz.questions.length - 1; return false; }
  quiz.qStart = performance.now(); return true;
};
OP.quizFifty = (store, quiz) => {
  if (quiz.answered || quiz.hidden.length || store.s.inv.hint <= 0) return null;
  const q = quiz.questions[quiz.i];
  if (!OP.isMC(q)) return null;
  const wrong = OP.shuffle(q.answers.map((_, i) => i).filter(i => i !== q.correct));
  quiz.hidden = wrong.slice(0, q.answers.length > 3 ? 2 : 1);
  store.s.inv.hint--; store.save();
  return quiz.hidden;
};
/* Duolingo-style retry: a missed question is appended to the end with reshuffled answers, at most OP.MAX_RETRIES
   times, so a quiz always ends. quiz.last.requeued tells the view what happens next: 1 = comes back at the end,
   2 (= OP.MAX_RETRIES) = comes back one last time, false = no more retries in this quiz. */
OP.RETRY_SHARE = 0.5;
OP.MAX_RETRIES = 2;
OP.quizRequeue = quiz => {
  const q = quiz.questions[quiz.i]; if (!quiz.last || quiz.last.correct) return null;
  /* a written (self-assessed) task is not repeated in the same quiz: the student has just read the model answer */
  if (q.t === 'open') return null;
  const round = q.round || 0;
  if (round >= OP.MAX_RETRIES) { quiz.last.requeued = false; return null; }
  const meta = { retry: true, round: round + 1, attempt: (q.attempt || 1) + 1, origin: q.retry ? q.origin : quiz.i };
  let copy;
  if (!OP.isMC(q)) copy = Object.assign({}, q, meta);
  else { const order = OP.shuffle(q.a.map((_, i) => i)); copy = Object.assign({}, q, { answers: order.map(i => q.a[i]), correct: order.indexOf(q.c) }, meta); }
  quiz.questions.push(copy);
  quiz.last.requeued = copy.round;
  return copy;
};
/* feedback line for a missed question, after OP.quizRequeue: kind = 'Kysymys' | 'Tehtävä' */
OP.retryNote = (last, kind = 'Kysymys') => last.requeued === false ? `${kind} ei enää toistu tässä visassa. Kertaa se myöhemmin.`
  : last.requeued >= OP.MAX_RETRIES ? `${kind} tulee vielä kerran ennen loppua.` : `${kind} tulee uudelleen visan lopussa.`;
OP.quizSummary = quiz => {
  const all = quiz.log, log = all.filter(l => !l.retry), total = quiz.questions.filter(q => !q.retry).length;
  const correct = log.filter(l => l.correct).length;
  const fixed = all.filter(l => l.retry && l.correct).length, retries = all.filter(l => l.retry).length;
  const byDiff = { 1: { c: 0, t: 0 }, 2: { c: 0, t: 0 }, 3: { c: 0, t: 0 } };
  log.forEach(l => { byDiff[l.d].t++; if (l.correct) byDiff[l.d].c++; });
  const times = log.map(l => l.time);
  return { score: quiz.score, correct, total, wrong: total - correct, fixed, retries, accuracy: OP.pct(correct, total), best: quiz.best,
    avgTime: times.length ? times.reduce((a, b) => a + b, 0) / times.length : 0, fastest: times.length ? Math.min(...times) : 0,
    speedPts: log.reduce((a, l) => a + (l.correct ? Math.round(l.speed * l.mult * l.conf) : 0), 0), byDiff, log, all };
};
/* runs a per-question countdown; returns stop() */
OP.runTimer = (quiz, onTick, onExpire) => {
  const limit = quiz.opts.timer * 1000; if (!limit) return () => {};
  let raf, stopped = false;
  const loop = () => {
    if (stopped) return;
    const left = Math.max(0, limit - (performance.now() - quiz.qStart));
    onTick(left / limit, left);
    if (left <= 0) { stopped = true; onExpire(); return; }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => { stopped = true; cancelAnimationFrame(raf); };
};
/* for screenshots and demos: answer the whole quiz with a pattern */
OP.simulateQuiz = (quiz, pattern = [1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1]) => {
  quiz.questions.forEach((q, i) => {
    const ok = pattern[i % pattern.length];
    OP.quizAnswer(quiz, ok ? q.correct : (q.correct + 1) % q.answers.length, { time: 2600 + ((i * 1700) % 5200) });
    if (i < quiz.questions.length - 1) OP.quizNext(quiz); else quiz.done = true;
  });
};

/* ---------- levels & ranked tiers ---------- */
OP.levelNeed = n => 150 + 60 * (n - 1);
OP.levelInfo = xp => {
  let level = 1, rest = xp;
  while (rest >= OP.levelNeed(level)) { rest -= OP.levelNeed(level); level++; }
  const need = OP.levelNeed(level);
  return { level, into: rest, need, pct: Math.round((rest / need) * 100), toNext: need - rest };
};
OP.TIERS = [
  { name: 'Pronssi', min: 0, color: '#c98a5a' }, { name: 'Hopea', min: 800, color: '#b8c4d6' },
  { name: 'Kulta', min: 1400, color: '#ffc44d' }, { name: 'Platina', min: 2100, color: '#5fe3cf' },
  { name: 'Timantti', min: 2900, color: '#8fb4ff' }, { name: 'Mestari', min: 3800, color: '#ff7ad9' }];
OP.rankFor = rp => {
  let t = 0; OP.TIERS.forEach((x, i) => { if (rp >= x.min) t = i; });
  const tier = OP.TIERS[t], next = OP.TIERS[t + 1];
  if (!next) return { tier, t, div: '', name: tier.name, pct: 100, toNext: 0, next: null };
  const span = (next.min - tier.min) / 3;
  const step = Math.min(2, Math.floor((rp - tier.min) / span));
  const lo = tier.min + step * span;
  return { tier, t, div: ['III', 'II', 'I'][step], name: tier.name + ' ' + ['III', 'II', 'I'][step], pct: Math.round(((rp - lo) / span) * 100), toNext: Math.ceil(lo + span - rp), next };
};

/* ---------- persistent store (per prototype) ---------- */
const VERSION = 3;
function seed() {
  const r = OP.rng(42), activity = {}, xpDay = {};
  for (let i = 1; i < 120; i++) {
    const k = OP.dayKey(OP.daysAgo(i));
    const v = r() < 0.28 ? 0 : Math.round(r() * 26 + (i < 20 ? 8 : 2));
    activity[k] = v; xpDay[k] = v ? Math.round(v * (9 + r() * 6)) : 0;
  }
  const hist = [
    ['maa.1.0', 1340, 4, 5, 0.3], ['en.0.0', 1120, 4, 5, 1.1], ['hi.1.1', 1610, 5, 5, 1.6],
    ['ke.0.1', 690, 3, 5, 2.4], ['ai.0.1', 980, 4, 5, 3.2], ['fy.1.0', 1270, 4, 5, 4.5]];
  return {
    v: VERSION, name: 'Venla Mäkelä', handle: 'venla.m', city: 'Tampere', grade: '2. vuosikurssi', joined: '2025-08-14',
    xp: 2860, coins: 640, dayStreak: 12, lastDay: OP.today(), rp: 1460,
    totalScore: 18450, weekScore: 2140, weekId: OP.weekStart(),
    subjScore: { maa: 3200, mab: 0, ai: 2100, en: 2900, sv: 900, fy: 1500, ke: 1800, bi: 1200, ge: 400, hi: 2600, yh: 600, ps: 1250, fi: 0, ue: 0, te: 0 },
    mastery: { maa: 64, mab: 0, ai: 48, en: 71, sv: 22, fy: 39, ke: 41, bi: 30, ge: 12, hi: 58, yh: 15, ps: 33, fi: 0, ue: 0, te: 0 },
    stats: { quizzes: 23, correct: 164, answered: 212, perfects: 2, bestStreak: 8, purchases: 1, ads: 0, fastCorrect: 0, dailyAll: 0, timeMs: 212 * 6100,
      played: ['maa', 'en', 'hi', 'ke', 'ai', 'fy', 'bi', 'ps'] },
    history: hist.map(([ch, score, c, t, d], i) => ({ id: 'h' + i, key: ch, label: OP.chapter(ch).name, subjectId: ch.split('.')[0], score, correct: c, total: t, ts: Date.now() - d * 86400000 - 3600000 })),
    activity, xpDay, pb: { 'maa.1.0': 1340, 'en.0.0': 1120, 'hi.1.1': 1610, 'ke.0.1': 690, 'ai.0.1': 980, 'fy.1.0': 1270 },
    ach: { first: Date.now() - 80 * 864e5, quizzes10: Date.now() - 40 * 864e5, streak5: Date.now() - 30 * 864e5, subjects5: Date.now() - 20 * 864e5, shopper: Date.now() - 12 * 864e5 },
    owned: ['frame-copper', 'color-blueberry'], equipped: { frame: 'frame-copper', title: null, color: 'color-blueberry' },
    inv: { hint: 2, xpBoost: 0 },
    daily: { date: OP.today(), prog: {}, claimed: {} }, ads: { date: OP.today(), n: 0 },
    seen: {}, ext: {}
  };
}
/* a signed-in Eduvia account (shared/auth.js) starts from zero: no demo progress */
function freshState(acc) {
  const s = seed(), zero = o => Object.fromEntries(Object.keys(o).map(k => [k, 0]));
  /* only the nickname is shown in the app, never the real name or the e-mail address */
  const nick = acc.nickname || 'Oppilas';
  return Object.assign(s, {
    name: nick, handle: nick.toLowerCase(), city: '', grade: '', joined: OP.today(),
    xp: 0, coins: 0, dayStreak: 0, lastDay: '', rp: 600, totalScore: 0, weekScore: 0,
    subjScore: zero(s.subjScore), mastery: zero(s.mastery),
    stats: { quizzes: 0, correct: 0, answered: 0, perfects: 0, bestStreak: 0, purchases: 0, ads: 0, fastCorrect: 0, dailyAll: 0, timeMs: 0, played: [] },
    history: [], activity: {}, xpDay: {}, pb: {}, ach: {}, owned: [], equipped: { frame: null, title: null, color: null },
    inv: { hint: 0, xpBoost: 0, freeze: 0 }, seen: {}, ext: {} });
}
/* ---------- compact per-question log (2026-12-08) ----------
   In memory the app keeps s.ext.qs = { '<chapter>.<i>': { t, ok, n, c?, self? } } (a/app.js qSeen()). As JSON that was
   ~92 bytes a question in Postgres, so a busy student hit the 400 kB limit on profiles.state after ~4300 questions.
   Saved (localStorage and Supabase) it is s.ext.qz = { '<chapter>': '<12-char entries>' }, ~12 bytes a question:
   index (2) · minutes since 2025-01-01 (5) · flags ok=1 self=2 (1) · n (2) · c (2), base 36, counts capped at 1295.
   Ids that do not fit stay in s.ext.qs. Unpacking merges qz into qs (the newer t wins), so state written by an
   older app version (qs only, qz kept untouched) is not lost. */
const QZ_EPOCH = Date.UTC(2025, 0, 1), QZ_MAX2 = 36 * 36 - 1, QZ_MAX5 = 36 ** 5 - 1;
const b36 = (n, w) => Math.max(0, Math.min(n, 36 ** w - 1)).toString(36).padStart(w, '0');
OP.packQs = qs => {
  const qz = {}, rest = {};
  Object.keys(qs || {}).forEach(id => {
    const r = qs[id], m = /^(.+)\.(\d+)$/.exec(id), i = m ? +m[2] : -1;
    if (!r || typeof r !== 'object' || i < 0 || i > QZ_MAX2) { rest[id] = r; return; }
    const min = Math.min(QZ_MAX5, Math.max(0, Math.round(((+r.t || 0) - QZ_EPOCH) / 60000)));
    qz[m[1]] = (qz[m[1]] || '') + b36(i, 2) + b36(min, 5) + ((r.ok ? 1 : 0) + (r.self ? 2 : 0)) + b36(Math.min(QZ_MAX2, r.n | 0), 2) + b36(Math.min(QZ_MAX2, r.c | 0), 2);
  });
  return { qz, rest };
};
OP.unpackQs = (qz, into = {}) => {
  Object.keys(qz || {}).forEach(ch => {
    const str = String(qz[ch] || '');
    for (let p = 0; p + 12 <= str.length; p += 12) {
      const e = str.slice(p, p + 12), f = parseInt(e[7], 36) || 0, c = parseInt(e.slice(10, 12), 36) || 0;
      const r = { t: QZ_EPOCH + (parseInt(e.slice(2, 7), 36) || 0) * 60000, ok: !!(f & 1), n: parseInt(e.slice(8, 10), 36) || 0 };
      if (c) r.c = c; if (f & 2) r.self = 1;
      const id = ch + '.' + parseInt(e.slice(0, 2), 36), old = into[id];
      if (!old || !(+old.t >= r.t)) into[id] = r;
    }
  });
  return into;
};
/* the saved form of a state: a shallow copy with ext.qs packed into ext.qz (s itself is not changed) */
OP.packState = s => {
  if (!s || !s.ext || !s.ext.qs) return s;
  const { qz, rest } = OP.packQs(s.ext.qs), ext = Object.assign({}, s.ext, { qz });
  if (Object.keys(rest).length) ext.qs = rest; else delete ext.qs;
  return Object.assign({}, s, { ext });
};
/* a loaded state back to the in-memory form (changes s and returns it) */
OP.unpackState = s => {
  if (s && s.ext && s.ext.qz) { s.ext.qs = OP.unpackQs(s.ext.qz, s.ext.qs || {}); delete s.ext.qz; }
  return s;
};

/* Eduvia (a3) with an account: progress per user ('eduvia.u.<id>'), synced to Supabase by shared/auth.js.
   Prototypes and a3 without a backend keep the local demo user. */
OP.store = ns => {
  const acc = ns === 'a3' && OP.ACCOUNT ? OP.ACCOUNT : null;
  /* a guest (OP.GUEST, shared/auth.js) sees an empty account that is never saved (2026-12-12) */
  const guest = ns === 'a3' && !acc && !!OP.GUEST;
  const key = acc ? 'eduvia.u.' + acc.id : 'op-proto-' + ns;
  const make = acc ? () => freshState(acc) : guest ? () => freshState({ nickname: 'Vieras' }) : seed;
  let s = null, isNew = false;
  if (!guest) try { s = OP.unpackState(JSON.parse(localStorage.getItem(key))); } catch (e) { s = null; }
  if (!s || s.v !== VERSION) { s = make(); isNew = true; }
  if (acc) { try { localStorage.removeItem('op-proto-a3'); } catch (e) { /* old demo user (Mikko Menninkäinen) */ } }
  const st = {
    s, ns, isNew, account: acc, guest,
    saveLocal() { if (guest) return; try { localStorage.setItem(key, JSON.stringify(OP.packState(st.s))); } catch (e) { /* storage blocked: keep in memory */ } },
    save() { st.saveLocal(); if (acc && OP.onAccountSave) OP.onAccountSave(st); },
    reset() { st.s = make(); st.save(); }
  };
  rollDay(st); st.saveLocal();
  return st;
};
function rollDay(st) {
  const s = st.s, t = OP.today(), wk = OP.weekStart();
  /* a new week: this week's score and the weekly challenge count start from zero (before 2026-12-08 they never reset) */
  /* last week's counts stay in ext.lastWeek until the server has closed that week (public.weekly_close reads them) */
  if (s.weekId !== wk) { s.ext = s.ext || {}; if (s.weekId) s.ext.lastWeek = { id: s.weekId, weekly: s.ext.weekly || {}, score: s.weekScore || 0 };
    s.weekScore = 0; s.ext.weekly = {}; s.weekId = wk; }
  if (s.daily.date !== t) s.daily = { date: t, prog: {}, claimed: {} };
  if (s.ads.date !== t) s.ads = { date: t, n: 0 };
  /* the day streak (2026-12-14): opening the app no longer counts as a day. Here, on load, a streak that can no longer be
     saved shows as broken (0); it grows only in OP.streakDay, when the player answers (quiz, YO practice, question of the day).
     s.lastDay = the last day with an answer. */
  if (s.lastDay && s.lastDay < t) { const m = missedDays(s, t); if (m.length > 1 || (m.length === 1 && !((s.inv.freeze || 0) > 0))) s.dayStreak = 0; }
}
/* school days without an answer between s.lastDay and today; rest days (weekends, holidays) never count as missed when
   the prototype defines OP.restDay (Opintie: a/schools.js) */
function missedDays(s, t) {
  const missed = [];
  if (s.lastDay && s.lastDay < t) {
    const d = new Date(s.lastDay + 'T12:00:00');
    for (let i = 0; i < 400; i++) { d.setDate(d.getDate() + 1); const k = OP.dayKey(d); if (k >= t) break; if (!(OP.restDay && OP.restDay(k, s))) missed.push(k); }
  }
  return missed;
}
/* the first answer of the day continues (or starts) the streak; returns true when it grew today */
OP.streakDay = s => {
  const t = OP.today(); if (s.lastDay === t) return false;
  const missed = missedDays(s, t);
  if (!s.lastDay) s.dayStreak = 1;
  else if (missed.length === 0) s.dayStreak = (s.dayStreak || 0) + 1;
  else if (missed.length === 1 && (s.inv.freeze || 0) > 0) { s.inv.freeze--; s.dayStreak = (s.dayStreak || 0) + 1; s.ext.freezeUsed = t; } /* one missed school day covered by streak protection */
  else s.dayStreak = 1;
  s.lastDay = t;
  return true;
};

OP.rollDay = rollDay;

/* ---------- daily challenges ---------- */
const DAILY_POOL = [
  { id: 'correct', metric: 'correct', goal: 15, title: g => `Vastaa oikein ${g} kysymykseen`, coins: 60, xp: 40 },
  { id: 'quizzes', metric: 'quizzes', goal: 3, title: g => `Suorita ${g} visaa`, coins: 50, xp: 30 },
  { id: 'streak', metric: 'streak', goal: 5, title: g => `Saavuta ${g} oikean putki`, coins: 45, xp: 30 },
  { id: 'acc', metric: 'acc80', goal: 1, title: () => 'Saa vähintään 80 % oikein yhdessä visassa', coins: 40, xp: 25 },
  { id: 'score', metric: 'score', goal: 1200, title: g => `Kerää ${OP.fmt(g)} pistettä yhdessä visassa`, coins: 55, xp: 35 }];
OP.dailySubject = () => OP.subjects[OP.hash(OP.today()) % OP.subjects.length];
OP.dailies = store => {
  const s = store.s, h = OP.hash(OP.today() + 'd');
  const pool = OP.shuffle(DAILY_POOL, OP.rng(h)).slice(0, 2);
  const subj = OP.dailySubject();
  const list = [{ id: 'subj', metric: 'subj', goal: 1, title: () => `Pelaa visa aineesta ${subj.short}`, coins: 50, xp: 30, subject: subj }].concat(pool);
  return list.map(c => {
    const value = Math.min(c.goal, s.daily.prog[c.metric] || 0);
    return { id: c.id, title: c.title(c.goal), goal: c.goal, value, pct: OP.pct(value, c.goal), done: value >= c.goal, claimed: !!s.daily.claimed[c.id], coins: c.coins, xp: c.xp, subject: c.subject };
  });
};
OP.claimDaily = (store, id) => {
  const c = OP.dailies(store).find(x => x.id === id);
  if (!c || !c.done || c.claimed) return null;
  const coins = OP.evCoins(c.coins), xp = OP.evXp(c.xp);
  store.s.daily.claimed[id] = true; store.s.coins += coins; store.s.xp += xp;
  if (OP.dailies(store).every(x => x.claimed)) store.s.stats.dailyAll++;
  const newAch = checkAch(store);
  store.save();
  return { coins, xp, newAch };
};

/* ---------- achievements ---------- */
OP.ACH = [
  { id: 'first', name: 'Ensiaskel', desc: 'Suorita ensimmäinen visa', test: s => s.stats.quizzes >= 1 },
  { id: 'quizzes10', name: 'Kymppi', desc: 'Suorita 10 visaa', test: s => s.stats.quizzes >= 10 },
  { id: 'quizzes50', name: 'Puurtaja', desc: 'Suorita 50 visaa', test: s => s.stats.quizzes >= 50 },
  { id: 'perfect3', name: 'Täysosuma', desc: 'Saa kolme täydellistä visaa', test: s => s.stats.perfects >= 3 },
  { id: 'streak5', name: 'Lämpenee', desc: '5 oikeaa vastausta putkeen', test: s => s.stats.bestStreak >= 5 },
  { id: 'streak10', name: 'Liekeissä', desc: '10 oikeaa vastausta putkeen', test: s => s.stats.bestStreak >= 10 },
  { id: 'subjects5', name: 'Monipuolinen', desc: 'Pelaa viittä eri ainetta', test: s => s.stats.played.length >= 5 },
  { id: 'subjects10', name: 'Yleisnero', desc: 'Pelaa kymmentä eri ainetta', test: s => s.stats.played.length >= 10 },
  { id: 'level10', name: 'Kaksinumeroinen', desc: 'Saavuta taso 10', test: s => OP.levelInfo(s.xp).level >= 10 },
  { id: 'speed', name: 'Salamannopea', desc: 'Vastaa oikein alle 3 sekunnissa', test: s => s.stats.fastCorrect >= 1 },
  { id: 'shopper', name: 'Keräilijä', desc: 'Osta esine kaupasta', test: s => s.stats.purchases >= 1 },
  { id: 'daily', name: 'Päivän sankari', desc: 'Lunasta kaikki päivän haasteet', test: s => s.stats.dailyAll >= 1 }];
function checkAch(store) {
  const s = store.s, out = [];
  OP.ACH.forEach(a => { if (!s.ach[a.id] && a.test(s)) { s.ach[a.id] = Date.now(); out.push(a); } });
  return out;
}

/* ---------- finishing a quiz ---------- */
OP.finishQuiz = (store, quiz) => {
  rollDay(store); /* the app may have been open since yesterday: count this quiz for today and this week */
  const s = store.s, sum = OP.quizSummary(quiz), sid = quiz.subject.id;
  const before = OP.levelInfo(s.xp);
  let xp = Math.round(sum.score / 10) + sum.correct * 5 + 10;
  const boosted = s.inv.xpBoost > 0; if (boosted) { xp *= 2; s.inv.xpBoost--; }
  const perfect = sum.correct === sum.total;
  let coins = Math.round(sum.score / 40) + 5 + (perfect ? 25 : 0);
  const event = OP.activeEvent(); xp = OP.evXp(xp); coins = OP.evCoins(coins);
  s.xp += xp; s.coins += coins; s.totalScore += sum.score; s.weekScore += sum.score;
  s.subjScore[sid] = (s.subjScore[sid] || 0) + sum.score;
  s.mastery[sid] = Math.min(100, (s.mastery[sid] || 0) + Math.round(sum.accuracy / 12));
  const st = s.stats;
  st.quizzes++; st.correct += sum.correct; st.answered += sum.total; st.timeMs += sum.log.reduce((a, l) => a + l.time, 0);
  if (perfect) st.perfects++;
  st.bestStreak = Math.max(st.bestStreak, sum.best);
  if (sum.log.some(l => l.correct && l.time < 3000)) st.fastCorrect++;
  if (!st.played.includes(sid)) st.played.push(sid);
  const t = OP.today();
  s.activity[t] = (s.activity[t] || 0) + sum.total; s.xpDay[t] = (s.xpDay[t] || 0) + xp;
  const streakUp = sum.total > 0 && OP.streakDay(s);
  const prevPb = s.pb[quiz.key] || 0, isPb = sum.score > prevPb;
  if (isPb) s.pb[quiz.key] = sum.score;
  s.history.unshift({ id: 'h' + Date.now(), key: quiz.key, label: quiz.label, subjectId: sid, score: sum.score, correct: sum.correct, total: sum.total, ts: Date.now() });
  s.history = s.history.slice(0, 40);
  const doneBefore = OP.dailies(store).filter(c => c.done).map(c => c.id);
  const p = s.daily.prog;
  p.correct = (p.correct || 0) + sum.correct; p.quizzes = (p.quizzes || 0) + 1;
  p.streak = Math.max(p.streak || 0, sum.best);
  if (sid === OP.dailySubject().id) p.subj = 1;
  if (sum.accuracy >= 80) p.acc80 = 1;
  p.score = Math.max(p.score || 0, sum.score);
  const dailyNew = OP.dailies(store).filter(c => c.done && !doneBefore.includes(c.id));
  const after = OP.levelInfo(s.xp);
  const levelCoins = (after.level - before.level) * 50; s.coins += levelCoins; coins += 0;
  const newAch = checkAch(store);
  store.save();
  return { sum, xp, coins, levelCoins, boosted, event, perfect, before, after, leveled: after.level > before.level, newAch, isPb, prevPb, dailyNew, streakUp, bonusClaimed: false };
};

/* ---------- shop, inventory, ads ---------- */
OP.SHOP = D.shop;
OP.item = id => OP.SHOP.find(i => i.id === id);
OP.owns = (store, id) => store.s.owned.includes(id);
OP.buy = (store, id) => {
  const s = store.s, it = OP.item(id);
  if (!it) return { ok: false, msg: 'Tuotetta ei löytynyt.' };
  if (!['hint', 'boost'].includes(it.type) && s.owned.includes(id)) return { ok: false, msg: 'Omistat jo tämän.' };
  if (s.coins < it.price) return { ok: false, msg: `Tarvitset vielä ${it.price - s.coins} kolikkoa.` };
  s.coins -= it.price; s.stats.purchases++;
  if (it.type === 'hint') s.inv.hint += 3;
  else if (it.type === 'boost') s.inv.xpBoost += 3;
  else { s.owned.push(id); s.equipped[it.type] = id; }
  const newAch = checkAch(store); store.save();
  return { ok: true, item: it, newAch };
};
OP.equip = (store, id) => {
  const it = OP.item(id); if (!it || !OP.owns(store, id)) return false;
  store.s.equipped[it.type] = store.s.equipped[it.type] === id ? null : id; store.save(); return true;
};
OP.equipped = (store, type) => { const id = store.s.equipped[type]; return id ? OP.item(id) : null; };
OP.ADS_PER_DAY = 3; OP.AD_REWARD = 40;
OP.adsLeft = store => Math.max(0, OP.ADS_PER_DAY - store.s.ads.n);
OP.grantAd = (store, amount = OP.AD_REWARD) => {
  if (OP.adsLeft(store) <= 0) return 0;
  store.s.ads.n++; store.s.stats.ads++; store.s.coins += amount; store.save(); return amount;
};

/* ---------- leaderboards (mock players + you) ---------- */
const mockPlayers = D.players.map(([name, city], i) => {
  const r = OP.rng(OP.hash(name));
  const total = Math.round(6000 + Math.pow(r(), 1.4) * 52000);
  const p = { name, city, total, week: Math.round(400 + r() * 5600), trend: Math.round(r() * 8 - 4), friend: D.friends.includes(name),
    level: OP.levelInfo(Math.round(total / 6)).level, rp: Math.round(300 + Math.pow(r(), 1.2) * 4100), subj: {} };
  OP.subjects.forEach(s => { p.subj[s.id] = Math.round(Math.pow(r(), 2) * 9500); });
  p.title = r() < 0.3 ? D.shop.filter(x => x.type === 'title')[Math.floor(r() * 3)].name : null;
  return p;
});
OP.players = mockPlayers;
OP.leaderboard = (store, scope = 'week', subjectId) => {
  const s = store.s;
  const me = { name: s.name, city: s.city, me: true, friend: true, total: s.totalScore, week: s.weekScore, trend: 2, level: OP.levelInfo(s.xp).level,
    rp: s.rp, subj: s.subjScore, title: OP.equipped(store, 'title') ? OP.equipped(store, 'title').name : null };
  let rows = mockPlayers.concat([me]);
  if (scope === 'friends') rows = rows.filter(r => r.friend);
  const val = r => scope === 'all' ? r.total : scope === 'subject' ? (r.subj[subjectId] || 0) : scope === 'rp' ? r.rp : r.week;
  return rows.map(r => Object.assign({}, r, { score: val(r) })).sort((a, b) => b.score - a.score).map((r, i) => Object.assign(r, { rank: i + 1 }));
};
OP.myRank = (store, scope, subjectId) => OP.leaderboard(store, scope, subjectId).find(r => r.me);
OP.seasonDaysLeft = () => { const d = new Date(); const end = new Date(d.getFullYear(), d.getMonth() + 1, 1); return Math.ceil((end - d) / 864e5); };
OP.weekDaysLeft = () => { const d = new Date().getDay(); return d === 0 ? 1 : 8 - d; };

/* ---------- question error reports ----------
   Reports are queued in localStorage first (their own key, so a store reset or a store version bump doesn't
   drop them). OP.sendReports() inserts the unsent ones into the Supabase table question_reports
   (supabase/migrations/*_question_reports.sql) and marks what the server accepted as sent. While OP.SUPABASE
   is null nothing leaves the browser. */
/* Project URL and public key come from shared/supabase-config.js (loaded before data.js). Without it
   (e.g. in the Node validator) nothing is sent. */
OP.SUPABASE = OP.SUPABASE || null;
OP.REPORT_REASONS = [
  ['wrong', 'Oikea vastaus on väärin'],
  ['two', 'Useampi vaihtoehto on oikein'],
  ['explain', 'Selitys on virheellinen tai epäselvä'],
  ['typo', 'Kirjoitus- tai kielivirhe'],
  ['other', 'Muu ongelma']
];
const REPORT_KEY = 'eduvia.reports.v1';
OP.reports = () => { try { return JSON.parse(localStorage.getItem(REPORT_KEY)) || []; } catch (e) { return []; } };
const saveReports = list => { try { localStorage.setItem(REPORT_KEY, JSON.stringify(list)); } catch (e) { /* storage blocked */ } };
/* q: the quiz question, extra: { reason, comment, given, app } – returns the stored report */
OP.reportQuestion = (q, extra) => {
  const r = {
    rid: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    at: new Date().toISOString(), id: q.id, subject: String(q.id).split('.')[0], chapter: q.chapter && q.chapter.id,
    question: q.q, answers: q.answers || null, correct: q.answers ? q.answers[q.correct] : (q.x && (q.x.show || q.x.ans)) || null,
    given: extra.given == null ? null : extra.given, reason: extra.reason, comment: (extra.comment || '').trim().slice(0, 1000),
    app: extra.app || null, page: location.pathname, sent: false
  };
  saveReports(OP.reports().concat([r]));
  OP.sendReports();
  return r;
};
OP.reportedIds = () => new Set(OP.reports().map(r => r.id));
OP.sendReports = async () => {
  const pending = OP.reports().filter(r => !r.sent);
  const sb = OP.SUPABASE;
  if (!sb || !sb.url || !sb.key || !pending.length || typeof fetch !== 'function') return { sent: 0, queued: pending.length };
  const cut = (v, n) => v == null ? null : String(v).slice(0, n);
  const rows = pending.map(r => ({
    rid: r.rid, at: r.at, qid: cut(r.id, 80), subject: cut(r.subject, 20), chapter: cut(r.chapter, 80),
    question: cut(r.question, 4000), answers: Array.isArray(r.answers) ? r.answers.map(a => cut(a, 1000)) : null,
    correct: cut(r.correct, 1000), given: cut(r.given, 1000), reason: r.reason, comment: cut(r.comment, 1000),
    app: cut(r.app, 10), page: cut(r.page, 200)
  }));
  /* Insert-only table (anon may not read it), so no upsert: a 409 means the report is already stored, e.g. when
     an earlier response was lost. One duplicate fails the whole batch, so then each report is sent alone. */
  const post = body => fetch(sb.url.replace(/\/$/, '') + '/rest/v1/question_reports', {
    method: 'POST', body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json', apikey: sb.key, Authorization: 'Bearer ' + sb.key, Prefer: 'return=minimal' }
  });
  const stored = st => (st >= 200 && st < 300) || st === 409;
  try {
    const done = new Set();
    const res = await post(rows);
    if (res.ok) rows.forEach(r => done.add(r.rid));
    else if (res.status === 409) for (const r of rows) { const one = await post([r]); if (stored(one.status)) done.add(r.rid); }
    if (!done.size) return { sent: 0, queued: pending.length };
    saveReports(OP.reports().map(r => done.has(r.rid) ? Object.assign(r, { sent: true }) : r));
    return { sent: done.size, queued: pending.length - done.size };
  } catch (e) { return { sent: 0, queued: pending.length }; }
};
/* reports queued while offline (or before the backend existed) go out on the next page load */
if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') setTimeout(() => { try { OP.sendReports(); } catch (e) { /* ignore */ } }, 3000);
})();
