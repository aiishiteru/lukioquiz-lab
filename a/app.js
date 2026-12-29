/* Prototype A — Opintie: modern evolution of the familiar study-set platform.
   Card-based study sets, flashcards + quiz modes, calm hierarchy, accessible defaults. */
(function () {
/* window.OP_MODE = 'aggressive' (set by a2/index.html) turns this into "Opintie Aggressive":
   energy limit, interstitial before every quiz after the first, sticky banner, paid YO revision packs. */
const AGG = window.OP_MODE === 'aggressive';
/* window.OP_MODE = 'clean' (set by a3/index.html): the same product with no ads at all and nothing to buy for money */
const CLEAN = window.OP_MODE === 'clean';
/* brand: Eduvia (renamed from Opintie 2026-11-24); same mark in shared/eduvia-logo.svg and as each page's favicon */
const LOGO = '<svg class="logo-mark" viewBox="0 0 100 92" aria-hidden="true"><defs><linearGradient id="edv1" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1d4ed8"/><stop offset=".45" stop-color="#5b8cf8"/><stop offset="1" stop-color="#86a8ff"/></linearGradient><linearGradient id="edv2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e40af"/><stop offset=".6" stop-color="#3b6cf0"/><stop offset="1" stop-color="#6f95fa"/></linearGradient></defs><path fill="url(#edv1)" d="M2 82C1 52 9 28 33 17C50 9 74 7 100 0C98 22 88 39 66 44C48 48 22 46 2 82Z"/><path fill="url(#edv2)" d="M2 92C12 72 30 59 52 58C64 57 74 56 85 54C81 72 70 85 52 85C34 85 16 84 2 92Z"/></svg>';
/* window.OP_MODE = 'lumo' (set by a3/index.html): A's product and ads with prototype C's look (a3/style.css) */
const LUMO = window.OP_MODE === 'lumo' || CLEAN;
/* the landing page: a3/landing.html next to the app in the repo, eduvia.fi/ when published (tools/build-private.mjs sets
   window.OP_LANDING, because app.js is served as its own file and is no longer rewritten there) */
const LANDING = window.OP_LANDING || 'landing.html?esittely';
/* Eduvia (a3) needs an account: shared/auth.js shows the sign-in screen instead and the app does not start */
if (LUMO && OP.auth && !OP.auth.gate({ guest: LUMO && !CLEAN })) return;
/* a guest (2026-12-12): sees the home page only; anything else asks them to sign in (guestMode() below) */
const GUEST = !!OP.GUEST;
const ACC = () => (OP.auth && OP.ACCOUNT) || null;
const store = OP.store(AGG ? 'a2' : LUMO ? 'a3' : 'a'), S = () => store.s;
const PROTO_ID = AGG ? 'a2' : LUMO ? 'a3' : 'a';
/* signed in: boards list real students only (OP.loadBoards, a/schools.js), and the invented past weeks and
   upcoming challenges of the prototypes are not shown */
if (store.account || GUEST) { OP.REAL_POP = []; OP.WEEKLY.past = []; OP.WEEKLY.upcoming = []; OP.applyWeeklyCached(); OP.applyEventsCached(); }
const { ic, esc, fmt } = OP;
/* question content (text, options, explanation, steps): escaped, with integral limits drawn as stacked limits */
const mx = s => OP.mathHTML(esc(s));
/* question text: lines after the first (e.g. a short program in MAA11) are shown as a monospace code block */
/* 'passage\n\nquestion' (reading texts, shared/course-ena-deep.js): the part before the last blank line is a passage, one paragraph per line */
const qPassage = t => { const p = String(t).lastIndexOf('\n\n'); return p < 0 ? '' : `<span class="q-passage">${String(t).slice(0, p).split('\n').map(x => `<span class="qp-p">${esc(x)}</span>`).join('')}</span>`; };
const qOnly = t => { const p = String(t).lastIndexOf('\n\n'); return p < 0 ? String(t) : String(t).slice(p + 2); };
const qText = t => { const pre = qPassage(t); t = qOnly(t); const i = t.indexOf('\n'); return pre + (i < 0 ? mx(t) : `${mx(t.slice(0, i))}<span class="q-code">${esc(t.slice(i + 1))}</span>`); };
/* question only, for one-line lists (review) */
const qShort = t => qText(qOnly(t));
const ui = { sheet: null, quiz: null, result: null, tab: 'week', boardSubj: 'maa', cat: 'all', q: '', cards: null, shop: 'all', resetArm: false, challenge: null };
const CATS = { all: 'Kaikki', lu: 'Matematiikka ja luonnontieteet', ki: 'Kielet', re: 'Reaali- ja katsomusaineet' };
const CAT_OF = { maa: 'lu', mab: 'lu', fy: 'lu', ke: 'lu', bi: 'lu', ge: 'lu', ai: 'ki', en: 'ki', enb: 'ki', sv: 'ki', hi: 're', yh: 're', ps: 're', fi: 're', ue: 're', te: 're' };
/* ---------- A3 themes (2026-11-26): auto/light/dark plus palettes; saved in localStorage 'eduvia.theme' ----------
   a3/index.html applies the saved theme before the first paint; this keeps it in sync and offers the picker. */
const THEMES = [
  { id: 'auto', name: 'Automaattinen', desc: 'Seuraa laitteen asetusta', base: null, sw: ['#eef1f4', '#0a1220', '#1d4ed8'] },
  { id: 'light', name: 'Vaalea', desc: 'Kirkas ja raikas', base: 'light', sw: ['#eef1f4', '#121c2c', '#1d4ed8'] },
  { id: 'dark', name: 'Tumma', desc: 'Silmäystävällinen illalla', base: 'dark', sw: ['#0a1220', '#e3eaf5', '#86a8ff'] },
  { id: 'sepia', name: 'Seepia', desc: 'Lämmin paperisävy lukemiseen', base: 'light', sw: ['#f2ece1', '#3b2f22', '#a95f1f'] },
  { id: 'forest', name: 'Metsä', desc: 'Tumma vihreä', base: 'dark', sw: ['#0c1612', '#e1ece6', '#5cc99d'] },
  { id: 'contrast', name: 'Korkea kontrasti', desc: 'Selkein teksti ja reunat', base: 'light', sw: ['#ffffff', '#000000', '#0033cc'] }];
/* the OLED theme 'oled' (Yö) was removed 2026-12-09: a saved 'oled' becomes the dark theme */
/* ---------- look: Eduvia has one look (a3/eduvia.css on top of a3/style.css; called Kide 2026-12-14 to 2026-12-15, the lab
   looks were removed 2026-12-15). It has its own versions of the palette themes (sw = their picker swatches). */
const themeId = () => { try { let t = localStorage.getItem('eduvia.theme'); if (t === 'oled') { t = 'dark'; localStorage.setItem('eduvia.theme', t); } return THEMES.some(x => x.id === t) ? t : 'auto'; } catch (e) { return 'auto'; } };
const darkOS = () => !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
const applyTheme = id => {
  const t = THEMES.find(x => x.id === id) || THEMES[0], r = document.documentElement, base = t.base || (darkOS() ? 'dark' : 'light');
  r.setAttribute('data-theme', base);
  if (t.base && t.id !== base) r.setAttribute('data-skin', t.id); else r.removeAttribute('data-skin');
  const m = document.querySelector('meta[name="theme-color"]') || Object.assign(document.head.appendChild(document.createElement('meta')), { name: 'theme-color' });
  m.content = getComputedStyle(r).getPropertyValue('--bg').trim() || (base === 'dark' ? '#0c0c11' : '#f4f5f8');
};
const setTheme = id => { try { localStorage.setItem('eduvia.theme', id); } catch (e) {} applyTheme(id); };
if (LUMO) { applyTheme(themeId()); if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (themeId() === 'auto') { applyTheme('auto'); if (typeof app !== 'undefined') app.refresh(); } }); }
const themeOpt = (t, on, act) => `<button class="theme-opt ${on ? 'on' : ''}" role="radio" aria-checked="${on}" ${act}>
    <span class="theme-sw" aria-hidden="true" style="--a:${t.sw[0]};--b:${t.sw[1]};--c:${t.sw[2]}"><i></i><i></i><i></i></span><span class="theme-txt"><b>${t.name}</b><span class="muted xs">${t.desc}</span></span>${on ? ic('check', 16) : ''}</button>`;
const themeCard = () => `<section class="card theme-card" id="sec-theme"><h2>${ic('palette', 20)} Ulkoasu</h2><p class="muted sm">Valitse teema. Valinta tallentuu tähän selaimeen.</p>
  <div class="theme-grid" role="radiogroup" aria-label="Teema">${THEMES.map(t => themeOpt(t, themeId() === t.id, `data-act="setTheme" data-t="${t.id}"`)).join('')}</div>${liteSet()}</section>`;
/* light mode (2026-12-14): OP.applyLite in shared/ui.js turns it on by itself when the browser draws without hardware
   acceleration; here it can be set on or off by hand, and liteBar() tells how to turn acceleration on (once, until Selvä) */
const LITE_OPTS = [['auto', 'Automaattinen'], ['on', 'Päällä'], ['off', 'Pois']];
const liteSet = () => { const v = OP.liteSetting(), soft = OP.gpuInfo().soft;
  const now = v === 'auto' ? (soft ? 'Tämä selain piirtää ilman laitteistokiihdytystä, joten kevyt tila on nyt päällä.' : 'Laitteistokiihdytys on käytössä, joten animaatiot ovat päällä.') : v === 'on' ? 'Kevyt tila on päällä.' : 'Kevyt tila on pois päältä.';
  return `<div class="lite-set"><h3>${ic('zap', 18)} Kevyt tila</h3><p class="muted sm">Ilman animaatioita ja läpikuultavia pintoja, jotta sivu toimii sujuvasti hitaallakin koneella. ${now}</p>
    <div class="seg" role="radiogroup" aria-label="Kevyt tila">${LITE_OPTS.map(([k, t]) => `<button class="${v === k ? 'on' : ''}" role="radio" aria-checked="${v === k}" data-act="setLite" data-v="${k}">${t}</button>`).join('')}</div></div>`; };
const liteHow = () => { const u = navigator.userAgent;
  if (/Edg\//.test(u)) return 'Edgessä: Asetukset → Järjestelmä ja suorituskyky → Käytä grafiikkakiihdytystä, kun se on käytettävissä.';
  if (/OPR\/|Opera|OPX\//.test(u)) return 'Operassa: Asetukset → Järjestelmä → Käytä laitteistokiihdytystä, kun se on käytettävissä.';
  if (/Firefox\//.test(u)) return 'Firefoxissa: Asetukset → Yleiset → Suorituskyky: poista valinta kohdasta Käytä suositeltuja suorituskykyasetuksia ja valitse Käytä laitteistokiihdytystä, kun mahdollista.';
  if (/Chrome\//.test(u)) return 'Chromessa: Asetukset → Järjestelmä → Käytä grafiikkakiihdytystä, kun se on käytettävissä.';
  return 'Ota selaimen asetuksista käyttöön laitteistokiihdytys (grafiikkakiihdytys).'; };
const liteSeen = () => { try { return !!localStorage.getItem('eduvia.liteNote'); } catch (e) { return true; } };
const liteBar = () => !OP.liteAuto() || liteSeen() ? '' : `<div class="news-bar lite-bar" role="status">${ic('zap', 18)}<div class="grow"><b>Selaimesi laitteistokiihdytys on pois päältä, joten sivu voi tuntua hitaalta</b>
  <p class="muted sm">Eduvia on nyt kevyessä tilassa ilman animaatioita. Saat sen sujuvammaksi näin: ${liteHow()} Käynnistä selain sen jälkeen uudelleen.</p></div><button class="btn sm" data-act="liteSeen">Selvä</button></div>`;
/* invented friend challenges for the prototypes; accounts have none until real challenges exist */
const CHALLENGES = store.account ? [] : [{ from: 'Emma Nieminen', key: 'hi.0.1', target: 1280 }, { from: 'Elias Saarinen', key: 'ke.1.0', target: 1150 }];

const lv = () => OP.levelInfo(S().xp);
/* ---------- cosmetics rendering (catalog in a/cosmetics.js) ---------- */
const cosInit = () => { const e = S().ext; if (e.cosInit) return; e.cosInit = 1;
  e.earned = e.earned || OP.WEEKLY.past.filter(w => !w.pending).map(w => 'weekly:' + w.id); e.weekly = e.weekly || (store.account ? {} : { [OP.WEEKLY.current.id]: 34 }); /* example count for the prototypes only; accounts start from 0 */
  if (!S().owned.includes('banner-jarvi')) S().owned.push('banner-jarvi');
  S().equipped.title = S().equipped.title || 'streak'; S().equipped.banner = S().equipped.banner || 'banner-jarvi'; store.save(); };
/* frames: ring width ~1/11 of the avatar; animated conic rings turn round (--fa, style.css) instead of shifting hue,
   so the avatar inside keeps its colour; epic/legendary frames glow in their own colour (--glow) */
const avatarRaw = (o, size) => {
  const inner = `<span class="av ${o.bg ? 'av-c' : ''}" style="--s:${size}px;--c:${o.bg || 'var(--av-bg, var(--accent))'};--f:transparent">${esc(o.initials)}</span>`;
  if (!o.ring) return inner;
  /* every gradient ring turns (user, 2026-12-12): conic ones from --fa, linear ones by adding --fa to their angle; plain colours stay still */
  const ring = o.ring.replace(/^conic-gradient\(/, 'conic-gradient(from var(--fa), ').replace(/^linear-gradient\((\d+)deg/, 'linear-gradient(calc($1deg + var(--fa))'), spin = ring !== o.ring;
  return `<span class="avf ${spin ? 'anim' : ''} ${o.glow ? 'glow' : ''} ${o.glow && o.leg ? 'leg' : ''}" style="--ring:${ring};--w:${Math.max(3, Math.round(size / 11))}px${o.glow ? `;--glow:${o.glow}` : ''}">${inner}</span>`;
};
const frameCos = fr => ({ ring: fr ? (fr.ring || fr.color) : null, anim: !!(fr && fr.anim), glow: fr && fr.glow || null, leg: !!(fr && fr.rar === 'l') });
const myCos = (eq = S().equipped) => { const col = eq.color && OP.item(eq.color), fr = eq.frame && OP.item(eq.frame);
  return { initials: OP.initials(S().name), bg: col ? col.color : null, ...frameCos(fr), effect: eq.effect || null, title: titleInfo(eq.title) }; };
const avatar = (size = 36, eq) => avatarRaw(myCos(eq), size);
const nameFx = (name, fxId) => `<span class="nm ${fxId ? 'fx ' + fxId : ''}">${esc(name)}</span>`;
function titleInfo(id) {
  if (!id) return null;
  if (id === 'streak') { const n = S().dayStreak, t = OP.streakTier(n); return { text: `${n}🔥 putki · ${t.name}`, kind: 'streak', color: t.color, anim: t.anim }; }
  if (id.startsWith('weekly:')) { const w = OP.WEEKLY.past.find(x => 'weekly:' + x.id === id); return w ? { text: w.title, kind: 'weekly', color: OP.WEEKLY_TIER[w.tier] } : null; }
  const it = OP.item(id); return it ? { text: it.name, kind: 'shop', rar: it.rar || 'c' } : null;
}
const titleChip = (t, cls = '') => t ? `<span class="tchip ${t.kind} r-${t.rar || ''} ${t.anim ? 'anim' : ''} ${cls}" style="${t.color ? `--tc:${t.color}` : ''}">${t.kind === 'weekly' ? ic('award', 13) : ''}${esc(t.text)}</span>` : '';
function profileCard(o = {}, extra = '') {
  const eq = Object.assign({}, S().equipped, o), ban = eq.banner && OP.item(eq.banner), L = lv(), n = S().dayStreak, st = OP.streakTier(n);
  return `<section class="pcard">
    <div class="pc-banner ${ban && ban.anim ? 'anim' : ''} ${ban && ban.ratio ? 'art' : ''}" style="${ban ? `background:${ban.bg}${ban.ratio ? `;aspect-ratio:${ban.ratio}` : ''}${ban.bsz ? `;--bsz:${ban.bsz}` : ''}` : ''}"></div>
    <div class="pc-body">${avatar(96, eq)}
      <div class="pc-id"><h1 class="pc-name">${nameFx(S().name, eq.effect)}${myStaff()}</h1>${titleChip(titleInfo(eq.title), 'lg')}
        <p class="muted sm pc-school">${mySchool() ? `${ic('home', 14)}${esc(mySchool().name)}${ic('lock', 12, 'pc-lock')}` : esc(S().city)}${S().grade ? ' · ' + esc(S().grade) : ''}</p><span class="pc-tags">${lvChip(L.level)}${premium() && !CLEAN ? '<span class="pro-badge">PRO</span>' : ''}</span></div>
      <div class="pc-streak" style="--tc:${st.color}"><span class="pc-fire">🔥</span><b>${n}</b><span>päivän putki</span></div>${extra}</div></section>`;
}
/* admin shield badge (the Ylläpito button's shield icon) after an admin's nickname (2026-12-14): others' rows from leaderboard().admin, friends and profiles from
   fr_card().admin (supabase/migrations/20261214120000_admin_wipe_and_staff_badge.sql), my own from OP.ACCOUNT.admin */
const staffChip = on => on ? `<span class="staff-chip" role="img" title="Eduvian ylläpitäjä" aria-label="Ylläpitäjä">${ic('shield', 14)}</span>` : '';
const myStaff = () => staffChip(!!(ACC() && ACC().admin));
/* leaderboard rows: title chip with the same level chip as on the profile under it (2026-12-12) */
const rowTags = (title, level) => `<span class="row-tags">${titleChip(title, 'sm')}${level ? lvChip(level, 'sm') : ''}</span>`;
const lvChip = (n, cls = '') => { const r = OP.levelRank(n); return `<span class="lv-chip ${r.anim ? 'anim' : ''} ${cls}" style="--rc:${r.color}">Taso ${n} · ${r.name}</span>`; };
const pAvatar = (name, size = 32) => `<span class="av av-o" style="--s:${size}px;--c:hsl(${OP.hash(name) % 360} 45% 52%)">${OP.initials(name)}</span>`;
const code = s => `<span class="code" style="--sc:${s.color}">${esc(s.code)}</span>`;
const bar = (pct, cls = '') => `<span class="bar ${cls}"><i style="width:${pct}%"></i></span>`;
const coinIc = s => `<span class="coin-ic" style="width:${s}px;height:${s}px"></span>`;
/* coins in the top bar (2026-12-14): after every redraw coinChip() compares the coins with what the chip last showed; on a
   change the number runs to the new value (a redraw meanwhile picks up where it was, from COINS.shown) and the chip bumps
   (.coin-up / .coin-down, a/style.css). The first draw, and reduced motion, show the amount as it is. */
const COINS = { shown: null, from: 0, to: 0, t0: 0, raf: 0 };
const coinChip = () => {
  const now = S().coins;
  if (COINS.shown == null || OP.reducedMotion()) { COINS.shown = COINS.to = now; const e = document.getElementById('coin-n'); if (e) e.textContent = fmt(now); return; }
  if (now !== COINS.to) {
    COINS.from = COINS.shown; COINS.to = now; COINS.t0 = performance.now();
    const c = document.querySelector('.chip.coins'); if (c) { c.classList.remove('coin-up', 'coin-down'); void c.offsetWidth; c.classList.add(now > COINS.from ? 'coin-up' : 'coin-down'); }
  }
  if (COINS.shown === COINS.to) return;
  cancelAnimationFrame(COINS.raf);
  const ms = Math.min(1200, 500 + Math.abs(COINS.to - COINS.from) * 2);
  const step = t => { const k = Math.min(1, (t - COINS.t0) / ms), v = Math.round(COINS.from + (COINS.to - COINS.from) * (1 - Math.pow(1 - k, 3)));
    COINS.shown = v; const e = document.getElementById('coin-n'); if (e) e.textContent = fmt(v); if (k < 1) COINS.raf = requestAnimationFrame(step); };
  COINS.raf = requestAnimationFrame(step);
};
/* messages to everyone from the admin page: shown above every page until closed */
/* (2026-12-10) they live in the profile's Ilmoitukset tab with unclaimed weekly prizes; a short reminder shows above
   every page while there is something new, except on the inbox itself */
/* (2026-12-12) on the home page a message to everyone is a banner floating over the top bar until OK (the same seen
   list as the inbox, so OK here also clears it there); the newest first, one at a time. The inbox reminder there
   then counts only the other notes. */
const newsPop = a => { const all = a.view === 'home' ? OP.unseenNews() : []; if (!all.length) return '';
  const n = all.slice().sort((x, y) => Date.parse(y.starts_at || y.created_at) - Date.parse(x.starts_at || x.created_at))[0];
  return `<div class="news-pop-wrap"><section class="news-pop" role="alertdialog" aria-labelledby="news-pop-h" aria-describedby="news-pop-b">
    <span class="np-ic">${ic('sparkle', 22)}</span>
    <div class="grow"><b id="news-pop-h">Viesti Eduvialta${all.length > 1 ? ` <span class="np-n">1/${all.length}</span>` : ''}</b><p id="news-pop-b">${esc(n.body)}</p></div>
    <button class="btn primary np-ok" data-act="newsSeen" data-id="${n.id}">${ic('check', 16)}OK</button></section></div>`; };
const newsBars = a => { const n = inboxNew() - (a.view === 'home' ? OP.unseenNews().length : 0); if (!n || (a.view === 'profile' && a.p.tab === 'inbox')) return '';
  return `<a href="#" class="news-bar inbox-bar" role="status" data-go="profile" data-tab="inbox">${ic('bell', 18)}<span class="grow"><b>${n === 1 ? 'Sinulle on uusi ilmoitus' : `Sinulle on ${n} uutta ilmoitusta`}</b><span class="muted sm">Avaa ilmoitukset profiilista</span></span>${ic('right', 16)}</a>`; };
/* weekly challenge started / ended (2026-12-10): a note in Ilmoitukset and on the home page until OK. Seen notes are
   kept in ext.wkNote ('s:<id>' started, 'e:<id>' ended), synced with the account. Only for accounts (server weeks);
   an ended week whose prize waits is already in the inbox as "palkinto odottaa". */
const wkNotes = () => {
  if (!store.account || !S()) return [];
  const W = OP.WEEKLY, seen = S().ext.wkNote || [], out = [], c = W.current;
  if (c && c.week >= OP.weekStart()) { // a restart (20261210290000_weekly_restart.sql) starts mid-week
    if (!c.cancelled && !c.ended && !seen.includes('s:' + c.id)) out.push({ k: 's:' + c.id, start: true, w: c });
    if (c.cancelled && !seen.includes('e:' + c.id)) out.push({ k: 'e:' + c.id, w: { ...c, cancelled: true } });
  }
  const lastWeek = OP.weekStart(new Date(Date.now() - 7 * 864e5)), p = W.past.find(x => x.server);
  if (p && p.week >= lastWeek && !seen.includes('e:' + p.id) && !weekPending().includes(p)) out.push({ k: 'e:' + p.id, w: p });
  return out;
};
const wkNoteText = n => { const w = n.w;
  if (n.start) return { title: `${w.emoji || ''} Uusi viikkohaaste alkoi: ${esc(w.name)}`, body: `${esc(w.desc || '')} Haaste päättyy sunnuntaina, ja parhaat saavat kolikoita ja tittelin.` };
  return { title: `${w.emoji || ''} ${esc(w.name)} päättyi`, body: w.cancelled ? 'Haaste peruttiin, eikä siltä jaeta sijoituksia eikä palkintoja.'
    : `${w.rank ? `Tuloksesi: ${esc(w.result)}. ` : w.participants ? `${fmt(w.participants)} osallistujaa. ` : ''}${w.review ? 'Tulokset tarkastetaan, ja palkinnot avautuvat sen jälkeen.' : 'Katso viikon parhaat Viikkohaaste-sivulta.'}${OP.WEEKLY.current && !OP.WEEKLY.current.cancelled && !OP.WEEKLY.current.ended && OP.WEEKLY.current.id !== w.id ? ` Uusi haaste on jo käynnissä: ${OP.WEEKLY.current.emoji || ''} ${esc(OP.WEEKLY.current.name)}.` : ''}` }; };
const wkNoteBtns = n => `<button class="btn sm" data-go="weekly">${ic('target', 14)}Viikkohaaste</button><button class="btn sm primary" data-act="wkNoteSeen" data-k="${esc(n.k)}">${ic('check', 14)}OK</button>`;
/* on the home page: the same notes as a strip at the top */
/* the home page tells only that a new challenge started; the ended week (result, prize) is in Ilmoitukset (2026-12-11) */
const wkHomeNotes = () => wkNotes().filter(n => n.start).map(n => { const t = wkNoteText(n);
  return `<section class="wk-note ${n.start ? 'start' : 'end'}" role="status"><span class="wk-note-ic">${ic(n.start ? 'target' : 'trophy', 20)}</span><div class="grow"><b>${t.title}</b><p class="muted sm">${t.body}</p></div><div class="row wk-note-b">${wkNoteBtns(n)}</div></section>`; }).join('');
/* teacher's messages (2026-12-24): one item per group, OK marks them seen on the server; they stay readable in Profiili → Ryhmät */
const clsList = () => (ui.cls && ui.cls.classes) || [];
const clsUnseen = c => (c.messages || []).filter(m => m.id > c.seen);
const clsNews = () => clsList().filter(c => clsUnseen(c).length);
/* the inbox: messages from the admin page (closed with OK) and prizes waiting to be claimed */
const inboxItems = () => {
  const day = d => new Date(d).toLocaleDateString('fi-FI');
  const news = OP.unseenNews().map(n => ({ ic: 'sparkle', title: 'Viesti Eduvialta', body: `<p class="ib-txt">${esc(n.body)}</p>`, when: day(n.created_at),
    btn: `<button class="btn sm primary" data-act="newsSeen" data-id="${n.id}">${ic('check', 14)}OK</button>` }));
  const notes = (OP.NOTICES || []).map(n => ({ ic: n.kind === 'rename' ? 'user' : 'bell', title: n.kind === 'rename' ? 'Nimimerkkisi vaihdettiin' : 'Ilmoitus ylläpidolta', body: `<p class="ib-txt">${esc(n.body)}</p>`, when: day(n.created_at),
    btn: `<button class="btn sm primary" data-act="noticeSeen" data-id="${n.id}">${ic('check', 14)}OK</button>` }));
  const cls = clsNews().map(c => { const m = clsUnseen(c); return { ic: 'users', title: `Viesti opettajalta: ${esc(c.name)}`, body: m.map(x => `<p class="ib-txt">${esc(x.body)}</p>`).join(''), when: day(m[0].at),
    btn: `<button class="btn sm primary" data-act="clsSeen" data-id="${esc(c.id)}">${ic('check', 14)}OK</button>` }; });
  const weeks = weekPending().map(w => ({ ic: 'trophy', cls: 'prize', title: `${w.emoji || ''} ${esc(w.name)}: palkinto odottaa`,
    body: `<p class="muted sm">${esc(w.result || '')}${w.coins ? ` · ${coinIc(12)} ${fmt(w.coins)} kolikkoa` : ''}</p>${w.title ? titleChip({ text: w.title, kind: 'weekly', color: OP.WEEKLY_TIER[w.tier] }, 'sm') : ''}`,
    btn: `<button class="btn sm primary" data-act="claimWeek" data-id="${w.id}" ${ui.claimingWeek ? 'disabled' : ''}>${ic('gift', 14)}Lunasta</button>` }));
  const streak = streakClaimable().map(r => ({ ic: 'flame', cls: 'prize', title: `${r.d} päivän putkipalkinto odottaa`, body: `<p class="muted sm">${coinIc(12)} ${fmt(r.coins)} kolikkoa${r.item ? ' ja ' + esc(r.item.name) : ''}</p>`,
    btn: `<button class="btn sm primary" data-act="claimStreak" data-d="${r.d}">${ic('gift', 14)}Lunasta</button>` }));
  const wk = wkNotes().map(n => { const t = wkNoteText(n); return { ic: n.start ? 'target' : 'trophy', title: t.title, body: `<p class="ib-txt">${t.body}</p>`, btn: `<div class="row ib-btns">${wkNoteBtns(n)}</div>` }; });
  return notes.concat(cls, wk, news, weeks, streak);
};
/* counted in the badges: messages and weekly prizes (streak rewards have their own reminder in the side card) */
const inboxNew = () => (OP.NOTICES || []).length + OP.unseenNews().length + weekPending().length + wkNotes().length + clsNews().length;
const inboxBadge = () => { const n = inboxNew(); return n ? `<i class="ib-badge" aria-label="${n} uutta ilmoitusta">${n > 9 ? '9+' : n}</i>` : ''; };
function inboxPage() {
  const items = inboxItems();
  return `<section class="card inbox"><div class="sec-h"><h2>${ic('bell', 20)} Ilmoitukset</h2><span class="muted sm">${items.length ? items.length + ' odottaa' : 'Kaikki luettu'}</span></div>
    ${items.length ? `<ul class="ib-list">${items.map(x => `<li class="ib-item ${x.cls || ''}"><span class="ib-ic">${ic(x.ic, 18)}</span><div class="grow"><div class="ib-h"><b>${x.title}</b>${x.when ? `<span class="muted xs">${x.when}</span>` : ''}</div>${x.body}</div>${x.btn}</li>`).join('')}</ul>`
      : `<p class="muted sm ib-empty">Ei uusia ilmoituksia. Tänne tulevat Eduvian viestit kaikille sekä lunastamattomat viikkohaasteen ja putken palkinnot.</p>`}</section>`;
}
/* events from the admin page ("2x XP -viikonloppu"): a strip above every page while one runs */
const multTxt = m => `${String(+m).replace('.', ',')}x`;
/* XP multiplier right now: Tupla-XP from the shop (next quizzes x2) times a running admin event; shown as a badge on the level chip */
const xpMult = () => { const e = OP.activeEvent(), boost = S().inv.xpBoost > 0 ? 2 : 1, ev = e && e.xp > 1 ? +e.xp : 1;
  return { m: Math.round(boost * ev * 100) / 100, why: [boost > 1 ? `Tupla-XP vielä ${S().inv.xpBoost} visaan` : '', ev > 1 ? `${e.name}: ${multTxt(ev)} XP` : ''].filter(Boolean).join(' · ') }; };
function eventBar() {
  const e = OP.activeEvent(); if (!e) return '';
  const parts = [e.xp > 1 ? `${multTxt(e.xp)} XP` : '', e.coins > 1 ? `${multTxt(e.coins)} kolikot` : ''].filter(Boolean).join(' ja ');
  const end = new Date(e.ends).toLocaleString('fi-FI', { weekday: 'short', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
  return `<div class="ev-bar" role="status">${ic('zap', 18)}<span><b>${esc(e.name)} käynnissä!</b> <span class="ev-sub">${parts} visoista, kaksintaisteluista, YO-treenistä ja päivän tehtävistä · päättyy ${esc(end)}</span></span></div>`;
}

/* ---------------- "Kurssisi": the courses the student is taking right now ---------------- */
const ALL_COURSES = OP.subjects.flatMap(s => s.courses);
const myCourses = () => { const e = S().ext; if (!e.myCourses) e.myCourses = ['maa.1', 'en.0', 'hi.1', 'ke.1']; return e.myCourses.map(OP.course).filter(Boolean); };
const isMine = id => myCourses().some(c => c.id === id);
/* ---- question deck: unseen first, then missed, then the ones seen longest ago (never the same set twice in a row) ---- */
const CH_GOAL = 20; /* a chapter is done when 20 different questions (or all of them, if it has fewer) have been answered right */
const qSeen = () => { const e = S().ext; e.qs = e.qs || {}; return e.qs; };
OP.qWeight = q => { const r = qSeen()[q.id]; if (!r) return 0; if (!r.ok) return 0.5 + r.t / 1e14; return 1 + r.t / 1e13; };
/* countIt = a real answer in a quiz or practice (flashcard "Osaan" only moves the question in the deck) */
const noteAnswer = (q, ok, countIt = true) => { if (!q || !q.id) return; const r = qSeen()[q.id] || { n: 0 }; r.t = Date.now(); r.ok = !!ok; r.n++; if (countIt && ok) r.c = (r.c || 0) + 1; qSeen()[q.id] = r; };
const chGoal = ch => Math.min(CH_GOAL, ch.questions.length);
const chOk = ch => ch.questions.filter(q => (qSeen()[q.id] || {}).c).length; /* different questions answered right */
const chDone = ch => chOk(ch) >= chGoal(ch);
const chSeen = ch => ch.questions.filter(q => qSeen()[q.id]).length;
const courseProgress = c => {
  const done = c.chapters.filter(chDone).length;
  const next = c.chapters.find(ch => !chDone(ch)) || c.chapters[0];
  return { done, total: c.chapters.length, pct: Math.round((done / c.chapters.length) * 100), next };
};
/* "Valinnainen" badge for national optional modules (c.optional, set from OP.OPTIONAL_COURSES in engine.js) */
const optTag = c => c.optional ? '<span class="opt-badge" title="Valtakunnallinen valinnainen moduuli">Valinnainen</span>' : '';
function courseCard(c) {
  const s = c.subject, p = courseProgress(c);
  return `<article class="course-card" style="--sc:${s.color}">
    <div class="cc-top">${code(s)}<span class="cc-code">${esc(c.code)}</span>${optTag(c)}</div>
    <h3>${esc(c.name)}</h3>
    <p class="muted sm">${esc(s.short)} · ${p.done}/${p.total} lukua tehty</p>${bar(p.pct)}
    <p class="cc-next">${p.done === p.total ? `${ic('check', 14)}Kaikki luvut tehty, kertaa kurssivisalla` : `Seuraavaksi: <b>${esc(p.next.name)}</b>`}</p>
    <div class="row">${p.done === p.total ? `<button class="btn sm primary" data-act="setup" data-c="${c.id}">${ic('play', 14)}Kurssivisa</button>` : `<button class="btn sm primary" data-act="setup" data-ch="${p.next.id}">${ic('play', 14)}Jatka</button>`}
      <button class="btn sm" data-act="cards" data-ch="${p.next.id}">Kortit</button>
      <button class="icon-btn sm cc-duel" data-act="duelFrom" data-c="${c.id}" title="Kaksintaistelu tästä kurssista" aria-label="Kaksintaistelu kurssista ${esc(c.code)}">${ic('sword', 15)}</button></div></article>`;
}
/* course sheet: grouped by subject area, one chip per course. Shared by "Valitse kurssisi" (multi-select, toggles your
   courses), the duel's course choice (single select, 2026-12-10) and, with subject chips, the YO page's subject choices
   (subjSheet) so every course and subject picker looks and works the same */
const CP_GROUPS = [['lu', 'Matematiikka ja luonnontieteet'], ['ki', 'Kielet'], ['re', 'Reaali- ja katsomusaineet']];
const cpChip = (c, on, act, offIc = 'plus') => `<button class="cchip ${on ? 'on' : ''}" data-act="${act}" data-c="${c.id}" aria-pressed="${on}">${on || offIc ? ic(on ? 'check' : offIc, 14) : ''}<b>${esc(c.code)}</b>${esc(c.name)}${optTag(c)}</button>`;
const pickSheet = ({ title, sub, close, body, foot }) => `<div class="scrim" data-act="${close}"></div><div class="sheet wide" role="dialog" aria-modal="true" aria-labelledby="cp-t">
    <div class="sheet-h"><div><h2 id="cp-t">${title}</h2><p class="muted sm">${sub}</p></div><button class="icon-btn" data-act="${close}" aria-label="Sulje">${ic('x', 20)}</button></div>
    <div class="cp-list">${body}</div>
    ${foot}</div>`;
function courseSheet({ title, sub, close, act, isOn, offIc, top = '', foot }) {
  return pickSheet({ title, sub, close, foot, body: top + CP_GROUPS.map(([k, l]) => `<h3 class="cp-g">${l}</h3>${OP.subjects.filter(s => CAT_OF[s.id] === k).map(s => `<div class="cp-subj"><span class="cp-name">${code(s)}${esc(s.name)}</span><div class="cp-chips">${s.courses.map(c => cpChip(c, isOn(c), act, offIc)).join('')}</div></div>`).join('')}`).join('') });
}
/* the same sheet with one chip per subject (YO page): ok = which subjects are offered */
const subjChip = (x, on, act, offIc = 'plus') => `<button class="cchip ${on ? 'on' : ''}" data-act="${act}" data-s="${x.id}" aria-pressed="${on}">${on || offIc ? ic(on ? 'check' : offIc, 14) : ''}${code(x)}${esc(x.name)}</button>`;
function subjSheet({ title, sub, close, act, isOn, offIc, ok = () => true, top = '', foot }) {
  return pickSheet({ title, sub, close, foot, body: top + CP_GROUPS.map(([k, l]) => { const xs = OP.subjects.filter(x => CAT_OF[x.id] === k && ok(x)); return xs.length ? `<h3 class="cp-g">${l}</h3><div class="cp-chips cp-subjs">${xs.map(x => subjChip(x, isOn(x), act, offIc)).join('')}</div>` : ''; }).join('') });
}
function coursePicker() {
  if (ui.duelPicker && app.view === 'duel') return ui.duelPicker === 'ch' ? duelChapterPicker() : duelCoursePicker();
  if (ui.yoPick && (app.view === 'yo' || app.view === 'yotrain')) return yoSubjPicker();
  if (!ui.picker) return '';
  return courseSheet({ title: 'Valitse kurssisi', sub: 'Kurssit, joita käyt tällä jaksolla. Ne näkyvät etusivulla ensimmäisinä.', close: 'closeCourses', act: 'toggleCourse', isOn: c => isMine(c.id),
    foot: `<button class="btn primary block lg" data-act="closeCourses">Valmis · <span id="cp-n">${myCourses().length}</span> kurssia</button>` });
}
/* YO page: "Omat aineet" toggles the subjects you write (multi-select); "Muu aine" opens one subject for practice */
function yoSubjPicker() {
  const mine = yoMine();
  if (ui.yoPick === 'mine') return subjSheet({ title: 'Omat YO-aineesi', sub: 'Aineet, jotka kirjoitat. Harjoittelu ja koepäivien laskuri käyttävät näitä.', close: 'yoPickClose', act: 'yoToggle', isOn: x => mine.includes(x.id),
    foot: `<button class="btn primary block lg" data-act="yoPickClose">Valmis · <span id="cp-n">${mine.length}</span> ainetta</button>` });
  const write = app.p.m === 'write', cur = app.p.s;
  return subjSheet({ title: 'Valitse harjoiteltava aine', sub: write ? 'Aineet, joille on kirjoitustehtäviä.' : 'Harjoittele mitä tahansa ainetta, myös muita kuin omia YO-aineitasi.', close: 'yoPickClose', act: 'yoOpenSubj', isOn: x => x.id === cur, offIc: '',
    ok: x => !write || OP.yoTasks(x.id).length, foot: '<button class="btn primary block lg" data-act="yoPickClose">Sulje</button>' });
}
/* duel: pick the one course the match is played from; your own courses first as a shortcut row */
function duelCoursePicker() {
  const cur = duelCfg().courseId, mine = myCourses(), on = c => c.id === cur;
  return courseSheet({ title: 'Valitse kaksintaistelun kurssi', sub: 'Kysymykset tulevat tästä kurssista. Luvun voit rajata valinnan jälkeen.', close: 'duelCoursesClose', act: 'duelCoursePick', isOn: on, offIc: '',
    top: mine.length ? `<h3 class="cp-g">Kurssisi</h3><div class="cp-subj"><span class="cp-name">${ic('star', 16)}Tämän jakson kurssit</span><div class="cp-chips">${mine.map(c => cpChip(c, on(c), 'duelCoursePick', '')).join('')}</div></div>` : '',
    foot: `<button class="btn primary block lg" data-act="duelCoursesClose">Valmis · ${esc(OP.course(cur).code)}</button>` });
}
/* duel: pick the chapter inside the chosen course, same sheet and chips as the course; "Koko kurssi" first (2026-12-12) */
const chChip = (id, name, n, on) => `<button class="cchip ${on ? 'on' : ''}" data-act="duelChapterPick" data-ch="${id}" aria-pressed="${on}">${on ? ic('check', 14) : ''}<b>${esc(name)}</b>${n} kysymystä</button>`;
function duelChapterPicker() {
  const cfg = duelCfg(), c = OP.course(cfg.courseId), cur = cfg.chapterId || '';
  return pickSheet({ title: 'Valitse luku', sub: `${esc(c.code)} ${esc(c.name)}. Kysymykset tulevat valitsemastasi luvusta tai koko kurssista.`, close: 'duelCoursesClose',
    body: `<div class="cp-subj"><span class="cp-name">${code(c.subject)}${esc(c.code)}</span><div class="cp-chips">${chChip('', 'Koko kurssi', c.qCount, !cur)}${c.chapters.map(ch => chChip(ch.id, ch.name, ch.questions.length, ch.id === cur)).join('')}</div></div>`,
    foot: `<button class="btn primary block lg" data-act="duelCoursesClose">Valmis · ${esc(cur ? OP.chapter(cur).name : 'Koko kurssi')}</button>` });
}

/* ---------------- Kaksintaistelu: two players, one device (laptop split screen or phone/tablet on the desk) ---------------- */
const DUEL_KEYS = [['1', '2', '3', '4', '5'], ['6', '7', '8', '9', '0']];
const DUEL_MODES = { speed: { name: 'Nopeushaaste', icon: 'zap', limit: 15, desc: 'Kumpi vastaa ensin oikein? Väärä vastaus lukitsee vuorosi siltä kierrokselta.' },
  acc: { name: 'Tarkkuushaaste', icon: 'target', limit: 20, desc: 'Molemmat vastaavat jokaiseen kysymykseen. Eniten oikein voittaa, tasapelissä nopeampi.' } };
const duelCfg = () => { if (!ui.duelCfg) { const c = myCourses()[0] || ALL_COURSES[0]; ui.duelCfg = { mode: 'speed', courseId: c.id, chapterId: '', length: 5, names: [OP.firstName(S().name), 'Vierustoveri'] }; } return ui.duelCfg; };
/* after a picker sheet closes, keyboard focus goes back to the field that opened it */
const focusDuelPick = was => { if (was) setTimeout(() => { const b = document.getElementById(was === 'ch' ? 'd-ch' : 'd-course'); if (b) b.focus({ preventScroll: true }); }, 0); };
/* ---- questions load by subject (shared/engine.js OP.loadQuestions, 2026-12-30): fn runs at once when they are here,
   otherwise after a loading sheet. The sheet covers the page, so nothing else can start meanwhile; Peruuta drops fn. ---- */
let qsWait = null;
const withQuestions = (ids, fn, onCancel = () => app.refresh()) => {
  if (OP.questionsReady(ids)) return fn();
  if (qsWait) qsWait.close();
  const box = document.createElement('div'), was = document.activeElement, page = document.getElementById('app'), me = qsWait = { close() { box.remove(); page.inert = false; document.removeEventListener('keydown', key, true); if (qsWait === me) qsWait = null; } };
  const cancel = () => { me.close(); onCancel(); if (was && was.isConnected) was.focus({ preventScroll: true }); };
  const key = e => { e.stopPropagation(); if (e.key === 'Escape') cancel(); };
  const go = () => {
    box.innerHTML = `<div class="scrim lock"></div><div class="sheet qs-load" style="z-index:61" role="dialog" aria-modal="true" aria-label="Ladataan kysymyksiä"><p class="row" role="status"><span class="spinner sm"></span> Ladataan kysymyksiä…</p><button class="btn ghost block">Peruuta</button></div>`;
    box.querySelector('button').onclick = cancel; box.querySelector('button').focus({ preventScroll: true });
    OP.loadQuestions(ids).then(() => { if (qsWait === me) { me.close(); fn(); } }, e => {
      if (qsWait !== me) return; console.warn('Eduvia questions', e);
      box.querySelector('.sheet').innerHTML = `<h2>Kysymysten lataus ei onnistunut</h2><p class="muted" role="alert">Tarkista verkkoyhteys ja yritä uudelleen. Jos tämä toistuu, lataa sivu uudelleen.</p><button class="btn primary block">Yritä uudelleen</button><button class="btn ghost block">Peruuta</button>`;
      const [again, no] = box.querySelectorAll('button'); again.onclick = go; no.onclick = cancel; again.focus({ preventScroll: true });
    });
  };
  document.addEventListener('keydown', key, true); document.body.appendChild(box); page.inert = true; go();
};
/* fetch ahead when a quiz is likely next; a failure shows up when the questions are really needed */
const preloadQuestions = ids => { OP.loadQuestions(ids).catch(() => {}); };
let duelTimer = null;
const stopDuelTimer = () => { if (duelTimer) { clearInterval(duelTimer); duelTimer = null; } };
function startDuel() {
  const cfg = duelCfg(), c = OP.course(cfg.courseId);
  if (!OP.questionsReady(c.subject.id)) return withQuestions(c.subject.id, startDuel);
  const z = OP.createQuiz({ subjectId: c.subject.id, courseId: c.id, chapterId: cfg.chapterId || undefined, length: cfg.length });
  ui.duelGame = { cfg: JSON.parse(JSON.stringify(cfg)), label: cfg.chapterId ? OP.chapter(cfg.chapterId).name : `${c.code} ${c.name}`, subject: c.subject,
    qs: z.questions, i: 0, log: [], players: cfg.names.map(n => ({ name: n.trim() || 'Pelaaja', score: 0, choice: null, locked: false, time: null, hits: 0, timeSum: 0 })) };
  beginRound(); app.go('duelplay');
}
function beginRound() {
  const G = ui.duelGame; G.round = { over: false, winner: null }; G.t0 = performance.now();
  G.players.forEach(p => { p.choice = null; p.locked = false; p.time = null; });
  stopDuelTimer();
  const limit = DUEL_MODES[G.cfg.mode].limit * 1000;
  duelTimer = setInterval(() => {
    const left = Math.max(0, limit - (performance.now() - G.t0)), el = document.getElementById('dtb'), n = document.getElementById('dtn');
    if (el) { el.style.width = (left / limit) * 100 + '%'; el.classList.toggle('low', left < limit * 0.3); }
    if (n) n.textContent = Math.ceil(left / 1000);
    if (left <= 0) endRound();
  }, 100);
}
function endRound() {
  const G = ui.duelGame; if (!G || G.round.over) return;
  stopDuelTimer(); G.round.over = true;
  const q = G.qs[G.i];
  if (G.cfg.mode === 'acc') G.players.forEach(p => { if (p.choice === q.correct) { p.score++; p.hits++; p.timeSum += p.time; } });
  G.log.push({ q, res: G.players.map(p => ({ choice: p.choice, ok: p.choice === q.correct, time: p.time })), winner: G.round.winner });
  app.refresh();
}
function duelAnswer(pi, i) {
  const G = ui.duelGame; if (!G || G.round.over) return;
  const P = G.players[pi], q = G.qs[G.i]; if (i >= q.answers.length) return;
  if (G.cfg.mode === 'speed') {
    if (P.locked) return;
    P.choice = i; P.time = performance.now() - G.t0;
    if (i === q.correct) { P.score++; P.hits++; P.timeSum += P.time; G.round.winner = pi; return endRound(); }
    P.locked = true; if (G.players.every(p => p.locked)) return endRound();
  } else {
    if (P.choice != null) return;
    P.choice = i; P.time = performance.now() - G.t0;
    if (G.players.every(p => p.choice != null)) return endRound();
  }
  app.refresh();
}
function duelNext() {
  const G = ui.duelGame; if (!G || !G.round.over) return;
  if (G.i + 1 < G.qs.length) { G.i++; beginRound(); app.render(); return; }
  finishDuel();
}
/* duel rewards: only the first DUEL_REWARDS_PER_DAY duels of a day pay XP and coins (2026-12-09), so replaying
   quick duels (alone on one device, or a rematch loop online) cannot farm coins */
const DUEL_REWARDS_PER_DAY = 10;
function duelReward(hits, won) {
  const s = S(), t = OP.today();
  if (!s.ext.duelDay || s.ext.duelDay.date !== t) s.ext.duelDay = { date: t, n: 0 };
  if (s.ext.duelDay.n >= DUEL_REWARDS_PER_DAY) return { xp: 0, coins: 0, leveled: false, capped: true };
  s.ext.duelDay.n++;
  const xp = OP.evXp(10 + Math.min(10, hits) * 5), coins = OP.evCoins(10 + (won ? 15 : 0));
  const before = OP.levelInfo(s.xp).level; s.xp += xp; s.coins += coins;
  return { xp, coins, leveled: OP.levelInfo(s.xp).level > before, left: DUEL_REWARDS_PER_DAY - s.ext.duelDay.n };
}
/* monthly duel seasons (2026-12-14): wins in online duels (room or random opponent) count for the calendar month's
   season; at most DUEL_SEASON_DAY_CAP a day, so a rematch loop cannot farm the board. Stored in state.ext.duelSeason
   { id: 'YYYY-MM', w, day, n } and, when a new month starts, the old one in ext.duelLast { id, w }; the server reads both
   (supabase/migrations/20261214100000_duel_seasons.sql) */
const DUEL_SEASON_DAY_CAP = 20;
const FI_MONTHS = ['tammikuu', 'helmikuu', 'maaliskuu', 'huhtikuu', 'toukokuu', 'kesäkuu', 'heinäkuu', 'elokuu', 'syyskuu', 'lokakuu', 'marraskuu', 'joulukuu'];
const seasonId = () => OP.today().slice(0, 7);
const seasonPrev = id => { let [y, m] = id.split('-').map(Number); if (!--m) { m = 12; y--; } return `${y}-${String(m).padStart(2, '0')}`; };
const seasonName = id => { const [y, m] = id.split('-').map(Number); return `${FI_MONTHS[m - 1].replace(/^./, c => c.toUpperCase())} ${y}`; };
function seasonWins(prev) {
  const s = S(), id = prev ? seasonPrev(seasonId()) : seasonId(), d = s.ext.duelSeason, l = s.ext.duelLast;
  return d && d.id === id ? d.w || 0 : prev && l && l.id === id ? l.w || 0 : 0;
}
function duelSeasonWin() {
  const s = S(), id = seasonId(), t = OP.today(); let d = s.ext.duelSeason;
  if (!d || d.id !== id) { if (d && d.w) s.ext.duelLast = { id: d.id, w: d.w }; d = s.ext.duelSeason = { id, w: 0 }; }
  if (d.day !== t) { d.day = t; d.n = 0; }
  if (d.n >= DUEL_SEASON_DAY_CAP) return false;
  d.n++; d.w++; return true;
}
function duelSeasonBoard() {
  const id = seasonId(), sc = mySchool(), lvl = OP.levelInfo(S().xp).level, pop = OP.population();
  const meRow = v => ({ me: true, name: myOnlineName(), level: lvl, school: sc && sc.id, value: v });
  const ranked = (key, mine) => pop.filter(p => p[key] > 0).map(p => Object.assign({}, p, { value: p[key] })).concat(mine ? [meRow(mine)] : [])
    .sort((a, b) => b.value - a.value || (a.me ? -1 : b.me ? 1 : 0)).map((r, i) => Object.assign(r, { rank: i + 1 }));
  const rows = ranked('duelWins', seasonWins()), me = rows.find(r => r.me), last = ranked('duelLast', seasonWins(true)).slice(0, 3);
  const [y, m] = id.split('-').map(Number), left = Math.max(1, Math.ceil((new Date(y, m, 1) - Date.now()) / 864e5));
  const row = r => `<tr class="${r.me ? 'me' : ''}"><td class="rk ${r.rank <= 3 ? 'top' + r.rank : ''}">${r.rank}</td>
    <td class="has-ban">${rowBanner(r)}${whoOpen(r)}${r.me ? avatar(30) : rowAvatar(r, 30)}<span>${r.me ? `<b>${nameFx(r.name, S().equipped.effect)} (sinä)${myStaff()}</b>${rowTags(titleInfo(S().equipped.title), r.level)}` : `<b>${rowName(r)}</b>${rowTags((rowCos(r) || {}).title, r.level)}`}</span>${whoClose(r)}${r.me ? '' : rowFlag(r)}</td>
    <td class="hide-sm muted sm">${esc((OP.school(r.school) || {}).name || '')}</td>
    <td class="r"><b>${fmt(r.value)}</b><span class="muted xs ds-unit"> ${r.value === 1 ? 'voitto' : 'voittoa'}</span></td></tr>`;
  return `<section class="card duel-season"><div class="sec-h"><h2>${ic('trophy', 20)}Kausi: ${seasonName(id)}</h2><span class="pill">${left === 1 ? 'Päättyy tänään' : `${left} päivää jäljellä`}</span></div>
    <p class="muted sm">Kaksintaistelujen tulostaulu: vain voitot lasketaan. Netissä pelatut ottelut (huone tai satunnainen vastustaja) kerryttävät voittoja, enintään ${DUEL_SEASON_DAY_CAP} päivässä. Uusi kausi alkaa joka kuun ensimmäisenä päivänä.</p>
    ${rows.length ? `<table class="table"><thead><tr><th>#</th><th>Pelaaja</th><th class="hide-sm">Lukio</th><th class="r">Voitot</th></tr></thead><tbody>
      ${rows.slice(0, 10).map(row).join('')}${me && me.rank > 10 ? `<tr class="gap"><td colspan="4">…</td></tr>${row(me)}` : ''}</tbody></table>`
      : `<p class="ds-empty">${ic('sword', 18)}Tällä kaudella ei ole vielä voittoja. Voita ottelu netissä, niin nouset kärkeen.</p>`}
    ${me ? '' : rows.length ? `<p class="muted xs">Et ole vielä taululla: voita kaksintaistelu netissä tällä kaudella.</p>` : ''}
    ${last.length ? `<div class="ds-last"><span class="muted xs">Edellinen kausi, ${seasonName(seasonPrev(id))}:</span>${last.map(r => `<span class="ds-champ">${['🥇', '🥈', '🥉'][r.rank - 1]} <b>${r.me ? 'Sinä' : esc(r.name)}</b> ${fmt(r.value)}</span>`).join('')}</div>` : ''}
  </section>`;
}
function finishDuel() {
  const G = ui.duelGame, [a, b] = G.players;
  G.winner = a.score !== b.score ? (a.score > b.score ? 0 : 1) : a.timeSum !== b.timeSum ? (a.timeSum < b.timeSum ? 0 : 1) : null; /* tie-break: smaller total time of the points won */
  /* rewards go to the device owner (player 1) */
  const s = S();
  G.reward = duelReward(a.hits, G.winner === 0);
  s.ext.duels = [{ mode: G.cfg.mode, label: G.label, sid: G.subject.id, names: G.players.map(p => p.name), scores: G.players.map(p => p.score), winner: G.winner, ts: Date.now() }].concat(s.ext.duels || []).slice(0, 20);
  store.save(); app.go('duelresult', {}, { replace: true });
}

/* ---------------- ad-first monetisation (see shared/ads.js for the rules) ---------------- */
if (AGG) Object.assign(OP.AD_POLICY, { interstitialEvery: 1, interstitialMaxPerDay: 20, rewardedPerDay: 12 });
OP.ADS_PER_DAY = OP.AD_POLICY.rewardedPerDay;
const premium = () => CLEAN || OP.isPremium(store); /* CLEAN behaves like Pro everywhere: no ad slots render */
/* the demo ad slots (sidebar, bottom banner, partner card, native cards): not for Pro. Guests see them too (back on
   2026-12-12, aiishiteru's call; the real AdSense loader on the published page is separate) */
const noAds = () => premium();
/* Real AdSense display units (2026-12-12), one per slot so the AdSense reports show what each slot earns. LIVE_ADS only on
   the published site: tools/build-private.mjs sets window.OP_ADS_LIVE next to the adsbygoogle loader, so local development
   and the smoke test keep the demo ads. ?demoads=1 shows the demo ads on the published site. */
const AD_CLIENT = 'ca-pub-9539453614885424';
const AD_UNITS = { sky: '1255066757', sticky: '8941985081', home: '7814278231', feed: '7594786381', results: '5409934189', board: '4096852518', yo: '6281704717' };
const LIVE_ADS = !!window.OP_ADS_LIVE && !/[?&]demoads=1(&|$)/.test(location.search);
const liveBox = slot => `<div class="live-box" data-live-ad="${slot}"></div>`;
/* The app redraws #app with innerHTML, which would throw the ad iframes away and ask for a new ad on every redraw. So a filled
   <ins> is kept per slot and page: parked outside #app just before a redraw (layout()) and put back after it (mountLiveAds()).
   moveBefore() keeps an iframe loaded while it moves (Chrome/Edge 133+); elsewhere appendChild does the move and the iframe
   reloads. A new ad is asked for only when the page (view + subject) changes. */
const RAD = new Map();
/* AdSense rejected the site on 2026-12-25 for ads on screens without publisher content (Google's policy: no ads on navigation,
   account or empty screens). Real ads load only on these views; an unfilled slot stays hidden (a/style.css). */
const AD_VIEWS = new Set(['subject', 'results', 'yo', 'yotrain']);
const radMove = (parent, node) => { if (parent.moveBefore) { try { parent.moveBefore(node, null); return; } catch (e) {} } parent.appendChild(node); };
function parkLiveAds() {
  if (!LIVE_ADS || !RAD.size) return;
  let park = document.getElementById('live-ad-park');
  if (!park) { park = document.createElement('div'); park.id = 'live-ad-park'; park.hidden = true; document.body.appendChild(park); }
  RAD.forEach(ins => { if (ins.parentNode !== park) radMove(park, ins); });
}
function mountLiveAds(app) { /* app as an argument: the first render runs inside OP.makeApp, before the global is set */
  if (!LIVE_ADS) return;
  const page = app.view + '|' + (app.p.s || ''), seen = new Set();
  if (AD_VIEWS.has(app.view)) document.querySelectorAll('#app [data-live-ad]').forEach(box => {
    const slot = box.dataset.liveAd, key = slot + '|' + page;
    if (seen.has(key) || !AD_UNITS[slot]) return;
    let ins = RAD.get(key);
    if (ins) { seen.add(key); radMove(box, ins); return; }
    if (!box.offsetWidth) return; /* hidden (the sidebar ad below 1600 px wide): no ad request */
    seen.add(key);
    ins = document.createElement('ins');
    ins.className = 'adsbygoogle' + (slot === 'sticky' ? ' ad-banner' : '');
    ins.setAttribute('data-ad-client', AD_CLIENT); ins.setAttribute('data-ad-slot', AD_UNITS[slot]);
    if (slot === 'sky') ins.style.cssText = 'display:inline-block;width:160px;height:600px';
    else if (slot !== 'sticky') { ins.style.display = 'block'; ins.setAttribute('data-ad-format', 'auto'); ins.setAttribute('data-full-width-responsive', 'true'); }
    box.appendChild(ins); RAD.set(key, ins);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  });
  RAD.forEach((ins, k) => { if (!seen.has(k)) { ins.remove(); RAD.delete(k); } });
}
/* A+ only: 18+ users who consent may get targeted creatives (shared/ads.js decides) */
const adFor = (sid, salt) => OP.adFor(sid, salt, AGG ? store : null);
const FREEZE_PRICE = 150;
/* quiz tools: 50/50 removes wrong options (inventory), Vihje shows a nudge from the explanation with every answer option masked */
const CLUE_PRICE = 15;
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const clueFor = q => {
  const mask = t => q.answers.reduce((acc, a) => {
    const w = a.trim(), one = !/\s/.test(w) && w.length >= 5 && /^\p{L}+$/u.test(w);
    /* single words also match inflected forms (melatoniini -> melatoniinin), everything else as a whole token */
    const pat = one ? `${reEsc(w.slice(0, -2))}\\p{L}*` : reEsc(w);
    return acc.replace(new RegExp(`(^|[^\\p{L}\\p{N}])(${pat})(?=[^\\p{L}\\p{N}]|$)`, 'giu'), '$1▢▢▢');
  }, t);
  const parts = (q.e || '').split(/(?<=[.!?])\s+/).map(mask).filter(Boolean);
  let txt = parts[0] || '';
  if (txt.replace(/▢/g, '').trim().length < 25 && parts[1]) txt += ' ' + parts[1];
  return txt.trim() || `Kertaa luku ${q.chapter.name}.`;
};
function quizClue(z) { const clue = z.clues && z.clues[z.i]; return clue ? `<div class="clue-box" role="note">${ic('bulb', 18)}<p><b>Vihje:</b> ${esc(clue)}</p></div>` : ''; }
function quizTools(z) {
  const n = S().inv.hint, used5050 = z.hidden.length > 0, clue = z.clues && z.clues[z.i], canClue = S().coins >= CLUE_PRICE;
  return `<div class="quiz-tools" role="group" aria-label="Apuvälineet">
    <button class="tool t-5050 ${used5050 ? 'used' : ''}" data-act="fifty" ${used5050 ? 'disabled' : ''} title="Poistaa ${z.questions[z.i].answers.length > 3 ? 'kaksi väärää vaihtoehtoa' : 'yhden väärän vaihtoehdon'} (F)">
      <span class="t-ic">${ic('half', 20)}</span><span class="t-txt"><b>50/50</b><span>${used5050 ? 'Käytetty' : n ? `${n} jäljellä` : 'Hanki lisää'}</span></span></button>
    <button class="tool t-clue ${clue ? 'used' : ''}" data-act="clue" ${clue || !canClue ? 'disabled' : ''} title="Näyttää vihjeen selityksestä (H)">
      <span class="t-ic">${ic('bulb', 20)}</span><span class="t-txt"><b>Vihje</b><span>${clue ? 'Näytetty' : `${coinIc(11)} ${CLUE_PRICE} kolikkoa`}</span></span></button>
  </div>
  ${ui.toolOffer === 'fifty' && !n && !used5050 ? `<div class="tool-offer">${ic('bulb', 16)}<span class="grow">50/50-vihjeet loppuivat.</span>
    ${!CLEAN && OP.adsLeft(store) ? `<button class="btn sm" data-act="adHint">${ic('tv', 14)}Mainos: +1</button>` : ''}
    <button class="btn sm primary" data-act="buyFifty" ${S().coins >= 150 ? '' : 'disabled'}>${coinIc(13)} 150: 3 kpl</button></div>` : ''}`;
}
/* Pro perks: Pro cosmetics + a capped monthly gift. They never touch levels, leaderboards or weekly challenges. */
const proOn = () => !CLEAN && premium();
const proGiftDue = () => proOn() && S().ext.proGift !== OP.today().slice(0, 7);
const proGuard = () => { if (proOn()) return; const eq = S().equipped; let ch = false;
  Object.keys(eq).forEach(k => { const it = eq[k] && OP.item(eq[k]); if (it && it.src === 'pro') { eq[k] = null; ch = true; } }); if (ch) store.save(); };
const adLabel = c => c.personalized ? 'Kohdennettu' : 'Sponsoroitu';

/* energy: AGG only, kept friendly. Max 10, refills 1 every 20 min, a perfect quiz gives it back,
   +5 per rewarded ad, Pro = unlimited. Flashcards, duels, the question of the day and YO mocks never cost energy. */
const ENERGY_FREE = 10, ENERGY_AD = 5, ENERGY_REGEN = 20 * 60000;
const energy = () => {
  const e = S().ext, now = Date.now();
  if (!e.energy || e.energy.date || e.energy.ts == null) e.energy = { left: ENERGY_FREE, ts: now };
  const en = e.energy;
  if (en.left >= ENERGY_FREE) en.ts = now;
  else { const n = Math.floor((now - en.ts) / ENERGY_REGEN); if (n > 0) { en.left = Math.min(ENERGY_FREE, en.left + n); en.ts = en.left >= ENERGY_FREE ? now : en.ts + n * ENERGY_REGEN; } }
  return en;
};
const nextEnergy = () => { const en = energy(); if (en.left >= ENERGY_FREE) return null; return Math.max(1, Math.ceil((ENERGY_REGEN - (Date.now() - en.ts)) / 60000)) + ' min'; };
const hoursToMidnight = () => { const n = new Date(), m = new Date(n); m.setHours(24, 0, 0, 0); const h = Math.floor((m - n) / 3600000), min = Math.round(((m - n) % 3600000) / 60000); return `${h} h ${min} min`; };
/* YO revision packs: AGG only, one-off purchase (demo, no payment). A pack unlocks a 12-question mock exam without energy cost. */
const PACK_PRICE = '9,90 €';
const PACK_SUBJECTS = OP.subjects.map(s => s.id);
const ownsPack = sid => !!(S().ext.packs || {})[sid];
const nativeAd = (subjectId, slot, cls = '') => {
  if (noAds()) return '';
  if (LIVE_ADS) return `<aside class="live-ad ${cls}" data-ad-slot="${slot}" aria-label="Mainos"><span class="nat-tag">Mainos</span>${liveBox(slot)}</aside>`;
  const c = adFor(subjectId, slot);
  return `<aside class="native ${cls}" data-ad-slot="${slot}" aria-label="Sponsoroitu sisältö"><span class="nat-art" style="${OP.adArt(c)}"></span>
    <span class="grow"><span class="nat-tag">${adLabel(c)} · esimerkki <button class="why" data-act="adWhy" data-p="${c.personalized ? 1 : ''}" aria-label="Miksi näen tämän mainoksen?">Miksi?</button></span><b>${esc(c.brand)}</b><span class="muted sm">${esc(c.line)}</span></span>
    <button class="btn sm" data-act="adClick" data-b="${esc(c.brand)}">${esc(c.cta)}</button></aside>`;
};
const rewarded = (opts, onGranted) => OP.rewardedAd(Object.assign({ creative: adFor(opts.subjectId || (S().history[0] || {}).subjectId, 'rw') }, opts, {
  onReward: n => { if (!OP.adsLeft(store)) return; OP.logImpression(store, 'rewarded'); onGranted(n); } }));

/* ---------------- layout ---------------- */
const NAV = [['home', 'home', 'Koti'], ['subjects', 'book', 'Aineet'], ['yo', 'cap', 'YO-harjoittelu'], ['duel', 'sword', 'Kaksintaistelu'], ['board', 'trophy', 'Tulostaulu'], ['weekly', 'target', 'Viikkohaaste'], ['shop', 'bag', 'Kauppa'], ['profile', 'user', 'Profiili']];
/* left sidebar: full, or a narrow icon rail (desktop); the choice is kept on this device */
const SIDE_KEY = 'eduvia.side';
const sideMini = () => { try { return localStorage.getItem(SIDE_KEY) === 'mini'; } catch (e) { return false; } };
/* the menu under the avatar in the top bar */
function profileMenu() {
  const a = ACC(), L = lv();
  const item = (attrs, icon, label, cls = '') => `<a href="#" role="menuitem" class="pm-item ${cls}" ${attrs}>${ic(icon, 17)}<span>${label}</span></a>`;
  const link = (href, icon, label) => `<a href="${href}" role="menuitem" class="pm-item">${ic(icon, 17)}<span>${label}</span></a>`;
  return `<div class="pmenu" role="menu" aria-label="Käyttäjävalikko">
    <div class="pm-head">${avatar(42)}<span class="pm-who"><b>${esc(S().name)}</b><span class="muted xs">${a ? esc(a.email) : 'Ei kirjautunut'}</span><span class="muted xs">Taso ${L.level}${premium() ? ' · Eduvia Pro' : ''}</span></span></div>
    <div class="pm-sec">
      ${item('data-go="profile"', 'user', 'Profiili')}
      ${item('data-go="profile" data-tab="inbox"', 'bell', 'Ilmoitukset' + (inboxNew() ? ` (${inboxNew()})` : ''))}
      ${item('data-go="profile" data-tab="stats"', 'chart', 'Tilastot')}
      ${item('data-go="profile" data-sec="theme"', 'palette', 'Ulkoasu ja teema')}
      ${a ? item('data-go="profile" data-sec="nick"', 'settings', 'Nimimerkki ja tili') : ''}
      ${CLEAN ? '' : item('data-go="pro"', 'crown', premium() ? 'Eduvia Pro' : 'Hanki Eduvia Pro')}
      ${LUMO ? item('data-act="menuTour"', 'bulb', 'Näytä opastus') : ''}
      ${a && a.beta ? item('data-act="fbOpen"', 'flag', 'Ilmoita virheestä / ehdota muutosta') + item('data-go="beta"', 'bulb', 'Beta-testaajan ohjeet') : ''}
      ${a ? item('data-act="urOpen" data-ctx="valikko"', 'flag', a.beta ? 'Ilmoita pelaajasta tai asiattomuudesta' : 'Ilmoita ongelmasta tai pelaajasta') : ''}
    </div>
    <div class="pm-sec">
      ${a && a.admin ? link('../admin/', 'shield', 'Ylläpito') : ''}
      ${LUMO ? link(LANDING, 'sparkle', 'Esittelysivu') : ''}
      ${item('data-act="copySupport" title="Kopioi sähköpostiosoite"', 'users', 'Tuki: tuki@eduvia.fi')}
      ${link('../tietosuoja/', 'lock', 'Tietosuojaseloste')}
      ${link('../kayttoehdot/', 'book', 'Käyttöehdot')}
    </div>
    ${a ? `<div class="pm-sec">${item('data-act="logout"', 'arrowRight', 'Kirjaudu ulos', 'danger')}</div>` : store.account ? `<div class="pm-sec">${item('data-act="relogin"', 'arrowRight', 'Kirjaudu')}</div>` : ''}
  </div>`;
}
/* the menu closes on any click outside it, on a menu item and on Escape */
document.addEventListener('click', e => {
  if (!ui.menu || e.target.closest('[data-act="profileMenu"]')) return;
  const inside = e.target.closest('.pmenu');
  if (inside && !e.target.closest('a,button')) return;
  if (e.target.closest('[data-go],[data-act]')) ui.menu = false;   /* the view re-renders without the menu */
  else closeMenu();
}, true);
/* glide the menu out, then drop it (no re-render, so the page does not flicker) */
function closeMenu() {
  ui.menu = false;
  const b = document.querySelector('.me'); if (b) b.setAttribute('aria-expanded', 'false');
  const m = document.querySelector('.pmenu'); if (!m || m.classList.contains('closing')) return;
  m.classList.add('closing'); setTimeout(() => m.remove(), 170);
}
function layout(body, app) {
  proGuard();
  parkLiveAds();
  if (app.view === 'quiz' || app.view === 'cards' || app.view === 'duelplay' || app.view === 'duelonline') return `<div class="focus">${body}</div>${sheet()}${energySheet()}${reportSheet()}${quitSheet()}`;
  const active = { subject: 'subjects', results: 'subjects', duelresult: 'duel', duelroom: 'duel', pro: '', beta: '', yotrain: 'yo', user: 'board', stats: 'profile' }[app.view] ?? app.view;
  const L = lv();
  const mini = sideMini();
  return `<div class="shell ${mini ? 'side-mini' : ''}">
  <aside class="side">
    <div class="side-head"><a class="brand" href="#" data-go="home" title="Eduvia">${LOGO}<span class="brand-txt">Eduvia${AGG ? '<sup class="agg-tag">A+</sup>' : ''}</span></a>
      <button class="side-toggle" data-act="sideToggle" title="${mini ? 'Laajenna sivupalkki' : 'Pienennä sivupalkki'}" aria-label="${mini ? 'Laajenna sivupalkki' : 'Pienennä sivupalkki'}" aria-expanded="${!mini}">${ic('sidebar', 20)}</button></div>
    <nav class="nav">${NAV.map(([v, i, l]) => `<a href="#" data-go="${v}" class="${active === v ? 'on' : ''}" data-tip="${l}" ${mini ? `title="${l}"` : ''}>${ic(i, 20)}<span>${l}</span>${v === 'profile' ? inboxBadge() : ''}</a>`).join('')}</nav>
    ${ACC() && ACC().beta ? `<button class="landing-btn beta-btn" data-act="fbOpen" data-tip="Ilmoita virheestä / ehdota muutosta" ${mini ? 'title="Ilmoita virheestä / ehdota muutosta"' : ''}>${ic('flag', 18)}<span>Ilmoita virheestä / ehdota muutosta</span>${ic('arrowRight', 16)}</button>
      <a href="#" class="landing-btn beta-btn beta-info-btn ${app.view === 'beta' ? 'on' : ''}" data-go="beta" data-tip="Beta-testaajan ohjeet" ${mini ? 'title="Beta-testaajan ohjeet"' : ''}>${ic('bulb', 18)}<span>Beta-testaajan ohjeet</span>${ic('arrowRight', 16)}</a>` : ''}
    ${ACC() && ACC().admin ? `<a class="landing-btn admin-btn" href="../admin/" data-tip="Ylläpito" ${mini ? 'title="Ylläpito"' : ''}>${ic('shield', 18)}<span>Ylläpito</span>${ic('arrowRight', 16)}</a>` : ''}
    ${LUMO ? `<a class="landing-btn" href="${LANDING}" data-tip="Esittelysivu" ${mini ? 'title="Esittelysivu"' : ''}>${ic('sparkle', 18)}<span>Esittelysivu</span>${ic('arrowRight', 16)}</a>` : ''}
    <div class="side-card">
      <div class="sc-row">${ic('flame', 18, 'flame')}<b>${S().dayStreak} päivän putki</b></div>
      ${streakClaimable().length ? `<a href="#" class="sc-gift" data-go="profile" data-sec="streak">${ic('gift', 15)}Putkipalkinto odottaa</a>` : ''}
      <p>${restToday() ? `<b>${esc(restToday())}:</b> lepopäivä, putki on turvassa.` : (S().lastDay === OP.today() ? 'Putki jatkuu tältä päivältä. Viikonloput ja lomat eivät katkaise sitä.' : 'Vastaa tänään yhteenkin kysymykseen, niin putki jatkuu. Viikonloput ja lomat eivät katkaise sitä.')}</p>
      <div class="week">${['ma', 'ti', 'ke', 'to', 'pe', 'la', 'su'].map((d, i) => { const k = OP.dayKey(OP.daysAgo((new Date().getDay() + 6) % 7 - i)); const on = (S().activity[k] || 0) > 0, rest = OP.restDay(k, S()); return `<span class="${on ? 'on' : ''} ${rest && !on ? 'rest' : ''} ${k === OP.today() ? 'now' : ''}" title="${rest ? esc(OP.restReason(k, S())) + ': lepopäivä' : ''}">${d}</span>`; }).join('')}</div>
    </div>
  </aside>
  <div class="main">
    ${newsPop(app)}
    <header class="top">
      <label class="search">${ic('search', 18)}<input id="a-search" type="search" placeholder="Hae aineita, kursseja ja lukuja" value="${esc(ui.q)}" autocomplete="off"></label>
      ${topExtras()}
      <div class="chips">
        ${LUMO ? `<button class="chip theme-toggle" data-act="themeToggle" title="${document.documentElement.getAttribute('data-theme') === 'dark' ? 'Vaihda vaaleaan teemaan' : 'Vaihda tummaan teemaan'}" aria-label="${document.documentElement.getAttribute('data-theme') === 'dark' ? 'Vaihda vaaleaan teemaan' : 'Vaihda tummaan teemaan'}">${ic(document.documentElement.getAttribute('data-theme') === 'dark' ? 'sun' : 'moon', 16)}</button>` : ''}
        ${CLEAN ? '' : `<a class="chip pro-btn ${premium() ? 'on' : ''}" href="#" data-go="pro" title="Eduvia Pro">${ic('crown', 15)}<span>${premium() ? 'Pro' : (store.account || GUEST) && !PRO_SALES ? 'Ilmainen Pro' : 'Osta Pro'}</span>${proGiftDue() ? '<i class="pro-dot" title="Kuukausilahja odottaa"></i>' : ''}</a>`}
        ${AGG ? `<button class="chip energy ${premium() ? 'inf' : energy().left ? '' : 'empty'}" data-act="energyInfo" title="Energia: yksi visa maksaa 1${nextEnergy() ? ', +1 ' + nextEnergy() + ' päästä' : ''}">${ic('zap', 16)}${premium() ? '∞' : `${energy().left}/${ENERGY_FREE}`}</button>` : ''}
        ${LUMO ? `<a class="chip landing-chip" href="${LANDING}" title="Esittelysivu" aria-label="Esittelysivu">${ic('sparkle', 16)}</a>` : ''}
        <span class="chip" title="Päivän putki">${ic('flame', 16, 'flame')}${S().dayStreak}</span>
        <a class="chip coins" href="#" data-go="shop" title="Kolikot">${coinIc(16)}<span id="coin-n">${fmt(COINS.shown == null ? S().coins : COINS.shown)}</span></a>
        ${(X => `<a class="chip lvl ${X.m > 1 ? 'has-xpx' : ''}" href="#" data-go="profile" title="Taso ${L.level} · ${L.toNext} XP seuraavaan${X.m > 1 ? ` · ${esc(X.why)}` : ''}" aria-label="Taso ${L.level}, ${L.toNext} XP seuraavaan tasoon${X.m > 1 ? `, ${multTxt(X.m)} XP päällä` : ''}"><span class="ring" style="--p:${L.pct}">${L.level}</span>${X.m > 1 ? `<i class="xp-x" aria-hidden="true">${multTxt(X.m)}</i>` : ''}</a>`)(xpMult())}
        <div class="me-wrap"><button class="me" data-act="profileMenu" aria-label="Käyttäjävalikko" aria-haspopup="menu" aria-expanded="${!!ui.menu}">${avatar(34)}${inboxBadge()}</button>${ui.menu ? profileMenu() : ''}</div>
      </div>
    </header>
    <div class="content-row">${skyAd(app)}<main class="content" id="main">${liteBar()}${newsBars(app)}${inviteBars()}${eventBar()}${body}</main></div>
  </div>
  ${stickyBanner(app)}
  ${friendsFab(app)}
  <nav class="tabbar">${NAV.filter(([v]) => v !== 'weekly').map(([v, i, l]) => `<a href="#" data-go="${v}" class="${active === v || (v === 'board' && active === 'weekly') ? 'on' : ''}">${ic(i, 20)}<span>${({ yo: 'YO', duel: 'Ottelu', board: 'Tulokset' })[v] || l}</span>${v === 'profile' ? inboxBadge() : ''}</a>`).join('')}</nav>
</div>${sheet()}${essayAskSheet()}${energySheet()}${coursePicker()}${qotdSheet()}${levelUpSheet()}${schoolGate()}${feedbackSheet()}${userReportSheet()}${classSheet()}${expiredSheet()}`;
}
/* sticky 160x600 "skyscraper" in the left gutter; CSS shows it only on wide screens (>= 1600px) */
function skyAd(app) {
  if (noAds()) return '';
  if (LIVE_ADS) return `<aside class="sky-ad live" data-ad-slot="sky" aria-label="Mainos"><span class="nat-tag">Mainos</span>${liveBox('sky')}<a href="#" class="sky-remove" data-go="pro">Poista mainokset</a></aside>`;
  const sid = app.p.s || (ui.quiz && app.view === 'results' ? ui.quiz.subject.id : (S().history[0] || {}).subjectId);
  const c = adFor(sid, 'sky-' + app.view);
  return `<aside class="sky-ad" data-ad-slot="sky" aria-label="Mainos">
    <span class="nat-tag">${c.personalized ? 'Kohdennettu' : 'Mainos'} · esimerkki <button class="why" data-act="adWhy" data-p="${c.personalized ? 1 : ''}" aria-label="Miksi näen tämän mainoksen?">Miksi?</button></span>
    <div class="sky-creative" style="${OP.adArt(c)}"><b>${esc(c.brand)}</b><p>${esc(c.line)}</p><button class="sky-cta" data-act="adClick" data-b="${esc(c.brand)}">${esc(c.cta)}</button></div>
    <a href="#" class="sky-remove" data-go="pro">Poista mainokset</a></aside>`;
}
/* AGG: sticky bottom banner on every non-quiz page; contextual to the page's subject */
/* sticky bottom banner: A+ and A3 (Lumo); never in the ad-free 'clean' mode */
function stickyBanner(app) {
  if (!(AGG || (LUMO && !CLEAN)) || noAds()) return '';
  if (LIVE_ADS) return `<div class="sticky-ad live" data-ad-slot="sticky" aria-label="Mainos"><span class="nat-tag">Mainos</span>${liveBox('sticky')}<a class="btn sm ghost" href="#" data-go="pro" title="Eduvia Pro poistaa mainokset">Poista mainokset</a></div>`;
  const sid = app.p.s || (ui.quiz && app.view === 'results' ? ui.quiz.subject.id : (S().history[0] || {}).subjectId);
  const c = adFor(sid, 'sticky-' + app.view);
  return `<div class="sticky-ad" data-ad-slot="sticky" aria-label="Mainos"><span class="nat-art" style="${OP.adArt(c)}"></span><span class="grow"><span class="nat-tag">${c.personalized ? 'Kohdennettu mainos' : 'Mainos'} · esimerkki <button class="why" data-act="adWhy" data-p="${c.personalized ? 1 : ''}" aria-label="Miksi näen tämän mainoksen?">Miksi?</button></span><b>${esc(c.brand)}</b><span class="muted xs">${esc(c.line)}</span></span>
    <button class="btn sm" data-act="adClick" data-b="${esc(c.brand)}">${esc(c.cta)}</button><a class="btn sm ghost" href="#" data-go="pro" title="Eduvia Pro poistaa mainokset">Poista mainokset</a></div>`;
}
function quitSheet() {
  const z = ui.quiz; if (!ui.quitAsk || !z || app.view !== 'quiz') return '';
  const answered = z.log.filter(l => !l.retry).length, total = z.questions.filter(q => !q.retry).length;
  return `<div class="scrim" data-act="quitCancel"></div><div class="sheet qa-sheet" role="alertdialog" aria-modal="true" aria-labelledby="qa-t" aria-describedby="qa-d">
    <h2 id="qa-t">Lopetetaanko visa?</h2>
    <p id="qa-d" class="muted">Olet vastannut ${answered}/${total} kysymykseen ja kerännyt ${fmt(z.score)} pistettä. Jos lopetat nyt, pisteitä ja edistymistä ei tallenneta.</p>
    <div class="row between wrap"><button class="btn bad-soft" data-act="quit">Lopeta visa</button><button class="btn primary" data-act="quitCancel">Jatka visaa</button></div></div>`;
}
/* "are you sure" before an AI check, because the checks of a day are limited */
function essayAskSheet() {
  const s = ui.esStat; if (!ui.esAsk || ui.esAsk !== ui.essay || !s || !['yo', 'yotrain'].includes(app.view)) return '';
  return `<div class="scrim" data-act="esAskCancel"></div><div class="sheet qa-sheet" role="alertdialog" aria-modal="true" aria-labelledby="ea-t" aria-describedby="ea-d">
    <h2 id="ea-t">Oletko varmasti valmis?</h2>
    <p id="ea-d" class="muted">Voit tarkistaa vastauksia tekoälyllä ${s.limit} ${s.limit === 1 ? 'kerran' : 'kertaa'} päivässä. Sinulla on tänään jäljellä <b>${s.left} ${s.left === 1 ? 'tarkistus' : 'tarkistusta'}</b>, ja tämä käyttää niistä yhden.</p>
    <div class="row between wrap"><button class="btn" data-act="esAskCancel">Jatka kirjoittamista</button><button class="btn primary" data-act="esAi">${ic('check', 16)}Kyllä, tarkista</button></div></div>`;
}
/* the sign-in expired (OP.onSyncStatus): shown once; layout() leaves it out of a running quiz, so it waits until the quiz is over */
function expiredSheet() {
  if (!ui.expired) return '';
  return `<div class="scrim" data-act="expiredClose"></div><div class="sheet qa-sheet" role="alertdialog" aria-modal="true" aria-labelledby="ex-t" aria-describedby="ex-d">
    <h2 id="ex-t">Kirjautumisesi vanheni</h2>
    <p id="ex-d" class="muted">Edistymisesi on tallessa tällä laitteella. Kirjaudu uudelleen samalla tunnuksella, niin se tallentuu tilillesi.</p>
    <div class="row between wrap"><button class="btn" data-act="expiredClose">Myöhemmin</button><button class="btn primary" data-act="relogin">Kirjaudu</button></div></div>`;
}
/* question error report (placeholder until a backend exists: OP.reportQuestion queues it, see engine.js) */
function reportSheet() {
  const R = ui.report; if (!R) return '';
  const q = R.q;
  return `<div class="scrim" data-act="reportClose"></div><div class="sheet rp-sheet" role="dialog" aria-modal="true" aria-labelledby="rp-t">
    <div class="sheet-h"><div><h2 id="rp-t">${ic('flag', 20)} Ilmoita virheestä</h2><p class="muted sm rp-q">${esc(q.q.length > 140 ? q.q.slice(0, 140) + '…' : q.q)}</p></div><button class="icon-btn" data-act="reportClose" aria-label="Sulje">${ic('x', 20)}</button></div>
    <fieldset class="rp-reasons"><legend class="lbl">Mikä kysymyksessä on vialla?</legend>
      ${OP.REPORT_REASONS.map(([k, l]) => `<label class="rp-opt"><input type="radio" name="rp-reason" value="${k}"><span>${esc(l)}</span></label>`).join('')}</fieldset>
    <label class="lbl" for="rp-text">Lisätiedot <span class="muted xs">(vapaaehtoinen, paitsi kohdassa Muu ongelma)</span></label>
    <textarea id="rp-text" class="es-area rp-text" maxlength="1000" placeholder="Esim. mikä vastauksen pitäisi olla ja miksi"></textarea>
    <p class="muted xs">Ilmoitukseen tallentuu kysymyksen tunniste (${esc(q.id)}), vastauksesi ja kommenttisi. Ei henkilötietoja.</p>
    <div class="row between wrap"><button class="btn ghost" data-act="reportClose">Peruuta</button><button class="btn primary" data-act="reportSend">${ic('flag', 16)}Lähetä ilmoitus</button></div></div>`;
}
/* beta testers: free-form feedback to the admins (public.feedback, admin page "Palaute"); the text is kept in
   ui.fb while typing, so a background re-render does not wipe it */
const FB_KINDS = [['bug', 'Virhe tai ongelma'], ['idea', 'Ehdotus tai muutos'], ['other', 'Muu palaute']];
function feedbackSheet() {
  const F = ui.fb; if (!F) return '';
  return `<div class="scrim" data-act="fbClose"></div><div class="sheet fb-sheet" role="dialog" aria-modal="true" aria-labelledby="fb-t">
    <div class="sheet-h"><div><h2 id="fb-t">${ic('flag', 20)} Ilmoita virheestä / ehdota muutosta</h2><p class="muted sm">Beta-testaus: viestisi menee suoraan Eduvian tekijöille.</p></div><button class="icon-btn" data-act="fbClose" aria-label="Sulje">${ic('x', 20)}</button></div>
    <div class="seg fb-kinds" role="radiogroup" aria-label="Palautteen laji">${FB_KINDS.map(([k, l]) => `<button role="radio" aria-checked="${F.kind === k}" class="${F.kind === k ? 'on' : ''}" data-act="fbKind" data-k="${k}">${l}</button>`).join('')}</div>
    <label class="lbl" for="fb-text">${F.kind === 'idea' ? 'Mitä muuttaisit ja miksi?' : F.kind === 'bug' ? 'Mitä tapahtui? Mitä odotit tapahtuvan?' : 'Palautteesi'}</label>
    <textarea id="fb-text" class="es-area fb-text" maxlength="2000" placeholder="${F.kind === 'bug' ? 'Esim. Kaksintaistelussa nappi ei toiminut puhelimella, kun…' : 'Kirjoita vapaasti'}">${esc(F.text || '')}</textarea>
    <p class="muted xs">Viestiin tallentuu nimimerkkisi, sivu jolla olit (${esc(F.page)}), sovelluksen versio ja selaimesi tiedot, jotta virhe on helpompi toistaa.</p>
    <div class="row between wrap"><button class="btn ghost" data-act="fbClose">Peruuta</button><button class="btn primary" data-act="fbSend" ${F.sending ? 'disabled' : ''}>${ic('flag', 16)}${F.sending ? 'Lähetetään…' : 'Lähetä'}</button></div></div>`;
}
/* report a player or anything else (public.user_reports, admin page "Ilmoitukset"); any signed-in user.
   ui.ur = { nick, ctx, reason, text, sending }; with nick the reasons are about the player, without it general ones
   (the nickname field is then optional). Radio buttons and text are read on send, so a re-render loses nothing typed. */
const UR_PLAYER = [['nick', 'Sopimaton nimimerkki'], ['image', 'Sopimaton profiilikuva, banneri tai titteli'], ['harass', 'Häirintä tai kiusaaminen'], ['cheat', 'Huijaus tai epäreilu peli'], ['other', 'Muu syy']];
const UR_GENERAL = [['bug', 'Virhe sovelluksessa'], ['content', 'Sopimaton sisältö'], ['harass', 'Häirintä tai kiusaaminen'], ['other', 'Muu asia']];
function userReportSheet() {
  const R = ui.ur; if (!R) return '';
  const list = R.nick ? UR_PLAYER : UR_GENERAL;
  return `<div class="scrim" data-act="urClose"></div><div class="sheet rp-sheet ur-sheet" role="dialog" aria-modal="true" aria-labelledby="ur-t">
    <div class="sheet-h"><div><h2 id="ur-t">${ic('flag', 20)} ${R.nick ? `Ilmoita pelaajasta ${esc(R.nick)}` : 'Ilmoita ongelmasta'}</h2><p class="muted sm">${R.nick ? 'Ilmoitus menee vain Eduvian ylläpidolle. Pelaaja ei näe, kuka ilmoitti.' : 'Virhe, sopimaton sisältö tai jokin muu asia: ilmoitus menee Eduvian ylläpidolle.'}</p></div><button class="icon-btn" data-act="urClose" aria-label="Sulje">${ic('x', 20)}</button></div>
    <fieldset class="rp-reasons"><legend class="lbl">Syy</legend>
      ${list.map(([k, l]) => `<label class="rp-opt"><input type="radio" name="ur-reason" value="${k}" ${R.reason === k ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('')}</fieldset>
    ${R.nick ? '' : `<label class="lbl" for="ur-nick">Pelaajan nimimerkki <span class="muted xs">(jos asia koskee jotakuta pelaajaa)</span></label>
    <input id="ur-nick" class="input ur-nick" maxlength="40" autocomplete="off" value="${esc(R.nickIn || '')}" placeholder="Esim. Oppilas123">`}
    <label class="lbl" for="ur-text">Kerro tarkemmin <span class="muted xs">(vapaaehtoinen, paitsi kohdassa Muu)</span></label>
    <textarea id="ur-text" class="es-area rp-text" maxlength="1000" placeholder="${R.nick ? 'Esim. mitä tapahtui ja milloin' : 'Esim. mitä tapahtui, millä sivulla ja mitä odotit tapahtuvan'}">${esc(R.text || '')}</textarea>
    <p class="muted xs">Ilmoitukseen tallentuu nimimerkkisi, ${R.nick ? 'ilmoitettu pelaaja, ' : ''}missä olit (${esc(R.where)}) ja selaimesi tiedot.</p>
    <div class="row between wrap"><button class="btn ghost" data-act="urClose">Peruuta</button><button class="btn primary" data-act="urSend" ${R.sending ? 'disabled' : ''}>${ic('flag', 16)}${R.sending ? 'Lähetetään…' : 'Lähetä ilmoitus'}</button></div></div>`;
}
function energySheet() {
  if (!ui.energy) return '';
  const left = OP.adsLeft(store);
  return `<div class="scrim" data-act="closeEnergy"></div><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="en-t">
    <div class="sheet-h"><div><span class="energy-big">${ic('zap', 28)}</span><h2 id="en-t">${energy().left ? `Energiaa ${energy().left}/${ENERGY_FREE}` : 'Energia loppui tältä päivältä'}</h2></div><button class="icon-btn" data-act="closeEnergy" aria-label="Sulje">${ic('x', 20)}</button></div>
    <p class="muted">Visa maksaa yhden energian. Energiaa on enintään ${ENERGY_FREE}, ja se täyttyy itsestään: +1 joka 20. minuutti${nextEnergy() ? ` (seuraava ${nextEnergy()} päästä)` : ''}.</p>
    <ul class="en-free">
      <li>${ic('star', 15)}Täydet pisteet visasta: energia palautetaan</li>
      <li>${ic('check', 15)}Aina ilmaista: kortit, kaksintaistelut, päivän kysymys ja YO-harjoittelu</li></ul>
    <button class="btn primary block lg" data-act="adEnergy" ${left ? '' : 'disabled'}>${ic('tv', 16)}${left ? `Katso mainos: +${ENERGY_AD} energiaa` : 'Päivän mainokset katsottu'}</button>
    <a class="btn block lg" href="#" data-go="pro" data-act="closeEnergy">${ic('crown', 16)}Eduvia Pro: rajaton energia, ei mainoksia</a>
    ${ui.energy.ch ? `<button class="btn ghost block" data-act="cards" data-ch="${ui.energy.ch}">${ic('layers', 16)}Kertaa sillä välin korteilla (ilmainen)</button>` : ''}
    <p class="muted xs">${left}/${OP.ADS_PER_DAY} palkintomainosta jäljellä tänään.</p></div>`;
}


/* ---------------- Kaksintaistelu verkossa: two computers, GeoGuessr style ----------------
   The host's browser is the referee: it owns the questions, the timer and the scores and sends state to the guest.
   Transport: PeerJS (WebRTC data channel; the free public PeerJS server only brokers the connection). The library is
   served from our own site (shared/vendor/, MIT; was unpkg.com until 2026-12-09, which saw every player's IP address).
   Fairness (2026-12-09): the guest gets each correct answer only after the round, and the host checks the guest's
   reported answer time against its own clock (arrival time minus the measured round trip), so a modified guest
   can neither read the answers nor claim impossibly fast times. The host is still the referee (peer to peer).
   Only catalog ids and numbers are exchanged for cosmetics, never raw CSS, and every incoming value is validated. */
const NET = { peer: null, conn: null, role: null, code: null, status: 'idle', error: null, opp: null, timers: [], rtts: [], ping: null, rdy: null, rdyEnd: 0 };
const ONLINE_GRACE = 400; /* ms to wait for an even faster correct answer from the other player (latency fairness) */
const loadPeerJs = () => window.Peer ? Promise.resolve() : new Promise((res, rej) => {
  const sc = document.createElement('script');
  sc.src = (/\/arkisto\//.test(location.pathname) ? '../../' : '../') + 'shared/vendor/peerjs-1.5.4.min.js';
  sc.onload = () => res(); sc.onerror = () => rej(new Error('PeerJS ei latautunut')); document.head.appendChild(sc);
});
const roomPeerId = code => 'opintie-lukio-' + code.toLowerCase();
const newCode = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return Array.from(crypto.getRandomValues(new Uint8Array(5)), b => a[b % a.length]).join(''); };
const netLater = (f, ms) => NET.timers.push(setTimeout(f, ms));
const netClearTimers = () => { NET.timers.forEach(clearTimeout); NET.timers = []; };
/* my cosmetics as catalog ids only */
const myCosIds = () => { const e = S().equipped; return { color: e.color || '', frame: e.frame || '', effect: e.effect || '', title: e.title || '', streak: S().dayStreak }; };
const okId = (id, type) => { const it = id && OP.item(id); return it && it.type === type ? id : ''; };
function remoteCos(c, name) {
  c = c || {}; const col = OP.item(okId(c.color, 'color')), fr = OP.item(okId(c.frame, 'frame'));
  let title = null;
  if (c.title === 'streak') { const n = Math.max(0, Math.min(9999, Number(c.streak) | 0)), t = OP.streakTier(n); title = { text: `${n}🔥 putki · ${t.name}`, kind: 'streak', color: t.color, anim: t.anim }; }
  else if (typeof c.title === 'string' && c.title.startsWith('weekly:')) { const w = OP.WEEKLY.past.find(x => 'weekly:' + x.id === c.title); title = w ? { text: w.title, kind: 'weekly', color: OP.WEEKLY_TIER[w.tier] } : null; }
  else if (okId(c.title, 'title')) { const it = OP.item(c.title); title = { text: it.name, kind: 'shop', rar: it.rar || 'c' }; }
  return { initials: OP.initials(name || '?'), bg: col ? col.color : null, ...frameCos(fr), effect: okId(c.effect, 'effect') || null, title };
}
/* other players on the boards (2026-12-09): the cosmetics they equipped, from public.leaderboard() (cos), checked
   against the catalog like a duel opponent's; rows without cos (invented demo players, or before the migration ran)
   keep plain initials */
const rowCos = r => r.cos ? remoteCos(r.cos, r.name) : null;
const rowAvatar = (r, size) => { const c = rowCos(r); return c ? avatarRaw(c, size) : pAvatar(r.name, size); };
const rowName = r => { const c = rowCos(r); return (c ? nameFx(r.name, c.effect) : esc(r.name)) + staffChip(r.admin); };
const rowBanner = r => { const id = r.me ? S().equipped.banner : r.cos && okId(r.cos.banner, 'banner'), b = id && OP.item(id);
  return b ? `<span class="row-ban" aria-hidden="true" style="background:${b.bg}"></span>` : ''; };
const cleanName = n => String(n || 'Pelaaja').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 16) || 'Pelaaja';
/* online the other player sees my account nickname (checked by the server when it was chosen), never free text */
const myOnlineName = () => cleanName((ACC() && ACC().nickname) || S().name);
const playerBlock = (p, cos, size = 64) => `<div class="op-player">${avatarRaw(cos, size)}<b>${nameFx(p, cos.effect)}</b>${titleChip(cos.title, 'sm')}</div>`;
/* ---------------- Friends, public profiles and friend duel invites (2026-12-09, beta feedback) ----------------
   Accounts only. Server: supabase/migrations/20261209100000_friends.sql (every call is an RPC; other players are named
   by nickname). The button at the bottom right opens the friend panel; a leaderboard name opens that player's profile
   (view 'user'). While the app is open it pings every minute (friends see "Paikalla nyt"), and a friend's duel invite
   shows as a bar on top of the page. Before the migration runs the first ping fails and the button stays hidden. */
const FR = { on: false, off: false, open: false, tab: 'friends', q: '', busy: false, list: null, listAt: 0,
  ping: { requests: 0, online: 0, invites: [], show_online: true }, seenInv: {}, prof: {}, timer: null, inviteTo: null, invited: null };
const frOk = () => !!store.account && !FR.off;
const frKey = n => String(n || '').trim().toLowerCase();
const frCos = r => remoteCos(Object.assign({}, r.cos || {}, { streak: r.streak || 0 }), r.nickname);
const frCall = (fn, args, opts) => opts ? OP.auth.rest('rpc/' + fn, Object.assign({ method: 'POST', body: JSON.stringify(args || {}) }, opts)) : OP.auth.rpc(fn, args);
/* the profile link around another player's name on the boards (accounts only; the demo's invented players have none) */
const whoOpen = r => store.account && !r.me && r.name ? `<a href="#" class="who who-link" data-act="openUser" data-n="${esc(r.name)}" title="Näytä profiili">` : '<span class="who">';
const whoClose = r => store.account && !r.me && r.name ? '</a>' : '</span>';
/* a small flag at the end of another player's leaderboard row: report them (userReportSheet) */
const rowFlag = r => store.account && !r.me && r.name ? `<button class="icon-btn sm row-flag" data-act="urOpen" data-n="${esc(r.name)}" data-ctx="tulostaulu" title="Ilmoita pelaajasta" aria-label="Ilmoita pelaajasta ${esc(r.name)}">${ic('flag', 14)}</button>` : '';
async function frPing(here = true) {
  if (!frOk() || !OP.auth.session) return;
  if (here) LIVE.lastPing = Date.now();
  try {
    const r = here ? await frCall('friends_ping', { here: true }) : await frCall('friends_ping', { here: false }, { keepalive: true });
    if (!here || !r) return;
    const before = FR.on, newInv = (r.invites || []).filter(i => !FR.seenInv[i.nickname + i.code]);
    FR.on = true; FR.ping = Object.assign({ requests: 0, online: 0, invites: [], show_online: true }, r);
    if (!before || newInv.length || r.requests !== (FR.lastReq ?? r.requests)) {
      if (FR.open) frLoad(true); else app.refresh();
    }
    if (!LIVE.ok && r.requests > (FR.lastReq ?? r.requests)) OP.toast(`${ic('users', 16)} Uusi kaveripyyntö`, 'good'); /* live: frEvent tells it */
    FR.lastReq = r.requests;
  } catch (e) {
    /* the migration has not run yet (function missing): no friend features at all */
    if (e.status === 404 || /friends_ping/.test(e.message)) { FR.off = true; clearInterval(FR.timer); liveDrop(false); app.refresh(); }
  }
}
/* live (2026-12-09): one websocket to Supabase Realtime, joined to this user's private topic 'fr:<id>'
   (supabase/migrations/20261209110000_friends_realtime.sql). The server pushes { kind, from } when someone sends a
   request, accepts, removes, invites or withdraws an invite; the app then fetches the details as before. While the
   socket is not connected the ping runs every 15 s instead of every minute, so nothing waits long either way. */
const LIVE = { ws: null, ok: false, ref: 0, joinRef: null, hb: null, tokTimer: null, retry: 0, retryTimer: null, lastPing: 0, failed: 0 };
function liveSend(topic, event, payload) { try { if (LIVE.ws && LIVE.ws.readyState === 1) LIVE.ws.send(JSON.stringify({ topic, event, payload, ref: String(++LIVE.ref), join_ref: LIVE.joinRef })); } catch (e) { /* closed */ } }
function liveDrop(retry) {
  clearInterval(LIVE.hb); clearInterval(LIVE.tokTimer); LIVE.ok = false;
  const ws = LIVE.ws; LIVE.ws = null; if (ws) { ws.onclose = null; try { ws.close(); } catch (e) {} }
  if (retry && !FR.off) { clearTimeout(LIVE.retryTimer); LIVE.retry = Math.min(LIVE.retry + 1, 6); LIVE.retryTimer = setTimeout(frLive, (LIVE.failed >= 3 ? 300 : 3 * 2 ** LIVE.retry) * 1000); }
}
async function frLive() {
  const SB = OP.SUPABASE;
  if (!frOk() || !SB || !SB.url || !window.WebSocket || LIVE.ws || !OP.auth.session) return;
  let tok; try { tok = await OP.auth.token(); } catch (e) { return; }
  const topic = 'realtime:fr:' + OP.auth.session.id;
  const ws = new WebSocket(SB.url.replace(/^http/, 'ws') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(SB.key) + '&vsn=1.0.0');
  LIVE.ws = ws;
  ws.onopen = () => {
    LIVE.joinRef = String(++LIVE.ref);
    ws.send(JSON.stringify({ topic, event: 'phx_join', ref: LIVE.joinRef, join_ref: LIVE.joinRef,
      payload: { config: { broadcast: { self: false, ack: false }, presence: { key: '' }, postgres_changes: [], private: true }, access_token: tok } }));
    LIVE.hb = setInterval(() => liveSend('phoenix', 'heartbeat', {}), 25000);
    /* the access token lasts an hour: hand the channel a fresh one well before that */
    LIVE.tokTimer = setInterval(() => { OP.auth.token().then(t => liveSend(topic, 'access_token', { access_token: t })).catch(() => {}); }, 20 * 60000);
  };
  ws.onmessage = m => {
    let d; try { d = JSON.parse(m.data); } catch (e) { return; }
    if (d.topic !== topic) return;
    if (d.event === 'phx_reply' && d.ref === LIVE.joinRef) {
      if (d.payload && d.payload.status === 'ok') { LIVE.ok = true; LIVE.retry = 0; LIVE.failed = 0; frPing(); }
      else { LIVE.failed++; console.warn('Eduvia live', d.payload && d.payload.response); liveDrop(true); }
    } else if (d.event === 'broadcast' && d.payload) frEvent(d.payload.event, d.payload.payload || {});
    else if (d.event === 'phx_error' || d.event === 'phx_close') liveDrop(true);
  };
  ws.onclose = () => { if (LIVE.ws === ws) liveDrop(true); };
}
function frEvent(ev, p) {
  const who = esc(String(p.from || 'Kaverisi').slice(0, 24)), k = frKey(p.from);
  if (ev === 'friends' && p.kind === 'request') OP.toast(`${ic('users', 16)} <span><b>${who}</b> lähetti sinulle kaveripyynnön</span>`, 'good');
  else if (ev === 'friends' && p.kind === 'accepted') OP.toast(`${ic('check', 16)} <span><b>${who}</b> hyväksyi kaveripyyntösi</span>`, 'good');
  else if (ev === 'invite' && p.kind === 'invite') OP.toast(`${ic('sword', 16)} <span><b>${who}</b> haastaa sinut kaksintaisteluun</span>`, 'good');
  if (k && FR.prof[k]) FR.prof[k].at = 0; /* an open profile shows the new relation */
  frPing().then(() => { if (FR.list || FR.open) frLoad(true); if (app.view === 'user' && k && frKey(app.p.n) === k) frProfileLoad(app.p.n); });
}
function frStart() {
  if (!store.account || FR.timer) return;
  frPing(); frLive();
  FR.timer = setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - LIVE.lastPing > (LIVE.ok ? 58000 : 14000)) frPing(); }, 5000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && !LIVE.ws) frLive(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') frPing(); else frPing(false); });
  window.addEventListener('pagehide', () => frPing(false));
}
async function frLoad(force) {
  if (!frOk() || FR.loading || (!force && FR.list && Date.now() - FR.listAt < 20000)) return;
  FR.loading = true;
  try { FR.list = await frCall('friend_list'); FR.listAt = Date.now(); }
  catch (e) { FR.err = 'Kaverilistaa ei saatu ladattua. Tarkista yhteys.'; }
  finally { FR.loading = false; app.refresh(); }
}
/* one result of friend_request / friend_respond / friend_remove: refresh the list and any open profile */
async function frDo(fn, args, okMsg) {
  if (FR.busy) return; FR.busy = true; FR.err = null; app.refresh();
  try {
    const r = await frCall(fn, args);
    if (r && r.ok === false) { FR.err = r.error || 'Ei onnistunut.'; OP.toast(esc(FR.err), 'bad'); }
    else {
      if (okMsg) OP.toast(okMsg(r || {}), 'good');
      const k = frKey(args.nick); if (FR.prof[k] && FR.prof[k].data) FR.prof[k].data.rel = r.status === 'none' ? 'none' : r.status;
    }
    await Promise.all([frLoad(true), frPing()]);
  } catch (e) { FR.err = 'Yhteys palvelimeen ei onnistunut.'; OP.toast(esc(FR.err), 'bad'); }
  finally { FR.busy = false; app.refresh(); }
}
const frStatusTxt = r => r.rel === 'incoming' ? 'Haluaa kaveriksesi' : r.rel === 'outgoing' ? 'Pyyntö lähetetty' : r.online ? 'Paikalla nyt' : r.today ? 'Paikalla tänään' : `Taso ${OP.levelInfo(r.xp || 0).level}`;
function frRow(r) {
  const c = frCos(r), n = esc(r.nickname);
  const btns = r.rel === 'incoming' ? `<button class="btn sm primary" data-act="frAccept" data-n="${n}" ${FR.busy ? 'disabled' : ''}>${ic('check', 14)}Hyväksy</button><button class="btn sm ghost" data-act="frDecline" data-n="${n}" ${FR.busy ? 'disabled' : ''} aria-label="Hylkää pyyntö">${ic('x', 14)}</button>`
    : r.rel === 'outgoing' ? `<button class="btn sm ghost" data-act="frRemove" data-n="${n}" ${FR.busy ? 'disabled' : ''}>Peru</button>`
    : r.online ? `<button class="btn sm" data-act="frDuel" data-n="${n}" title="Haasta kaksintaisteluun">${ic('sword', 14)}Haasta</button>` : '';
  return `<li class="fr-row ${r.online ? 'is-on' : ''}"><a href="#" class="fr-who" data-act="openUser" data-n="${n}"><span class="fr-av">${avatarRaw(c, 36)}${r.online ? '<i class="fr-dot" aria-hidden="true"></i>' : ''}</span>
    <span class="fr-txt"><b>${nameFx(r.nickname, c.effect)}${staffChip(r.admin)}</b><span class="xs ${r.online ? 'fr-on' : 'muted'}">${frStatusTxt(r)}</span></span></a><span class="fr-btns">${btns}</span></li>`;
}
function friendsPanel() {
  if (!FR.open || !frOk()) return '';
  const L = FR.list || [], fr = L.filter(r => r.rel === 'friend'), inc = L.filter(r => r.rel === 'incoming'), out = L.filter(r => r.rel === 'outgoing');
  const tab = FR.tab === 'req' ? 'req' : 'friends', invs = FR.ping.invites || [];
  const empty = t => `<p class="muted sm fr-empty">${t}</p>`;
  return `<section class="fr-panel" role="dialog" aria-modal="false" aria-labelledby="fr-t">
    <header class="fr-head"><h2 id="fr-t">${ic('users', 20)} Kaverit</h2><button class="icon-btn" data-act="frClose" aria-label="Sulje kaverit">${ic('x', 20)}</button></header>
    ${invs.length ? `<div class="fr-invs">${invs.map(i => `<div class="fr-inv">${ic('sword', 16)}<span class="grow"><b>${esc(i.nickname)}</b> haastaa sinut kaksintaisteluun</span><button class="btn sm primary" data-act="frJoin" data-n="${esc(i.nickname)}">Liity</button><button class="btn sm ghost" data-act="frDismiss" data-n="${esc(i.nickname)}" aria-label="Ohita haaste">${ic('x', 14)}</button></div>`).join('')}</div>` : ''}
    <div class="fr-add"><input id="fr-q" maxlength="20" autocomplete="off" spellcheck="false" placeholder="Lisää kaveri nimimerkillä" value="${esc(FR.q)}" aria-label="Kaverin nimimerkki"><button class="btn primary sm" data-act="frAdd" ${FR.busy ? 'disabled' : ''}>${ic('plus', 15)}Lisää</button></div>
    <div class="fr-tabs" role="tablist"><button role="tab" aria-selected="${tab === 'friends'}" class="${tab === 'friends' ? 'on' : ''}" data-act="frTab" data-k="friends">Kaverit <span class="muted">${fr.length}</span></button>
      <button role="tab" aria-selected="${tab === 'req'}" class="${tab === 'req' ? 'on' : ''}" data-act="frTab" data-k="req">Pyynnöt ${inc.length ? `<span class="fr-badge">${inc.length}</span>` : `<span class="muted">${out.length}</span>`}</button></div>
    <div class="fr-body">${FR.list == null ? `<p class="muted sm fr-empty"><span class="spinner sm"></span> Ladataan…</p>`
      : tab === 'friends' ? (fr.length ? `<ul class="fr-list">${fr.map(frRow).join('')}</ul>` : empty('Ei vielä kavereita. Lisää kaveri nimimerkillä tai avaa jonkun profiili tulostaululta.'))
      : (inc.length || out.length ? `${inc.length ? `<h3 class="fr-sub">Saadut</h3><ul class="fr-list">${inc.map(frRow).join('')}</ul>` : ''}${out.length ? `<h3 class="fr-sub">Lähetetyt</h3><ul class="fr-list">${out.map(frRow).join('')}</ul>` : ''}` : empty('Ei pyyntöjä.'))}</div>
    <label class="fr-vis"><input type="checkbox" data-act="frVis" ${FR.ping.show_online ? 'checked' : ''}><span>Näytä kavereille, kun olen paikalla</span></label>
  </section>`;
}
function friendsFab(app) {
  if (!frOk() || !FR.on || ['quiz', 'cards', 'duelplay', 'duelonline'].includes(app.view)) return '';
  const n = (FR.ping.requests || 0) + (FR.ping.invites || []).length;
  return `<button class="fr-fab ${FR.open ? 'on' : ''}" data-act="frToggle" aria-expanded="${FR.open}" aria-label="Kaverit${n ? `, ${n} uutta` : ''}${FR.ping.online ? `, ${FR.ping.online} paikalla` : ''}">${ic('users', 22)}<span class="fr-fab-t">Kaverit</span>${FR.ping.online ? `<span class="fr-fab-on" title="${FR.ping.online} kaveria paikalla">${FR.ping.online}</span>` : ''}${n ? `<span class="fr-badge">${n}</span>` : ''}</button>${friendsPanel()}`;
}
/* a friend's duel invite, on top of every page until answered (also in the panel) */
const inviteBars = () => !frOk() ? '' : (FR.ping.invites || []).filter(i => !FR.seenInv[i.nickname + i.code]).slice(0, 2).map(i => `<div class="news-bar fr-invbar" role="status">${ic('sword', 18)}<div class="grow"><b>${esc(i.nickname)} haastaa sinut kaksintaisteluun</b><p>Kaverisi odottaa huoneessa. Haaste vanhenee 10 minuutissa.</p></div>
  <button class="btn sm primary" data-act="frJoin" data-n="${esc(i.nickname)}">Liity</button><button class="btn sm ghost" data-act="frDismiss" data-n="${esc(i.nickname)}">Ei nyt</button></div>`).join('');
/* after the room is open: tell the friend (duel_invite); leaving the room withdraws it */
async function frSendInvite() {
  const n = FR.inviteTo; if (!n || NET.role !== 'host' || !NET.code) return;
  FR.inviteTo = null;
  try { const r = await frCall('duel_invite', { nick: n, code: NET.code });
    if (r && r.ok === false) OP.toast(esc(r.error || 'Haastetta ei voitu lähettää.'), 'bad');
    else { FR.invited = n; OP.toast(`${ic('sword', 16)} Haaste lähetetty: ${esc(n)}`, 'good'); app.refresh(); } }
  catch (e) { OP.toast('Haastetta ei voitu lähettää.', 'bad'); }
}
const frCancelInvite = () => { if (FR.invited && frOk()) { FR.invited = null; frCall('duel_invite_cancel').catch(() => {}); } };
/* ---------- public duel queue "Satunnainen vastustaja" (2026-12-10) ----------
   Server: supabase/migrations/20261210200000_duel_queue.sql. Queueing opens an ordinary PeerJS room (hostRoom(true)) and
   puts its code in the queue; when the server pairs us, the other player gets our code and joins as the guest, or we get
   theirs and join them. Both sides learn the other's account nickname from the server. After 30 s without a match the
   search widens to the whole subject. Accounts only; the game itself never touches Supabase. */
const PUB = { on: false, game: false, t0: 0, wide: false, n: null, nick: null, timer: null, clock: null, tries: 0, busy: false };
const PUB_WIDE_MS = 30000;
const pubClock = () => { const s = Math.max(0, Math.floor((Date.now() - PUB.t0) / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function pubTimers(off) { clearInterval(PUB.timer); clearInterval(PUB.clock); PUB.timer = PUB.clock = null; if (off) PUB.on = false; }
function pubStop() { const was = PUB.on; pubTimers(true); if (was && frOk()) frCall('duel_queue_leave').catch(() => {}); }
function pubStart() {
  if (!store.account) return OP.toast('Satunnainen vastustaja vaatii kirjautumisen.', 'bad');
  if (FR.off) return OP.toast('Satunnainen vastustaja ei ole vielä käytössä.', 'bad');
  hostRoom(true);
}
async function pubJoin() {
  if (!PUB.on) return;
  const c = OP.course(duelCfg().courseId);
  try { pubResult(await frCall('duel_queue_join', { course_: c.id, subj_: c.subject.id, code_: NET.code, wide_: PUB.wide })); }
  catch (e) { return pubError(e); }
  if (PUB.on && !PUB.timer) {
    PUB.timer = setInterval(pubPing, 5000);
    PUB.clock = setInterval(() => { const el = document.getElementById('pub-t'); if (el) el.textContent = pubClock(); }, 1000);
  }
}
async function pubPing() {
  if (!PUB.on || PUB.busy) return;
  if (!PUB.wide && Date.now() - PUB.t0 > PUB_WIDE_MS) { PUB.wide = true; app.refresh(); }
  PUB.busy = true;
  try { pubResult(await frCall('duel_queue_ping', { wide_: PUB.wide })); } catch (e) { /* next tick tries again */ } finally { PUB.busy = false; }
}
function pubResult(r) {
  if (!PUB.on || !r) return;
  if (r.status === 'error') { pubStop(); return netFail(r.error || 'Jonoon ei päässyt.'); }
  if (r.status === 'gone') { pubTimers(false); return pubJoin(); }
  if (r.status === 'matched' && r.role === 'guest' && r.code) { PUB.nick = r.nick || null; pubTimers(true); return joinRoom(r.code); } /* the server removed my row */
  if (r.status === 'matched' && r.role === 'host') { PUB.nick = r.nick || null; return; }
  if (r.status === 'waiting') { PUB.n = r; if (app.view === 'duelroom') app.refresh(); }
}
function pubError(e) {
  pubTimers(true);
  netFail(e && (e.status === 404 || /duel_queue/.test(e.message || '')) ? 'Satunnainen vastustaja ei ole vielä käytössä.' : 'Jonoon ei päässyt. Tarkista verkkoyhteys.');
}
/* the paired room did not answer: queue again (a few times), then give up */
function pubRetry() {
  if (++PUB.tries > 3) { PUB.tries = 0; return netFail('Vastustajaan ei saatu yhteyttä. Koulun verkko voi estää yhteyden: kokeile toista verkkoa tai puhelimen jakamaa yhteyttä.'); }
  OP.toast('Vastustajaan ei saatu yhteyttä, etsitään uutta…'); hostRoom(true);
}
/* host: the paired player is in the room. Show the nickname the server gave, leave the queue, start the ready check. */
function pubArrived() {
  PUB.tries = 0;
  const fix = n => { if (n && NET.opp) { NET.opp.name = cleanName(n); app.refresh(); } };
  if (PUB.nick) { fix(PUB.nick); pubStop(); }
  else if (PUB.on) frCall('duel_queue_ping', { wide_: PUB.wide }).then(r => { if (r && r.role === 'host') fix(r.nick); }).catch(() => {}).finally(pubStop);
  pubReadyBegin(); app.refresh();
}
/* ready check (2026-12-15): both players press Valmis, the host starts the match when both are. After PUB_READY_MS the
   player who pressed goes back to the queue and the one who did not gets a "not ready" screen; the opponent leaving
   during the check counts the same. Peer-to-peer messages only ({t:'ready'}), no server change. */
const PUB_READY_MS = 20000;
const pubReadyPhase = () => PUB.game && !!NET.rdy && !ui.og;
const pubMeReady = () => !!NET.rdy && NET.rdy[NET.role === 'host' ? 0 : 1];
const pubReadyLeft = () => Math.max(0, Math.ceil((NET.rdyEnd - Date.now()) / 1000));
function pubReadyBegin() {
  NET.rdy = [false, false]; NET.rdyEnd = Date.now() + PUB_READY_MS;
  const tick = () => { if (!pubReadyPhase()) return; if (Date.now() >= NET.rdyEnd) return pubReadyEnd();
    const el = document.getElementById('rdy-t'); if (el) el.textContent = pubReadyLeft(); netLater(tick, 500); };
  netLater(tick, 500);
}
function pubReady() {
  if (!pubReadyPhase() || pubMeReady()) return;
  NET.rdy[NET.role === 'host' ? 0 : 1] = true; netSend({ t: 'ready' }); pubReadyCheck();
}
function pubReadyCheck() { if (NET.role === 'host' && NET.rdy[0] && NET.rdy[1]) hostStart(); else app.refresh(); }
function pubReadyEnd() {
  if (pubMeReady()) { OP.toast('Vastustaja ei ollut valmis, etsitään uutta…'); return hostRoom(true); }
  netReset(); NET.status = 'error'; NET.error = 'Et painanut Valmis ajoissa, joten ottelu peruttiin.'; app.refresh();
}
window.addEventListener('pagehide', () => { if (PUB.on && frOk()) frCall('duel_queue_leave', {}, { keepalive: true }).catch(() => {}); });
/* ---------- another player's profile ---------- */
function frProfileLoad(n) {
  const k = frKey(n), p = FR.prof[k];
  if (p && (p.busy || Date.now() - p.at < 30000)) return;
  FR.prof[k] = Object.assign(p || {}, { busy: true, at: Date.now() });
  frCall('public_profile', { nick: n }).then(d => { FR.prof[k] = { data: d || null, at: Date.now() }; })
    .catch(e => { FR.prof[k] = { data: undefined, err: e.status === 404 ? 'Profiilit eivät ole vielä käytössä.' : 'Profiilia ei saatu ladattua.', at: Date.now() - 25000 }; })
    .finally(() => { if (app.view === 'user') app.refresh(); });
}
function userPage() {
  const n = String(app.p.n || ''), k = frKey(n), P = FR.prof[k];
  if (!store.account) return `<section class="card"><p>Profiilit näkyvät vain kirjautuneille.</p></section>`;
  if (ACC() && frKey(ACC().nickname) === k) { setTimeout(() => app.go('profile', {}, { replace: true }), 0); return ''; }
  const back = `<a href="#" class="back" data-go="back">${ic('arrowLeft', 16)}Takaisin</a>`;
  if (!P || (P.busy && !P.data)) { frProfileLoad(n); return `${back}<section class="card up-load"><span class="spinner"></span> Ladataan profiilia…</section>`; }
  if (!P.data) return `${back}<section class="card"><h1>${P.err ? 'Profiili ei auennut' : 'Profiilia ei löytynyt'}</h1><p class="muted">${esc(P.err || 'Pelaaja on voinut vaihtaa nimimerkkiään.')}</p></section>`;
  frProfileLoad(n); /* refresh in the background when stale */
  const d = P.data, c = frCos(d), ban = c && d.cos && okId(d.cos.banner, 'banner') && OP.item(d.cos.banner), L = OP.levelInfo(d.xp || 0), st = OP.streakTier(d.streak || 0);
  const sc = OP.school(d.school), rel = d.rel, nn = esc(d.nickname);
  const relBtns = rel === 'friend' ? `<span class="pill ok">${ic('check', 13)} Kaverisi</span>${d.online ? `<button class="btn primary" data-act="frDuel" data-n="${nn}">${ic('sword', 16)}Haasta kaksintaisteluun</button>` : ''}<button class="btn ghost" data-act="frRemoveAsk" data-n="${nn}">${ui.frRemoveArm === k ? 'Vahvista: poista kavereista' : 'Poista kavereista'}</button>`
    : rel === 'incoming' ? `<button class="btn primary" data-act="frAccept" data-n="${nn}">${ic('check', 16)}Hyväksy kaveripyyntö</button><button class="btn ghost" data-act="frDecline" data-n="${nn}">Hylkää</button>`
    : rel === 'outgoing' ? `<span class="pill">Kaveripyyntö lähetetty</span><button class="btn ghost" data-act="frRemove" data-n="${nn}">Peru pyyntö</button>`
    : `<button class="btn primary" data-act="frAddNick" data-n="${nn}" ${FR.busy ? 'disabled' : ''}>${ic('plus', 16)}Lisää kaveriksi</button>`;
  const achs = OP.ACH.filter(a => (d.ach || []).includes(a.id));
  const joined = d.joined ? new Date(d.joined + '-15T12:00').toLocaleDateString('fi-FI', { month: 'long', year: 'numeric' }) : '';
  const mastery = d.mastery ? OP.subjects.filter(x => d.mastery[x.id] > 0).sort((a, b) => d.mastery[b.id] - d.mastery[a.id]) : null;
  return `${back}
  <section class="pcard up-card">
    <div class="pc-banner ${ban && ban.anim ? 'anim' : ''} ${ban && ban.ratio ? 'art' : ''}" style="${ban ? `background:${ban.bg}${ban.ratio ? `;aspect-ratio:${ban.ratio}` : ''}${ban.bsz ? `;--bsz:${ban.bsz}` : ''}` : ''}"></div>
    <div class="pc-body"><span class="fr-av up-av">${avatarRaw(c, 96)}${d.online ? '<i class="fr-dot lg" aria-hidden="true"></i>' : ''}</span>
      <div class="pc-id"><h1 class="pc-name">${nameFx(d.nickname, c.effect)}${staffChip(d.admin)}</h1>${titleChip(c.title, 'lg')}
        <p class="muted sm pc-school">${sc ? `${ic('home', 14)}${esc(sc.name)}` : ''}${joined ? `${sc ? ' · ' : ''}Eduviassa ${esc(joined)} alkaen` : ''}</p>
        <span class="pc-tags">${lvChip(L.level)}${rel === 'friend' ? (d.online ? '<span class="pill ok up-on">Paikalla nyt</span>' : d.today ? '<span class="pill">Paikalla tänään</span>' : '') : ''}</span></div>
      <div class="pc-streak" style="--tc:${st.color}"><span class="pc-fire">🔥</span><b>${d.streak || 0}</b><span>päivän putki</span></div></div>
    <div class="up-rel">${relBtns}<button class="btn ghost up-report" data-act="urOpen" data-n="${nn}" data-ctx="profiili" title="Ilmoita pelaajasta ylläpidolle">${ic('flag', 15)}Ilmoita</button></div></section>
  <div class="stats">
    <div><span class="muted sm">Tehtäviä</span><b>${fmt(d.tasks_all || 0)}</b></div><div><span class="muted sm">Visoja</span><b>${fmt(d.quizzes || 0)}</b></div>
    <div><span class="muted sm">Pisteet</span><b>${fmt(d.score_all || 0)}</b></div>
    ${d.full && d.tasks_all ? `<div><span class="muted sm">Tarkkuus</span><b>${OP.pct(d.correct || 0, d.tasks_all)} %</b></div>` : `<div><span class="muted sm">Kavereita</span><b>${fmt(d.friends || 0)}</b></div>`}
  </div>
  <div class="grid-2">
    <section class="card"><h2>Aineiden hallinta</h2>${mastery ? (mastery.length ? `<div class="mastery">${mastery.map(x => `<div class="m-row">${code(x)}<span class="grow">${esc(x.short)}</span>${bar(d.mastery[x.id])}<b>${d.mastery[x.id]} %</b></div>`).join('')}</div>` : '<p class="muted sm">Ei vielä tehtyjä aineita.</p>')
      : `<p class="muted sm">${ic('lock', 14)} Aineiden hallinta ja tarkkuus näkyvät vain kavereille.</p>`}</section>
    <section class="card"><h2>Saavutukset <span class="muted sm">${achs.length}/${OP.ACH.length}</span></h2>${achs.length ? `<div class="ach-grid">${achs.map(a => `<div class="badge got" title="${esc(a.desc)}"><span class="b-ic">${ic('award', 22)}</span><b>${esc(a.name)}</b><span class="muted xs">${esc(a.desc)}</span></div>`).join('')}</div>` : '<p class="muted sm">Ei vielä saavutuksia.</p>'}
      ${d.titles ? `<p class="muted sm">Viikkohaastetitteleitä: <b>${fmt(d.titles)}</b></p>` : ''}</section>
  </div>`;
}
/* 2026-12-14: the friends panel shrinks back into its button before it is removed (.fr-panel.out, a/style.css;
   with reduced motion a short fade, as the profile menu) */
const frShut = then => { const p = document.querySelector('.fr-panel'); if (!p) return then(); p.classList.add('out'); setTimeout(then, OP.reducedMotion() ? 120 : 150); };
const frActions = {
  frToggle() { if (FR.open) return frShut(() => { FR.open = false; FR.err = null; app.refresh(); }); FR.open = true; FR.err = null; frLoad(); app.refresh(); if (FR.open) setTimeout(() => { const i = document.getElementById('fr-q'); if (i && matchMedia('(pointer: fine)').matches) i.focus(); }, 30); },
  frClose() { frShut(() => { FR.open = false; app.refresh(); const b = document.querySelector('.fr-fab'); if (b) b.focus(); }); },
  frTab(d) { FR.tab = d.k; app.refresh(); },
  frAdd() { const i = document.getElementById('fr-q'), n = (i ? i.value : FR.q).trim(); if (n.length < 3) { OP.toast('Kirjoita kaverin nimimerkki', 'bad'); return; }
    frDo('friend_request', { nick: n }, r => r.status === 'friend' ? `${ic('check', 16)} ${esc(n)} on nyt kaverisi` : `${ic('users', 16)} Kaveripyyntö lähetetty: ${esc(n)}`).then(() => { if (!FR.err) { FR.q = ''; FR.tab = 'friends'; app.refresh(); } }); },
  frAddNick(d) { frDo('friend_request', { nick: d.n }, r => r.status === 'friend' ? `${ic('check', 16)} ${esc(d.n)} on nyt kaverisi` : `${ic('users', 16)} Kaveripyyntö lähetetty`); },
  frAccept(d) { frDo('friend_respond', { nick: d.n, accept: true }, () => `${ic('check', 16)} ${esc(d.n)} on nyt kaverisi`); },
  frDecline(d) { frDo('friend_respond', { nick: d.n, accept: false }); },
  frRemove(d) { frDo('friend_remove', { nick: d.n }); },
  frRemoveAsk(d) { const k = frKey(d.n); if (ui.frRemoveArm !== k) { ui.frRemoveArm = k; app.refresh(); return; } ui.frRemoveArm = null; frDo('friend_remove', { nick: d.n }, () => 'Poistettu kavereista'); },
  frVis(d, el) { const on = !!el.checked; FR.ping.show_online = on; app.refresh(); frCall('set_show_online', { on_: on }).then(() => OP.toast(on ? 'Kaverisi näkevät, kun olet paikalla' : 'Kaverisi eivät enää näe, milloin olet paikalla', 'good')).catch(() => OP.toast('Asetusta ei saatu tallennettua', 'bad')); },
  openUser(d) { FR.open = false; ui.frRemoveArm = null; app.go('user', { n: d.n }); },
  /* challenge: pick the topic on the duel page, then Luo huone sends the invite */
  frDuel(d) { FR.open = false; FR.inviteTo = d.n; ui.localOpen = false; app.go('duel'); },
  frInviteClear() { FR.inviteTo = null; app.refresh(); },
  async frJoin(d) { const i = (FR.ping.invites || []).find(x => x.nickname === d.n); if (i) FR.seenInv[i.nickname + i.code] = 1; FR.open = false;
    try { const r = await frCall('duel_invite_answer', { nick: d.n, ok: true });
      FR.ping.invites = (FR.ping.invites || []).filter(x => x.nickname !== d.n);
      if (r && r.code) { ui.joinCode = r.code; PUB.game = false; joinRoom(r.code); } else { OP.toast(esc((r && r.error) || 'Haaste ehti vanhentua.'), 'bad'); app.refresh(); } }
    catch (e) { OP.toast('Yhteys palvelimeen ei onnistunut.', 'bad'); } },
  frDismiss(d) { (FR.ping.invites || []).filter(x => x.nickname === d.n).forEach(i => { FR.seenInv[i.nickname + i.code] = 1; });
    FR.ping.invites = (FR.ping.invites || []).filter(x => x.nickname !== d.n); app.refresh(); frCall('duel_invite_answer', { nick: d.n, ok: false }).catch(() => {}); }
};

function netSend(msg) { try { if (NET.conn && NET.conn.open) NET.conn.send(msg); } catch (e) { /* ignore */ } }
function netReset() {
  NET.rdy = null; /* first: closing the connection below calls onOppLeft, which must not see a ready check */
  if (PUB.on) pubStop();
  frCancelInvite();
  netClearTimers(); stopDuelTimer(); clearInterval(NET.ping); NET.ping = null; NET.rtts = [];
  netSend({ t: 'bye' }); /* tell the other player right away; a dropped connection can take seconds to notice */
  try { if (NET.conn) NET.conn.close(); } catch (e) {} try { if (NET.peer) NET.peer.destroy(); } catch (e) {}
  Object.assign(NET, { peer: null, conn: null, role: null, code: null, status: 'idle', error: null, opp: null, rdy: null }); ui.og = null;
}
function netFail(msg) { NET.status = 'error'; NET.error = msg; app.refresh(); }
function wireConn(conn) {
  NET.conn = conn;
  /* host: measure the round trip every 2 s (the guest echoes 'ping'), used to check the guest's answer times */
  if (NET.role === 'host') { clearInterval(NET.ping); NET.rtts = []; NET.ping = setInterval(() => { if (NET.conn === conn && conn.open) netSend({ t: 'ping', k: performance.now() }); }, 2000); }
  conn.on('data', m => { if (NET.conn === conn) onNetData(m); });
  conn.on('close', () => { if (NET.conn === conn) onOppLeft(); });
  conn.on('error', () => netFail('Yhteys katkesi.'));
}
async function hostRoom(pub) {
  netReset(); NET.role = 'host'; NET.code = newCode(); NET.status = 'connecting';
  PUB.game = !!pub; if (pub) Object.assign(PUB, { on: true, t0: Date.now(), wide: false, n: null, nick: null });
  app.go('duelroom');
  try { await loadPeerJs(); } catch (e) { return netFail('Yhteyspalvelua ei voitu ladata. Tarkista verkkoyhteys.'); }
  const peer = new window.Peer(roomPeerId(NET.code)); NET.peer = peer;
  peer.on('open', () => { NET.status = 'waiting'; app.refresh(); if (PUB.on) pubJoin(); else frSendInvite(); });
  peer.on('connection', conn => {
    if (NET.conn && NET.conn.open) { conn.on('open', () => { conn.send({ t: 'full' }); setTimeout(() => conn.close(), 300); }); return; }
    wireConn(conn);
  });
  peer.on('error', err => netFail(err && err.type === 'unavailable-id' ? 'Huonekoodi oli varattu. Luo uusi huone.' : 'Yhteyspalveluun ei saatu yhteyttä. Koulun verkko voi estää yhteyden: kokeile toista verkkoa tai puhelimen jakamaa yhteyttä.'));
}
async function joinRoom(code) {
  code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
  if (code.length !== 5) { OP.toast('Huonekoodissa on 5 merkkiä', 'bad'); return; }
  netReset(); NET.role = 'guest'; NET.code = code; NET.status = 'connecting'; app.go('duelroom');
  /* a public match that does not connect goes back to the queue */
  const jfail = msg => { if (NET.role !== 'guest' || NET.code !== code) return; if (PUB.game && NET.status === 'connecting') pubRetry(); else netFail(msg); };
  try { await loadPeerJs(); } catch (e) { return netFail('Yhteyspalvelua ei voitu ladata. Tarkista verkkoyhteys.'); }
  const peer = new window.Peer(); NET.peer = peer;
  peer.on('open', () => {
    const conn = peer.connect(roomPeerId(code), { reliable: true }); wireConn(conn);
    conn.on('open', () => { netSend({ t: 'join', name: myOnlineName(), cos: myCosIds() }); NET.status = 'joined'; PUB.tries = 0; app.refresh(); });
    netLater(() => { if (NET.status === 'connecting') jfail('Huonetta ei löytynyt. Tarkista koodi ja että kaverisi huone on auki.'); }, 9000);
  });
  peer.on('error', err => jfail(err && err.type === 'peer-unavailable' ? 'Huonetta ei löytynyt. Tarkista koodi ja että kaverisi huone on auki.' : 'Yhteyspalveluun ei saatu yhteyttä. Koulun verkko voi estää yhteyden: kokeile toista verkkoa tai puhelimen jakamaa yhteyttä.'));
}

/* ---- host: game state ---- */
function hostStart() {
  if (NET.role !== 'host' || !NET.opp) return;
  const cfg = duelCfg(), c = OP.course(cfg.courseId);
  if (!OP.questionsReady(c.subject.id)) return withQuestions(c.subject.id, hostStart, () => { if (PUB.game) actions.leaveRoom(); else app.refresh(); }); /* a public opponent is not left waiting */
  const z = OP.createQuiz({ subjectId: c.subject.id, courseId: c.id, chapterId: cfg.chapterId || undefined, length: cfg.length });
  const qs = z.questions.map(q => ({ q: q.q, answers: q.answers, correct: q.correct, e: q.e, d: q.d }));
  /* the guest gets the questions without the correct answer and explanation: those come with each round's result */
  const qsOut = qs.map(q => ({ q: q.q, answers: q.answers, d: q.d }));
  const meta = { mode: cfg.mode, label: cfg.chapterId ? OP.chapter(cfg.chapterId).name : `${c.code} ${c.name}`, sid: c.subject.id, n: qs.length };
  const names = [myOnlineName(), NET.opp.name], cos = [myCosIds(), NET.opp.cos];
  ui.og = { meta, qs, names, cos, me: 0, i: -1, log: [], players: names.map(() => ({ score: 0, hits: 0, timeSum: 0 })) };
  netSend({ t: 'start', meta, qs: qsOut, names, cos });
  hostRound(0);
}
function hostRound(i) {
  const G = ui.og; netClearTimers(); G.i = i;
  G.round = { over: false, winner: null, cands: [], ans: [null, null], nextAt: 0 };
  netSend({ t: 'round', i });
  onlineBeginLocal();
  netLater(() => hostEndRound(), DUEL_MODES[G.meta.mode].limit * 1000 + 300);
  hostPush();
}
function hostAnswer(pi, choice, time) {
  const G = ui.og, R = G && G.round; if (!R || R.over || R.ans[pi]) return;
  const q = G.qs[G.i]; choice = Number(choice) | 0; time = Math.max(0, Math.min(60000, Number(time) || 0));
  if (choice < 0 || choice >= q.answers.length) return;
  R.ans[pi] = { choice, time, ok: choice === q.correct };
  if (G.meta.mode === 'speed') {
    if (R.ans[pi].ok) { R.cands.push(pi); if (R.cands.length === 1) netLater(() => hostEndRound(), ONLINE_GRACE); }
    else if (R.ans.every(a => a && !a.ok)) return hostEndRound();
  } else if (R.ans.every(Boolean)) return hostEndRound();
  hostPush();
}
/* the guest's answer time as the host can verify it: the guest started the round about one trip after the host
   and its answer took about one trip back, so the true time is at least (arrival - slowest measured round trip).
   An honest guest's own measurement is used when it is within that window. */
function guestTime(reported) {
  const G = ui.og, seen = performance.now() - G.t0;
  const rtt = NET.rtts.length ? Math.min(2000, Math.max(...NET.rtts)) : 1000;
  const r = Number(reported);
  return Math.max(0, Math.min(seen, Math.max(Number.isFinite(r) ? r : seen, seen - rtt - 100)));
}
function hostEndRound() {
  const G = ui.og, R = G && G.round; if (!R || R.over) return;
  R.over = true; netClearTimers();
  const q = G.qs[G.i];
  if (G.meta.mode === 'speed') {
    const c = R.cands.filter(pi => R.ans[pi] && R.ans[pi].ok).sort((a, b) => R.ans[a].time - R.ans[b].time);
    R.winner = c.length ? c[0] : null;
    if (R.winner != null) { const P = G.players[R.winner]; P.score++; P.hits++; P.timeSum += R.ans[R.winner].time; }
  } else R.ans.forEach((a, pi) => { if (a && a.ok) { const P = G.players[pi]; P.score++; P.hits++; P.timeSum += a.time; } });
  G.log.push({ q, res: R.ans.map(a => ({ choice: a ? a.choice : null, ok: !!(a && a.ok), time: a ? a.time : null })), winner: R.winner });
  const last = G.i + 1 >= G.qs.length;
  R.nextAt = Date.now() + 5000;
  hostPush();
  netLater(() => last ? hostFinish() : hostRound(G.i + 1), 5000);
}
function hostFinish() {
  const G = ui.og, [a, b] = G.players;
  G.winner = a.score !== b.score ? (a.score > b.score ? 0 : 1) : a.timeSum !== b.timeSum ? (a.timeSum < b.timeSum ? 0 : 1) : null; /* tie-break as in finishDuel */
  netSend({ t: 'end', winner: G.winner, players: G.players, log: G.log.map(l => ({ res: l.res, winner: l.winner })), keys: G.qs.map(q => ({ correct: q.correct, e: q.e })) });
  onlineFinishLocal();
}
function hostPush() {
  const G = ui.og, R = G.round;
  const snap = { i: G.i, over: R.over, winner: R.winner, nextIn: R.over ? Math.max(0, R.nextAt - Date.now()) : 0,
    players: G.players.map((p, pi) => ({ score: p.score, answered: !!R.ans[pi], locked: !!(R.ans[pi] && !R.ans[pi].ok && G.meta.mode === 'speed'),
      choice: R.over && R.ans[pi] ? R.ans[pi].choice : null, time: R.over && R.ans[pi] ? R.ans[pi].time : null })) };
  if (snap.over && !(G.view && G.view.over)) G.overAt = performance.now();
  G.view = snap;
  netSend({ t: 'state', s: R.over ? Object.assign({ key: { correct: G.qs[G.i].correct, e: G.qs[G.i].e } }, snap) : snap });
  if (app.view === 'duelonline') app.refresh();
}

/* ---- both sides ---- */
function onlineBeginLocal() {
  const G = ui.og; G.t0 = performance.now(); G.myChoice = null;
  stopDuelTimer();
  const limit = DUEL_MODES[G.meta.mode].limit * 1000;
  duelTimer = setInterval(() => {
    const left = Math.max(0, limit - (performance.now() - G.t0)), el = document.getElementById('dtb'), n = document.getElementById('dtn');
    if (el) { el.style.width = (left / limit) * 100 + '%'; el.classList.toggle('low', left < limit * 0.3); }
    if (n) n.textContent = G.view && G.view.over ? '' : Math.ceil(left / 1000);
    const nx = document.getElementById('dnext'); if (nx && G.view && G.view.over) nx.textContent = Math.max(0, Math.ceil(((G.overAt || 0) + (G.view.nextIn || 0) - performance.now()) / 1000));
    if (left <= 0 && !(G.view && G.view.over)) stopDuelTimer();
  }, 100);
  if (app.view !== 'duelonline') app.go('duelonline'); else app.render();
}
function onlineAnswer(i) {
  const G = ui.og; if (!G || !G.view || G.view.over || G.myChoice != null) return;
  const q = G.qs[G.i]; if (i < 0 || i >= q.answers.length) return;
  const mine = G.view.players[G.me]; if (mine.answered) return;
  G.myChoice = i; const time = performance.now() - G.t0;
  if (NET.role === 'host') hostAnswer(0, i, time); else { netSend({ t: 'ans', i: G.i, choice: i, time }); app.refresh(); }
}
function onlineFinishLocal() {
  const G = ui.og; netClearTimers(); stopDuelTimer();
  const me = G.players[G.me], s = S(), reward = duelReward(me.hits, G.winner === G.me);
  reward.season = G.winner === G.me ? duelSeasonWin() : null;
  const oppI = 1 - G.me;
  s.ext.duels = [{ mode: G.meta.mode, label: G.meta.label, sid: G.meta.sid, online: true, names: [G.names[G.me], G.names[oppI]], scores: [me.score, G.players[oppI].score], winner: G.winner == null ? null : G.winner === G.me ? 0 : 1, ts: Date.now() }].concat(s.ext.duels || []).slice(0, 20);
  store.save();
  /* hand over to the shared result screen, re-ordered so "me" is player 1 */
  const order = G.me === 0 ? [0, 1] : [1, 0];
  ui.duelGame = { online: true, cfg: { mode: G.meta.mode }, label: G.meta.label, subject: OP.subject(G.meta.sid), qs: G.qs,
    players: order.map(k => ({ name: G.names[k], score: G.players[k].score, hits: G.players[k].hits, timeSum: G.players[k].timeSum })),
    log: G.log.map(l => ({ q: l.q, res: order.map(k => l.res[k]), winner: l.winner == null ? null : order.indexOf(l.winner) })),
    winner: G.winner == null ? null : order.indexOf(G.winner), reward, cos: order.map(k => G.cos[k]) };
  app.go('duelresult', {}, { replace: true });
}
function onOppLeft() {
  if (NET.status === 'idle' || NET.status === 'left') return;
  if (pubReadyPhase() && pubMeReady()) return pubReadyEnd(); /* I was ready: back to the queue */
  const name = NET.opp ? NET.opp.name : 'Vastustaja';
  /* host, no match in progress: keep the room open for the next player */
  if (NET.role === 'host' && !PUB.game && (!ui.og || app.view === 'duelroom')) { NET.opp = null; NET.conn = null; NET.status = 'waiting'; ui.og = null; OP.toast(`${esc(name)} poistui, huone odottaa uutta pelaajaa`); return app.refresh(); }
  netClearTimers(); stopDuelTimer(); NET.status = 'left'; OP.toast(`${esc(name)} poistui huoneesta`); app.refresh();
}
/* guest: a round's correct answer and explanation, sent by the host when the round is over */
function learnKey(G, i, k) {
  const q = G.qs[i]; if (!q || !k) return;
  const c = Number(k.correct); if (Number.isInteger(c) && c >= 0 && c < q.answers.length) q.correct = c;
  if (typeof k.e === 'string') q.e = k.e.slice(0, 2000);
}
function onNetData(m) {
  if (!m || typeof m !== 'object') return;
  if (m.t === 'bye') return onOppLeft();
  if (NET.role === 'host') {
    if (m.t === 'join' && !NET.opp) { NET.opp = { name: cleanName(m.name), cos: m.cos && typeof m.cos === 'object' ? m.cos : {} }; NET.status = 'ready';
      netSend({ t: 'lobby', host: myOnlineName(), cos: myCosIds(), mode: duelCfg().mode, label: (() => { const c = OP.course(duelCfg().courseId); return `${c.code} ${c.name}`; })() });
      OP.toast(`${esc(NET.opp.name)} liittyi huoneeseen`, 'good'); app.refresh(); if (PUB.game) pubArrived(); }
    else if (m.t === 'ready' && pubReadyPhase()) { NET.rdy[1] = true; pubReadyCheck(); }
    else if (m.t === 'ans' && ui.og && Number(m.i) === ui.og.i) hostAnswer(1, m.choice, guestTime(m.time));
    else if (m.t === 'pong') { const rtt = performance.now() - Number(m.k); if (rtt > 0 && rtt < 5000) NET.rtts = NET.rtts.concat(rtt).slice(-8); }
    return;
  }
  /* guest */
  if (m.t === 'ping') return netSend({ t: 'pong', k: m.k });
  if (m.t === 'full') return netFail('Huone on jo täynnä.');
  if (m.t === 'lobby') { NET.opp = { name: cleanName(m.host), cos: m.cos && typeof m.cos === 'object' ? m.cos : {} }; NET.status = 'ready'; NET.lobby = { mode: DUEL_MODES[m.mode] ? m.mode : 'speed', label: String(m.label || '').slice(0, 80) }; if (PUB.game && PUB.nick) NET.opp.name = cleanName(PUB.nick); if (PUB.game && !NET.rdy) pubReadyBegin(); app.refresh(); }
  else if (m.t === 'ready' && pubReadyPhase()) { NET.rdy[0] = true; app.refresh(); }
  else if (m.t === 'start' && Array.isArray(m.qs)) {
    const qs = m.qs.slice(0, 20).map(q => ({ q: String(q.q || ''), answers: (Array.isArray(q.answers) ? q.answers : []).slice(0, 5).map(String), correct: -1, e: '', d: Number(q.d) || 1 }));
    const meta = { mode: DUEL_MODES[m.meta && m.meta.mode] ? m.meta.mode : 'speed', label: String((m.meta && m.meta.label) || '').slice(0, 80), sid: OP.subject(m.meta && m.meta.sid) ? m.meta.sid : 'maa', n: qs.length };
    ui.og = { meta, qs, names: [cleanName(m.names && m.names[0]), cleanName(m.names && m.names[1])], cos: [m.cos && m.cos[0] || {}, m.cos && m.cos[1] || {}], me: 1, i: -1, log: [], players: [{ score: 0, hits: 0, timeSum: 0 }, { score: 0, hits: 0, timeSum: 0 }] };
  }
  else if (m.t === 'round' && ui.og) { ui.og.i = Math.max(0, Math.min(ui.og.qs.length - 1, Number(m.i) | 0)); ui.og.view = null; onlineBeginLocal(); }
  else if (m.t === 'state' && ui.og && m.s) {
    const G = ui.og, sv = m.s; if (!G.view || !G.view.over) { if (sv.over) G.overAt = performance.now(); }
    if (sv.over && sv.key) learnKey(G, Number(sv.i) | 0, sv.key);
    G.view = { i: Number(sv.i) | 0, over: !!sv.over, winner: sv.winner === 0 || sv.winner === 1 ? sv.winner : null, nextIn: Number(sv.nextIn) || 0,
      players: (sv.players || []).slice(0, 2).map(p => ({ score: Number(p.score) | 0, answered: !!p.answered, locked: !!p.locked, choice: p.choice == null ? null : Number(p.choice) | 0, time: p.time == null ? null : Number(p.time) })) };
    G.players.forEach((p, k) => { p.score = G.view.players[k] ? G.view.players[k].score : p.score; });
    if (app.view === 'duelonline') app.refresh();
  }
  else if (m.t === 'end' && ui.og) {
    const G = ui.og; G.winner = m.winner === 0 || m.winner === 1 ? m.winner : null;
    (Array.isArray(m.keys) ? m.keys : []).slice(0, G.qs.length).forEach((k, i) => learnKey(G, i, k));
    G.players = (m.players || []).slice(0, 2).map(p => ({ score: Number(p.score) | 0, hits: Number(p.hits) | 0, timeSum: Number(p.timeSum) || 0 }));
    G.log = (m.log || []).slice(0, 20).map((l, k) => ({ q: G.qs[k] || G.qs[0], res: (l.res || []).slice(0, 2).map(r => ({ choice: r.choice == null ? null : Number(r.choice) | 0, ok: !!r.ok, time: r.time == null ? null : Number(r.time) })), winner: l.winner === 0 || l.winner === 1 ? l.winner : null }));
    onlineFinishLocal();
  }
}


/* ---------- one-time school selection (cannot be changed afterwards) ---------- */
const mySchool = () => OP.school(S().ext.school);
function schoolGate() {
  if (!ui.schoolGate) return '';
  const pick = ui.schoolPick && OP.school(ui.schoolPick);
  if (pick) return `<div class="scrim lock"></div><div class="sheet school-sheet" role="dialog" aria-modal="true" aria-labelledby="sg-t">
    <h2 id="sg-t">Vahvista lukiosi</h2>
    <div class="sg-chosen">${ic('home', 22)}<span><b>${esc(pick.name)}</b><span class="muted sm">${esc(pick.city)} · ${esc(pick.area || OP.REGION_NAME[pick.region])}</span></span></div>
    <p class="sg-warn">${ic('lock', 16)}<span><b>Lukiota ei voi vaihtaa jälkeenpäin.</b> Pisteesi ja sijoituksesi lasketaan tämän lukion tulostauluun. Jos vaihdat koulua, ota yhteyttä tukeen.</span></p>
    <div class="row wrap"><button class="btn ghost lg" data-act="schoolBack">Takaisin</button><button class="btn primary lg" data-act="schoolConfirm">${ic('check', 16)}Vahvista lukio</button></div></div>`;
  return `<div class="scrim lock"></div><div class="sheet school-sheet" role="dialog" aria-modal="true" aria-labelledby="sg-t">
    <p class="eyebrow">Tervetuloa Eduviaan</p><h2 id="sg-t">Missä lukiossa opiskelet?</h2>
    <p class="muted sm">Näet oman lukiosi tulostaulun ja kilpailet koulukavereitasi ja koko Suomea vastaan. Lukio myös määrää, milloin talvilomasi on, jotta putkesi ei katkea lomalla.</p>
    <label class="search sg-search">${ic('search', 18)}<input id="sch-q" type="search" placeholder="Hae nimellä, kunnalla tai maakunnalla" autocomplete="off" value="${esc(ui.schoolQ || '')}"></label>
    <div class="sg-list" id="sch-list">${schoolList(ui.schoolQ || '')}</div>
    <p class="muted xs">Mukana kaikki Suomen ${OP.SCHOOLS.length} lukiota (lähde: Wikipedian lukioluettelo). Etkö löydä omaasi? Kokeile kunnan nimeä.</p></div>`;
}
/* highlight the searched words in a school name */
const markHit = (text, q) => { const words = OP.foldText(q).split(/\s+/).filter(Boolean); if (!words.length) return esc(text);
  const f = OP.foldText(text); let marks = new Array(text.length).fill(false);
  words.forEach(w => { let i = f.indexOf(w); while (i >= 0) { for (let k = i; k < i + w.length; k++) marks[k] = true; i = f.indexOf(w, i + 1); } });
  let out = '', open = false; [...text].forEach((ch, i) => { if (marks[i] && !open) { out += '<mark>'; open = true; } if (!marks[i] && open) { out += '</mark>'; open = false; } out += esc(ch); });
  return out + (open ? '</mark>' : ''); };
function schoolList(q) {
  const all = OP.searchSchools(q || '', S().city), list = all.slice(0, 40);
  if (!all.length) return `<p class="muted sm sg-empty">Ei osumia haulle "${esc(q)}". Kokeile kunnan nimeä tai lyhyempää hakusanaa.</p>`;
  return `<p class="muted xs sg-count">${q.trim() ? `${all.length} ${all.length === 1 ? "osuma" : "osumaa"}` : `${all.length} lukiota`}${all.length > list.length ? ` · näytetään ${list.length}, tarkenna hakua` : ''}</p>`
    + list.map(sc => `<button class="sg-item" data-act="schoolPick" data-id="${sc.id}">${ic('home', 18)}<span class="grow"><b>${markHit(sc.name, q)}</b><span class="muted xs">${markHit(sc.city, q)} · ${esc(sc.area)}</span></span>${ic('right', 16)}</button>`).join('');
}
function srHits(schools, sc) {
  const q = (ui.srQ || '').trim(); if (!q) return '';
  const ids = new Set(OP.searchSchools(q).slice(0, 8).map(s => s.id)), hits = schools.filter(r => ids.has(r.school.id));
  return hits.length ? hits.map(r => `<li class="pick ${sc && r.school.id === sc.id ? 'me' : ''}"><button type="button" class="sr-pick" data-act="bSchool" data-id="${r.school.id}"><span class="rk">${r.rank}</span><span class="grow"><b>${markHit(r.school.name, q)}</b><span class="muted xs">${esc(r.school.city)} · ${r.students} ${r.students === 1 ? 'opiskelija' : 'opiskelijaa'}</span></span><b>${r.avg}</b></button></li>`).join('')
    : `<li class="muted sm">Ei osumia</li>`;
}
/* curriculum panel for complete courses (shared/course-*.js): goals, progress per goal, course exam */
function opsPanel(c) {
  const O = c.ops, done = chDone, total = c.chapters.length, n = c.chapters.filter(done).length, best = (S().ext.examBest || {})[c.id];
  const open = ui.opsOpen === c.id;
  return `<div class="ops ${open ? 'open' : ''}">
    <button class="ops-head" data-act="opsToggle" data-c="${c.id}" aria-expanded="${open}">
      <span class="ops-badge">${ic('check', 14)} Valmis kurssi</span>
      <span class="grow"><b>Opetussuunnitelma: ${esc(O.plan)} · ${O.credits} op</b><span class="muted xs">${total} lukua · ${c.qCount} kysymystä · ${n}/${total} lukua tehty${best != null ? ` · kurssikoe paras ${best} %` : ''}</span></span>
      ${bar(Math.round(n / total * 100), 'ops-bar')}<span class="lt-arrow">${ic('right', 16)}</span></button>
    ${open ? `<div class="ops-body"><p>${esc(O.intro)}</p>
      <h3 class="ch-sub">Tavoitteet</h3>
      <ol class="ops-goals">${O.goals.map((g, i) => { const chs = c.chapters.filter(ch => [].concat(ch.goal).includes(g.id)), d = chs.filter(done).length;
        return `<li class="${chs.length && d === chs.length ? 'done' : ''}"><span class="goal-tag">T${i + 1}</span><span class="grow">${esc(g.text)}<span class="muted xs">${chs.length ? `${esc(chs.map(ch => ch.name).join(', '))} · ${d}/${chs.length} tehty` : 'Harjoitellaan kaksintaisteluissa ja kirjoitustehtävissä'}</span></span>${chs.length && d === chs.length ? ic('check', 16, 'og-ok') : ''}</li>`; }).join('')}</ol>
      <p class="muted sm">${esc(O.assessment)}</p>
      <div class="row wrap"><button class="btn primary" data-act="courseExam" data-c="${c.id}">${ic('clock', 16)}Kurssikoe: 20 kysymystä koko kurssista</button>${OP.yoTasks(c.subject.id).length ? `<a href="#" class="btn" data-go="yotrain" data-s="${c.subject.id}" data-m="write">${ic('book', 16)}Kirjoitustehtävät</a>` : ''}</div>
      <p class="muted xs">Tavoitteet ovat tiivistelmä opetussuunnitelman moduulin tavoitteista, eivät suora lainaus.</p></div>` : ''}
  </div>`;
}
const restToday = () => OP.restReason(OP.today(), S());

/* ---------------- views ---------------- */
function home() {
  if (HOME_V) return wkHomeNotes() + tasksCard() + homeVariant(HOME_V);
  const s = S(), L = lv(), last = s.history.find(h => OP.chapter(h.key)), lastCh = last && OP.chapter(last.key);
  const recent = [...new Map(s.history.map(h => [h.key, h])).values()].filter(h => OP.chapter(h.key)).slice(0, 3);
  return `${wkHomeNotes()}${tasksCard()}
  <section class="hello ${lastCh ? '' : 'no-resume'}">
    <div class="hi-txt"><p class="eyebrow">${new Date().toLocaleDateString('fi-FI', { weekday: 'long', day: 'numeric', month: 'numeric' })} · ${OP.greeting()}</p>
      <h1>${esc(helloText()[0])}</h1>
      <p class="lead">${esc(helloText()[1])}</p>
      <div class="hi-pills">${helloPills()}</div></div>
    ${todayCard()}
    ${lastCh ? `<div class="resume">
      <div class="resume-meta">${code(lastCh.subject)}<span>${esc(lastCh.course.code)} · ${esc(lastCh.course.name)}</span></div>
      <h3>${esc(lastCh.name)}</h3>
      <p>Viimeksi ${OP.timeAgo(last.ts)} · ${last.correct}/${last.total} oikein</p>
      <div class="row"><button class="btn primary" data-act="setup" data-ch="${lastCh.id}">${ic('play', 16)}Jatka visaa</button><button class="btn" data-act="cards" data-ch="${lastCh.id}">${ic('layers', 16)}Kortit</button></div>
    </div>` : ''}
  </section>
  <div class="grid-2">
    <div class="stack">
      <section><div class="sec-h"><h2>Jatka siitä mihin jäit</h2><a href="#" data-go="subjects" class="link">Kaikki aineet ${ic('right', 16)}</a></div>
        <div class="sets">${recent.map(h => setCard(OP.chapter(h.key))).join('')}</div></section>
      <section><div class="sec-h"><h2>Kurssisi</h2><button class="link link-btn" data-act="openCourses">${ic('settings', 16)}Muokkaa kursseja</button></div>
        ${myCourses().length ? `<div class="course-grid">${myCourses().map(courseCard).join('')}</div>` : `<div class="course-empty card"><b>Et ole vielä valinnut kursseja</b><p class="muted sm">Lisää kurssit, joita käyt tällä jaksolla, niin näet ne tässä ensimmäisinä.</p></div>`}
        <div class="course-actions">
          <button class="course-tile add" data-act="openCourses"><span class="ct-ic">${ic('plus', 22)}</span><span class="ct-txt"><b>Lisää kurssi</b><span class="muted sm">Kurssit tältä jaksolta</span></span></button>
          <a href="#" class="course-tile all" data-go="subjects"><span class="ct-ic">${ic('book', 22)}</span><span class="ct-txt"><b>Kaikki aineet ja kurssit</b><span class="muted sm">${OP.subjects.length} ainetta · ${ALL_COURSES.length} kurssia · ${OP.totalQuestions} kysymystä</span></span>${ic('arrowRight', 20, 'ct-arrow')}</a>
        </div></section>
      <section class="card challenges"><div class="sec-h"><h2>Kaverihaasteet ja kaksintaistelut</h2><a href="#" data-go="duel" class="link">Kaksintaistelu ${ic('right', 16)}</a></div>
        <div class="duel-hero"><div><b>Pelaa vierustoverin kanssa</b><p class="muted sm">Samalla laitteella vastakkain. Valitse kurssi ja pelimuoto, peli alkaa heti.</p></div>
          <div class="duel-modes">${Object.entries(DUEL_MODES).map(([k, m]) => `<button class="dmode" data-act="duelQuick" data-m="${k}"><span class="mode-ic">${ic(m.icon, 20)}</span><span><b>${m.name}</b><span class="muted xs">${k === 'speed' ? 'Kumpi vastaa ensin oikein' : 'Kumpi saa enemmän oikein'}</span></span>${ic('right', 16)}</button>`).join('')}</div></div>
        ${(S().ext.duels || []).length ? `<div class="dh-mini">${ic('sword', 14)}Viimeksi: <b>${esc(S().ext.duels[0].names[0])} ${S().ext.duels[0].scores[0]}–${S().ext.duels[0].scores[1]} ${esc(S().ext.duels[0].names[1])}</b> · ${esc(S().ext.duels[0].label)} · ${OP.timeAgo(S().ext.duels[0].ts)}</div>` : ''}
        ${CHALLENGES.length ? '<h3 class="ch-sub">Haasteet kavereilta</h3>' : ''}
        ${CHALLENGES.map((c, i) => { const ch = OP.chapter(c.key); return `<div class="ch-row">${pAvatar(c.from, 38)}<div class="grow"><b>${esc(OP.firstName(c.from))} haastoi sinut</b><span class="muted sm">${esc(ch.name)} · ${esc(ch.subject.short)} · tavoite ${fmt(c.target)} p</span></div><button class="btn sm" data-act="challenge" data-i="${i}">Ota haaste vastaan</button></div>`; }).join('')}
      </section>
    </div>
    <aside class="stack">
      ${weeklyCard()}
      ${dailyCard()}
      ${(() => { const rows = OP.schoolBoard(store, 'school', 'tasksWeek'), m = rows.find(r => r.me), mini = r => `<li class="${r.me ? 'me' : ''}"><span class="rk">${r.rank}</span>${r.me ? avatar(28) : rowAvatar(r, 28)}<span class="grow">${r.me ? 'Sinä' : store.account ? `<a href="#" class="who-link" data-act="openUser" data-n="${esc(r.name)}" title="Näytä profiili">${rowName(r)}</a>` : rowName(r)}</span><b>${r.value}</b></li>`;
        return `<section class="card"><div class="sec-h"><h2>Lukiosi kärki</h2><a href="#" data-go="board" class="link">Tulostaulu ${ic('right', 16)}</a></div>
        <p class="muted xs">${esc(mySchool() ? mySchool().name : '')} · tehtävät tällä viikolla</p>
        <ol class="mini-board">${rows.slice(0, 4).map(mini).join('')}${m.rank > 4 ? `<li class="gap">…</li>${mini(m)}` : ''}</ol>
        <p class="muted sm">Viikko vaihtuu ${OP.weekDaysLeft()} päivän päästä.</p></section>`; })()}
      ${sponsor()}
    </aside>
  </div>`;
}
/* ---- A3 only: cleaner home screens. Version 3 (Siisti kojelauta) is A3's default since 2026-11-24;
   ?home=0 (the old home), ?home=1 and ?home=2 stay as drafts, and any ?home= shows the draft switcher. ---- */
const HOME_Q = new URLSearchParams(location.search).get('home');
const HOME_V = LUMO ? (['0', '1', '2', '3'].includes(HOME_Q) ? +HOME_Q : 3) : 0;
const HOME_DRAFTS = LUMO && HOME_Q !== null;
const HOME_NAMES = ['Nykyinen', 'Fokus', 'Tänään-lista', 'Siisti kojelauta'];
function homeVariant(v) {
  const s = S(), name = OP.firstName(s.name), last = s.history.find(h => OP.chapter(h.key));
  const cont = (last && OP.chapter(last.key)) || (myCourses()[0] && courseProgress(myCourses()[0]).next);
  const goal = dayGoal(), today = s.activity[OP.today()] || 0, pct = Math.min(100, Math.round(today / goal * 100));
  const dl = OP.dailies(store), W = OP.WEEKLY.current, wr = OP.weeklyBoard(store).find(r => r.me), yo = nextYo();
  const sr = OP.schoolBoard(store, 'school', 'tasksWeek').find(r => r.me);
  const [hTitle, hLead] = helloText();
  const ring = (size = 64) => `<span class="hv-ring ${pct >= 100 ? 'full' : ''}" style="--p:${pct};--rs:${size}px"><b>${today}</b><span>/${goal}</span></span>`;
  const switcher = !HOME_DRAFTS ? '' : `<nav class="hv-switch" aria-label="Kotinäkymän versiot"><span class="muted xs">Kotinäkymän luonnos</span>${HOME_NAMES.map((n, i) => `<a href="?home=${i}" class="${i === v ? 'on' : ''}">${i ? i + ' · ' : ''}${n}</a>`).join('')}</nav>`;
  const contCard = (big) => cont ? `<div class="sec-h hv-cont-h"><h2>Jatka siitä mihin jäit</h2></div><section class="hv-cont ${big ? 'big' : ''}" style="--sc:${cont.subject.color}">
      <div class="hv-cont-meta">${code(cont.subject)}<span>${esc(cont.course.code)} · ${esc(cont.course.name)}</span></div>
      <h2>${esc(cont.name)}</h2>
      <div class="hv-cont-prog">${bar(Math.min(100, Math.round(chOk(cont) / chGoal(cont) * 100)))}<span class="muted sm">${Math.min(chOk(cont), chGoal(cont))}/${chGoal(cont)} eri kysymystä oikein${last ? ` · viimeksi ${OP.timeAgo(last.ts)}` : ''}</span></div>
      <div class="row"><button class="btn primary ${big ? 'lg' : ''}" data-act="setup" data-ch="${cont.id}">${ic('play', 16)}Jatka visaa</button><button class="btn ${big ? 'lg' : ''}" data-act="cards" data-ch="${cont.id}">${ic('layers', 16)}Kortit</button></div></section>` : '';
  const courseRows = () => myCourses().map(c => { const p = courseProgress(c); return `<li style="--sc:${c.subject.color}">${code(c.subject)}<span class="grow"><span><b>${esc(c.code)}</b> ${esc(c.name)}${optTag(c)}</span><span class="muted xs">${p.done}/${p.total} lukua · seuraavaksi ${esc(p.next.name)}</span></span>${bar(p.pct, 'thin')}<button class="btn sm" data-act="setup" data-ch="${p.next.id}">Jatka</button></li>`; }).join('');

  if (v === 1) return `${switcher}<div class="hv hv1">
    <header class="hv-hello"><p class="eyebrow">${OP.greeting()}</p><h1>${esc(hTitle)}</h1><p class="lead">${esc(hLead)}</p></header>
    ${contCard(true)}
    <div class="hv-stats">
      <span>${ring(40)}<span><b>Päivän tavoite</b><span class="muted xs">${pct >= 100 ? 'täynnä' : `${goal - today} jäljellä`}</span></span></span>
      <span>${ic('flame', 18)}<span><b>${s.dayStreak} pv</b><span class="muted xs">putki</span></span></span>
      ${yo ? `<a href="#" data-go="yo">${ic('cap', 18)}<span><b>${OP.daysUntil(yo.d)} pv</b><span class="muted xs">${esc(yo.s.short)} YO</span></span></a>` : ''}</div>
    <section><div class="sec-h"><h2>Kurssisi</h2><button class="link link-btn" data-act="openCourses">${ic('settings', 16)}Muokkaa kurssejasi</button></div><ul class="hv-courses">${courseRows()}</ul></section>
    <nav class="hv-links">
      <a href="#" data-go="weekly">${ic('target', 18)}<span><b>Päivän haasteet ${dl.filter(c => c.done).length}/${dl.length}</b><span class="muted xs">ja ${esc(W.name)}, sijasi #${wr.rank}</span></span>${ic('right', 16)}</a>
      <a href="#" data-go="duel">${ic('sword', 18)}<span><b>Kaksintaistelu</b><span class="muted xs">${CHALLENGES.length ? `${CHALLENGES.length} kaveria haastoi sinut` : 'Pelaa kaverin kanssa'}</span></span>${ic('right', 16)}</a>
      <a href="#" data-go="board">${ic('trophy', 18)}<span><b>Lukiosi kärki</b><span class="muted xs">sijasi #${sr.rank} tällä viikolla</span></span>${ic('right', 16)}</a>
      <a href="#" data-go="subjects">${ic('book', 18)}<span><b>Kaikki aineet</b><span class="muted xs">${OP.subjects.length} ainetta · ${OP.totalQuestions} kysymystä</span></span>${ic('right', 16)}</a></nav>
  </div>`;

  if (v === 2) {
    const qd = qotdDone();
    const tasks = [
      cont && { done: false, ic: 'play', t: `Jatka: ${cont.name}`, sub: `${cont.course.code} · ${cont.subject.short}`, btn: `<button class="btn sm primary" data-act="setup" data-ch="${cont.id}">Aloita</button>` },
      ...dl.map(c => ({ done: c.done, ic: 'target', t: c.title, sub: `${c.value}/${c.goal} · +${c.coins} kolikkoa`, btn: c.claimed ? `<span class="pill good">Lunastettu</span>` : c.done ? `<button class="btn sm primary" data-act="claim" data-id="${c.id}">Lunasta</button>` : c.subject ? `<button class="btn sm" data-go="subject" data-s="${c.subject.id}">Pelaa</button>` : '' })),
      { done: !!qd, ic: 'star', t: 'Päivän kysymys', sub: qd ? 'Tehty tänään' : '+50 kolikkoa, ei maksa energiaa', btn: qd ? '' : `<button class="btn sm" data-act="qotdOpen">Vastaa</button>` },
      ...CHALLENGES.slice(0, 1).map((c, i) => ({ done: false, ic: 'sword', t: `${OP.firstName(c.from)} haastoi sinut`, sub: `${OP.chapter(c.key).name} · tavoite ${fmt(c.target)} p`, btn: `<button class="btn sm" data-act="challenge" data-i="${i}">Ota vastaan</button>` }))].filter(Boolean);
    const left = tasks.filter(t => !t.done).length;
    return `${switcher}<div class="hv hv2">
    <header class="hv-top"><div><p class="eyebrow">${new Date().toLocaleDateString('fi-FI', { weekday: 'long', day: 'numeric', month: 'numeric' })}</p><h1>Tänään, ${esc(name)}</h1>
      <p class="lead">${left ? `${left} tehtävää jäljellä · ${s.dayStreak} päivän putki` : 'Kaikki tehty tältä päivältä 🎉'}</p></div>${ring(84)}</header>
    <ol class="hv-tasks">${tasks.map(t => `<li class="${t.done ? 'done' : ''}"><span class="hv-check">${t.done ? ic('check', 16) : ic(t.ic, 16)}</span><span class="grow"><b>${esc(t.t)}</b><span class="muted xs">${esc(t.sub)}</span></span>${t.btn}</li>`).join('')}</ol>
    <section><div class="sec-h"><h2>Kurssisi</h2><a href="#" data-go="subjects" class="link">Kaikki aineet ${ic('right', 16)}</a></div>
      <div class="hv-chips">${myCourses().map(c => { const p = courseProgress(c); return `<button class="hv-chip" style="--sc:${c.subject.color}" data-act="setup" data-ch="${p.next.id}">${code(c.subject)}<span><b>${esc(c.code)}</b><span class="muted xs">${p.done}/${p.total} lukua</span></span></button>`; }).join('')}
        <button class="hv-chip add" data-act="openCourses">${ic('plus', 16)}<span><b>Lisää</b></span></button></div></section>
    <p class="hv-foot muted sm"><a href="#" data-go="weekly" class="link">${esc(W.name)}: sijasi #${wr.rank}</a> · <a href="#" data-go="board" class="link">Lukiosi kärki: #${sr.rank}</a>${yo ? ` · <a href="#" data-go="yo" class="link">${OP.daysUntil(yo.d)} pv ${esc(yo.s.short)} YO-kokeeseen</a>` : ''}</p>
  </div>`;
  }

  /* v === 3 */
  return `${switcher}<div class="hv hv3">
    <section class="hv-hero"><div><p class="eyebrow">${OP.greeting()} · ${s.dayStreak} päivän putki</p><h1>${esc(hTitle)}</h1><p class="lead">${esc(hLead)}</p></div>
      <div class="hv-today">${ring(72)}<div><b>Päivän tavoite</b><span class="muted sm">${pct >= 100 ? 'Täynnä!' : `${goal - today} kysymystä jäljellä`}</span>${yo ? `<a href="#" data-go="yo" class="link sm">${ic('cap', 14)}${OP.daysUntil(yo.d)} pv ${esc(yo.s.short)} YO-kokeeseen</a>` : ''}</div></div></section>
    <div class="hv-cols">
      <div class="stack">
        ${contCard(false)}
        <section><div class="sec-h"><h2>Kurssisi</h2><span class="row"><button class="link link-btn" data-act="openCourses">${ic('settings', 16)}Muokkaa kurssejasi</button><a href="#" data-go="subjects" class="link">Kaikki aineet ${ic('right', 16)}</a></span></div>
          <div class="course-grid">${myCourses().map(courseCard).join('')}</div></section>
      </div>
      <aside class="stack">
        <section class="card hv-week"><h2>Tällä viikolla</h2>
          ${homeNow(W, wr)}
          <ul class="hv-wk">${dl.map(c => `<li class="${c.done ? 'done' : ''}"><span class="hv-check sm">${c.done ? ic('check', 14) : ic('target', 14)}</span><span class="grow">${esc(c.title)}${bar(c.pct, 'thin')}</span>${c.done && !c.claimed ? `<button class="btn sm primary" data-act="claim" data-id="${c.id}">Lunasta</button>` : `<span class="muted xs">${c.value}/${c.goal}</span>`}</li>`).join('')}</ul>
          <a href="#" data-go="board" class="hv-wk-row">${ic('star', 16)}<span class="grow">${esc(mySchool() ? mySchool().name : 'Lukiosi')}</span><b>#${sr.rank}</b>${ic('right', 14)}</a>
          ${CHALLENGES.length ? `<a href="#" data-go="duel" class="hv-wk-row">${ic('sword', 16)}<span class="grow">${CHALLENGES.length} kaverihaastetta</span>${ic('right', 14)}</a>` : ''}</section>
        ${sponsor()}
      </aside>
    </div>
  </div>`;
}
const boardRowMini = r => `<li class="${r.me ? 'me' : ''}"><span class="rk">${r.rank}</span>${r.me ? avatar(28) : pAvatar(r.name, 28)}<span class="grow">${esc(r.me ? 'Sinä' : r.name)}</span><b>${fmt(r.score)}</b></li>`;
function dailyCard() {
  const list = OP.dailies(store);
  return `<section class="card daily"><div class="sec-h"><h2>Päivän haasteet</h2><span class="pill">${list.filter(c => c.claimed).length}/3</span></div>
  ${list.map(c => `<div class="dc ${c.done ? 'done' : ''}">
    <span class="dc-ic">${c.done ? ic('check', 16) : ic('target', 16)}</span>
    <div class="grow"><b>${esc(c.title)}</b>${bar(c.pct, 'thin')}<span class="muted sm">${c.value}/${c.goal} · +${c.coins} kolikkoa · +${c.xp} XP</span></div>
    ${c.claimed ? `<span class="pill good">Lunastettu</span>` : c.done ? `<button class="btn sm primary" data-act="claim" data-id="${c.id}">Lunasta</button>` : c.subject ? `<button class="btn sm" data-go="subject" data-s="${c.subject.id}">Pelaa</button>` : ''}
  </div>`).join('')}</section>`;
}
function sponsor() {
  if (CLEAN) return '';
  const left = OP.adsLeft(store), last = S().history[0], c = adFor(last && last.subjectId, 'home');
  return `<section class="sponsor" aria-label="Kumppanisisältö" ${premium() ? '' : 'data-ad-slot="home"'}>
    <span class="sp-tag">${premium() ? 'Ilmaiset kolikot' : LIVE_ADS ? 'Mainos' : 'Kumppani'}</span>
    ${premium() ? '' : LIVE_ADS ? liveBox('home') : `<div class="sp-body"><div class="sp-art" style="${OP.adArt(c)}"></div><div><b>${esc(c.brand)}</b><p>${esc(c.line)} Esimerkkimainos.</p></div></div>`}
    <button class="btn block" data-act="ad" ${left ? '' : 'disabled'}>${ic('tv', 16)}${left ? `Katso mainos, saat +${OP.AD_REWARD} kolikkoa` : 'Päivän mainokset katsottu'}</button>
    <span class="muted xs">${left}/${OP.ADS_PER_DAY} jäljellä tänään · Mainoksia ei näytetä visan aikana.</span></section>`;
}
function setCard(ch) {
  const pb = S().pb[ch.id];
  return `<article class="set" style="--sc:${ch.subject.color}">
    <div class="set-top">${code(ch.subject)}<span class="muted sm">${esc(ch.course.code)}</span></div>
    <h3>${esc(ch.name)}</h3><p class="muted sm">${ch.questions.length} termiä · ${pb ? `paras ${fmt(pb)} p` : 'ei vielä tulosta'}</p>
    <div class="row"><button class="btn sm primary" data-act="setup" data-ch="${ch.id}">Visa</button><button class="btn sm" data-act="cards" data-ch="${ch.id}">Kortit</button></div></article>`;
}
function subjCard(s) {
  const m = S().mastery[s.id] || 0;
  return `<a href="#" class="subj" data-go="subject" data-s="${s.id}" style="--sc:${s.color}">
    <span class="subj-code">${esc(s.code)}</span><span class="grow"><b>${esc(s.name)}</b><span class="muted sm">${s.courses.length} kurssia · ${s.qCount} kysymystä</span>${bar(m)}</span><span class="pct">${m}%</span></a>`;
}
const hasTouch = () => (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;
function duelSetup() {
  duelCfg().names[0] = myOnlineName(); /* player 1 on this device is the signed-in user */
  const cfg = duelCfg(), c = OP.course(cfg.courseId), touch = hasTouch(), cost = '';
  return `<div class="page-h"><div><p class="eyebrow">Kaverihaasteet</p><h1>Kaksintaistelu</h1><p class="lead">Sama kysymys samaan aikaan molemmille, pisteet näkyvät livenä.</p></div></div>
  ${FR.inviteTo ? `<section class="fr-challenge" role="status">${ic('sword', 20)}<div class="grow"><b>Haastat kaverisi ${esc(FR.inviteTo)}</b><span class="muted sm">Valitse pelimuoto ja aihe ja paina <b>Luo huone</b>. Kaverisi saa haasteen heti, kun huone on auki.</span></div><button class="btn sm ghost" data-act="frInviteClear">Peru</button></section>` : ''}
  <section class="join-bar"><div class="jb-txt"><b>${ic('users', 18)} Sait koodin kaverilta?</b><span class="muted sm">Liity hänen huoneeseensa. Pelimuodon ja aiheen on valinnut huoneen luoja.</span></div>
    <div class="join-row"><input id="d-code" class="input code-input" maxlength="5" placeholder="KOODI" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(ui.joinCode || '')}" aria-label="Huonekoodi"><button class="btn primary lg" data-act="joinRoom">Liity</button></div></section>
  <h2 class="setup-h">Tai luo oma ottelu</h2>
  <div class="setup-grid">
    <section class="card"><h2>1. Pelimuoto</h2>
      <div class="mode-pick">${Object.entries(DUEL_MODES).map(([k, m]) => `<button class="mode ${cfg.mode === k ? 'on' : ''}" data-act="duelOpt" data-k="mode" data-v="${k}" aria-pressed="${cfg.mode === k}"><span class="mode-ic">${ic(m.icon, 22)}</span><b>${m.name}</b><span class="muted sm">${m.desc}</span><span class="pill">${m.limit} s / kysymys</span></button>`).join('')}</div></section>
    <section class="card"><h2>2. Aihe ja pelaajat</h2>
      <div class="form-grid">
        <span class="lbl">Kurssi</span>
        <button class="cchip on d-course" id="d-course" data-act="duelCourses" aria-haspopup="dialog" title="Vaihda kurssi">${code(c.subject)}<span class="grow"><b>${esc(c.code)}</b> ${esc(c.name)}</span><span class="d-course-arr">${ic('right', 18)}</span></button>
        <span class="lbl">Luku</span>
        ${(() => { const ch = cfg.chapterId && OP.chapter(cfg.chapterId); return `<button class="cchip on d-course" id="d-ch" data-act="duelChapters" aria-haspopup="dialog" title="Vaihda luku">${code(c.subject)}<span class="grow"><b>${esc(ch ? ch.name : 'Koko kurssi')}</b> ${ch ? ch.questions.length : c.qCount} kysymystä</span><span class="d-course-arr">${ic('right', 18)}</span></button>`; })()}
        <label class="lbl">Kysymyksiä</label>
        <div class="seg">${[[5, '5 kierrosta'], [10, '10 kierrosta']].map(([v, l]) => `<button class="${cfg.length === v ? 'on' : ''}" data-act="duelOpt" data-k="length" data-v="${v}">${l}</button>`).join('')}</div>
        <span class="lbl">Nimesi</span><span><b>${esc(myOnlineName())}</b> <span class="muted xs">nimimerkkisi, näkyy vastustajalle</span></span>
      </div></section>
  </div>
  <div class="start-bar" role="region" aria-label="Aloita ottelu">
    <div class="sb-main">
      <div class="sb-txt"><b>${DUEL_MODES[cfg.mode].name} · ${esc(cfg.chapterId ? OP.chapter(cfg.chapterId).name : c.code + ' ' + c.name)} · ${cfg.length} kierrosta</b><span class="muted xs">Valmista? Luo huone ja anna koodi kaverille${store.account && !FR.off ? ', tai etsi satunnainen vastustaja samalta kurssilta' : ''}.</span></div>
      <button class="btn ghost lg sb-local ${ui.localOpen ? 'on' : ''}" data-act="toggleLocal" aria-expanded="${!!ui.localOpen}">${ic('users', 16)}Yhdellä laitteella<span class="pill warn sm">Kosketusnäyttö</span></button>
      ${store.account && !FR.off ? `<button class="btn lg sb-pub" data-act="pubQueue">${ic('search', 18)}Satunnainen vastustaja</button>` : ''}
      <button class="btn primary lg sb-host" data-act="hostRoom">${ic('globe', 18)}Luo huone${cost}</button>
    </div>
    ${ui.localOpen ? `<div class="sb-local-panel">
      <p class="muted sm"><b>Vaatii kosketusnäytön.</b> Molemmat pelaavat samalla puhelimella, tabletilla tai kosketusnäytöllisellä läppärillä. Laite pöydälle väliinne: yläpuolisko kääntyy vastapäätä istuvalle.</p>
      ${touch ? '' : `<p class="touch-warn">${ic('x', 15)}Tällä laitteella ei näytä olevan kosketusnäyttöä, joten tämä tila ei toimi kunnolla.</p>`}
      <div class="row wrap"><input id="d-n1" class="input" maxlength="16" value="${esc(cfg.names[1])}" aria-label="Vastustajan nimi" placeholder="Vastustajan nimi"><button class="btn ${touch ? 'primary' : ''}" data-act="duelStart">${ic('sword', 16)}${touch ? 'Aloita' : 'Aloita silti'}${cost}</button></div></div>` : ''}
  </div>
  ${duelSeasonBoard()}
  ${duelHistory()}`;
}
/* public queue: searching (host side, nobody in the room yet) */
function pubSearch(cfg, st) {
  const c = OP.course(cfg.courseId), n = PUB.n, s = c.subject;
  const line = PUB.nick ? `Vastustaja löytyi: <b>${esc(PUB.nick)}</b>. Yhdistetään…`
    : st === 'connecting' ? 'Avataan yhteyttä…'
    : n ? `Jonossa nyt muita: ${fmt(n.same || 0)} samalla kurssilla${PUB.wide ? `, ${fmt(n.subj || 0)} aineessa ${esc(s.name)}` : ''}.` : 'Liitytään jonoon…';
  return `<a href="#" class="back" data-act="leaveRoom">${ic('arrowLeft', 16)}Lopeta haku</a>
  <section class="card room-card pub-card" aria-live="polite">
    <p class="eyebrow">Satunnainen vastustaja · ${DUEL_MODES[cfg.mode].name} · ${cfg.length} kierrosta</p>
    <h1>Etsitään vastustajaa</h1>
    <p class="pub-course">${code(s)}<span><b>${esc(c.code)}</b> ${esc(c.name)}</span></p>
    <div class="pub-wait"><span class="spinner"></span><b id="pub-t">${pubClock()}</b></div>
    <p class="muted">${line}</p>
    ${PUB.wide ? `<p class="pill">Haku laajennettu koko aineeseen: ${esc(s.name)}</p>` : '<p class="muted xs">Jos samalta kurssilta ei löydy ketään 30 sekunnissa, haku laajenee koko aineeseen.</p>'}
    <p class="muted xs">Vastustaja näkee vain nimimerkkisi ja hahmosi. Kun vastustaja löytyy, kumpikin painaa Valmis, ja ottelu alkaa.</p>
    <button class="btn" data-act="leaveRoom">${ic('x', 16)}Lopeta haku</button>
  </section>`;
}
function pubReadyBox(oppName) {
  if (!NET.rdy) return '<p class="muted"><span class="spinner sm"></span> Yhdistetään…</p>';
  const mine = pubMeReady(), theirs = NET.rdy[NET.role === 'host' ? 1 : 0];
  const chip = (who, ok) => `<span class="pill ${ok ? 'good' : ''}">${ok ? ic('check', 14) : '<span class="spinner sm"></span>'}${who}: ${ok ? 'valmis' : 'ei vielä valmis'}</span>`;
  return `<div class="row wrap center rdy-chips" role="status">${chip('Sinä', mine)}${chip(esc(oppName), theirs)}</div>
    ${mine ? `<p class="muted">Odotetaan, että ${esc(oppName)} on valmis…</p>` : `<button class="btn primary lg" data-act="pubReady">${ic('check', 18)}Valmis</button>`}
    <p class="muted xs">Aikaa <b id="rdy-t">${pubReadyLeft()}</b> s. Jos vastustaja ei ole valmis ajoissa, pääset takaisin jonoon.</p>`;
}
function duelRoom() {
  const host = NET.role === 'host', st = NET.status, cfg = duelCfg();
  const link = location.origin + location.pathname + '?join=' + NET.code;
  const me = { name: myOnlineName(), cos: remoteCos(myCosIds(), myOnlineName()) };
  const opp = NET.opp ? { name: NET.opp.name, cos: remoteCos(NET.opp.cos, NET.opp.name) } : null;
  const modeLabel = host ? DUEL_MODES[cfg.mode].name : NET.lobby ? DUEL_MODES[NET.lobby.mode].name : '';
  const topic = host ? (() => { const c = OP.course(cfg.courseId); return cfg.chapterId ? OP.chapter(cfg.chapterId).name : `${c.code} ${c.name}`; })() : NET.lobby ? NET.lobby.label : '';
  if (PUB.game && host && !opp && st !== 'error' && st !== 'left') return pubSearch(cfg, st);
  if (st === 'error' || st === 'left') return `<a href="#" class="back" data-act="leaveRoom">${ic('arrowLeft', 16)}Kaksintaistelu</a>
    <section class="card room-card"><h1>${st === 'left' ? 'Vastustaja poistui' : 'Yhteys ei onnistunut'}</h1><p class="lead">${esc(st === 'left' ? `${NET.opp ? NET.opp.name : 'Vastustaja'} sulki huoneen tai yhteys katkesi.` : NET.error)}</p>
      <div class="row wrap">${PUB.game ? `<button class="btn primary" data-act="pubQueue">${ic('search', 16)}Etsi uusi vastustaja</button>` : `<button class="btn primary" data-act="${host ? 'hostRoom' : 'retryJoin'}">${ic('refresh', 16)}${host ? 'Luo uusi huone' : 'Yritä uudelleen'}</button>`}<button class="btn" data-act="leaveRoom">Takaisin</button></div></section>`;
  return `<a href="#" class="back" data-act="leaveRoom">${ic('arrowLeft', 16)}Poistu huoneesta</a>
  <section class="card room-card">
    <p class="eyebrow">${PUB.game ? 'Satunnainen vastustaja' : host ? 'Sinun huoneesi' : 'Liitytty huoneeseen'}${modeLabel ? ` · ${modeLabel} · ${esc(topic)}` : ''}</p>
    ${PUB.game ? '' : `<div class="code-boxes" aria-label="Huonekoodi ${NET.code}">${NET.code.split('').map(ch => `<span>${ch}</span>`).join('')}</div>`}
    ${host && !PUB.game ? `<div class="row wrap center"><button class="btn" data-act="copyLink" data-l="${esc(link)}">${ic('layers', 16)}Kopioi kutsulinkki</button><span class="muted sm">tai kaveri kirjoittaa koodin Kaksintaistelu-sivulle</span></div>${FR.invited && !opp ? `<p class="muted sm center-t fr-sent">${ic('sword', 14)} Haaste lähetetty kaverillesi <b>${esc(FR.invited)}</b>. Hän näkee sen Eduviassa.</p>` : ''}` : ''}
    <div class="vs-room">${playerBlock(me.name, me.cos)}<span class="vs-mid">VS</span>${opp ? playerBlock(opp.name, opp.cos) : `<div class="op-player waiting"><span class="spinner"></span><b>${st === 'connecting' ? (host ? 'Avataan huonetta…' : 'Yhdistetään…') : 'Odotetaan vastustajaa…'}</b><span class="muted xs">${host ? 'Huone pysyy auki, kunnes poistut' : ''}</span></div>`}</div>
    ${opp && PUB.game ? pubReadyBox(opp.name) : opp ? (host ? `<button class="btn primary lg" data-act="hostStart">${ic('sword', 18)}Aloita ottelu</button>` : `<p class="muted"><span class="spinner sm"></span> Odotetaan, että ${esc(opp.name)} aloittaa ottelun…</p>`) : ''}
  </section>
  <p class="muted xs center-t">Yhteys muodostetaan selainten välille PeerJS-palvelun avulla. Jos koulun verkko estää yhteyden, kokeilkaa puhelimen jakamaa verkkoa.</p>`;
}
function duelOnline() {
  const G = ui.og; if (!G || G.i < 0 || NET.status === 'left' || NET.status === 'error') return duelRoom();
  const q = G.qs[G.i], M = DUEL_MODES[G.meta.mode], n = G.qs.length, opp = 1 - G.me;
  const V = G.view || { over: false, winner: null, players: [{ answered: false, locked: false, score: G.players[0].score }, { answered: false, locked: false, score: G.players[1].score }] };
  const mine = V.players[G.me] || {}, theirs = V.players[opp] || {};
  const cosMe = remoteCos(G.cos[G.me], G.names[G.me]), cosOpp = remoteCos(G.cos[opp], G.names[opp]);
  const myChoice = V.over ? mine.choice : G.myChoice;
  const oppStatus = V.over ? '' : theirs.locked ? `${esc(G.names[opp])}: väärin, lukittu` : theirs.answered ? `${esc(G.names[opp])} vastasi` : `${esc(G.names[opp])} miettii…`;
  const res = !V.over ? '' : G.meta.mode === 'speed' ? (V.winner == null ? 'Kumpikaan ei saanut pistettä' : V.winner === G.me ? 'Ehdit ensin!' : `${esc(G.names[opp])} ehti ensin`)
    : (() => { const a = mine.choice === q.correct, b = theirs.choice === q.correct; return a && b ? 'Molemmat oikein!' : a ? 'Sinä oikein!' : b ? `${esc(G.names[opp])} oikein` : 'Molemmat väärin'; })();
  const fmtAns = (p, nm) => `<div class="rv-p"><b>${nm}</b><span class="${p.choice == null ? 'muted' : p.choice === q.correct ? 'ok' : 'bad'}">${p.choice == null ? 'Ei vastausta' : `${mx(q.answers[p.choice])} · ${OP.secs(p.time)}`}</span></div>`;
  return `<div class="duel online">
    <header class="dbar"><button class="icon-btn" data-act="leaveRoom" aria-label="Poistu ottelusta">${ic('x', 20)}</button>
      <span class="dbar-mode">${ic(M.icon, 16)}${M.name}</span>
      <span class="dbar-score on">${avatarRaw(cosMe, 32)}<b class="s1">${mine.score ?? 0}</b><span>–</span><b class="s2">${theirs.score ?? 0}</b>${avatarRaw(cosOpp, 32)}</span>
      <span class="qmeta">Kierros ${G.i + 1}/${n}</span><span class="dtime"><span id="dtn">${V.over ? '' : M.limit}</span></span></header>
    <div class="tbar"><i id="dtb" style="width:${V.over ? 0 : 100}%"></i></div>
    <main class="qwrap ${V.over ? 'post' : ''}">
      <div class="opp-strip"><span class="opp-pill ${theirs.answered ? 'done' : ''} ${theirs.locked ? 'locked' : ''}">${avatarRaw(cosOpp, 22)}${oppStatus || esc(G.names[opp])}</span></div>
      <div class="qcard"><div class="qtag">${code(OP.subject(G.meta.sid))}<span>${esc(G.meta.label)}</span></div><h1 class="qtext">${qText(q.q)}</h1></div>
      <div class="answers n${q.answers.length} ${q.answers.some(a => a.length > 60) ? 'long' : ''}">${q.answers.map((a, i) => { let cls = '';
        if (V.over) cls = i === q.correct ? 'right' : i === myChoice ? 'wrong' : 'dim'; else if (myChoice === i) cls = mine.locked ? 'wrong' : 'sel';
        return `<button class="ans ${cls}" data-act="onlineAns" data-i="${i}" ${V.over || myChoice != null ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${mx(a)}</span>${V.over && i === theirs.choice ? `<span class="opp-mark">${avatarRaw(cosOpp, 22)}</span>` : ''}</button>`; }).join('')}</div>
      ${!V.over ? `<p class="center-t muted sm">${myChoice != null ? (mine.locked ? 'Väärin. Odota kierroksen loppua.' : G.meta.mode === 'acc' ? 'Vastaus lukittu, odotetaan vastustajaa…' : 'Vastattu, odotetaan tulosta…') : 'Vastaa näppäimillä 1–' + q.answers.length + ' tai napauttamalla'}</p>` : ''}
    </main>
    ${V.over ? `<div class="round-res" role="status"><div class="rr-in"><b>${res}</b>
      <div class="rv-both">${fmtAns(mine, 'Sinä')}${fmtAns(theirs, esc(G.names[opp]))}</div>
      <p>Oikea vastaus: <b>${mx(q.answers[q.correct])}</b>. ${mx(q.e)}</p>
      <span class="next-in">${G.i + 1 < n ? 'Seuraava kierros' : 'Tulokset'} <b id="dnext">5</b> s${NET.role === 'host' ? ` <button class="btn sm" data-act="hostSkip">Jatka heti</button>` : ''}</span></div></div>` : ''}
  </div>`;
}
function duelHistory() {
  const h = S().ext.duels || [];
  if (!h.length) return '';
  return `<section class="card"><h2>Viimeisimmät kaksintaistelut</h2><ul class="dh">${h.slice(0, 5).map(d => `<li><span class="dh-ic ${d.winner === 0 ? 'w' : d.winner === 1 ? 'l' : 't'}">${d.winner === 0 ? 'V' : d.winner === 1 ? 'H' : 'T'}</span><span class="grow"><b>${esc(d.names[0])} ${d.scores[0]}–${d.scores[1]} ${esc(d.names[1])}</b><span class="muted xs">${DUEL_MODES[d.mode].name} · ${esc(d.label)} · ${OP.timeAgo(d.ts)}</span></span></li>`).join('')}</ul></section>`;
}
function duelPlay() {
  const G = ui.duelGame; if (!G) return home();
  const q = G.qs[G.i], R = G.round, M = DUEL_MODES[G.cfg.mode], n = G.qs.length;
  const half = pi => {
    const P = G.players[pi], answered = P.choice != null;
    const status = R.over ? (P.choice === q.correct && (G.cfg.mode === 'acc' || R.winner === pi) ? 'Piste!' : P.choice == null ? 'Ei vastausta' : P.choice === q.correct ? 'Oikein, mutta hitaampi' : 'Väärin')
      : G.cfg.mode === 'speed' ? (P.locked ? 'Väärin, lukittu tältä kierrokselta' : 'Vastaa ensin oikein!') : (answered ? 'Vastaus lukittu, odotetaan…' : 'Valitse vastauksesi');
    return `<section class="dp p${pi + 1} ${P.locked && !R.over ? 'locked' : ''} ${answered && G.cfg.mode === 'acc' && !R.over ? 'waiting' : ''} ${R.over && R.winner === pi ? 'won' : ''}" aria-label="${esc(P.name)}">
      <div class="dp-h"><span class="pl-badge p${pi + 1}">P${pi + 1}</span><b class="dp-name">${esc(P.name)}</b><span class="dp-score">${P.score}</span></div>
      <p class="dp-q">${qText(q.q)}</p>
      <div class="dp-ans">${q.answers.map((a, i) => { let cls = ''; if (R.over) cls = i === q.correct ? 'right' : i === P.choice ? 'wrong' : 'dim'; else if (G.cfg.mode === 'speed' && P.locked && i === P.choice) cls = 'wrong';
        return `<button class="dans ${cls}" data-act="duelAns" data-p="${pi}" data-i="${i}" ${R.over || P.locked || (G.cfg.mode === 'acc' && answered) ? 'disabled' : ''}><kbd>${DUEL_KEYS[pi][i]}</kbd><span>${mx(a)}</span></button>`; }).join('')}</div>
      <p class="dp-status">${status}</p></section>`;
  };
  const res = R.over ? (G.cfg.mode === 'speed' ? (R.winner != null ? `${esc(G.players[R.winner].name)} ehti ensin!` : 'Kumpikaan ei saanut pistettä')
    : (() => { const ok = G.players.map(p => p.choice === q.correct); return ok[0] && ok[1] ? 'Molemmat oikein!' : ok[0] || ok[1] ? `${esc(G.players[ok[0] ? 0 : 1].name)} oikein!` : 'Molemmat väärin'; })()) : '';
  return `<div class="duel">
    <header class="dbar"><button class="icon-btn" data-act="duelQuit" aria-label="Lopeta kaksintaistelu">${ic('x', 20)}</button>
      <span class="dbar-mode">${ic(M.icon, 16)}${M.name}</span>
      <span class="dbar-score"><b class="s1">${G.players[0].score}</b><span>–</span><b class="s2">${G.players[1].score}</b></span>
      <span class="qmeta">Kierros ${G.i + 1}/${n}</span>
      <span class="dtime"><span id="dtn">${R.over ? '' : M.limit}</span></span></header>
    <div class="tbar"><i id="dtb" style="width:${R.over ? 0 : 100}%"></i></div>
    <div class="arena">${half(1)}${half(0)}</div>
    ${R.over ? `<div class="round-res" role="status"><div class="rr-in"><b>${res}</b><p>Oikea vastaus: <b>${mx(q.answers[q.correct])}</b>. ${mx(q.e)}</p>
      <button class="btn primary lg" data-act="duelNext" id="duelNextBtn">${G.i + 1 < n ? 'Seuraava kierros' : 'Katso voittaja'}${ic('arrowRight', 16)}</button><span class="muted xs">tai välilyönti</span></div></div>` : ''}
  </div>`;
}
function duelResult() {
  const G = ui.duelGame; if (!G) return duelSetup();
  const [a, b] = G.players, w = G.winner, rw = G.reward;
  const head = w == null ? 'Tasapeli!' : `${esc(G.players[w].name)} voitti!`;
  return `<a href="#" class="back" data-go="duel">${ic('arrowLeft', 16)}Kaksintaistelu</a>
  <section class="duel-win">
    <p class="eyebrow">${DUEL_MODES[G.cfg.mode].name} · ${esc(G.label)}</p>
    <h1>${head}</h1>
    <div class="vs">${G.players.map((p, i) => `<div class="vs-p ${w === i ? 'win' : ''}">${G.online ? avatarRaw(remoteCos(G.cos[i], p.name), 56) : `<span class="pl-badge p${i + 1} big">P${i + 1}</span>`}<b>${G.online ? nameFx(p.name, remoteCos(G.cos[i], p.name).effect) : esc(p.name)}</b>${G.online ? titleChip(remoteCos(G.cos[i], p.name).title, 'sm') : ''}<span class="vs-score">${p.score}</span>${w === i ? `<span class="pill good">${ic('crown', 14)}Voittaja</span>` : ''}</div>`).join('<span class="vs-mid">–</span>')}</div>
    ${a.score === b.score ? `<p class="muted sm">${w == null ? 'Tasapisteet ja täsmälleen yhtä nopeat.' : `Tasapisteet, joten ajat ratkaisivat: ${esc(G.players[w].name)} oli nopeampi (oikeat vastaukset ${OP.secs(G.players[w].timeSum)} vs ${OP.secs(G.players[1 - w].timeSum)}).`}</p>` : ''}
    <p class="duel-reward">${rw.capped ? `${esc(a.name)}: päivän ${DUEL_REWARDS_PER_DAY} palkittua kaksintaistelua on pelattu. Palkinnot taas huomenna, pelata voi silti.`
      : `${esc(a.name)}: <b>+${rw.xp} XP</b> · <b>+${rw.coins} kolikkoa</b>${rw.leveled ? ` · <b>uusi taso!</b>` : ''}${rw.left === 0 ? `<span class="muted xs"> · päivän viimeinen palkittu kaksintaistelu</span>` : ''}`}${rw.season === true ? `<br><b>+1 voitto</b> kauteen ${seasonName(seasonId())} (yhteensä ${seasonWins()})` : rw.season === false ? `<br><span class="muted xs">Päivän ${DUEL_SEASON_DAY_CAP} kausivoittoa on jo laskettu. Huomenna taas.</span>` : ''}</p>
  </section>
  <div class="grid-2">
    <section class="card"><h2>Kierrokset</h2><table class="table"><thead><tr><th>#</th><th>Kysymys</th><th class="r">${esc(a.name)}</th><th class="r">${esc(b.name)}</th></tr></thead><tbody>
      ${G.log.map((l, i) => `<tr><td class="rk">${i + 1}</td><td>${esc(l.q.q)}<div class="muted xs">${esc(l.q.answers[l.q.correct])}</div></td>${l.res.map((r, pi) => `<td class="r ${r.ok && (G.cfg.mode === 'acc' || l.winner === pi) ? 'ok' : r.choice == null ? 'muted' : r.ok ? '' : 'bad'}">${r.choice == null ? '–' : r.ok ? `${G.cfg.mode === 'speed' && l.winner !== pi ? '✓ hitaampi' : '✓'} ${OP.secs(r.time)}` : '✗'}</td>`).join('')}</tr>`).join('')}</tbody></table></section>
    <aside class="stack"><section class="card"><h2>Uudestaan?</h2>
      ${G.online ? (NET.status === 'left' || !NET.conn ? `<p class="muted sm">Vastustaja on poistunut huoneesta.</p><button class="btn primary block lg" data-act="leaveRoom">Uusi kaksintaistelu</button>`
        : NET.role === 'host' ? `<p class="muted sm">Huone on yhä auki. Uusintaottelu samasta aiheesta alkaa molemmille.</p><button class="btn primary block lg" data-act="hostStart">${ic('refresh', 16)}Uusintaottelu</button><button class="btn ghost block" data-act="leaveRoom">Poistu huoneesta</button>`
        : `<p class="muted sm"><span class="spinner sm"></span> Odotetaan, aloittaako ${esc(NET.opp ? NET.opp.name : 'vastustaja')} uusintaottelun…</p><button class="btn ghost block" data-act="leaveRoom">Poistu huoneesta</button>`)
        + (store.account && b.name ? `<button class="link-btn duel-report" data-act="urOpen" data-n="${esc(b.name)}" data-ctx="kaksintaistelu">${ic('flag', 14)}Ilmoita vastustajasta</button>` : '')
      : `<p class="muted sm">Uusintaottelu samasta aiheesta tai vaihda asetuksia.</p>
      <button class="btn primary block lg" data-act="duelAgain">${ic('refresh', 16)}Uusintaottelu</button>
      <button class="btn block" data-act="duelSwap">${ic('swap', 16)}Vaihda puolia ja pelaa</button>
      <button class="btn ghost block" data-go="duel">Muuta asetuksia</button>`}</section>
      ${duelHistory()}</aside>
  </div>`;
}
function subjects() {
  const q = ui.q.trim().toLowerCase();
  const list = OP.subjects.filter(s => (ui.cat === 'all' || CAT_OF[s.id] === ui.cat) &&
    (!q || (s.name + ' ' + s.code + ' ' + s.courses.map(c => c.code + ' ' + c.name + ' ' + c.chapters.map(h => h.name).join(' ')).join(' ')).toLowerCase().includes(q)));
  return `<div class="page-h"><div><p class="eyebrow">Lukion aineet</p><h1>Aineet ja kurssit</h1><p class="lead">${OP.subjects.length} ainetta, ${ALL_COURSES.length} kurssia, ${OP.totalQuestions} kysymystä. Lisää käymäsi kurssit omiin kursseihisi.</p></div><button class="btn" data-act="openCourses">${ic('settings', 16)}Valitse kurssisi</button></div>
  <div class="filters" role="tablist">${Object.entries(CATS).map(([k, l]) => `<button class="fchip ${ui.cat === k ? 'on' : ''}" data-act="cat" data-k="${k}">${l}</button>`).join('')}</div>
  ${q ? `<p class="muted">Haku: “${esc(ui.q)}” · ${list.length} osumaa <button class="link-btn" data-act="clearq">Tyhjennä</button></p>` : ''}
  ${list.length > 9 ? nativeAd(ui.cat === 'all' ? null : list[0].id, 'feed') : ''}
  <div class="subj-grid wide">${list.map(subjCard).join('') || `<div class="empty card"><b>Ei osumia</b><p class="muted">Kokeile toista hakusanaa, esimerkiksi “derivaatta” tai “ENA1”.</p></div>`}</div>`;
}
function subject(p) {
  const s = OP.subject(p.s || 'maa'), m = S().mastery[s.id] || 0;
  return `<a href="#" class="back" data-go="subjects">${ic('arrowLeft', 16)}Aineet</a>
  <section class="subj-hero" style="--sc:${s.color}">
    <span class="subj-code xl">${esc(s.code)}</span>
    <div class="grow"><h1>${esc(s.name)}</h1><p class="muted">${s.courses.length} kurssia · ${s.qCount} kysymystä · hallinta ${m} %</p>${bar(m)}</div>
    <div class="row"><button class="btn primary" data-act="setup" data-s="${s.id}">${ic('play', 16)}Sekoitusvisa</button></div>
  </section>
  ${OP.yoDate(s.id) ? `<a href="#" class="yo-band" data-go="yo" style="--sc:${s.color}"><span class="pack-badge">YO</span><span class="grow"><b>${esc(s.short)}: YO-koe ${fmtDate(OP.yoDate(s.id))}</b><span class="muted sm">${OP.daysUntil(OP.yoDate(s.id))} päivää jäljellä · loputon harjoittelu ja esseet YO-harjoittelussa</span></span>${ic('arrowRight', 18)}</a>` : ''}
  ${premium() || LIVE_ADS ? '' : `<p class="sponsorline" data-ad-slot="sponsor"><span class="nat-tag">Yhteistyössä</span>Aineen kertausmateriaalia tukee <b>${esc(OP.AD_SPONSORS[OP.adCat(s.id)])}</b>. Sisältö on toimituksen tekemää. (Esimerkki)</p>`}
  ${s.courses.map(c => `<section class="course"><div class="sec-h"><div><span class="eyebrow">${esc(c.code)}</span>${optTag(c)}<h2>${esc(c.name)}</h2></div><div class="row wrap"><button class="btn sm ${isMine(c.id) ? 'good-soft' : 'ghost'}" data-act="toggleCourse" data-c="${c.id}" aria-pressed="${isMine(c.id)}">${ic(isMine(c.id) ? 'check' : 'plus', 14)}${isMine(c.id) ? 'Kurssisi' : 'Lisää kursseihisi'}</button><button class="btn sm" data-act="duelFrom" data-c="${c.id}">${ic('sword', 14)}<span class="hide-sm">Kaksintaistelu</span></button><button class="btn sm" data-act="setup" data-c="${c.id}">Kurssivisa</button>${c.ops ? `<button class="btn sm primary" data-act="courseExam" data-c="${c.id}">${ic('clock', 14)}Kurssikoe</button>` : ''}</div></div>
    ${c.ops ? opsPanel(c) : ''}
    <div class="chapters">${c.chapters.map((ch, i) => { const pb = S().pb[ch.id], gs = c.ops && ch.goal ? [].concat(ch.goal).map(id => c.ops.goals.findIndex(x => x.id === id) + 1).filter(Boolean) : []; return `<div class="chap"><span class="num">${i + 1}</span>
      <div class="grow"><b>${esc(ch.name)}${gs.map(g => ` <span class="goal-tag" title="${esc(c.ops.goals[g - 1].text)}">T${g}</span>`).join('')}</b><span class="muted sm">${ch.questions.length} kysymystä${(n => n ? ` (${n} avointa)` : '')(ch.questions.filter(q => !OP.isMC(q)).length)} · nähty ${chSeen(ch)} · ${['', 'helppo', 'keskitaso', 'vaikea'][Math.round(ch.questions.reduce((a, q) => a + q.d, 0) / ch.questions.length)]}${pb ? ` · paras ${fmt(pb)} p` : ''}</span>
        <span class="ch-goal ${chDone(ch) ? 'done' : ''}" title="Luku on tehty, kun ${chGoal(ch)} eri kysymykseen on vastattu oikein">${chDone(ch) ? `${ic('check', 13)} Tehty` : `${Math.min(chOk(ch), chGoal(ch))}/${chGoal(ch)} eri kysymystä oikein`}${bar(Math.min(100, Math.round(chOk(ch) / chGoal(ch) * 100)), 'thin')}</span></div>
      <button class="btn sm ghost" data-act="cards" data-ch="${ch.id}">${ic('layers', 16)}<span class="hide-sm">Kortit</span></button>
      <button class="btn sm primary" data-act="setup" data-ch="${ch.id}">${ic('play', 14)}Visa</button></div>`; }).join('')}</div></section>`).join('')}`;
}
function sheet() {
  if (!ui.sheet) return '';
  const o = ui.sheet, ch = o.chapterId && OP.chapter(o.chapterId), c = o.courseId && OP.course(o.courseId), s = OP.subject(o.subjectId), only = o.only && o.only.map(OP.chapter);
  const seg = (k, opts) => `<div class="seg">${opts.map(([v, l]) => `<button class="${String(o[k]) === String(v) ? 'on' : ''}" data-act="opt" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
  return `<div class="scrim" data-act="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t">
    <div class="sheet-h"><div>${code(s)}<h2 id="sh-t">${esc(ch ? ch.name : c ? c.code + ' ' + c.name : s.name)}</h2>${only ? `<p class="muted sm">${esc(only.map(x => x.name).join(' · '))}</p>` : ''}${ui.challenge ? `<p class="pill warn">Haaste: ylitä ${fmt(ui.challenge.target)} p</p>` : ''}</div><button class="icon-btn" data-act="closeSheet" aria-label="Sulje">${ic('x', 20)}</button></div>
    <label class="lbl">Pituus</label>${seg('length', [[5, '5 kysymystä'], [10, '10'], [12, '12']])}
    ${(() => { const own = ch ? ch.questions.length : c ? c.qCount : s.qCount, extra = o.length - own;
      return extra > 0 ? `<p class="len-note">${ic('layers', 15)}<span>${ch ? 'Luvussa' : c ? 'Kurssilla' : 'Aineessa'} on ${own} kysymystä. Loput ${extra} tulevat ${ch ? 'saman kurssin muista luvuista' : 'saman aineen muilta kursseilta'}.</span></p>` : ''; })()}
    <label class="lbl">Vaikeus</label>${seg('difficulty', [['all', 'Nouseva'], ['easy', 'Helpot'], ['hard', 'Vaikeat']])}
    <label class="lbl">Aikaraja</label>${seg('timer', [[0, 'Ei aikarajaa'], [30, '30 s'], [15, '15 s']])}
    ${(() => { const pool = ch ? ch.questions : c ? (only || c.chapters).flatMap(x => x.questions) : s.courses.flatMap(x => x.chapters.flatMap(y => y.questions)), rich = pool.filter(q => !OP.isMC(q)).length;
      if (!rich) return '';
      return `<label class="lbl">Tehtävätyypit</label>${seg('tasks', [['all', 'Kaikki tyypit'], ['mc', 'Vain monivalinnat']])}
      <p class="len-note">${ic('book', 15)}<span>${o.timer ? 'Aikarajallisessa visassa on vain monivalintoja.' : `Mukana myös ${rich} avointa laskua, perustelua, ohjelmointi- ja aineistotehtävää: kirjoitat vastauksen itse ja näet malliratkaisun.`}</span></p>`; })()}
    <div class="rules">${ic('bulb', 18)}<p>Oikea vastaus 100–200 p vaikeuden mukaan. Nopeus tuo bonusta ja putki nostaa kertoimen jopa ×2. Väärä vastaus ei anna pisteitä.</p></div>
    <div class="offer"><span>${ic('bulb', 16)}50/50-vihjeitä: <b>${S().inv.hint}</b></span>${CLEAN ? '' : OP.adsLeft(store) ? `<button class="btn sm" data-act="adHint">${ic('tv', 14)}Katso mainos: +1 vihje</button>` : '<span class="muted xs">Päivän mainokset katsottu</span>'}</div>
    <button class="btn primary block lg" data-act="start">${ic('play', 16)}Aloita visa${AGG && !premium() ? ` <span class="cost">${ic('zap', 14)}1 · ${energy().left} jäljellä</span>` : ''}</button></div>`;
}
/* ---------- math task types (2026-11-26): figures, typed answers, written answers with self-assessment ----------
   Data model and checking live in shared/engine.js (OP.checkTyped, OP.quizAnswerTyped); the content in tools/math/. */
const fnum = v => String(Math.round(v * 100) / 100).replace('-', '−').replace('.', ',');
/* figure spec from the generator: plot {w:'plot', x:[a,b], y:[c,d], c:[{p:'x,y x,y …', n:'f'}], pt:[[x,y,'A']], ax:['x','y']},
   table {w:'tab', h:[…], r:[[…]]}, bars {w:'bar', l:[…], v:[…], u:'unit'} */
function figHTML(f) {
  if (!f) return '';
  if (f.w === 'tab') return `<div class="fig fig-tab"><table>${f.cap ? `<caption>${esc(f.cap)}</caption>` : ''}<thead><tr>${f.h.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${f.r.map(r => `<tr>${r.map((v, i) => i ? `<td>${esc(v)}</td>` : `<th scope="row">${esc(v)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const W = 340, H = f.w === 'bar' ? 200 : 240, P = { l: 34, r: 12, t: 12, b: 26 };
  if (f.w === 'bar') {
    const max = Math.max(...f.v) * 1.15 || 1, bw = (W - P.l - P.r) / f.v.length;
    const Y = v => H - P.b - (v / max) * (H - P.t - P.b);
    return `<figure class="fig"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(f.cap || 'Pylväsdiagrammi')}">
      <line class="fg-ax" x1="${P.l}" y1="${H - P.b}" x2="${W - P.r}" y2="${H - P.b}"/>
      ${f.v.map((v, i) => `<rect class="fg-bar" x="${P.l + i * bw + bw * 0.18}" y="${Y(v)}" width="${bw * 0.64}" height="${H - P.b - Y(v)}" rx="3"/><text class="fg-t" x="${P.l + i * bw + bw / 2}" y="${Y(v) - 4}" text-anchor="middle">${esc(fnum(v))}</text><text class="fg-t" x="${P.l + i * bw + bw / 2}" y="${H - 8}" text-anchor="middle">${esc(f.l[i])}</text>`).join('')}
    </svg>${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ''}</figure>`;
  }
  const [x0, x1] = f.x, [y0, y1] = f.y, X = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), Y = y => H - P.b - (y - y0) / (y1 - y0) * (H - P.t - P.b);
  const step = (a, b) => { const r = b - a; return r <= 12 ? 1 : r <= 30 ? 5 : r <= 120 ? 10 : r <= 300 ? 50 : Math.pow(10, Math.floor(Math.log10(r)) ); };
  const gx = f.gx || step(x0, x1), gy = f.gy || step(y0, y1), lines = [];
  for (let v = Math.ceil(x0 / gx) * gx; v <= x1 + 1e-9; v += gx) lines.push(`<line class="fg-grid" x1="${X(v)}" y1="${P.t}" x2="${X(v)}" y2="${H - P.b}"/><text class="fg-t" x="${X(v)}" y="${H - 8}" text-anchor="middle">${esc(fnum(v))}</text>`);
  for (let v = Math.ceil(y0 / gy) * gy; v <= y1 + 1e-9; v += gy) lines.push(`<line class="fg-grid" x1="${P.l}" y1="${Y(v)}" x2="${W - P.r}" y2="${Y(v)}"/><text class="fg-t" x="${P.l - 5}" y="${Y(v) + 4}" text-anchor="end">${esc(fnum(v))}</text>`);
  const ax = (x0 <= 0 && x1 >= 0 ? `<line class="fg-ax" x1="${X(0)}" y1="${P.t}" x2="${X(0)}" y2="${H - P.b}"/>` : '') + (y0 <= 0 && y1 >= 0 ? `<line class="fg-ax" x1="${P.l}" y1="${Y(0)}" x2="${W - P.r}" y2="${Y(0)}"/>` : '');
  const curves = (f.c || []).map((c, i) => { const pts = c.p.split(' ').map(s => s.split(',').map(Number)).map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ');
    const last = c.p.split(' ').pop().split(',').map(Number);
    return `<polyline class="fg-c fg-c${i % 3}" points="${pts}"/>${c.n ? `<text class="fg-n fg-n${i % 3}" x="${Math.min(W - P.r - 4, X(last[0]))}" y="${Math.max(P.t + 10, Math.min(H - P.b - 4, Y(last[1]) - 6))}" text-anchor="end">${esc(c.n)}</text>` : ''}`; }).join('');
  const pts = (f.pt || []).map(([x, y, l]) => `<circle class="fg-pt" cx="${X(x)}" cy="${Y(y)}" r="${f.pt.length > 12 ? 3 : 4}"/>${l ? `<text class="fg-t fg-pl" x="${X(x) + 6}" y="${Y(y) - 6}">${esc(l)}</text>` : ''}`).join('');
  const names = f.ax || ['x', 'y'];
  return `<figure class="fig"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(f.cap || 'Kuvaaja')}"><clipPath id="fgc"><rect x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/></clipPath>
    ${lines.join('')}${ax}<g clip-path="url(#fgc)">${curves}</g>${pts}
    <text class="fg-t fg-axn" x="${W - P.r}" y="${H - P.b - 6}" text-anchor="end">${esc(names[0])}</text><text class="fg-t fg-axn" x="${P.l + 6}" y="${P.t + 10}">${esc(names[1])}</text></svg>${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ''}</figure>`;
}
/* scratch pad ("Laskupaperi", 2026-12-10) under every math, physics and chemistry task: text with formulas (Ctrl+E),
   kept per question while it is on screen; open by default on wide screens, the student's choice is remembered */
const scrState = key => { if (!ui.scratch || ui.scratch.key !== key) ui.scratch = { key, text: '' }; return ui.scratch; };
const scratchHTML = (key, sid, calc) => { if (!window.ME || !ME.on(sid)) return ''; const st = scrState(key), open = ui.scrOpen != null ? ui.scrOpen : matchMedia('(min-width: 700px)').matches;
  return `<details class="me-scratch" id="me-scratch" ${open || st.text ? 'open' : ''}><summary>${ic('book', 15)}Laskupaperi <span class="muted xs">Ctrl+E lisää kaavan</span>${calc && calcOk(sid) ? calcBtn() : ''}</summary>
    <textarea id="me-scr" class="es-area me-scr" spellcheck="false" aria-label="Laskupaperi">${esc(st.text)}</textarea></details>`; };
/* calculator ("Laskin", a/calc.js, 2026-12-10) in the same subjects as the scratch pad: the Laskin button opens it
   beside the task on wide screens and under the answer field on narrow ones; the choice is remembered */
const calcOk = sid => !!(window.CALC && window.ME && ME.on(sid));
const calcBtn = () => { const on = CALC.isOpen(); return `<button type="button" class="btn sm calc-tg ${on ? 'on' : ''}" data-act="calcToggle" aria-pressed="${on}" title="${on ? 'Sulje laskin' : 'Avaa laskin'}">${ic('calculator', 15)}Laskin</button>`; };
/* "Vie tulos vastaukseen": the result goes to the caret of the answer's formula field (or the plain field) */
const calcUse = v => { const mf = document.querySelector('.ty-box math-field.me-mf');
  if (mf) { mf.focus(); mf.executeCommand(['insert', CALC.tex(v)]); mf.dispatchEvent(new Event('input')); return; }
  const el = document.getElementById('ty-in'); if (!el) return; const t = CALC.plain(v), a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a;
  el.value = el.value.slice(0, a) + t + el.value.slice(b); el.focus(); if (ui.typed) ui.typed.text = el.value; };
const calcPane = o => { if (!CALC.isOpen()) return ''; ui.calcOpts = { ...o, icon: '', close: ic('x', 16) }; return CALC.html(ui.calcOpts); };
const answerText = q => (q.x && q.x.show) || (q.t === 'fill' ? (q.x.acc || [])[0] : q.answers && q.answers[q.correct]) || '';
const tState = (z, q) => { const key = z.i + ':' + q.id; if (!ui.typed || ui.typed.key !== key) ui.typed = { key, text: '', try1: null, msg: null, phase: 'write', checks: [], miss: null }; return ui.typed; };
/* a model answer or step with several lines (a program, a truth table) keeps its line breaks and indentation */
const stepText = s => String(s).includes('\n') ? `<span class="q-code">${esc(s)}</span>` : mx(s);
const modelPre = x => x.k === 'ohjelmointi' || /\n.*\|/.test(x.model || '');
const stepsHTML = (q, open) => q.x && q.x.steps && q.x.steps.length ? `<details class="ty-steps" ${open ? 'open' : ''}><summary>${ic('book', 15)}Malliratkaisu</summary><ol>${q.x.steps.map(s => `<li>${stepText(s)}</li>`).join('')}</ol></details>` : '';
function typedBody(z, q) {
  const T = tState(z, q), x = q.x || {};
  if (q.t === 'open') {
    if (T.phase === 'assess') {
      const n = (x.crit || []).length, k = T.checks.length;
      return `<section class="ty-box ty-assess"><h3>Vertaa vastaustasi malliratkaisuun</h3>
        <details class="ty-own" open><summary>Oma vastauksesi</summary><p class="es-text" data-me>${esc(T.text) || '<span class="muted">Tyhjä vastaus</span>'}</p></details>
        <div class="ty-model"><b>${x.k === 'todistus' ? 'Mallitodistus' : 'Esimerkkivastaus'}</b>${x.model ? `<p class="${modelPre(x) ? 'pre' : ''}">${esc(x.model)}</p>` : ''}${x.steps ? `<ol>${x.steps.map(s => `<li>${stepText(s)}</li>`).join('')}</ol>` : ''}</div>
        <p class="muted sm">Rastita arviointikriteerit, jotka vastauksessasi täyttyvät. Vastauksen ei tarvitse olla sanatarkka: ratkaisevaa on, että ajatus on oikein ja perusteltu.</p>
        <div class="es-checks">${(x.crit || []).map((c, i) => `<label class="es-ck"><input type="checkbox" data-tyck="1" data-i="${i}" ${T.checks.includes(i) ? 'checked' : ''}><span>${esc(c)}</span></label>`).join('')}</div>
        <div class="es-score"><span class="muted sm">Itsearvio</span><b id="ty-sc">${k} / ${n} kriteeriä</b></div>
        <div class="row wrap"><button class="btn lg primary" data-act="tyRate" id="checkBtn">${ic('check', 16)}Tallenna arvio</button><button class="btn" data-act="tyEdit">${ic('book', 16)}Muokkaa vastausta</button></div>
        <p class="muted xs">Itsearvioitu tehtävä: ohjelma ei tarkista kirjoitettua perustelua, joten tulos on suuntaa antava. Läpi menee ${Math.round(OP.OPEN_PASS * 100)} %:n kriteereillä.</p></section>`;
    }
    return `<section class="ty-box"><label class="lbl" for="ty-area">${x.k === 'ohjelmointi' ? 'Kirjoita ohjelma' : 'Kirjoita vastauksesi'}</label>
      <textarea id="ty-area" class="es-area ty-area ${x.k === 'ohjelmointi' ? 'mono' : ''}" spellcheck="${x.k === 'ohjelmointi' ? 'false' : 'true'}" placeholder="${esc(x.hint || 'Kirjoita ratkaisu välivaiheineen tai perustelu omin sanoin.')}">${esc(T.text)}</textarea>
      ${T.msg ? `<p class="ty-msg">${esc(T.msg)}</p>` : ''}
      <div class="row between wrap"><span class="muted xs">${x.k ? esc(OP.TASK_KIND[x.k] || '') + ' · ' : ''}${(x.crit || []).length} arviointikriteeriä</span><button class="btn lg primary" data-act="tyReview" id="checkBtn">${ic('check', 16)}Valmis: vertaa malliratkaisuun</button></div></section>`;
  }
  const many = [].concat(x.ans).length > 1, code = q.t === 'fill';
  const hint = x.hint || (code ? 'Kirjoita puuttuva kohta.' : many ? 'Erota ratkaisut sanalla tai, esim. −2 tai 3.' : 'Murtoluku (7/2), desimaaliluku (3,5), juuri (2√3) ja π käyvät.');
  const syms = code ? [] : ['√', 'π', '/', '^', '−'].concat(many ? ['tai'] : []);
  return `<section class="ty-box ${T.try1 ? 'second' : ''}">
    ${T.try1 ? `<div class="ty-try" role="status"><b>${ic('refresh', 16)}Ei vielä: vastaus ${T.try1.latex ? `<span data-me>${esc('$' + T.try1.latex + '$')}</span>` : esc(T.try1.input)} ei ole oikein.</b><p>${T.try1.miss ? esc(T.try1.miss) : x.steps && x.steps[0] ? `Vihje, ensimmäinen vaihe: ${esc(x.steps[0])}` : 'Tarkista laskusi vaihe vaiheelta.'}</p><p class="muted xs">Toinen yritys antaa puolet pisteistä.</p></div>` : ''}
    <label class="lbl" for="ty-in">${code ? 'Täydennä' : 'Vastaus'}</label>
    <div class="ty-row"><input id="ty-in" class="ty-in ${code ? 'mono' : ''}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="${code ? 'text' : 'decimal'}" value="${esc(T.text)}" aria-describedby="ty-hint">${x.unit ? `<span class="ty-unit">${esc(x.unit)}</span>` : ''}</div>
    ${syms.length ? `<div class="ty-symrow"><div class="ty-syms" id="ty-syms" aria-label="Erikoismerkit">${syms.map(s => `<button type="button" class="btn sm ghost" data-act="tyIns" data-s="${s === 'tai' ? ' tai ' : s}">${s}</button>`).join('')}</div></div>` : ''}
    <p class="muted xs" id="ty-hint">${esc(hint)}</p>
    ${T.msg ? `<p class="ty-msg">${esc(T.msg)}</p>` : ''}
    <div class="row between wrap">${T.try1 ? `<button class="btn ghost" data-act="tyGiveUp">Näytä ratkaisu</button>` : '<span></span>'}<button class="btn lg primary" data-act="tyCheck" id="checkBtn">${T.try1 ? 'Tarkista uudelleen' : 'Tarkista'}</button></div></section>`;
}
/* the student's own answer as typed in the formula editor ($LaTeX$ for ME.renderAll), if it is the one that was checked */
const ownTex = L => { const T = ui.typed || {}, l = [T.latex, T.try1 && T.try1.latex].find(v => v && window.OP.latexToMath(v) === L.input); return l ? '$' + l + '$' : ''; };
function typedFeedback(q, L, nextBtn) {
  const x = q.x || {}, T = ui.typed || {};
  const head = q.t === 'open' ? (L.correct ? 'Hyvä vastaus' : 'Kertaa vielä') : L.correct ? (L.attempt > 1 ? 'Oikein toisella yrityksellä' : L.retry ? 'Korjattu!' : 'Oikein!') : 'Ei aivan';
  const body = q.t === 'open'
    ? `<p class="fb-break">Itsearvio ${Math.round(L.share * (x.crit || []).length)}/${(x.crit || []).length} kriteeriä${L.correct ? '' : `. Tehtävä tulee uudelleen myöhemmissä visoissa.`}</p>`
    : L.correct ? `<p class="fb-break">${L.attempt > 1 ? 'Toisesta yrityksestä puolet pisteistä' : L.retry ? `Uusinnasta ${Math.round(OP.RETRY_SHARE * 100)} % peruspisteistä` : `Perus ${L.base} · putki ×${L.mult.toFixed(1).replace('.', ',')}`}</p>`
      : `<p class="fb-break">${L.input ? `Vastauksesi: <b ${ownTex(L) ? 'data-me' : ''}>${esc(ownTex(L) || L.input)}</b> · ` : ''}Oikea vastaus: <b>${mx(answerText(q))}</b></p>
        ${T.miss ? `<p class="fb-miss">${ic('bulb', 15)}<span><b>Missä meni pieleen:</b> ${esc(T.miss)}</span></p>` : ''}
        <p class="fb-again">${ic('refresh', 15)}${OP.retryNote(L, 'Tehtävä')}</p>`;
  return `<div class="feedback fb-inline fb-typed ${L.correct ? 'ok' : 'no'}" role="status">
    <div class="fb-in"><div class="fb-h">${L.correct ? ic('check', 22) : ic('x', 22)}<b>${head}</b>${L.pts ? `<span class="fb-pts">+${L.pts} p</span>` : ''}</div>
      ${body}${q.t === 'open' ? '' : stepsHTML(q, !L.correct)}<p class="fb-exp">${mx(q.e)}</p>
      ${LUMO ? '' : nextBtn}</div></div>`;
}
function quizView() {
  const z = ui.quiz; if (!z) return home();
  const q = OP.quizCurrent(z), L = z.last, n = z.questions.length, sel = ui.sel;
  const keys = ['1', '2', '3', '4', '5'];
  const base = z.questions.filter(x => !x.retry).length, pending = z.questions.length - z.i - (L ? 1 : 0);
  /* A3 (Lumo): the check button sits right under the answers instead of in a bar fixed to the bottom edge */
  const checkBar = L ? '' : `<div class="checkbar ${LUMO ? 'cb-inline' : ''}"><div class="cb-in">
      <div class="cb-tools"><span class="muted sm hide-sm">${ic('keyboard', 16)} 1–${q.answers.length} valitse · Enter tarkista · F 50/50 · H vihje</span></div>
      <button class="btn lg primary" data-act="check" id="checkBtn" ${sel == null ? 'disabled' : ''}>Tarkista</button></div></div>`;
  const nextBtn = L ? `<button class="btn lg ${L.correct ? 'good' : 'primary'}" data-act="next" id="nextBtn">${pending > 0 ? (L.correct ? 'Seuraava' : 'Jatka') : 'Näytä tulokset'}${ic('arrowRight', 16)}</button>` : '';
  const feedback = !L ? '' : `<div class="feedback ${L.correct ? 'ok' : 'no'} ${LUMO ? 'fb-inline' : ''}" role="status">
    <div class="fb-in"><div class="fb-h">${L.correct ? ic('check', 22) : ic('x', 22)}<b>${L.correct ? (L.retry ? 'Korjattu!' : 'Oikein!') : L.timedOut ? 'Aika loppui' : L.retry ? 'Ei vielä' : 'Ei aivan'}</b>
      ${L.correct ? `<span class="fb-pts">+${L.pts} p</span>` : ''}</div>
      ${L.correct ? `<p class="fb-break">${L.retry ? `Uusinnasta ${Math.round(OP.RETRY_SHARE * 100)} % peruspisteistä` : `Perus ${L.base} · nopeus +${L.speed} · putki ×${L.mult.toFixed(1).replace('.', ',')}`}</p>`
        : `<p class="fb-break">Oikea vastaus: <b>${mx(q.answers[q.correct])}</b></p><p class="fb-again">${ic('refresh', 15)}${OP.retryNote(L)}</p>`}
      <p class="fb-exp">${mx(q.e)}</p>
      ${LUMO ? '' : nextBtn}</div></div>`;
  /* A3: after checking, the clue stays and the tools keep their space (invisible), so the next button
     appears exactly where Tarkista was; the feedback card follows under it instead of the bottom bar */
  const lumoPost = `<div class="qt-ghost" aria-hidden="true" inert>${quizTools(z)}</div>
    <div class="checkbar cb-inline"><div class="cb-in">${nextBtn}</div></div>${feedback}`;
  const typed = !OP.isMC(q), x = q.x || {};
  const tFb = typed && L ? typedFeedback(q, L, nextBtn) : '';
  const tag = x.k && OP.TASK_KIND[x.k] ? `<span class="ttype">${esc(OP.TASK_KIND[x.k])}</span>` : '';
  return `<header class="qbar">
    <button class="icon-btn" data-act="quit" aria-label="Lopeta visa">${ic('x', 20)}</button>
    <div class="qprog" aria-label="Kysymys ${z.i + 1}/${n}">${z.questions.map((x, i) => { const l = z.log[i]; return `<i class="${x.retry ? 'rt' : ''} ${l ? (l.correct ? 'ok' : 'no') : i === z.i ? 'cur' : ''}"></i>`; }).join('')}</div>
    <span class="qmeta" title="${base} kysymystä${n > base ? ` + ${n - base} uusintaa` : ''}">${z.i + 1}/${n}</span>
    <span class="qscore"><b id="qs">${fmt(z.score)}</b> p</span>
    ${z.streak > 1 ? `<span class="streak">${ic('flame', 15)}×${OP.multFor(z.streak).toFixed(1).replace('.', ',')}</span>` : ''}
  </header>
  ${z.opts.timer ? `<div class="tbar"><i id="tb"></i></div>` : ''}
  <main class="qwrap ${L ? 'post' : ''} ${calcOk(z.subject.id) && CALC.isOpen() && q.t !== 'fill' && !(q.t === 'open' && L) ? 'calc-on' : ''}">
    <div class="qcard ${q.retry ? 'retry' : ''}">${q.retry ? `<span class="retry-tag">${ic('refresh', 14)}Uusinta: vastasit tähän aiemmin väärin</span>` : ''}<div class="qtag">${code(z.subject)}<span>${esc(q.chapter.name)}</span>${tag}<span class="diff d${q.d}">${OP.DIFF[q.d]}</span>${L ? (OP.reportedIds().has(q.id) ? `<span class="qreport done">${ic('check', 14)}Ilmoitettu</span>` : `<button class="qreport" data-act="reportOpen" title="Ilmoita virheestä tässä kysymyksessä">${ic('flag', 14)}Ilmoita virheestä</button>`) : ''}</div>
      <h1 class="qtext ${typed || x.fig || q.q.length > 120 ? 'qt-long' : ''}">${qText(q.q)}</h1>${x.fig ? figHTML(x.fig) : ''}</div>
    ${q.t === 'open' || q.t === 'fill' ? (q.t === 'open' && calcOk(z.subject.id) && !L ? `<div class="calc-row">${calcBtn()}</div>${calcPane({})}` : '') : scratchHTML('q' + z.i + ':' + q.id, z.subject.id, true)}
    ${calcOk(z.subject.id) && q.t !== 'open' && q.t !== 'fill' ? calcPane({ target: q.t === 'num' && !L }) : ''}
    ${typed ? (L ? (LUMO ? `<div class="checkbar cb-inline"><div class="cb-in">${nextBtn}</div></div>${tFb}` : tFb) : typedBody(z, q)) : `
    ${L && !LUMO ? '' : quizClue(z)}
    <div class="answers n${q.answers.length} ${q.answers.some(a => a.length > 60) ? 'long' : ''}" role="radiogroup" aria-label="Vastausvaihtoehdot">${q.answers.map((a, i) => {
      const hid = z.hidden.includes(i); let cls = '';
      if (L) cls = i === q.correct ? 'right' : i === L.choice ? 'wrong' : 'dim';
      else if (sel === i) cls = 'sel';
      return `<button class="ans ${cls} ${hid ? 'hid' : ''}" role="radio" aria-checked="${!L && sel === i}" data-act="pick" data-i="${i}" ${L || hid ? 'disabled' : ''}><kbd>${keys[i]}</kbd><span>${mx(a)}</span>${L && i === q.correct ? ic('check', 20) : L && i === L.choice ? ic('x', 20) : ''}</button>`;
    }).join('')}</div>
    ${L ? (LUMO ? lumoPost : '') : quizTools(z)}
    ${LUMO && !L ? checkBar : ''}`}
  </main>
  ${LUMO || typed ? '' : L ? feedback : checkBar}`;
}
function results() {
  const R = ui.result, z = ui.quiz; if (!R) return home();
  const sm = R.sum, acc = sm.accuracy;
  const head = acc >= 90 ? 'Erinomaista!' : acc >= 70 ? 'Hyvää työtä!' : acc >= 40 ? 'Hyvä alku' : 'Kertaa vielä hetki';
  const ch = ui.challenge;
  return `<a href="#" class="back" data-go="subject" data-s="${z.subject.id}">${ic('arrowLeft', 16)}${esc(z.subject.name)}</a>
  <section class="res-hero">
    <div class="donut" style="--p:${acc}"><b>${acc}%</b><span>oikein</span></div>
    <div class="grow"><p class="eyebrow">${esc(z.label)}</p><h1>${head}</h1>
      <p class="score-line"><b id="rs">0</b> pistettä ${R.isPb ? `<span class="pill good">${ic('star', 14)}Uusi ennätys</span>` : `<span class="muted sm">· ennätys ${fmt(R.prevPb)}</span>`}</p>
      ${ch ? `<p class="pill ${sm.score > ch.target ? 'good' : 'warn'}">${sm.score > ch.target ? `Voitit ${esc(OP.firstName(ch.from))}n haasteen!` : `${esc(OP.firstName(ch.from))}n tulos ${fmt(ch.target)} p jäi voittamatta`}</p>` : ''}</div>
  </section>
  <div class="stats">
    <div><span class="muted sm">Oikein</span><b>${sm.correct}/${sm.total}</b></div>
    <div><span class="muted sm">Korjatut virheet</span><b>${sm.wrong ? `${sm.fixed}/${sm.wrong}` : '–'}</b></div>
    <div><span class="muted sm">Paras putki</span><b>${sm.best}</b></div>
    <div><span class="muted sm">Keskim. aika</span><b>${OP.secs(sm.avgTime)}</b></div>
  </div>
  <div class="grid-2">
    <section class="card"><h2>Kertaus</h2><div class="review">${sm.log.map(l => { const q = z.questions[l.qi], tries = sm.all.filter(x => x.retry && x.origin === l.qi), fix = tries.find(x => x.correct), fixPts = tries.reduce((a, x) => a + x.pts, 0);
      return `<details class="rv ${l.correct ? 'ok' : fix ? 'fixed' : 'no'}"><summary><span class="rv-ic">${l.correct ? ic('check', 16) : fix ? ic('refresh', 16) : ic('x', 16)}</span><span class="grow">${qShort(q.q)}</span><span class="muted sm">${l.correct ? '+' + l.pts : fix ? `korjattu ${tries.length}. uusinnalla · +${fixPts}` : '0'}</span></summary>
      ${l.choice === -2 ? `<p>${q.t === 'open' ? `Itsearvio ${Math.round(l.share * 100)} % kriteereistä · <span class="muted">itsearvioitu, ei automaattisesti tarkistettu</span>` : `Vastauksesi: <b>${esc(l.input) || '–'}</b>${l.correct ? (l.attempt > 1 ? ' (toisella yrityksellä)' : '') : ` · Oikein: <b>${mx(answerText(q))}</b>`}`}</p>${q.t === 'open' ? '' : stepsHTML(q, false)}`
        : `<p>${l.choice >= 0 ? `Ensimmäinen vastaus: <b>${mx(q.answers[l.choice])}</b>` : 'Aika loppui'}${l.correct ? '' : ` · Oikein: <b>${mx(q.answers[q.correct])}</b>`}</p>`}<p class="muted">${mx(q.e)}</p></details>`; }).join('')}</div></section>
    <aside class="stack">
      <section class="card rewards"><h2>Palkinnot</h2>
        <div class="rw"><span class="rw-ic xp">XP</span><b>+${R.xp} XP</b>${R.boosted ? '<span class="pill">Tupla-XP</span>' : ''}${R.event && R.event.xp > 1 ? `<span class="pill ev-pill">${multTxt(R.event.xp)} XP</span>` : ''}</div>
        <div class="rw"><span class="rw-ic">${coinIc(18)}</span><b>+${R.coins + (R.levelCoins || 0)} kolikkoa</b>${R.event && R.event.coins > 1 ? `<span class="pill ev-pill">${multTxt(R.event.coins)} kolikot</span>` : ''}</div>
        <div class="lvl-box ${R.leveled ? 'up' : ''}"><div class="row between"><b>${R.leveled ? `Taso ${R.after.level} saavutettu!` : `Taso ${R.after.level}`}</b><span class="muted sm">${R.after.into}/${R.after.need} XP</span></div>${bar(R.after.pct)}</div>
        ${R.energyBack ? `<div class="rw">${ic('zap', 18)}<span><b>Energia palautettu</b><span class="muted sm">Täydet pisteet: tämä visa oli ilmainen</span></span></div>` : ''}
        ${z.opts.mock ? `<div class="rw yo-grade"><span class="yo-g">${OP.yoGrade(acc)}</span><span><b>YO-arvio: ${OP.yoGrade(acc)}</b><span class="muted sm">Suuntaa antava arvio osuvuudesta, ei virallinen arvosana</span></span></div>` : ''}
        ${R.newAch.map(a => `<div class="rw ach">${ic('award', 18)}<span><b>${esc(a.name)}</b><span class="muted sm">${esc(a.desc)}</span></span></div>`).join('')}
        ${R.dailyNew.map(c => `<div class="rw">${ic('target', 18)}<span>Päivän haaste valmis: <b>${esc(c.title)}</b></span></div>`).join('')}
        ${CLEAN ? '' : !R.bonusClaimed && OP.adsLeft(store) ? `<button class="btn block" data-act="double">${ic('tv', 16)}Tuplaa kolikot: katso mainos (+${R.coins})</button>` : R.bonusClaimed ? `<p class="pill good">Bonuskolikot lunastettu</p>` : ''}
      </section>
      ${nativeAd(z.subject.id, 'results')}
      <div class="row wrap"><button class="btn primary" data-act="retry">${ic('refresh', 16)}Uusi yritys</button>${z.chapter ? `<button class="btn" data-act="cards" data-ch="${z.chapter.id}">${ic('layers', 16)}Kertaa korteilla</button>` : ''}<button class="btn ghost" data-go="home">Etusivulle</button></div>
    </aside>
  </div>`;
}
function cardsView() {
  const C = ui.cards; if (!C) return home();
  const ch = OP.chapter(C.ch);
  if (C.i >= C.list.length) return `<header class="qbar"><button class="icon-btn" data-act="quitCards" aria-label="Sulje">${ic('x', 20)}</button><span class="qmeta">${esc(ch.name)}</span></header>
    <main class="qwrap center"><div class="qcard done-card"><h1>Kierros valmis</h1><p class="lead">Osasit ${C.known.length}/${C.list.length} korttia.</p>
    <div class="row center"><button class="btn primary lg" data-act="setup" data-ch="${ch.id}">${ic('play', 16)}Testaa visalla</button><button class="btn lg" data-act="cards" data-ch="${ch.id}">${ic('refresh', 16)}Uusi kierros</button></div></div></main>`;
  const q = C.list[C.i];
  return `<header class="qbar"><button class="icon-btn" data-act="quitCards" aria-label="Sulje">${ic('x', 20)}</button>
    <div class="qprog">${C.list.map((_, i) => `<i class="${i < C.i ? 'ok' : i === C.i ? 'cur' : ''}"></i>`).join('')}</div><span class="qmeta">${C.i + 1}/${C.list.length}</span></header>
  <main class="qwrap center">
    <button class="flip ${C.flipped ? 'on' : ''}" data-act="flip" aria-label="Käännä kortti">
      <span class="face fc-front"><span class="eyebrow">${esc(ch.name)}</span><b>${qText(q.q)}</b><span class="muted sm">${ic('rotate', 14)} Käännä napauttamalla tai välilyönnillä</span></span>
      <span class="face fc-back"><span class="eyebrow">Vastaus</span><b>${mx(q.a[q.c])}</b><span class="exp">${mx(q.e)}</span></span></button>
    <div class="row center">${C.flipped ? `<button class="btn lg bad-soft" data-act="cardNext" data-k="0">Kertaa vielä</button><button class="btn lg good" data-act="cardNext" data-k="1">${ic('check', 16)}Osaan</button>` : `<button class="btn lg primary" data-act="flip">Näytä vastaus</button>`}</div>
  </main>`;
}
/* friends board (2026-12-09): accepted friends from friend_list, with their numbers from the leaderboard rows
   (matched by nickname). A friend missing there (nothing answered yet, or hidden from the boards) shows with zeros. */
const frBoardOn = () => frOk() && FR.on;
function friendPop() {
  const by = new Map(OP.population().map(p => [frKey(p.name), p]));
  return (FR.list || []).filter(f => f.rel === 'friend').map(f => by.get(frKey(f.nickname)) || { name: f.nickname, school: null, city: '',
    level: OP.levelInfo(f.xp || 0).level, tasksWeek: 0, tasksAll: 0, streak: 0, scoreWeek: 0, scoreAll: 0, challenge: 0,
    cos: f.cos && typeof f.cos === 'object' ? Object.assign({}, f.cos, { streak: f.streak || 0 }) : null });
}
function board() {
  const fon = frBoardOn(), metric = ui.bmetric || 'tasksWeek', sc = mySchool(), M = OP.METRICS[metric];
  /* 'other' (2026-12-14): another school's board, opened from Lukioiden kärki or its search; no own row there */
  const osc = ui.bscope === 'other' && ui.bSchool && ui.bSchool !== (sc && sc.id) ? OP.school(ui.bSchool) : null;
  const scope = osc ? 'other' : ui.bscope === 'other' || (ui.bscope === 'friends' && !fon) ? 'school' : ui.bscope || 'school';
  if (fon && Date.now() - (FR.boardTry || 0) > 20000) { FR.boardTry = Date.now(); frLoad(); } /* throttled: frLoad refreshes the page */
  const fpop = fon && FR.list ? friendPop() : null, nfr = fpop ? fpop.length : 0;
  const rows = osc ? OP.population().filter(p => p.school === osc.id).map(r => Object.assign({}, r, { value: r[metric] || 0 })).sort((a, b) => b.value - a.value).map((r, i) => Object.assign(r, { rank: i + 1 }))
    : OP.schoolBoard(store, scope, metric, fpop), me = rows.find(r => r.me);
  const other = OP.schoolBoard(store, scope === 'school' ? 'all' : 'school', metric).find(r => r.me);
  const wide = scope === 'all' || scope === 'friends', cols = wide ? 4 : 3;
  const schools = OP.schoolRanking(store), mySc = schools.find(r => r.school.id === (sc && sc.id)), oRank = osc && schools.find(r => r.school.id === osc.id);
  const row = r => `<tr class="${r.me ? 'me' : ''}"><td class="rk ${r.rank <= 3 ? 'top' + r.rank : ''}">${r.rank}</td>
    <td class="has-ban">${rowBanner(r)}${whoOpen(r)}${r.me ? avatar(30) : rowAvatar(r, 30)}<span>${r.me ? `<b>${nameFx(r.name, S().equipped.effect)} (sinä)${myStaff()}</b>${rowTags(titleInfo(S().equipped.title), r.level)}` : `<b>${rowName(r)}</b>${rowTags((rowCos(r) || {}).title, r.level)}`}</span>${whoClose(r)}${rowFlag(r)}</td>
    ${wide ? `<td class="hide-sm muted sm">${esc((OP.school(r.school) || {}).name || '')}</td>` : ''}
    <td class="r"><b>${metric === 'streak' ? `${fmt(r.value)}🔥` : fmt(r.value)}</b><span class="muted xs"> ${metric === 'streak' ? '' : M.unit}</span></td></tr>`;
  const frEmpty = scope === 'friends' && !nfr;
  const table = scope === 'friends' && !fpop ? `<section class="card"><p class="muted sm">${FR.err ? esc(FR.err) : '<span class="spinner sm"></span> Ladataan kavereita…'}</p></section>`
    : frEmpty ? `<section class="card fb-empty">${ic('users', 28)}<h2>Ei vielä kavereita</h2><p class="muted sm">Lisää kavereita, niin näet täällä, miten pärjäät heitä vastaan. Kaverin voi lisätä nimimerkillä tai hänen profiilistaan.</p><button class="btn primary" data-act="frToggle">${ic('plus', 16)}Lisää kaveri</button></section>`
    : `<section class="card flush"><table class="table"><thead><tr><th>#</th><th>${scope === 'friends' ? 'Kaveri' : 'Opiskelija'}</th>${wide ? '<th class="hide-sm">Lukio</th>' : ''}<th class="r">${M.short}</th></tr></thead><tbody>
      ${rows.slice(0, scope === 'school' || scope === 'all' ? 15 : 50).map((r, i) => row(r) + (i === 7 && scope !== 'friends' && !premium() ? `<tr class="ad-row"><td colspan="${cols}">${nativeAd(null, 'board', 'flat')}</td></tr>` : '')).join('')}
      ${me && me.rank > (scope === 'friends' ? 50 : 15) ? `<tr class="gap"><td colspan="${cols}">…</td></tr>${row(me)}` : ''}${!rows.length ? `<tr><td colspan="${cols}" class="muted sm">Tästä lukiosta ei ole vielä ketään tulostaululla.</td></tr>` : ''}</tbody></table></section>`;
  return `<div class="page-h"><div><p class="eyebrow">Tulostaulu</p><h1>${osc ? esc(osc.name) : scope === 'school' ? esc(sc ? sc.name : 'Oma lukio') : scope === 'friends' ? 'Kaverit' : 'Koko Suomi'}</h1>
    <p class="lead">${osc ? `${esc(osc.city)} · ${rows.length} ${rows.length === 1 ? 'opiskelija' : 'opiskelijaa'}${oRank && oRank.students ? ` · lukioiden kärjessä #${oRank.rank}` : ''} · ${M.name.toLowerCase()}` : frEmpty || (scope === 'friends' && !fpop) ? `Vertaa tuloksiasi kavereihisi · ${M.name.toLowerCase()}` : `Olet sijalla <b>${me.rank}</b> / ${rows.length} · ${M.name.toLowerCase()}${scope === 'school' ? ` · koko Suomessa #${other.rank}` : ` · lukiossasi #${other.rank}`}`}</p></div>
    <a href="#" class="btn wk-link" data-go="weekly">${ic('target', 16)}Viikkohaaste${weekPending().length ? ` <i class="ib-badge in">${weekPending().length}</i>` : ''}</a></div>
  <div class="scope-toggle ${fon ? 'three' : ''}" role="tablist">
    <button class="${scope === 'school' ? 'on' : ''}" data-act="bscope" data-k="school">${ic('home', 18)}<span><b>Oma lukio</b><span class="xs">${esc(sc ? sc.name : '')}</span></span></button>
    <button class="${scope === 'all' ? 'on' : ''}" data-act="bscope" data-k="all">${ic('globe', 18)}<span><b>Koko Suomi</b><span class="xs">${OP.population().length + 1} opiskelijaa · ${OP.SCHOOLS.length} lukiota</span></span></button>
    ${fon ? `<button class="${scope === 'friends' ? 'on' : ''}" data-act="bscope" data-k="friends">${ic('users', 18)}<span><b>Kaverit</b><span class="xs">${fpop ? `${nfr} ${nfr === 1 ? 'kaveri' : 'kaveria'}` : 'Ladataan…'}</span></span></button>` : ''}</div>
  ${osc ? `<div class="other-sc" role="status">${ic('search', 18)}<span class="grow">Katselet lukion <b>${esc(osc.name)}</b> tulostaulua.</span><button type="button" class="btn primary" data-act="bscope" data-k="school">${ic('home', 16)}Takaisin omaan lukioon</button></div>` : ''}
  <div class="filters">${Object.entries(OP.METRICS).map(([k, m]) => `<button class="fchip ${metric === k ? 'on' : ''}" data-act="bmetric" data-k="${k}">${m.name}</button>`).join('')}</div>
  <div class="grid-2">
    ${table}
    <aside class="stack">
      <section class="card"><h2>Sijoituksesi</h2><div class="my-ranks">${Object.entries(OP.METRICS).map(([k, m]) => { const a = OP.schoolBoard(store, 'school', k).find(r => r.me), b = OP.schoolBoard(store, 'all', k).find(r => r.me), f = nfr && OP.schoolBoard(store, 'friends', k, fpop).find(r => r.me);
        return `<button class="mr-row ${metric === k ? 'on' : ''}" data-act="bmetric" data-k="${k}"><span class="grow">${m.name}</span><span class="mr-v"><b>#${a.rank}</b><span class="muted xs">lukio</span></span><span class="mr-v"><b>#${b.rank}</b><span class="muted xs">Suomi</span></span>${f ? `<span class="mr-v"><b>#${f.rank}</b><span class="muted xs">kaverit</span></span>` : ''}</button>`; }).join('')}</div></section>
      <section class="card"><div class="sec-h"><h2>Lukioiden kärki</h2><span class="muted xs">tehtävää / opiskelija tällä viikolla · ${schools.length} lukiota</span></div>
        <label class="search sr-search">${ic('search', 16)}<input id="sr-q" type="search" placeholder="Etsi lukion sijoitus" autocomplete="off" value="${esc(ui.srQ || '')}"></label>
        <ol class="school-rank" id="sr-hits">${srHits(schools, sc)}</ol>
        <ol class="school-rank sr-top" ${ui.srQ ? 'hidden' : ''}>${schools.slice(0, 5).map(r => `<li class="pick ${sc && r.school.id === sc.id ? 'me' : ''}"><button type="button" class="sr-pick" data-act="bSchool" data-id="${r.school.id}"><span class="rk">${r.rank}</span><span class="grow"><b>${esc(r.school.name)}</b><span class="muted xs">${esc(r.school.city)} · ${r.students} ${r.students === 1 ? 'opiskelija' : 'opiskelijaa'}</span></span><b>${r.avg}</b></button></li>`).join('')}
        ${mySc && mySc.rank > 5 ? `<li class="gap">…</li><li class="pick me"><button type="button" class="sr-pick" data-act="bSchool" data-id="${mySc.school.id}"><span class="rk">${mySc.rank}</span><span class="grow"><b>${esc(mySc.school.name)}</b><span class="muted xs">Lukiosi</span></span><b>${mySc.avg}</b></button></li>` : ''}</ol>
        <p class="muted xs">Avaa lukion tulostaulu napauttamalla sitä.</p></section>
      ${(() => { const pbs = Object.entries(S().pb).map(([k, v]) => ({ ch: OP.chapter(k) || null, k, v })).filter(x => x.ch).sort((a, b) => b.v - a.v).slice(0, 5);
        return `<section class="card"><h2>Omat ennätykset</h2><ul class="pbs">${pbs.map(x => `<li>${code(x.ch.subject)}<span class="grow">${esc(x.ch.name)}</span><b>${fmt(x.v)}</b><button class="icon-btn sm" data-act="setup" data-ch="${x.k}" aria-label="Pelaa uudelleen">${ic('play', 14)}</button></li>`).join('')}</ul></section>`; })()}
    </aside>
  </div>`;
}
const trow = r => `<tr class="${r.me ? 'me' : ''}"><td class="rk ${r.rank <= 3 ? 'top' + r.rank : ''}">${r.rank}</td><td><span class="who">${r.me ? avatar(30) : pAvatar(r.name, 30)}<span>${r.me ? `<b>${nameFx(r.name, S().equipped.effect)} (sinä)${myStaff()}</b>${titleChip(titleInfo(S().equipped.title), 'sm')}` : `<b>${esc(r.name)}${staffChip(r.admin)}</b>${r.title ? `<span class="muted xs">${esc(r.title)}</span>` : ''}`}</span></span></td><td class="hide-sm muted">${esc(r.city)}</td><td class="r"><b>${fmt(r.score)}</b></td></tr>`;
const SLOTS = [['title', 'Titteli', 'award'], ['banner', 'Banneri', 'layers'], ['effect', 'Nimitehoste', 'sparkle'], ['color', 'Väri', 'user'], ['frame', 'Kehys', 'target']];
/* nickname (accounts only): shown everywhere instead of the real name; rules are enforced by the server */
function nickCard() {
  const n = OP.auth.nickInfo(); if (!n) return '';
  const locked = !!n.nextAt, poor = !n.free && S().coins < n.price;
  return `<section class="card nick-card" id="sec-nick"><h2>Nimimerkki</h2>
    <p class="muted sm">Muut näkevät sinut vain nimimerkilläsi. Älä käytä oikeaa nimeäsi tai muita tietoja, joista sinut voi tunnistaa.</p>
    <div class="nick-row"><input id="nickIn" maxlength="20" autocomplete="off" spellcheck="false" value="${esc(n.nickname)}" ${locked ? 'disabled' : ''} aria-label="Uusi nimimerkki">
      <button class="btn ${locked || poor ? '' : 'primary'}" data-act="nickSave" ${locked || poor || ui.nickBusy ? 'disabled' : ''}>${n.free ? 'Vaihda (ilmainen)' : `${coinIc(14)}${fmt(n.price)}`}</button></div>
    <p class="muted xs">${locked ? `Seuraava vaihto onnistuu ${new Date(n.nextAt).toLocaleDateString('fi-FI')}.` : n.beta ? 'Beta-testaajana voit vaihtaa nimimerkkiä ilmaiseksi niin usein kuin haluat.' : n.free ? 'Ensimmäinen vaihto on ilmainen. Sen jälkeen vaihto maksaa 1 000 kolikkoa, ja nimimerkin voi vaihtaa kerran 30 päivässä.' : poor ? `Vaihto maksaa ${fmt(n.price)} kolikkoa, sinulla on ${fmt(S().coins)}.` : 'Vaihto maksaa 1 000 kolikkoa, ja nimimerkin voi vaihtaa kerran 30 päivässä.'} 3–20 merkkiä: kirjaimia, numeroita ja _ . -</p></section>`;
}
/* teacher groups (2026-12-23, 20261223200000_teacher_classes.sql): ui.cls = my_classes(), { off } = migration not run,
   { error } = could not load; ui.clsAsk = { code, name, teacher, school, member, label, sending } = the open join sheet */
const loadClasses = () => OP.auth.rpc('my_classes').catch(e => e.status === 404 ? { off: true } : { error: true, view: app.view }).then(r => {
  if (r.error && ui.cls && ui.cls.classes) return; /* a failed update keeps what was already loaded */
  const same = JSON.stringify(r) === JSON.stringify(ui.cls); ui.cls = r; if (!same && !inPlay()) app.refresh(); });
/* a task from the teacher (chapter = one id or several of one course, comma-separated): different questions of the chapters whose latest answer is newer than the task. The server counts
   the same way for the teacher (class_task_done), in whole minutes, so change both together */
const minutes = (t, f) => f((t - Date.UTC(2025, 0, 1)) / 60000);
const classDone = t => { const from = minutes(Date.parse(t.at), Math.floor), qs = qSeen(); return Math.min(t.target, Object.keys(qs).filter(id => t.chapter.split(',').includes(id.slice(0, id.lastIndexOf('.'))) && minutes(+qs[id].t || 0, Math.round) >= from).length); };
const chsName = chs => chs.length === 1 ? chs[0].name : chs.length === chs[0].course.chapters.length ? 'Koko kurssi' : `${chs.length} lukua`;
/* unfinished ones stay for two weeks after the due date, finished ones until it. Without a due date (2026-12-29) an unfinished
   one stays until the teacher deletes it and a finished one for two weeks after it was given; they come last */
const classTasks = () => { const ago = Date.now() - 14 * 864e5, old = OP.dayKey(new Date(ago)), end = t => t.due || '9999';
  return clsList().flatMap(c => (c.tasks || []).map(t => ({ ...t, group: c.name, chs: t.chapter.split(',').map(OP.chapter).filter(Boolean), done: classDone(t) }))).filter(t => t.chs.length && (t.due ? t.due >= (t.done >= t.target ? OP.today() : old) : t.done < t.target || Date.parse(t.at) > ago)).sort((a, b) => (end(a) < end(b) ? -1 : end(a) > end(b) ? 1 : a.id - b.id)); };
function tasksCard() {
  const T = store.account ? classTasks() : []; if (!T.length) return '';
  return `<section class="card cls-tasks" id="sec-tasks"><h2>${ic('cap', 20)} Tehtävät opettajalta</h2>${T.map(t => { const ok = t.done >= t.target, late = !ok && t.due && t.due < OP.today();
    return `<div class="ch-row">${code(t.chs[0].subject)}<div class="grow"><b>${esc(chsName(t.chs))}</b><span class="muted sm">${esc(t.chs[0].course.code)} · ${esc(t.group)} · ${t.due ? `${late ? 'määräpäivä oli' : 'viimeistään'} ${new Date(t.due + 'T12:00').toLocaleDateString('fi-FI')}` : 'ei määräpäivää'} · ${t.done}/${t.target} kysymystä</span></div>
      ${ok ? `<span class="pill good">Valmis</span>` : `<button class="btn sm primary" data-act="taskStart" data-ch="${esc(t.chs.map(c => c.id).join(','))}" data-n="${t.target - t.done}">${ic('play', 14)}Harjoittele</button>`}</div>`; }).join('')}</section>`;
}
/* the answer, or null after telling the user what went wrong */
const clsCall = async (fn, args) => {
  const r = await OP.auth.rpc(fn, args).catch(() => null);
  if (r && r.ok) return r;
  OP.toast(esc((r && r.error) || 'Palvelimeen ei saatu yhteyttä. Yritä hetken päästä uudelleen.'), 'bad'); return null;
};
/* Pro may have changed: also the daily limit of the AI check is asked again */
const licReload = () => OP.auth.loadProfile().catch(() => {}).then(() => { ui.esStat = undefined; app.refresh(); });
const clsWho = c => [c.teacher, (OP.school(c.school) || {}).name].filter(Boolean).map(esc).join(' · ');
function classCard() {
  const r = ui.cls; if (!r || r.off) return '';
  if (r.error) return `<section class="card"><h2>Ryhmät</h2><p class="muted sm">Ryhmiä ei saatu ladattua. Yritä hetken päästä uudelleen.</p></section>`;
  return `<section class="card ref-card" id="sec-cls"><h2>${ic('users', 20)} Ryhmät</h2>
    ${r.classes.length ? `<div>${r.classes.map(c => `<div class="wt-row"><b>${esc(c.name)}</b><span class="muted sm">${clsWho(c)}</span>
      <span class="muted xs">${c.label ? `Nimesi opettajalle: ${esc(c.label)}` : 'Opettaja näkee sinut nimimerkilläsi.'}</span>
      ${(c.messages || []).length ? `<details><summary class="sm">Opettajan viestit (${c.messages.length})</summary>${c.messages.map(m => `<p class="ib-txt sm"><span class="muted xs">${new Date(m.at).toLocaleDateString('fi-FI')}</span> ${esc(m.body)}</p>`).join('')}</details>` : ''}
      <div><button class="btn sm" data-act="clsLeave" data-id="${esc(c.id)}" aria-label="Poistu ryhmästä ${esc(c.name)}">Poistu ryhmästä</button></div></div>`).join('')}</div>` : ''}
    <div class="ref-redeem"><label class="muted sm" for="cls-code">Saitko opettajaltasi ryhmäkoodin? Näet ennen liittymistä, mitä opettaja näkee.</label>
      <div class="ref-link"><input class="input" id="cls-code" maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="KOODI" value="${esc(ui.clsCode || '')}"><button class="btn" data-act="clsPreview" ${ui.clsBusy ? 'disabled' : ''}>Jatka</button></div></div></section>`;
}
function classSheet() {
  const C = ui.clsAsk; if (!C || app.view !== 'profile') return '';
  return `<div class="scrim" data-act="clsClose"></div><div class="sheet cls-sheet" role="dialog" aria-modal="true" aria-labelledby="cls-t">
    <div class="sheet-h"><div><h2 id="cls-t">${esc(C.name)}</h2><p class="muted sm">${clsWho(C)}</p></div><button class="icon-btn" data-act="clsClose" aria-label="Sulje">${ic('x', 20)}</button></div>
    ${C.member ? `<p>Olet jo tässä ryhmässä.</p><button class="btn primary block" data-act="clsClose">Selvä</button></div>` : `<label class="lbl" for="cls-label">Nimi opettajalle <span class="muted xs">(vapaaehtoinen)</span></label>
    <input id="cls-label" class="input" maxlength="40" autocomplete="off" value="${esc(C.label)}" aria-describedby="cls-lh">
    <p class="muted xs" id="cls-lh">Auttaa opettajaa tunnistamaan sinut. Näkyy opettajalle, ei muille käyttäjille.</p>
    <h3 class="ch-sub">Opettaja näkee</h3>
    <ul class="en-free">${['Nimimerkkisi, yllä antamasi nimen ja liittymispäiväsi', 'Päivän, jona viimeksi harjoittelit', 'Vastaustesi määrän tällä viikolla, 30 viime päivältä ja yhteensä', 'Oikeiden vastausten osuuden',
      'Luvuittain, moneenko kysymykseen olet vastannut ja moniko niistä meni viimeksi oikein', 'Montako kysymystä olet tehnyt hänen antamistaan tehtävistä'].map(t => `<li>${ic('check', 15)}${t}</li>`).join('')}</ul>
    <p class="sm"><b>Tiedot sisältävät myös harjoittelun ennen ryhmään liittymistä.</b></p>
    <p class="sm">Opettaja ei näe sähköpostiasi, kirjoittamiasi vastauksia, kavereitasi eikä kolikoitasi.</p>
    <p class="muted sm">Liittyminen on vapaaehtoista. Voit poistua ryhmästä milloin tahansa profiilistasi, eikä opettaja sen jälkeen näe tietojasi.</p>
    <div class="row between wrap"><button class="btn ghost" data-act="clsClose" ${C.sending ? 'disabled' : ''}>Peruuta</button><button class="btn primary" data-act="clsJoin" ${C.sending ? 'disabled' : ''}>${ic('check', 16)}${C.sending ? 'Liitytään…' : 'Liity ryhmään'}</button></div></div>`}`;
}
/* the profile page has three tabs (2026-12-10): the profile itself, Ilmoitukset (inbox) and Tilastot */
const PTABS = [['main', 'user', 'Profiili'], ['inbox', 'bell', 'Ilmoitukset'], ['stats', 'chart', 'Tilastot']];
function profile(p = {}) {
  const t = PTABS.some(x => x[0] === p.tab) ? p.tab : 'main';
  const tabs = `<div class="ptabs" role="tablist" aria-label="Profiilin osiot">${PTABS.map(([k, i, l]) => `<button class="ptab ${t === k ? 'on' : ''}" role="tab" aria-selected="${t === k}" data-go="profile" data-tab="${k}">${ic(i, 20)}<span>${l}</span>${k === 'inbox' && inboxNew() ? `<i class="ib-badge in">${inboxNew()}</i>` : ''}</button>`).join('')}</div>`;
  if (t === 'inbox') return tabs + inboxPage();
  if (t === 'stats') return tabs + statsPage();
  return tabs + profileMain();
}
function profileMain() {
  const s = S(), acc = OP.pct(s.stats.correct, s.stats.answered), tab = ui.ptab || 'title';
  const n = s.dayStreak, st = OP.streakTier(n);
  const owned = s.owned.map(OP.item).filter(it => it && it.type === tab);
  const locked = OP.SHOP.filter(it => it.type === tab && !it.src && !OP.owns(store, it.id)).sort((a, b) => a.price - b.price).slice(0, 6);
  /* titles: chip on top (wraps instead of clipping); the name is not repeated when the chip already shows it */
  const opt = (id, label, pv, on, sub) => { const col = tab === 'title' && id, same = col && pv.includes('>' + esc(label) + '<');
    return `<button class="slot-opt ${col ? 'col' : ''} ${on ? 'on' : ''}" data-act="equipSlot" data-slot="${tab}" data-id="${id}">${pv}<span class="so-txt">${same ? '' : `<b>${label}</b>`}${sub ? `<span class="muted xs">${sub}</span>` : ''}</span>${on ? ic('check', 16, 'so-check') : ''}</button>`; };
  const cur = s.equipped[tab] || '';
  let options = opt('', 'Ei mitään', '<span class="pv-none"></span>', !cur);
  if (tab === 'title') {
    options += opt('streak', 'Putkititteli', titleChip(titleInfo('streak'), 'sm'), cur === 'streak', 'Kasvaa putken mukana');
    options += (s.ext.earned || []).filter(id => titleInfo(id)).map(id => opt(id, titleInfo(id).text, titleChip(titleInfo(id), 'sm'), cur === id, 'Viikkohaasteesta')).join('');
  }
  options += owned.map(it => opt(it.id, it.name, itemPreview(it, 36), cur === it.id, it.src === 'level' ? `Tasopalkinto · taso ${it.at}` : it.src === 'streak' ? `Putkipalkinto · ${it.at} pv` : it.rarity)).join('');
  if (!CLEAN) options += OP.PRO_ITEMS.filter(it => it.type === tab).map(it => proOn() ? opt(it.id, it.name, itemPreview(it, 36), cur === it.id, `${ic('crown', 11)} Pro-etu`)
    : `<a href="#" class="slot-opt locked pro-lock ${tab === 'title' ? 'col' : ''}" data-go="pro">${itemPreview(it, 36)}<span class="so-txt">${tab === 'title' ? '' : `<b>${esc(it.name)}</b>`}<span class="muted xs">${ic('crown', 11)} Pro-etu · tilaa Pro</span></span>${ic('lock', 14, 'so-check')}</a>`).join('');
  return `${profileCard()}
  ${levelCard()}
  <div class="stats">
    <div><span class="muted sm">Visoja</span><b>${s.stats.quizzes}</b></div><div><span class="muted sm">Tarkkuus</span><b>${acc} %</b></div>
    <div><span class="muted sm">Kolikot</span><b>${fmt(s.coins)}</b></div><div><span class="muted sm">Kokoelma</span><b>${s.owned.length + (s.ext.earned || []).length + 1}</b></div>
  </div>
  <div class="grid-2">
    <div class="stack">
      <section class="card"><div class="sec-h"><h2>Muokkaa ulkoasua</h2><a href="#" class="link" data-go="shop">Kauppa ${ic('right', 16)}</a></div>
        <div class="filters">${SLOTS.map(([k, l, i]) => `<button class="fchip ${tab === k ? 'on' : ''}" data-act="ptab" data-k="${k}">${ic(i, 14)} ${l}</button>`).join('')}</div>
        <div class="slot-grid">${options}</div>
        ${locked.length ? `<h3 class="ch-sub">Kaupassa</h3><div class="slot-grid">${locked.map(it => `<button class="slot-opt locked" data-act="shopPreview" data-id="${it.id}">${itemPreview(it, 36)}<span class="so-txt"><b>${esc(it.name)}</b><span class="muted xs">${coinIc(11)} ${fmt(it.price)} · ${esc(it.rarity)}</span></span>${ic('lock', 14, 'so-check')}</button>`).join('')}</div>` : ''}</section>
      <section class="card" id="sec-streak"><div class="sec-h"><h2>Putki ja putkipalkinnot</h2><span class="muted sm">Kasvaa ja vaihtaa väriä mitä pidempi putki</span></div>
        <div class="tiers">${OP.STREAK_TIERS.map(t => `<div class="tier ${t.min <= n ? 'got' : ''} ${t === st || t.name === st.name ? 'cur' : ''}"><span class="tchip streak ${t.anim ? 'anim' : ''}" style="--tc:${t.color}">${t.min}🔥 ${t.name}</span><span class="muted xs">${t.min <= n ? 'Saavutettu' : `${t.min - n} päivää jäljellä`}</span></div>`).join('')}</div>
        <div class="rest-box">${ic('shield', 18)}<div><b>Viikonloput ja lomat ovat lepopäiviä</b><p class="muted sm">Putki ei katkea lauantaina, sunnuntaina eikä koulun lomilla, vaikka et opiskelisi. Jos opiskelet lepopäivänä, se kasvattaa putkea normaalisti.${mySchool() ? ` Talvilomasi määräytyy lukiosi mukaan (${OP.REGION_NAME[mySchool().region]}).` : ''}</p>
          <div class="rest-list">${OP.upcomingRest(S(), 4).map(h => `<span class="pill">${esc(h.name)} ${new Date(h.from + 'T12:00').toLocaleDateString('fi-FI', { day: 'numeric', month: 'numeric' })}${h.to !== h.from ? '–' + new Date(h.to + 'T12:00').toLocaleDateString('fi-FI', { day: 'numeric', month: 'numeric' }) : ''}</span>`).join('')}</div></div></div>
        ${streakRewards()}
        ${st.next ? `<div class="tier-next"><span class="muted sm">Seuraava taso <b>${st.next.name}</b> ${st.next.min} päivän kohdalla</span>${bar(Math.round(((n - st.min) / (st.next.min - st.min)) * 100))}</div>` : '<p class="muted sm">Korkein taso saavutettu.</p>'}</section>
      <section class="card"><h2>Aineiden hallinta</h2><div class="mastery">${OP.subjects.filter(x => s.mastery[x.id] > 0).sort((a, b) => s.mastery[b.id] - s.mastery[a.id]).map(x => `<a href="#" data-go="subject" data-s="${x.id}" class="m-row">${code(x)}<span class="grow">${esc(x.short)}</span>${bar(s.mastery[x.id])}<b>${s.mastery[x.id]} %</b></a>`).join('')}</div></section>
      <section class="card"><h2>Saavutukset <span class="muted sm">${Object.keys(s.ach).length}/${OP.ACH.length}</span></h2><div class="ach-grid">${OP.ACH.map(a => `<div class="badge ${s.ach[a.id] ? 'got' : ''}" title="${esc(a.desc)}"><span class="b-ic">${s.ach[a.id] ? ic('award', 22) : ic('lock', 18)}</span><b>${esc(a.name)}</b><span class="muted xs">${esc(a.desc)}</span></div>`).join('')}</div></section>
    </div>
    <aside class="stack">
      <section class="card"><div class="sec-h"><h2>Viikkohaastetittelit</h2><a href="#" class="link" data-go="weekly">Viikkohaaste ${ic('right', 16)}</a></div>
        ${(s.ext.earned || []).map(id => { const w = OP.WEEKLY.past.find(x => 'weekly:' + x.id === id); return w ? `<div class="wt-row">${titleChip(titleInfo(id))}<span class="muted xs">${esc(w.name)} · ${esc(w.result)}</span></div>` : ''; }).join('') || '<p class="muted sm">Ei vielä tittelejä. Viikkohaasteen kymmenen parasta ja jokainen vähintään 10 oikeaa vastannut saa tittelin.</p>'}</section>
      <section class="card"><h2>Apuvälineet</h2><p class="muted sm">50/50-vihjeitä ${s.inv.hint} · Tupla-XP ${s.inv.xpBoost} visaa · Putkisuojia ${s.inv.freeze || 0}</p><button class="btn block" data-go="shop">${ic('bag', 16)}Kauppaan</button></section>
      ${AGG ? adSettingsCard() : ''}
      ${CLEAN || LUMO ? '' : adReportCard()}
      <section class="card st-link"><h2>${ic('chart', 20)} Tilastot</h2><p class="muted sm">Oikeiden vastausten osuus ${pctOf(S().stats.correct, S().stats.answered)} %, ${fmt(S().stats.quizzes)} visaa. Katso aktiivisuus, aineet ja kerrattavat luvut.</p><button class="btn block primary" data-go="profile" data-tab="stats">${ic('chart', 16)}Avaa tilastot</button></section>
      ${LUMO ? themeCard() : ''}
      ${tourOn() ? `<section class="card tour-card"><h2>Opastus</h2><p class="muted sm">Käy Eduvian tärkeimmät osat läpi uudelleen, vaihe vaiheelta.</p><button class="btn block" data-act="tourStart">${ic('sparkle', 16)}Näytä opastus</button></section>` : ''}
      ${ACC() ? `${nickCard()}${classCard()}<section class="card acct"><h2>Tili</h2><p class="muted sm">Kirjautuneena: <b>${esc(ACC().email)}</b>${ACC().pro ? `<br>Eduvia Pro voimassa ${esc(new Date(ACC().proUntil).getFullYear() > 2090 ? 'toistaiseksi' : new Date(ACC().proUntil).toLocaleDateString('fi-FI') + ' asti')}` : ''}</p>
        ${ACC().admin ? `<a class="btn block" href="../admin/">${ic('shield', 16)}Ylläpito</a>` : ''}${ui.cls && ui.cls.teacher ? `<a class="btn block" href="../opettaja/">${ic('users', 16)}Opettajan näkymä</a>` : ''}<button class="btn block" data-act="logout">${ic('arrowRight', 16)}Kirjaudu ulos</button><p class="muted xs"><a href="../tietosuoja/" target="_blank" rel="noopener">Tietosuojaseloste</a> · <a href="../kayttoehdot/" target="_blank" rel="noopener">Käyttöehdot</a> · <a href="mailto:tuki@eduvia.fi">tuki@eduvia.fi</a></p></section>` : `<section class="card"><h2>Demo</h2><p class="muted sm">Palauta prototyypin esimerkkidata alkutilaan.</p><button class="btn block ${ui.resetArm ? 'danger' : ''}" data-act="reset">${ui.resetArm ? 'Vahvista: nollaa edistyminen' : 'Nollaa demo'}</button></section>`}
    </aside>
  </div>`;
}
/* shop purchases need two clicks: the first arms the button ("Vahvista osto"), the second within 4 s buys */
const BUY_ARM_MS = 4000;
const buyArmed = id => !!(ui.buyArm && ui.buyArm.id === id && Date.now() - ui.buyArm.t < BUY_ARM_MS);
const armBuy = id => { ui.buyArm = { id, t: Date.now() }; clearTimeout(armBuy.tm); armBuy.tm = setTimeout(() => { if (ui.buyArm && ui.buyArm.id === id) { ui.buyArm = null; app.refresh(); } }, BUY_ARM_MS); app.refresh(); };
const itemPreview = (it, s = 44) => it.type === 'frame' ? avatarRaw(Object.assign({ initials: OP.initials(S().name) }, frameCos(it)), s)
  : it.type === 'color' ? `<span class="pv-color av-c" style="--c:${it.color};--s:${s}px"></span>`
  : it.type === 'title' ? titleChip({ text: it.name, kind: 'shop', rar: it.rar || 'c' }, s > 40 ? '' : 'sm')
  : it.type === 'banner' ? `<span class="pv-banner ${it.anim ? 'anim' : ''} ${it.ratio ? 'art' : ''}" style="background:${it.bg};--s:${s}px${it.ratio ? `;aspect-ratio:${it.ratio}` : ''}${it.bsz ? `;--bsz:${it.bsz}` : ''}"></span>`
  : it.type === 'effect' ? `<span class="pv-fx" style="--s:${s}px">${nameFx(OP.firstName(S().name), it.id)}</span>`
  : `<span class="pv-boost" style="--s:${s}px">${ic(it.type === 'hint' ? 'bulb' : 'zap', s * 0.45)}</span>`;
function packCard(s, compact) {
  const own = ownsPack(s.id);
  return `<${compact ? 'article class="item pack"' : 'section class="pack-band"'} style="--sc:${s.color}">
    <span class="pack-badge">YO</span>
    <div class="grow"><b>${esc(s.short)}: YO-kertauspaketti</b><span class="muted sm">${own ? 'Omistat paketin. Harjoituskoe: 12 kysymystä koko aineesta, 30 s aikaraja, ei energiakulua.' : `Harjoituskokeet koko aineesta ilman energiarajaa, ${PACK_PRICE} kertamaksu.`}</span></div>
    ${own ? `<button class="btn sm primary" data-act="mock" data-s="${s.id}">${ic('play', 14)}Harjoituskoe</button>` : `<button class="btn sm" data-act="buyPack" data-s="${s.id}">Osta ${PACK_PRICE} (demo)</button>`}
  </${compact ? 'article' : 'section'}>`;
}
function adSettingsCard() {
  const e = S().ext, t = OP.adTargeting(store);
  const age = { adult: '18 tai yli', minor: 'Alle 18', unknown: 'Ei kerrottu' }[e.age] || 'Ei kysytty';
  return `<section class="card adset"><h2>Mainosasetukset</h2>
    <div class="row between"><span class="muted sm">Ikä</span><b>${age}</b></div>
    ${e.age === 'adult' ? `<div class="row between"><span class="muted sm">Kohdennetut mainokset</span><b>${e.adConsent === 'all' ? 'Sallittu' : 'Ei sallittu'}</b></div>` : ''}
    <p class="muted sm">${esc(t.reason)}</p>
    <div class="row wrap">${e.age === 'adult' ? `<button class="btn sm" data-act="consent" data-v="${e.adConsent === 'all' ? 'essential' : 'all'}">${e.adConsent === 'all' ? 'Peru kohdennus' : 'Salli kohdennus'}</button>` : ''}<button class="btn sm ghost" data-act="changeAge">Muuta ikätietoa</button></div></section>`;
}
function adReportCard() {
  const r = OP.adReport(store), E = OP.AD_ECPM, P = OP.AD_POLICY;
  const row = (l, k) => `<tr><td>${l}</td><td class="r">${r.today[k]}</td>${AGG ? `<td class="r">${r.ptoday[k]}</td>` : ''}<td class="r">${r.total[k]}</td><td class="r muted">${E[k]} €${AGG ? ` / ${(E[k] * OP.AD_TARGET_UPLIFT[k]).toFixed(2).replace('.', ',')} €` : ''}</td></tr>`;
  return `<section class="card adrep"><h2>Mainosraportti</h2><p class="muted sm">Mitä tämä käyttäjä tuottaisi. Hinnat per 1000 näyttöä ovat oletuksia, eivät markkinadataa.</p>
    <table class="table mini"><thead><tr><th>Muoto</th><th class="r">Tänään</th>${AGG ? '<th class="r">josta kohd.</th>' : ''}<th class="r">Yht.</th><th class="r">Hinta / 1000${AGG ? ' (yleinen / kohd.)' : ''}</th></tr></thead><tbody>
    ${row('Natiivikortit', 'display')}${row('Välimainokset', 'interstitial')}${row('Palkintomainokset', 'rewarded')}</tbody></table>
    ${AGG ? `<div class="row between"><span class="muted sm">Kohdennus: ${r.targeting.personalized ? 'päällä' : 'pois'}</span><b>+${r.targetingToday.toFixed(3).replace('.', ',')} € tänään</b></div>` : ''}
    <div class="row between"><span class="muted sm">Arvioitu mainostuotto tänään / yhteensä</span><b>${r.eurToday.toFixed(3).replace('.', ',')} € / ${r.eurTotal.toFixed(3).replace('.', ',')} €</b></div>
    <div class="row between"><span class="muted sm">Jos käyttäjä opiskelee näin 20 päivää kuussa</span><b>${(r.eurToday * 20).toFixed(2).replace('.', ',')} € / kk</b></div>
    ${AGG ? (() => { const n = Object.keys(S().ext.packs || {}).length; return `<div class="row between"><span class="muted sm">Myynti (demo): ${n} YO-pakettia${premium() ? ' + Pro' : ''}</span><b>${(n * 9.9 + (premium() ? 3.99 : 0)).toFixed(2).replace('.', ',')} €</b></div>`; })() : ''}
    <p class="muted xs">Säännöt: välimainos joka ${P.interstitialEvery}. visan jälkeen (max ${P.interstitialMaxPerDay}/pv, ohitettavissa ${P.interstitialSkipAfter} s jälkeen), palkintomainoksia ${P.rewardedPerDay}/pv, ei koskaan visan tai korttien aikana. Visoja tänään ${r.quizzes}, edellisestä välimainoksesta ${r.since}.</p></section>`;
}
const RAR_ORDER = { c: 0, r: 1, e: 2, l: 3, b: 4 }, RAR_NAME = { c: 'Tavallinen', r: 'Harvinainen', e: 'Eeppinen', l: 'Legendaarinen', b: 'Apuväline' };
function shop() {
  const s = S(), f = ui.shop === 'boost' ? 'tools' : ui.shop, left = OP.adsLeft(store);
  const types = { all: 'Kaikki', own: 'Omistetut', title: 'Tittelit', banner: 'Bannerit', effect: 'Tehosteet', color: 'Värit', frame: 'Kehykset', tools: 'Apuvälineet' };
  const COS = ['title', 'banner', 'effect', 'color', 'frame'], byRar = (a, b) => (RAR_ORDER[a.rar] ?? 0) - (RAR_ORDER[b.rar] ?? 0) || a.price - b.price || a.name.localeCompare(b.name, 'fi');
  /* "Omistetut" (2026-12-12): every cosmetic the student owns, also level/streak rewards that are not sold, plus Pro items while Pro is on; grouped by type */
  const owned = f !== 'own' ? [] : s.owned.map(OP.item).filter(it => it && COS.includes(it.type)).concat(proOn() ? OP.PRO_ITEMS.filter(it => !s.owned.includes(it.id)) : []);
  const items = f === 'own' ? owned : OP.SHOP.filter(it => !it.src).filter(it => f === 'all' ? true : f === 'tools' ? (it.type === 'hint' || it.type === 'boost') : it.type === f).sort(byRar);
  const pv = ui.preview && OP.item(ui.preview), over = pv && ['title', 'banner', 'effect', 'color', 'frame'].includes(pv.type) ? { [pv.type]: pv.id } : {};
  const srcTag = it => it.src === 'level' ? `Taso ${it.at}` : it.src === 'streak' ? `${it.at} pv putki` : it.src === 'pro' ? 'Pro-etu' : RAR_NAME[it.rar] || it.rarity;
  const card = it => { const own = OP.owns(store, it.id), on = s.equipped[it.type] === it.id, afford = s.coins >= it.price, isTool = it.type === 'hint' || it.type === 'boost';
    return `<article class="item r-${it.rar || 'c'} ${ui.preview === it.id ? 'previewing' : ''}">
      <button class="item-pv" data-act="shopPreview" data-id="${it.id}" aria-label="Esikatsele ${esc(it.name)}" ${isTool ? 'disabled' : ''}>${itemPreview(it, 56)}</button>
      <div class="row between"><b>${esc(it.name)}</b><span class="rar-tag">${f === 'own' ? srcTag(it) : RAR_NAME[it.rar] || it.rarity}</span></div><p class="muted sm">${esc(it.desc)}</p>
      ${it.src === 'pro' && !own ? `<button class="btn sm block ${on ? 'good' : ''}" data-act="equipSlot" data-slot="${it.type}" data-id="${on ? '' : it.id}">${on ? ic('check', 14) + 'Käytössä' : 'Ota käyttöön'}</button>` : own && !isTool ? `<button class="btn sm block ${on ? 'good' : ''}" data-act="equip" data-id="${it.id}">${on ? ic('check', 14) + 'Käytössä' : 'Ota käyttöön'}</button>` : (buyArmed(it.id) ? `<button class="btn sm block primary buy-arm" data-act="buy" data-id="${it.id}">${ic('check', 14)}Vahvista osto</button>`
        : `<button class="btn sm block ${afford ? 'primary' : ''}" data-act="buy" data-id="${it.id}">${coinIc(14)}${fmt(it.price)}${afford ? '' : ` · puuttuu ${fmt(it.price - s.coins)}`}</button>`)}</article>`; };
  const groups = f === 'own' ? COS.map(t => [`${types[t]} · ${items.filter(it => it.type === t).length}`, items.filter(it => it.type === t).sort(byRar)]).filter(g => g[1].length)
    : f === 'all' || f === 'tools' ? [[null, items]] : ['c', 'r', 'e', 'l'].map(r => [RAR_NAME[r], items.filter(it => (it.rar || 'c') === r)]).filter(g => g[1].length);
  return `<div class="page-h"><div><p class="eyebrow">Kolikkokauppa</p><h1>Kauppa</h1><p class="lead">Käytä voittamasi kolikot profiiliisi. Saldo: <b>${coinIc(16)} ${fmt(s.coins)}</b></p></div>
    ${CLEAN ? '' : `<button class="btn" data-act="ad" ${left ? '' : 'disabled'}>${ic('tv', 16)}${left ? `+${OP.AD_REWARD} kolikkoa mainoksesta (${left}/${OP.ADS_PER_DAY})` : 'Mainokset katsottu tänään'}</button>`}</div>
  <div class="shop-preview">${profileCard(over, pv ? `<div class="pv-note"><span class="pill">${ic('sparkle', 13)} Esikatselu: ${esc(pv.name)}</span>${OP.owns(store, pv.id) ? `<button class="btn sm good" data-act="equip" data-id="${pv.id}">Ota käyttöön</button>` : `<button class="btn sm primary ${buyArmed(pv.id) ? 'buy-arm' : ''}" data-act="buy" data-id="${pv.id}">${buyArmed(pv.id) ? `${ic('check', 13)} Vahvista osto: ${fmt(pv.price)}` : `${coinIc(13)} Osta ${fmt(pv.price)}`}</button>`}<button class="btn sm ghost" data-act="shopPreview" data-id="">Lopeta esikatselu</button></div>` : '<p class="pv-hint muted sm">Napauta tuotteen kuvaa nähdäksesi, miltä se näyttää profiilissasi.</p>')}</div>
  <div class="filters">${Object.entries(types).map(([k, l]) => `<button class="fchip ${f === k ? 'on' : ''}" data-act="shopf" data-k="${k}">${l}</button>`).join('')}</div>
  ${f === 'own' && !groups.length ? `<p class="muted shop-empty">Sinulla ei ole vielä kosmetiikkaa. Osta jotain kaupasta tai ansaitse palkintoja tasoista ja putkista.</p>` : ''}
  ${groups.map(([name, list]) => `${name ? `<h3 class="ch-sub rar-h">${name}</h3>` : ''}<div class="shop-grid">${list.map(card).join('')}</div>`).join('')}
  <div class="offers">
    <article class="item offer-card"><div class="item-pv">${ic('shield', 40)}</div><div class="row between"><b>Putkisuoja</b><span class="muted xs">Mainoksella</span></div>
      <p class="muted sm">Jos väliin jää yksi päivä, putki ja putkititteli säilyvät. Sinulla on ${s.inv.freeze || 0}.</p>
      ${CLEAN ? `<button class="btn sm block ${S().coins >= FREEZE_PRICE ? 'primary' : ''}" data-act="buyFreeze">${buyArmed('freeze') ? `${ic('check', 14)}Vahvista osto: ${FREEZE_PRICE} kolikkoa` : `${coinIc(14)}${FREEZE_PRICE} kolikkoa: +1 putkisuoja`}</button>` : `<button class="btn sm block" data-act="adFreeze" ${left ? '' : 'disabled'}>${ic('tv', 14)}Katso mainos: +1 putkisuoja</button>`}</article>
    <article class="item offer-card"><div class="item-pv">${ic('award', 40)}</div><div class="row between"><b>Ansaittavat palkinnot</b><span class="muted xs">Ei myynnissä</span></div>
      <p class="muted sm">Osa kehyksistä, bannereista ja titteleistä saadaan vain tasoista, putkista ja viikkohaasteista.</p>
      <button class="btn sm block" data-go="profile">${ic('user', 14)}Katso profiilista</button></article>
  </div>
  <p class="muted xs shop-note">Kolikoita ei myydä oikealla rahalla: ne ansaitaan opiskelemalla. ${CLEAN ? 'Tässä versiossa mitään ei myydä rahalla.' : `Maksulliset asiat löytyvät Pro-sivulta.`}</p>`;
}

/* ---------- weekly challenge ---------- */
const dleft = () => OP.weekDaysLeft();
function weeklyCard() {
  const W = OP.WEEKLY.current, rows = OP.weeklyBoard(store), me = rows.find(r => r.me), rw = OP.weeklyReward(me.rank, me.value);
  return `<section class="card weekly-mini"><div class="sec-h"><h2>${W.emoji} ${esc(W.name)}</h2><span class="pill">${W.cancelled ? 'Peruttu' : W.ended ? 'Päättynyt' : dleft() + ' pv'}</span></div>
    <div class="wm-row"><div><span class="muted xs">Sijasi</span><b>#${me.rank}</b></div><div><span class="muted xs">Tuloksesi</span><b>${me.value}</b></div></div>
    <p class="muted sm">${W.cancelled ? 'Tämän viikon haaste on peruttu, eikä siitä jaeta palkintoja. Uusi haaste alkaa maanantaina.' : W.ended ? 'Ylläpito lopetti tämän viikon haasteen etuajassa. Tulokset tarkastetaan, ja palkinnot voi sitten lunastaa Aiemmat viikot -kohdasta.' : W.excluded ? 'Ylläpito on poistanut sinut viikkohaasteista, joten et saa niistä sijoitusta etkä palkintoja.' : rw ? `Jos viikko päättyisi nyt: <b>${coinIc(12)} ${fmt(rw.coins)}</b> ja titteli` : 'Tee 10 oikeaa vastausta saadaksesi osallistujatittelin ja 100 kolikkoa'}</p>
    ${rw ? titleChip({ text: rw.title, kind: 'weekly', color: OP.WEEKLY_TIER[rw.tier] }) : ''}
    ${weekPending().length ? `<a href="#" class="sc-gift" data-go="weekly">${ic('gift', 15)}Viime viikon palkinto odottaa</a>` : ''}
    <a href="#" class="btn block" data-go="weekly">Katso viikkohaaste ${ic('right', 16)}</a></section>`;
}
/* weekly challenge board limited to friends (2026-12-09): display only; rank and rewards still come from everyone */
function weeklyFriends(me) {
  const rows = friendPop().map(p => ({ name: p.name, city: p.city, value: p.challenge || 0, cos: p.cos, level: p.level })).concat([Object.assign({}, me, { rank: 0 })]);
  return rows.sort((a, b) => b.value - a.value).map((r, i) => Object.assign(r, { rank: i + 1 }));
}
function weekly() {
  const W = OP.WEEKLY.current, rows = OP.weeklyBoard(store), me = rows.find(r => r.me), rw = OP.weeklyReward(me.rank, me.value);
  const fon = frBoardOn(), wf = fon && ui.wscope === 'friends';
  if (fon && Date.now() - (FR.boardTry || 0) > 20000) { FR.boardTry = Date.now(); frLoad(); }
  const nfr = fon && FR.list ? FR.list.filter(f => f.rel === 'friend').length : 0;
  const trows = wf && FR.list ? weeklyFriends(me) : rows, tme = trows.find(r => r.me), cap = wf ? 50 : 10;
  const next = W.rewards.filter(r => r.rank).reverse().find(r => me.rank > r.rank);
  const gap = next ? rows[next.rank - 1].value - me.value + 1 : 0;
  const mine = myCourses().filter(c => W.subjects.includes(c.subject.id));
  return `<div class="page-h"><div><p class="eyebrow">Viikkohaaste · ${W.cancelled ? 'peruttu' : W.ended ? 'päättynyt etuajassa' : `päättyy ${dleft()} päivän päästä`}</p><h1>${W.emoji} ${esc(W.name)}</h1><p class="lead">${esc(W.desc)}</p></div></div>
  <div class="grid-2">
    <div class="stack">
      <section class="card wk-me"><div class="wk-stats"><div><span class="muted sm">Sijasi</span><b>#${me.rank}</b><span class="muted xs">/ ${rows.length}</span></div><div><span class="muted sm">Tuloksesi</span><b>${me.value}</b><span class="muted xs">${esc(W.metric)}</span></div>
        <div><span class="muted sm">Palkintosi nyt</span>${rw ? titleChip({ text: rw.title, kind: 'weekly', color: OP.WEEKLY_TIER[rw.tier] }) : '<b class="muted">Ei vielä</b>'}</div></div>
        ${W.cancelled || W.ended ? `<p class="sm wk-off"><span class="pill warn">${ic('flag', 12)} ${W.cancelled ? 'Haaste peruttu' : 'Haaste päättyi'}</span> ${W.cancelled ? 'Ylläpito perui tämän viikon haasteen, eikä siitä jaeta sijoituksia eikä palkintoja. Uusi haaste alkaa maanantaina.' : 'Ylläpito lopetti tämän viikon haasteen etuajassa, eivätkä uudet vastaukset enää kasvata tulosta. Tulokset tarkastetaan, ja palkinnot voi sitten lunastaa Aiemmat viikot -kohdasta.'}</p>` : ''}
        ${W.excluded ? `<p class="sm"><span class="pill warn">${ic('shield', 12)} Poistettu viikkohaasteista</span> Ylläpito on poistanut sinut viikkohaasteista, joten et saa niistä sijoitusta etkä palkintoja. Kysyttävää: tuki@eduvia.fi</p>` : ''}
        ${next && !W.excluded && !W.ended && !W.cancelled ? `<p class="muted sm">${gap} oikeaa vastausta lisää, niin nouset tasolle <b>${next.label}</b> ja titteliin <b>${esc(next.title)}</b>.</p>` : ''}
        <div class="row wrap">${mine.map(c => `<button class="btn sm primary" data-act="setup" data-c="${c.id}">${ic('play', 14)}${esc(c.code)} ${esc(c.name)}</button>`).join('')}${W.subjects.map(id => OP.subject(id)).filter(Boolean).map(sb => `<button class="btn sm" data-go="subject" data-s="${sb.id}">${esc(sb.name)}: kaikki kurssit</button>`).join('')}</div></section>
      <section class="card"><h2>Palkintotittelit</h2><div class="rw-ladder">${W.rewards.map(r => `<div class="rwl ${rw && rw.title === r.title ? 'cur' : ''} ${r.rank && r.rank <= 3 ? 'podium p' + r.rank : ''}"><span class="rwl-rank">${r.rank && r.rank <= 3 ? ['🥇', '🥈', '🥉'][r.rank - 1] + ' ' : ''}${r.label}</span>${titleChip({ text: r.title, kind: 'weekly', color: OP.WEEKLY_TIER[r.tier] })}<span class="rwl-coins">${coinIc(14)} ${fmt(r.coins)}</span></div>`).join('')}</div>
        <p class="muted xs">${store.account ? 'Tulostaulussa ovat Eduvian oikeat käyttäjät. Viikko päättyy sunnuntaina klo 23.59, ja tulokset tulevat maanantaiaamuna Aiemmat viikot -kohtaan. Ylläpito tarkastaa ne ensin (huijaukset ja sopimattomat nimimerkit), ja sen jälkeen palkinnot voi lunastaa. Tittelit jäävät kokoelmaasi pysyvästi, ja uusi haaste alkaa maanantaina.' : 'Kolmella parhaalla on jokaisella oma tittelinsä. Palkinnot jaetaan, kun viikko päättyy sunnuntaina klo 23.59, ja tittelit jäävät kokoelmaasi pysyvästi.'}</p></section>
      ${fon ? `<div class="filters wk-scope" role="tablist"><button class="fchip ${wf ? '' : 'on'}" data-act="wscope" data-k="all">${ic('globe', 14)}Kaikki</button><button class="fchip ${wf ? 'on' : ''}" data-act="wscope" data-k="friends">${ic('users', 14)}Kaverit${FR.list ? ` · ${nfr}` : ''}</button></div>` : ''}
      ${wf && !FR.list ? `<section class="card"><p class="muted sm">${FR.err ? esc(FR.err) : '<span class="spinner sm"></span> Ladataan kavereita…'}</p></section>`
        : wf && !nfr ? `<section class="card fb-empty">${ic('users', 28)}<h2>Ei vielä kavereita</h2><p class="muted sm">Lisää kavereita, niin näet, miten pärjäät heitä vastaan viikkohaasteessa.</p><button class="btn primary" data-act="frToggle">${ic('plus', 16)}Lisää kaveri</button></section>`
        : `<section class="card flush"><table class="table"><thead><tr><th>#</th><th>${wf ? 'Kaveri' : 'Opiskelija'}</th><th class="hide-sm">Kaupunki</th><th class="r">Oikein</th></tr></thead><tbody>
        ${trows.slice(0, cap).map(r => `<tr class="${r.me ? 'me' : ''}"><td class="rk ${r.rank <= 3 ? 'top' + r.rank : ''}">${r.rank}</td><td class="has-ban">${rowBanner(r)}${whoOpen(r)}${r.me ? avatar(28) : rowAvatar(r, 28)}<span><b>${r.me ? nameFx(r.name, S().equipped.effect) + myStaff() : rowName(r)}</b>${rowTags(r.me ? titleInfo(S().equipped.title) : (rowCos(r) || {}).title, r.me ? lv().level : r.level)}</span>${whoClose(r)}</td><td class="hide-sm muted">${esc(r.city || '')}</td><td class="r"><b>${r.value}</b></td></tr>`).join('')}
        ${tme.rank > cap ? `<tr class="gap"><td colspan="4">…</td></tr><tr class="me"><td class="rk">${tme.rank}</td><td><span class="who">${avatar(28)}<b>${nameFx(me.name, S().equipped.effect)}${myStaff()}</b></span></td><td class="hide-sm muted">${esc(me.city)}</td><td class="r"><b>${me.value}</b></td></tr>` : ''}</tbody></table></section>`}
    </div>
    <aside class="stack">
      ${OP.WEEKLY.past.length ? `<section class="card"><h2>Aiemmat viikot</h2>${OP.WEEKLY.past.map(w => { const got = (S().ext.earned || []).includes('weekly:' + w.id), on = S().equipped.title === 'weekly:' + w.id, canClaim = w.server ? !!w.title && !w.claimed && !w.review : !got;
        return `<div class="wk-past ${canClaim ? 'pending' : ''}"><div class="row"><span class="wk-emoji">${w.emoji}</span><span class="grow"><b>${esc(w.name)}</b><span class="muted xs">${esc(w.result)}${w.title ? ` · ${coinIc(11)} ${fmt(w.coins)}` : ''}</span>${w.title ? titleChip({ text: w.title, kind: 'weekly', color: OP.WEEKLY_TIER[w.tier] }, 'sm') : ''}</span>
          ${got ? `<button class="btn sm ${on ? 'good' : ''}" data-act="equipSlot" data-slot="title" data-id="weekly:${w.id}">${on ? 'Käytössä' : 'Käytä'}</button>` : canClaim ? `<button class="btn sm primary" data-act="claimWeek" data-id="${w.id}">${ic('gift', 14)}Lunasta</button>` : w.review && w.title ? `<span class="pill" title="Ylläpito tarkastaa tulokset ennen palkintojen jakoa">Tarkastetaan</span>` : ''}</div>
          ${w.review ? `<p class="muted xs">Tulokset tarkastetaan ennen palkintojen jakoa (huijaukset ja sopimattomat nimimerkit). Palkinnon voi lunastaa, kun tarkastus on valmis.</p>` : ''}
          ${w.winners.length ? `<ol class="wk-podium">${w.winners.map(([n, t, tier]) => `<li class="${n === 'Sinä' ? 'me' : ''}"><span>${{ gold: '🥇', silver: '🥈', bronze: '🥉' }[tier] || ''}</span><span class="grow">${esc(n === 'Sinä' ? OP.firstName(S().name) + ' (sinä)' : n)}</span>${titleChip({ text: t, kind: 'weekly', color: OP.WEEKLY_TIER[tier] }, 'sm')}</li>`).join('')}</ol>` : ''}</div>`; }).join('')}</section>` : ''}
      ${OP.WEEKLY.upcoming.length ? `<section class="card"><h2>Tulossa</h2><p class="muted sm">Uudet viikkohaasteet ja niiden tittelit julkaistaan maanantaisin.</p>
        ${OP.WEEKLY.upcoming.map(u => `<div class="wk-up"><div class="row between"><b>${u.emoji} ${esc(u.name)}</b><span class="pill ${u.cancelled ? 'warn' : ''}">${u.cancelled ? 'Peruttu' : esc(u.when)}</span></div><span class="muted xs">${esc(u.desc)}</span>
          <div class="wk-up-titles">${u.titles.map((t, i) => `<span class="tchip weekly placeholder ${t === 'Titteli julkistetaan' ? 'tbd' : ''}" style="--tc:${OP.WEEKLY_TIER[['gold', 'silver', 'bronze'][i]]}">${['🥇', '🥈', '🥉'][i]} ${ic(t === 'Titteli julkistetaan' ? 'lock' : 'award', 12)}${esc(t)}</span>`).join('')}</div>
          <span class="muted xs">${coinIc(11)} ${u.coins.map(fmt).join(' / ')} kolikkoa kolmelle parhaalle</span></div>`).join('')}</section>` : ''}
    </aside>
  </div>`;
}

/* ---------------- progression: levels, streak rewards, weekly claims ---------------- */
const fmtDate = key => new Date(key + 'T12:00:00').toLocaleDateString('fi-FI', { day: 'numeric', month: 'numeric' });
const grantReward = r => { const s = S(); s.coins += r.coins || 0; s.inv.hint += r.hint || 0; s.inv.freeze = (s.inv.freeze || 0) + (r.freeze || 0);
  if (r.item && !s.owned.includes(r.item.id)) s.owned.push(r.item.id); };
const rewardBits = (r, iconSize = 13) => [`${coinIc(iconSize)} ${fmt(r.coins)}`, r.hint ? `${ic('bulb', iconSize)} ${r.hint}` : '', r.freeze ? `${ic('shield', iconSize)} ${r.freeze}` : ''].filter(Boolean).map(x => `<span class="rb">${x}</span>`).join('');
/* levels are granted automatically: the first run marks earlier levels as already rewarded (their cosmetics are given) */
function checkLevels(a) {
  const e = S().ext, L = lv().level;
  if (e.lvClaimed == null) { e.lvClaimed = L; for (let n = 2; n <= L; n++) { const it = OP.levelReward(n).item; if (it && !S().owned.includes(it.id)) S().owned.push(it.id); } store.save(); return; }
  if (L <= e.lvClaimed || ['quiz', 'duelplay', 'duelonline'].includes(a.view)) return;
  const list = []; for (let n = e.lvClaimed + 1; n <= L; n++) { const r = OP.levelReward(n); grantReward(r); list.push(r); }
  const fromRank = OP.levelRank(e.lvClaimed).name; e.lvClaimed = L; store.save();
  ui.levelUp = { level: L, list, newRank: OP.levelRank(L).name !== fromRank ? OP.levelRank(L) : null };
  setTimeout(() => { a.refresh(); OP.confetti(['#3a57e8', '#ffcd1f', '#a855f7', '#12965a']); }, 0);
}
function levelUpSheet() {
  const U = ui.levelUp; if (!U) return '';
  const items = U.list.filter(r => r.item), coins = U.list.reduce((a, r) => a + r.coins, 0), hint = U.list.reduce((a, r) => a + r.hint, 0), freeze = U.list.reduce((a, r) => a + r.freeze, 0);
  return `<div class="scrim" data-act="closeLevelUp"></div><div class="sheet lvup" role="dialog" aria-modal="true" aria-labelledby="lu-t">
    <div class="lu-burst" style="--rc:${OP.levelRank(U.level).color}"><span class="lu-n">${U.level}</span></div>
    <h2 id="lu-t">Taso ${U.level}!</h2>
    ${U.newRank ? `<p class="lu-rank">Uusi arvo: ${lvChip(U.level, 'lg')}</p>` : `<p class="muted">Hienoa työtä. Tässä palkintosi:</p>`}
    <div class="lu-rewards"><span class="rb big">${coinIc(18)} +${fmt(coins)} kolikkoa</span>${hint ? `<span class="rb big">${ic('bulb', 16)} +${hint} vihje</span>` : ''}${freeze ? `<span class="rb big">${ic('shield', 16)} +${freeze} putkisuoja</span>` : ''}</div>
    ${items.map(r => `<div class="lu-item">${itemPreview(r.item, 48)}<span class="grow"><b>${esc(r.item.name)}</b><span class="muted xs">${esc(r.item.rarity)} · ${({ title: 'titteli', banner: 'banneri', effect: 'nimitehoste', color: 'väri', frame: 'kehys' })[r.item.type]}</span></span><button class="btn sm primary" data-act="equipReward" data-id="${r.item.id}">Ota käyttöön</button></div>`).join('')}
    ${(() => { const nx = nextLevelItem(U.level); return nx ? `<p class="muted sm">Seuraava kosmetiikkapalkinto tasolla ${nx.at}: <b>${esc(nx.name)}</b></p>` : ''; })()}
    <button class="btn primary block lg" data-act="closeLevelUp">Jatka</button></div>`;
}
const LV_PAGE = 9, LV_MAX = 100;
const lvFrom = level => { const home = Math.max(2, level - 1); return ui.lvFrom == null ? home : Math.max(2, Math.min(LV_MAX - LV_PAGE + 1, ui.lvFrom)); };
const nextLevelItem = L => { for (let n = L + 1; n <= 50; n++) { const it = OP.levelReward(n).item; if (it) return it; } return null; };
function levelCard() {
  /* the reward road shows 9 levels; the student can browse it forward and back (ui.lvFrom, null = around the current level) */
  const L = lv(), rk = OP.levelRank(L.level), home = Math.max(2, L.level - 1), from = lvFrom(L.level), road = [];
  for (let n = from; n < from + LV_PAGE; n++) road.push(OP.levelReward(n));
  const nx = nextLevelItem(L.level);
  return `<section class="card lvl-card" id="sec-level">
    <div class="lc-top">
      <span class="lc-ring ${rk.anim ? 'anim' : ''}" style="--p:${L.pct};--rc:${rk.color}"><b>${L.level}</b><span>taso</span></span>
      <div class="grow lc-txt">${lvChip(L.level)}<h2>Taso ${L.level}</h2>
        <p class="muted sm">${fmt(L.into)} / ${fmt(L.need)} XP · <b>${fmt(L.toNext)} XP</b> tasoon ${L.level + 1}</p>${bar(L.pct, 'lc-bar')}</div>
      ${nx ? `<div class="lc-next"><span class="muted xs">Seuraava kosmetiikka · taso ${nx.at}</span><div class="row">${itemPreview(nx, 40)}<b>${esc(nx.name)}</b></div></div>` : ''}
    </div>
    <button class="lv-toggle ${ui.lvOpen ? 'open' : ''}" data-act="lvToggle" aria-expanded="${!!ui.lvOpen}" aria-controls="lv-road">
      <span class="lt-txt">${ic('gift', 16)}<b>Tasopalkinnot</b><span class="muted sm">${ui.lvOpen ? 'Piilota' : `Seuraavaksi taso ${L.level + 1}: ${coinIc(12)} ${fmt(OP.levelReward(L.level + 1).coins)}${OP.levelReward(L.level + 1).item ? ' + ' + esc(OP.levelReward(L.level + 1).item.name) : ''}`}</span></span>
      <span class="lt-arrow">${ic('right', 18)}</span></button>
    ${ui.lvOpen ? `<div class="lv-open">
    <div class="lv-nav"><button class="btn sm ghost" data-act="lvPage" data-d="-1" ${from <= 2 ? 'disabled' : ''} aria-label="Edelliset tasot">${ic('left', 15)}<span class="hide-sm">Edelliset</span></button>
      <span class="muted sm">Tasot ${from}–${from + LV_PAGE - 1}${from !== home ? ` · <a href="#" class="link" data-act="lvPage" data-d="0">Oma taso ${L.level}</a>` : ''}</span>
      <button class="btn sm ghost" data-act="lvPage" data-d="1" ${from + LV_PAGE - 1 >= LV_MAX ? 'disabled' : ''} aria-label="Seuraavat tasot"><span class="hide-sm">Seuraavat</span>${ic('right', 15)}</button></div>
    <div class="lv-road" id="lv-road" role="list" aria-label="Tasopalkinnot">${road.map(r => { const got = r.level <= L.level, cur = r.level === L.level + 1;
      return `<div class="lv-node ${got ? 'got' : ''} ${cur ? 'cur' : ''} ${r.milestone ? 'ms' : ''}" role="listitem"><span class="ln-n">${got ? ic('check', 14) : r.level}</span><span class="ln-l">Taso ${r.level}</span>
        ${r.item ? `<span class="ln-item" title="${esc(r.item.name)}">${itemPreview(r.item, 30)}</span>` : ''}<span class="ln-r">${rewardBits(r, 11)}</span></div>`; }).join('')}</div>
    <div class="lc-foot">
      <div class="lv-ranks">${OP.LEVEL_RANKS.map(x => `<span class="lv-chip sm ${x.anim ? 'anim' : ''} ${L.level >= x.min ? '' : 'off'}" style="--rc:${x.color}">${x.min}+ ${x.name}</span>`).join('')}</div>
      <p class="muted xs">XP:tä saat visoista (oikeat vastaukset ja nopeus), päivän haasteista, kaksintaisteluista ja päivän kysymyksestä. Joka viides taso on virstanpylväs: tuplakolikot ja putkisuoja.</p></div>
    </div>` : ''}
  </section>`;
}
const streakClaimable = () => { const c = S().ext.stClaimed || []; return OP.STREAK_REWARDS.filter(r => r.d <= S().dayStreak && !c.includes(r.d)); };
function streakRewards() {
  const n = S().dayStreak, c = S().ext.stClaimed || [], open = streakClaimable();
  const shown = OP.STREAK_REWARDS.filter(r => c.includes(r.d) ? r.d >= n - 20 : true).slice(0, 6);
  return `<h3 class="ch-sub">Putkipalkinnot ${open.length ? `<span class="pill good sm">${open.length} lunastamatta</span>` : ''}</h3>
  <div class="st-road">${shown.map(r => { const got = c.includes(r.d), can = !got && r.d <= n;
    return `<div class="st-node ${got ? 'got' : ''} ${can ? 'can' : ''}"><span class="st-d">${r.d}🔥</span>${r.item ? `<span class="st-item" title="${esc(r.item.name)}">${itemPreview(r.item, 30)}</span>` : ''}<span class="st-r">${rewardBits(r, 11)}</span>
      ${got ? `<span class="muted xs">${ic('check', 12)} Lunastettu</span>` : can ? `<button class="btn sm primary" data-act="claimStreak" data-d="${r.d}">Lunasta</button>` : `<span class="muted xs">${r.d - n} pv jäljellä</span>`}</div>`; }).join('')}</div>`;
}
const weekPending = () => OP.WEEKLY.past.filter(w => w.server ? w.title && !w.claimed && !w.review : !(S().ext.earned || []).includes('weekly:' + w.id));
/* signed in: this week's challenge (it decides which count the boards show), then the boards; prizes claimed on
   another device add their titles here too */
const loadWeekAndBoards = () => OP.loadWeekly().then(wk => {
  pruneDemoTitles();
  if (wk) { const e = S().ext, got = OP.WEEKLY.past.filter(w => w.claimed && w.title && !(e.earned || []).includes('weekly:' + w.id));
    if (got.length) { e.earned = (e.earned || []).concat(got.map(w => 'weekly:' + w.id)); store.save(); } }
  return OP.loadBoards(wk).then(b => { if (wk || b) app.refresh(); });
});

/* ---------------- top bar extras: question of the day + YO countdown ---------------- */
const qotdDone = () => { const q = S().ext.qotd; return q && q.date === OP.today() ? q : null; };
/* top bar: the question of the day (back here from the home page, 2026-12-12) and the YO countdown. The weekly
   challenge lives in the home page's Tällä viikolla card (homeNow()). */
function topExtras() {
  const yo = OP.daysUntil(OP.yoFirst());
  return `<div class="top-extras">${qotdBtn()}
    <a href="#" class="yo-count" data-go="yo" title="Alustava aikataulu kevät 2027"><b>${yo}</b><span>päivää<br>YO-kokeisiin</span></a></div>`;
}
/* Tällä viikolla card, top: the weekly challenge. A new challenge is highlighted
   for its first 24 hours (Monday 00:00 to Tuesday 00:00); one started mid-week by the admin
   (20261210290000_weekly_restart.sql) has only its start day, so it stays highlighted to the end of the next day. */
function wkIsNew() {
  const c = OP.WEEKLY.current; if (!store.account || !c || !c.week || c.ended || c.cancelled) return false;
  const [y, m, d] = String(c.week).split('-').map(Number), start = new Date(y, m - 1, d).getTime();
  const hours = new Date(start).getDay() === 1 ? 24 : 48, now = Date.now();
  return now >= start && now < start + hours * 36e5;
}
/* the question of the day: a button in the top bar (2026-12-12) */
function qotdBtn() {
  const Q = OP.qotd(), d = qotdDone();
  return `<button class="qotd ${d ? 'done' : ''}" data-act="qotdOpen"><span class="qo-ic">${d ? ic('check', 16) : '?'}</span><span class="qo-txt"><b>Päivän kysymys</b><span>${d ? (d.ok ? 'Oikein! Uusi kysymys huomenna' : 'Tehty. Uusi kysymys huomenna') : `${esc(Q.s.short)} · +50 kolikkoa`}</span></span></button>`;
}
function homeNow(W, wr) {
  const nw = wkIsNew();
  return `<div class="hv-now">
    <a href="#" class="wk-chip ${nw ? 'new' : ''}" data-go="weekly" title="${esc(W.name)}"><span class="wk-chip-ic">${esc(W.emoji || '🏆')}</span><span class="qo-txt"><b>${nw ? 'Uusi viikkohaaste alkoi' : 'Viikkohaaste'}</b><span>${esc(W.name)}${wr && !W.cancelled ? ` · sijasi #${wr.rank}` : ''}</span></span>${ic('right', 16)}</a></div>`;
}
/* "vastasi oikein" (2026-12-12): totals from public.qotd_answers (20261212110000_qotd_stats.sql), one row per signed-in
   account and day. qotd_answer is idempotent (first answer counts), so opening an already answered question also
   records an answer given before the stats existed or on another device. Shown only after answering. */
const qotdStat = () => { const st = ui.qotdStat; return st && st.day === OP.today() ? st : null; };
function qotdStatLoad() {
  const d = qotdDone(); if (!d || !OP.auth || !OP.auth.session || ui.qotdStatBusy) return;
  const day = OP.today(); ui.qotdStatBusy = true;
  OP.auth.rpc('qotd_answer', { d: day, ok: !!d.ok }).then(r => { const x = Array.isArray(r) ? r[0] : r;
    if (x && x.total) { ui.qotdStat = { day, total: x.total, correct: x.correct }; if (ui.qotd) app.refresh(); } })
    .catch(() => {}).finally(() => { ui.qotdStatBusy = false; });
}
function qotdStatHtml() {
  const st = qotdStat(); if (!st) return '';
  const pct = Math.round(100 * st.correct / st.total);
  return `<div class="qo-stat"><div class="qo-stat-t"><b>${pct} %</b><span>vastasi oikein · ${fmt(st.total)} ${st.total === 1 ? 'vastaus' : 'vastausta'} tänään</span></div><div class="qo-stat-bar"><i style="width:${pct}%"></i></div></div>`;
}
function qotdSheet() {
  if (!ui.qotd) return '';
  const Q = OP.qotd(), d = qotdDone(), sel = d ? d.choice : ui.qotd.sel;
  /* opened from a link, or the day changed while the sheet was open */
  if (!Q.q) { setTimeout(() => withQuestions(Q.s.id, () => app.refresh()), 0); ui.qotd = null; return ''; }
  return `<div class="scrim" data-act="qotdClose"></div><div class="sheet qotd-sheet" role="dialog" aria-modal="true" aria-labelledby="qo-t">
    <div class="sheet-h"><div><p class="eyebrow">Päivän kysymys · ${new Date().toLocaleDateString('fi-FI', { weekday: 'long', day: 'numeric', month: 'numeric' })}</p><h2 id="qo-t">${qText(Q.q.q)}</h2></div><button class="icon-btn" data-act="qotdClose" aria-label="Sulje">${ic('x', 20)}</button></div>
    <div class="qtag">${code(Q.s)}<span>${esc(Q.ch.course.code)} · ${esc(Q.ch.name)}</span></div>
    <div class="qo-answers">${Q.q.answers.map((a, i) => { const cls = d ? (i === Q.q.correct ? 'right' : i === d.choice ? 'wrong' : 'dim') : sel === i ? 'sel' : '';
      return `<button class="ans ${cls}" data-act="qotdPick" data-i="${i}" ${d ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${mx(a)}</span></button>`; }).join('')}</div>
    ${d ? `<div class="qo-res ${d.ok ? 'ok' : 'no'}"><b>${d.ok ? `${ic('check', 18)} Oikein! +50 kolikkoa, +20 XP` : `Ei tällä kertaa. +10 kolikkoa osallistumisesta`}</b><p>${mx(Q.q.e)}</p></div>${qotdStatHtml()}
      <button class="btn block" data-act="setup" data-ch="${Q.ch.id}">${ic('play', 16)}Harjoittele tätä aihetta: ${esc(Q.ch.name)}</button>`
      : `<button class="btn primary block lg" data-act="qotdCheck" ${sel == null ? 'disabled' : ''}>Tarkista</button><p class="muted xs">Sama kysymys kaikille koko päivän. Oikeasta vastauksesta 50 kolikkoa, yrityksestä 10. Ei maksa energiaa.</p>`}
  </div>`;
}

/* ---------------- YO-harjoittelu ---------------- */
const yoMine = () => { const e = S().ext; if (!e.yoSubj) e.yoSubj = ['ai', 'en', 'maa', 'hi']; return e.yoSubj; };
/* YO page (rework 2026-12-10): countdown to the student's own exams, endless practice and written tasks.
   The old mock exams (12 multiple choice questions and a "YO grade" from the hit rate) and the subject cards are gone:
   the real exam is written, and the subject pages already show mastery. */
function yoStrip() {
  const mine = yoMine(), ny = nextYo();
  const exams = OP.YO_EXAMS.map(x => Object.assign({}, x, { mine: x.subjects.filter(id => mine.includes(id)) })).filter(x => x.mine.length && x.date >= OP.today());
  return `<section class="yo-hero yo-strip">
    <div class="yo-days">${ny ? `<b>${OP.daysUntil(ny.d)}</b><span>päivää ensimmäiseen kokeeseesi</span><span class="muted xs">${esc(ny.s.short)} ${fmtDate(ny.d)}2027 · alustava aikataulu</span>` : '<span>Valitse aineet, jotka kirjoitat</span>'}</div>
    <div class="yo-exams">${exams.map(x => `<span class="yo-ex"><span class="yt-date">${fmtDate(x.date)}</span>${x.mine.map(id => code(OP.subject(id))).join('')}<span class="muted xs">${OP.daysUntil(x.date)} pv</span></span>`).join('')}
      <button class="link link-btn" data-act="yoEdit">${ic('settings', 15)}Omat aineet</button></div>
  </section>`;
}
/* ---------------- Pro: everything that costs real money, in one place ---------------- */
/* Pro is not sold for now (2026-12-09): with an account the Pro page shows invites instead of the plans.
   Set PRO_SALES = true to bring the plans back. */
const PRO_SALES = false;
const REF_TXT = { pending: 'Odottaa ensimmäistä visaa', revoked: 'Peruttu', cap: 'Kuun 10 kutsua täynnä, ei palkkiota sinulle' };
const refRowTxt = x => x.status === 'rewarded' ? `+${x.days} pv Prota` : REF_TXT[x.status === 'invitee_only' ? x.reason : x.status] || x.status;
const refLink = code => `https://eduvia.fi/main/?ref=${code}`;
const loadRefs = (quiet) => OP.auth.myReferrals().then(r => { ui.ref = r; refNotice(r, quiet); if (app.view === 'pro') app.refresh(); }).catch(e => { ui.ref = { error: e.message }; if (app.view === 'pro') app.refresh(); });
/* tell about new rewards once (compared with what this device last saw) */
function refNotice(r, quiet) {
  const key = 'eduvia.refseen.' + ACC().id, seen = JSON.parse(localStorage.getItem(key) || 'null');
  const now = { earned: r.earned || 0, invited: r.invited ? r.invited.status : null };
  localStorage.setItem(key, JSON.stringify(now));
  if (!seen || quiet) return;
  const more = now.earned - (seen.earned || 0), mine = now.invited !== seen.invited && (now.invited === 'rewarded' || now.invited === 'invitee_only');
  if (more > 0) OP.toast(`${ic('crown', 16)} Kaverisi aloitti Eduviassa: sait +${more} pv Eduvia Prota!`, 'good');
  if (mine) OP.toast(`${ic('crown', 16)} Ensimmäinen visa tehty: sait 7 pv Eduvia Prota!`, 'good');
  if (more > 0 || mine) OP.auth.loadProfile().then(() => app.refresh()).catch(() => {});
}
function refCard() {
  const r = ui.ref, on = premium(), A = ACC();
  if (!r) return `<section class="card ref-card"><h2>Kutsu kaveri</h2><p class="muted sm">Ladataan…</p></section>`;
  if (r.error) return `<section class="card ref-card"><h2>Kutsu kaveri</h2><p class="muted sm">Kutsuja ei saatu ladattua. Yritä hetken päästä uudelleen.</p></section>`;
  const link = refLink(r.code), left = Math.max(0, r.cap - r.month);
  return `<section class="card ref-card">
    <div class="sec-h"><h2>${ic('gift', 20)} Kutsu kaveri, saat Prota</h2></div>
    ${on && A.proUntil ? `<p class="ref-until">${ic('crown', 16)} Eduvia Pro voimassa <b>${new Date(A.proUntil).toLocaleDateString('fi-FI')}</b> asti</p>` : ''}
    <p class="muted sm">Jaa linkkisi. Kun kaverisi luo tunnuksen sen kautta ja tekee ensimmäisen visansa, hän saa 7 päivää Eduvia Prota ja sinä ${r.next_days} päivää. Ensimmäisestä palkitusta kutsusta saat 7 päivää, jokaisesta seuraavasta 3 päivää.</p>
    <div class="ref-link"><input class="input" readonly value="${esc(link)}" aria-label="Kutsulinkkisi" onclick="this.select()">
      <button class="btn primary" data-act="copyLink" data-l="${esc(link)}">${ic('check', 16)}Kopioi</button>
      ${navigator.share ? `<button class="btn" data-act="shareRef" data-l="${esc(link)}">Jaa</button>` : ''}</div>
    <p class="muted xs">Kutsukoodisi: <b class="ref-code">${esc(r.code)}</b> (kaveri voi kirjoittaa sen myös rekisteröityessään)</p>
    <div class="ref-meter"><span>Tässä kuussa <b>${r.month}/${r.cap}</b> palkittua kutsua</span><span class="bar"><i style="width:${Math.round(r.month / r.cap * 100)}%"></i></span>
      <span class="muted xs">${left ? `Vielä ${left} kutsusta saat Prota tässä kuussa.` : 'Kuun raja täynnä. Kaverisi saavat silti omat 7 päivänsä.'}${r.earned ? ` Kutsuista ansaittu yhteensä ${r.earned} pv.` : ''}</span></div>
    ${r.list.length ? `<div class="ref-list">${r.list.map(x => `<div class="ref-row"><b>${esc(x.nick || 'Poistettu tili')}</b><span class="muted xs">${new Date(x.at).toLocaleDateString('fi-FI')}</span>
      <span class="pill ${x.status === 'rewarded' ? 'good' : x.status === 'pending' ? '' : 'warn'}">${esc(refRowTxt(x))}</span></div>`).join('')}</div>` : '<p class="muted sm">Et ole vielä kutsunut ketään.</p>'}
    ${r.invited ? `<p class="muted sm">${ic('users', 14)} Sinut kutsui <b>${esc(r.invited.by || '')}</b>${r.invited.status === 'pending' ? '. Tee ensimmäinen visa (10 kysymystä), niin saat 7 pv Prota.' : '.'}</p>`
      : r.can_redeem ? `<div class="ref-redeem"><label class="muted sm" for="ref-in">Saitko kutsukoodin kaverilta?</label>
        <div class="ref-link"><input class="input" id="ref-in" maxlength="12" autocapitalize="characters" placeholder="KOODI"><button class="btn" data-act="redeemRef">Käytä koodi</button></div></div>` : ''}
    <details class="ref-rules"><summary>Säännöt</summary><ul>
      <li>Palkkio tulee, kun kutsuttu on vahvistanut sähköpostinsa ja tehnyt ensimmäisen visan (vähintään 10 vastattua kysymystä). Kutsuttu saa 7 päivää, sinä 7 päivää ensimmäisestä kutsusta ja 3 päivää jokaisesta seuraavasta.</li>
      <li>Koodin voi käyttää vain uuden tunnuksen kanssa (7 päivän sisällä tunnuksen luomisesta), yhden kerran, eikä omaa koodia voi käyttää.</li>
      <li>Saat Prota enintään ${r.cap} kutsusta kalenterikuukaudessa.</li>
      <li>Ylläpito voi perua palkkion, jos kutsuja on tehty esimerkiksi keksityillä tunnuksilla.</li></ul></details>
  </section>`;
}
/* school licence (2026-12-23, 20261223220000_school_licenses.sql): the school's code gives Pro until the licence's last day */
function licenseCard() {
  const L = ACC() && ACC().license; if (!ACC() || L === false || L === undefined) return '';
  const on = L && L.until, name = L ? esc((OP.school(L.school) || {}).name || L.school) : '', day = L ? new Date(L.last_day + 'T12:00').toLocaleDateString('fi-FI') : '';
  return `<section class="card ref-card" id="sec-lic"><h2>${ic('cap', 20)} Koululisenssi</h2>
    ${on ? `<p class="ref-until">${ic('crown', 16)}<span><b>${name}</b> tarjoaa sinulle Eduvia Pron <b>${day}</b> asti.</span></p>
    <div><button class="btn sm" data-act="licLeave">Poistu koululisenssistä</button></div>`
    : `${L ? `<p class="muted sm">Koululisenssisi (${name}) päättyi ${day}. Pyydä koulultasi uusi koodi.</p>` : ''}
    <div class="ref-redeem"><label class="muted sm" for="lic-code">Tarjoaako koulusi Eduvia Pron? Kirjoita koulultasi saamasi koodi, niin saat Pron ilmaiseksi. Koulu ei näe, käytätkö lisenssiä.</label>
      <div class="ref-link"><input class="input" id="lic-code" maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="KOODI"><button class="btn" data-act="licJoin">Ota käyttöön</button></div></div>`}</section>`;
}
/* beta testers' info page (2026-12-09): how to report, linked under the feedback button */
function betaPage() {
  const step = (n, title, body) => `<li class="bi-step"><span class="bi-n">${n}</span><span class="grow"><b>${title}</b><span class="muted">${body}</span></span></li>`;
  return `<div class="page-h"><div><p class="eyebrow">Beta-testaus</p><h1>Beta-testaajan ohjeet</h1><p class="lead">Kiitos, että testaat Eduviaa! Ilmoituksesi menevät suoraan meille, ja luemme jokaisen.</p></div></div>
  <div class="beta-info">
    <section class="card bi-card bi-main"><div class="sec-h"><h2>${ic('flag', 20)} Virhe tehtävässä?</h2></div>
      <p>Jos kysymyksessä, vastausvaihtoehdoissa tai selityksessä on virhe, käytä <b>tehtävässä olevaa Ilmoita virheestä -nappia</b>. Silloin ilmoitukseen tallentuu automaattisesti juuri se kysymys ja antamasi vastaus, joten sitä ei tarvitse kirjoittaa itse.</p>
      <ol class="bi-steps">
        ${step(1, 'Vastaa kysymykseen', 'Nappi tulee näkyviin, kun olet vastannut.')}
        ${step(2, 'Paina kysymyskortin yläreunasta', `<span class="bi-demo"><span class="qreport">${ic('flag', 14)}Ilmoita virheestä</span></span>`)}
        ${step(3, 'Valitse syy ja kerro lyhyesti, mikä on vialla', 'Esimerkiksi: väärä vastaus merkitty oikeaksi, kirjoitusvirhe, epäselvä kysymys.')}
      </ol>
    </section>
    <section class="card bi-card"><div class="sec-h"><h2>${ic('bulb', 20)} Muut virheet ja ideat</h2></div>
      <p>Kaikki muu, esimerkiksi sivun bugit, ulkoasu, kaksintaistelut, tulostaulut tai ehdotukset: käytä vasemman palkin nappia <b>Ilmoita virheestä / ehdota muutosta</b> (puhelimella profiilikuvasta aukeavassa valikossa).</p>
      <p class="muted sm">Kerro mitä teit, mitä odotit tapahtuvan ja mitä tapahtui. Ilmoitukseen tallentuu sivu, jolla olit, sekä selaimesi ja näyttösi koko.</p>
      <button class="btn primary" data-act="fbOpen">${ic('flag', 16)}Kirjoita ilmoitus</button>
    </section>
  </div>`;
}
function proPage() {
  const on = premium(), plan = ui.proPlan || 'year'; esAiLoad();
  const rows = [['Mainokset', 'Natiivi&shy;mainokset ja palkinto&shy;mainokset', 'Ei mainoksia'], AGG ? ['Välimainokset', 'Ennen visaa', 'Ei koskaan'] : null,
    AGG ? ['Energia', `${ENERGY_FREE}, täyttyy +1 / 20 min`, 'Rajaton'] : null, ['Kaikki oppisisältö', 'Kyllä', 'Kyllä'],
    [`Kirjoitus&shy;vastausten tekoäly&shy;tarkistus${ui.esStat ? '' : ' (tulossa)'}`, '1 päivässä', '5 päivässä'], /* essay_settings.daily and daily_pro; "tulossa" until the server gives the check to this user */
    ['Kolikot, tasot ja palkinnot', 'Ansaitaan opiskele&shy;malla', 'Ansaitaan opiskele&shy;malla'], ['Pro-kosmetiikka', '–', 'Kehys, titteli ja nimitehoste'],
    ['Kuukausilahja', '–', `${OP.PRO_GIFT.coins} kolikkoa + putkisuoja`], ['Pro-merkki profiilissa', '–', 'PRO']].filter(Boolean);
  const perks = `<section class="card pro-perks"><div class="sec-h"><h2>Pro-edut</h2>${on ? '<span class="pill good">Käytössä</span>' : ''}</div>
    <div class="pp-items">${OP.PRO_ITEMS.map(it => { const eqd = S().equipped[it.type] === it.id;
      return `<div class="pp-item">${itemPreview(it, 48)}<span class="grow"><b>${esc(it.name)}</b><span class="muted xs">${({ title: 'Titteli', frame: 'Kehys', effect: 'Nimitehoste' })[it.type]} · vain Pro-käyttäjille</span></span>
        ${on ? `<button class="btn sm ${eqd ? 'good' : 'primary'}" data-act="equipReward" data-id="${it.id}">${eqd ? ic('check', 14) + 'Käytössä' : 'Ota käyttöön'}</button>` : ic('lock', 16)}</div>`; }).join('')}</div>
    <div class="pp-gift ${proGiftDue() ? 'due' : ''}"><span class="pg-ic">${ic('gift', 22)}</span><span class="grow"><b>Kuukausilahja: ${OP.PRO_GIFT.coins} kolikkoa + ${OP.PRO_GIFT.freeze} putkisuoja</b>
      <span class="muted xs">${!on ? 'Joka kuukausi, niin kauan kuin Pro on päällä.' : proGiftDue() ? 'Tämän kuun lahja odottaa.' : 'Tämän kuun lahja lunastettu. Seuraava 1. päivä.'}</span></span>
      ${proGiftDue() ? `<button class="btn primary" data-act="proGift">Lunasta</button>` : ''}</div>
    <p class="muted xs">Pro-kosmetiikka poistuu käytöstä, jos Pro päättyy. Edut eivät nopeuta tasoja eivätkä vaikuta tulostauluihin tai viikkohaasteisiin.</p></section>`;
  return `<div class="page-h"><div><p class="eyebrow">Eduvia Pro</p><h1>Opiskele ilman mainoksia</h1><p class="lead">Kaikki oppisisältö on aina ilmaista. Pro poistaa mainokset${AGG ? ' ja energiarajan' : ''} ja tukee palvelun kehitystä.</p></div></div>
  ${on ? `<section class="pro-on">${ic('crown', 28)}<div class="grow"><b>Eduvia Pro on käytössä${store.account ? '' : ' (demo)'}</b><span class="muted sm">Kiitos tuesta! Mainokset on piilotettu.</span></div>${store.account ? '' : '<button class="btn" data-act="premium">Peru tilaus (demo)</button>'}</section>` : ''}
  <div class="grid-2">
    <div class="stack">
      ${on ? licenseCard() : ''}
      ${store.account && !PRO_SALES ? refCard() : on ? '' : `<div class="pro-plans">
        ${[['month', 'Kuukausi', '3,99 €', '/ kk', 'Peru milloin vain'], ['year', 'Lukuvuosi', '29,90 €', '/ 12 kk', 'Säästä 38 % · 2,49 € / kk']].map(([k, n, p, per, sub]) => `<button class="pro-plan ${plan === k ? 'on' : ''}" data-act="proPlan" data-k="${k}" aria-pressed="${plan === k}">${k === 'year' ? '<span class="pill good sm">Suosituin</span>' : ''}<b>${n}</b><span class="pp-price">${p}<span class="muted sm"> ${per}</span></span><span class="muted sm">${sub}</span></button>`).join('')}
      </div>
      ${store.account ? `<button class="btn primary block lg pro-cta" disabled>${ic('crown', 18)}Pro-tilaus avautuu pian</button><p class="muted xs">Toistaiseksi Pro annetaan ylläpidon kautta. Mitään ei veloiteta.</p>` : `<button class="btn primary block lg pro-cta" data-act="premium">${ic('crown', 18)}Tilaa Pro · ${plan === 'year' ? '29,90 € / vuosi' : '3,99 € / kk'} (demo, ei veloitusta)</button>`}
      <p class="muted xs">Alle 18-vuotiaan tilaukseen tarvitaan huoltajan hyväksyntä. Tilauksen voi perua milloin tahansa.</p>`}
      ${on ? '' : licenseCard()}
      ${perks}
      <section class="card flush"><table class="table pro-table"><thead><tr><th></th><th>Ilmainen</th><th class="pro-col">${ic('crown', 14)} Pro</th></tr></thead>
        <tbody>${rows.map(([a, b, c]) => `<tr><td><b>${a}</b></td><td class="muted">${b}</td><td class="pro-col"><b>${c}</b></td></tr>`).join('')}</tbody></table></section>
    </div>
    <aside class="stack">
      ${AGG ? `<section class="card yo-pack-card"><span class="pack-badge">YO</span><h2>YO-kertauspaketit</h2><p class="muted sm">Täydet harjoituskokeet aineittain, ${PACK_PRICE} kertamaksu.</p><a href="#" class="btn block" data-go="yo">${ic('cap', 16)}YO-harjoittelu ${ic('right', 16)}</a></section>` : ''}
      <section class="card"><h2>Mitä Pro ei tee</h2><ul class="yo-tips"><li>${ic('x', 15)}Ei nopeuta tasoja eikä anna etua tulostauluilla tai viikkohaasteissa</li><li>${ic('x', 15)}Ei myy kolikoita: kuukausilahja on katollinen, ${OP.PRO_GIFT.coins} kolikkoa kuussa</li><li>${ic('x', 15)}Ei lukitse oppisisältöä</li><li>${ic('check', 15)}Kaikki palkinnot ansaitaan opiskelemalla, myös ilman Prota</li></ul></section>
    </aside>
  </div>`;
}

/* ---------------- home header: personal greeting + "Tänään" card ---------------- */
const nextYo = () => yoMine().map(id => ({ s: OP.subject(id), d: OP.yoDate(id) })).filter(x => x.d).sort((a, b) => a.d.localeCompare(b.d))[0] || null;
const dayGoal = () => S().ext.goal || 20;
/* the day streak grows with the day's first answer (OP.streakDay, shared/engine.js; 2026-12-14), not by opening the app */
const streakToast = grew => { if (grew && S().dayStreak > 1) OP.toast(`${ic('flame', 16)} ${S().dayStreak} päivän putki jatkuu`, 'good'); };
function helloText() {
  const s = S(), name = OP.firstName(s.name), n = s.dayStreak, today = s.activity[OP.today()] || 0, rest = restToday();
  if (today >= dayGoal()) return [`Päivän tavoite täynnä, ${name}! 🎉`, `${today} kysymystä tänään. Kaikki tästä eteenpäin on bonusta.`];
  if (today > 0) return [`Hyvää työtä, ${name}!`, `${today}/${dayGoal()} kysymystä tehty tänään. Vielä ${dayGoal() - today}, niin päivän tavoite täyttyy.`];
  if (s.lastDay === OP.today() && n > 1) return [`${name}, ${n} päivän putki jatkuu 🔥`, 'Putki on tältä päivältä kunnossa. Visa kasvattaa vielä päivän tavoitetta.'];
  if (rest) return [`${name}, tänään on lepopäivä`, `${rest}: ${n} päivän putkesi on turvassa. Yksi vastaus silti kasvattaa sitä.`];
  if (n > 1) return [`${name}, pidä ${n} päivän putki käynnissä 🔥`, 'Vastaa tänään yhteenkin kysymykseen, esimerkiksi visaan tai päivän kysymykseen, niin putki jatkuu.'];
  return [`Mitä opiskellaan tänään, ${name}?`, 'Aloita yhdellä visalla, se vie noin kolme minuuttia.'];
}
function helloPills() {
  const L = lv(), nx = nextLevelItem(L.level), yo = nextYo(), dl = OP.dailies(store), W = OP.WEEKLY.current, wr = OP.weeklyBoard(store).find(r => r.me);
  return [
    `<a href="#" class="hp" data-go="profile" data-sec="level">${ic('star', 15)}<span><b>${fmt(L.toNext)} XP</b> tasoon ${L.level + 1}${nx ? ` · seuraavaksi ${esc(nx.name)}` : ''}</span></a>`,
    yo ? `<a href="#" class="hp" data-go="yo">${ic('cap', 15)}<span><b>${OP.daysUntil(yo.d)} pv</b> ${esc(yo.s.short)} YO-kokeeseen</span></a>` : '',
    `<span class="hp">${ic('target', 15)}<span>Päivän haasteet <b>${dl.filter(c => c.done).length}/${dl.length}</b></span></span>`,
    `<a href="#" class="hp" data-go="weekly">${ic('trophy', 15)}<span><b>#${wr.rank}</b> ${esc(W.name)}</span></a>`].join('');
}
function todayCard() {
  const s = S(), goal = dayGoal(), today = s.activity[OP.today()] || 0, pct = Math.min(100, Math.round(today / goal * 100));
  const days = Array.from({ length: 7 }, (_, i) => { const k = OP.dayKey(OP.daysAgo(6 - i)); return { k, v: s.activity[k] || 0, rest: OP.restDay(k, s), d: ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'][new Date(k + 'T12:00').getDay()] }; });
  const max = Math.max(goal, ...days.map(d => d.v));
  return `<section class="today-card" aria-label="Tänään">
    <div class="tc-top"><span class="tc-ring ${pct >= 100 ? 'full' : ''}" style="--p:${pct}"><b>${today}</b><span>/ ${goal}</span></span>
      <div class="tc-txt"><b>Päivän tavoite</b><span class="muted sm">${pct >= 100 ? 'Täynnä!' : `${goal - today} kysymystä jäljellä`}</span>
        <span class="muted xs">+${fmt(s.xpDay[OP.today()] || 0)} XP tänään</span>
        <button class="link link-btn xs" data-act="goal">${ic('settings', 12)}Tavoite ${goal} / pv</button></div></div>
    <div class="tc-bars" aria-label="Viimeiset 7 päivää">${days.map(d => `<span class="tcb ${d.k === OP.today() ? 'now' : ''} ${d.v >= goal ? 'hit' : ''} ${d.rest && !d.v ? 'rest' : ''}" title="${d.v} kysymystä"><i style="height:${Math.max(4, Math.round(d.v / max * 100))}%"></i><span>${d.d}</span></span>`).join('')}</div>
  </section>`;
}

/* ---------------- YO-harjoittelu: endless questions + written tasks (the YO page) ---------------- */
/* sid 'mix' = every subject the student writes (yoMine); order 'weak' = missed questions first, then unseen ones
   from the weakest subjects, then the rest */
/* switching the order keeps the session (stats, review queue) and only picks the next question the new way */
const ytState = (sid, order) => { if (ui.yt && ui.yt.s === sid && ui.yt.order !== order) { ui.yt.order = order; if (!ui.yt.done) ui.yt.q = null; } if (!ui.yt || ui.yt.s !== sid) ui.yt = { s: sid, order, q: null, base: null, sel: null, done: null, n: 0, ok: 0, streak: 0, best: 0, seen: [], round: 1, missed: [] }; return ui.yt; };
const ytSubjects = sid => (sid === 'mix' ? yoMine() : [sid]).map(OP.subject).filter(Boolean);
const ytPool = T => ytSubjects(T.s).flatMap(x => x.courses.flatMap(c => c.chapters.flatMap(ch => ch.questions.filter(OP.isMC))));
const ytWeak = q => { const r = qSeen()[q.id]; if (r && !r.ok) return r.t / 1e14; if (!r) return 1 + (S().mastery[q.chapter.course.subject.id] || 0) / 100; return 3 + r.t / 1e14; };
/* picks T.next from the index and then waits for its subject only, so mixed practice does not need every subject at once.
   T.q stays null until the questions are here (or T.failed); yoPage shows that state. */
const ytNext = T => {
  if (T.next) return ytShow(T);
  const all = ytPool(T);
  /* a missed question comes back after three others */
  const back = T.missed.find(m => T.n - m.at >= 3);
  let q;
  if (back) { q = back.q; T.missed = T.missed.filter(m => m !== back); }
  else {
    let fresh = all.filter(x => !T.seen.includes(x.id) && !T.missed.some(m => m.q === x));
    if (!fresh.length) { T.seen = []; T.round++; fresh = all.filter(x => !T.missed.some(m => m.q === x)); if (T.n) OP.toast(`Kaikki ${fmt(all.length)} kysymystä käyty. Kierros ${T.round} alkaa sekoitettuna.`); }
    if (!fresh.length) fresh = all;
    fresh = OP.shuffle(fresh).sort((a, b) => T.order === 'weak' ? ytWeak(a) - ytWeak(b) : OP.qWeight(a) - OP.qWeight(b)); q = fresh[0]; T.seen.push(q.id);
  }
  T.next = q; ytShow(T);
};
const ytShow = T => {
  const q = T.next, sid = q.chapter.course.subject.id;
  if (!OP.questionsReady(sid)) {
    T.q = null; T.sel = null; T.done = null; if (T.loading || T.failed) return;
    const here = () => ui.yt === T && (app.view === 'yo' || app.view === 'yotrain');
    T.loading = true;
    OP.loadQuestions(sid).then(() => { T.loading = false; if (here()) app.refresh(); }, e => { console.warn('Eduvia questions', e); T.loading = false; T.failed = true; if (here()) app.refresh(); });
    return;
  }
  T.next = null;
  const order = OP.shuffle(q.a.map((_, i) => i));
  T.base = q; T.q = Object.assign({}, q, { answers: order.map(i => q.a[i]), correct: order.indexOf(q.c) }); T.sel = null; T.done = null;
};
const ytPick = i => { const T = ui.yt; if (!T || T.done) return; T.sel = i; app.refresh(); };
const ytCheck = () => {
  const T = ui.yt; if (!T || T.done || T.sel == null) return;
  const ok = T.sel === T.q.correct, s = S(), t = OP.today();
  T.done = { ok, back: T.missed.length }; T.n++;
  if (ok) { T.ok++; T.streak++; T.best = Math.max(T.best, T.streak); } else { T.streak = 0; T.missed.push({ q: T.base, at: T.n }); }
  noteAnswer(T.base, ok);
  const gx = OP.evXp(ok ? 4 : 1); s.xp += gx; if (ok) s.coins += OP.evCoins(2); s.activity[t] = (s.activity[t] || 0) + 1; s.xpDay[t] = (s.xpDay[t] || 0) + gx;
  s.stats.answered++; if (ok) s.stats.correct++; streakToast(OP.streakDay(s));
  const e = s.ext, sid = T.base.chapter.course.subject.id; e.ytCount = e.ytCount || {}; e.ytCount[sid] = (e.ytCount[sid] || 0) + 1; store.save(); app.refresh();
};
const ytGo = () => { ytNext(ui.yt); app.refresh(); };
const essays = () => { const e = S().ext; e.essays = e.essays || {}; return e.essays; };
/* AI check (2026-12-23, supabase/functions/essay-check): the server decides who gets it (essay_status); without it the
   student ticks the features of a good answer as before */
const esAiLoad = () => { if (ui.esStat !== undefined || !(OP.auth && OP.auth.session)) return; ui.esStat = null;
  OP.auth.rpc('essay_status').then(r => { if (!r || !r.on) return; ui.esStat = r; const f = document.activeElement; if (!f || f.id !== 'es-text') app.refresh(); }).catch(() => {}); };
const esScore = (task, d) => d.ai ? d.ai.score : Math.round((d.checks || []).length / task.points.length * task.pts);
const words = t => (t.trim().match(/\S+/g) || []).length;
const ES_MAX = 12000; /* the server's MAX_CHARS (essay-check/grade.ts); only the AI check has a limit */
const esOver = t => !!ui.esStat && t.trim().length > ES_MAX;
const esCount = t => `${words(t)} sanaa · ${fmt(t.trim().length)}${ui.esStat ? ` / ${fmt(ES_MAX)}` : ''} merkkiä${esOver(t) ? '. Vastaus on liian pitkä tarkistettavaksi.' : ''}`;
function yoPage(p = {}) {
  const mode = p.m === 'write' ? 'write' : 'mc', mine = yoMine();
  const sid = p.s && (p.s === 'mix' || OP.subject(p.s)) ? p.s : 'mix', order = ui.ytOrder === 'weak' ? 'weak' : 'mix';
  const chips = mine.concat(sid !== 'mix' && !mine.includes(sid) ? [sid] : []).filter(id => mode === 'mc' || OP.yoTasks(id).length);
  const picker = `<div class="yt-subj"><a href="#" class="fchip ${sid === 'mix' ? 'on' : ''}" data-go="yo" data-s="mix" data-m="${mode}">${ic('layers', 13)}Kaikki omat aineet</a>
    ${chips.map(id => { const x = OP.subject(id); return `<a href="#" class="fchip ${id === sid ? 'on' : ''}" data-go="yo" data-s="${id}" data-m="${mode}">${esc(x.short)}</a>`; }).join('')}
    <button class="fchip" data-act="yoOther">${ic('plus', 13)}Muu aine</button></div>`;
  const nTasks = mine.reduce((n, id) => n + OP.yoTasks(id).length, 0);
  const head = `<div class="page-h"><div><p class="eyebrow">Ylioppilaskirjoitukset · kevät 2027</p><h1>YO-harjoittelu</h1>
    <p class="lead">Harjoittele omia kirjoitusaineitasi niin kauan kuin jaksat, ja kirjoita esseitä ja pitkiä vastauksia kuten kokeessa.</p></div></div>
  ${yoStrip()}
  <div class="seg yt-mode"><a href="#" class="${mode === 'mc' ? 'on' : ''}" data-go="yo" data-s="${sid}" data-m="mc">${ic('target', 15)} Loputon harjoittelu</a><a href="#" class="${mode === 'write' ? 'on' : ''}" data-go="yo" data-s="${sid}" data-m="write">${ic('book', 15)} <span>Esseet<span class="hide-sm"> ja pitkät vastaukset</span></span>${nTasks ? ` <span class="muted xs">${nTasks}</span>` : ''}</a></div>
  ${picker}`;
  if (mode === 'write') {
    const task = ui.essay && OP.yoTask(ui.essay) && (sid === 'mix' || OP.yoTask(ui.essay).id.startsWith(sid + '-')) ? OP.yoTask(ui.essay) : null;
    if (task) return head + essayView(task);
    const subs = sid === 'mix' ? mine.filter(id => OP.yoTasks(id).length) : [sid];
    return head + (subs.length ? subs.map(id => `${subs.length > 1 ? `<h2 class="es-subj">${code(OP.subject(id))} ${esc(OP.subject(id).name)}</h2>` : ''}${essayList(id, OP.yoTasks(id))}`).join('')
      : '<p class="muted">Valitsemillesi aineille ei ole vielä kirjoitustehtäviä. Valitse yltä muu aine.</p>')
      + `<p class="muted xs yt-note">Kirjoitat vastauksen, ja sen jälkeen vertaat sitä hyvän vastauksen piirteisiin. Saat pistearvion omasta arviostasi, ei virallista YO-pisteytystä.</p>`;
  }
  if (sid === 'mix' && !mine.length) return head + '<p class="muted">Valitse ensin aineet, jotka kirjoitat (Omat aineet yllä).</p>';
  const T = ytState(sid, order);
  if (!T.q) ytNext(T);
  if (!T.q) return head + `<section class="card yt-wait">${T.failed ? '<p role="alert">Kysymysten lataus ei onnistunut. Tarkista verkkoyhteys.</p><button class="btn primary" data-act="ytRetry">Yritä uudelleen</button>' : '<p role="status"><span class="spinner sm"></span> Ladataan kysymyksiä…</p>'}</section>`;
  const q = T.q, d = T.done, acc = T.n ? Math.round(T.ok / T.n * 100) : 0, qs = q.chapter.course.subject;
  const total = ytSubjects(sid).reduce((n, x) => n + x.qCount, 0);
  return head + `
  <div class="row wrap between yt-bar"><div class="seg sm yt-order"><button class="${order === 'mix' ? 'on' : ''}" data-act="ytOrder" data-o="mix">${ic('refresh', 14)} Sekoitettu</button><button class="${order === 'weak' ? 'on' : ''}" data-act="ytOrder" data-o="weak">${ic('target', 14)} Heikoimmat ensin</button></div>
    <span class="muted xs">${fmt(total)} kysymystä · ei aikarajaa${AGG ? ' eikä energiaa' : ''}</span></div>
  <div class="yt-stats"><div><span class="muted xs">Vastattu</span><b>${T.n}</b></div><div><span class="muted xs">Oikein</span><b>${T.ok}${T.n ? ` · ${acc} %` : ''}</b></div>
    <div><span class="muted xs">Putki</span><b>${ic('flame', 15, 'flame')} ${T.streak}</b></div><div><span class="muted xs">Kierros</span><b>${T.round}</b></div>
    <div><span class="muted xs">Kertaukseen</span><b>${T.missed.length}</b></div></div>
  ${(() => { const tools = scratchHTML('y' + T.n + ':' + q.id, qs.id, true) + (calcOk(qs.id) ? calcPane({ inline: true }) : '');
    /* wide screens: scratch paper and calculator sit in a column on the card's right (a/style.css .yt-card.has-tools) */
    return `<section class="yt-card${tools ? ' has-tools' : ''}">
    <div class="qtag">${code(qs)}<span>${esc(q.chapter.course.code)} · ${esc(q.chapter.name)}</span><span class="diff d${q.d}">${OP.DIFF[q.d]}</span></div>
    <h2 class="yt-q">${qText(q.q)}</h2>${tools ? `<div class="yt-tools">${tools}</div>` : ''}`; })()}
    <div class="qo-answers">${q.answers.map((a, i) => { const cls = d ? (i === q.correct ? 'right' : i === T.sel ? 'wrong' : 'dim') : T.sel === i ? 'sel' : '';
      return `<button class="ans ${cls}" data-act="ytPick" data-i="${i}" ${d ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${mx(a)}</span></button>`; }).join('')}</div>
    ${d ? `<div class="qo-res ${d.ok ? 'ok' : 'no'}"><b>${d.ok ? `${ic('check', 18)} Oikein! +4 XP, +2 kolikkoa` : `${ic('refresh', 18)} Ei vielä. Tämä kysymys palaa kolmen kysymyksen päästä.`}</b><p>${mx(q.e)}</p></div>
      <button class="btn primary lg" data-act="ytNext" id="ytNextBtn">Seuraava ${ic('arrowRight', 16)}</button>`
      : `<button class="btn primary lg" data-act="ytCheck" ${T.sel == null ? 'disabled' : ''}>Tarkista</button><span class="muted xs">1–${q.answers.length} valitse · Enter tarkista</span>`}
  </section>
  <p class="muted xs yt-note">Väärin menneet kysymykset palaavat kolmen kysymyksen päästä. Heikoimmat ensin: aiemmin väärin menneet, sitten heikoimpien aineidesi uudet kysymykset.</p>
  ${nativeAd(sid === 'mix' ? (mine[0] || 'maa') : sid, 'yo')}`;
}
function essayList(sid, tasks) {
  esAiLoad();
  const E = essays();
  if (!tasks.length) return '<p class="muted">Tälle aineelle ei ole vielä kirjoitustehtäviä.</p>';
  return `<div class="es-list">${tasks.map(t => { const d = E[t.id];
    return `<article class="es-item"><div class="row between"><span class="pill sm">${esc(t.kind)}</span><span class="muted xs">${t.pts} p · noin ${t.mins} min</span></div>
      <b>${esc(t.title)}</b><p class="muted sm">${esc(t.prompt)}</p>
      <div class="row between"><span class="muted xs">${d && d.rated ? `${ic('check', 12)} Arvioitu ${esScore(t, d)}/${t.pts} p` : d && d.text ? `Luonnos · ${words(d.text)} sanaa` : esc(t.len)}</span>
        <button class="btn sm primary" data-act="esOpen" data-id="${t.id}">${d && d.text ? 'Jatka' : 'Aloita'}</button></div></article>`; }).join('')}</div>
`;
}
/* the AI's review of the answer */
function essayAiCard(t, d) {
  const a = d.ai, q = x => x ? `<q data-me>${esc(x)}</q>` : '', list = (cls, icon, h, items) => items.length ? `<div class="es-ai-g ${cls}"><h3>${ic(icon, 16)}${h}</h3><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul></div>` : '';
  const diff = a.prev == null ? 0 : a.score - a.prev;
  return `<section class="card es-ai" aria-labelledby="es-ai-h"><h2 id="es-ai-h">Tekoälyn arvio</h2>
      <div class="es-score"><span class="muted sm">Pistearvio${diff ? ` · ${diff > 0 ? '+' : '−'}${Math.abs(diff)} p edelliseen` : ''}</span><b>${a.score} / ${t.pts} p</b></div>
      <p>${esc(a.summary)}</p>
      ${list('good', 'check', 'Mikä onnistui', a.good.map(x => esc(x.text) + q(x.quote)))}
      ${list('bad', 'x', 'Korjattavaa', a.errors.map(x => q(x.quote) + esc(x.fix)))}
      ${list('miss', 'target', 'Mitä puuttuu', a.missing.map(esc))}
      ${list('tip', 'bulb', 'Näin parannat', a.tips.map(esc))}
      <div class="row wrap"><button class="btn primary" data-act="esEdit">${ic('book', 16)}Muokkaa ja tarkista uudelleen</button><button class="btn" data-act="esAiWrong">${ic('flag', 16)}Arvio on väärin</button></div>
      <p class="muted xs">Tekoäly voi erehtyä, joten tarkista tärkeät asiat oppikirjasta. Tämä on harjoitusarvio, ei virallinen YO-pistemäärä.${ui.esStat ? ` Tarkistuksia jäljellä tänään: ${ui.esStat.left}.` : ''}</p></section>`;
}
function essayView(t) {
  const E = essays(), d = E[t.id] = E[t.id] || { text: '', checks: [] }, review = ui.esReview, ai = ui.esStat, busy = ui.esBusy === t.id;
  const w = words(d.text);
  return `<section class="es-task card"><div class="row between"><span class="pill">${esc(t.kind)} · ${t.pts} p</span><button class="btn sm ghost" data-act="esClose">${ic('arrowLeft', 14)}Kaikki tehtävät</button></div>
    <h2>${esc(t.title)}</h2><p>${esc(t.prompt)}</p><p class="muted xs">Suositusaika noin ${t.mins} min · ${esc(t.len)}</p></section>
  ${review ? `${ai && d.ai ? essayAiCard(t, d) : `<section class="card es-review"><h2>Vertaa vastaustasi hyvän vastauksen piirteisiin</h2><p class="muted sm">Rastita kohdat, jotka vastauksessasi on. Ole rehellinen: arvio on vain sinua varten.</p>
      <div class="es-checks">${t.points.map((pt, i) => `<label class="es-ck"><input type="checkbox" data-esck="1" data-i="${i}" ${d.checks.includes(i) ? 'checked' : ''}><span>${esc(pt)}</span></label>`).join('')}</div>
      <div class="es-score"><span class="muted sm">Pistearvio</span><b id="es-sc">${esScore(t, d)} / ${t.pts} p</b></div>
      <div class="row wrap"><button class="btn primary" data-act="esRate">${ic('check', 16)}Tallenna arvio</button><button class="btn" data-act="esEdit">${ic('book', 16)}Muokkaa vastausta</button></div>
      <p class="muted xs">Arvion teet itse: Eduvia ei vielä arvioi kirjoitettuja vastauksia automaattisesti.</p></section>`}
    ${t.model ? `<section class="card es-model"><h2>Malliratkaisu</h2><p class="muted sm">Yksi tapa ratkaista tehtävä. Muutkin perustellut ratkaisutavat ovat oikein.</p><ol class="es-steps">${t.model.map(m => `<li>${stepText(m)}</li>`).join('')}</ol></section>` : ''}
    <details class="card es-own"><summary>Oma vastauksesi (${w} sanaa)</summary><p class="es-text" data-me>${esc(d.text) || '<span class="muted">Tyhjä vastaus</span>'}</p></details>`
  : `<section class="card es-write"><textarea id="es-text" class="es-area" placeholder="Kirjoita vastauksesi tähän. Luonnos tallentuu automaattisesti." spellcheck="true"${busy ? ' disabled' : ''}>${esc(d.text)}</textarea>
      ${ai && ui.esErr ? `<p class="es-err" role="alert">${esc(ui.esErr)}</p>` : ''}
      <div class="row between wrap"><span class="muted sm${esOver(d.text) ? ' over' : ''}" id="es-count">${esCount(d.text)}</span>
        <div class="row"><span class="muted xs" id="es-saved">${d.text ? 'Luonnos tallennettu' : ''}</span>${ai ? `<button class="btn primary" data-act="esAi" ${busy || !ai.left || esOver(d.text) ? 'disabled' : ''}>${ic('check', 16)}${busy ? 'Tarkistetaan…' : 'Tarkista vastaus'}</button>` : `<button class="btn primary" data-act="esReview">${ic('check', 16)}Valmis: arvioi vastaus</button>`}</div></div>
      ${ai ? `<p class="muted xs" ${busy ? 'role="status"' : ''}>${busy ? 'Vastaustasi tarkistetaan. Tämä kestää yleensä alle minuutin.' : `Arvion tekee tekoäly, ei ihminen. Vastauksesi lähetetään Anthropicille, joka käsittelee sen myös EU:n ulkopuolella. Älä kirjoita siihen nimiä tai muita henkilötietoja. <a href="../tietosuoja/#tekoaly" target="_blank" rel="noopener">Lue lisää</a>. ${ai.left ? `Tarkistuksia jäljellä tänään: ${ai.left}.` : 'Päivän tarkistukset on käytetty. Luonnoksesi on tallessa huomiseen.'}`}</p>
      ${d.ai && !busy ? `<button class="btn sm ghost" data-act="esShowAi">Näytä edellinen arvio (${d.ai.score}/${t.pts} p)</button>` : ''}` : ''}</section>`}`;
}

/* ---------------- actions ---------------- */
const openSetup = d => { ui.sheet = { subjectId: d.s || (d.ch ? d.ch.split('.')[0] : d.c.split('.')[0]), courseId: d.c, chapterId: d.ch, length: 5, difficulty: 'all', timer: 0, tasks: 'all' }; preloadQuestions(ui.sheet.subjectId); };
/* every quiz start passes through here: an interstitial may play first, never mid-quiz */
const startQuiz = opts => {
  const free = opts.mock || premium();
  if (AGG && !free && energy().left <= 0) { ui.sheet = null; ui.energy = { opts, ch: opts.chapterId }; app.refresh(); return; }
  ui.sheet = null; ui.energy = null; ui.quitAsk = false; ui.esAsk = null; ui.report = null;
  /* typed and written tasks only in untimed practice quizzes (not in timed ones, course exams or YO mock exams) */
  opts.rich = opts.tasks !== 'mc' && !opts.timer && !opts.exam && !opts.mock;
  const go = () => withQuestions(opts.subjectId || 'maa', () => { if (AGG && !free) { energy().left--; store.save(); } ui.quiz = OP.createQuiz(opts); ui.typed = null; ui.result = null; app.go('quiz'); });
  preloadQuestions(opts.subjectId || 'maa'); /* during a possible interstitial */
  /* no interstitial straight after a rewarded ad the student just watched */
  const skip = ui.skipInter || opts.mock; ui.skipInter = false; /* and never in front of paid content */
  if (!skip && !CLEAN && OP.shouldInterstitial(store)) { app.refresh(); OP.interstitial(store, { subjectId: opts.subjectId, onDone: go }); } else go();
};
const finish = () => { ui.result = OP.finishQuiz(store, ui.quiz); OP.noteQuizDone(store); streakToast(ui.result.streakUp);
  /* an invited new user: the server pays the invite reward when this progress is saved; show it soon after */
  if (store.account && ui.ref && ui.ref.invited && ui.ref.invited.status === 'pending') setTimeout(() => OP.auth.push().then(() => loadRefs()).catch(() => {}), 1500);
  ui.quiz.log.forEach(l => { const q = ui.quiz.questions[l.qi]; if (q && !q.retry) { noteAnswer(q, l.correct); if (l.self) qSeen()[q.id].self = 1; } });
  ui.quiz.log.filter(l => ui.quiz.questions[l.qi] && ui.quiz.questions[l.qi].retry).forEach(l => noteAnswer(ui.quiz.questions[l.qi], l.correct, false));
  { const o = ui.quiz.opts, e = S().ext, acc = ui.result.sum.accuracy;
    if (o.exam) { e.examBest = e.examBest || {}; e.examBest[o.courseId] = Math.max(e.examBest[o.courseId] || 0, acc); }
    if (o.mock && !o.sample) { e.mockBest = e.mockBest || {}; e.mockBest[o.subjectId] = Math.max(e.mockBest[o.subjectId] || 0, acc); e.mockN = (e.mockN || 0) + 1; }
    if (AGG && !premium() && !o.mock && ui.result.perfect) { energy().left++; ui.result.energyBack = true; }
    store.save(); }
  { const W = OP.WEEKLY.current, e = S().ext; if (W.subjects.includes(ui.quiz.subject.id) && !W.ended && !W.cancelled) { e.weekly = e.weekly || {}; e.weekly[W.id] = (e.weekly[W.id] || 0) + ui.result.sum.correct; store.save(); } } app.go('results', {}, { replace: true }); };
/* select first, then confirm; a wrong answer re-queues the question at the end (until it is answered right) */
const tyFinal = (ok, input, attempt, miss) => { const z = ui.quiz; ui.typed.miss = ok ? null : miss || null;
  const r = OP.quizAnswerTyped(z, { ok, input, attempt }); if (!r.correct) OP.quizRequeue(z); app.refresh(); if (LUMO && r.correct) cheer(z); };
const answer = i => { const z = ui.quiz; if (!z || z.answered) return; const r = OP.quizAnswer(z, i); if (!r.correct) OP.quizRequeue(z); ui.sel = null; app.refresh(); if (LUMO && r.correct) cheer(z); };
/* A3 (Lumo): a short encouragement pops up beside the answer the student chose when it was right
   (outside its outer edge, never over the answers) and then flies up off the screen */
const CHEERS = ['Mahtavaa!', 'Laudaattori tulossa!', 'Huippua!', 'Loistavaa!', 'Nappiin!', 'Upeaa!', 'Juuri noin!', 'Sä osaat tän!', 'Kympin veto!', 'Olet ässä!', 'Tyylipuhdas!', 'Hienoa työtä!',
  'Hienoa!', 'Erinomaista!', 'Täydellistä!', 'Just noin!', 'Hyvä sä!', 'Napakymppi!', 'Taitavaa!', 'Ihan huippua!', 'Hyvin menee!', 'Mahtava suoritus!', 'Kova!', 'Siistiä!'];
const STREAK_CHEERS = ['Putki kuumana!', 'Liekeissä!', 'Vauhti päällä!', 'Kova putki!', 'Putki jatkuu!', 'Vauhdissa!'];
const RETRY_CHEERS = ['Nyt meni!', 'Korjattu!', 'Opit sen!', 'Nyt osui!', 'Sinnikästä!', 'Nyt se meni nappiin!'];
let lastCheer = '';
/* the layout right after app.refresh() is not final yet (the answers sit ~200 px lower for a frame), so measure
   two frames later; the timer covers a hidden tab where requestAnimationFrame doesn't run */
function cheer(z) {
  const pool = z.last && z.last.retry ? RETRY_CHEERS : z.streak >= 3 && Math.random() < 0.5 ? STREAK_CHEERS : CHEERS;
  let text; do { text = pool[Math.floor(Math.random() * pool.length)]; } while (text === lastCheer && pool.length > 1);
  lastCheer = text;
  let done = false; const go = () => { if (!done) { done = true; cheerAt(text); } };
  requestAnimationFrame(() => requestAnimationFrame(go)); setTimeout(go, 120);
}
function cheerAt(text) {
  const ans = document.querySelector('.answers .ans.right'), btn = ans || document.querySelector('.qwrap .feedback.ok .fb-h'); if (!btn) return;
  const el = document.createElement('div');
  el.className = 'cheer'; el.setAttribute('aria-hidden', 'true'); el.textContent = text;
  el.style.visibility = 'hidden'; document.body.appendChild(el);
  /* all maths in CSS px: rects are in screen px, the page itself is zoomed on large screens (see a3/style.css) */
  const Z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1, px = v => v / Z;
  const b = btn.getBoundingClientRect(), r = { l: px(b.left), t: px(b.top), w: px(b.width), h: px(b.height) };
  const W = px(innerWidth), pw = el.offsetWidth, ph = el.offsetHeight, gap = 14, edge = 8;
  /* which side: the answer's column; in a single column, alternate by position so it still depends on the answer */
  let side = 1, grid = null;
  if (ans) {
    grid = ans.parentElement; const g = grid.getBoundingClientRect(), i = [...grid.children].indexOf(ans);
    side = b.width < g.width * 0.75 ? (b.left + b.width / 2 < g.left + g.width / 2 ? -1 : 1) : (i % 2 ? 1 : -1);
  }
  const room = side < 0 ? r.l - gap - edge : W - (r.l + r.w) - gap - edge;
  let x, y;
  if (room >= pw) { /* beside the answer, vertically centred on it */
    x = side < 0 ? r.l - gap - pw : r.l + r.w + gap; y = r.t + (r.h - ph) / 2;
  } else { /* no room beside it: on the answer's side of the empty band under the answers, where the quiz tools were
             (A3 keeps them as an invisible .qt-ghost after checking); without that band, just above the answers */
    x = side < 0 ? r.l : r.l + r.w - pw;
    const g = grid ? grid.getBoundingClientRect() : b, ghost = grid && grid.nextElementSibling;
    if (ghost && ghost.classList.contains('qt-ghost')) {
      const top = px(g.bottom), next = ghost.nextElementSibling, bottom = px((next || ghost).getBoundingClientRect().top);
      y = top + Math.max(6, (bottom - top - ph) / 2);
    } else y = px(g.top) - ph - 8;
  }
  x = Math.max(edge, Math.min(W - pw - edge, x));
  el.style.left = Math.round(x) + 'px'; el.style.top = Math.round(y) + 'px'; el.style.visibility = '';
  const tilt = side * (4 + Math.random() * 4), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fly = Math.round(y + ph + 90), drift = side * Math.round(100 + Math.random() * 80); /* far enough to leave the top of the screen */
  const anim = reduce
    ? el.animate([{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .75 }, { opacity: 0 }], { duration: 1500, fill: 'forwards' })
    : el.animate([
        { opacity: 0, transform: 'scale(.5) rotate(0deg)', easing: 'cubic-bezier(.2, 1.4, .4, 1)' },
        { opacity: 1, transform: `scale(1.08) rotate(${tilt / 2}deg)`, offset: .14 },
        { opacity: 1, transform: `translate(${side * 6}px, -6px) scale(1) rotate(${tilt / 2}deg)`, offset: .42, easing: 'cubic-bezier(.5, 0, .9, .5)' },
        { opacity: 1, transform: `translate(${drift * .6}px, ${-fly * .75}px) scale(.95) rotate(${tilt * 1.6}deg)`, offset: .88 },
        { opacity: 0, transform: `translate(${drift}px, ${-fly}px) scale(.9) rotate(${tilt * 2}deg)` }
      ], { duration: 1500, fill: 'forwards' });
  anim.onfinish = () => el.remove(); setTimeout(() => el.remove(), 2000);
}
const pick = i => {
  const z = ui.quiz; if (!z || z.answered || z.hidden.includes(i)) return;
  ui.sel = i;
  document.querySelectorAll('.ans[data-act="pick"]').forEach(b => { const on = Number(b.dataset.i) === i; b.classList.toggle('sel', on); b.setAttribute('aria-checked', on); });
  const c = document.getElementById('checkBtn'); if (c) c.disabled = false;
};
const actions = {
  setup(d) { ui.challenge = null; openSetup(d); app.refresh(); },
  closeSheet() { ui.sheet = null; ui.challenge = null; app.refresh(); },
  opt(d) { ui.sheet[d.k] = d.k === 'difficulty' || d.k === 'tasks' ? d.v : Number(d.v); app.refresh(); },
  start() { startQuiz(Object.assign({}, ui.sheet)); },
  challenge(d) { const c = CHALLENGES[d.i]; ui.challenge = c; openSetup({ ch: c.key }); app.refresh(); },
  sendChallenge(d) { OP.toast(`${ic('check', 16)} Haaste lähetetty: ${esc(OP.firstName(d.n))} näkee ennätyksesi (demo)`, 'good'); },
  answer(d) { answer(Number(d.i)); },
  pick(d) { pick(Number(d.i)); },
  check() { const z = ui.quiz; if (z && !OP.isMC(OP.quizCurrent(z))) return OP.quizCurrent(z).t === 'open' ? (ui.typed && ui.typed.phase === 'assess' ? actions.tyRate() : actions.tyReview()) : actions.tyCheck(); if (ui.sel != null) answer(ui.sel); },
  /* typed answer: one more try after a wrong one (with a diagnosis or the first step as a hint), then the worked solution */
  tyCheck() {
    const z = ui.quiz; if (!z || z.answered) return; const q = OP.quizCurrent(z), T = tState(z, q), inp = document.getElementById('ty-in');
    if (inp) { if (inp.meSync) inp.meSync(); T.text = inp.value; }
    const r = OP.checkTyped(q, T.text);
    if (r.empty) { T.msg = 'Kirjoita ensin vastaus.'; return app.refresh(); }
    if (r.parse) { T.msg = 'Vastausta ei voitu lukea luvuksi. Käy esim. 3,5 · 7/2 · −4 · 2√3 · 3π/4' + ([].concat(q.x.ans).length > 1 ? ' · −2 tai 3.' : '.'); return app.refresh(); }
    T.msg = null;
    if (!r.ok && !T.try1) { T.try1 = { input: T.text, miss: r.miss, latex: T.latex || null }; return app.refresh(); }
    tyFinal(r.ok, T.text, T.try1 ? 2 : 1, r.miss || (T.try1 && T.try1.miss));
  },
  tyGiveUp() { const z = ui.quiz; if (!z || z.answered) return; const T = tState(z, OP.quizCurrent(z)); tyFinal(false, T.try1 ? T.try1.input : T.text, 2, T.try1 && T.try1.miss); },
  tyIns(d) { const el = document.getElementById('ty-in'); if (!el) return; const a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a;
    el.value = el.value.slice(0, a) + d.s + el.value.slice(b); el.focus(); el.setSelectionRange(a + d.s.length, a + d.s.length); if (ui.typed) ui.typed.text = el.value; },
  tyReview() { const z = ui.quiz; if (!z || z.answered) return; const T = tState(z, OP.quizCurrent(z)), el = document.getElementById('ty-area'); if (el) T.text = el.value;
    if (T.text.trim().length < 3) { T.msg = 'Kirjoita ensin oma vastauksesi. Vasta sitten näet malliratkaisun.'; return app.refresh(); }
    T.msg = null; T.phase = 'assess'; app.refresh(); },
  tyEdit() { if (ui.typed) { ui.typed.phase = 'write'; app.refresh(); } },
  tyRate() { const z = ui.quiz; if (!z || z.answered) return; const q = OP.quizCurrent(z), T = tState(z, q), n = (q.x.crit || []).length || 1;
    const r = OP.quizAnswerTyped(z, { share: T.checks.length / n, input: T.text }); app.refresh(); if (LUMO && r.correct) cheer(z); },
  fifty() { const z = ui.quiz; if (!z || z.answered || z.hidden.length) return; if (S().inv.hint <= 0) { ui.toolOffer = 'fifty'; return app.refresh(); }
    if (OP.quizFifty(store, z)) { ui.toolOffer = null; if (ui.sel != null && z.hidden.includes(ui.sel)) ui.sel = null; app.refresh(); } },
  buyFifty() { const r = OP.buy(store, 'hint-5050'); OP.toast(r.ok ? `${ic('check', 16)} +3 × 50/50` : esc(r.msg), r.ok ? 'good' : 'bad'); if (r.ok) { ui.toolOffer = null; actions.fifty(); } },
  clue() { const z = ui.quiz; if (!z || z.answered) return; z.clues = z.clues || {}; if (z.clues[z.i]) return;
    if (S().coins < CLUE_PRICE) return OP.toast(`Vihje maksaa ${CLUE_PRICE} kolikkoa`, 'bad');
    S().coins -= CLUE_PRICE; store.save(); z.clues[z.i] = clueFor(OP.quizCurrent(z)); app.refresh(); },
  next() { ui.sel = null; ui.toolOffer = null; if (OP.quizNext(ui.quiz)) app.render(); else finish(); },
  /* quitting loses the quiz's points, so ask first once something has been answered */
  calcToggle(d, el, e) { if (e) e.preventDefault(); CALC.setOpen(!CALC.isOpen()); app.refresh();
    if (CALC.isOpen()) setTimeout(() => { const i = document.getElementById('calc-in'); if (!i) return; if (!matchMedia('(min-width: 1280px)').matches || i.closest('.inline')) i.closest('#calc-pane').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (matchMedia('(pointer: fine)').matches) i.focus({ preventScroll: true }); }, 30); },
  quit() { const z = ui.quiz; if (z && z.log.length && !ui.quitAsk) { ui.quitAsk = true; app.refresh(); setTimeout(() => { const b = document.querySelector('.qa-sheet [data-act=quitCancel]'); if (b) b.focus(); }, 0); return; }
    ui.quitAsk = false; ui.quiz = null; OP.toast('Visa keskeytetty. Pisteitä ei tallennettu.'); app.back(); },
  quitCancel() { ui.quitAsk = false; app.refresh(); },
  reportOpen() { const z = ui.quiz; if (!z || !z.last) return; ui.report = { q: OP.quizCurrent(z), last: z.last }; app.refresh();
    setTimeout(() => { const r = document.querySelector('.rp-sheet input[name="rp-reason"]'); if (r) r.focus(); }, 0); },
  reportClose() { ui.report = null; app.refresh(); },
  fbOpen() { closeMenu(); ui.fb = ui.fb || { kind: 'bug', text: '' }; ui.fb.page = (app.view || 'home') + (ui.quiz && ui.quiz.label ? ' · ' + ui.quiz.label : ''); app.refresh();
    setTimeout(() => { const el = document.getElementById('fb-text'); if (el) el.focus(); }, 0); },
  fbClose() { ui.fb = null; app.refresh(); },
  urOpen(d) { closeMenu(); if (!store.account) return OP.toast('Kirjaudu sisään, niin voit lähettää ilmoituksen', 'bad');
    const where = { profiili: 'Profiili', tulostaulu: 'Tulostaulu', kaksintaistelu: 'Kaksintaistelu', valikko: 'Käyttäjävalikko' }[d.ctx] || d.ctx || 'Eduvia';
    ui.ur = { nick: d.n || '', where, ctx: where + ' · ' + (app.view || 'home'), reason: '', text: '' }; app.refresh();
    setTimeout(() => { const r = document.querySelector('.ur-sheet input[name="ur-reason"]'); if (r) r.focus(); }, 0); },
  urClose() { ui.ur = null; app.refresh(); },
  async urSend() {
    const R = ui.ur; if (!R || R.sending) return;
    const pick = document.querySelector('.ur-sheet input[name="ur-reason"]:checked'), el = document.getElementById('ur-text'), ni = document.getElementById('ur-nick');
    if (el) R.text = el.value; if (ni) R.nickIn = ni.value; if (pick) R.reason = pick.value;
    if (!R.reason) return OP.toast('Valitse ilmoituksen syy', 'bad');
    if (R.reason === 'other' && R.text.trim().length < 3) { OP.toast('Kerro lyhyesti, mistä on kyse', 'bad'); if (el) el.focus(); return; }
    const nick = R.nick || (R.nickIn || '').trim();
    R.sending = true; app.refresh();
    try { await OP.auth.sendReport(nick || null, R.reason, R.text, R.ctx); ui.ur = null; app.refresh(); OP.toast(`${ic('check', 16)} Kiitos! Ilmoitus lähetettiin ylläpidolle.`, 'good'); }
    catch (e) { R.sending = false; app.refresh(); OP.toast(`Lähetys epäonnistui: ${esc(e.status === 404 ? 'ilmoitukset eivät ole vielä käytössä' : e.message || 'tuntematon virhe')}. Tekstisi on tallessa, yritä uudelleen.`, 'bad'); }
  },
  fbKind(d) { if (!ui.fb) return; const el = document.getElementById('fb-text'); if (el) ui.fb.text = el.value; ui.fb.kind = d.k; app.refresh(); },
  async fbSend() {
    const F = ui.fb; if (!F || F.sending) return;
    const el = document.getElementById('fb-text'); if (el) F.text = el.value;
    if ((F.text || '').trim().length < 3) { OP.toast('Kirjoita vähän tarkemmin, mitä tarkoitat', 'bad'); if (el) el.focus(); return; }
    F.sending = true; app.refresh();
    try { await OP.auth.sendFeedback(F.kind, F.text, F.page); ui.fb = null; app.refresh(); OP.toast(`${ic('check', 16)} Kiitos! Palaute lähetettiin.`, 'good'); }
    catch (e) { F.sending = false; app.refresh(); OP.toast(`Lähetys epäonnistui: ${esc(e.message || 'tuntematon virhe')}. Tekstisi on tallessa, yritä uudelleen.`, 'bad'); }
  },
  reportSend() {
    const R = ui.report; if (!R) return;
    const pick = document.querySelector('.rp-sheet input[name="rp-reason"]:checked');
    if (!pick) return OP.toast('Valitse, mikä kysymyksessä on vialla', 'bad');
    const el = document.getElementById('rp-text'), comment = el ? el.value : '';
    if (pick.value === 'other' && !comment.trim()) { OP.toast('Kerro lyhyesti, mikä on vialla', 'bad'); if (el) el.focus(); return; }
    const L = R.last, q = R.q;
    const given = L.input != null ? L.input : q.answers && L.choice >= 0 ? q.answers[L.choice] : null;
    OP.reportQuestion(q, { reason: pick.value, comment, given, app: LUMO ? 'a3' : AGG ? 'a2' : 'a' });
    ui.report = null; app.refresh();
    OP.toast(`${ic('check', 16)} Kiitos! Ilmoitus tallennettiin, ja tarkistamme kysymyksen.`, 'good');
  },
  retry() { startQuiz(Object.assign({}, ui.quiz.opts)); },
  double() { rewarded({ reward: ui.result.coins, subjectId: ui.quiz.subject.id }, n => { if (OP.grantAd(store, n)) { ui.result.bonusClaimed = true; OP.toast(`+${n} bonuskolikkoa`, 'good'); app.refresh(); } }); },
  ad() { rewarded({}, n => { OP.grantAd(store, n); OP.toast(`${coinIc(16)} +${n} kolikkoa lisätty`, 'good'); app.refresh(); }); },
  adHint() { rewarded({ reward: 1, label: '50/50-vihje', subjectId: ui.sheet ? ui.sheet.subjectId : ui.quiz && ui.quiz.subject.id }, () => { OP.grantAd(store, 0); S().inv.hint++; store.save(); OP.toast(`${ic('bulb', 16)} +1 vihje`, 'good'); if (app.view === 'quiz' && ui.toolOffer) { ui.toolOffer = null; actions.fifty(); } else app.refresh(); }); },
  buyFreeze() { if (S().coins < FREEZE_PRICE) return OP.toast(`Tarvitset ${FREEZE_PRICE} kolikkoa`, 'bad'); if (!buyArmed('freeze')) return armBuy('freeze'); ui.buyArm = null; S().coins -= FREEZE_PRICE; S().inv.freeze = (S().inv.freeze || 0) + 1; store.save(); OP.toast(`${ic('shield', 16)} Putkisuoja ostettu`, 'good'); app.refresh(); },
  adFreeze() { rewarded({ reward: 1, label: 'putkisuoja' }, () => { OP.grantAd(store, 0); S().inv.freeze = (S().inv.freeze || 0) + 1; store.save(); OP.toast(`${ic('shield', 16)} Putkisuoja lisätty`, 'good'); app.refresh(); }); },
  openCourses() { ui.picker = true; TOUR.tried.picker = true; app.refresh(); },
  closeCourses() { ui.picker = false; app.refresh(); },
  duelCourses() { ui.duelPicker = true; app.refresh(); },
  duelCoursesClose() { const was = ui.duelPicker; ui.duelPicker = false; app.refresh(); focusDuelPick(was); },
  duelChapters() { ui.duelPicker = 'ch'; app.refresh(); },
  duelChapterPick(d) { const was = ui.duelPicker; duelCfg().chapterId = d.ch || ''; ui.duelPicker = false; app.refresh(); focusDuelPick(was); },
  duelCoursePick(d) { const c = duelCfg(); if (c.courseId !== d.c) { c.courseId = d.c; c.chapterId = ''; } ui.duelPicker = false; app.refresh(); focusDuelPick(true); },
  toggleCourse(d, el) {
    myCourses(); const e = S().ext, on = e.myCourses.includes(d.c);
    e.myCourses = on ? e.myCourses.filter(x => x !== d.c) : e.myCourses.concat(d.c); store.save();
    if (ui.picker) { /* update in place so the list keeps its scroll position */
      el.classList.toggle('on', !on); el.setAttribute('aria-pressed', !on); el.querySelector('svg').outerHTML = ic(on ? 'plus' : 'check', 14);
      const n = document.getElementById('cp-n'); if (n) n.textContent = e.myCourses.length;
    } else { OP.toast(on ? 'Poistettu kursseistasi' : `${ic('check', 16)} Lisätty kursseihisi`, on ? '' : 'good'); app.refresh(); }
  },
  hostRoom() { hostRoom(); },
  pubQueue() { pubStart(); },
  pubReady() { pubReady(); },
  schoolPick(d) { ui.schoolPick = d.id; app.refresh(); },
  schoolBack() { ui.schoolPick = null; app.refresh(); },
  schoolConfirm() { const sc = OP.school(ui.schoolPick); if (!sc) return; S().ext.school = sc.id; S().ext.schoolAt = Date.now(); store.save(); ui.schoolGate = false; ui.schoolPick = null;
    OP.toast(`${ic('check', 16)} Tervetuloa, ${esc(sc.name)}!`, 'good'); app.refresh(); startGates(); },
  bscope(d) { ui.bscope = d.k; app.refresh(); },
  bSchool(d) { const own = mySchool(); ui.bscope = own && d.id === own.id ? 'school' : 'other'; ui.bSchool = d.id; app.refresh(); window.scrollTo({ top: 0 }); },
  wscope(d) { ui.wscope = d.k; app.refresh(); },
  bmetric(d) { ui.bmetric = d.k; app.refresh(); },
  toggleLocal() { ui.localOpen = !ui.localOpen; app.refresh(); },
  joinRoom() { PUB.game = false; const inp = document.getElementById('d-code'); const code = inp ? inp.value : ui.joinCode; ui.joinCode = code; joinRoom(code); },
  retryJoin() { PUB.game = false; joinRoom(NET.code || ui.joinCode); },
  leaveRoom() { netReset(); PUB.game = false; PUB.nick = null; app.go('duel', {}, { replace: true }); },
  hostStart() { hostStart(); },
  hostSkip() { const G = ui.og; if (NET.role !== 'host' || !G || !G.round || !G.round.over) return; netClearTimers(); if (G.i + 1 >= G.qs.length) hostFinish(); else hostRound(G.i + 1); },
  onlineAns(d) { onlineAnswer(Number(d.i)); },
  copyLink(d) { const done = () => OP.toast(`${ic('check', 16)} Kutsulinkki kopioitu`, 'good');
    try { navigator.clipboard.writeText(d.l).then(done, () => OP.toast(esc(d.l))); } catch (e) { OP.toast(esc(d.l)); } },
  duelQuick(d) { duelCfg().mode = d.m; app.go('duel'); },
  duelFrom(d) { const c = duelCfg(); c.courseId = d.c; c.chapterId = ''; app.go('duel'); },
  duelOpt(d) { const c = duelCfg(); c[d.k] = d.k === 'length' ? Number(d.v) : d.v; app.refresh(); },
  duelStart() {
    startDuel();
  },
  duelAns(d) { duelAnswer(Number(d.p), Number(d.i)); },
  duelNext() { duelNext(); },
  duelQuit() { stopDuelTimer(); ui.duelGame = null; app.go('duel', {}, { replace: true }); OP.toast('Kaksintaistelu keskeytetty'); },
  duelAgain() { actions.duelStart(); },
  duelSwap() { const c = duelCfg(); c.names = [c.names[1], c.names[0]]; actions.duelStart(); },
  ptab(d) { ui.ptab = d.k; app.refresh(); },
  equipSlot(d) { const eq = S().equipped; eq[d.slot] = d.id || null; store.save(); OP.toast(d.id ? `${ic('check', 16)} Otettu käyttöön` : 'Poistettu käytöstä'); app.refresh(); },
  shopPreview(d) { ui.preview = d.id || null; if (app.view !== 'shop') { const it = OP.item(d.id); ui.shop = it ? it.type : 'all'; app.go('shop'); } else { app.refresh(); window.scrollTo({ top: 0, behavior: 'smooth' }); } },
  energyInfo() { ui.energy = { ch: null }; app.refresh(); },
  closeEnergy() { ui.energy = null; app.refresh(); },
  adEnergy() { const pending = ui.energy && ui.energy.opts; rewarded({ reward: ENERGY_AD, label: 'energiaa' }, () => { OP.grantAd(store, 0); energy().left += ENERGY_AD; store.save(); OP.toast(`${ic('zap', 16)} +${ENERGY_AD} energiaa`, 'good'); if (pending) { ui.skipInter = true; startQuiz(pending); } else if (ui.energy && ui.energy.duel) { ui.energy = null; energy().left--; store.save(); startDuel(); } else if (ui.energy && ui.energy.online) { ui.energy = null; app.refresh(); hostStart(); } else { ui.energy = null; app.refresh(); } }); },
  buyPack(d) { const e = S().ext; e.packs = e.packs || {}; e.packs[d.s] = Date.now(); store.save(); OP.toast(`${ic('check', 16)} YO-paketti avattu: ${esc(OP.subject(d.s).short)} (demo, ei veloitusta)`, 'good'); app.refresh(); },
  buyAllPacks() { const e = S().ext; e.packs = e.packs || {}; yoMine().forEach(id => { e.packs[id] = Date.now(); }); store.save(); OP.toast(`${ic('check', 16)} Kaikkien kirjoitettavien aineiden paketit avattu (demo, ei veloitusta)`, 'good'); app.refresh(); },
  mock(d) { startQuiz({ subjectId: d.s, length: 12, timer: 30, difficulty: 'all', mock: true }); },
  adWhy(d) { OP.toast(esc(OP.adWhy({ personalized: !!d.p }))); },
  consent(d) { OP.setConsent(store, d.v); OP.toast(d.v === 'all' ? 'Kohdennetut mainokset sallittu' : 'Kohdennus peruttu: näet vain yleisiä mainoksia'); app.refresh(); },
  changeAge() { OP.ageGate(store, { force: true, onDone: () => app.refresh() }); },
  adClick(d) { OP.toast(`Avautuisi mainostajan sivu: ${esc(d.b)} (demo)`); },
  async nickSave() {
    const el = document.getElementById('nickIn'), n = OP.auth.nickInfo(); if (!el || !n || ui.nickBusy) return;
    const nick = el.value.trim();
    if (nick === n.nickname) return OP.toast('Tämä on jo nimimerkkisi');
    if (!/^[A-Za-z0-9ÅÄÖÜÉåäöüé_.-]{3,20}$/.test(nick)) return OP.toast('3–20 merkkiä: kirjaimia, numeroita ja _ . -', 'bad');
    if (!n.free && !confirm(`Vaihdetaanko nimimerkiksi ${nick}? Vaihto maksaa ${fmt(n.price)} kolikkoa, ja seuraavan kerran voit vaihtaa 30 päivän päästä.`)) return;
    ui.nickBusy = true; app.refresh();
    try { const r = await OP.auth.setNickname(nick, store); OP.toast(`${ic('check', 16)} Nimimerkki on nyt ${esc(r.nickname)}${r.cost ? ` (−${fmt(r.cost)} kolikkoa)` : ''}`, 'good'); }
    catch (e) { OP.toast(esc(e.message), 'bad'); }
    ui.nickBusy = false; app.refresh();
  },
  sideToggle() {
    const mini = !sideMini(); try { localStorage.setItem(SIDE_KEY, mini ? 'mini' : 'full'); } catch (e) { /* storage blocked */ }
    const sh = document.querySelector('.shell'); if (!sh) return app.refresh();
    sh.classList.toggle('side-mini', mini);   /* in place, so the CSS glide runs (a re-render would jump) */
    sh.querySelectorAll('[data-tip]').forEach(a => { if (mini) a.title = a.dataset.tip; else a.removeAttribute('title'); });
    const b = sh.querySelector('.side-toggle'); if (b) { const t = mini ? 'Laajenna sivupalkki' : 'Pienennä sivupalkki'; b.title = t; b.setAttribute('aria-label', t); b.setAttribute('aria-expanded', String(!mini)); } },
  profileMenu() { if (ui.menu) return closeMenu(); ui.menu = true; app.refresh(); const f = document.querySelector('.pmenu .pm-item'); if (f) f.focus({ preventScroll: true }); },
  wkNoteSeen(d) { const e = S().ext; e.wkNote = (e.wkNote || []).filter(k => k !== d.k).concat(d.k).slice(-20); store.save(); app.refresh(); },
  newsSeen(d) { OP.markNewsSeen(Number(d.id)); app.refresh(); },
  noticeSeen(d) { const id = Number(d.id); OP.NOTICES = (OP.NOTICES || []).filter(n => n.id !== id); app.refresh(); OP.auth.rpc('notice_seen', { nid: id }).catch(e => console.warn('Eduvia notice', e)); },
  copySupport() { closeMenu(); const done = () => OP.toast(`${ic('check', 16)} Sähköpostiosoite tuki@eduvia.fi kopioitu`, 'good');
    try { navigator.clipboard.writeText('tuki@eduvia.fi').then(done, () => OP.toast('Tuki: tuki@eduvia.fi')); } catch (e) { OP.toast('Tuki: tuki@eduvia.fi'); } },
  menuTour() { if (app.view !== 'home') app.go('home'); setTimeout(() => tourStart(), 300); },
  expiredClose() { ui.expired = false; app.refresh(); },
  relogin() { location.search = '?login=1'; }, /* past the guest view, straight to the sign-in screen (OP.auth.gate) */
  async logout() {
    OP.toast('Kirjaudutaan ulos…');
    try { await OP.auth.signOut(); } catch (e) {
      if (e.unsaved && !confirm('Edistymistäsi ei saatu tallennettua tilillesi, koska palvelimeen ei ole yhteyttä. Jos kirjaudut ulos nyt, tallentamattomat muutokset häviävät tältä laitteelta.\n\nKirjaudutaanko silti ulos?')) return OP.toast('Uloskirjautuminen peruttu. Yritä uudelleen, kun yhteys palaa.');
      await OP.auth.signOut(true).catch(() => {});
    }
    location.reload();
  },
  premium() { if (store.account) return OP.toast(premium() ? 'Pro-tilaustasi hallinnoi ylläpito.' : 'Pro-tilausta ei voi vielä ostaa. Pro annetaan toistaiseksi ylläpidon kautta.'); S().ext.premium = !premium(); store.save(); OP.toast(premium() ? `${ic('crown', 16)} Eduvia Pro päällä (demo, ei veloitusta): mainokset piilotettu` : 'Ilmaisversio: mainokset näkyvät taas', premium() ? 'good' : ''); ui.lastView = null; app.refresh(); },
  proPlan(d) { ui.proPlan = d.k; app.refresh(); },
  shareRef(d) { navigator.share({ title: 'Eduvia', text: 'Opiskellaan yhdessä Eduviassa! Kun luot tunnuksen tällä linkillä ja teet ensimmäisen visan, saat 7 päivää Eduvia Prota.', url: d.l }).catch(() => {}); },
  redeemRef(d, el, e) {
    if (e) e.preventDefault();
    const inp = document.getElementById('ref-in'), code = inp ? inp.value.trim().toUpperCase() : '';
    if (!/^[A-Z0-9]{4,12}$/.test(code)) return OP.toast('Tarkista kutsukoodi.', 'bad');
    OP.auth.redeem(code).then(r => { OP.toast(`${ic('gift', 16)} Kutsukoodi käytetty${r.inviter ? `: kutsujana ${esc(r.inviter)}` : ''}. ${r.status === 'pending' ? 'Tee ensimmäinen visa, niin saat 7 pv Prota.' : 'Sait 7 pv Prota!'}`, 'good'); loadRefs(true); if (r.status !== 'pending') OP.auth.loadProfile().then(() => app.refresh()); })
      .catch(x => OP.toast(esc(x.message), 'bad'));
  },
  async licJoin(d, el) {
    const code = document.getElementById('lic-code').value.toUpperCase().replace(/[\s-]/g, '');
    if (!/^[A-HJKMNP-Z2-9]{8}$/.test(code)) return OP.toast('Tarkista koodi. Siinä on 8 merkkiä.', 'bad');
    if (el) el.disabled = true;
    const r = await clsCall('license_join', { code_: code });
    if (el) el.disabled = false;
    if (r) { OP.toast(`${ic('crown', 16)} Koululisenssi käytössä: sinulla on nyt Eduvia Pro!`, 'good'); licReload(); }
  },
  async licLeave() {
    if (!confirm('Poistutaanko koululisenssistä? Sen antama Pro päättyy heti. Voit ottaa lisenssin uudelleen käyttöön koulun koodilla, jos paikkoja on vapaana.')) return;
    if (await clsCall('license_leave')) { OP.toast('Poistuit koululisenssistä', 'good'); licReload(); }
  },
  async clsPreview() {
    const code = (ui.clsCode || '').toUpperCase().replace(/[\s-]/g, '');
    if (ui.clsBusy) return;
    if (!/^[A-HJKMNP-Z2-9]{8}$/.test(code)) return OP.toast('Tarkista koodi. Siinä on 8 merkkiä.', 'bad');
    ui.clsBusy = true; app.refresh();
    const r = await clsCall('class_preview', { code_: code });
    ui.clsBusy = false; if (r && app.view === 'profile') ui.clsAsk = Object.assign({ label: '' }, r, { code }); app.refresh();
    const b = document.querySelector('.cls-sheet .icon-btn') || document.getElementById('cls-code'); if (b) b.focus({ preventScroll: true });
  },
  clsClose() { if (ui.clsAsk && ui.clsAsk.sending) return; ui.clsAsk = null; app.refresh(); const el = document.getElementById('cls-code'); if (el) el.focus({ preventScroll: true }); },
  async clsJoin() {
    const C = ui.clsAsk; if (!C || C.sending) return;
    C.sending = true; app.refresh();
    const r = await clsCall('class_join', { code_: C.code, label_: C.label.trim() });
    C.sending = false; if (!r) return app.refresh();
    ui.clsAsk = null; ui.clsCode = ''; OP.toast(`${ic('check', 16)} Liityit ryhmään ${esc(C.name)}`, 'good'); app.refresh(); loadClasses();
  },
  clsSeen(d) { const c = clsList().find(x => x.id === d.id); if (!c) return; c.seen = c.messages[0].id; app.refresh(); OP.auth.rpc('class_messages_seen', { class_id_: c.id, upto_: c.seen }).catch(e => console.warn('Eduvia group', e)); },
  taskStart(d) { const chs = d.ch.split(','); ui.challenge = null; openSetup(chs.length > 1 ? { c: OP.chapter(chs[0]).course.id } : d); if (chs.length > 1) ui.sheet.only = chs; ui.sheet.length = Number(d.n) > 5 ? 10 : 5; app.refresh(); },
  async clsLeave(d) {
    const c = ui.cls.classes.find(x => x.id === d.id); if (!c || ui.clsBusy) return;
    if (!confirm(`Poistutaanko ryhmästä ${c.name}? ${c.teacher} ei enää näe tietojasi. Voit liittyä myöhemmin uudelleen ryhmän koodilla.`)) return;
    ui.clsBusy = true;
    const r = await clsCall('class_leave', { class_id_: c.id });
    ui.clsBusy = false; if (r) { OP.toast(`Poistuit ryhmästä ${esc(c.name)}`, 'good'); loadClasses(); }
  },
  opsToggle(d) { ui.opsOpen = ui.opsOpen === d.c ? null : d.c; app.refresh(); },
  courseExam(d) { const c = OP.course(d.c); startQuiz({ subjectId: c.subject.id, courseId: c.id, length: Math.min(20, c.qCount), timer: 30, difficulty: 'all', exam: true }); },
  lvToggle() { ui.lvOpen = !ui.lvOpen; app.refresh(); },
  setLite(d) { OP.setLite(d.v); app.refresh(); },
  liteSeen() { try { localStorage.setItem('eduvia.liteNote', String(Date.now())); } catch (e) {} app.refresh(); },
  lvPage(d) { const step = Number(d.d) || 0; ui.lvFrom = step ? lvFrom(lv().level) + step * (LV_PAGE - 1) : null; app.refresh(); },
  proGift() { if (!proGiftDue()) return; const s = S(); s.coins += OP.PRO_GIFT.coins; s.inv.freeze = (s.inv.freeze || 0) + OP.PRO_GIFT.freeze; s.ext.proGift = OP.today().slice(0, 7); store.save();
    OP.toast(`${ic('gift', 16)} Pro-kuukausilahja: +${OP.PRO_GIFT.coins} kolikkoa ja putkisuoja`, 'good'); OP.confetti(['#f2b705', '#fff3b0', '#a855f7']); app.refresh(); },
  goal() { const g = [10, 20, 40], e = S().ext; e.goal = g[(g.indexOf(dayGoal()) + 1) % g.length]; store.save(); OP.toast(`Päivän tavoite: ${e.goal} kysymystä`); app.refresh(); },
  ytPick(d) { ytPick(Number(d.i)); },
  ytCheck() { ytCheck(); },
  ytNext() { ytGo(); },
  ytRetry() { if (ui.yt) ui.yt.failed = false; app.refresh(); },
  ytOrder(d) { ui.ytOrder = d.o === 'weak' ? 'weak' : 'mix'; app.refresh(); },
  esOpen(d) { ui.essay = d.id; ui.esReview = false; ui.esErr = null; app.refresh(); window.scrollTo({ top: 0 }); },
  esClose() { ui.essay = null; ui.esReview = false; app.refresh(); },
  esReview() { const t = document.getElementById('es-text'); if (t) essays()[ui.essay].text = t.value; store.save(); ui.esReview = true; app.refresh(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
  esEdit() { ui.esReview = false; app.refresh(); },
  esShowAi() { ui.esReview = true; app.refresh(); const c = document.querySelector('.es-ai'); if (c) c.scrollIntoView({ block: 'start' }); },
  esAiWrong() { const t = OP.yoTask(ui.essay), x = essays()[ui.essay]; actions.urOpen({ ctx: 'Tekoälytarkistus' }); if (!ui.ur) return; /* not fbOpen: only beta testers may send that */
    ui.ur.reason = 'other'; ui.ur.text = `Tekoälyn arvio tehtävästä ${t.title} (${t.id}, ${x.ai.score}/${t.pts} p) on väärin: `; app.refresh(); },
  esAskCancel() { ui.esAsk = null; app.refresh(); const t = document.getElementById('es-text'); if (t) t.focus({ preventScroll: true }); },
  async esAi() { const id = ui.essay, ta = document.getElementById('es-text'), x = essays()[id]; if (ui.esBusy || !ui.esStat) return;
    if (ta) x.text = ta.value; store.save(); ui.esErr = null;
    if (x.text.trim().length < 30) { ui.esErr = 'Kirjoita ensin vähän pidempi vastaus.'; return app.refresh(); }
    if (ui.esAsk !== id) { ui.esAsk = id; app.refresh(); setTimeout(() => { const b = document.querySelector('.qa-sheet [data-act=esAskCancel]'); if (b) b.focus(); }, 0); return; }
    ui.esAsk = null; ui.esBusy = id; app.refresh();
    try { const { left, ...r } = await OP.auth.essayCheck(id, x.text), y = essays()[id], t = OP.yoTask(id); /* read again: a sync may have replaced the state */
      y.ai = { ...r, prev: y.ai ? y.ai.score : null }; if (ui.esStat) ui.esStat.left = left;
      const first = !y.rated && r.score > 0, gx = OP.evXp(30), gc = OP.evCoins(20); if (r.score > 0) y.rated = Date.now(); if (first) { S().xp += gx; S().coins += gc; } store.save();
      OP.toast(`${ic('check', 16)} Arvio valmis: ${r.score}/${t.pts} p${first ? ` · +${gx} XP, +${gc} kolikkoa` : ''}`, 'good');
    } catch (e) { if (ui.essay === id) ui.esErr = e instanceof TypeError ? 'Ei yhteyttä. Luonnoksesi on tallessa.' : e.message; else OP.toast(esc(e.message)); }
    ui.esBusy = null; if (ui.essay === id && !ui.esErr) actions.esShowAi(); else app.refresh(); },
  esCheck(d, el) { const x = essays()[ui.essay], i = Number(d.i); x.checks = el.checked ? [...new Set(x.checks.concat(i))] : x.checks.filter(c => c !== i); store.save();
    const sc = document.getElementById('es-sc'); if (sc) sc.textContent = `${esScore(OP.yoTask(ui.essay), x)} / ${OP.yoTask(ui.essay).pts} p`; },
  esRate() { const t = OP.yoTask(ui.essay), x = essays()[ui.essay], first = !x.rated, gx = OP.evXp(30), gc = OP.evCoins(20); x.rated = Date.now(); delete x.ai; if (first) { S().xp += gx; S().coins += gc; } store.save();
    OP.toast(`${ic('check', 16)} Arvio tallennettu: ${esScore(t, x)}/${t.pts} p${first ? ` · +${gx} XP, +${gc} kolikkoa` : ''}`, 'good'); ui.essay = null; ui.esReview = false; app.refresh(); },
  setTheme(d) { setTheme(d.t); OP.toast(`${ic('palette', 16)} Teema: ${(THEMES.find(x => x.id === d.t) || THEMES[0]).name}`); app.refresh(); },
  themeToggle() { const dark = document.documentElement.getAttribute('data-theme') === 'dark'; setTheme(dark ? 'light' : 'dark'); app.refresh(); },
  qotdOpen() { withQuestions(OP.qotd().s.id, () => { ui.qotd = { sel: null }; TOUR.tried.qotd = true; if (!qotdStat()) qotdStatLoad(); app.refresh(); }); },
  tourStart() { tourStart(); },
  qotdClose() { ui.qotd = null; app.refresh(); },
  qotdPick(d) { if (qotdDone()) return; ui.qotd.sel = Number(d.i); app.refresh(); },
  qotdCheck() { const Q = OP.qotd(), sel = ui.qotd && ui.qotd.sel; if (sel == null || qotdDone()) return;
    const ok = sel === Q.q.correct, coins = OP.evCoins(ok ? 50 : 10), xp = OP.evXp(ok ? 20 : 5);
    S().ext.qotd = { date: OP.today(), choice: sel, ok }; S().coins += coins; S().xp += xp; const grew = OP.streakDay(S()); store.save(); qotdStatLoad();
    OP.toast(`${coinIc(16)} +${coins} kolikkoa · +${xp} XP`, 'good'); streakToast(grew); if (ok) OP.confetti(['#3a57e8', '#ffcd1f', '#12965a']); app.refresh(); },
  claimStreak(d) { const r = OP.STREAK_REWARDS.find(x => x.d === Number(d.d)); if (!r || !streakClaimable().includes(r)) return;
    const e = S().ext; e.stClaimed = (e.stClaimed || []).concat(r.d); grantReward(r); store.save();
    OP.toast(`${ic('gift', 16)} ${r.d} päivän putkipalkinto: +${fmt(r.coins)} kolikkoa${r.item ? ' ja ' + esc(r.item.name) : ''}`, 'good'); OP.confetti(['#f97316', '#facc15', '#dc2626']); app.refresh(); },
  claimWeek(d) { const w = OP.WEEKLY.past.find(x => x.id === d.id), e = S().ext; if (!w || (e.earned || []).includes('weekly:' + w.id)) return;
    if (w.server) { if (!w.title || w.claimed || w.review || ui.claimingWeek) return; ui.claimingWeek = true;
      OP.auth.rpc('weekly_claim', { wk: w.week }).then(async r => {
        if (!r || !r.ok) { if (r && r.review) w.review = true; OP.toast(r && r.review ? 'Viikon tuloksia tarkastetaan vielä. Palkinnon voi lunastaa tarkastuksen jälkeen.' : 'Palkintoa ei voitu lunastaa. Yritä myöhemmin uudelleen.', 'bad'); return; }
        w.claimed = true; e.earned = (e.earned || []).concat('weekly:' + w.id); store.save();
        await OP.auth.sync(store).catch(() => {});           /* the coins arrive as a grant */
        OP.toast(`${ic('award', 16)} ${esc(w.title)} ja +${fmt(r.coins || 0)} kolikkoa`, 'good'); OP.confetti(['#b7791f', '#f2b705', '#fff0b3']);
      }).catch(() => OP.toast('Palkintoa ei voitu lunastaa. Tarkista verkkoyhteys.', 'bad')).finally(() => { ui.claimingWeek = false; app.refresh(); });
      return; }
    e.earned = (e.earned || []).concat('weekly:' + w.id); S().coins += w.coins; store.save();
    OP.toast(`${ic('award', 16)} ${esc(w.title)} ja +${fmt(w.coins)} kolikkoa`, 'good'); OP.confetti(['#b7791f', '#f2b705', '#fff0b3']); app.refresh(); },
  closeLevelUp() { ui.levelUp = null; app.refresh(); },
  equipReward(d) { const it = OP.item(d.id); if (!it) return; S().equipped[it.type] = it.id; store.save(); OP.toast(`${ic('check', 16)} ${esc(it.name)} käytössä`, 'good'); app.refresh(); },
  yoToggle(d, el) {
    const e = S().ext; yoMine(); const on = e.yoSubj.includes(d.s); e.yoSubj = on ? e.yoSubj.filter(x => x !== d.s) : e.yoSubj.concat(d.s); store.save();
    if (ui.yoPick && el && el.querySelector('svg')) { /* in place, like toggleCourse, so the sheet keeps its scroll position; closing redraws the page */
      el.classList.toggle('on', !on); el.setAttribute('aria-pressed', !on); el.querySelector('svg').outerHTML = ic(on ? 'plus' : 'check', 14);
      const n = document.getElementById('cp-n'); if (n) n.textContent = e.yoSubj.length;
    } else app.refresh();
  },
  yoEdit() { ui.yoPick = 'mine'; app.refresh(); },
  yoOther() { ui.yoPick = 'other'; app.refresh(); },
  yoPickClose() { ui.yoPick = null; app.refresh(); },
  yoOpenSubj(d) { ui.yoPick = null; ui.essay = null; app.go('yo', { s: d.s, m: app.p.m || 'mc' }); },
  sample(d) { const e = S().ext; e.samples = e.samples || {}; if (e.samples[d.s] === OP.today()) return OP.toast('Tämän aineen maistiainen on jo tehty tänään'); e.samples[d.s] = OP.today(); store.save();
    startQuiz({ subjectId: d.s, length: 5, timer: 30, difficulty: 'all', mock: true, sample: true }); },
  claim(d) { const r = OP.claimDaily(store, d.id); if (r) { OP.toast(`Lunastettu +${r.coins} kolikkoa ja +${r.xp} XP`, 'good'); r.newAch.forEach(a => OP.toast(`${ic('award', 16)} Saavutus: ${esc(a.name)}`)); app.refresh(); } },
  cat(d) { ui.cat = d.k; app.refresh(); },
  clearq() { ui.q = ''; app.refresh(); },
  tab(d) { ui.tab = d.k; app.refresh(); },
  shopf(d) { ui.shop = d.k; app.refresh(); },
  buy(d) {
    const it = OP.item(d.id);
    if (it && !OP.owns(store, d.id) && S().coins >= it.price && !buyArmed(d.id)) return armBuy(d.id);
    ui.buyArm = null; const r = OP.buy(store, d.id); OP.toast(r.ok ? `${ic('check', 16)} ${esc(r.item.name)} ostettu` : esc(r.msg), r.ok ? 'good' : 'bad'); if (r.ok) app.refresh(); },
  equip(d) { OP.equip(store, d.id); app.refresh(); },
  reset() { if (!ui.resetArm) { ui.resetArm = true; app.refresh(); setTimeout(() => { ui.resetArm = false; if (app.view === 'profile') app.refresh(); }, 4000); return; } store.reset(); ui.resetArm = false; OP.toast('Demo nollattu'); app.go('home'); },
  cards(d) { const ch = OP.chapter(d.ch); if (!OP.questionsReady(ch.subject.id)) return withQuestions(ch.subject.id, () => actions.cards(d)); ui.sheet = null; const own = ch.questions.filter(OP.isMC); const pool = own.length >= 10 ? own : own.concat(ch.course.chapters.filter(x => x !== ch).flatMap(x => x.questions.filter(OP.isMC)));
    ui.cards = { ch: ch.id, list: OP.shuffle(pool).sort((a, b) => OP.qWeight(a) - OP.qWeight(b)).slice(0, 10), i: 0, flipped: false, known: [] }; app.go('cards'); },
  flip() { ui.cards.flipped = !ui.cards.flipped; const f = document.querySelector('.flip'); if (f) { f.classList.toggle('on', ui.cards.flipped); setTimeout(() => app.refresh(), 260); } else app.refresh(); },
  cardNext(d) { const C = ui.cards; if (d.k === '1') C.known.push(C.list[C.i].id); noteAnswer(C.list[C.i], d.k === '1', false); C.i++; C.flipped = false; app.render(); },
  quitCards() { ui.cards = null; app.back(); }
};

/* ---------------- Tilastot (A3, 2026-11-26): own study statistics from data the app already keeps ----------------
   s.stats (totals), s.activity / s.xpDay (per day), s.history (last 40 quizzes), s.pb (best per chapter), s.mastery,
   s.subjScore and the per-question log qSeen() (answered right / last answer wrong). Nothing here is invented. */
const WD = ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'];
const dur = ms => { const m = Math.round(ms / 60000); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
const pctOf = (a, b) => (b ? Math.round(a / b * 100) : 0);
function statsPage() {
  const s = S(), st = s.stats, L = lv(), acc = pctOf(st.correct, st.answered);
  /* activity calendar: 18 weeks, Monday first, today's week last */
  const WEEKS = 18, todayIdx = (new Date().getDay() + 6) % 7, days = [];
  for (let w = WEEKS - 1; w >= 0; w--) for (let d = 0; d < 7; d++) { const ago = w * 7 + (todayIdx - d); const k = OP.dayKey(OP.daysAgo(ago)); days.push({ k, ago, v: ago < 0 ? null : (s.activity[k] || 0) }); }
  const lvlOf = v => (v == null ? -1 : v === 0 ? 0 : v < 6 ? 1 : v < 16 ? 2 : v < 26 ? 3 : 4);
  const last30 = Array.from({ length: 30 }, (_, i) => s.activity[OP.dayKey(OP.daysAgo(i))] || 0), active30 = last30.filter(v => v > 0).length;
  const avgActive = active30 ? Math.round(last30.reduce((a, b) => a + b, 0) / active30) : 0;
  const best = Object.entries(s.activity).sort((a, b) => b[1] - a[1])[0] || [OP.today(), 0];
  /* last 14 days, questions answered */
  const d14 = Array.from({ length: 14 }, (_, i) => { const date = OP.daysAgo(13 - i), k = OP.dayKey(date); return { k, v: s.activity[k] || 0, wd: WD[date.getDay()], today: i === 13 }; });
  const max14 = Math.max(1, ...d14.map(d => d.v)), sum14 = d14.reduce((a, d) => a + d.v, 0), goal = dayGoal();
  /* subjects: everything with progress, strongest first */
  const subj = OP.subjects.map(x => { const chs = x.courses.flatMap(c => c.chapters);
    return { x, m: s.mastery[x.id] || 0, score: s.subjScore[x.id] || 0, done: chs.filter(chDone).length, chs: chs.length, ok: chs.reduce((a, ch) => a + chOk(ch), 0),
      quizzes: s.history.filter(h => h.subjectId === x.id).length }; })
    .filter(r => r.m > 0 || r.ok > 0 || r.quizzes > 0).sort((a, b) => b.m - a.m || b.score - a.score);
  /* to review: questions last answered wrong, or not yet answered right in a real quiz (a retry or a flashcard does not count) */
  const miss = {}; Object.entries(qSeen()).forEach(([id, r]) => { if (r && (r.ok === false || !r.c)) { const ch = id.split('.').slice(0, 3).join('.'); miss[ch] = (miss[ch] || 0) + 1; } });
  const review = Object.entries(miss).map(([id, n]) => ({ ch: OP.chapter(id), n })).filter(r => r.ch).sort((a, b) => b.n - a.n).slice(0, 5);
  const pbs = Object.entries(s.pb).map(([id, v]) => ({ ch: OP.chapter(id), v })).filter(r => r.ch).sort((a, b) => b.v - a.v);
  const recent = s.history.slice(0, 8);
  const strong = subj.slice(0, 3), weak = subj.filter(r => r.m > 0).slice(-3).reverse().filter(r => !strong.includes(r));
  const kpi = (icon, label, value, sub) => `<div class="st-kpi">${ic(icon, 18)}<span class="muted xs">${label}</span><b>${value}</b>${sub ? `<span class="muted xs">${sub}</span>` : ''}</div>`;
  return `<div class="page-h"><div><p class="eyebrow">Oma opiskelu</p><h1>Tilastot</h1><p class="lead">Mitä olet tehnyt ja kuinka hyvin se on mennyt. Luvut päivittyvät jokaisen visan jälkeen.</p></div></div>
  <div class="st-kpis">
    ${kpi('check', 'Oikein', `${acc} %`, `${fmt(st.correct)} / ${fmt(st.answered)} vastausta`)}
    ${kpi('play', 'Visoja tehty', fmt(st.quizzes), `${fmt(st.perfects)} täydellistä`)}
    ${kpi('clock', 'Vastausaika', dur(st.timeMs), st.answered ? `keskimäärin ${num1(st.timeMs / st.answered / 1000)} s / kysymys` : '')}
    ${kpi('flame', 'Päiväputki', `${s.dayStreak} pv`, `pisin oikeiden putki ${st.bestStreak}`)}
    ${kpi('star', 'Taso', L.level, `${fmt(s.xp)} XP yhteensä`)}
    ${kpi('book', 'Aineita', st.played.length, `${subj.reduce((a, r) => a + r.done, 0)} lukua valmiina`)}
  </div>
  <div class="st-grid">
    <div class="stack">
      <section class="card st-card"><div class="sec-h"><h2>Aktiivisuus</h2><span class="muted sm">${WEEKS} viikkoa</span></div>
        <div class="st-heat" role="img" aria-label="Aktiivisuuskalenteri: ${active30} aktiivista päivää viimeisen 30 päivän aikana">
          <div class="st-heat-wd" aria-hidden="true"><span>ma</span><span></span><span>ke</span><span></span><span>pe</span><span></span><span>su</span></div>
          <div class="st-heat-grid">${days.map(d => `<i class="h${lvlOf(d.v)}" ${d.v == null ? '' : `title="${WD[new Date(d.k + 'T12:00:00').getDay()]} ${fmtDate(d.k)}: ${d.v} kysymystä"`}></i>`).join('')}</div></div>
        <div class="st-heat-foot"><span class="muted xs">Vähemmän</span>${[0, 1, 2, 3, 4].map(n => `<i class="h${n}"></i>`).join('')}<span class="muted xs">Enemmän</span></div>
        <p class="muted sm st-note"><b>${active30}</b> aktiivista päivää 30 päivässä · keskimäärin <b>${avgActive}</b> kysymystä aktiivisena päivänä · paras päivä ${fmtDate(best[0])}: <b>${best[1]}</b></p></section>
      <section class="card st-card"><div class="sec-h"><h2>Vastatut kysymykset, 14 päivää</h2><span class="muted sm">yhteensä ${fmt(sum14)}</span></div>
        <div class="st-bars" role="img" aria-label="Vastatut kysymykset päivittäin viimeisen 14 päivän aikana, yhteensä ${sum14}">
          <span class="st-goal" style="bottom:${Math.min(100, goal / max14 * 100)}%" aria-hidden="true"><span>tavoite ${goal}</span></span>
          ${d14.map(d => `<div class="st-bar ${d.today ? 'today' : ''}" title="${d.wd} ${fmtDate(d.k)}: ${d.v} kysymystä"><span class="st-bar-v">${d.v === max14 && d.v ? d.v : ''}</span><i style="height:${d.v ? Math.max(3, d.v / max14 * 100) : 0}%"></i><span class="st-bar-x">${d.wd}</span></div>`).join('')}</div></section>
      <section class="card st-card"><div class="sec-h"><h2>Aineittain</h2></div>
        ${subj.length ? `<table class="st-table"><thead><tr><th>Aine</th><th>Hallinta</th><th class="r">Pisteet</th><th class="r">Lukuja valmiina</th><th class="r">Eri kysymyksiä oikein</th></tr></thead><tbody>
          ${subj.map(r => `<tr><td><a href="#" data-go="subject" data-s="${r.x.id}" class="st-subj">${code(r.x)}<span>${esc(r.x.short)}</span></a></td><td><span class="st-m">${bar(r.m, 'thin')}<b>${r.m} %</b></span></td><td class="r">${fmt(r.score)}</td><td class="r">${r.done} / ${r.chs}</td><td class="r">${fmt(r.ok)}</td></tr>`).join('')}</tbody></table>`
          : '<p class="muted">Tee ensimmäinen visa, niin aineet näkyvät täällä.</p>'}</section>
      <section class="card st-card"><div class="sec-h"><h2>Viimeisimmät visat</h2></div>
        ${recent.length ? `<ul class="st-recent">${recent.map(h => { const sj = OP.subject(h.subjectId), p = pctOf(h.correct, h.total), isPb = s.pb[h.key] === h.score;
          return `<li>${sj ? code(sj) : ''}<span class="grow"><b>${esc(h.label)}</b><span class="muted xs">${OP.timeAgo(h.ts)} · ${h.correct}/${h.total} oikein${isPb ? ' · <span class="st-pb">ennätys</span>' : ''}</span></span><span class="st-acc">${bar(p, 'thin')}<b>${p} %</b></span><span class="st-score">${fmt(h.score)} p</span></li>`; }).join('')}</ul>` : '<p class="muted">Ei vielä visoja.</p>'}</section>
    </div>
    <aside class="stack">
      <section class="card st-card"><h2>Vahvuudet</h2>${strong.length ? `<ul class="st-list">${strong.map(r => `<li>${code(r.x)}<span class="grow">${esc(r.x.short)}</span><b>${r.m} %</b></li>`).join('')}</ul>` : '<p class="muted sm">Ei vielä dataa.</p>'}
        ${weak.length ? `<h2 class="st-h2">Kehitettävää</h2><ul class="st-list">${weak.map(r => `<li>${code(r.x)}<span class="grow">${esc(r.x.short)}</span><b>${r.m} %</b><button class="btn sm" data-go="subject" data-s="${r.x.id}">Harjoittele</button></li>`).join('')}</ul>` : ''}</section>
      <section class="card st-card"><h2>Kertaa nämä</h2><p class="muted sm">Luvut, joissa on kysymyksiä, joihin viimeisin vastaus meni väärin tai joihin et ole vielä vastannut visassa oikein.</p>
        ${review.length ? `<ul class="st-list">${review.map(r => `<li>${code(r.ch.subject)}<span class="grow"><b>${esc(r.ch.name)}</b><span class="muted xs">${esc(r.ch.course.code)} · ${r.n} kysymystä kerrattavana</span></span><button class="btn sm primary" data-act="setup" data-ch="${r.ch.id}">Kertaa</button></li>`).join('')}</ul>` : '<p class="muted sm">Ei kerrattavaa: kaikkiin näkemiisi kysymyksiin olet vastannut oikein. 🎉</p>'}</section>
      <section class="card st-card"><h2>Ennätykset</h2><ul class="st-list st-rec">
        <li><span class="grow">Paras visatulos</span><b>${pbs[0] ? fmt(pbs[0].v) + ' p' : '–'}</b></li>${pbs[0] ? `<li class="st-sub muted xs">${esc(pbs[0].ch.name)} (${esc(pbs[0].ch.course.code)})</li>` : ''}
        <li><span class="grow">Pisin oikeiden vastausten putki</span><b>${st.bestStreak}</b></li>
        <li><span class="grow">Täydelliset visat</span><b>${st.perfects}</b></li>
        <li><span class="grow">Paras päivä</span><b>${best[1]} kysymystä</b></li>
        <li><span class="grow">Saavutukset</span><b>${Object.keys(s.ach).length} / ${OP.ACH.length}</b></li></ul>
        <button class="btn block" data-go="profile">${ic('user', 16)}Profiiliin</button></section>
    </aside>
  </div>`;
}
const num1 = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
const views = { stats: p => profile(Object.assign({}, p, { tab: 'stats' })), home, subjects, subject, quiz: quizView, results, cards: cardsView, board, profile, shop, duel: duelSetup, duelplay: duelPlay, duelresult: duelResult, weekly, duelroom: duelRoom, duelonline: duelOnline, yo: yoPage, pro: proPage, yotrain: yoPage, beta: betaPage, user: userPage };
cosInit();
/* accounts: the prototypes' invented weekly titles (w-historia, w-kielet, w-fysiikka) may have been saved to an
   account before the real challenges existed; real ones are 'weekly:w-matikka' and 'weekly:w-YYYYMMDD' */
const DEMO_WEEKS = ['weekly:w-historia', 'weekly:w-kielet', 'weekly:w-fysiikka'];
const pruneDemoTitles = () => { if (!store.account) return; const e = S().ext, eq = S().equipped;
  const bad = (e.earned || []).filter(id => DEMO_WEEKS.includes(id));
  if (!bad.length && !DEMO_WEEKS.includes(eq.title)) return;
  e.earned = (e.earned || []).filter(id => !DEMO_WEEKS.includes(id)); if (DEMO_WEEKS.includes(eq.title)) eq.title = 'streak'; store.save(); };
pruneDemoTitles();
/* duel invite link (?join=CODE): shared/auth.js keeps the code across the sign-in; a signed-in user joins at once
   (joinInvite below), the local demo without accounts only gets the code filled in on the duel page */
const JOIN_PARAM = (OP.params.get('join') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
/* a teacher's group link (?ryhma=): opens the join sheet on the profile */
const classInvite = () => { const code = OP.auth && OP.auth.takeClass ? OP.auth.takeClass() : ''; if (!code) return; ui.clsCode = code; app.go('profile'); actions.clsPreview(); };
const joinInvite = () => { classInvite(); const code = OP.auth && OP.auth.takeJoin ? OP.auth.takeJoin() : ''; if (code) { ui.joinCode = code; PUB.game = false; joinRoom(code); } };
if (!store.account) ui.joinCode = (OP.auth && OP.auth.pendingJoin && OP.auth.pendingJoin()) || JOIN_PARAM;
/* ---------------- Onboarding tour (A3, 2026-11-24): engine in shared/tour.js, steps here ----------------
   Shown once automatically on the home screen after the school choice and the ad notice; "Näytä opastus" in the profile
   (or ?tour=1) starts it again. Done/skipped is kept in localStorage per prototype. */
const TOUR = { key: 'eduvia.tour.v1.' + PROTO_ID, tried: {}, ctl: null, autoChecked: false };
const tourOn = () => LUMO && !!OP.tour;
const tourSeen = () => { try { return !!localStorage.getItem(TOUR.key); } catch (e) { return true; } };
const wide = q => window.matchMedia ? matchMedia(q).matches : true;
const TOUR_STEPS = [
  { id: 'welcome', view: 'home', title: 'Tervetuloa Eduviaan!', next: 'Aloita',
    body: '<p>Käydään läpi tärkeimmät asiat noin minuutissa. Voit ohittaa opastuksen milloin tahansa ja avata sen myöhemmin uudelleen Profiilista.</p>' },
  { id: 'continue', view: 'home', target: '.hv-cont', title: 'Jatka siitä mihin jäit',
    body: '<p>Tämä kortti muistaa, mihin jäit. <b>Jatka visaa</b> aloittaa lyhyen visan samasta luvusta, ja <b>Kortit</b> kertaa sen muistikorteilla.</p>' },
  { id: 'goal', view: 'home', target: ['.hv-today', '.hv-hero'], title: 'Päivän tavoite ja putki',
    body: '<p>Rengas täyttyy, kun vastaat päivän kysymyksiin. Opiskele joka päivä, niin putkesi kasvaa. Viikonloput ja lomat eivät katkaise sitä.</p>' },
  { id: 'qotd', view: 'home', target: '.top-extras .qotd', when: () => wide('(min-width: 1240px)'), title: 'Päivän kysymys',
    body: '<p>Joka päivä yksi uusi kysymys eri aineesta. Se ei kuluta mitään, ja oikeasta vastauksesta saa kolikoita.</p>',
    try: { hint: 'Kokeile: avaa päivän kysymys. Opastus jatkuu, kun suljet sen.', done: () => !!TOUR.tried.qotd, ok: 'Hienoa! Päivän kysymys löytyy aina tästä.' } },
  { id: 'courses', view: 'home', target: () => { const g = document.querySelector('.hv3 .course-grid'); const sec = g && g.closest('section'); return sec && (sec.querySelector('.sec-h') || sec); }, title: 'Kurssisi',
    body: '<p>Tässä ovat kurssit, joita seuraat, ja kunkin seuraava luku. <b>Muokkaa kurssejasi</b> lisää tai poistaa kursseja.</p>',
    try: { hint: 'Kokeile: paina Muokkaa kurssejasi. Opastus jatkuu, kun suljet ikkunan.', done: () => !!TOUR.tried.picker, ok: 'Näin kurssilista pysyy sinun näköisenäsi.' } },
  { id: 'week', view: 'home', target: '.hv-week', title: 'Tällä viikolla',
    body: '<p>Päivän haasteista saat kolikoita ja XP:tä. Täältä näet myös viikkohaasteen, lukiosi sijoituksen ja kaverien haasteet.</p>' },
  { id: 'nav', view: 'home', target: ['.side .nav', '.tabbar'], placement: 'right', title: 'Valikko',
    body: '<p><b>Aineet</b>: kaikki kurssit ja luvut. <b>YO-harjoittelu</b>: loputon harjoittelu, esseet ja omat koepäivät. <b>Kaksintaistelu</b>: pelaa kaveria vastaan. Tulostaulu, Kauppa ja Profiili löytyvät samasta valikosta.</p>' },
  { id: 'search', target: '.top .search', when: () => wide('(min-width: 561px)'), title: 'Haku',
    body: '<p>Haku löytää minkä tahansa aineen, kurssin tai luvun.</p>',
    try: { hint: 'Kokeile: kirjoita hakuun esimerkiksi "derivaatta".', done: () => (ui.q || '').trim().length >= 2, ok: 'Tulokset näkyvät heti, ja luvun saa auki yhdellä painalluksella.' } },
  { id: 'pro', target: '.pro-btn', when: () => !CLEAN && !PRO_SALES && !premium(), title: 'Ilmainen Pro',
    body: '<p>Eduvia Pron saa ilmaiseksi kutsumalla kavereita. Kun kaverisi luo tunnuksen kutsulinkilläsi ja tekee ensimmäisen visansa, hän saa 7 päivää Prota ja sinä myös. Jokaisesta seuraavasta kutsusta saat 3 päivää lisää.</p><p>Pro poistaa mainokset ja tuo Pro-kosmetiikan sekä kuukausilahjan. Kutsulinkkisi löytyy tästä napista.</p>' },
  { id: 'done', title: 'Valmista!',
    body: '<p>Nyt tunnet perusteet. Opastuksen saa auki uudelleen Profiilista kohdasta <b>Näytä opastus</b>. Onnea opiskeluun!</p>' }];
function tourStart() {
  if (!tourOn()) return;
  TOUR.tried = {}; ui.sheet = null; ui.qotd = null; ui.picker = false; ui.energy = null;
  if (app.view !== 'home') app.go('home'); else app.refresh();
  TOUR.ctl = TOUR.ctl || OP.tour({
    steps: TOUR_STEPS, returnFocus: '.side .nav a.on, .tabbar a.on',
    ensure(st) { if (st.view && app.view !== st.view) { ui.sheet = null; ui.qotd = null; ui.picker = false; app.go(st.view); } },
    closeSheets() { ui.sheet = null; ui.qotd = null; ui.picker = false; ui.energy = null; ui.levelUp = null; app.refresh(); },
    onEnd(r) {
      try { localStorage.setItem(TOUR.key, JSON.stringify({ result: r.result, step: r.step, at: Date.now() })); } catch (e) {}
      if (r.result === 'done') OP.toast(`${ic('check', 16)} Opastus valmis. Löydät sen Profiilista.`, 'good');
    }
  });
  TOUR.ctl.start(0);
}
/* first visit: wait until nothing else needs the user (school choice, ad notice, open dialogs) */
function tourAuto() {
  if (!tourOn() || OP.embedded || (TOUR.ctl && TOUR.ctl.active())) return;
  if (OP.params.get('tour') !== '1' && tourSeen()) return;
  if (!S().ext.school || (!CLEAN && !S().ext.notice) || app.view !== 'home' || ui.sheet || ui.qotd || ui.picker || ui.levelUp || ui.schoolGate || ui.energy) return;
  if (TOUR.autoChecked) return;
  TOUR.autoChecked = true;
  setTimeout(() => { if (app.view === 'home' && !(TOUR.ctl && TOUR.ctl.active())) tourStart(); }, 500);
}
Object.assign(actions, frActions);
/* the page survives a reload (2026-12-10): the current page and its parameters are kept for this tab in sessionStorage.
   Pages that live on in-memory state (a quiz, flash cards, a duel, results) are not kept: a reload starts from Koti. */
const PAGE_KEY = 'eduvia.page', PAGE_KEEP = ['home', 'subjects', 'subject', 'board', 'weekly', 'shop', 'profile', 'stats', 'duel', 'yo', 'pro', 'beta', 'user'];
const pageSave = a => { try { if (!PAGE_KEEP.includes(a.view)) return; const p = {}; Object.entries(a.p || {}).forEach(([k, v]) => { if (k !== 'go' && k !== 'sec' && typeof v === 'string') p[k] = v; });
  sessionStorage.setItem(PAGE_KEY, JSON.stringify({ v: a.view, p })); } catch (e) { /* storage blocked */ } };
const PAGE_SAVED = (() => { try { const x = JSON.parse(sessionStorage.getItem(PAGE_KEY) || 'null'); return !GUEST && x && PAGE_KEEP.includes(x.v) && x.v !== 'home' ? x : null; } catch (e) { return null; } })(); /* read before the first render overwrites it */
/* ---------- guest view (2026-12-12) ----------
   Not signed in: Eduvia opens on the home page with an empty account that is never saved, and a note at the top. Any
   other action (a link, button, field, another view) opens the sign-in dialog on top; signing in or creating an account
   reloads the page as that user. The landing page, privacy policy and terms links still work. */
/* a guest may also open the live leaderboard (whole Finland, no own row) and switch its metric (2026-12-12),
   and since 2026-12-14 any school's board: Koko Suomi / Lukio toggle, a school search and clickable "Lukioiden kärki".
   The rows are the same public leaderboard (it has every player's school), filtered here; no extra server call. */
const GUEST_GO = ['home', 'board'], GUEST_ACT = ['bmetric', 'gbScope', 'gbSchool'];
/* schools a guest can pick: with a search the hits (any school), without one the schools that have Eduvia players */
function gbSchoolList(q) {
  const rank = OP.schoolRanking(store), by = {}; rank.forEach(r => { by[r.school.id] = r; });
  const list = (q || '').trim() ? OP.searchSchools(q).slice(0, 20) : rank.filter(r => r.students > 0).slice(0, 20).map(r => r.school);
  if (!list.length) return `<p class="muted sm sg-empty">${(q || '').trim() ? `Ei osumia haulle "${esc(q)}". Kokeile kunnan nimeä.` : 'Ei vielä lukioita tulostaululla.'}</p>`;
  return list.map(sc => { const r = by[sc.id], n = r ? r.students : 0;
    return `<button type="button" class="sg-item" data-act="gbSchool" data-id="${sc.id}">${ic('home', 18)}<span class="grow"><b>${markHit(sc.name, q || '')}</b><span class="muted xs">${markHit(sc.city, q || '')} · ${n ? `${n} ${n === 1 ? 'opiskelija' : 'opiskelijaa'}` : 'ei vielä opiskelijoita'}</span></span>${ic('right', 16)}</button>`; }).join('');
}
function guestBoard() {
  const metric = ui.bmetric || 'tasksWeek', M = OP.METRICS[metric], scope = ui.gbScope === 'school' ? 'school' : 'all';
  const sc = scope === 'school' && ui.gbSchool ? OP.school(ui.gbSchool) : null;
  const all = OP.population().filter(r => !sc || r.school === sc.id);
  const rows = all.map(r => Object.assign({}, r, { value: r[metric] || 0 })).sort((a, b) => b.value - a.value).slice(0, 50);
  const ranking = OP.schoolRanking(store), schools = ranking.slice(0, 10), scRank = sc && ranking.find(r => r.school.id === sc.id);
  const loading = !OP.population().length && !OP.BOARDS_ERR && !ui.gbTried;
  const wide = !sc, cols = wide ? 4 : 3;
  const table = OP.BOARDS_ERR && !rows.length ? '<p class="muted sm">Tulostaulu ei ole juuri nyt saatavilla. Yritä hetken päästä uudelleen.</p>'
    : loading ? '<p class="muted sm"><span class="spinner sm"></span> Ladataan tulostaulua…</p>'
    : !rows.length ? `<p class="muted sm">${sc ? 'Tästä lukiosta ei ole vielä ketään tulostaululla.' : 'Tulostaululla ei ole vielä ketään.'}</p>`
    : `<table class="table"><thead><tr><th>#</th><th>Opiskelija</th>${wide ? '<th class="hide-sm">Lukio</th>' : ''}<th class="r">${M.short}</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td class="rk ${i < 3 ? 'top' + (i + 1) : ''}">${i + 1}</td>
      <td class="has-ban">${rowBanner(r)}<span class="who">${rowAvatar(r, 30)}<span><b>${rowName(r)}</b>${rowTags((rowCos(r) || {}).title, r.level)}</span></span></td>
      ${wide ? `<td class="hide-sm muted sm">${esc((OP.school(r.school) || {}).name || '')}</td>` : ''}
      <td class="r"><b>${metric === 'streak' ? `${fmt(r.value)}🔥` : fmt(r.value)}</b><span class="muted xs"> ${metric === 'streak' ? '' : M.unit}</span></td></tr>` + (i === 7 && !noAds() ? `<tr class="ad-row"><td colspan="${cols}">${nativeAd(null, 'board', 'flat')}</td></tr>` : '')).join('')}</tbody></table>`;
  /* Lukio chosen but no school yet: the school search takes the table's place */
  const pickSchool = scope === 'school' && !sc;
  const main = pickSchool ? `<section class="card gb-pick"><h2>Valitse lukio</h2>
      <label class="search sr-search gb-free">${ic('search', 16)}<input id="gb-q" class="gb-free" type="search" placeholder="Hae lukion nimellä tai kunnalla" autocomplete="off" value="${esc(ui.gbQ || '')}"></label>
      <div class="sg-list gb-list" id="gb-list">${gbSchoolList(ui.gbQ || '')}</div></section>`
    : `<section class="card flush gb-table">${table}</section>`;
  const title = sc ? esc(sc.name) : scope === 'school' ? 'Lukion tulostaulu' : 'Koko Suomi';
  const lead = sc ? `${esc(sc.city)} · ${all.length} ${all.length === 1 ? 'opiskelija' : 'opiskelijaa'}${scRank && scRank.students ? ` · lukioiden kärjessä #${scRank.rank}` : ''} · ${esc(M.name.toLowerCase())}`
    : scope === 'school' ? 'Katso minkä tahansa lukion tulostaulu. Kirjaudu, niin näet oman sijoituksesi.'
    : `Eduvian opiskelijat · ${esc(M.name.toLowerCase())}. Kirjaudu, niin näet oman sijoituksesi ja lukiosi.`;
  return `<div class="page-h"><div><p class="eyebrow">Tulostaulu</p><h1>${title}</h1><p class="lead">${lead}</p></div>
    <button type="button" class="btn primary" data-guest="register">${ic('user', 16)}Luo tunnus</button></div>
  <div class="scope-toggle" role="tablist">
    <button class="${scope === 'all' ? 'on' : ''}" data-act="gbScope" data-k="all">${ic('globe', 18)}<span><b>Koko Suomi</b><span class="xs">${OP.population().length} opiskelijaa</span></span></button>
    <button class="${scope === 'school' ? 'on' : ''}" data-act="gbScope" data-k="school">${ic('home', 18)}<span><b>Lukio</b><span class="xs">${sc ? esc(sc.name) : 'Valitse lukio'}</span></span></button></div>
  ${sc ? `<p class="gb-change"><button type="button" class="btn ghost sm" data-act="gbSchool" data-id="">${ic('search', 14)}Vaihda lukio</button></p>` : ''}
  ${pickSchool ? '' : `<div class="filters">${Object.entries(OP.METRICS).map(([k, m]) => `<button class="fchip ${metric === k ? 'on' : ''}" data-act="bmetric" data-k="${k}">${m.name}</button>`).join('')}</div>`}
  <div class="grid-2">${main}
    <aside class="stack"><section class="card"><div class="sec-h"><h2>Lukioiden kärki</h2><span class="muted xs">tehtävää / opiskelija tällä viikolla</span></div>
      ${schools.length ? `<ol class="school-rank">${schools.map(r => `<li class="pick ${sc && r.school.id === sc.id ? 'me' : ''}"><button type="button" class="sr-pick" data-act="gbSchool" data-id="${r.school.id}"><span class="rk">${r.rank}</span><span class="grow"><b>${esc(r.school.name)}</b><span class="muted xs">${esc(r.school.city || '')}</span></span><b>${r.avg}</b></button></li>`).join('')}</ol>
      <p class="muted xs">Avaa lukion tulostaulu napauttamalla sitä.</p>` : '<p class="muted sm">Ei vielä lukioita.</p>'}</section></aside></div>`;
}
Object.assign(actions, {
  gbScope(d) { ui.gbScope = d.k; app.refresh(); },
  gbSchool(d) { ui.gbScope = 'school'; ui.gbSchool = d.id || null; if (!d.id) ui.gbQ = ''; app.refresh(); window.scrollTo({ top: 0 }); } });
if (GUEST) views.board = guestBoard;
if (GUEST) { const home0 = views.home; views.home = (p, a) => `<section class="guest-note" aria-label="Vieraana">
  <div><b>Selaat Eduviaa vieraana.</b> Kirjaudu tai luo ilmainen tunnus, niin voit harjoitella, ja edistymisesi tallentuu tilillesi.</div>
  <div class="guest-btns"><button type="button" class="guest-in" data-guest="login">Kirjaudu</button><button type="button" class="guest-in primary" data-guest="register">Luo tunnus</button></div>
</section>${home0(p, a)}`; }
function guestMode(app) {
  let dlg = null;
  const signIn = (mode = 'login') => {
    if (dlg) return;
    dlg = document.createElement('div'); dlg.className = 'guest-auth'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', 'Kirjaudu sisään');
    const box = document.createElement('div'), x = document.createElement('button');
    x.type = 'button'; x.className = 'guest-close'; x.setAttribute('aria-label', 'Sulje'); x.innerHTML = ic('x', 20);
    const close = () => { if (dlg) dlg.remove(); dlg = null; document.removeEventListener('keydown', esc_); };
    const esc_ = e => { if (e.key === 'Escape') close(); };
    x.onclick = close; dlg.onclick = e => { if (e.target === dlg || e.target.classList.contains('auth-wrap')) close(); };
    document.addEventListener('keydown', esc_);
    dlg.append(box, x); document.body.appendChild(dlg);
    OP.auth.loginScreen(box, { mode, lead: 'Kirjaudu Eduvia-tunnuksellasi tai luo ilmainen tunnus, niin pääset harjoittelemaan. Edistymisesi tallentuu tilillesi.' });
  };
  const free = el => el.closest('.guest-auth, .op-toasts, .op-ad, .landing-btn, .landing-chip, .gb-free, a[href*="tietosuoja"], a[href*="kayttoehdot"]'); /* .gb-free: the guest board's school search */
  const ACTIVE = 'a, button, input, select, textarea, label, summary, [data-go], [data-act], [role="button"], [role="tab"], [tabindex], math-field';
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-guest]');
    if (g) { e.preventDefault(); e.stopImmediatePropagation(); return signIn(g.dataset.guest); }
    if (dlg || free(e.target) || !e.target.closest(ACTIVE)) return;
    const nav = e.target.closest('[data-go],[data-act]');
    if (nav && (GUEST_GO.includes(nav.dataset.go) || GUEST_ACT.includes(nav.dataset.act))) return;
    e.preventDefault(); e.stopImmediatePropagation(); signIn();
  }, true);
  /* a field reached with the keyboard */
  document.addEventListener('focusin', e => { if (!dlg && !e.target.closest('.gb-free') && e.target.closest('#app input, #app textarea, #app select, #app math-field')) { e.target.blur(); signIn(); } }, true);
  /* views opened any other way (?view=, the browser's back button, code) */
  const go0 = app.go;
  app.go = (v, p, o) => GUEST_GO.includes(v) ? go0(v, p, o) : signIn();
  /* the leaderboard: loaded when it is opened (at most once a minute, OP.loadBoards) */
  const after0 = app.render;
  app.render = () => { after0(); if (app.view === 'board') OP.loadBoards().then(ch => { ui.gbTried = true; if (app.view === 'board') { if (ch || OP.BOARDS_ERR) after0(); } }); };
  app.back = () => go0('home', {}, { replace: true });
}
const app = OP.makeApp({ root: document.getElementById('app'), store, views, actions, layout, start: 'home',
  after(app) {
    pageSave(app);
    checkLevels(app);
    if (store.account && ['home', 'board', 'weekly', 'profile'].includes(app.view)) loadWeekAndBoards();
    if (store.account) OP.loadEvents().then(ch => { if (ch) app.refresh(); });
    if (store.account && app.view === 'pro' && !ui.refLoading) { ui.refLoading = true; loadRefs().finally(() => { ui.refLoading = false; }); }
    if (app.view !== 'profile') ui.clsAsk = null;
    if (store.account && ['home', 'profile'].includes(app.view) && (!ui.cls || (ui.cls.error && ui.cls.view !== app.view)) && !ui.clsLoading) { /* a failed load is retried in the other view, never in a loop */ ui.clsLoading = true; loadClasses().finally(() => { ui.clsLoading = false; }); }
    [['cls-code', v => { ui.clsCode = v; }, 'clsPreview'], ['cls-label', v => { ui.clsAsk.label = v; }, 'clsJoin']].forEach(([id, set, act]) => { const el = document.getElementById(id); if (!el) return;
      el.oninput = () => set(el.value); el.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); actions[act](); } else if (e.key === 'Escape' && ui.clsAsk) actions.clsClose(); }; });
    const gbq = document.getElementById('gb-q'); /* guest board school search (2026-12-14) */
    if (gbq) gbq.oninput = () => { ui.gbQ = gbq.value; document.getElementById('gb-list').innerHTML = gbSchoolList(gbq.value); };
    const srq = document.getElementById('sr-q');
    if (srq) srq.oninput = () => { ui.srQ = srq.value; const sc = mySchool(), schools = OP.schoolRanking(store);
      document.getElementById('sr-hits').innerHTML = srHits(schools, sc); const top = document.querySelector('.sr-top'); if (top) top.hidden = !!srq.value.trim(); };
    if (app.view === 'yo' || app.view === 'yotrain') {

      const ta = document.getElementById('es-text');
      if (ta && window.ME && ui.essay && ME.on(ui.essay.split('-')[0])) ME.text(ta);
      if (ta) { let tm = null; ta.oninput = () => { const x = essays()[ui.essay]; x.text = ta.value; const c = document.getElementById('es-count'), over = esOver(x.text), b = document.querySelector('.es-write [data-act="esAi"]');
        c.textContent = esCount(x.text); c.classList.toggle('over', over); if (b) b.disabled = over || !ui.esStat.left;
        clearTimeout(tm); tm = setTimeout(() => { store.save(); const sv = document.getElementById('es-saved'); if (sv) sv.textContent = 'Luonnos tallennettu'; }, 600); }; }
      document.querySelectorAll('[data-esck]').forEach(cb => { cb.onchange = () => actions.esCheck({ i: cb.dataset.i }, cb); });
      const nb = document.getElementById('ytNextBtn'); if (nb) nb.focus({ preventScroll: true });
    } else ui.essay = null;
    if (app.view === 'profile' && app.p.sec && ui.secDone !== app.p) { ui.secDone = app.p; const sec = app.p.sec; setTimeout(() => { const el = document.getElementById('sec-' + sec); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); } else if (app.view !== 'profile') ui.secDone = false;
    if (window.CALC && document.getElementById('calc-pane')) CALC.mount(document.getElementById('app'), { ...ui.calcOpts, onUse: calcUse });
    if (window.ME) { ME.renderAll(document.getElementById('app'));
      const scr = document.getElementById('me-scr'), sd = document.getElementById('me-scratch');
      if (scr) { scr.oninput = () => { if (ui.scratch) ui.scratch.text = scr.value; }; ME.text(scr, { label: 'Laskupaperi' }); sd.ontoggle = () => { ui.scrOpen = sd.open; }; } }
    if (tourOn() && !TOUR.autoChecked) setTimeout(tourAuto, 0);
    mountLiveAds(app);
    if (ui.lastView !== app.view) { ui.lastView = app.view; OP.logImpression(store, 'display', document.querySelectorAll('[data-ad-slot]').length); }
    const s = document.getElementById('a-search');
    if (s) { s.oninput = () => { ui.q = s.value; if (app.view !== 'subjects') { app.go('subjects'); } else app.refresh(); const n = document.getElementById('a-search'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }; }
    const sel = document.getElementById('a-subj'); if (sel) sel.onchange = () => { ui.boardSubj = sel.value; app.refresh(); };
    const sq = document.getElementById('sch-q'); if (sq) { if (!ui.sqFocused) { sq.focus(); ui.sqFocused = true; } sq.oninput = () => { ui.schoolQ = sq.value; document.getElementById('sch-list').innerHTML = schoolList(sq.value); }; } else ui.sqFocused = false;
    { const fq = document.getElementById('fr-q'); if (fq) { fq.oninput = () => { FR.q = fq.value; }; fq.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); actions.frAdd(); } else if (e.key === 'Escape') actions.frClose(); }; } }
    if (ui.yoPick && app.view !== 'yo' && app.view !== 'yotrain') ui.yoPick = null; if (ui.duelPicker && app.view !== 'duel') ui.duelPicker = false; /* a picker sheet does not follow you to another page */
    if (FR.inviteTo && !['duel', 'duelroom'].includes(app.view)) FR.inviteTo = null; /* the friend challenge is dropped when leaving the duel page */
    if (app.view !== 'duelplay' && app.view !== 'duelonline') stopDuelTimer();
    if (NET.peer && !['duelroom', 'duelonline', 'duelresult'].includes(app.view)) netReset();
    if (app.view === 'duel') { const code = document.getElementById('d-code'); if (code) { code.oninput = () => { const v = code.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (v !== code.value) code.value = v; ui.joinCode = v; }; code.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); actions.joinRoom(); } }; } }
    { const fbt = document.getElementById('fb-text'); if (fbt) fbt.oninput = () => { if (ui.fb) ui.fb.text = fbt.value; }; } /* beta feedback text survives re-renders */
    if (app.view === 'duel') {
      [0, 1].forEach(i => { const inp = document.getElementById('d-n' + i); if (inp) inp.oninput = () => { duelCfg().names[i] = inp.value; }; });
    }
    if (app.view === 'duelplay' && ui.duelGame && ui.duelGame.round.over) { const b = document.getElementById('duelNextBtn'); b && b.focus({ preventScroll: true }); }
    if (app.view === 'quiz' && ui.quiz && !ui.quiz.answered) {
      const tb = document.getElementById('tb');
      /* time out: a selected-but-unconfirmed answer still counts */
      app.onLeave(OP.runTimer(ui.quiz, f => { if (tb) { tb.style.width = (f * 100) + '%'; tb.classList.toggle('low', f < 0.3); } }, () => answer(ui.sel != null ? ui.sel : -1)));
    }
    if (app.view === 'quiz' && ui.quiz && ui.quiz.answered) { const b = document.getElementById('nextBtn'); b && b.focus({ preventScroll: true }); }
    if (app.view === 'quiz' && ui.quiz && !ui.quiz.answered && ui.typed) {
      const T = ui.typed, inp = document.getElementById('ty-in'), area = document.getElementById('ty-area');
      /* shared/ui.js skips key events from inputs, so the answer field handles its own Enter */
      if (inp) { inp.oninput = () => { T.text = inp.value; }; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); actions.tyCheck(); } }; if ((!T.focused || T.try1) && matchMedia('(pointer: fine)').matches) { T.focused = true; inp.focus({ preventScroll: true }); inp.setSelectionRange(inp.value.length, inp.value.length); } }
      if (area) area.oninput = () => { T.text = area.value; };
      /* formula editor (a/mathed.js) in math, physics and chemistry: the answer field becomes a math field, written answers get formulas */
      if (window.ME && ME.on(ui.quiz.subject.id)) { const q = OP.quizCurrent(ui.quiz);
        if (inp && q.t === 'num') ME.answer(inp, { latex: T.latex, syms: document.getElementById('ty-syms'), many: [].concat(q.x.ans).length > 1, focus: !!T.try1 && matchMedia('(pointer: fine)').matches,
          onInput: (plain, l) => { T.text = plain; T.latex = l; }, onEnter: () => actions.tyCheck() });
        if (area && q.x.k !== 'ohjelmointi') ME.text(area); }
      document.querySelectorAll('[data-tyck]').forEach(cb => { cb.onchange = () => { const i = Number(cb.dataset.i); T.checks = cb.checked ? [...new Set(T.checks.concat(i))] : T.checks.filter(v => v !== i);
        const sc = document.getElementById('ty-sc'); if (sc) sc.textContent = `${T.checks.length} / ${(OP.quizCurrent(ui.quiz).x.crit || []).length} kriteeriä`; }; });
    }
    coinChip();
    if (app.view === 'results' && ui.result && !ui.result.shown) { ui.result.shown = true; OP.countUp(document.getElementById('rs'), ui.result.sum.score); if (ui.result.leveled || ui.result.sum.accuracy >= 80) OP.confetti(['#3a57e8', '#ffcd1f', '#12965a', '#ff7a59']); }
    else if (app.view === 'results' && ui.result) { const e = document.getElementById('rs'); if (e) e.textContent = fmt(ui.result.sum.score); }
    const sh = document.querySelector('.sheet .btn.primary'); if (sh && ui.sheet && !ui.sheetFocused) { ui.sheetFocused = true; sh.focus({ preventScroll: true }); } if (!ui.sheet) ui.sheetFocused = false;
  },
  onKey(e, app) {
    /* Ctrl+E anywhere in a math, physics or chemistry task: a formula into the answer or the scratch pad */
    if ((e.ctrlKey || e.metaKey) && (e.key === 'e' || e.key === 'E')) { const t = document.querySelector('#ty-area[data-me], #es-text[data-me], #me-scr[data-me]');
      if (t && t.me) { e.preventDefault(); const d = t.closest('details'); if (d) d.open = true; t.me.insert(); return; } }
    if (e.key === 'Escape' && FR.open) return actions.frClose();
    if (e.key === 'Escape' && ui.menu) { closeMenu(); const b = document.querySelector('.me'); if (b) b.focus(); return; }
    if (document.getElementById('ex-t')) { if (e.key === 'Escape') actions.expiredClose(); return; }
    if (ui.quitAsk) { if (e.key === 'Escape') actions.quitCancel(); return; }
    if (ui.esAsk) { if (e.key === 'Escape') actions.esAskCancel(); return; }
    if (ui.report) { if (e.key === 'Escape') actions.reportClose(); return; } /* typing in the report form must not drive the quiz */
    if (ui.fb) { if (e.key === 'Escape') actions.fbClose(); return; } /* nor typing feedback */
    if (ui.ur) { if (e.key === 'Escape') actions.urClose(); return; } /* nor a player report */
    if (ui.clsAsk) { if (e.key === 'Escape') actions.clsClose(); return; }
    if (e.key === 'Escape' && ui.sheet) return actions.closeSheet();
    if (e.key === 'Escape' && ui.energy) return actions.closeEnergy();
    if (e.key === 'Escape' && ui.qotd) return actions.qotdClose();
    if (e.key === 'Escape' && ui.levelUp) return actions.closeLevelUp();
    if (e.key === 'Escape' && ui.duelPicker) return actions.duelCoursesClose();
    if (e.key === 'Escape' && ui.yoPick) return actions.yoPickClose();
    if (e.key === 'Escape' && ui.picker) return actions.closeCourses();
    if (app.view === 'duelonline' && ui.og) {
      if (e.repeat) return;
      const i = ['1', '2', '3', '4', '5'].indexOf(e.key); if (i >= 0) { e.preventDefault(); return onlineAnswer(i); }
      if (e.key === 'Enter' && NET.role === 'host' && ui.og.view && ui.og.view.over) { e.preventDefault(); return actions.hostSkip(); }
      return;
    }
    if (app.view === 'duelplay' && ui.duelGame) {
      /* player 1: keys 1-5, player 2: keys 6-0; space/enter moves on after a round */
      if (e.repeat) return;
      for (let pi = 0; pi < 2; pi++) { const i = DUEL_KEYS[pi].indexOf(e.key); if (i >= 0) { e.preventDefault(); return duelAnswer(pi, i); } }
      if ((e.key === ' ' || e.key === 'Enter') && ui.duelGame.round.over) { e.preventDefault(); return duelNext(); }
      return;
    }
    if ((app.view === 'yo' || app.view === 'yotrain') && app.p.m !== 'write' && ui.yt && ui.yt.q && !e.target.closest('textarea, input, select')) {
      const n = Number(e.key);
      if (!ui.yt.done && n >= 1 && n <= ui.yt.q.answers.length) return ytPick(n - 1);
      if (e.key === 'Enter' && e.target.id !== 'ytNextBtn') { e.preventDefault(); return ui.yt.done ? ytGo() : ytCheck(); }
    }
    if (app.view === 'quiz' && ui.quiz && !ui.quiz.answered && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (e.key === 'f' || e.key === 'F') { e.preventDefault(); return actions.fifty(); }
      if (e.key === 'h' || e.key === 'H') { e.preventDefault(); return actions.clue(); }
    }
    if (app.view === 'quiz' && ui.quiz) {
      const n = Number(e.key);
      if (!ui.quiz.answered && n >= 1 && n <= OP.quizCurrent(ui.quiz).answers.length) pick(n - 1);
      else if (e.key === 'Enter' && !['nextBtn', 'checkBtn'].includes(e.target.id)) { e.preventDefault(); if (ui.quiz.answered) actions.next(); else actions.check(); }
    }
    if (app.view === 'cards' && ui.cards && ui.cards.i < ui.cards.list.length) {
      if (e.key === ' ') { e.preventDefault(); actions.flip(); }
      if (ui.cards.flipped && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) actions.cardNext({ k: e.key === 'ArrowRight' ? '1' : '0' });
    }
  },
  demo(mode, app) {
    if (mode === 'setup') { openSetup({ ch: 'maa.1.0' }); app.refresh(); return; }
    if (mode === 'energy') { energy().left = 0; ui.energy = { opts: { subjectId: 'maa', chapterId: 'maa.1.0', length: 5 }, ch: 'maa.1.0' }; app.refresh(); return; }
    if (mode === 'packs') return app.go('yo');
    if (mode === 'levelup') { S().xp += lv().toNext; store.save(); return app.go('profile'); }
    if (mode === 'qotd') { ui.qotd = { sel: null }; app.refresh(); return; }
    if (!OP.questionsReady('maa')) return withQuestions('maa', () => this.demo(mode, app));
    ui.quiz = OP.createQuiz({ subjectId: 'maa', chapterId: 'maa.1.0', length: 5 });
    if (mode === 'feedback') { OP.quizAnswer(ui.quiz, ui.quiz.questions[0].correct, { time: 3100 }); }
    if (mode === 'results') { OP.simulateQuiz(ui.quiz); ui.result = OP.finishQuiz(store, ui.quiz); return app.go('results', {}, { replace: true }); }
    if (mode === 'cards') return actions.cards({ ch: 'maa.1.0' });
    app.go('quiz', {}, { replace: true });
  }
});

if (GUEST) guestMode(app);
OP.mountSwitcher(PROTO_ID);
{ const sv = PAGE_SAVED; if (sv && !OP.params.get('view') && !OP.params.get('demo') && !OP.params.get('join')) app.go(sv.v, sv.p, { replace: true }); }
/* A signed-in user on a device without their progress (after signing in again: sign-out removes it, or a new browser)
   starts from an empty state until sync() has downloaded the saved one. The school question, privacy notice and tour
   wait for that, so they are not asked again although the answers are already saved (2026-12-09). */
let gatesStarted = false;
function startGates() {
  if (gatesStarted || GUEST) return; gatesStarted = true;
  if (!S().ext.school && !OP.embedded) { ui.schoolGate = true; return app.refresh(); }
  if (AGG) OP.ageGate(store, { onDone: () => { ui.lastView = null; app.refresh(); } }); else if (!CLEAN) OP.privacyNotice(store, { onDone: tourAuto });
  tourAuto();
}
if (OP.embedded && !S().ext.school) { S().ext.school = 'tampereen-lyseon-lukio'; store.save(); }
const waitForSync = !!(store.account && store.isNew);
if (!waitForSync) startGates();
/* the device's progress must be there first, so the opponent sees the right name and cosmetics */
if (store.account && !waitForSync) joinInvite();
/* a new day (or week) while the app stays open: reset the daily goal, ads and weekly counts without a reload (2026-12-16).
   shortcut: checked every minute and when the tab comes back, so answers in the first minute after midnight may still
   count for yesterday; check before every answer if that ever matters */
/* not saved: a tab forgotten open must not write its old state over another tab's or device's; the next load or real save rolls the day too */
const dayCheck = () => { if (!document.hidden && S().daily.date !== OP.today()) { OP.rollDay(store); app.refresh(); } };
setInterval(dayCheck, 60000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { dayCheck(); syncBack(); } });
/* back in the tab: fetch what another device saved, at most once a minute and never during a quiz, cards or a duel */
let syncedAt = Date.now();
const inPlay = () => ['quiz', 'cards', 'duelplay', 'duelonline'].includes(app.view);
const syncBack = () => {
  if (!store.account || inPlay() || Date.now() - syncedAt < 60000) return;
  syncedAt = Date.now(); const was = store.s; loadClasses();
  OP.auth.sync(store, got => { if (store.s !== was || got.length) OP.onStateReplaced(got); }).catch(e => console.warn('Eduvia sync', e));
};
/* shared/auth.js calls this too, when a save found newer progress on the server */
OP.onStateReplaced = got => { OP.rollDay(store); store.saveLocal(); grantToasts(got); if (!inPlay()) app.refresh(); };
const grantToasts = got => got.forEach(g => OP.toast(g.kind === 'streak' ? `${ic('flame', 16)} Ylläpito: ${g.amount > 0 ? `putkesi on nyt ${fmt(g.amount)} päivää` : 'putkesi nollattiin'}${g.note ? ' · ' + esc(g.note) : ''}`
    : g.kind.startsWith('reset_') ? `${ic('shield', 16)} Ylläpito: ${OP.auth.GRANT_TXT[g.kind]}${g.note ? ' · ' + esc(g.note) : ''}`
    : `${ic('gift', 16)} Ylläpito: ${g.amount > 0 ? '+' : ''}${fmt(g.amount)} ${OP.auth.GRANT_TXT[g.kind] || g.kind}${g.note ? ' · ' + esc(g.note) : ''}`, g.amount > 0 && !g.kind.startsWith('reset_') ? 'good' : ''));
/* a failed save to the server is shown once (not on every retry); the progress is still on this device */
let syncShown = '';
OP.onSyncStatus = st => {
  if (st.expired) { ui.expired = true; if (!document.querySelector('#app > .focus')) app.refresh(); return; }
  const kind = st.ok ? '' : st.offline ? 'offline' : 'rejected';
  if (kind === syncShown) return;
  if (kind === 'offline') OP.toast(`${ic('refresh', 16)} Ei yhteyttä palvelimeen. Edistymisesi on tallessa tällä laitteella ja tallennetaan tiliisi, kun yhteys palaa.`, 'bad');
  else if (kind === 'rejected') OP.toast(`${ic('x', 16)} Edistymisen tallennus tiliisi epäonnistui. Se on tallessa tällä laitteella. Jos tämä toistuu, kerro siitä ylläpidolle.`, 'bad');
  else if (syncShown) OP.toast(`${ic('check', 16)} Edistymisesi on taas tallessa tililläsi.`, 'good');
  syncShown = kind;
};
/* account: pull progress from the server, apply admin grants (coins, XP, hints, freezes), keep syncing */
if (store.account) OP.auth.sync(store, got => {
  OP.rollDay(store); store.saveLocal();
  /* after sync, so it works on the downloaded state (2026-12-10): until today cosInit() gave accounts too the prototypes' example count of 34 correct answers in this week's
     challenge, so new accounts showed 34 on the weekly board. Take it off once (the server did the same in
     20261210240000_weekly_seed_fix.sql and set the same flag, so a downloaded state is not fixed twice). */
  { const e = S().ext; if (!e.wkSeedFix) { e.wkSeedFix = 1; const w = e.weekly || {};
    if (S().weekId === '2026-12-07' && w['w-matikka'] >= 34) w['w-matikka'] -= 34; store.save(); } }
  OP.loadBoards(true).then(ch => { if (ch) app.refresh(); });
  grantToasts(got || []);
  app.refresh();
  if (waitForSync) { startGates(); joinInvite(); }
  frStart();
  /* invites: use a code from the invite link or the sign-up form, then show any new rewards */
  OP.auth.redeemPending().then(r => {
    if (r && r.error) OP.toast(`Kutsukoodi: ${esc(r.error)}`, 'bad');
    else if (r) OP.toast(`${ic('gift', 16)} Kutsukoodi käytetty${r.inviter ? `: kutsujana ${esc(r.inviter)}` : ''}. ${r.status === 'pending' ? 'Tee ensimmäinen visa (10 kysymystä), niin saat 7 pv Prota.' : 'Sait 7 pv Prota!'}`, 'good');
    return loadRefs();
  }).catch(() => {});
}).catch(e => { if (!OP.auth.session && waitForSync) location.reload(); /* nothing on this device yet */ else { console.warn('Eduvia sync', e); if (waitForSync) { startGates(); joinInvite(); } } });
})();
