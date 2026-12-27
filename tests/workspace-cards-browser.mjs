// Run with the loopback ui-preview server, on source or production assets.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const [width,height] of [[1366,768],[820,1180],[390,844],[320,568]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000,reducedMotion:'reduce'});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+new URL(r.url()).pathname);});
   p.setDefaultTimeout(6500);
   const el=s=>p.locator(s).first();
   async function go(role,hash,selector){
    await p.goto(base+'/'+role+'/#'+hash);
    await el(selector).waitFor();
    await p.evaluate(()=>document.fonts.ready);
    await p.waitForTimeout(150);
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0,hash);
   }
   await go('teacher','guide','.guide[data-stats=ready]');
   assert(await el('.guide-primary').evaluate(e=>e.offsetHeight>=44));
   await go('teacher','work/assignments','a.work-status-cell b');
   const count=el('a.work-status-cell');
   assert(await count.evaluate(e=>getComputedStyle(e.querySelector('b')).textDecorationLine.includes('underline')));
   const href=await count.getAttribute('href');
   await count.click();
   await el('#roster-rows [data-student]').waitFor();
   assert.equal(new URL(p.url()).hash,href);
   const active=el('[data-roster-filter][aria-pressed=true]');
   assert(href.includes('/'+await active.getAttribute('data-roster-filter')));
   if(width<700){
    await el('.roster-more summary').click();
    await el('.roster-more[open] a.secondary').waitFor();
    await p.setViewportSize({width:844,height:390});
    // An open compact menu also exposes .actions. Wait for the actual
    // inline layout before rotating back, not a still-visible old action.
    await el('.roster-more').waitFor({state:'detached'});
    await el('.paper-head .actions a.secondary').waitFor();
    await p.setViewportSize({width,height});
    await el('.roster-more summary').waitFor();
    assert.equal(await p.locator('.roster-more').count(),1);
    assert.equal(await p.locator('.roster-more[open]').count(),0);
   }
   await go('teacher','library/micro-unit-2/2.1/bank','.lib-preview-heading');
   assert.equal(await el('.cross-bank').getAttribute('href'),'#bank');
   const toggle=el('.batch-more summary');
   await toggle.click();
   await el('.batch-more [data-pick]').click();
   await el('[data-publish]:enabled').waitFor();
   await toggle.click();
   await el('.batch-more [data-clear]').click();
   assert(await el('[data-publish]').isDisabled());
   await toggle.click();
   await el('.batch-more [data-pick]').waitFor();
   await p.keyboard.press('Escape');
   await el('.batch-more [data-pick]').waitFor({state:'hidden'});
   assert(await toggle.evaluate(e=>e===document.activeElement));
   await go('homework','assignments','.assignment-card .work-action a');
   assert(await el('.v2-focus a').evaluate(e=>e.offsetHeight>=44));
   assert(await el('.assignment-card .work-action a').evaluate(e=>getComputedStyle(e,'::after').content.includes('›')));
   await go('homework','mistakes','.mistake-row .source-line');
   assert.match(await el('.mistake-row .source-line').innerText(),/第 \d+ 题/);
   assert.deepEqual(errors,[]);
   console.log('PASS',engine,width);
   await p.close();
  }
 }finally{await browser.close();}
}
