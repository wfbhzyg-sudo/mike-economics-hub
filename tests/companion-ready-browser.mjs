// Offline launch, connection lifecycle and touch checks against the actual module.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
for(const engine of ['chromium','webkit']){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try {
 for(const student of [false,true]){
  const entry=student?'/homework/':'/';
  const mode=student?'data-ui-mode="tablet"':'data-unified-login="true"';
  const p=await b.newPage({viewport:student?{width:834,height:1194}:{width:390,height:844},isMobile:true,hasTouch:true});
  p.setDefaultTimeout(4000);
  const requests=[],errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
   window.channels=[];
   window.EventSource=class extends EventTarget{
    constructor(url){super();this.url=url;window.channels.push(this)}
    close(){this.closed=true}
    send(type,data){this.dispatchEvent(new MessageEvent(type,{data:JSON.stringify(data)}))}
   };
  });
  let slow=false,block=false;const unblock=Promise.withResolvers();
  await p.route('**/*',async route=>{
   const path=new URL(route.request().url()).pathname;
   requests.push(path);
   if(path===entry)return route.fulfill({contentType:'text/html',body:'<!doctype html><html ' + mode + '><meta name="viewport" content="width=device-width, initial-scale=1"><body><main>Reader</main><script type="module" src="/companion.js"></script></body></html>'});
   if(['/companion.js','/assets/notebook/viewport.js','/companion.css','/assets/mike-pixel.png'].includes(path))return route.fulfill({path:new URL('..'+path,import.meta.url).pathname});
   if(path.endsWith('/position'))return route.fulfill({json:{profile:{student:true,equipped:0}}});
   if(path.endsWith('/exam-policy')){
    if(slow)await unblock.promise;
    return route.fulfill({json:{student:true,scopes:block?[{course:'micro'}]:[]}});
   }
   return route.fulfill({json:{}});
  });
  await p.goto('http://reader.test'+entry);
  const btn=p.locator('#mike-companion .mike-launcher');
  await p.waitForFunction(()=>window.channels.length>0);
  assert(await p.evaluate(()=>window.channels[0].url.endsWith('/exam-watch')));
  assert(!requests.some(x=>x.endsWith('/exam-policy')),'subscribe before the first verdict');
  await p.waitForFunction(()=>!document.querySelector('#mike-companion').style.visibility);
  assert.equal(await btn.isVisible(),false,'never expose a launcher pending the first policy');
  const send=(type,scopes=[])=>p.evaluate(([type,scopes])=>window.channels.at(-1).send(type,{student:true,scopes}),[type,scopes]);
  await send('policy',[{course:'micro'}]);assert.equal(await btn.isVisible(),false);
  await send('change');await btn.waitFor();
  assert.equal(requests.filter(x=>x.endsWith('/exam-policy')).length,1);
  await p.evaluate(()=>dispatchEvent(new Event('pagehide')));
  assert(await p.evaluate(()=>window.channels.every(x=>x.closed)));
  assert.equal(await btn.isVisible(),false);
  await p.evaluate(()=>dispatchEvent(new Event('pageshow')));
  await p.waitForFunction(()=>window.channels.length===2);
  await p.evaluate(()=>window.channels[0].send('policy',{student:true,scopes:[]}));
  assert.equal(await btn.isVisible(),false);
  slow=true;await send('change');await send('policy');
  assert.equal(await btn.isVisible(),false,'stale stream bootstrap must not unlock');
  unblock.resolve();await btn.waitFor();
  await p.evaluate(()=>dispatchEvent(new Event('offline')));
  assert.equal(await btn.isVisible(),false);
  await p.evaluate(()=>dispatchEvent(new Event('online')));
  await p.waitForFunction(()=>window.channels.length===3);
  await send('policy');await btn.waitFor();
  await p.evaluate(()=>dispatchEvent(new Event('mike:signing-out')));
  assert.equal(await btn.isVisible(),false);
  assert(await p.evaluate(()=>window.channels.every(x=>x.closed)));
  // A slow snapshot falls back to the legacy stream. It sends an initial
  // change: never expose an intermediate allow before that first check.
  slow=false;
  const reads=()=>requests.filter(x=>x.endsWith('/exam-policy')).length;
  const before=reads();
  await p.reload();
  await p.waitForFunction(()=>window.channels.length===1);
  assert.equal(await btn.isVisible(),false);
  await p.waitForFunction(()=>window.channels.length===2);
  assert(await p.evaluate(()=>window.channels[0].closed&&window.channels[1].url.endsWith('/exam-events')));
  assert.equal(reads(),before,'no preliminary unlock before legacy subscription');
  assert.equal(await btn.isVisible(),false);
  await send('change');
  await btn.waitFor();
  assert.equal(reads(),before+1);
  await p.evaluate(()=>window.channels[0].send('policy',{student:true,scopes:[{}]}));
  assert.equal(await btn.isVisible(),true);
  block=true;await send('change');
  await p.waitForFunction(()=>window.mikeExam.scopes?.length===1);
  assert.equal(await btn.isVisible(),false);
  block=false;
  assert.equal(reads(),before+2,'never discard a later invalidation');
  // Neither channel sends data. A fresh HTTP response is still required.
  await p.reload();
  await p.waitForFunction(()=>window.channels.length===2);
  await btn.waitFor();assert.equal(reads(),before+3);
  // Both streams fail outright. Fall back once without a reconnect loop.
  await p.reload();
  await p.waitForFunction(()=>window.channels.length===1);
  await p.evaluate(()=>{window.channels[0].onerror();window.channels[1].onerror();});
  await btn.waitFor();assert.equal(reads(),before+4);
  assert(await p.evaluate(()=>window.channels.length===2&&window.channels.every(x=>x.closed)));
  assert.deepEqual(errors,[]);
  await p.close();
  console.log('PASS',engine,entry,'first exam policy, late snapshot, BFCache, offline and sign-out');
 }
 }finally{await b.close()}
}
const data=await readFile(new URL('../assets/mike-pixel.png',import.meta.url));
assert(data.length<65536 && data.readUInt32BE(16)>=168);
