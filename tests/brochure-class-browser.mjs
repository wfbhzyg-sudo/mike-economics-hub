// Run after build:brochure. Everything except the optional offline file is served from fixtures.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const assets=Object.fromEntries([...readFileSync('unified-server.mjs','utf8').matchAll(/'(\/brochure[^']*)':'([^']+)'/g)].map(m=>m.slice(1)));
const file=process.env.BROCHURE_PREVIEW;
const deployed=process.env.BROCHURE_LIVE;
if(deployed)assert.equal(deployed,'https://econbymike.com');
for(const engine of (process.env.BROCHURE_ENGINE?[process.env.BROCHURE_ENGINE]:['chromium','webkit'])){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const [width,height] of [[834,1194],[390,844],[360,740],[1440,900],[1024,768]]){
   if(process.env.BROCHURE_WIDTH&&Number(process.env.BROCHURE_WIDTH)!==width)continue;
   const page=await browser.newPage({viewport:{width,height},hasTouch:width<1000,reducedMotion:'reduce'});
   const errors=[], requests=[];
   page.setDefaultTimeout(deployed?20000:4500);
   page.on('pageerror',e=>errors.push(e.message));
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,160))});
   // Preserve closed mode. Only the test runner can inspect the captured roots.
   await page.addInitScript(()=>{
     const attach=Element.prototype.attachShadow;
     const roots=new Map();
     Element.prototype.attachShadow=function(options){
       const r=attach.call(this,options); roots.set(this.dataset.widget,r);return r;
     };
     window.testRoots=roots;
   });
   if(deployed)page.on('request',r=>{if(r.method()!=='GET')requests.push(r.method())});
   else if(!file)await page.route('**/*',route=>{
     const path=new URL(route.request().url()).pathname;
     if(path==='/api/portal/session')return route.fulfill({json:{user:null,csrf:'fixture'}});
     const item=assets[path]||(path.startsWith('/assets/brochure/')||path==='/assets/companion/quest-mike-0.webp'?path.slice(1):null);
     if(item)return route.fulfill({path:resolve(item)});
     requests.push(path);return route.abort();
   });
   else page.on('request',r=>{if(r.url().startsWith('http'))requests.push(r.url())});
   await page.goto(deployed?deployed+'/brochure/':file?pathToFileURL(file).href:'http://localhost/brochure/');
   await page.evaluate(()=>document.fonts.ready);
   const snap=async name=>{if(process.env.BROCHURE_SHOTS)await page.screenshot({path:resolve(process.env.BROCHURE_SHOTS,engine+'-'+width+'-'+name+'.jpg'),quality:91})};
   const layout=async()=>assert.deepEqual(await page.evaluate(()=>{
     const issues=[];
     if(document.documentElement.scrollWidth>innerWidth)issues.push(document.documentElement.scrollWidth);
     for(const root of document.querySelector('dialog[open]')?[document.querySelector('dialog[open]')]:[document,...testRoots.values()]){
       const bounds=[...root.querySelectorAll('button,a,input,summary')].filter(el=>el.getClientRects().length&&!el.closest('.lp-overlay,.skip-link')).map(el=>{
         const r=el.getBoundingClientRect(),clip=el.closest('.list')?.getBoundingClientRect();
         return [el.textContent.slice(0,18),clip?{left:r.left,right:r.right,top:Math.max(clip.top,r.top),bottom:Math.min(clip.bottom,r.bottom)}:r];
       });
       for(const [i,[name,r]] of bounds.entries()){
         if(r.left<-.5||r.right>innerWidth+.5)issues.push(name);
         for(const [other,b] of bounds.slice(i+1))if(Math.min(r.right,b.right)-Math.max(r.left,b.left)>1 && Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top)>1)issues.push([name,other]);
       }
     }
     return issues;
   }),[]);
   const widget=(key,selector)=>page.evaluateHandle(([k,s])=>window.testRoots.get(k).querySelector(s),[key,selector]);
   const text=async(key,selector)=>(await widget(key,selector)).innerText();
   const tap=async(key,selector)=>{
     const el=await widget(key,selector);
     if(width<1000)await el.tap();else await el.click();
     await page.waitForTimeout(24);
     await layout();
   };
   const at=async id=>{
     await page.waitForFunction(id=>location.hash==='#'+id&&document.querySelector('[aria-current="location"]')?.dataset.navLink===id,id);
     assert((await page.locator('#'+id).boundingBox()).y>=(await page.locator('header').boundingBox()).height-1);
   };
   const ready=async(k,n)=>page.waitForFunction(([k,n])=>{
     const root=testRoots.get(k);
     return root.querySelector('.count').innerText.startsWith(n+' / ')&&
       root.querySelector('.capture')&&!root.querySelector('[aria-busy]')&&
       [...root.querySelectorAll('.glass img')].every(img=>img.naturalWidth>0);
   },[k,n]);
   const go=async id=>{
     await page.locator('[data-nav-link='+id+']').click();
     await at(id);
   };
   const frame=async k=>page.evaluate(k=>[...testRoots.get(k).querySelectorAll('.capture')].map(e=>e.dataset.file),k);
   await ready('classroom',1);
   assert.deepEqual(await frame('classroom'),['remote','first']);
   assert.equal(await page.locator('dialog,.watch').count(),0);
   assert.equal(await page.evaluate(()=>testRoots.get('exam').querySelectorAll('img').length),0);
   await layout();await snap('first');
   for(const [id,key,count] of [
    ['live','classroom',8],['workflow','correction',9],['deck','slides',5],['prep','assignment',6],
    ['grading','grading',10],['paper','paper',4],['teacher','feedback',7],['study','exam',8]
   ]){
     await go(id);
     await ready(key,1);
     const size=async()=>Math.round((await (await widget(key,'.stage')).boundingBox()).height);
     const startHeight=await size();
     await tap(key,'.capture');
     assert.equal(await (await widget(key,'.capture')).getAttribute('aria-pressed'),'true');
     assert.equal(await size(),startHeight);
     await tap(key,'.capture');
     assert.equal(await (await widget(key,'.capture')).getAttribute('aria-pressed'),'false');
     await snap(key);
     for(let n=2;n<=count;n++){
       await tap(key,'.next');
       await ready(key,n);
       assert.equal(await size(),startHeight,key+' '+n);
       if(n===count)await snap(key+'-end');
     }
     await tap(key,'.next');await ready(key,1);
     await tap(key,'.prev');await ready(key,count);
   }
   const act=(key,action,v)=>tap(key,'[data-act='+action+'][data-value="'+v+'"]');
   for(const price of (width===390?[22,24,26]:[24])){
    await go('live');
    await act('classroom','price',price);await ready('classroom',2);
    assert.equal((await frame('classroom'))[1],price+'-second');
    for(const pick of [0,1,2]){
     await go('live');
     await act('classroom','vote',pick);await ready('classroom',4);
     const branch=price+'ABC'[pick];
     assert.equal((await frame('classroom'))[1],branch+'-student');
     await go('workflow');await ready('correction',1);
     await tap('correction','.prev');await ready('correction',pick?9:4);
     assert.equal((await frame('correction'))[0],branch+(pick?'-credit':'-receipt'));
     if(!pick)continue;
     await tap('correction','summary');
     await tap('correction','[data-act=hint]');
     assert.match(await text('correction','.mc-bubble'),new RegExp(price));
     await act('correction','retry',1);
     assert.match(await text('correction','.practice'),/待订正 4/);
     await act('correction','retry',0);
     assert.match(await text('correction','.practice'),/通过 9/);
     await act('correction','record',2);
     assert.match(await text('correction','.practice'),/小乔首选/);
     await tap('correction','.queue');await tap('correction','.queue');
     await tap('correction','summary');
    }
   }
   await go('ecosystem');await go('live');await page.goBack();await at('ecosystem');
   const input=await widget('courses','input');
   for(const query of ['0455','化学','zzznotfound','']){
     await input.fill(query);
     const contents=await text('courses','.catalog');
     assert(contents.includes({'0455':'IGCSE','化学':'元素周期表',zzznotfound:'没有匹配','':'29 门'}[query]));
     await layout();
   }
   await tap('courses','[data-course=macro]');
   await tap('courses','summary');assert.match(await text('courses','.book'),/42 节/);
   assert.deepEqual(requests,[]);assert.deepEqual(errors,[]);
   console.log('PASS',deployed?'production':file?'offline':'bundle',engine,width,height);
   await page.close();
  }
 } finally {await browser.close()}
}
