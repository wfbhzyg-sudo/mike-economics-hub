import http from 'node:http';
import { isIP } from 'node:net';

// Keep the game on its own service and volume. Only game routes cross this boundary.
const destination = new URL('http://nebs-court.railway.internal:8080');
const gameOrigin = 'https://nebs-court-production.up.railway.app';
const cookieName = '__Secure-nebs-court';
const reads = new Set([
  '/',
  '/guest',
  '/login.js',
  '/api/state',
  '/api/watch',
  '/api/check',
  '/api/board',
]);
const writes = new Set(['/sso/portal', '/api/login', '/api/name', '/api/action', '/api/logout']);
const responseHeaders = [
  'cache-control',
  'content-type',
  'content-length',
  'content-encoding',
  'content-range',
  'accept-ranges',
  'etag',
  'last-modified',
  'vary',
  'content-security-policy',
  'referrer-policy',
  'retry-after',
];

export async function routeCourt(req, res, url, auth, target = destination) {
  const fail = (status) => res.writeHead(status, { 'Cache-Control': 'no-store' }).end();
  if (url.pathname === '/court') return auth.redirect(res, '/court/');
  if (!url.pathname.startsWith('/court/')) return fail(404);
  const path = url.pathname.slice(6);
  const asset =
    /^\/assets\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.(?:js|css|webp|svg|json|mp3|png)$/.test(path);
  const post = req.method === 'POST';
  if (post ? !writes.has(path) : !['GET', 'HEAD'].includes(req.method) || (!asset && !reads.has(path)))
    return fail(404);
  if (post && req.headers.origin !== auth.portalOrigin) return fail(403);
  const token = req.headers.cookie?.match(/(?:^|;\s*)__Secure-nebs-court=([a-f0-9]{64})(?=;|$)/)?.[1];
  if (
    req.method === 'GET' &&
    path === '/' &&
    !token &&
    !url.searchParams.has('login') &&
    (await auth.enterCourt.enter(req, res))
  )
    return;

  const headers = {};
  for (const h of [
    'accept',
    'accept-encoding',
    'if-none-match',
    'if-modified-since',
    'range',
    'if-range',
    'x-court-player',
  ])
    if (req.headers[h]) headers[h] = req.headers[h];
  if (!asset && path !== '/guest' && token) headers.cookie = '__Host-court=' + token;
  if (post) {
    // Validate the canonical origin here before adapting the direct game contract.
    headers.origin = path === '/sso/portal' ? auth.portalOrigin : gameOrigin;
    headers['content-type'] = req.headers['content-type'] || '';
    if (req.headers['content-length']) headers['content-length'] = req.headers['content-length'];
    if (isIP(req.headers['x-real-ip'])) headers['x-real-ip'] = req.headers['x-real-ip'];
  }
  const upstream = http.request(
    { hostname: target.hostname, port: target.port, method: req.method, path, headers, timeout: 35000 },
    (reply) => {
      const out = {};
      for (const h of responseHeaders) if (reply.headers[h] !== undefined) out[h] = reply.headers[h];
      // Never expose the Portal cookie to the game, or let its upstream set Portal cookies.
      if (post && ['/api/login', '/api/logout', '/sso/portal'].includes(path)) {
        const v = reply.headers['set-cookie']
          ?.find((c) => c.startsWith('__Host-court='))
          ?.match(/^__Host-court=([a-f0-9]{64}|);/)?.[1];
        if (v !== undefined)
          out['Set-Cookie'] =
            cookieName +
            '=' +
            v +
            '; Path=/court/; HttpOnly; Secure; SameSite=Strict' +
            (v ? '' : '; Max-Age=0');
      }
      if (!asset) out['Cache-Control'] = 'private, no-store';
      if (res.destroyed) {
        reply.destroy();
        return;
      }
      res.writeHead(reply.statusCode, out);
      reply.on('error', () => res.destroy());
      reply.pipe(res);
    },
  );
  upstream.on('timeout', () => upstream.destroy());
  upstream.on('error', () => {
    if (!res.destroyed && !res.headersSent) fail(502);
    else res.destroy();
  });
  req.on('aborted', () => upstream.destroy());
  res.once('close', () => {
    if (!res.writableFinished) upstream.destroy();
  });
  if (post) req.pipe(upstream);
  else upstream.end();
}
