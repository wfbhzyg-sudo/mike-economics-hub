import {randomBytes} from 'node:crypto';
import {readBody} from '../homework-server/files.mjs';

const random = () => randomBytes(32).toString('base64url');

// Single Portal replica. No game data, account cookie or password in the handoff.
// Expire on restart and consume before responding, including concurrent redemptions.
export function courtBridge(auth, {game = auth.portalOrigin + '/court', now = Date.now} = {}) {
  const grants = new Map();
  const fail = (res, status) => res.writeHead(status).end();
  // A lease authorizes no school operation. Losing process state invalidates it.
  const accounts = new Map(), leases = new Map();
  function signOut(id) {
    const set = accounts.get(id);
    if (set) for (const key of set) leases.get(key)?.end();
    for (const [code, item] of grants) if (item.id === id) grants.delete(code);
  }
  function bind(id, expires) {
    const key = random(), waiting = new Set();
    const keys = accounts.get(id) || new Set();
    if (keys.size >= 24) leases.get(keys.values().next().value)?.end();
    keys.add(key);
    accounts.set(id, keys);
    function end() {
      clearTimeout(timer);
      leases.delete(key);
      keys.delete(key);
      if (!keys.size) accounts.delete(id);
      for (const finish of waiting) finish(401);
    }
    const timer = setTimeout(end, Math.min(expires - now(), 8 * 3600000));
    timer.unref();
    leases.set(key, {waiting, end, expires});
    return key;
  }
  async function handle(req, res, path) {
    res.setHeader('Cache-Control', 'private, no-store');
    if (req.method !== 'POST') return fail(res, 405);
    if (path === '/api/nebs-court/lease') {
      if (req.headers.origin || !/^application\/json\b/i.test(req.headers['content-type'] || '')) return fail(res,403);
      let input;
      try { input = JSON.parse(await readBody(req, 256)); } catch { return fail(res,400); }
      const lease = leases.get(input?.key);
      if (!lease || lease.expires <= now()) return fail(res,401);
      if (!input.wait) return fail(res,204);
      if (lease.waiting.size >= 16) return fail(res,429);
      const timer = setTimeout(() => finish(204), 20000);
      function clear() { clearTimeout(timer); lease.waiting.delete(finish); }
      function finish(status) { clear(); if (!res.destroyed) res.writeHead(status).end(); }
      lease.waiting.add(finish);
      res.once('close', clear);
      return;
    }
    if (path === '/api/nebs-court/finish') {
      // Dispose only of the temporary login used by the standalone game.
      if (req.headers.origin || req.headers['sec-fetch-site'] ||
          req.headers['x-csrf-token'] !== auth.csrf(req)) return fail(res,403);
      const user = await auth.session(req);
      if (!user?.id) return fail(res,401);
      const id = await auth.revoke(auth.token(req));
      if (id !== user.id || user.must_change_password || !['student','teacher'].includes(user.role)) return fail(res,403);
      const expires = new Date(user.expires_at).getTime();
      if (!Number.isFinite(expires) || expires <= now()) return fail(res,401);
      res.writeHead(200, {'Content-Type':'application/json'});
      return res.end(JSON.stringify({lease:bind(id,expires),expires}));
    }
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
      return res.end(JSON.stringify({id: grant.id, name: grant.name, role: 'student', expires: grant.expires, lease: bind(grant.id, grant.expires)}));
    }
    if (path !== '/enter/nebs-court') return fail(res, 404);
    const {origin, 'sec-fetch-site':site, 'content-type':type} = req.headers;
    // The dashboard's no-referrer policy may serialize the form's Origin as null.
    if ((site && site !== 'same-origin') || (origin && origin !== 'null' && origin !== auth.portalOrigin)
        || !/^application\/x-www-form-urlencoded\b/i.test(type || '')) return fail(res, 403);
    const fields = new URLSearchParams((await readBody(req, 256)).toString());
    const user = await auth.session(req);
    if (!user?.id || user.must_change_password) return auth.redirect(res, '/');
    if (user.role !== 'student') return fail(res, 403);
    if (fields.get('csrf') !== auth.csrf(req)) return auth.redirect(res, '/');

    return sendGrant(user,res);
  }
  function sendGrant(user,res) {
    res.setHeader('Cache-Control','private, no-store');
    const time = now(), expires = new Date(user.expires_at).getTime();
    if (!Number.isFinite(expires) || expires <= time) return auth.redirect(res, '/');
    if (grants.size >= 4096) return fail(res, 503);
    const code = random(), nonce = random();
    grants.set(code, {id: user.id, name:user.name, until: Math.min(time + 30000, expires), expires});
    setTimeout(() => grants.delete(code), 30000).unref();
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Referrer-Policy': 'origin',
      'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; form-action ${new URL(game).origin}; frame-ancestors 'none'; base-uri 'none'`,
    });
    res.end(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>正在进入 NEBS 小法庭</title>
      <form method="post" action="${game}/sso/portal" autocomplete="off"><input type="hidden" name="code" value="${code}"><noscript><button>进入 NEBS 小法庭</button></noscript></form>
      <script nonce="${nonce}">document.forms[0].submit()</script></html>`);
  };
  return Object.assign(handle, {signOut, async enter(req,res){
    if(!auth.token(req))return false;
    const user=await auth.session(req);
    if(!user?.id||user.role!=='student'||user.must_change_password)return false;
    sendGrant(user,res);
    return true;
  }});
}
