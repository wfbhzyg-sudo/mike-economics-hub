// Use scripts/ui-preview/server.mjs only. The classroom navigation is intercepted.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
const sizes=[[1440,900],[1180,820],[834,1194],[768,1024],[390,844],[844,390],[320,568],[568,320]];
for(const engine of process.env.WEBKIT_EXECUTABLE_PATH?['chromium','webkit']:['chromium']){
 const browser=await pw[engine].launch({executablePath:engine==='webkit'?process.env.WEBKIT_EXECUTABLE_PATH:process.env.CHROMIUM_EXECUTABLE_PATH});
 try{
  for(const [width,height] of sizes){
   const touch=width<1200;
   const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'});
   p.setDefaultTimeout(6500);
   await p.route('**/classroom?*',r=>r.fulfill({contentType:'text/html',body:'preview'}));
   await p.goto(origin+'/teacher/#lecture');
   const menu=p.locator('.ld-question-menu'),trigger=menu.locator('summary');
   const direct=p.locator('.ld-inline-actions');
   await menu.waitFor({state:'attached'});
   const inline=()=>p.evaluate(()=>innerWidth>=900&&document.documentElement.dataset.uiMode!=='phone');
   const layout=async()=>{
    const wide=await inline();
    assert.equal(await direct.isVisible(),wide);
    assert.equal(await trigger.isVisible(),!wide);
   };
   await layout();
   if(!await inline()){
   await trigger.waitFor();
   await p.locator('[data-paper] [data-read]:not([role=status])').waitFor({state:'attached'});
   await p.evaluate(()=>document.fonts.ready);
   // A short landscape viewport may need to scroll the trigger into view before opening.
   await trigger.click({trial:true});
   const before=await trigger.boundingBox();
   await trigger.click();
   await menu.locator('button').first().waitFor();
   await p.evaluate(()=>document.fonts.ready);
   assert.deepEqual(await trigger.boundingBox(),before);
   }
   const check=async()=>{
    await layout();
    const wide=await inline();
    const bad=await (wide?direct:menu).evaluate(el=>{
     const buttons=[...el.querySelectorAll('button')];
     const first=buttons[0].getBoundingClientRect();
     return buttons.filter(b=>{
      const box=b.getBoundingClientRect(),range=document.createRange();
      range.selectNodeContents(b);
      const t=range.getBoundingClientRect();
      return range.getClientRects().length!==1||t.left<box.left+4||t.right>box.right-4||
       t.top<box.top||t.bottom>box.bottom||box.height<(el.matches('.ld-inline-actions')&&!matchMedia('(pointer:coarse)').matches?34:44)||
       (el.matches('details')&&Math.abs(first.width-box.width)>1)||
       box.left<0||box.top<0||box.right>innerWidth||box.bottom>innerHeight||
       !b.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2));
     }).map(b=>b.textContent);
    });
    assert.deepEqual(bad,[],engine+' '+width+'×'+height+' '+bad);
   };
   await check();
   if(width===390||width===834){
    await menu.locator('[data-live-queue]').focus();
    await p.setViewportSize({width:height,height:width});
    await p.waitForTimeout(350);
    await check();
   }
   if(width===834){
    assert.equal(await menu.evaluate(e=>e.open),false);
    assert.ok(await direct.locator('[data-live-queue]:focus').count());
    await p.setViewportSize({width,height});await p.waitForTimeout(250);
    assert.ok(await trigger.evaluate(e=>e===document.activeElement));
    await trigger.click();
   }
   if(!await inline()){
    await trigger.click();
    await menu.locator('button').first().waitFor({state:'hidden'});
    await trigger.click();
   }
   await p.getByRole('button',{name:'投屏预览',exact:true}).click();
   await p.waitForURL('**/classroom?*');
   assert.equal(new URL(p.url()).searchParams.get('preview'),'1');
   assert.equal(await p.evaluate(()=>JSON.parse(sessionStorage.getItem('live-pending')).ref.key),'k1');
   console.log(engine,width,height,'passed');
   await p.close();
  }
 }finally{await browser.close();}
}
