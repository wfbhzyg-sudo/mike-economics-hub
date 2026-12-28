// Run against scripts/ui-preview/server.mjs only. No assignment is submitted.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const engine of ['chromium','webkit']){
  const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{
    const page=await browser.newPage({viewport:{width:1280,height:650},reducedMotion:'reduce'});
    page.setDefaultTimeout(9000);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const first=s=>page.locator(s).first();
    const box=async s=>{
      const r=await first(s).boundingBox();
      assert(r&&Number.isFinite(r.x+r.y+r.width+r.height),s);
      return r;
    };
    const fits=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),page.url());
    const go=async(route,selector)=>{
      await page.goto(base+'/teacher/#'+route);
      await first(selector).waitFor();
      await page.waitForTimeout(400);
      assert.equal(await page.evaluate(()=>document.documentElement.dataset.uiMode),'desktop');
      await fits();
    };
    await go('guide','.guide-tile');
    assert(await page.locator('.guide-tile').evaluateAll(tiles=>tiles.every(t=>t.getBoundingClientRect().bottom<=innerHeight)));
    await page.route('**/api/homework/self-practice/tasks/topics*',r=>r.fulfill({json:{units:[{
      title:'Unit 2 · Supply and Demand',topics:[{id:'2.1',name:'Demand'}]
    }]}}));
    await go('work/new','.assignment-mode');
    assert((await box('.assignment-modes')).height<320);
    await first('.assignment-mode[href$="mock-task"]').click();
    const form='[data-mock-form]';
    await first(form+' [data-topic]').waitFor({state:'attached'});
    await first(form+' select[name=classId]').evaluate(e=>{
      e.selectedOptions[0].textContent='AP 微观经济学 · 第一学期强化班';
      e.dispatchEvent(new Event('change',{bubbles:true}));
    });
    await first(form+'[data-long-scope]').waitFor();
    for(const width of [1280,1100,1366,1440,1920]){
      await page.setViewportSize({width,height:width===1280?650:768});
      await page.waitForTimeout(160);
      const publish=await box(form+' > button');
      assert(publish.y+publish.height<=page.viewportSize().height,JSON.stringify({width,publish}));
      await first(form+' > button').click({trial:true});
      const fields=await page.locator(form+' > label > :is(select,input)').evaluateAll(els=>els.map(e=>e.getBoundingClientRect().height));
      assert(fields.length>=10&&fields.every(h=>h===36),JSON.stringify(fields));
      assert((await box(form+' select[name=classId]')).width>340);
      await fits();
    }
    await first(form+' [value=custom]').click();
    await first(form+' [data-topic]').click();
    assert(await first(form+' [data-topic]').isChecked());
    await page.setViewportSize({width:1366,height:768});
    await go('work/assignments','.assignment-management-row');
    await first('#mike-companion .mike-launcher').waitFor();
    await page.waitForTimeout(420);
    await first('.assignment-management-row .task-name').evaluate(a=>{
      a.textContent='AP Economics · Unit 3.1 生产成本与完全竞争市场阶段综合练习（第二次课堂补交）';
    });
    const rows=page.locator('.assignment-management-row');
    const positions=await rows.evaluateAll(els=>els.map(e=>{
      const r=e.getBoundingClientRect(),button=e.querySelector('button.primary');
      const a=button?.getBoundingClientRect();
      return {x:r.x,y:r.y,bottom:r.bottom,hit:!a||button.contains(document.elementFromPoint(a.x+a.width/2,a.y+a.height/2))};
    }));
    assert(positions[0].x!==positions[1].x&&positions[0].y===positions[1].y);
    const visible=positions.filter(r=>r.bottom<=750);
    assert(visible.length>=10&&visible.every(r=>r.hit),JSON.stringify(visible));
    await fits();
    await go('classes','.class-profile-link');
    await first('#roster-table [data-manage]').click({trial:true});
    assert.deepEqual(errors,[]);
    console.log(engine,'desktop teaching layouts passed');
  }finally{await browser.close()}
}
