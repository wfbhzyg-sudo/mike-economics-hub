// Local preview fixture, including manual device modes at mismatched viewport sizes.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  const page=await browser.newPage({viewport:{width:1199,height:800},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(6000);
  const first=s=>page.locator(s).first();
  const open=async(path,mode,selector)=>{
    await page.goto(base+'/');
    await page.evaluate(value=>localStorage.setItem('mike-ui-device-mode',value),mode);
    await page.goto(base+'/'+path);
    await first(selector).waitFor();
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator('html').getAttribute('data-ui-mode'),mode);
  };
  const resize=async(width,height=800)=>{
    await page.setViewportSize({width,height});
    await page.waitForTimeout(180);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  };
  for(const mode of ['desktop','tablet']){
    await open('teacher/#work/new',mode,'.assignment-modes');
    for(const w of [1001,1199,1200,1440]){
      await resize(w);
      const rows=await page.locator('.assignment-mode').evaluateAll(nodes=>nodes.map(n=>n.offsetTop));
      assert.equal(rows.length,5);
      assert.equal(rows[0],rows[1]);
      // Both wide layouts use two large entries above three compact ones.
      assert.equal(new Set(rows).size,2);
      assert(rows[2]>rows[1] && rows[2]===rows[3] && rows[3]===rows[4]);
      await page.locator('.assignment-mode').last().click({trial:true});
    }
  }
  // Keep the original images pending while the teacher selects questions.
  let release;
  const blocked=new Promise(resolve=>{release=resolve;});
  const images='**/api/homework/files/**';
  await page.route(images,async r=>{await blocked;await r.continue();});
  await open('teacher/#bank','desktop','#bank-build');
  const loaded=page.locator('#bank-list img[src]');
  await loaded.first().waitFor({state:'attached'});
  assert.equal(await loaded.count(),2);
  const original=await loaded.first().elementHandle();
  const empty=async expected=>{
    assert.equal(await first('.bank-workspace-layout').getAttribute('data-cart-empty'),String(expected));
    assert.equal(await first('#bank-cart').isVisible(),!expected);
  };
  await empty(true);
  for(const [sel,disabled] of [['[data-bank-pick]',false],['#bank-cart [data-bank-clear]',true],['#bank-cart [data-bank-undo]',false],['#bank-cart [data-bank-remove]',true]]){
    await first(sel).click();
    assert.equal(await first('#bank-publish').isDisabled(),disabled);
    await empty(sel.endsWith('[data-bank-remove]'));
  }
  assert(await original.evaluate(img=>img.isConnected));
  assert.equal(await loaded.count(),2);
  release();
  await page.unrouteAll({behavior:'wait'});
  await resize(320,568);
  await first('#bank-filter-anchor .ui-filter-more summary').click({trial:true});
  await open('homework/#assignments','phone','#mobile-subject');
  const gap=await page.evaluate(()=>{
    const link=document.querySelector('.v2-context a');
    const subject=document.querySelector('#mobile-subject');
    link.textContent='待订正 99 题';
    subject.selectedOptions[0].textContent='AP Comparative Government and Politics 国际课程';
    for(const el of [link,subject])el.style.setProperty('font-size','20px','important');
    return subject.getBoundingClientRect().left-link.getBoundingClientRect().right;
  });
  assert(gap>=3,'Correction and subject controls overlap at large text sizes');
  for(const selector of ['.v2-context a','#mobile-subject','#account']){
    const box=await first(selector).boundingBox();
    assert(box.x>=0&&box.x+box.width<=320&&box.width>=44&&box.height>=44,selector);
    await first(selector).click({trial:true});
  }
  await open('homework/#mistakes','phone','[data-bucket=review]');
  for(const state of ['review','verified','todo']){
    await first('[data-bucket='+state+']').click();
    const extra=first('[data-filter-more]');
    if(await extra.isVisible()&&await extra.getAttribute('aria-expanded')==='false')await extra.click();
    assert.equal(await first('#mistake-state').inputValue(),state);
    await first('#clear-mistake-filters').click();
    assert.equal(await first('#mistake-state').inputValue(),'');
  }
  await resize(1440);
  await open('homework/#mistakes/a01/q5/edit','phone','.v3-studio');
  await first('[popovertarget=v3-extra]').click();
  await first('[popovertarget=v3-note]').click();
  await first('#v3-note:popover-open').waitFor();
  for(const selector of ['.v3-studio','.correction-save-actions','#v3-note']){
    const box=await first(selector).boundingBox();
    assert(box.x>=504&&box.x+box.width<=936,selector+' '+JSON.stringify(box));
  }
  await page.keyboard.press('Escape');
  assert.deepEqual(errors,[]);
  console.log(engine,'passed');
 }finally{await browser.close();}
}
