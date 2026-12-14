/* Opintie cosmetics: everything students buy with earned coins or win.
   Slots: banner, title, effect (name style), color (avatar), frame (avatar ring). Plus earned titles:
   streak titles that level up with the daily streak, and weekly-challenge titles. All prices in coins. */
(function () {
const OP = window.OP;
const R = { c: 'Tavallinen', r: 'Harvinainen', e: 'Eeppinen', l: 'Legendaarinen' };

/* ---------- catalog ---------- */
const T = (id, name, price, rar) => ({ id: 'title-' + id, type: 'title', name, price, rarity: R[rar], rar, desc: 'Titteli näkyy nimesi alla profiilissa, tulostaululla ja kaksintaisteluissa.' });
const titles = [
  T('ahkera', 'Ahkera opiskelija', 230, 'c'), T('kahvi', 'Kahvinjuoja', 230, 'c'), T('muistiinpano', 'Muistiinpanotaituri', 270, 'c'),
  T('yovuoro', 'Yövuoro', 270, 'c'), T('aamu', 'Aamuvirkku', 270, 'c'), T('kirjasto', 'Kirjastorotta', 300, 'c'),
  T('pika', 'Pikalukija', 300, 'c'), T('panikki', 'Tenttipaniikki', 330, 'c'), T('visailija', 'Visailija', 330, 'c'), T('kertaaja', 'Kertaaja', 380, 'c'),
  T('derivaatta', 'Derivaattaninja', 700, 'r'), T('sanaseppa', 'Sanaseppä', 700, 'r'), T('havina', 'Historian havinaa', 760, 'r'),
  T('fysiikka', 'Fysiikan filosofi', 760, 'r'), T('kielikone', 'Kielikone', 800, 'r'), T('logiikka', 'Logiikan lordi', 840, 'r'),
  T('solu', 'Solujen sankari', 840, 'r'), T('kartta', 'Kartanlukija', 900, 'r'), T('ajattelija', 'Ajattelija', 960, 'r'),
  T('laudatur', 'L-metsästäjä', 1800, 'e'), T('kaava', 'Kaavakone', 1900, 'e'), T('tietosanakirja', 'Tietosanakirja', 2150, 'e'),
  T('abi', 'Abi', 2500, 'e'), T('professori', 'Professori', 2700, 'e'),
  T('kaikkitietava', 'Kaikkitietävä', 7200, 'l'), T('valtias', 'Valtias', 9000, 'l'), T('vartija', 'L:n vartija', 10800, 'l')];
/* renamed 2026-12-12 (user): Laudatur is written as a bare L, inflected with a colon (L:n, L:ään); no "legenda" or "Eduvian"; IDs unchanged so owned titles keep working */
/* banners with artwork (a/banner-art.js) show the picture over their old gradient and don't use the gradient animation */
const ART = OP.BANNER_ART || {};
/* banners without artwork are shown at the artwork's typical aspect ratio, so every banner is the same size */
OP.BANNER_RATIO = 5.05;
const B = (id, name, price, rar, bg, anim) => ({ id: 'banner-' + id, type: 'banner', name, price, rarity: R[rar], rar,
  bg: ART[id] ? `url(${ART[id].src}) center/cover no-repeat, ${bg}` : bg, anim: ART[id] ? false : anim, ratio: ART[id] ? ART[id].ratio : OP.BANNER_RATIO, desc: 'Profiilisi taustakuva.' });
const banners = [
  B('vihko', 'Ruutuvihko', 300, 'c', 'linear-gradient(#ffffff, #f3f6ff), repeating-linear-gradient(0deg, transparent 0 21px, rgba(54,83,230,.18) 21px 22px), repeating-linear-gradient(90deg, transparent 0 21px, rgba(54,83,230,.18) 21px 22px)'),
  B('jarvi', 'Järvimaisema', 450, 'c', 'linear-gradient(180deg, #9fd3ff 0%, #d7efff 45%, #2f6f9f 46%, #1d4f7a 100%)'),
  B('kuusikko', 'Kuusikko', 480, 'c', 'linear-gradient(180deg, #c9e4d2, #8fbfa1 55%, #2b5d43 56%, #173d2b)'),
  B('kaavat', 'Kaavataulu', 540, 'c', 'radial-gradient(circle at 20% 30%, rgba(255,255,255,.08) 0 2px, transparent 3px) 0 0/40px 40px, linear-gradient(135deg, #1f3d2f, #0f2a1f)'),
  B('auringonlasku', 'Auringonlasku', 900, 'r', 'linear-gradient(120deg, #ff7e5f, #feb47b 45%, #7b4397)'),
  B('kirjasto', 'Kirjasto', 920, 'r', 'linear-gradient(180deg, #3b2f6b, #5b3f8c 55%, #b86a3c 56%, #6b3a2a)'),
  B('saaristo', 'Saaristo', 950, 'r', 'linear-gradient(180deg, #9b5fc0, #ff7e8a 50%, #f6a85c 56%, #6a4c9c)'),
  B('kaupunkiyo', 'Kaupunkiyö', 1000, 'r', 'linear-gradient(180deg, #0b1026 0%, #1b2353 60%, #f0b400 61%, #1b2353 63%)'),
  B('tahdet', 'Tähtitaivas', 1600, 'e', 'radial-gradient(circle, #fff 0 1px, transparent 2px) 0 0/34px 34px, radial-gradient(circle, rgba(255,255,255,.6) 0 1px, transparent 2px) 17px 11px/46px 46px, linear-gradient(160deg, #0b1026, #2a1b4d 60%, #4b2a6b)'),
  B('lumimetsa', 'Lumimetsä', 1700, 'e', 'linear-gradient(180deg, #8fa8f0, #f3c6c8 45%, #c9d4f5 60%, #7f95d8)'),
  B('tunturi', 'Tunturi', 1900, 'e', 'linear-gradient(180deg, #a89be8, #f2a7c9 50%, #d9dcf7 62%, #8c8fd6)'),
  B('revontulet', 'Revontulet', 2500, 'e', 'linear-gradient(120deg, #052e2b, #0d9488, #22d3ee, #7c3aed, #052e2b)', true),
  B('kulta', 'Kultainen sali', 6600, 'l', 'linear-gradient(120deg, #3b2a05, #c8961e, #fff0b3, #c8961e, #3b2a05)', true)];
const E = (id, name, price, rar) => ({ id: 'fx-' + id, type: 'effect', name, price, rarity: R[rar], rar, desc: 'Nimesi tehoste profiilissa, tulostaululla ja kaksintaisteluissa.' });
const effects = [E('varjo', 'Varjo', 300, 'c'), E('hehku', 'Hehku', 700, 'r'), E('liukuvari', 'Liukuväri', 1000, 'r'),
  E('kimallus', 'Kimallus', 1800, 'e'), E('liekki', 'Liekki', 2250, 'e'), E('sateenkaari', 'Sateenkaari', 5400, 'l'),
  /* matching sets for the colours and frames of the same name (2026-12-12) */
  E('pakkanen', 'Pakkanen', 380, 'c'), E('laventeli', 'Laventeli', 450, 'c'), E('meri', 'Meri', 900, 'r'),
  E('laava', 'Laava', 2050, 'e'), E('smaragdi', 'Smaragdi', 2150, 'e'), E('myrsky', 'Myrsky', 2950, 'e'), E('ametisti', 'Ametisti', 3150, 'e'),
  E('kultahippu', 'Kultahippu', 4500, 'l'), E('galaksi', 'Galaksi', 6600, 'l'), E('kosmos', 'Kosmos', 7200, 'l'), E('feeniks', 'Feeniks', 8400, 'l')];
/* Galaksi (2026-12-12, the user's reference picture): night sky from navy to magenta, two glowing arcs, a four-point star and small stars.
   Drawn as SVG so it stays sharp from 22 to 96 px. base64 because the colour goes inside a style="" attribute */
const GALAXY = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs>
<linearGradient id='a' x1='0' y1='1' x2='1' y2='0'><stop offset='0' stop-color='#b46cff' stop-opacity='0'/><stop offset='.45' stop-color='#d9a8ff'/><stop offset='1' stop-color='#8b5cf6' stop-opacity='0'/></linearGradient>
<linearGradient id='b' x1='0' y1='1' x2='1' y2='0'><stop offset='0' stop-color='#e879f9' stop-opacity='0'/><stop offset='.6' stop-color='#f5c2ff'/><stop offset='1' stop-color='#c026d3' stop-opacity='.4'/></linearGradient></defs>
<g><path d='M-2 63C24 41 52 23 82 15' fill='none' stroke='#a855f7' stroke-opacity='.35' stroke-width='3'/><path d='M-2 63C24 41 52 23 82 15' fill='none' stroke='url(#a)' stroke-width='.9'/>
<path d='M16 97C46 92 72 78 102 56' fill='none' stroke='#e879f9' stroke-opacity='.3' stroke-width='3.4'/><path d='M16 97C46 92 72 78 102 56' fill='none' stroke='url(#b)' stroke-width='1'/></g>
<path d='M80 22.5Q80.7 27.3 85.5 28Q80.7 28.7 80 33.5Q79.3 28.7 74.5 28Q79.3 27.3 80 22.5Z' fill='#fff'/>
<g fill='#fff'><circle cx='15.5' cy='23' r='.9'/><circle cx='63' cy='11' r='.8'/><circle cx='67' cy='40' r='.9'/><circle cx='84.5' cy='50' r='.8'/><circle cx='22' cy='55.5' r='.9'/></g></svg>`;
const C = (id, name, price, rar, color) => ({ id: 'color-' + id, type: 'color', name, price, rarity: R[rar], rar, color, desc: 'Profiilikuvasi väri.' });
/* every colour is a gradient (2026-12-12): the plain ones are a lighter-to-darker shade of their old hue, so they look the same, only deeper;
   .av-c adds a highlight, an inner shadow and a text shadow so the white initials stay readable */
const colors = [C('kirsikka', 'Kirsikka', 230, 'c', 'linear-gradient(135deg, #f06595, #a61e4d)'), C('minttu', 'Minttu', 230, 'c', 'linear-gradient(135deg, #38d9a9, #087f5b)'),
  C('yo', 'Yö', 300, 'c', 'linear-gradient(135deg, #5c6399, #1e2140)'), C('laventeli', 'Laventeli', 450, 'c', 'linear-gradient(135deg, #b197fc, #5f3dc4)'),
  C('auringonlasku', 'Auringonlasku', 800, 'r', 'linear-gradient(135deg, #ff7e5f, #7b4397)'), C('meri', 'Meri', 900, 'r', 'linear-gradient(135deg, #3bc9db, #1c7ed6 55%, #1e3a8a)'),
  /* no conic gradients for colours: they meet in a visible point in the middle; and colours don't move (user, 2026-12-12) */
  C('revontuli', 'Revontuli', 1600, 'e', 'linear-gradient(135deg, #22d3ee, #7c3aed)'),
  C('grafiitti', 'Grafiitti', 1800, 'e', 'linear-gradient(135deg, #0f172a, #475569 30%, #cbd5e1 50%, #475569 70%, #0f172a)'),
  C('laava', 'Laava', 2050, 'e', 'linear-gradient(135deg, #fde047, #f97316 35%, #b91c1c 70%, #450a0a)'),
  C('smaragdi', 'Smaragdi', 2150, 'e', 'linear-gradient(135deg, #a7f3d0, #10b981 40%, #065f46 75%, #022c22)'),
  C('galaksi', 'Galaksi', 6600, 'l', `url(data:image/svg+xml;base64,${btoa(GALAXY)}) center/cover no-repeat, linear-gradient(180deg, #05053a, #14066b 38%, #3a00b0 62%, #7a00d6 82%, #d10cf0)`),
  C('kultahippu', 'Kultahippu', 4500, 'l', 'linear-gradient(135deg, #7a5a12, #f2b705 30%, #fff3b0 50%, #f2b705 70%, #7a5a12)'),
  C('prisma', 'Prisma', 5400, 'l', 'linear-gradient(135deg, #ef4444, #f59e0b 20%, #22c55e 40%, #06b6d4 60%, #6366f1 80%, #d946ef)')];
/* glow: epic and legendary frames shine in their own colour around the ring (.avf.glow) */
const F = (id, name, price, rar, ring, anim, glow) => ({ id: 'frame-' + id, type: 'frame', name, price, rarity: R[rar], rar, color: ring, ring, anim, glow, desc: 'Kehys profiilikuvasi ympärillä.' });
const frames = [F('jaa', 'Jäätikkö', 380, 'c', 'linear-gradient(135deg, #e0f2fe, #7dd3fc 45%, #0284c7)'), F('hiillos', 'Hiillos', 450, 'c', 'linear-gradient(135deg, #fdba74, #f97316 45%, #9a3412)'),
  F('neon', 'Neon', 1000, 'r', 'linear-gradient(135deg, #22d3ee, #a855f7)'), F('timantti', 'Timantti', 2700, 'e', 'conic-gradient(#e0f2fe, #93c5fd, #e0f2fe, #c4b5fd, #e0f2fe)', true, 'rgba(147,197,253,.75)'),
  F('myrsky', 'Myrsky', 2950, 'e', 'conic-gradient(#1e3a8a, #60a5fa, #e0f2fe, #60a5fa, #1e3a8a)', true, 'rgba(96,165,250,.65)'),
  F('ametisti', 'Ametisti', 3150, 'e', 'conic-gradient(#581c87, #c084fc, #f5d0fe, #c084fc, #581c87)', true, 'rgba(192,132,252,.65)'),
  F('sateenkaari', 'Sateenkaari', 6000, 'l', 'conic-gradient(#ef4444, #f59e0b, #22c55e, #3b82f6, #a855f7, #ef4444)', true, 'rgba(168,85,247,.6)'),
  F('feeniks', 'Feeniks', 7200, 'l', 'conic-gradient(#7f1d1d, #f97316, #fde047, #fff7ed, #fde047, #f97316, #7f1d1d)', true, 'rgba(249,115,22,.7)'),
  F('kosmos', 'Kosmos', 8400, 'l', 'conic-gradient(#0f172a, #7c3aed, #f472b6, #22d3ee, #0f172a)', true, 'rgba(244,114,182,.6)')];
/* upgrade the three original frames/titles with rarity keys so they sort with the rest */
const fix = { 'frame-copper': 'c', 'frame-aurora': 'r', 'frame-gold': 'e', 'title-pi': 'r', 'title-chem': 'r', 'title-yo': 'e', 'color-blueberry': 'c', 'color-cloudberry': 'c', 'color-spruce': 'r', 'color-lake': 'r' };
/* the original items get the same treatment: gradient rings and colours, and the gold frame turns and glows */
const upgrade = { 'frame-copper': { ring: 'linear-gradient(135deg, #f0b48a, #c4703c 45%, #7a3815)' }, 'frame-aurora': { ring: 'linear-gradient(135deg, #2fe3b5, #7c3aed)' },
  'frame-gold': { ring: 'conic-gradient(#b7791f, #f2b705, #fff3b0, #f2b705, #b7791f)', anim: true, glow: 'rgba(242,183,5,.6)' },
  'color-blueberry': { color: 'linear-gradient(135deg, #7477f0, #3730a3)' }, 'color-cloudberry': { color: 'linear-gradient(135deg, #fcc419, #e8590c)' },
  'color-spruce': { color: 'linear-gradient(135deg, #51cf66, #1b5e20)' }, 'color-lake': { color: 'linear-gradient(135deg, #4dabf7, #1864ab)' } };
/* prices (2026-12-12, user): the whole shop takes about 100 h of quizzes, so rarer items cost relatively more:
   common ×1.5, rare ×2, epic ×2.25, legendary ×3 against the old prices (the catalog above already has the new ones).
   The original items come from shared/data.js, which the archived versions also read, so their new prices are set here. */
const price = { 'frame-copper': 230, 'frame-aurora': 900, 'frame-gold': 2050, 'title-pi': 400, 'title-chem': 700, 'title-yo': 1350,
  'color-blueberry': 180, 'color-cloudberry': 180, 'color-spruce': 360, 'color-lake': 360 };
OP.SHOP.forEach(it => { if (fix[it.id]) it.rar = fix[it.id]; if (upgrade[it.id]) Object.assign(it, upgrade[it.id]); if (price[it.id]) it.price = price[it.id]; });
[...titles, ...banners, ...effects, ...colors, ...frames].forEach(it => { if (!OP.SHOP.some(x => x.id === it.id)) OP.SHOP.push(it); });
OP.SHOP.filter(it => it.type === 'hint' || it.type === 'boost').forEach(it => { it.rar = 'b'; });

/* ---------- streak titles: grow and change colour with the daily streak ---------- */
/* animated tiers slide their gradient sideways (.tchip.anim): it must start and end with the same colour or the loop shows a hard seam,
   and the stops stay dark enough for white text */
OP.STREAK_TIERS = [
  { min: 1, name: 'Alku', color: '#94a3b8' }, { min: 3, name: 'Kipinä', color: '#d97706' }, { min: 7, name: 'Liekki', color: '#ea580c' },
  { min: 14, name: 'Roihu', color: '#dc2626' }, { min: 30, name: 'Hehku', color: '#db2777' }, { min: 60, name: 'Leimu', color: '#9333ea' },
  { min: 100, name: 'Inferno', color: '#2563eb' }, { min: 200, name: 'Tähtituli', color: 'linear-gradient(90deg, #d97706, #dc2626, #9333ea, #dc2626, #d97706)', anim: true },
  { min: 365, name: 'Ikuinen liekki', color: 'linear-gradient(90deg, #0e7490, #7c3aed, #e11d48, #c2410c, #0e7490)', anim: true }];
OP.streakTier = n => { let t = OP.STREAK_TIERS[0]; OP.STREAK_TIERS.forEach(x => { if (n >= x.min) t = x; }); const i = OP.STREAK_TIERS.indexOf(t); return Object.assign({ next: OP.STREAK_TIERS[i + 1] || null, index: i }, t); };

/* ---------- weekly challenges ---------- */
/* The current one is live; "upcoming" are placeholders for challenges the team publishes later. */
OP.WEEKLY = {
  current: { id: 'w-matikka', name: 'Matematiikan viikko', emoji: '📐', subjects: ['maa', 'mab'], metric: 'oikeaa vastausta matematiikassa',
    desc: 'Kuka harjoittelee eniten matematiikkaa tällä viikolla? Jokainen oikea vastaus pitkässä tai lyhyessä matematiikassa kasvattaa tulostasi.',
    rewards: [{ rank: 1, label: '#1', title: 'Viikon matikkamestari', tier: 'gold' }, { rank: 3, label: 'Top 3', title: 'Matikkamitalisti', tier: 'silver' },
      { rank: 10, label: 'Top 10', title: 'Matikan kärkikymppi', tier: 'bronze' }, { min: 10, label: 'Vähintään 10 oikein', title: 'Matikkaviikon osallistuja', tier: 'basic' }] },
  past: [
    { id: 'w-historia', name: 'Historian viikko', emoji: '🏛️', result: 'Sija 7 / 412', title: 'Historian kärkikymppi', tier: 'bronze' },
    { id: 'w-kielet', name: 'Kielten viikko', emoji: '🗣️', result: 'Sija 41 / 388', title: 'Kieliviikon osallistuja', tier: 'basic' }],
  upcoming: [
    { name: 'Kemian viikko', emoji: '⚗️', when: 'Alkaa ensi maanantaina', desc: 'Eniten oikeita vastauksia kemiassa.', titles: ['Viikon kemisti', 'Kemian mitalisti', 'Kemian kärkikymppi'] },
    { name: 'YO-kertausviikko', emoji: '🎓', when: 'Ennen kevään YO-kokeita', desc: 'Eniten tehtyjä kurssivisoja kaikista aineista.', titles: ['Titteli julkistetaan', 'Titteli julkistetaan', 'Titteli julkistetaan'] },
    { name: 'Kaksintaisteluviikko', emoji: '⚔️', when: 'Tulossa', desc: 'Eniten voitettuja kaksintaisteluja.', titles: ['Titteli julkistetaan', 'Titteli julkistetaan', 'Titteli julkistetaan'] }]
};
OP.WEEKLY_TIER = { gold: 'linear-gradient(90deg, #b7791f, #f2b705, #b7791f)', silver: 'linear-gradient(90deg, #64748b, #cbd5e1, #64748b)', bronze: 'linear-gradient(90deg, #9a3412, #f59e0b, #9a3412)', basic: '#475569' };
OP.weeklyBoard = (store) => {
  const W = OP.WEEKLY.current, me = (store.s.ext.weekly || {})[W.id] || 0;
  /* signed in: real students' count for this challenge this week (a/schools.js, OP.REAL_POP) */
  const rows = OP.REAL_POP ? OP.REAL_POP.map(p => ({ name: p.name, city: p.city, value: p.challenge || 0, cos: p.cos, level: p.level }))
    : OP.players.map(p => ({ name: p.name, city: p.city, value: Math.round((p.subj.maa + p.subj.mab) / 180 + (OP.hash(p.name + W.id) % 25)) }));
  rows.push({ name: store.s.name, city: store.s.city, value: me, me: true });
  return rows.sort((a, b) => b.value - a.value).map((r, i) => Object.assign(r, { rank: i + 1 }));
};
OP.weeklyReward = (rank, value) => !(value > 0) || OP.WEEKLY.excluded || OP.WEEKLY.current.cancelled ? null : OP.WEEKLY.current.rewards.find(r => (r.rank && rank <= r.rank) || (r.min && value >= r.min)) || null;
})();
