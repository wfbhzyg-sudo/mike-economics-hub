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
   await trigger.waitFor();
   const before=await trigger.boundingBox();
   await trigger.click();
   await menu.locator('button').first().waitFor();
   await p.evaluate(()=>document.fonts.ready);
   assert.deepEqual(await trigger.boundingBox(),before);
   const check=async()=>{
    const bad=await menu.evaluate(el=>{
     const buttons=[...el.querySelectorAll('button')];
     const first=buttons[0].getBoundingClientRect();
     return buttons.filter(b=>{
      const box=b.getBoundingClientRect(),range=document.createRange();
      range.selectNodeContents(b);
      const t=range.getBoundingClientRect();
      return range.getClientRects().length!==1||t.left<box.left+4||t.right>box.right-4||
       t.top<box.top||t.bottom>box.bottom||box.height<44||Math.abs(first.width-box.width)>1||
       box.left<0||box.top<0||box.right>innerWidth||box.bottom>innerHeight||
       !b.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2));
     }).map(b=>b.textContent);
    });
    assert.deepEqual(bad,[],engine+' '+width+'×'+height+' '+bad);
   };
   await check();
   if(width===390||width===834){
    await p.setViewportSize({width:height,height:width});
    await p.waitForTimeout(350);
    await check();
   }
   await trigger.click();
   await menu.locator('button').first().waitFor({state:'hidden'});
   await trigger.click();
   await menu.getByRole('button',{name:'讲这道题',exact:true}).click();
   await p.waitForURL('**/classroom?*');
   assert.equal(new URL(p.url()).searchParams.get('preview'),'1');
   assert.equal(await p.evaluate(()=>JSON.parse(sessionStorage.getItem('live-pending')).ref.key),'k1');
   console.log(engine,width,height,'passed');
   await p.close();
  }
 }finally{await browser.close();}
}
