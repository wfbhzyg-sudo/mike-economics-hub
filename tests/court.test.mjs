import {test} from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {once} from 'node:events';
import {courtBridge} from '../auth/court.mjs';

test('court: session-bound form and single-use server redemption', async t => {
  let now = Date.now();
  const student = {id:'example-id', role:'student', expires_at:new Date(now+120000)};
  let actor = student;
  const auth = {
    session:async()=>actor, csrf:()=> 'fake-csrf',
    redirect:res=>res.writeHead(303,{Location:'/'}).end(),
  };
  const handle = courtBridge(auth, {now:()=>now});
  const server = http.createServer((req,res)=>handle(req,res,req.url)).listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(()=>server.close());
  const origin=auth.portalOrigin='http://127.0.0.1:'+server.address().port;
  const issue=(csrf='fake-csrf',source=origin)=>fetch(origin+'/enter/nebs-court',{
    method:'POST',redirect:'manual',headers:{origin:source},body:new URLSearchParams({csrf})
  });
  const redeem=(code,headers={})=>fetch(origin+'/api/nebs-court/redeem',{
    method:'POST',headers:{'content-type':'application/json',...headers},body:JSON.stringify({code})
  });
  const grant=async()=>{
    const response=await issue();
    assert.equal(response.status,200);
    assert.match(response.headers.get('cache-control'),/no-store/);
    assert.match(response.headers.get('content-security-policy'),/form-action https:\/\/nebs-court-production.up.railway.app;/);
    const html=await response.text();
    assert(!html.includes(student.id));
    assert(!html.includes('fake-csrf'));
    return html.match(/value="([\w-]{43})"/)[1];
  };
  assert.equal((await issue('wrong')).status,303);
  assert.equal((await issue('fake-csrf','https://example.org')).status,403);
  actor=null;
  assert.equal((await issue()).status,303);
  actor={...student,must_change_password:true};
  assert.equal((await issue()).status,303);
  actor={...student,role:'teacher'};
  assert.equal((await issue()).status,403);
  actor=student;
  const code=await grant();
  assert.equal((await redeem(code,{origin})).status,403);
  const results=await Promise.all([redeem(code),redeem(code)]);
  assert.deepEqual(results.map(r=>r.status).sort(),[200,401]);
  assert.deepEqual(await results.find(r=>r.ok).json(),{id:student.id,role:'student',expires:student.expires_at.getTime()});
  const expired=await grant();
  now+=30001;
  assert.equal((await redeem(expired)).status,401);
  actor={...student,expires_at:new Date(now+100)};
  const short=await grant();
  now+=101;
  assert.equal((await redeem(short)).status,401);
});
