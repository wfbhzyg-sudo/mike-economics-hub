import {randomBytes} from 'node:crypto';
import {readBody} from '../homework-server/files.mjs';

const court = 'https://nebs-court-production.up.railway.app';
const random = () => randomBytes(32).toString('base64url');

// Single Portal replica. No game data, account cookie or password in the handoff.
// Expire on restart and consume before responding, including concurrent redemptions.
export function courtBridge(auth, {game = court, now = Date.now} = {}) {
  const grants = new Map();
  const fail = (res, status) => res.writeHead(status).end();
  return async (req, res, path) => {
    res.setHeader('Cache-Control', 'private, no-store');
    if (req.method !== 'POST') return fail(res, 405);
    if (path === '/api/nebs-court/redeem') {
      if (!/^application\/json\b/i.test(req.headers['content-type'] || '') || req.headers.origin)
        return fail(res, 403);
      let code;
      try { code = JSON.parse(await readBody(req, 256))?.code; }
      catch { return fail(res, 400); }
      const grant = grants.get(code);
      if (!grant) return fail(res, 401);
      grants.delete(code);
      if (grant.until <= now()) return fail(res, 401);
      res.writeHead(200, {'Content-Type':'application/json'});
      return res.end(JSON.stringify({id: grant.id, role: 'student', expires: grant.expires}));
    }
    if (path !== '/enter/nebs-court') return fail(res, 404);
    const {origin, 'sec-fetch-site':site, 'content-type':type} = req.headers;
    // The dashboard's no-referrer policy may serialize the form's Origin as null.
    if ((site && site !== 'same-origin') || (origin && origin !== 'null' && origin !== auth.portalOrigin)
        || !/^application\/x-www-form-urlencoded\b/i.test(type || '')) return fail(res, 403);
    const user = await auth.session(req);
    if (!user?.id || user.must_change_password) return auth.redirect(res, '/');
    if (user.role !== 'student') return fail(res, 403);
    const fields = new URLSearchParams((await readBody(req, 256)).toString());
    if (fields.get('csrf') !== auth.csrf(req)) return auth.redirect(res, '/');

    const time = now(), expires = new Date(user.expires_at).getTime();
    if (!Number.isFinite(expires) || expires <= time) return auth.redirect(res, '/');
    if (grants.size >= 4096) return fail(res, 503);
    const code = random(), nonce = random();
    grants.set(code, {id: user.id, until: Math.min(time + 30000, expires), expires});
    setTimeout(() => grants.delete(code), 30000).unref();
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Referrer-Policy': 'origin',
      'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; form-action ${game}; frame-ancestors 'none'; base-uri 'none'`,
    });
    res.end(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>正在进入 NEBS 小法庭</title>
      <form method="post" action="${game}/sso/portal" autocomplete="off"><input type="hidden" name="code" value="${code}"><noscript><button>进入 NEBS 小法庭</button></noscript></form>
      <script nonce="${nonce}">document.forms[0].submit()</script></html>`);
  };
}
