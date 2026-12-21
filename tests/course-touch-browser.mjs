// Run against scripts/ui-preview/server.mjs. All notes below are local fixtures.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
const note={id:'example',kind:'teacher',authorName:'Teacher',authorRole:'teacher',
  body:'测试便签内容。'.repeat(18),createdAt:new Date().toISOString()};
const counts={all:1234,teacher:112,resource:101,discovery:23,key:11,question:987};

async function check(page,role,width,height){
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/api/homework/library/board?*',route=>route.fulfill({json:{notes:[note],counts,total:1234}}));
  const first=s=>page.locator(s).first();
  const tap=s=>first(s).tap();
  const rotate=async landscape=>{
    await page.setViewportSize(landscape?{width:height,height:width}:{width,height});
    await page.waitForTimeout(280);
  };
  const targets=async scope=>{
    const result=await page.locator(scope).locator('button:visible, summary:visible, select:visible, .lib-board-attach:visible').evaluateAll(controls=>{
      const issues=[];
      for(const el of controls){
        const r=el.getBoundingClientRect();
        if(r.height<44||r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+1)
          issues.push([el.className||el.tagName,r.x,r.width,r.height]);
      }
      for(const group of document.querySelectorAll('.lib-board-kinds,.lib-board-filters,.lib-board-allfilters,.lib-pack-list,.lib-directory')){
        if(group.scrollWidth>group.clientWidth+1)issues.push([group.className,'overflow']);
      }
      if(document.documentElement.scrollWidth>innerWidth+1)issues.push('page overflow');
      return {count:controls.length,issues};
    });
    assert.ok(result.count>0,scope);
    assert.deepEqual(result.issues,[],scope+' '+JSON.stringify(result.issues));
  };
  await page.goto(base+'/'+role+'/#library/micro-unit-2/2.1/board');
  await first('[data-board-filter=teacher]').waitFor();
  await targets('.lib-board');
  await tap('[data-board-filter=resource]');
  await first('[data-board-filter=resource][aria-pressed=true]').waitFor();
  await rotate(true);
  await targets('.lib-board');
  assert.equal(await first('[data-board-filter=resource]').getAttribute('aria-pressed'),'true');
  await tap('[data-board-all]');
  await first('[data-board-allkind]').waitFor();
  await targets('dialog[open]');
  await tap('[data-board-allkind=teacher]');
  await rotate(false);
  await first('[data-board-allkind=teacher].is-on').waitFor();
  await targets('dialog[open]');
  await tap('dialog[open] [data-close]');
  await tap('[data-directory]');
  await targets('.lib-directory');
  await rotate(true);
  await targets('.lib-directory');
  await first('.lib-directory [data-unit-topic]:visible').tap({trial:true});
  await rotate(false);
  await page.keyboard.press('Escape');
  if(role==='teacher'){
    await page.goto(base+'/teacher/#library/igcse-0455-unit-2/2.1/packs');
    await first('.lib-pending-packs summary').waitFor();
    await tap('.lib-pending-packs summary');
    await targets('.lib-content [data-content]');
    await first('[data-pack]:visible').tap({trial:true});
    await tap('[data-preview-pack]:visible');
    await first('[data-back-packs]').waitFor();
    await first('.lib-preview-heading').waitFor();
    if(!await first('.lib-bank-directory').evaluate(el=>el.open))await tap('.lib-bank-directory summary');
    await targets('.lib-bank-directory');
    await tap('[data-preview]:visible');
    if(await first('[data-preview-next]').isEnabled())await tap('[data-preview-next]');
    await targets('.lib-content [data-content]');
    await rotate(true);
    await targets('.lib-content [data-content]');
    await tap('[data-back-packs]');
    await first('.lib-pack-list').waitFor();
  }
  assert.deepEqual(errors,[]);
}

for(const engine of ['chromium','webkit']){
  const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{
    for(const role of ['teacher','homework']){
      await Promise.all([[320,568],[390,844],[430,932],[834,1194]].map(async ([width,height])=>{
        const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
        page.setDefaultTimeout(8000);
        try{await check(page,role,width,height);console.log('PASS',engine,role,width,height);}
        catch(e){console.error('FAIL',engine,role,width,height);throw e;}
        finally{await page.close();}
      }));
    }
  }finally{await browser.close();}
}
