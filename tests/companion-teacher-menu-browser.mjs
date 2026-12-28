// Run against scripts/ui-preview/server.mjs with synthetic accounts.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const [engine,width,height] of [['chromium',1440,900],['webkit',834,1194],['webkit',390,844]]){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
   const p=await b.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:width<1000});
   p.setDefaultTimeout(6500);
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/api/homework/companion**',r=>r.fulfill({json:{profile:{student:false},messages:[],mode:'learning',scopes:[]}}));
   await p.goto(origin+'/teacher/#'+(width===390?'work/new':'work/reviews/queue/requests'));
   await p.locator('#mike-companion[data-ready]').waitFor({state:'attached'});
   await p.locator('#workspace[aria-busy=false]').waitFor({state:'attached'});
   const launcher=p.locator('#mike-companion .mike-launcher');
   if(width===390){
     for(const size of [{width,height},{width:height,height:width},{width,height}]){
       await p.setViewportSize(size);
       await p.locator('#teacher-name').tap();
       const entry=p.locator('.tw-account [data-open-teacher-mike]');
       await entry.waitFor();await entry.scrollIntoViewIfNeeded();
       assert((await entry.boundingBox()).height>=44);
       await entry.tap();
       await p.locator('#mike-companion [data-action=close]').tap();
       await p.waitForFunction(()=>!document.querySelector('#mike-companion').hasAttribute('data-chat-open'));
       assert(!await launcher.isVisible());
     }
   }else{
     await launcher.waitFor();
     const group=p.locator('#teacher-secondary');
     if(!await group.evaluate(el=>el.open))await group.locator('summary').click();
     const fallback=group.locator('[data-open-teacher-mike]');
     assert.equal(await fallback.count(),1);
     assert(!await fallback.isVisible(),'Duplicate Mike in More');
     // A slow or failed companion boot must not strand the teacher.
     await p.evaluate(()=>document.documentElement.removeAttribute('data-mike-floating'));
     await fallback.waitFor();
   }
   assert.deepEqual(errors,[]);
   console.log('PASS',engine,width,'teacher menu and floating entry');
 }finally{await b.close();}
}
