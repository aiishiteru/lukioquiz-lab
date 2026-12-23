/* Eduvia accounts: Supabase Auth over plain fetch, shared by the app (a3/) and the admin page (admin/).
   One session per browser (localStorage 'eduvia.session.v1'), so signing in on either page signs in on both.
   What a user may do is enforced by the database (supabase/migrations/*_accounts.sql, *_admins.sql):
   this file only talks to it. Never put a secret key here; OP.SUPABASE.key is the public (publishable) key.

   OP.ACCOUNT = { id, email, name, admin, pro, proUntil } when signed in (name/admin/pro from the last
   profile fetch, cached per user so the first paint is right), otherwise null.
   In a3/: OP.auth.gate() shows the sign-in screen when nobody is signed in (app.js then stops), and
   OP.auth.sync(store, refresh) keeps progress in public.profiles.state and applies admin grants. */
(() => {
'use strict';
const OP = window.OP = window.OP || {};
const SB = OP.SUPABASE;
const KEY = 'eduvia.session.v1', OLD_KEY = 'eduvia.admin.session.v1';
const ls = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
};
let session = ls.get(KEY);
if (!session && ls.get(OLD_KEY)) { session = ls.get(OLD_KEY); ls.set(KEY, session); }
ls.set(OLD_KEY, null);
if (session && !(session.access_token && session.refresh_token && session.id)) session = null;

const profKey = id => 'eduvia.profile.' + id;
const account = () => {
  if (!session) return null;
  const p = ls.get(profKey(session.id)) || {};
  /* Pro = own days (profiles.pro_until) or a school licence, whichever ends later. The licence ends at midnight: 1 ms earlier shows the right day */
  const lic = p.license && p.license.until ? new Date(Date.parse(p.license.until) - 1).toISOString() : null;
  const proUntil = lic && !(Date.parse(p.pro_until) > Date.parse(lic)) ? lic : p.pro_until || null;
  return { id: session.id, email: session.email || '', name: p.display_name || '', admin: !!p.admin, beta: !!p.beta,
    proUntil, pro: !!proUntil && Date.parse(proUntil) > Date.now(), license: p.license, /* { school, last_day, until }, null = none, false = migration not run */
    nickname: p.nickname || '', nickChanges: p.nick_changes || 0, nickAt: p.nick_changed_at || null, nickChosen: p.nick_chosen !== false };
};
OP.ACCOUNT = account();

const saveSession = s => { session = s; ls.set(KEY, s); OP.ACCOUNT = account(); };
const authPost = (path, body, bearer) => fetch(SB.url + '/auth/v1/' + path, {
  method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json', apikey: SB.key }, bearer ? { Authorization: 'Bearer ' + bearer } : {}),
  body: JSON.stringify(body || {})
}).then(async r => { const j = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error(j.error_description || j.msg || j.message || ('HTTP ' + r.status)); e.status = r.status; throw e; } return j; });
const keep = j => ({ access_token: j.access_token, refresh_token: j.refresh_token,
  expires_at: j.expires_at || Math.floor(Date.now() / 1000) + (j.expires_in || 3600), email: j.user && j.user.email, id: j.user && j.user.id });

/* tabs share the stored session, but each keeps its own copy (2026-12-23): another tab may have refreshed it (each refresh
   replaces the refresh token), or signed in as someone else, whose session this tab must not touch */
const newerSession = () => { const s = ls.get(KEY); return s && s.id === session.id && s.refresh_token !== session.refresh_token ? s : null; };
const otherUser = (id = session.id) => { const s = ls.get(KEY); return !!s && s.id !== id; };
const dropSession = id => { if (otherUser(id)) { session = null; OP.ACCOUNT = null; } else saveSession(null); };
/* the server no longer accepts the sign-in: the progress stays on this device, dirty, until the same user signs in again.
   The weekly cache holds this user's own result, so it goes (another user may sign in next) */
const expire = () => { dropSession(session.id); ls.set('eduvia.weekly.v1', null); syncStatus({ ok: false, expired: true }); };
let refreshing = null;
const token = async () => {
  if (!session) throw new Error('Et ole kirjautunut.');
  if (session.expires_at - 60 < Date.now() / 1000) {
    refreshing = refreshing || (async () => {
      session = newerSession() || session;
      if (session.expires_at - 60 >= Date.now() / 1000) return;
      try {
        if (otherUser()) throw Object.assign(new Error('other user'), { status: 401 });
        const j = await authPost('token?grant_type=refresh_token', { refresh_token: session.refresh_token });
        if (otherUser()) throw Object.assign(new Error('other user'), { status: 401 });
        saveSession(keep(j));
      } catch (e) {
        const s = newerSession(); if (s) { session = s; return; } /* another tab was faster */
        if (e.status >= 400 && e.status < 500 && e.status !== 429) expire(); /* 429 = rate limit, not a bad token */
        throw new Error('Istunto vanheni, kirjaudu uudelleen.');
      }
    })().finally(() => { refreshing = null; });
    await refreshing;
  }
  return session.access_token;
};
const rest = async (path, opts = {}, retried) => {
  const r = await fetch(SB.url + '/rest/v1/' + path, Object.assign({}, opts, {
    /* not signed in (a guest reading the public leaderboard, 2026-12-12): the public key is the bearer, as Supabase expects for anon */
    headers: Object.assign({ apikey: SB.key, Authorization: 'Bearer ' + (session ? await token() : SB.key), 'Content-Type': 'application/json' }, opts.headers || {})
  }));
  /* token revoked or expired early: refresh once (a failed refresh signs out), then retry */
  if (r.status === 401 && !retried && session) { session.expires_at = 0; await token(); return rest(path, opts, true); }
  const j = r.status === 204 ? null : await r.json().catch(() => null);
  if (!r.ok) { const e = new Error((j && (j.message || j.hint)) || ('HTTP ' + r.status)); e.status = r.status; throw e; }
  return j;
};
const rpc = (fn, args) => rest('rpc/' + fn, { method: 'POST', body: JSON.stringify(args || {}) });

/* AI check of a YO writing task (Edge Function `essay-check`); errors carry the server's own Finnish message */
const essayCheck = async (task, text) => {
  const r = await fetch(SB.url + '/functions/v1/essay-check', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB.key, Authorization: 'Bearer ' + await token() }, body: JSON.stringify({ task, text }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || typeof j.score !== 'number') throw new Error(j.error || 'Tarkistus ei onnistunut. Yritä hetken päästä uudelleen.');
  return j;
};

/* sign in with e-mail (Supabase Auth directly) or nickname (Edge Function `login`, which looks up the e-mail on
   the server so the browser never sees it; supabase/functions/login) */
const signIn = async (login, password) => {
  login = String(login || '').trim();
  let j;
  if (login.includes('@')) j = await authPost('token?grant_type=password', { email: login, password });
  else {
    const r = await fetch(SB.url + '/functions/v1/login', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB.key }, body: JSON.stringify({ login, password }) });
    j = await r.json().catch(() => ({}));
    if (!r.ok || !j.access_token) { const e = new Error(j.error || ('HTTP ' + r.status)); e.status = r.status; e.friendly = !!j.error; throw e; }
  }
  saveSession(keep(j));
  await loadProfile().catch(() => null);
  return OP.ACCOUNT;
};
/* force: sign out even if unsaved progress could not reach the server (the caller asked the user first) */
const signOut = async (force) => {
  if (!session && !(force && syncStore)) return; /* force after the sign-in expired: the user chose to discard the progress */
  const id = (session || syncStore.account).id;
  try { await push(); } catch (e) { if (!force) { const u = new Error('unsaved'); u.unsaved = true; throw u; } }
  /* scope=local: only this browser; Supabase's default signs the user out on every device */
  try { await authPost('logout?scope=local', {}, await token()); } catch (e) { /* already gone */ }
  /* the next person on this device must not see this user's progress */
  ['eduvia.u.' + id, 'eduvia.sync.' + id, backupKey(id), profKey(id), 'eduvia.weekly.v1'].forEach(k => ls.set(k, null));
  syncStore = null; seenAt = undefined; clearTimeout(pushTimer);
  dropSession(id);
};

/* profile: name, Pro, admin flag, and when the saved progress last changed (state_at) and its format version
   (state_v). The progress itself (up to a few hundred kB) is loaded by sync() only when it changed. */
const loadProfile = async () => {
  const id = session.id;
  const [rows, adm, beta, license] = await Promise.all([
    rest('profiles?select=display_name,pro_until,nickname,nick_changes,nick_changed_at,nick_chosen,state_at,state_v:state->v&id=eq.' + id),
    rest('admins?select=user_id&user_id=eq.' + id),
    rest('beta_testers?select=user_id&user_id=eq.' + id).catch(() => []),
    rpc('my_license').catch(e => e.status === 404 ? false : (ls.get(profKey(id)) || {}).license || false)]); /* no answer: keep the last known one */
  const p = (rows && rows[0]) || {};
  ls.set(profKey(id), { display_name: p.display_name || '', pro_until: p.pro_until || null, license, admin: Array.isArray(adm) && adm.length > 0, beta: Array.isArray(beta) && beta.length > 0,
    nickname: p.nickname || '', nick_changes: p.nick_changes || 0, nick_changed_at: p.nick_changed_at || null, nick_chosen: p.nick_chosen !== false });
  OP.ACCOUNT = account();
  return p;
};

/* ---------- progress sync (a3) ---------- */
let syncStore = null, pushTimer = null, pushing = null, saveGen = 0; /* saveGen: a save during a PATCH must stay dirty */
const syncKey = () => 'eduvia.sync.' + (session || syncStore.account).id; /* no session = expired: still the open store's user */
/* seenAt: the state_at that belongs to this tab's own state; another tab of the same browser moves the stored one */
let seenAt;
const syncInfo = () => { const i = ls.get(syncKey()) || { at: null, dirty: false }; return seenAt === undefined ? i : Object.assign(i, { at: seenAt }); };
const setSync = (at, dirty) => { seenAt = at || null; ls.set(syncKey(), { at: seenAt, dirty }); };
const backupKey = id => 'eduvia.backup.' + id;
/* a failed save is reported to the app (OP.onSyncStatus, a/app.js) instead of failing silently:
   { ok: false, offline } when the server could not be reached, { ok: false, rejected } when it refused the
   progress (e.g. over the size limit on profiles.state), { ok: false, expired } when the user must sign in again,
   and { ok: true } once a save works again */
let syncFailed = false;
const syncStatus = st => { syncFailed = !st.ok; if (OP.onSyncStatus) try { OP.onSyncStatus(st); } catch (e) { /* UI only */ } };
/* another device saved since this tab last read the account: the state with more XP wins (a tie: the server's), and a losing
   local copy is kept under backupKey. Returns true when the server's state replaced the local one */
const settle = async (store, fresh) => {
  const q = (await rest('profiles?select=state,state_at&id=eq.' + session.id) || [])[0] || {}; /* a failure aborts: never push over progress that was not read */
  /* progress from before an admin's full reset loses whatever its XP */
  const wiped = !fresh && syncInfo().dirty && (await rest('grants?select=id&kind=eq.reset_full&limit=1&id=gt.' + ((store.s.ext && store.s.ext.grantSeen) || 0)) || []).length > 0;
  const info = syncInfo(), at = q.state_at || null; /* read after the awaits: the user may have saved meanwhile */
  if (at === (info.at || null)) return false;
  const usable = at && q.state && typeof q.state === 'object' && q.state.v === store.s.v;
  if (!usable || !(fresh || !info.dirty || wiped || (q.state.xp || 0) >= (store.s.xp || 0))) { setSync(at, info.dirty); return false; }
  if (info.dirty && !fresh) ls.set(backupKey(session.id), OP.packState(store.s));
  store.s = OP.unpackState(q.state);
  setSync(at, false);
  store.saveLocal();
  return true;
};
const push = async () => {
  if (!session || !syncStore) return;
  if (!syncInfo().dirty) return;
  while (pushing) await pushing;
  if (!session || !syncStore || !syncInfo().dirty) return;
  pushing = (async () => {
    let body = '';
    try {
      for (let tries = 0; ; tries++) {
        if (tries === 3) throw Object.assign(new Error('Edistymistä ei saatu tallennettua.'), { status: 409 });
        const gen = saveGen, at = syncInfo().at;
        body = JSON.stringify({ state: OP.packState(syncStore.s) });
        /* only over the state this tab last saw; no row back = another device saved in between */
        const rows = await rest('profiles?id=eq.' + session.id + '&state_at=' + (at ? 'eq.' + encodeURIComponent(at) : 'is.null') + '&select=state_at', { method: 'PATCH', headers: { Prefer: 'return=representation' }, body, keepalive: body.length < 60000 });
        if (rows && rows[0]) { setSync(rows[0].state_at, saveGen !== gen); break; }
        const adopted = await settle(syncStore), got = adopted ? [] : await applyGrants(syncStore); /* a reset must reach this state before it is sent */
        if ((adopted || got.length) && OP.onStateReplaced) try { OP.onStateReplaced(got); } catch (e) { /* UI only */ }
        if (adopted) break;
      }
    } catch (e) { if (session) syncStatus({ ok: false, offline: !e.status, rejected: !!e.status && e.status !== 401 && e.status < 500, status: e.status || 0, size: body.length }); throw e; }
    if (syncFailed) syncStatus({ ok: true });
  })().finally(() => { pushing = null; });
  return pushing;
};
/* back online: send what was saved while offline */
if (typeof addEventListener === 'function') addEventListener('online', () => { if (session && syncStore && syncInfo().dirty) push().catch(() => {}); });
const schedulePush = () => { clearTimeout(pushTimer); pushTimer = setTimeout(() => push().catch(() => {}), 2500); };

const GRANT_TXT = { coins: 'kolikkoa', xp: 'XP', hint: 'vihjettä', freeze: 'putkisuojaa', reset_week: 'viikon pisteet nollattu', reset_all: 'pisteet nollattu', streak: 'päivän putki', reset_full: 'edistymisesi nollattiin, aloitat alusta' };
const applyGrants = async (store) => {
  const seen = (store.s.ext && store.s.ext.grantSeen) || 0;
  const list = await rest('grants?select=id,kind,amount,note,created_at&id=gt.' + seen + '&order=id.asc&limit=500');
  if (!list || !list.length) return [];
  /* "Aloita alusta" on the admin page (public.admin_wipe_user, 2026-12-14): the server emptied the saved progress and deleted
     the older grants; this device starts from a fresh account state too, and only grants after the reset still apply */
  const wipe = list.map(g => g.kind).lastIndexOf('reset_full');
  if (wipe >= 0) { store.reset(); store.s.ext = store.s.ext || {}; }
  const s = store.s;
  list.slice(wipe + 1).forEach(g => {
    const n = g.amount | 0;
    if (g.kind === 'coins') s.coins = Math.max(0, (s.coins || 0) + n);
    else if (g.kind === 'xp') s.xp = Math.max(0, (s.xp || 0) + n);
    else if (g.kind === 'hint') s.inv.hint = Math.max(0, (s.inv.hint || 0) + n);
    else if (g.kind === 'freeze') s.inv.freeze = Math.max(0, (s.inv.freeze || 0) + n);
    /* points reset by an admin (public.admin_reset_points): the same change the server made to the saved progress */
    /* day streak set by an admin (public.admin_set_streak, 2026-12-11): amount = the new streak (-1 = reset to 0); the day the
       admin set it counts as done, so a grant taken in days later still loses the streak for the days missed since */
    else if (g.kind === 'streak') { if (n > 0) { s.dayStreak = n; const d = g.created_at ? new Date(g.created_at) : new Date(); s.lastDay = OP.dayKey ? OP.dayKey(d) : d.toISOString().slice(0, 10); } else { s.dayStreak = 0; s.lastDay = ''; } }
    else if (g.kind === 'reset_week' || g.kind === 'reset_all') { s.weekScore = 0; s.ext = s.ext || {}; s.ext.weekly = {}; delete s.ext.lastWeek; if (g.kind === 'reset_all') s.totalScore = 0; }
  });
  s.ext.grantSeen = list[list.length - 1].id;
  store.save();
  return list;
};

/* store.save() calls this (shared/engine.js) for the signed-in user's store */
OP.onAccountSave = () => {
  if (!syncStore) return;
  saveGen++;
  const info = syncInfo(); if (!info.dirty) ls.set(syncKey(), Object.assign(info, { dirty: true }));
  schedulePush();
};

const sync = async (store, refresh) => {
  if (!session) return;
  const fresh = !!store.isNew && syncStore !== store; /* only until its first sync: the app syncs again later */
  seenAt = fresh ? null : syncInfo().at || null;
  /* a brand-new local state (new device) must not be pushed before the server's progress was read: if that read
     fails, saves stay on this device and the next load adopts the account's real progress */
  if (!fresh) syncStore = store;
  const p = await loadProfile();
  while (pushing) await pushing.catch(() => {});
  let adopted = false;
  if ((p.state_at || null) !== syncInfo().at) {
    pushing = settle(store, fresh).finally(() => { pushing = null; }); /* saves wait for it */
    adopted = await pushing;
  }
  syncStore = store;
  if (!adopted && (p.state_v == null || fresh)) setSync(syncInfo().at, true);
  const acc = OP.ACCOUNT;
  if (acc.nickname && store.s.name !== acc.nickname) { store.s.name = acc.nickname; store.s.handle = acc.nickname.toLowerCase(); store.save(); }
  const got = await applyGrants(store).catch(() => []);
  await push().catch(() => {});
  refresh && refresh(got);
};
/* beta testers' feedback (public.feedback, supabase/migrations/20261209040000_beta_feedback.sql): the database
   accepts it only from accounts in public.beta_testers, at most 30 a day */
const sendFeedback = (kind, body, page) => rest('feedback', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({
  kind, body: String(body || '').trim().slice(0, 2000), page: String(page || '').slice(0, 200) || null,
  app: location.pathname.slice(0, 40),
  device: (navigator.userAgent + ' · ' + innerWidth + '×' + innerHeight).slice(0, 300) }) });
/* reports about a player or anything else (public.user_reports, supabase/migrations/20261212080000_user_reports.sql):
   any signed-in user, at most 20 a day; nick = the reported player's nickname or null (the server finds the account) */
const sendReport = (nick, reason, body, context) => rpc('report_send', { nick: nick ? String(nick).slice(0, 40) : null, reason,
  body: String(body || '').trim().slice(0, 1000) || null, context: String(context || '').slice(0, 200) || null,
  app: location.pathname.slice(0, 40), device: (navigator.userAgent + ' · ' + innerWidth + '×' + innerHeight).slice(0, 300) });
/* nickname: the rules (first change free, then 1000 coins and once per 30 days; beta testers free and
   unlimited) are checked by public.set_nickname() on the server, which also takes the coins from the saved progress */
const NICK_PRICE = 1000, NICK_DAYS = 30;
const nickInfo = () => {
  const a = OP.ACCOUNT; if (!a) return null;
  const free = !a.nickChanges || a.beta, next = a.nickAt && !free ? Date.parse(a.nickAt) + NICK_DAYS * 864e5 : 0;
  return { nickname: a.nickname, free, beta: a.beta, price: free ? 0 : NICK_PRICE, nextAt: next > Date.now() ? next : 0 };
};
const setNickname = async (nick, store) => {
  if (store) await sync(store);                   /* below this state is marked as the newest, so it must be that first */
  await push();                                   /* the server takes the coins from the latest saved progress */
  const r = await rpc('set_nickname', { new_nick: nick });
  if (r && r.error) throw new Error(r.error);      /* beta testers: refused attempts are logged and returned, not raised */
  const c = ls.get(profKey(session.id)) || {};
  ls.set(profKey(session.id), Object.assign(c, { nickname: r.nickname, nick_changes: r.nick_changes, nick_changed_at: r.nick_changed_at }));
  OP.ACCOUNT = account();
  if (store) {
    store.s.name = r.nickname; store.s.handle = r.nickname.toLowerCase();
    if (typeof r.coins === 'number') store.s.coins = r.coins;
    store.saveLocal();
    if (r.state_at) setSync(r.state_at, false);
  }
  return r;
};

/* one-time nickname choice after the first sign-in with Google / Microsoft (or an account made in the dashboard):
   free, does not count as the nickname change (public.choose_nickname) */
const chooseNickname = async (nick, keep) => {
  const r = await rpc('choose_nickname', { new_nick: nick || '', keep_current: !!keep });
  const c = ls.get(profKey(session.id)) || {};
  ls.set(profKey(session.id), Object.assign(c, { nickname: r.nickname, nick_chosen: true }));
  OP.ACCOUNT = account();
  return r;
};

/* ---------- invites ("Kutsu kaveri", public.redeem_referral / my_referrals) ----------
   The invite link is eduvia.fi/main/?ref=CODE (older eduvia.fi/a3/?ref= and eduvia.fi/?ref= links forward there). The code is kept on the device until the visitor has an account,
   then used once (redeemPending). The rewards (7 days of Pro for the new user; 7 days for the inviter's first
   invite, 3 for each after that) are paid by the server when the new user has played a first quiz. */
const REF_KEY = 'eduvia.ref', REF_RE = /^[A-Za-z0-9]{4,12}$/;
(() => {
  const u = new URL(location.href), r = u.searchParams.get('ref');
  if (r == null) return;
  if (REF_RE.test(r)) ls.set(REF_KEY, { code: r.toUpperCase(), at: Date.now() });
  u.searchParams.delete('ref'); history.replaceState(null, '', u.href);
})();
/* duel invite link eduvia.fi/main/?join=CODE (2026-12-09): the room code is kept on the device for 30 minutes, so it
   survives the site-password page, the sign-in screen and a Google / Microsoft round trip (which drops the query).
   The app takes it once (takeJoin) and joins the room straight away. */
const JOIN_KEY = 'eduvia.join';
(() => {
  const u = new URL(location.href), j = u.searchParams.get('join');
  if (j == null) return;
  const code = j.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
  if (code.length === 5) ls.set(JOIN_KEY, { code, at: Date.now() });
  u.searchParams.delete('join'); history.replaceState(null, '', u.href);
})();
/* a teacher's group link eduvia.fi/main/?ryhma=CODE (2026-12-24): kept for a day, so it survives creating an account and
   confirming the e-mail. It only opens the join sheet; nobody joins without seeing what the teacher sees. A guest gets the
   sign-in screen for 30 minutes after opening the link */
const CLASS_KEY = 'eduvia.class';
(() => {
  const u = new URL(location.href), c = u.searchParams.get('ryhma');
  if (c == null) return;
  const code = c.toUpperCase().replace(/[\s-]/g, '');
  if (/^[A-HJKMNP-Z2-9]{8}$/.test(code)) ls.set(CLASS_KEY, { code, at: Date.now() });
  u.searchParams.delete('ryhma'); history.replaceState(null, '', u.href);
})();
const pendingClass = (ms = 864e5) => { const r = ls.get(CLASS_KEY); return r && Date.now() - r.at < ms ? r.code : ''; };
const takeClass = () => { const c = pendingClass(); ls.set(CLASS_KEY, null); return c; };
const pendingJoin = () => { const r = ls.get(JOIN_KEY); return r && Date.now() - r.at < 30 * 60e3 ? r.code : ''; };
const takeJoin = () => { const c = pendingJoin(); ls.set(JOIN_KEY, null); return c; };
const storedRef = () => { const r = ls.get(REF_KEY); return r && Date.now() - r.at < 7 * 864e5 ? r.code : ''; };
const redeem = async code => {
  const r = await rpc('redeem_referral', { code });
  ls.set(REF_KEY, null);
  return r;
};
/* use a code saved from the link or the sign-up form; null when there is nothing to do */
const redeemPending = async () => {
  const code = storedRef();
  if (!session || !code) { if (!code) ls.set(REF_KEY, null); return null; }
  try { return await redeem(code); }
  catch (x) { ls.set(REF_KEY, null); return { error: x.message }; }
};
const myReferrals = () => rpc('my_referrals');

addEventListener('pagehide', () => { if (syncStore && syncInfo().dirty) push().catch(() => {}); });
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && syncStore && syncInfo().dirty) push().catch(() => {}); });

/* ---------- sign-in screen (a3) ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LOGO = '<svg viewBox="0 0 100 92" aria-hidden="true"><defs><linearGradient id="au1" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1d4ed8"/><stop offset=".45" stop-color="#5b8cf8"/><stop offset="1" stop-color="#86a8ff"/></linearGradient><linearGradient id="au2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e40af"/><stop offset=".6" stop-color="#3b6cf0"/><stop offset="1" stop-color="#6f95fa"/></linearGradient></defs><path fill="url(#au1)" d="M2 82C1 52 9 28 33 17C50 9 74 7 100 0C98 22 88 39 66 44C48 48 22 46 2 82Z"/><path fill="url(#au2)" d="M2 92C12 72 30 59 52 58C64 57 74 56 85 54C81 72 70 85 52 85C34 85 16 84 2 92Z"/></svg>';
/* registration page (opened 2026-12-08; "Allow new users to sign up" is on in Supabase). It checks the nickname live
   (public.check_nickname, callable with the public key) and sends it as user metadata { nickname } to /auth/v1/signup:
   public.handle_new_user() gives the account that nickname, or a random one if it was taken in the meantime.
   With "Confirm email" on, Supabase e-mails a link back to this page (#access_token=…&type=signup), which signs the
   user in; with it off, signup answers with a session at once. */
const REGISTER_OPEN = true;
const signUp = (email, password, nickname) =>
  authPost('signup?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { email, password, data: { nickname } });

/* ---------- Google / Microsoft (Supabase OAuth with PKCE, no library) ----------
   Each provider must be switched on in Supabase (Authentication → Sign In / Providers) with its own client ID and
   secret: see supabase/README.md. Until then its button shows "Tulossa". The provider sends the user back to this
   page with ?code=…, which completeOAuth() exchanges for a session. Sign-ups are off, so only existing accounts can
   use it for now: Supabase links the provider to the account with the same verified e-mail address. */
const PROVIDERS = [
  ['google', 'Google', 'Jatka Google-tilillä', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9h-4v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.9l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z"/></svg>'],
  ['azure', 'Microsoft', 'Jatka Microsoft-tilillä', '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#F25022" d="M1 1h10.5v10.5H1z"/><path fill="#7FBA00" d="M12.5 1H23v10.5H12.5z"/><path fill="#00A4EF" d="M1 12.5h10.5V23H1z"/><path fill="#FFB900" d="M12.5 12.5H23V23H12.5z"/></svg>']];
const PKCE_KEY = 'eduvia.pkce';
const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
let providersOn = null;                              /* { google: bool, azure: bool } from /auth/v1/settings */
const loadProviders = () => providersOn ? Promise.resolve(providersOn) : fetch(SB.url + '/auth/v1/settings', { headers: { apikey: SB.key } })
  .then(r => r.json()).then(j => (providersOn = (j && j.external) || {})).catch(() => (providersOn = {}));
const oauthStart = async provider => {
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(32)));
  const challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
  ls.set(PKCE_KEY, { v: verifier, p: provider, at: Date.now() });
  const back = location.origin + location.pathname;  /* must be allowed in Supabase: Authentication → URL Configuration */
  location.href = SB.url + '/auth/v1/authorize?provider=' + provider + '&redirect_to=' + encodeURIComponent(back)
    + '&code_challenge=' + challenge + '&code_challenge_method=s256' + (provider === 'azure' ? '&scopes=email' : '');
};
const OAUTH_ERRORS = { 'Signups not allowed for this instance': 'Tällä tilillä ei ole vielä Eduvia-tunnusta. Luo tunnus ensin Luo tunnus -välilehdeltä.',
  'Email link is invalid or has expired': 'Linkki on vanhentunut tai jo käytetty. Pyydä uusi linkki kohdasta "Unohditko salasanasi?".' };
/* null when the URL is not a return from Supabase, otherwise a promise of { ok }, { recovery } or { error }.
   Returns: Google / Microsoft (?code=…, PKCE) and the password reset e-mail link (#access_token=…&type=recovery).
   The reset link uses the implicit flow on purpose, so it also works when opened on another device. */
const completeOAuth = () => {
  const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.replace(/^#/, ''));
  const code = q.get('code'), errText = q.get('error_description') || h.get('error_description');
  const link = ['signup', 'magiclink', 'invite', 'email_change', 'recovery'].includes(h.get('type')) && h.get('access_token') ? { access_token: h.get('access_token'), refresh_token: h.get('refresh_token'),
    expires_at: +h.get('expires_at') || Math.floor(Date.now() / 1000) + (+h.get('expires_in') || 3600) } : null;
  if (!code && !errText && !link) return null;
  const clean = () => { const u = new URL(location.href); ['code', 'error', 'error_code', 'error_description', 'state'].forEach(k => u.searchParams.delete(k)); if (/error|access_token/.test(u.hash)) u.hash = ''; history.replaceState(null, '', u.href); };
  clean();
  if (errText) { ls.set(PKCE_KEY, null); return Promise.resolve({ error: OAUTH_ERRORS[errText.replace(/\+/g, ' ')] || 'Kirjautuminen ei onnistunut: ' + errText.replace(/\+/g, ' ') }); }
  /* an e-mail link (sign-up confirmation, password reset) carries a session. Anyone can send a link to their own account, so
     the user is asked before this browser moves to an account it is not signed in to (2026-12-23) */
  const recovery = h.get('type') === 'recovery';
  if (link) return fetch(SB.url + '/auth/v1/user', { headers: { apikey: SB.key, Authorization: 'Bearer ' + link.access_token } })
    .then(async r => { const j = await r.json(); if (!r.ok) throw new Error(j.msg || j.message || ('HTTP ' + r.status));
      if (!session || session.id !== j.id) {
        if (!confirm(`Tämä linkki kirjaa sinut tilille ${j.email}. Jatka vain, jos tili on sinun ja pyysit linkin itse.`)) return { ok: true }; /* nothing changes */
        ls.set('eduvia.weekly.v1', null); /* the previous user's own result */
      }
      if (recovery) return { recovery: link };
      saveSession(Object.assign(link, { email: j.email, id: j.id })); await loadProfile().catch(() => null); return { ok: true }; })
    .catch(() => ({ error: recovery ? OAUTH_ERRORS['Email link is invalid or has expired'] : 'Vahvistuslinkki on vanhentunut tai jo käytetty. Kirjaudu sisään sähköpostilla ja salasanalla.' }));
  const pk = ls.get(PKCE_KEY); ls.set(PKCE_KEY, null);
  if (!pk || Date.now() - pk.at > 15 * 60e3) return Promise.resolve({ error: 'Kirjautuminen vanheni. Yritä uudelleen.' });
  return authPost('token?grant_type=pkce', { auth_code: code, code_verifier: pk.v })
    .then(async j => { saveSession(keep(j)); await loadProfile().catch(() => null); return { ok: true }; })
    .catch(e => ({ error: 'Kirjautuminen ei onnistunut: ' + e.message }));
};
const providerButtons = (verb) => `<div class="auth-providers">${PROVIDERS.map(([id, name, label, icon]) => {
  const on = providersOn && providersOn[id], known = providersOn != null;
  return `<button type="button" class="auth-prov" data-oauth="${id}" ${on ? '' : 'disabled'} title="${on ? '' : name + '-kirjautuminen otetaan käyttöön pian'}">${icon}<span>${verb ? verb.replace('%', name) : label}</span>${known && !on ? '<small>Tulossa</small>' : ''}</button>`; }).join('')}
  </div><div class="auth-or"><span>tai sähköpostilla tai nimimerkillä</span></div>`;
/* password reset: Supabase e-mails a link back to this page (Authentication → Email Templates → Reset password).
   The answer is the same whether or not the address has an account, so nobody can probe for e-mail addresses. */
const requestReset = email => authPost('recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { email });
/* set the new password with the short-lived session from the reset link, then keep that session (signed in) */
const setNewPassword = async (rec, password) => {
  const r = await fetch(SB.url + '/auth/v1/user', { method: 'PUT', headers: { 'Content-Type': 'application/json', apikey: SB.key, Authorization: 'Bearer ' + rec.access_token }, body: JSON.stringify({ password }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.msg || j.error_description || j.message || ('HTTP ' + r.status)); e.status = r.status; e.code = j.error_code; throw e; }
  saveSession({ access_token: rec.access_token, refresh_token: rec.refresh_token, expires_at: rec.expires_at, email: j.email, id: j.id });
  await loadProfile().catch(() => null);
};
const checkNickname = async nick => {
  const r = await fetch(SB.url + '/rest/v1/rpc/check_nickname', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB.key }, body: JSON.stringify({ nick }) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();                                  /* null = free and allowed, otherwise the reason in Finnish */
};
const NICK_RE = /^[A-Za-z0-9ÅÄÖÜÉåäöüé_.-]{3,20}$/;
const loginScreen = (root, opts = {}) => {
  let mode = opts.recovery ? 'newpw' : opts.pick ? 'pick' : opts.mode || 'login', busy = false, err = opts.error || '', v = { login: '', email: '', nick: '', consent: false }, nickMsg = null, nickTimer = null, nickSeq = 0;
  const brand = `<div class="auth-brand">${LOGO}<span>Eduvia</span>${opts.sub ? `<small>${esc(opts.sub)}</small>` : ''}</div>`;
  /* the privacy policy (public page /tietosuoja/, GDPR art. 13) and the terms (/kayttoehdot/) are linked wherever an account is used or made */
  const privacyFoot = '<p class="auth-foot auth-legal"><a href="../tietosuoja/" target="_blank" rel="noopener">Tietosuojaseloste</a> · <a href="../kayttoehdot/" target="_blank" rel="noopener">Käyttöehdot</a></p>';
  const loginView = () => `<form class="auth-card" id="authForm" novalidate>${brand}
      <h1>Kirjaudu sisään</h1>
      <p class="auth-lead">${esc(opts.lead || (pendingJoin() ? `Kirjaudu sisään, niin pääset suoraan kaverisi kaksintaisteluun (koodi ${pendingJoin()}).` : pendingClass() ? 'Kirjaudu sisään tai luo tunnus, niin voit liittyä opettajasi ryhmään.' : 'Kirjaudu Eduvia-tunnuksellasi. Edistymisesi tallentuu tilillesi.'))}</p>
      ${err ? `<div class="auth-err" role="alert">${esc(err)}</div>` : ''}
      ${providerButtons()}
      <label class="auth-f">Sähköposti tai nimimerkki<input type="text" name="login" autocomplete="username" autocapitalize="off" spellcheck="false" required value="${esc(v.login)}"></label>
      <label class="auth-f">Salasana<input type="password" name="password" autocomplete="current-password" required></label>
      <p class="auth-forgot"><a href="#" data-auth="forgot">Unohditko salasanasi?</a></p>
      <button class="auth-btn" ${busy ? 'disabled' : ''}>${busy ? 'Kirjaudutaan…' : 'Kirjaudu'}</button>
      ${opts.register === false ? '' : `<p class="auth-foot">Ei vielä tunnusta? <a href="#" data-auth="register">Luo tunnus</a></p>`}
      ${opts.foot ? `<p class="auth-foot">${opts.foot}</p>` : ''}
      ${privacyFoot}
    </form>`;
  const nickHint = () => nickMsg == null ? '3–20 merkkiä: kirjaimia, numeroita ja _ . - Muut näkevät vain nimimerkkisi, joten älä käytä oikeaa nimeäsi.'
    : nickMsg === 'checking' ? 'Tarkistetaan…' : nickMsg === 'ok' ? '✓ Nimimerkki on vapaa' : nickMsg;
  const registerView = () => `<form class="auth-card" id="regForm" novalidate>${brand}
      <h1>Luo tunnus</h1>
      <p class="auth-lead">Valitse nimimerkki, jolla muut näkevät sinut tulostauluilla ja kaksintaisteluissa.</p>
      ${REGISTER_OPEN ? '' : '<div class="auth-note">Rekisteröityminen avataan pian. Voit jo kokeilla nimimerkin valintaa, mutta tunnusta ei vielä luoda.</div>'}
      ${err ? `<div class="auth-err" role="alert">${esc(err)}</div>` : ''}
      ${REGISTER_OPEN ? providerButtons('Rekisteröidy: %') : ''}
      <label class="auth-f">Sähköposti<input type="email" name="email" autocomplete="email" required value="${esc(v.email)}"></label>
      <label class="auth-f">Nimimerkki<input type="text" name="nick" maxlength="20" autocomplete="nickname" autocapitalize="off" spellcheck="false" required value="${esc(v.nick)}">
        <span class="auth-hint ${nickMsg === 'ok' ? 'ok' : nickMsg && nickMsg !== 'checking' ? 'bad' : ''}" id="nickHint">${esc(nickHint())}</span></label>
      <label class="auth-f">Salasana<input type="password" name="password" autocomplete="new-password" minlength="8" required><span class="auth-hint">Vähintään 8 merkkiä.</span></label>
      <label class="auth-f">Salasana uudelleen<input type="password" name="password2" autocomplete="new-password" required></label>
      ${refField()}
      <label class="auth-check"><input type="checkbox" name="consent" ${v.consent ? 'checked' : ''}><span>Hyväksyn <a href="../kayttoehdot/" target="_blank" rel="noopener">käyttöehdot</a> ja <a href="../tietosuoja/" target="_blank" rel="noopener">tietosuojaselosteen</a>. Alle 15-vuotiaana tarvitsen huoltajan luvan.</span></label>
      <button class="auth-btn" ${busy ? 'disabled' : ''}>${busy ? 'Tarkistetaan…' : 'Luo tunnus'}</button>
      <p class="auth-foot">Onko sinulla jo tunnus? <a href="#" data-auth="login">Kirjaudu sisään</a></p>
      ${privacyFoot}
    </form>`;
  const doneView = () => `<div class="auth-card">${brand}
      <h1>Vahvista sähköpostisi</h1>
      <p class="auth-lead">Tunnus <b>${esc(v.nick)}</b> on melkein valmis. Lähetimme osoitteeseen <b>${esc(v.email)}</b> linkin: avaa se, niin tunnus vahvistuu ja olet kirjautuneena.</p>
      <div class="auth-note">Eikö viestiä näy muutamassa minuutissa? Katso roskapostikansio. Linkki on voimassa tunnin.</div>
      <p class="auth-foot"><a href="#" data-auth="login">Takaisin kirjautumiseen</a></p>
    </div>`;
  const forgotView = () => `<form class="auth-card" id="forgotForm" novalidate>${brand}
      <h1>Unohditko salasanasi?</h1>
      <p class="auth-lead">Anna sähköpostiosoite, jolla rekisteröidyit. Lähetämme siihen linkin, jolla voit asettaa uuden salasanan.</p>
      ${err ? `<div class="auth-err" role="alert">${esc(err)}</div>` : ''}
      <label class="auth-f">Sähköposti<input type="email" name="email" autocomplete="email" required value="${esc(v.email || (v.login.includes('@') ? v.login : ''))}"></label>
      <button class="auth-btn" ${busy ? 'disabled' : ''}>${busy ? 'Lähetetään…' : 'Lähetä palautuslinkki'}</button>
      <p class="auth-foot"><a href="#" data-auth="login">Takaisin kirjautumiseen</a></p>
    </form>`;
  const sentView = () => `<div class="auth-card">${brand}
      <h1>Tarkista sähköpostisi</h1>
      <p class="auth-lead">Jos osoitteella <b>${esc(v.email)}</b> on Eduvia-tunnus, lähetimme siihen linkin uuden salasanan asettamiseen. Linkki on voimassa tunnin.</p>
      <div class="auth-note">Eikö viestiä näy muutamassa minuutissa? Katso roskapostikansio. Jos kirjauduit aiemmin Googlella tai Microsoftilla, voit kirjautua niillä myös ilman salasanaa.</div>
      <p class="auth-foot"><a href="#" data-auth="login">Takaisin kirjautumiseen</a></p>
    </div>`;
  const newPwView = () => `<form class="auth-card" id="newPwForm" novalidate>${brand}
      <h1>Aseta uusi salasana</h1>
      <p class="auth-lead">Valitse uusi salasana Eduvia-tunnuksellesi. Sen jälkeen olet kirjautuneena.</p>
      ${err ? `<div class="auth-err" role="alert">${esc(err)}</div>` : ''}
      <label class="auth-f">Uusi salasana<input type="password" name="password" autocomplete="new-password" minlength="8" required><span class="auth-hint">Vähintään 8 merkkiä.</span></label>
      <label class="auth-f">Uusi salasana uudelleen<input type="password" name="password2" autocomplete="new-password" required></label>
      <button class="auth-btn" ${busy ? 'disabled' : ''}>${busy ? 'Tallennetaan…' : 'Tallenna salasana'}</button>
    </form>`;
  const refField = () => `<label class="auth-f"><span>Kutsukoodi <span class="auth-opt">(vapaaehtoinen)</span></span><input type="text" name="ref" maxlength="12" autocapitalize="characters" spellcheck="false" value="${esc(v.ref != null ? v.ref : storedRef())}">
        <span class="auth-hint">Jos kaveri kutsui sinut, saat 7 päivää Eduvia Prota, kun olet tehnyt ensimmäisen visan.</span></label>`;
  /* keep a typed code on the device; the app uses it after the first sign-in */
  const keepRef = form => { const el = form && form.querySelector('input[name=ref]'); if (!el) return ''; v.ref = el.value.trim().toUpperCase();
    if (v.ref && !REF_RE.test(v.ref)) return 'Tarkista kutsukoodi.'; ls.set(REF_KEY, v.ref ? { code: v.ref, at: Date.now() } : null); return ''; };
  const pickView = () => `<form class="auth-card" id="pickForm" novalidate>${brand}
      <h1>Valitse nimimerkki</h1>
      <p class="auth-lead">Tunnuksesi on valmis. Valitse vielä nimimerkki, jolla muut näkevät sinut tulostauluilla ja kaksintaisteluissa.</p>
      ${err ? `<div class="auth-err" role="alert">${esc(err)}</div>` : ''}
      <label class="auth-f">Nimimerkki<input type="text" name="nick" maxlength="20" autocomplete="nickname" autocapitalize="off" spellcheck="false" required value="${esc(v.nick)}">
        <span class="auth-hint ${nickMsg === 'ok' ? 'ok' : nickMsg && nickMsg !== 'checking' ? 'bad' : ''}" id="nickHint">${esc(nickHint())}</span></label>
      ${refField()}
      <button class="auth-btn" ${busy ? 'disabled' : ''}>${busy ? 'Tallennetaan…' : 'Tallenna nimimerkki'}</button>
      <p class="auth-foot"><a href="#" id="pickKeep">Pidä nimimerkki ${esc((OP.ACCOUNT && OP.ACCOUNT.nickname) || '')}</a></p>
      <p class="auth-foot auth-legal">Valinta on ilmainen. Myöhemmin nimimerkin voi vaihtaa profiilissa.</p>
    </form>`;
  const views = { pick: pickView, register: registerView, done: doneView, forgot: forgotView, sent: sentView, newpw: newPwView };
  const draw = () => {
    root.innerHTML = `<div class="auth-wrap">${(views[mode] || loginView)()}</div>`;
    root.querySelectorAll('[data-auth]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); mode = a.dataset.auth; err = ''; busy = false; draw(); }));
    root.querySelectorAll('[data-oauth]').forEach(b => b.addEventListener('click', () => { const re = keepRef(b.closest('form')); if (re) { err = re; draw(); return; } b.disabled = true; oauthStart(b.dataset.oauth).catch(x => { err = 'Kirjautuminen ei onnistunut: ' + x.message; draw(); }); }));
    const pf = root.querySelector('#pickForm');
    const nf0 = root.querySelector('#regForm') || pf;
    if (nf0) {
      const nickIn = nf0.querySelector('input[name=nick]'), hint = nf0.querySelector('#nickHint');
      const showHint = () => { hint.textContent = nickHint(); hint.className = 'auth-hint ' + (nickMsg === 'ok' ? 'ok' : nickMsg && nickMsg !== 'checking' ? 'bad' : ''); };
      nickIn.addEventListener('input', () => {
        v.nick = nickIn.value.trim(); clearTimeout(nickTimer);
        if (!v.nick) { nickMsg = null; showHint(); return; }
        if (!NICK_RE.test(v.nick)) { nickMsg = v.nick.length < 3 ? 'Vähintään 3 merkkiä.' : 'Käytä vain kirjaimia, numeroita ja merkkejä _ . -'; showHint(); return; }
        nickMsg = 'checking'; showHint();
        const seq = ++nickSeq;
        nickTimer = setTimeout(async () => { try { const r = await checkNickname(v.nick); if (seq === nickSeq) { nickMsg = r || 'ok'; showHint(); } } catch (x) { if (seq === nickSeq) { nickMsg = null; showHint(); } } }, 400);
      });
    }
    if (pf) {
      const done = () => (opts.onDone || (() => location.reload()))();
      const fail = x => { busy = false; err = x.message || 'Tallennus ei onnistunut.'; if (/käytössä/.test(err)) nickMsg = err; draw(); };
      pf.addEventListener('submit', async e => {
        e.preventDefault();
        v.nick = String(new FormData(pf).get('nick') || '').trim();
        err = !NICK_RE.test(v.nick) ? 'Nimimerkissä pitää olla 3–20 merkkiä: kirjaimia, numeroita ja _ . -' : keepRef(pf);
        if (err) { draw(); return; }
        busy = true; draw();
        try { await chooseNickname(v.nick); done(); } catch (x) { fail(x); }
      });
      pf.querySelector('#pickKeep').addEventListener('click', async e => {
        e.preventDefault(); if (busy) return;
        err = keepRef(pf); if (err) { draw(); return; }
        busy = true; draw();
        try { await chooseNickname('', true); done(); } catch (x) { fail(x); }
      });
      const pi = pf.querySelector('input[name=nick]'); if (pi && !busy) pi.focus();
    }
    const lf = root.querySelector('#authForm'), rf = root.querySelector('#regForm'), ff = root.querySelector('#forgotForm'), nf = root.querySelector('#newPwForm');
    if (ff) {
      ff.addEventListener('submit', async e => {
        e.preventDefault();
        v.email = String(new FormData(ff).get('email') || '').trim();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) { err = 'Tarkista sähköpostiosoite.'; draw(); return; }
        busy = true; err = ''; draw();
        try { await requestReset(v.email); busy = false; mode = 'sent'; draw(); }
        catch (x) { busy = false; err = x.status === 429 || /rate|seconds/i.test(x.message) ? 'Liian monta pyyntöä. Odota hetki ja yritä uudelleen.' : 'Linkin lähetys ei onnistunut. Yritä hetken päästä uudelleen.'; draw(); }
      });
      const fi = ff.querySelector('input[name=email]'); if (fi && !busy) fi.focus();
    }
    if (nf) {
      nf.addEventListener('submit', async e => {
        e.preventDefault();
        const fd = new FormData(nf), pw = String(fd.get('password') || ''), pw2 = String(fd.get('password2') || '');
        err = pw.length < 8 ? 'Salasanassa pitää olla vähintään 8 merkkiä.' : pw !== pw2 ? 'Salasanat eivät täsmää.' : '';
        if (err) { draw(); return; }
        busy = true; draw();
        try { await setNewPassword(opts.recovery, pw); (opts.onDone || (() => location.reload()))(); }
        catch (x) {
          busy = false;
          err = x.code === 'same_password' ? 'Uusi salasana ei voi olla sama kuin vanha.' : x.code === 'weak_password' ? 'Salasana on liian heikko. Valitse pidempi salasana.'
            : x.status === 401 || x.status === 403 ? 'Linkki on vanhentunut. Pyydä uusi linkki kohdasta "Unohditko salasanasi?".' : 'Salasanan tallennus ei onnistunut: ' + x.message;
          if (x.status === 401 || x.status === 403) { opts.recovery = null; mode = 'login'; }
          draw();
        }
      });
      const ni = nf.querySelector('input[name=password]'); if (ni && !busy) ni.focus();
    }
    if (lf) {
      lf.addEventListener('submit', async e => {
        e.preventDefault();
        const fd = new FormData(lf), login = String(fd.get('login') || '').trim(), pw = String(fd.get('password') || '');
        v.login = login;
        if (!login || !pw) { err = 'Anna sähköposti tai nimimerkki ja salasana.'; draw(); return; }
        busy = true; err = ''; draw();
        try { await signIn(login, pw); (opts.onDone || (() => location.reload()))(); }
        catch (x) { busy = false; err = x.friendly ? x.message : /invalid/i.test(x.message) ? 'Väärä nimimerkki, sähköposti tai salasana.' : /confirm/i.test(x.message) ? 'Sähköpostia ei ole vahvistettu.' : /rate|many/i.test(x.message) ? 'Liian monta yritystä. Odota hetki.' : 'Kirjautuminen ei onnistunut: ' + x.message; draw(); }
      });
      const first = lf.querySelector(v.login ? 'input[name=password]' : 'input[name=login]'); if (first && !busy) first.focus();
    }
    if (rf) {
      rf.addEventListener('submit', async e => {
        e.preventDefault();
        const fd = new FormData(rf);
        v.email = String(fd.get('email') || '').trim(); v.nick = String(fd.get('nick') || '').trim(); v.consent = !!fd.get('consent');
        const pw = String(fd.get('password') || ''), pw2 = String(fd.get('password2') || '');
        err = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email) ? 'Tarkista sähköpostiosoite.'
          : !NICK_RE.test(v.nick) ? 'Nimimerkissä pitää olla 3–20 merkkiä: kirjaimia, numeroita ja _ . -'
          : pw.length < 8 ? 'Salasanassa pitää olla vähintään 8 merkkiä.'
          : pw !== pw2 ? 'Salasanat eivät täsmää.'
          : !v.consent ? 'Hyväksy käyttöehdot jatkaaksesi.' : keepRef(rf);   /* the code is used after the first sign-in */
        if (err) { draw(); return; }
        busy = true; draw();
        try { const r = await checkNickname(v.nick); if (r) { busy = false; err = r; nickMsg = r; draw(); return; } }
        catch (x) { busy = false; err = 'Nimimerkin tarkistus ei onnistunut. Yritä hetken päästä uudelleen.'; draw(); return; }
        if (!REGISTER_OPEN) { busy = false; mode = 'done'; draw(); return; }
        busy = true; draw();
        try {
          const j = await signUp(v.email, pw, v.nick);
          if (j.access_token) { saveSession(keep(j)); await loadProfile().catch(() => null); (opts.onDone || (() => location.reload()))(); return; }
          /* an address that already has an account gets a look-alike answer with no identities (no e-mail is sent) */
          if (j.identities && !j.identities.length) { busy = false; err = 'Tällä sähköpostilla on jo tunnus. Kirjaudu sisään tai palauta salasana.'; draw(); return; }
          busy = false; mode = 'done'; draw();
        } catch (x) {
          busy = false;
          err = /already|registered|exists/i.test(x.message) ? 'Tällä sähköpostilla on jo tunnus. Kirjaudu sisään tai palauta salasana.'
            : /weak|password/i.test(x.message) ? 'Salasana on liian heikko. Valitse pidempi salasana.'
            : /not allowed|disabled/i.test(x.message) ? 'Rekisteröityminen ei ole juuri nyt auki.'
            : x.status === 429 || /rate|seconds|many/i.test(x.message) ? 'Liian monta yritystä. Odota hetki ja yritä uudelleen.'
            : /email/i.test(x.message) ? 'Tarkista sähköpostiosoite.' : 'Tunnuksen luonti ei onnistunut: ' + x.message;
          draw();
        }
      });
      const first = rf.querySelector(v.email ? 'input[name=nick]' : 'input[name=email]'); if (first && !busy) first.focus();
    }
  };
  draw();
  if (providersOn == null) loadProviders().then(() => { if (root.isConnected && !busy) { const lv = root.querySelector('input[name=login]'); if (lv) v.login = lv.value; draw(); } });
};
/* guest: with { guest: true } (a/app.js) a visitor who is not signed in sees the home page as a guest (OP.GUEST) instead
   of the sign-in screen, so the AdSense crawler and new visitors see what Eduvia is (2026-12-12); every other action asks
   them to sign in. An invite or duel link (?ref= / ?join=, or a duel code waiting) and ?login= (the sign-in expired) still open the sign-in screen. */
const gate = (o = {}) => {
  if (!SB) return true;            /* no backend configured: run as the local demo */
  const root = document.getElementById('app');
  const cb = completeOAuth();
  if (cb) {                        /* back from Google / Microsoft */
    root.innerHTML = `<div class="auth-wrap"><div class="auth-card"><div class="auth-brand">${LOGO}<span>Eduvia</span></div><h1>Kirjaudutaan…</h1></div></div>`;
    cb.then(r => { if (r.ok) location.reload(); else loginScreen(root, r.recovery ? { recovery: r.recovery } : { error: r.error }); });
    return false;
  }
  if (session) {
    /* a new Google / Microsoft account picks its nickname once before the app opens */
    const pr = ls.get(profKey(session.id));
    if (pr && pr.nick_chosen === false) { loginScreen(root, { pick: true }); return false; }
    return true;
  }
  if (o.guest && !pendingJoin() && !pendingClass(30 * 60e3) && !/[?&](ref|join|login)=/.test(location.search)) { OP.GUEST = true; return true; }
  loginScreen(root);
  return false;
};

OP.auth = { get session() { return session; }, token, rest, rpc, essayCheck, signIn, signOut, loadProfile, sync, gate, loginScreen, push, sendFeedback, sendReport, GRANT_TXT, nickInfo, setNickname, chooseNickname, redeem, redeemPending, myReferrals, storedRef, pendingJoin, takeJoin, takeClass, NICK_PRICE, completeOAuth };
})();
