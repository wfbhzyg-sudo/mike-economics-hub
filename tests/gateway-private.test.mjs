import test from 'node:test';import assert from 'node:assert/strict';import http from 'node:http';import {spawn} from 'node:child_process';import {once} from 'node:events';
import {fileURLToPath} from 'node:url';
const gateway=fileURLToPath(new URL('../gateway.mjs',import.meta.url));
test('private gateway preserves public Host, request body, cookies and redirects over a real socket',async t=>{
 const server=http.createServer(async(req,res)=>{const chunks=[];for await(const c of req)chunks.push(c);res.writeHead(307,{Location:'https://portal.example/next','Set-Cookie':['a=1; HttpOnly','b=2; Secure']});res.end(JSON.stringify({host:req.headers.host,origin:req.headers.origin,original:req.headers['x-mike-original-host'],cookie:req.headers.cookie,body:Buffer.concat(chunks).toString(),url:req.url}));});server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>{server.closeAllConnections();server.close();});
 const reserve=http.createServer();reserve.listen(0,'127.0.0.1');await once(reserve,'listening');const port=reserve.address().port;await new Promise(r=>reserve.close(r));
 const preload=`import http from 'node:http';const original=http.request;http.request=(url,options,cb)=>original(url,{...options,port:${server.address().port},lookup:(_host,_opts,cb)=>cb(null,[{address:'127.0.0.1',family:4}])},cb);`;
 const p=spawn(process.execPath,['--import','data:text/javascript,'+encodeURIComponent(preload),gateway],{env:{...process.env,NODE_ENV:'production',PORT:String(port),GATEWAY_TARGET:'https://portal.example',GATEWAY_INTERNAL_TARGET:'http://mike-portal-homework.railway.internal:8080'},stdio:'ignore'});t.after(()=>p.kill());
 let response;for(let i=0;i<60;i++){try{response=await fetch(`http://127.0.0.1:${port}/api/save?x=1`,{method:'POST',redirect:'manual',headers:{Origin:'https://portal.example',Cookie:'saved=ok'},body:'学生答案'});break;}catch{await new Promise(r=>setTimeout(r,20));}}
 assert(response);assert.equal(response.status,307);assert.equal(response.headers.get('location'),'https://portal.example/next');assert.deepEqual(response.headers.getSetCookie(),['a=1; HttpOnly','b=2; Secure']);assert.deepEqual(await response.json(),{host:'portal.example',origin:'https://portal.example',original:`127.0.0.1:${port}`,cookie:'saved=ok',body:'学生答案',url:'/api/save?x=1'});
});
test('gateway refuses an unrelated plaintext internal destination in production',async()=>{
 const p=spawn(process.execPath,[gateway],{env:{...process.env,NODE_ENV:'production',GATEWAY_TARGET:'https://portal.example',GATEWAY_INTERNAL_TARGET:'http://mike-portal-homework.railway.internal.attacker.example:8080'},stdio:'ignore'});const [code]=await once(p,'exit');assert.notEqual(code,0);
});
