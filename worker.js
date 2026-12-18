/* FanSight · proxy CORS (Cloudflare Worker)
   Va chercher pour l'app les flux RSS des médias, la liste des clubs d'ESPN et le texte des articles,
   puis les renvoie avec l'autorisation CORS. Usage : GET /?url=<adresse encodée>
   - Liste fermée de sites (SITES) : tout le reste est refusé (403).
   - Réservé aux pages de l'app (ORIGINS) et, pour les tests, à localhost.
   - Cache Cloudflare : flux 5 min, clubs ESPN 24 h, articles 1 h. Rien n'est enregistré. */

const ORIGINS = ['https://yancey15793-sys.github.io'];
const SITES = ['lequipe.fr', 'bfmtv.com', 'bbci.co.uk', 'bbc.co.uk', 'bbc.com', 'theguardian.com', 'basketusa.com', 'basketsession.com', 'footmercato.net', 'nytimes.com', 'espn.com'];
const UA = 'Mozilla/5.0 (compatible; FanSight/0.3; lecteur RSS)';
const MAX_URL = 2048;

const allowedOrigin = o => ORIGINS.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
const allowedHost = h => SITES.some(s => h === s || h.endsWith('.' + s));

function ttlFor(u) {
  if (u.hostname === 'site.api.espn.com' && /\/teams$/.test(u.pathname)) return 86400; // liste des clubs
  if (/rss|feed|\.xml$|\/atom/i.test(u.pathname + u.search)) return 300;                // flux
  return 3600;                                                                          // articles
}

function cors(origin, extra = {}) {
  return Object.assign({
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  }, extra);
}
const fail = (status, msg, origin) => new Response(msg, { status, headers: cors(origin || 'null', { 'Content-Type': 'text/plain; charset=utf-8' }) });

export default {
  async fetch(request) {
    const origin = request.headers.get('Origin') || '';
    if (!allowedOrigin(origin)) return fail(403, 'Origine non autorisée');
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== 'GET') return fail(405, 'Méthode non autorisée', origin);

    const raw = new URL(request.url).searchParams.get('url') || '';
    if (!raw || raw.length > MAX_URL) return fail(400, 'Paramètre url manquant', origin);
    let target;
    try { target = new URL(raw); } catch (e) { return fail(400, 'Adresse invalide', origin); }
    if (target.protocol !== 'https:' && target.protocol !== 'http:') return fail(400, 'Adresse invalide', origin);
    if (!allowedHost(target.hostname)) return fail(403, 'Site non autorisé', origin);

    const ttl = ttlFor(target);
    let res;
    // redirections suivies à la main (3 au plus) : chacune doit rester dans la liste des sites
    for (let hop = 0; ; hop++) {
      try {
        res = await fetch(target.toString(), {
          headers: { 'User-Agent': UA, 'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml, application/json, text/html;q=0.9, */*;q=0.5', 'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.7' },
          redirect: 'manual',
          cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': ttl, '404': 60, '500-599': 0 } }
        });
      } catch (e) { return fail(502, 'Source injoignable', origin); }
      const loc = res.status >= 300 && res.status < 400 && res.headers.get('Location');
      if (!loc) break;
      if (hop >= 3) return fail(502, 'Trop de redirections', origin);
      try { target = new URL(loc, target); } catch (e) { return fail(502, 'Redirection invalide', origin); }
      if (target.protocol !== 'https:' && target.protocol !== 'http:') return fail(403, 'Redirection non autorisée', origin);
      if (!allowedHost(target.hostname)) return fail(403, 'Redirection vers un site non autorisé', origin);
    }

    const h = cors(origin, { 'Cache-Control': 'public, max-age=' + Math.min(ttl, 300), 'X-Content-Type-Options': 'nosniff' });
    const ct = res.headers.get('Content-Type'); if (ct) h['Content-Type'] = ct;
    return new Response(res.body, { status: res.status, headers: h });
  }
};
