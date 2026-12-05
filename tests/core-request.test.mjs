import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer,request} from 'node:http';
import {once} from 'node:events';
import {createCoreRequest} from '../auth/core-request.mjs';

async function fixture(t,handler){
  const server=createServer(handler);server.listen(0,'127.0.0.1');await once(server,'listening');
  t.after(()=>{server.closeAllConnections();server.close();});
  const send=createCoreRequest({request:(url,options,cb)=>request(url,{...options,lookup:(_host,_opts,cb)=>cb(null,[{address:'127.0.0.1',family:4}])},cb)});
  return {send,url:`http://econquest.railway.internal:${server.address().port}`};
}
test('private Core transport preserves public Host, Origin, cookies and exact body over a real socket',async t=>{
  const {send,url}=await fixture(t,async(req,res)=>{
    const chunks=[];for await(const chunk of req)chunks.push(chunk);
    res.writeHead(200,{'Content-Type':'application/json','Set-Cookie':['session=one; HttpOnly','csrf=two; SameSite=Strict']});
    res.end(JSON.stringify({host:req.headers.host,origin:req.headers.origin,cookie:req.headers.cookie,body:Buffer.concat(chunks).toString()}));
  });
  const response=await send(url+'/api/auth/login',{method:'POST',redirect:'manual',headers:{Host:'core.example',Origin:'https://core.example',Cookie:'old=value'},body:Buffer.from('{"name":"学生"}')});
  assert.deepEqual(await response.json(),{host:'core.example',origin:'https://core.example',cookie:'old=value',body:'{"name":"学生"}'});
  assert.deepEqual(response.headers.getSetCookie(),['session=one; HttpOnly','csrf=two; SameSite=Strict']);
});
test('class removal delivers the complete DELETE confirmation to Core',async t=>{
  const payload=Buffer.from(JSON.stringify({classId:'example-class',studentId:'example-student',confirm:true}));
  const {send,url}=await fixture(t,async(req,res)=>{
    const chunks=[];
    for await(const chunk of req)chunks.push(chunk);
    res.setHeader('Content-Type','application/json');
    res.end(JSON.stringify({method:req.method,bytes:req.headers['content-length'],body:Buffer.concat(chunks).toString()}));
  });
  const response=await send(url+'/api/teacher/students',{
    method:'DELETE',redirect:'manual',headers:{'Content-Type':'application/json'},body:payload
  });
  assert.equal(response.status,200);
  assert.deepEqual(await response.json(),{method:'DELETE',bytes:String(payload.length),body:payload.toString()});
});
test('private Core transport does not follow redirects or replay credentials',async t=>{
  let calls=0;const {send,url}=await fixture(t,(_req,res)=>{calls++;res.writeHead(307,{Location:'https://elsewhere.example'}).end();});
  const response=await send(url,{redirect:'manual'});await response.text();assert.equal(response.status,307);assert.equal(calls,1);
  await assert.rejects(send(url,{redirect:'follow'}));
});
test('private Core transport aborts stalled responses',async t=>{
  const {send,url}=await fixture(t,(_req,res)=>{res.writeHead(200);res.write('{');});
  await assert.rejects(async()=>{const response=await send(url,{redirect:'manual',signal:AbortSignal.timeout(100)});await response.json();});
});
test('public TLS and unrelated hosts retain the existing fetch behavior',async()=>{
  const calls=[];const send=createCoreRequest({request:()=>assert.fail('unexpected private request'),fetchRequest:async(...args)=>{calls.push(args);return new Response('{}');}});
  for(const url of ['https://econ.up.railway.app','http://localhost:8080','http://econquest.railway.internal.attacker.example'])await send(url,{redirect:'manual'});
  assert.equal(calls.length,3);
});
