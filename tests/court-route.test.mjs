import http from 'node:http';
import { once } from 'node:events';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routeCourt } from '../auth/court-route.mjs';

async function listen(t, fn) {
  const server = http.createServer(fn).listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  return new URL('http://127.0.0.1:' + server.address().port);
}

test('court path: forward only game cookies, methods and routes; stream assets and byte ranges', async (t) => {
  const traffic = [];
  const key = 'a'.repeat(64);
  const app = await listen(t, (req, res) => {
    traffic.push([req.url, req.headers]);
    res.setHeader('Set-Cookie', [
      'other=ignored; Path=/',
      '__Host-court=' + key + '; Path=/; Secure; HttpOnly',
    ]);
    if (req.headers.range)
      res.writeHead(206, { 'Content-Range': 'bytes 0-2/42', 'Content-Type': 'audio/mpeg' });
    res.end('abc');
  });
  const web = await listen(t, (req, res) => routeCourt(req, res, new URL(req.url, web), auth, app));
  const auth = { portalOrigin: web.origin, enterCourt: { enter: async () => false } };
  const cookie = '__Host-econquest=private; __Secure-nebs-court=' + key;
  const get = (suffix, options = {}) => fetch(new URL('/court/' + suffix, web), options);
  const login = await get('api/login', {
    method: 'POST',
    headers: { cookie, origin: web.origin, 'content-type': 'application/json' },
    body: '{}',
  });
  assert.equal(login.status, 200);
  assert.deepEqual(login.headers.getSetCookie(), [
    '__Secure-nebs-court=' + key + '; Path=/court/; HttpOnly; Secure; SameSite=Strict',
  ]);
  assert.equal(traffic[0][1].cookie, '__Host-court=' + key);
  const audio = await get('assets/music/song.mp3', { headers: { cookie, range: 'bytes=0-2' } });
  assert.equal(audio.status, 206);
  assert.equal(await audio.text(), 'abc');
  assert.equal(audio.headers.get('content-range'), 'bytes 0-2/42');
  assert.equal(audio.headers.has('set-cookie'), false);
  assert.equal(traffic[1][1].cookie, undefined);
  assert.equal(
    (await get('api/name', { method: 'POST', headers: { origin: 'https://example.org' } })).status,
    403,
  );
  assert.equal((await get('api/unknown')).status, 404);
  assert.equal((await get('assets/hidden.sqlite')).status, 404);
  assert.equal((await get('api/login')).status, 404);
  assert.equal(traffic.length, 2);
});
