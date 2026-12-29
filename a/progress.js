/* Opintie: progression on top of the engine.
   - Levels: rank names that change colour, a coin reward for every level and cosmetics at milestone levels.
   - Streak milestones: one-time coin and cosmetic rewards (3, 7, 10, 14 … 365 days), claimed in the profile.
   - Weekly challenges: coin rewards, and #1, #2 and #3 each get their own title they keep forever.
   - YO exams: an example spring schedule for the countdown and the YO page.
   - Question of the day: one question for everyone, the same all day. */
(function () {
const OP = window.OP;
const R = { c: 'Tavallinen', r: 'Harvinainen', e: 'Eeppinen', l: 'Legendaarinen' };

/* ---------- level ranks ---------- */
/* an animated rank's gradient slides sideways (.lv-chip.anim): it must start and end with the same colour or the loop shows a seam */
OP.LEVEL_RANKS = [
  { min: 1, name: 'Aloittelija', color: '#94a3b8' }, { min: 5, name: 'Opiskelija', color: '#16a34a' },
  { min: 10, name: 'Lukiolainen', color: '#0ea5e9' }, { min: 15, name: 'Ahkeroija', color: '#6366f1' },
  { min: 20, name: 'Konkari', color: '#a855f7' }, { min: 30, name: 'Abi', color: '#ec4899' },
  { min: 40, name: 'Mestari', color: '#f59e0b' }, { min: 50, name: 'L', /* was Legenda; a bare L like the grade (user, 2026-12-12) */ color: 'linear-gradient(90deg, #d97706, #dc2626, #9333ea, #0e7490, #d97706)', anim: true }];
OP.levelRank = n => { let r = OP.LEVEL_RANKS[0]; OP.LEVEL_RANKS.forEach(x => { if (n >= x.min) r = x; }); const i = OP.LEVEL_RANKS.indexOf(r); return Object.assign({ next: OP.LEVEL_RANKS[i + 1] || null }, r); };

/* ---------- reward-only cosmetics (cannot be bought, only earned) ---------- */
const item = (src, at, o) => Object.assign({ price: 0, rarity: R[o.rar], src, at, desc: src === 'level' ? `Tasopalkinto: saavuta taso ${at}.` : `Putkipalkinto: ${at} päivän putki.` }, o);
const LEVEL_ITEMS = {
  3: item('level', 3, { id: 'title-nousija', type: 'title', name: 'Nousija', rar: 'c' }),
  5: item('level', 5, { id: 'frame-pronssi', type: 'frame', name: 'Pronssikehys', rar: 'c', ring: 'conic-gradient(#7c4a1e, #d08a4e, #f3c08a, #d08a4e, #7c4a1e)' }),
  7: item('level', 7, { id: 'color-taso', type: 'color', name: 'Tasosininen', rar: 'c', color: 'linear-gradient(135deg, #0ea5e9, #6366f1)' }),
  10: item('level', 10, { id: 'banner-aamurusko', type: 'banner', ratio: 5.05, name: 'Aamurusko', rar: 'r', bg: 'linear-gradient(180deg, #fde68a, #fb923c 50%, #7c3aed)' }),
  12: item('level', 12, { id: 'title-tasokas', type: 'title', name: 'Tasokas', rar: 'r' }),
  15: item('level', 15, { id: 'frame-hopea', type: 'frame', name: 'Hopeakehys', rar: 'r', ring: 'conic-gradient(#64748b, #e2e8f0, #94a3b8, #f8fafc, #64748b)' }),
  18: item('level', 18, { id: 'fx-kulta', type: 'effect', name: 'Kultakirjaimet', rar: 'e' }),
  20: item('level', 20, { id: 'title-konkari', type: 'title', name: 'Konkari', rar: 'e' }),
  /* Planeetat replaced by an animated colour banner (2026-12-12, user); the ID stays so students who reached level 25 keep it */
  25: item('level', 25, { id: 'banner-planeetat', type: 'banner', ratio: 5.05, name: 'Neonvirta', rar: 'e', bg: 'linear-gradient(120deg, #0f172a, #2563eb, #06b6d4, #a855f7, #ec4899, #2563eb, #0f172a)', anim: true }),
  30: item('level', 30, { id: 'frame-abi', type: 'frame', name: 'Abikehys', rar: 'e', ring: 'conic-gradient(#f472b6, #a855f7, #22d3ee, #f472b6)', anim: true, glow: 'rgba(168,85,247,.55)' }),
  40: item('level', 40, { id: 'fx-plasma', type: 'effect', name: 'Plasma', rar: 'l' }),
  50: item('level', 50, { id: 'title-legenda', type: 'title', name: 'Eduvian legenda', rar: 'l' }) };
OP.levelReward = n => ({ level: n, coins: (40 + n * 10) * (n % 5 === 0 ? 2 : 1), milestone: n % 5 === 0,
  hint: n % 3 === 0 ? 1 : 0, freeze: n % 5 === 0 ? 1 : 0, item: LEVEL_ITEMS[n] || null });

const STREAK_ITEMS = {
  30: item('streak', 30, { id: 'banner-putkiroihu', type: 'banner', ratio: 5.05, name: 'Putkiroihu', rar: 'e', bg: 'linear-gradient(120deg, #7c2d12, #ea580c, #facc15, #ea580c, #7c2d12)', anim: true }),
  50: item('streak', 50, { id: 'frame-liekki', type: 'frame', name: 'Liekkikehys', rar: 'e', ring: 'conic-gradient(#facc15, #f97316, #dc2626, #f97316, #facc15)', anim: true, glow: 'rgba(249,115,22,.6)' }),
  100: item('streak', 100, { id: 'title-satanen', type: 'title', name: 'Satasen putki', rar: 'l' }),
  200: item('streak', 200, { id: 'banner-tahtituli', type: 'banner', ratio: 5.05, name: 'Tähtituli', rar: 'l', bg: 'linear-gradient(120deg, #1e1b4b, #9d174d, #f59e0b, #9d174d, #1e1b4b)', anim: true }),
  365: item('streak', 365, { id: 'fx-ikuinen', type: 'effect', name: 'Ikuinen liekki', rar: 'l' }) };
OP.STREAK_REWARDS = [3, 7, 10, 14, 21, 30, 50, 75, 100, 150, 200, 365].map(d => ({ d,
  coins: { 3: 50, 7: 100, 10: 150, 14: 200, 21: 300, 30: 400, 50: 750, 75: 1000, 100: 1500, 150: 2000, 200: 3000, 365: 5000 }[d],
  freeze: { 7: 1, 30: 1, 50: 2, 100: 2 }[d] || 0, hint: { 14: 2, 75: 3 }[d] || 0, item: STREAK_ITEMS[d] || null }));

/* ---------- Pro cosmetics: usable only while Pro is on, never sold or earned otherwise ---------- */
const pro = o => Object.assign({ price: 0, rar: 'l', rarity: 'Pro', src: 'pro', desc: 'Pro-etu: käytössä niin kauan kuin Pro on päällä.' }, o);
OP.PRO_ITEMS = [
  pro({ id: 'frame-pro', type: 'frame', name: 'Pro-kehys', ring: 'conic-gradient(#f2b705, #fff3b0, #a855f7, #22d3ee, #f2b705)', anim: true, glow: 'rgba(242,183,5,.6)' }),
  pro({ id: 'title-pro', type: 'title', name: 'Eduvian tukija' }),
  pro({ id: 'fx-pro', type: 'effect', name: 'Kultavirta' })];
OP.PRO_GIFT = { coins: 300, freeze: 1 };
[...Object.values(LEVEL_ITEMS), ...Object.values(STREAK_ITEMS), ...OP.PRO_ITEMS].forEach(it => { if (!OP.SHOP.some(x => x.id === it.id)) OP.SHOP.push(it); });

/* ---------- weekly challenges: coins, and the top three each get their own title ---------- */
const W = OP.WEEKLY;
W.current.rewards = [
  { rank: 1, label: '#1', title: 'Viikon matikkamestari', tier: 'gold', coins: 1500 },
  { rank: 2, label: '#2', title: 'Matikan hopeamitalisti', tier: 'silver', coins: 1000 },
  { rank: 3, label: '#3', title: 'Matikan pronssimitalisti', tier: 'bronze', coins: 750 },
  { rank: 10, label: 'Top 10', title: 'Matikan kärkikymppi', tier: 'top', coins: 400 },
  { min: 10, label: 'Vähintään 10 oikein', title: 'Matikkaviikon osallistuja', tier: 'basic', coins: 100 }];
OP.WEEKLY_TIER.top = 'linear-gradient(90deg, #0369a1, #38bdf8, #0369a1)';
W.past = [
  { id: 'w-fysiikka', name: 'Fysiikan viikko', emoji: '🔭', rank: 3, result: 'Sija 3 / 397', title: 'Fysiikan pronssimitalisti', tier: 'bronze', coins: 750, pending: true,
    winners: [['Aino Korhonen', 'Viikon fysiikkamestari', 'gold'], ['Leo Virtanen', 'Fysiikan hopeamitalisti', 'silver'], ['Sinä', 'Fysiikan pronssimitalisti', 'bronze']] },
  { id: 'w-historia', name: 'Historian viikko', emoji: '🏛️', rank: 7, result: 'Sija 7 / 412', title: 'Historian kärkikymppi', tier: 'top', coins: 400,
    winners: [['Helmi Mäkinen', 'Viikon historiamestari', 'gold'], ['Onni Laine', 'Historian hopeamitalisti', 'silver'], ['Sofia Koskinen', 'Historian pronssimitalisti', 'bronze']] },
  { id: 'w-kielet', name: 'Kielten viikko', emoji: '🗣️', rank: 41, result: 'Sija 41 / 388', title: 'Kieliviikon osallistuja', tier: 'basic', coins: 100,
    winners: [['Ella Heikkinen', 'Viikon kielimestari', 'gold'], ['Elias Saarinen', 'Kielten hopeamitalisti', 'silver'], ['Aada Järvinen', 'Kielten pronssimitalisti', 'bronze']] }];
/* Signed in (Eduvia accounts): the challenges come from the server, public.weekly_info()
   (supabase/migrations/20261208200000_weekly.sql). A new challenge starts every Monday; the server closes the
   finished week on Monday night, an admin checks the results (20261210120000_weekly_review.sql; until then the week
   has review: true and no podium) and then the student claims the prize (public.weekly_claim). */
const WK_COINS = [1500, 1000, 750, 400, 100], WK_KEY = 'eduvia.weekly.v1';
const wkRewards = t => [
  { rank: 1, label: '#1', title: t[0], tier: 'gold', coins: WK_COINS[0] }, { rank: 2, label: '#2', title: t[1], tier: 'silver', coins: WK_COINS[1] },
  { rank: 3, label: '#3', title: t[2], tier: 'bronze', coins: WK_COINS[2] }, { rank: 10, label: 'Top 10', title: t[3], tier: 'top', coins: WK_COINS[3] },
  { min: 10, label: 'Vähintään 10 oikein', title: t[4], tier: 'basic', coins: WK_COINS[4] }];
const wkDay = d => { const [, m, dd] = String(d).split('-').map(Number); return `ma ${dd}.${m}.`; };
OP.applyWeekly = info => {
  if (!info || !info.current || !Array.isArray(info.current.titles)) return false;
  const c = info.current;
  W.excluded = !!info.excluded;
  W.current = { id: c.cid, week: c.week, name: c.name, emoji: c.emoji, subjects: c.subjects, metric: 'oikeaa vastausta ' + c.place,
    desc: `Kuka vastaa tällä viikolla oikein eniten? Jokainen oikea vastaus ${c.place} kasvattaa tulostasi.`, rewards: wkRewards(c.titles),
    /* admin page (20261210140000_weekly_admin.sql): ended early or cancelled; the app stops counting */
    ended: !!c.ended && !c.cancelled, cancelled: !!c.cancelled };
  W.upcoming = (info.upcoming || []).map(u => ({ name: u.name, emoji: u.emoji, when: 'Alkaa ' + wkDay(u.week), desc: `Eniten oikeita vastauksia ${u.place}.`,
    titles: u.titles.slice(0, 3), coins: WK_COINS.slice(0, 3), cancelled: !!u.cancelled }));
  W.past = (info.past || []).map(p => { const me = p.me;
    return { id: p.cid, week: p.week, server: true, review: !!p.review, name: p.name, emoji: p.emoji, participants: p.participants || 0,
      rank: me ? me.rank : null, value: me ? me.value : 0, title: me ? me.title : null, tier: me ? me.tier : null, coins: me ? me.coins : 0, claimed: !!(me && me.claimed),
      result: p.cancelled ? 'Peruttu, ei palkintoja' : me ? `Sija ${me.rank} / ${p.participants} · ${me.value} oikein` : (p.participants ? `${p.participants} osallistujaa` : 'Ei osallistujia'),
      winners: (p.podium || []).map(x => [x.me ? 'Sinä' : x.nickname, x.title, x.tier]) }; });
  return true;
};
/* the last answer is kept so the right challenge shows (and counts) before the server answers */
OP.applyWeeklyCached = () => { try { const info = JSON.parse(localStorage.getItem(WK_KEY) || 'null'); if (info && info.week === OP.weekStart()) OP.applyWeekly(info); } catch (e) { /* ignore */ } };
let wkAt = 0, wkBusy = null;
OP.loadWeekly = (force) => {
  if (!OP.auth || !OP.auth.session) return Promise.resolve(false);
  if (wkBusy) return wkBusy;
  if (!force && W.current.week >= OP.weekStart() && Date.now() - wkAt < 300000) return Promise.resolve(false);
  wkAt = Date.now();
  wkBusy = OP.auth.rpc('weekly_info').then(info => {
    const ok = OP.applyWeekly(info);
    if (ok) try { localStorage.setItem(WK_KEY, JSON.stringify(info)); } catch (e) { /* storage blocked */ }
    return ok;
  }).catch(e => { console.warn('Eduvia weekly', e); return false; }).finally(() => { wkBusy = null; });
  return wkBusy;
};
/* events (XP / coin multipliers, admin page): cached so a running event counts even before the server answers;
   messages to everyone (admin page) come with them and show until the user closes them (seen ids per device) */
const EV_KEY = 'eduvia.events.v1', NEWS_KEY = 'eduvia.news.v1', SEEN_KEY = 'eduvia.newsseen';
OP.NEWS = []; OP.NOTICES = [];
OP.applyEventsCached = () => { try { const ev = JSON.parse(localStorage.getItem(EV_KEY) || 'null'); if (Array.isArray(ev)) OP.EVENTS = ev;
  const nw = JSON.parse(localStorage.getItem(NEWS_KEY) || 'null'); if (Array.isArray(nw)) OP.NEWS = nw; } catch (e) { /* ignore */ } };
const newsSeen = () => { try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); } catch (e) { return []; } };
OP.unseenNews = () => { const seen = newsSeen(), t = Date.now(); return OP.NEWS.filter(n => !seen.includes(n.id) && Date.parse(n.ends_at) > t); };
OP.markNewsSeen = id => { try { localStorage.setItem(SEEN_KEY, JSON.stringify(newsSeen().concat(id).slice(-50))); } catch (e) { /* storage blocked */ } };
let evAt = 0, evBusy = null;
OP.loadEvents = (force) => {
  if (!OP.auth || !OP.auth.session) return Promise.resolve(false);
  if (evBusy) return evBusy;
  if (!force && Date.now() - evAt < 300000) return Promise.resolve(false);
  evAt = Date.now();
  const news = OP.auth.rpc('active_announcements').then(list => {
    const nw = (list || []).map(n => ({ id: n.id, body: n.body, created_at: n.created_at, ends_at: n.ends_at }));
    const changed = JSON.stringify(nw) !== JSON.stringify(OP.NEWS);
    OP.NEWS = nw;
    try { localStorage.setItem(NEWS_KEY, JSON.stringify(nw)); } catch (e) { /* storage blocked */ }
    return changed;
  }).catch(e => { console.warn('Eduvia news', e); return false; });
  /* personal notices (20261210260000_user_notices.sql), e.g. an admin renamed the student; none before the migration */
  const notes = OP.auth.rpc('my_notices').then(list => {
    const nt = (list || []).map(n => ({ id: n.id, kind: n.kind, body: n.body, created_at: n.created_at }));
    const changed = JSON.stringify(nt) !== JSON.stringify(OP.NOTICES);
    OP.NOTICES = nt; return changed;
  }).catch(() => false);
  evBusy = Promise.all([OP.auth.rpc('active_events').then(list => {
    const ev = (list || []).map(e => ({ id: e.id, name: e.name, xp_mult: +e.xp_mult, coin_mult: +e.coin_mult, starts_at: e.starts_at, ends_at: e.ends_at }));
    const changed = JSON.stringify(ev) !== JSON.stringify(OP.EVENTS);
    OP.EVENTS = ev;
    try { localStorage.setItem(EV_KEY, JSON.stringify(ev)); } catch (e) { /* storage blocked */ }
    return changed;
  }), news, notes]).then(([a, b, c]) => a || b || c).catch(e => { console.warn('Eduvia events', e); return false; }).finally(() => { evBusy = null; });
  return evBusy;
};
W.upcoming.forEach(u => { if (u.titles.length === 3 && u.titles[0] !== 'Titteli julkistetaan') u.titles = [u.titles[0], u.titles[1].replace('mitalisti', 'hopeamitalisti'), u.titles[1].replace('mitalisti', 'pronssimitalisti')]; u.coins = [1500, 1000, 750]; });

/* ---------- YO exams: example schedule for spring 2027 (check the official dates from YTL) ---------- */
/* Kevät 2027, ylioppilastutkinto.fi "Kevään 2027 koepäivät" (alustavat, tarkistettu 2026-11-24).
   ÄI has two exams; OP.yoDate() gives the next one still ahead (today counts), null once all have passed. ENA = pitkä vieras kieli, ENB = lyhyt. */
OP.YO_EXAMS = [
  { date: '2027-03-16', subjects: ['ai'], name: 'Äidinkieli, lukutaidon koe' },
  { date: '2027-03-18', subjects: ['enb'], name: 'Vieras kieli, lyhyt (englanti)' },
  { date: '2027-03-19', subjects: ['ai'], name: 'Äidinkieli, kirjoitustaidon koe' },
  { date: '2027-03-22', subjects: ['en'], name: 'Vieras kieli, pitkä (englanti)' },
  { date: '2027-03-24', subjects: ['maa', 'mab'], name: 'Matematiikka' },
  { date: '2027-03-30', subjects: ['ps', 'fi', 'hi', 'fy', 'bi'], name: 'Reaali I' },
  { date: '2027-03-31', subjects: ['sv'], name: 'Ruotsi' },
  { date: '2027-04-02', subjects: ['ue', 'yh', 'ke', 'ge', 'te'], name: 'Reaali II' }];
OP.yoDate = sid => (OP.YO_EXAMS.find(x => x.subjects.includes(sid) && x.date >= OP.today()) || {}).date || null;
OP.daysUntil = key => Math.max(0, Math.round((new Date(key + 'T12:00:00') - new Date(OP.today() + 'T12:00:00')) / 86400000));
OP.yoFirst = () => OP.YO_EXAMS[0].date;
/* rough grade estimate from accuracy: not an official YO grade */
OP.yoGrade = acc => acc >= 90 ? 'L' : acc >= 80 ? 'E' : acc >= 68 ? 'M' : acc >= 55 ? 'C' : acc >= 40 ? 'B' : acc >= 25 ? 'A' : 'I';

/* ---------- question of the day ---------- */
/* The pick depends on each question's own text, not on its place in the list (2026-12-12): every question gets
   hash(day + text) and the lowest wins, so adding or removing other questions in a publish no longer changes the
   day's question mid-day or between old and new builds. It changes only if that very question is edited or removed.
   2026-12-12 itself keeps the old index-based pick, so answers already given today still match their question. */
/* The split bank (tools/bank.mjs) does not have the texts at start, so the build works out the same winners for the coming
   days (OP.BANK.qotd). q is null until that subject's questions are loaded (OP.loadQuestions). */
let ALLQ = null, QOTD = null;
OP.qotd = () => {
  ALLQ = ALLQ || OP.subjects.flatMap(s => s.courses.flatMap(c => c.chapters.flatMap(ch => ch.questions.filter(OP.isMC).map(q => ({ q, ch, s })))));
  const day = OP.today(), seed = OP.hash('qotd-' + day);
  if (!QOTD || QOTD.day !== day) {
    let pick = ALLQ[seed % ALLQ.length];
    const planned = OP.BANK && OP.BANK.qotd[day];
    if (planned) pick = ALLQ.find(x => x.q.id === planned) || pick;
    else if (!OP.BANK && day > '2026-12-12') {
      let best = Infinity;
      for (const x of ALLQ) { const h = OP.hash('qotd-' + day + '|' + x.q.q); if (h < best) { best = h; pick = x; } }
    }
    QOTD = { day, pick };
  }
  const pick = QOTD.pick, q = pick.q;
  if (!OP.questionsReady(pick.s.id)) return { s: pick.s, ch: pick.ch, q: null };
  /* answer order shuffled the same way for everyone on the same day */
  const r = OP.rng(seed), order = q.a.map((_, i) => i).sort(() => r() - 0.5);
  return { s: pick.s, ch: pick.ch, q: Object.assign({}, q, { answers: order.map(i => q.a[i]), correct: order.indexOf(q.c) }) };
};
})();
