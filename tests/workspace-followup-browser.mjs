// Run only against scripts/ui-preview/server.mjs. Never submit classroom data.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const [width,height] of [[390,844],[820,1180],[1366,768]]){
   const touch=width<1000;
   const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   p.setDefaultTimeout(8000);
   const first=s=>p.locator(s).first();
   const hit=async s=>{const el=first(s);await el.waitFor();await el.scrollIntoViewIfNeeded();await p.waitForTimeout(240);await (touch?el.tap():el.click());};
   async function dismiss(trigger,menu,close){
    await hit(trigger);
    await first(menu).waitFor();
    if(touch){
     for(const [w,h] of [[height,width],[width,height]]){
      await p.setViewportSize({width:w,height:h});await p.waitForTimeout(310);
      const r=await first(menu).boundingBox();
      assert(r&&r.x>=-1&&r.y>=-1&&r.x+r.width<=w+1&&r.y+r.height<=h+1,menu+' '+w);
     }
    }
    if(close)await hit(close);else await p.keyboard.press('Escape');
    await first(menu).waitFor({state:'hidden'});
    await first(trigger+':focus').waitFor();
   }
   try{
    await p.goto(base+'/homework/#assignments');
    if(width===390)await dismiss('[popovertarget=v2-filters]','#v2-filters:popover-open');
    await p.goto(base+'/homework/#grades');
    const points=p.locator('.v2-plot button');await points.first().waitFor();await p.waitForTimeout(350);
    assert(await points.evaluateAll(nodes=>nodes.every((n,i)=>{
     const b=n.getBoundingClientRect();
     return n.offsetWidth>=44&&n.offsetHeight>=44&&b.width>=43.99&&b.height>=43.99&&(!i||nodes[i-1].getBoundingClientRect().right<=b.left+0.5);
    })));
    await p.goto(base+'/teacher/#library/micro-unit-2/2.1');
    await dismiss('[data-release]:visible','.lib-dialog[open]','.lib-dialog [data-close]');
    await p.goto(base+'/teacher/#lecture');
    await dismiss('[data-action=list-tools]:visible','.ld-modal[open]');
    await dismiss('[data-action=add]:visible','.ld-modal[open]');
    await p.route('**/api/homework/lecture-desk/**',r=>r.fulfill({json:{count:0,active:'l0',revision:1,lists:[{id:'l0',name:'QA',items:[]}]}}));
    await p.reload();
    const add=first('.ld-empty [data-action=add]');
    await add.waitFor();
    await add.scrollIntoViewIfNeeded();
    await p.waitForTimeout(350);
    assert(await add.evaluate(e=>{
     const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
     return e.offsetHeight>=44&&e.offsetWidth>=44&&[-21,0,21].every(d=>e.contains(document.elementFromPoint(x,y+d))&&e.contains(document.elementFromPoint(x+d,y)));
    }),'Empty lecture add button must have a usable 44px target');
    await dismiss('.ld-empty [data-action=add]','.ld-modal[open]');
    if(width===390){
     await p.goto(base+'/teacher/#work/assignments');
     await hit('a.work-status-cell:not(.is-empty)');
     await hit('.roster-more summary');
     await first('.roster-more[open] .actions').waitFor();
     await p.setViewportSize({width:height,height:width});
     await first('.paper-head .actions :focus').waitFor();
     await p.setViewportSize({width,height});
     await first('.roster-more summary:focus').waitFor();
     await p.goto(base+'/teacher/#analytics');
     await dismiss('.lo-tools-trigger','#lo-matrix-tools:popover-open');
    }
    assert.deepEqual(errors,[]);
    console.log(engine,width,'PASS');
   }finally{await p.close();}
  }
 }finally{await browser.close();}
}
