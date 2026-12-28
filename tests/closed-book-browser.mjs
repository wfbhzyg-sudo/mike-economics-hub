// Local PostgreSQL + Chromium. Independent cookie jars represent two devices.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {createStore} from '../homework-server/store.mjs';
import {createSelfPractice} from '../homework-server/self-practice.mjs';
import {createLibrary} from '../homework-server/library.mjs';
import {createCompanion} from '../homework-server/companion.mjs';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const url=process.env.CAPACITY_TEST_DATABASE_URL;
assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
const schema='browser_mock_'+process.pid,db=createStore(url,schema);
const student={id:'solo',name:'Student',role:'student',classIds:['qa']};
const companion=createCompanion({db}),library=createLibrary({db}),practice=createSelfPractice({db});
const pageHtml=`<!doctype html><html${process.env.READER_GATE?' data-unified-login="true"':''}><meta charset="utf-8"><main></main><script type="module" src="/companion.js"></script><script type="module">
import {mountLessonLinks} from '/homework/lesson-panel.js';
import {createSelfPracticeUI} from '/homework/self-practice.js';
const main=document.querySelector('main'), api=async(path,opts={})=>{
 const r=await fetch('/api/homework/'+path,{...opts,headers:{'Content-Type':'application/json'},body:opts.body?JSON.stringify(opts.body):undefined});
 const d=await r.json();if(!r.ok)throw Object.assign(Error(d.error),{status:r.status});return d;
};
if(location.pathname==='/read'){
 const links=mountLessonLinks(main,api);links.mount(main,{unitId:'micro-unit-1',topic:'1.1'});
}else{
 const ui=createSelfPracticeUI({main,state:{user:{id:'solo',role:'student'}},api,post:(p,b)=>api(p,{method:'POST',body:b}),put:(p,b)=>api(p,{method:'PUT',body:b}),go:r=>{location.hash=r},h:v=>String(v??''),toast:()=>{}});
 await ui.render('attempt',location.search.slice(1));
}
</script>`;
const sessions=new Set(['device-a','device-b']);
const server=http.createServer(async(req,res)=>{
  const path=new URL(req.url,'http://local').pathname;
  const json=(_,v,code=200)=>res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(v));
  try{
    if(path.startsWith('/api/homework/')){
      if(!sessions.has(req.headers.cookie?.split('=')[1]))return json(res,{},401);
      const route=path.slice('/api/homework/'.length).split('/').map(decodeURIComponent);
      const ctx={req,res,user:student,route,method:req.method,json,csrf:'fixture',body:async()=>{const chunks=[];for await(const c of req)chunks.push(c);return JSON.parse(Buffer.concat(chunks)||'{}');}};
      if(route[0]==='me')return json(res,{user:student,csrf:'fixture'});
      if(await companion(ctx)||await library.handle(ctx)||await practice.handle(ctx))return;
      return json(res,{},404);
    }
    if(path==='/read'||path==='/exam')return res.writeHead(200,{'Content-Type':'text/html'}).end(pageHtml);
    if(path==='/assets/notebook/viewport.js'||/^\/(?:homework\/[\w-]+\.js|companion\.(?:js|css))$/.test(path))return res.writeHead(200,{'Content-Type':path.endsWith('.js')?'application/javascript':'text/css'}).end(await readFile(new URL('..'+path,import.meta.url)));
    res.writeHead(404).end();
  }catch(e){if(!res.headersSent)json(res,{error:e.message},e.status||500);else res.end();}
});
let browser;
try{
  await db.init();
  await db.put('library-unit',{id:'micro-unit-1',type:'library-unit',owner:'t',topics:[{id:'1.1',name:'Demo',focus:{goal:'Test lesson'}}]});
  await db.put('library-release',{id:'release',unitId:'micro-unit-1',owner:'t',classIds:['qa']});
  await db.put('file',{id:'image',purpose:'question',mime:'image/png'});
  for(let i=0;i<20;i++)await db.put('library-question',{id:'q'+i,number:i+1,type:'choice',unitId:'micro-unit-1',topic:'1.1',options:['A','B'],answer:'A',prompt:'Demo',status:'ready',questionImages:['image'],collection:'bank'});
  const {attempt}=await practice.create(student,{clientId:'browser-local-test',course:'micro',topicIds:['1.1'],questionCount:20,timerMode:'countup'});
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const origin='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH});
  const a=await browser.newContext(),b=await browser.newContext({viewport:{width:390,height:844}});
  for(const [ctx,id] of [[a,'device-a'],[b,'device-b']])await ctx.addCookies([{name:'session',value:id,url:origin}]);
  const exam=await a.newPage(),tab=await a.newPage(),phone=await b.newPage();
  for(const p of [tab,phone]){
    await p.goto(origin+'/read');await p.locator('.lesson-link').click();
    await p.locator('[data-lesson-body] .lf-section').first().waitFor();
  }
  await exam.goto(origin+'/exam?'+attempt.id);await exam.locator('[data-choice="B"]').waitFor();
  for(const p of [tab,phone,exam])await p.waitForSelector('html[data-mock-closed]',{state:'attached'});
  for(const p of [tab,phone]){
    await p.waitForFunction(()=>document.querySelector('[data-lesson-body]')?.textContent.includes('交卷后可查看'));
    assert.equal(await p.locator('[data-lesson-body] .lf-section').count(),0);
    assert.equal((await p.request.get(origin+'/api/homework/companion')).status(),423);
  }
  await a.setOffline(true);
  await exam.locator('[data-choice="B"]').click();
  await exam.waitForFunction(()=>[...Object.keys(localStorage)].some(k=>localStorage[k].includes('"dirty":true')));
  await a.setOffline(false);
  await exam.waitForFunction(async id=>{
    const r=await fetch('/api/homework/self-practice/attempts/'+id);return Object.values((await r.json()).attempt.answers).includes('B');
  },attempt.id);
  await exam.reload();await exam.locator('[data-choice="B"][aria-checked="true"]').waitFor();
  assert.equal(await exam.locator('.lesson-link').count(),0);
  const second=await practice.create(student,{clientId:'browser-second-paper',course:'micro',topicIds:['1.1'],questionCount:20,timerMode:'countdown',timeLimitMinutes:20});
  await practice.start(student,second.attempt.id);
  // A local edit can race the other device's submission.
  await a.setOffline(true);
  await exam.locator('[data-choice="A"]').click();
  await exam.waitForFunction(()=>Object.keys(localStorage).some(k=>localStorage[k].includes('"dirty":true')));
  const early=await phone.request.post(origin+'/api/homework/self-practice/attempts/'+second.attempt.id+'/submit',{data:{}});
  assert.equal(early.status(),200);
  await a.setOffline(false);
  await exam.locator('[data-resume]').waitFor();
  assert.equal(await exam.locator('[data-choice]').count(),0);
  for(const p of [tab,phone]){
    await p.locator('[data-lesson-body] .lf-section').first().waitFor();
    assert.equal((await p.request.get(origin+'/api/homework/companion')).status(),200);
  }
  await exam.locator('[data-resume]').click();
  await exam.locator('[data-choice="A"][aria-checked="true"]').waitFor();
  await exam.waitForFunction(async id=>{
    const r=await fetch('/api/homework/self-practice/attempts/'+id);
    return Object.values((await r.json()).attempt.answers).includes('A');
  },attempt.id);
  for(const p of [tab,phone,exam])await p.waitForSelector('html[data-mock-closed]',{state:'attached'});
  assert.equal((await phone.request.get(origin+'/api/homework/companion')).status(),423);
  const reply=await exam.request.post(origin+'/api/homework/self-practice/attempts/'+attempt.id+'/submit',{data:{}});
  assert.equal(reply.status(),200);
  for(const p of [tab,phone]){
    await p.locator('[data-lesson-body] .lf-section').first().waitFor();
    assert.equal(await p.locator('html[data-mock-closed]').count(),0);
    assert.equal((await p.request.get(origin+'/api/homework/companion')).status(),200);
  }
  console.log('PASS same-tab and independent mobile session, open lessons withdrawn/restored, AI, offline editing, reconnect, reload and submit');
}finally{
  await browser?.close();server.closeAllConnections();await new Promise(r=>server.close(r));
  await db.query('DROP SCHEMA IF EXISTS '+schema+' CASCADE');await db.pool.end();
}
