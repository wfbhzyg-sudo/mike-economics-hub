// Run against scripts/ui-preview/server.mjs. Rotate the same document without
// remounting the route, so that lost selection/focus cannot pass via a reload.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const engine of ['chromium','webkit']){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const [width,height] of engine==='chromium'?[[1440,900],[768,1024],[320,568]]:[[834,1194],[390,844]]){
   const touch=width!==1440,errors=[];
   const page=await b.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
   page.setDefaultTimeout(8000);
   page.on('pageerror',e=>errors.push(e.message));
   const get=s=>page.locator(s).first();
   const press=s=>touch?get(s).tap():get(s).click();
   const go=async(path,s)=>{
    await page.goto(base+path,{waitUntil:'domcontentloaded'});
    await get(s).waitFor();await page.waitForTimeout(250);
   };
   const turn=async(name,check)=>{
    for(const [w,h] of [[width,height],touch?[height,width]:[980,740],[width,height]]){
     await page.setViewportSize({width:w,height:h});await page.waitForTimeout(350);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' page overflow '+w);
     await check(w);
    }
    console.log('PASS',engine,width,name);
   };
   const equal=async(s,min=2)=>{
    const rects=await page.locator(s).evaluateAll(items=>items.filter(e=>e.offsetWidth&&e.offsetHeight).map(e=>{
     const {x,y,width,height}=e.getBoundingClientRect();
     return [x,y,width,height,e.scrollWidth-e.clientWidth];
    }));
    const label=s+' '+JSON.stringify(rects);
    assert.ok(rects.length>=min,label);
    for(const [i,[x,y,w,h,overflow]] of rects.entries()){
     assert.ok(x>=-1&&x+w<=page.viewportSize().width+1&&h>=(touch?44:34)&&overflow<=2,label);
     for(const [u,v,a,c] of rects.slice(0,i)){
      assert.ok((!s.includes('tabs')&&!s.includes('data-filter')||Math.abs(a-w)<2)&&Math.abs(c-h)<2,label);
      assert.ok(x+w<=u+1||u+a<=x+1||y+h<=v+1||v+c<=y+1,label);
     }
    }
   };
   await go('/teacher/#work/assignments','#assignment-status');
   const status=get('#assignment-status');
   assert.equal(await page.locator('#review-hub,.teacher-filters .filter-tabs').count(),0);
   assert.equal(await status.locator('option').count(),3);
   await status.selectOption('draft');
   await turn('assignment filter',async()=>{
    assert.equal(await status.inputValue(),'draft');
    assert.match(await status.locator('option:checked').textContent(),/草稿\s*\d+/);
    await get('#assignment-category').click({trial:true});
   });
   await status.selectOption('published');await status.selectOption('all');
   await go('/teacher/#work/reviews','.homework-surface:not([hidden])');
   assert.equal(await page.locator('#review-hub').count(),0);
   await turn('review navigation',async w=>{
    const surface=await get('.homework-surface').boundingBox();
    assert.ok(surface.width>w*.65,JSON.stringify(surface));
    if(await get('#teacher-list-actions a').isVisible())await equal('#teacher-list-actions a');
   });
   const requests='a[href="#work/reviews/queue/requests"]';
   if(!await get('#teacher-list-actions '+requests).isVisible())await press('[data-open-more]:visible,.phone-launch:visible');
   await press(requests+':visible');
   await page.waitForURL('**/#work/reviews/queue/requests');
   await get('#homework-main .paper').waitFor();
   await go('/teacher/#corrections','.cd:not([aria-busy])');
   await press('.cd-tabs [data-tab=all]');
   await turn('correction history',async()=>{
    await equal('.cd-tabs button');
    assert.equal(await get('.cd-tabs [data-tab=all]').getAttribute('aria-pressed'),'true');
   });
   await press('.cd-tabs [data-tab=todo]');
   await go('/teacher/#bank','#bank-build');
   await turn('bank',()=>equal('.bank-head-actions>:is(button,details,a)',3));
   await press('#bank-build');
   const total=get('.paper-builder[open] [name=total]');
   await total.fill('7');
   await turn('builder',async()=>{
    assert.equal(await total.inputValue(),'7');
    await get('.paper-builder[open] button[type=submit]').click({trial:true});
    await get('.paper-builder[open] [data-close]').click({trial:true});
   });
   await press('.paper-builder[open] [data-close]');
   await go('/homework/#assignments','.v2-toolbar [data-filter=done]');
   await press('.v2-toolbar [data-filter=done]');
   await turn('student queues',async()=>{
    await equal('.v2-toolbar [data-filter]',3);
    assert.equal(await get('[data-filter=done]').getAttribute('aria-pressed'),'true');
   });
   await go('/homework/#mistakes','[data-upload-corrections]');
   await press('[data-upload-corrections]');await press('[data-whole-paper]');
   await turn('upload detail',async()=>{
    await equal('.cb-dialog[open] footer button');
    await get('.cb-dialog[open] [data-start]').click({trial:true});
   });
   await press('.cb-dialog footer .secondary');await press('.cb-dialog [data-close]');
   assert.ok(await get('[data-upload-corrections]').evaluate(e=>e===document.activeElement));
   await go('/homework/#library/micro-unit-2/2.1/slides','.lib-interactive-frame');
   if(width===390)await page.setViewportSize({width:932,height:430});
   await page.waitForTimeout(380);
   const links=page.locator('.lib-content > .v2-review a');
   assert.equal(await links.count(),2);
   await equal('.lib-content > .v2-review a');
   for(const link of await links.all()){
    await link.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
    if(touch)await link.tap({trial:true});else await link.click({trial:true});
   }
   console.log('PASS',engine,page.viewportSize().width,'related actions below slides');
   assert.deepEqual(errors,[]);
   await page.close();
  }
 }finally{await b.close()}
}
