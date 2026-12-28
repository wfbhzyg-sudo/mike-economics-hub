// Offline launch, connection lifecycle and touch checks against the actual module.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
for(const engine of ['chromium','webkit']){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try {
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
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
  let slow=false;const unblock=Promise.withResolvers();
  await p.route('**/*',async route=>{
   const path=new URL(route.request().url()).pathname;
   requests.push(path);
   if(path==='/')return route.fulfill({contentType:'text/html',body:'<!doctype html><html data-unified-login="true"><meta name="viewport" content="width=device-width, initial-scale=1"><body><main>Reader</main><script type="module" src="/companion.js"></script></body></html>'});
   if(['/companion.js','/assets/notebook/viewport.js','/companion.css','/assets/mike-pixel.png'].includes(path))return route.fulfill({path:new URL('..'+path,import.meta.url).pathname});
   if(path.endsWith('/position'))return route.fulfill({json:{profile:{student:true,equipped:0}}});
   if(path.endsWith('/exam-policy')){
    if(slow)await unblock.promise;
    return route.fulfill({json:{student:true,scopes:[]}});
   }
   return route.fulfill({json:{}});
  });
  await p.goto('http://reader.test/');
  const btn=p.locator('#mike-companion .mike-launcher');
  await p.waitForFunction(()=>window.channels.length>0);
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
  // The first event never arrives. The HTTP fallback must wait for
  // explicit permission and attach the legacy live channel for changes.
  await p.reload();
  await p.waitForFunction(()=>window.channels.length===1);
  assert.equal(await btn.isVisible(),false);
  await p.waitForFunction(()=>window.channels.length===2);
  assert(await p.evaluate(()=>window.channels[0].closed&&window.channels[1].url.endsWith('/exam-events')));
  await btn.waitFor();
  await p.evaluate(()=>window.channels[0].send('policy',{student:true,scopes:[{}]}));
  assert.equal(await btn.isVisible(),true);
  assert.deepEqual(errors,[]);
  console.log('PASS',engine,'first exam policy, late snapshot, BFCache, offline and sign-out');
 }finally{await b.close()}
}
const data=await readFile(new URL('../assets/mike-pixel.png',import.meta.url));
assert(data.length<65536 && data.readUInt32BE(16)>=168);
