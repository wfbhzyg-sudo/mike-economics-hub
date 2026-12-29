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
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const [width,height] of [[1440,900],[834,1194],[390,844]]){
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
     await page.waitForTimeout(60);
     await layout();
   };
   const go=(key,value='')=>tap('classroom','[data-key="'+key+'-'+value+'"]');
   const pos=async()=> (await (await widget('classroom','.primary')).boundingBox()).y;
   const at=async id=>{
     await page.waitForFunction(id=>location.hash==='#'+id&&document.querySelector('[aria-current="location"]')?.dataset.navLink===id,id);
     assert((await page.locator('#'+id).boundingBox()).y>=(await page.locator('header').boundingBox()).height-1);
   };
   const replay=async(price,choice)=>{
     const dialog=page.locator('dialog.replay');
     const click=async sel=>width<1000?await page.locator(sel).tap():await page.locator(sel).click();
     await click('.watch');
     const count=choice?10:8;
     for(let step=0;step<count;step++){
       await page.waitForFunction(()=>[...document.querySelectorAll('.frames img')].every(img=>img.complete&&img.naturalWidth));
       const images=await dialog.locator('img').evaluateAll(imgs=>imgs.map(img=>{
         const r=img.getBoundingClientRect(),f=img.closest('.frames').getBoundingClientRect();
         return [img.src.split('/').pop(),r.width,r.height,r.left-f.left,f.right-r.right,r.top-f.top,f.bottom-r.bottom];
       }));
       assert(images.length>0&&images.every(i=>i[1]>80&&i[2]>90&&i.slice(3).every(n=>n>=-1)),JSON.stringify({step,width,images}));
       assert(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth&&d.scrollHeight<=d.clientHeight));
       if([3,5,6,8,9].includes(step))assert(images.at(-1)[0].startsWith(price+'ABC'[choice]+'-'));
       if(price===24&&[1,3,5,8,9].includes(step))await snap('replay-'+step);
       if(step===1||step===8){
         await click('.device:last-child');assert(await dialog.locator('[data-zoom]').count());
         await click('.device:last-child');assert.equal(await dialog.locator('[data-zoom]').count(),0);
       }
       await click('[data-next]');
     }
     await dialog.waitFor({state:'hidden'});
   };
   const initial=await pos();
   assert(initial<height-40);
   await snap('start');await layout();
   for(const [price,choice,result] of [[24,2,'28'],[22,1,'24'],[26,0,'32']]){
     await go('price',price);
     for(let n=1;n<=6;n++){
       if(n===4){
         assert(await (await widget('classroom','.primary')).isDisabled());
         assert.match(await text('classroom','.remote-page'),/27/);
         await go('vote',choice);
         assert.match(await text('classroom','.remote-page'),/28/);
       }
       await go('next');
       const now=await pos();
       assert(Math.abs(now-initial)<2,JSON.stringify({width,engine,n,now,initial}));
       if(n===2){
         assert.match(await text('classroom','h2'),new RegExp(price));
         await go('back');await go('next');
       }
       if(n===3 && price===24)await snap('vote');
       if(n===5){
         const counts=await page.evaluate(()=>[...testRoots.get('classroom').querySelectorAll('.vote-chart strong')].map(el=>parseInt(el.textContent)));
         assert.deepEqual(counts,[16,3,8].map((v,i)=>v+Number(i===choice)));
         if(price===24)await snap('bars');
       }
     }
     assert.match(await text('classroom','h2'),new RegExp(result));
     if(!file){
       await replay(price,choice);
       assert.match(await text('classroom','h2'),new RegExp(result));
       await tap('classroom','[data-replay]');
       assert.match(await page.locator('#shot-title').innerText(),/揭晓/);
       await page.keyboard.press('Escape');
       await page.locator('dialog.replay').waitFor({state:'hidden'});
     }
     await tap('classroom','a.primary');await at('workflow');
     if(choice!==0){
       await tap('correction','.ask');
       assert.match(await text('correction','.mc-bubble'),new RegExp(price));
       await tap('correction','.ask');
       await tap('correction','[data-key="retry-1"]');
       assert.match(await text('feedback','h2'),/4/);
       await tap('correction','[data-key="retry-0"]');
       assert.match(await text('correction','.paper'),/补回 1 分/);
       assert.match(await text('feedback','.legend'),/通过 9/);
     }else assert.match(await text('correction','.paper'),/首次答对/);
     if(price===24)await snap('fixed');
     await tap('correction','.link');await at('teacher');
     assert.match(await text('feedback','h2'),/3/);
     for(const [i,name] of ['小禾','阿南','小乔','小夏'].entries()){
       await tap('feedback','[data-key="record-'+i+'"]');
       assert((await text('feedback','.detail')).includes(name));
     }
     await tap('feedback','.queue');await tap('feedback','.queue');
     await page.locator('[data-nav-link=live]').click();await at('live');
     await go('reset');
     await page.locator('.brand').click();await page.waitForTimeout(60);
   }
   await page.locator('[data-nav-link=ecosystem]').click();await at('ecosystem');
   await page.locator('[data-nav-link=live]').click();await at('live');
   await page.goBack();await at('ecosystem');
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
