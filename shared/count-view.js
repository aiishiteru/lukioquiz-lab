/* Anonymous page-view counter (2026-12-15, supabase/migrations/20261215140000_page_views.sql). One request per page load
   to count_view(): only the page name and the traffic source (?utm_source or the referring site's domain, never the full
   address). No user id, cookie or storage, so the count cannot be tied to a person. Runs only on eduvia.fi. */
(() => {
  const path = location.pathname, page = /^\/main\/(index\.html)?$/.test(path) ? 'app' : /^\/(index\.html)?$/.test(path) ? 'landing' : '';
  /* lab looks (main/<look>.html) share the app's script list but are not counted */
  if (!page || !/^(www\.)?eduvia\.fi$/.test(location.hostname) || !window.OP || !OP.SUPABASE) return;
  let source = new URLSearchParams(location.search).get('utm_source') || '';
  if (!source) try { source = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch (e) { /* no referrer */ }
  fetch(OP.SUPABASE.url + '/rest/v1/rpc/count_view', { method: 'POST', keepalive: true,
    headers: { 'Content-Type': 'application/json', apikey: OP.SUPABASE.key },
    body: JSON.stringify({ view_page: page, view_source: source.toLowerCase().slice(0, 60) }) }).catch(() => {});
})();
