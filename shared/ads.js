/* Ad layer for the ad-first monetisation plan.
   Rules: contextual only (creative chosen by subject, never by user profile, because most users are minors),
   never during an active quiz or flashcard round, interstitials only between quizzes with frequency caps,
   rewarded ads always opt-in. Premium removes display and interstitial ads; rewarded stays available.
   All creatives are fictional examples. */
(function () {
const OP = window.OP;
OP.AD_POLICY = { interstitialEvery: 2, interstitialMaxPerDay: 6, interstitialSkipAfter: 5, rewardedPerDay: 5 };
/* assumed prices for the demo revenue estimate (EUR per 1000 impressions); not market data */
OP.AD_ECPM = { display: 1, interstitial: 4, rewarded: 8 };
const CAT_OF = { maa: 'lu', mab: 'lu', fy: 'lu', ke: 'lu', bi: 'lu', ge: 'lu', ai: 'ki', en: 'ki', enb: 'ki', sv: 'ki', hi: 're', yh: 're', ps: 're', fi: 're', ue: 're', te: 're' };
OP.AD_CREATIVES = [
  { id: 'laskin', cat: 'lu', brand: 'Laskin+', line: 'Graafinen laskin ja CAS-ohjelma opiskelijahintaan.', cta: 'Katso tarjous', art: ['#0b3d91', '#2f6fd6', '#9ad1ff'] },
  { id: 'labra', cat: 'lu', brand: 'Labrakesä', line: 'Luonnontieteiden kesäleiri lukiolaisille yliopiston laboratoriossa.', cta: 'Lue lisää', art: ['#0d5c4b', '#1f9e7a', '#c8f2d8'] },
  { id: 'lingo', cat: 'ki', brand: 'Lingo-kahvila', line: 'Keskustele englantia ja ruotsia natiivien kanssa verkossa.', cta: 'Kokeile ilmaiseksi', art: ['#7a1f4b', '#c2255c', '#ffd1e1'] },
  { id: 'kirjakivi', cat: 'ki', brand: 'Kustantamo Kirjakivi', line: 'Lukion kurssikirjat myös digiversioina.', cta: 'Selaa kirjoja', art: ['#5a2a0c', '#d9480f', '#ffe1c7'] },
  { id: 'lukulamppu', cat: 're', brand: 'Lukulamppu', line: 'Kirjaston e-kirjat ja äänikirjat lukiolaisille.', cta: 'Lainaa nyt', art: ['#10304a', '#1d5b6e', '#e9b45c'] },
  { id: 'kertaamo', cat: 'any', brand: 'Kertaamo', line: 'YO-kokeiden kertauskurssit verkossa ja lähiopetuksena.', cta: 'Katso kurssit', art: ['#2b2463', '#6457f0', '#ffd8cb'] },
  { id: 'opiskelijakortti', cat: 'any', brand: 'Opiskelijakortti', line: 'Alennukset junista, kahviloista ja kirjakaupoista.', cta: 'Tilaa kortti', art: ['#1d2433', '#3b5bfd', '#ffcd1f'] }];
/* sponsorship of course material by a (fictional) publisher, shown on subject pages */
OP.AD_SPONSORS = { lu: 'Kustantamo Kirjakivi', ki: 'Lingo-kahvila', re: 'Lukulamppu' };
OP.adCat = sid => CAT_OF[sid] || 'any';
/* ---- targeting: only for users who said they are 18+ AND accepted targeted ads (DSA art. 28, GDPR consent) ---- */
/* assumed price multipliers for a targeted impression vs a contextual one; not market data */
OP.AD_TARGET_UPLIFT = { display: 2, interstitial: 1.75, rewarded: 1.15 };
/* fictional interest-based creatives, only ever shown to consenting adults */
OP.AD_ADULT_CREATIVES = [
  { id: 'ajopolku', brand: 'Autokoulu Ajopolku', line: 'B-kortti opiskelijahintaan, teoria verkossa omaan tahtiin.', cta: 'Varaa ajotunti', art: ['#3a0ca3', '#7209b7', '#f72585'], personalized: true },
  { id: 'kamppa', brand: 'Kämppähaku', line: 'Opiskelija-asunnot yliopistokaupungeista yhdestä hausta.', cta: 'Etsi asunto', art: ['#023047', '#219ebc', '#ffb703'], personalized: true },
  { id: 'kesaduuni', brand: 'Kesäduuni', line: 'Kesätyöpaikat 18 vuotta täyttäneille, haku auki nyt.', cta: 'Katso paikat', art: ['#264653', '#2a9d8f', '#e9c46a'], personalized: true }];
OP.adTargeting = store => {
  const e = store ? store.s.ext : {};
  if (e.age !== 'adult') return { personalized: false, reason: e.age === 'minor' ? 'Alle 18-vuotiaille ei näytetä kohdennettuja mainoksia (DSA 28 art.).' : e.age === 'unknown' ? 'Ikää ei kerrottu, joten kohdentamista ei käytetä.' : 'Ikää ei ole kysytty.' };
  if (e.adConsent !== 'all') return { personalized: false, reason: 'Et ole hyväksynyt kohdennettuja mainoksia.' };
  return { personalized: true, reason: 'Olet 18+ ja hyväksyit kohdennetut mainokset.' };
};
OP.adFor = (subjectId, salt = '', store) => {
  const h = OP.hash(String(subjectId) + salt + OP.today());
  if (store && OP.adTargeting(store).personalized && h % 2 === 0) return OP.AD_ADULT_CREATIVES[(h >>> 3) % OP.AD_ADULT_CREATIVES.length];
  const cat = OP.adCat(subjectId);
  const pool = OP.AD_CREATIVES.filter(c => c.cat === cat || c.cat === 'any');
  return pool[h % pool.length];
};
OP.adWhy = c => c && c.personalized ? 'Kohdennettu mainos: olet 18+ ja hyväksyit kohdennuksen. Voit perua sen profiilin mainosasetuksista.' : 'Mainos valittiin aineen perusteella, ei sinusta kerättyjen tietojen.';
OP.adArt = c => `background:linear-gradient(135deg, ${c.art[0]}, ${c.art[1]} 55%, ${c.art[2]})`;

/* bookkeeping lives in store.s.ext.ads so every prototype can opt in */
const book = store => {
  const e = store.s.ext; const t = OP.today();
  const zero = () => ({ display: 0, interstitial: 0, rewarded: 0 });
  if (!e.ads || e.ads.date !== t) e.ads = { date: t, quizzes: 0, since: 0, inter: 0, imp: zero(), pimp: zero(), total: (e.ads && e.ads.total) || zero(), ptotal: (e.ads && e.ads.ptotal) || zero() };
  e.ads.pimp = e.ads.pimp || zero(); e.ads.ptotal = e.ads.ptotal || zero();
  return e.ads;
};
/* signed-in account: Pro comes only from the server (profiles.pro_until, set by an admin); the demo toggle is local */
OP.isPremium = store => (store.account ? !!(OP.ACCOUNT && OP.ACCOUNT.pro) : !!store.s.ext.premium);
/* personalized impressions are counted separately so the report can price them higher */
OP.logImpression = (store, type, n = 1) => {
  if (!n) return; const b = book(store); b.imp[type] += n; b.total[type] += n;
  if (OP.adTargeting(store).personalized) { b.pimp[type] += n; b.ptotal[type] += n; }
  store.save();
};
OP.noteQuizDone = store => { const b = book(store); b.quizzes++; b.since++; store.save(); };
OP.shouldInterstitial = store => {
  if (OP.isPremium(store)) return false;
  const b = book(store), P = OP.AD_POLICY;
  return b.quizzes >= 1 && b.since >= P.interstitialEvery && b.inter < P.interstitialMaxPerDay;
};
OP.adReport = store => {
  const b = book(store), E = OP.AD_ECPM;
  const U = OP.AD_TARGET_UPLIFT;
  const eur = (imp, p) => Object.keys(E).reduce((a, k) => a + (imp[k] * E[k] + p[k] * E[k] * (U[k] - 1)), 0) / 1000;
  const extra = p => Object.keys(E).reduce((a, k) => a + p[k] * E[k] * (U[k] - 1), 0) / 1000;
  return { today: b.imp, total: b.total, ptoday: b.pimp, ptotal: b.ptotal, eurToday: eur(b.imp, b.pimp), eurTotal: eur(b.total, b.ptotal),
    targetingToday: extra(b.pimp), targetingTotal: extra(b.ptotal), quizzes: b.quizzes, since: b.since, targeting: OP.adTargeting(store) };
};

/* full-screen interstitial shown between quizzes; can be skipped after a few seconds */
OP.interstitial = (store, { subjectId, onDone } = {}) => {
  /* published site: a real Google ad between quizzes (shared/ui.js OP.h5Break), same frequency rules as the demo */
  if (OP.h5 && OP.h5()) { const b = book(store); b.inter++; b.since = 0; store.save(); return OP.h5Break('ennen-visaa', onDone); }
  const c = OP.adFor(subjectId, 'inter', store), secs = OP.AD_POLICY.interstitialSkipAfter;
  const b = book(store); b.inter++; b.since = 0; store.save(); OP.logImpression(store, 'interstitial');
  const wrap = document.createElement('div');
  wrap.className = 'op-ad op-inter'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-label', 'Mainos');
  wrap.innerHTML = `<div class="op-ad-box op-inter-box">
    <div class="op-ad-top"><span class="op-ad-tag">${c.personalized ? 'Kohdennettu mainos' : 'Mainos'} · ennen seuraavaa visaa</span><span class="op-ad-count" aria-live="polite">${secs}</span></div>
    <div class="op-inter-creative" style="${OP.adArt(c)}"><span class="op-inter-brand">${OP.esc(c.brand)}</span><p>${OP.esc(c.line)}</p><span class="op-inter-cta">${OP.esc(c.cta)}</span><small>Kuvitteellinen esimerkkimainos</small></div>
    <div class="op-ad-bar"><i></i></div>
    <div class="op-ad-actions"><span class="op-inter-why">${OP.esc(OP.adWhy(c))}</span><button class="op-ad-claim" type="button" disabled>Ohita</button></div></div>`;
  document.body.appendChild(wrap);
  const skip = wrap.querySelector('.op-ad-claim'), count = wrap.querySelector('.op-ad-count'), bar = wrap.querySelector('.op-ad-bar i');
  const t0 = performance.now(); let raf;
  const loop = () => { const k = Math.min(1, (performance.now() - t0) / (secs * 1000)); bar.style.width = k * 100 + '%'; count.textContent = Math.ceil(secs * (1 - k));
    if (k >= 1) { skip.disabled = false; skip.textContent = 'Jatka visaan'; count.textContent = ''; skip.focus(); return; } raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  skip.onclick = () => { cancelAnimationFrame(raf); wrap.classList.add('out'); setTimeout(() => wrap.remove(), 250); onDone && onDone(); };
};

/* age question + consent. Only the age bracket is stored, never a birth date.
   Under 18 or "rather not say" => contextual ads only, no consent asked.
   18+ => consent dialog with equal-weight choices; can be changed any time in settings. */
OP.setAge = (store, v) => { store.s.ext.age = v; if (v !== 'adult') store.s.ext.adConsent = null; store.save(); };
OP.setConsent = (store, v) => { store.s.ext.adConsent = v; store.s.ext.consentAt = Date.now(); store.save(); };
OP.ageGate = (store, { onDone, force } = {}) => {
  if (OP.embedded || (!force && store.s.ext.age)) return;
  const wrap = document.createElement('div');
  wrap.className = 'op-ad op-gate'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-labelledby', 'gate-t');
  const close = () => { wrap.classList.add('out'); setTimeout(() => wrap.remove(), 250); onDone && onDone(); };
  const step = name => {
    if (name === 'age') wrap.innerHTML = `<div class="op-ad-box op-gate-box"><h2 id="gate-t">Ennen kuin aloitat</h2>
      <p>Palvelu on ilmainen mainosten ansiosta. Mainokset riippuvat iästäsi, joten kysymme sen kerran. Tallennamme vain vastauksesi, emme syntymäaikaa.</p>
      <div class="op-gate-q">Oletko täyttänyt 18 vuotta?</div>
      <div class="op-gate-opts"><button type="button" data-v="minor">Olen alle 18</button><button type="button" data-v="adult">Olen 18 tai yli</button></div>
      <button type="button" class="op-gate-link" data-v="unknown">En halua kertoa</button></div>`;
    if (name === 'consent') wrap.innerHTML = `<div class="op-ad-box op-gate-box"><h2 id="gate-t">Millaisia mainoksia näytetään?</h2>
      <p>Voit valita, saammeko näyttää sinulle <b>kohdennettuja mainoksia</b>. Silloin mainoskumppani voi käyttää tietoja kiinnostuksen kohteistasi ja toiminnastasi mainosten valintaan.</p>
      <details><summary>Mitä eroa vaihtoehdoilla on?</summary><p><b>Kohdennetut:</b> mainokset voivat liittyä esimerkiksi ajokorttiin, asumiseen tai kesätöihin. Mainoskumppanit voivat käyttää evästeitä. Kohdennettu mainos tuottaa palvelulle enemmän, mikä pitää sen ilmaisena.</p><p><b>Vain yleiset:</b> mainokset valitaan opiskeltavan aineen perusteella, eikä sinusta kerätä mainostietoja. Palvelu toimii täsmälleen samoin.</p></details>
      <div class="op-gate-opts"><button type="button" data-c="essential">Vain yleiset mainokset</button><button type="button" data-c="all">Hyväksy kohdennetut mainokset</button></div>
      <p class="op-gate-small">Voit muuttaa valintaa milloin tahansa profiilin mainosasetuksista.</p></div>`;
    if (name === 'minor') wrap.innerHTML = `<div class="op-ad-box op-gate-box"><h2 id="gate-t">Mainokset ilman seurantaa</h2>
      <p>Näytämme sinulle vain mainoksia, jotka valitaan opiskeltavan aineen perusteella. Sinusta ei kerätä mainosprofiilia, eikä mainoksia kohdenneta.</p>
      <div class="op-gate-opts one"><button type="button" data-ok="1">Selvä</button></div></div>`;
    wrap.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { OP.setAge(store, b.dataset.v); step(b.dataset.v === 'adult' ? 'consent' : 'minor'); });
    wrap.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { OP.setConsent(store, b.dataset.c); close(); });
    wrap.querySelectorAll('[data-ok]').forEach(b => b.onclick = close);
    const first = wrap.querySelector('button'); first && first.focus();
  };
  document.body.appendChild(wrap); step(force === 'consent' ? 'consent' : 'age');
};

/* privacy notice: contextual ads need no profiling, so only essential storage is used */
OP.privacyNotice = (store, opts = {}) => {
  if (store.s.ext.notice || OP.embedded) return;
  const el = document.createElement('div'); el.className = 'op-notice'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Tietosuoja');
  el.innerHTML = `<p><b>Mainokset ilman seurantaa.</b> Palvelu on ilmainen mainosten ansiosta. Mainokset valitaan opiskeltavan aineen perusteella, eikä sinusta kerätä mainosprofiilia. Käytämme vain välttämätöntä tallennusta.</p><button type="button">Selvä</button>`;
  document.body.appendChild(el);
  el.querySelector('button').onclick = () => { store.s.ext.notice = Date.now(); store.save(); el.remove(); if (opts.onDone) opts.onDone(); };
};
})();
