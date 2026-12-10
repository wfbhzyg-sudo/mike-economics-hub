// Run against scripts/ui-preview/server.mjs. No account or database is needed.
import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH});
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
const key='mike:notebook:tasks-changed';
const badge=(nav,route)=>'#'+nav+' [data-nav-route="'+route+'"] .tw-nav-count';
async function waitValue(page,selector,value){
  await page.waitForFunction(([s,v])=>(document.querySelector(s)?.textContent??null)===v,[selector,value],{timeout:10000});
}
try{
 for(const [width,height,phone] of [[1440,900,false],[1024,768,false],[390,844,true]]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:phone||width===1024,reducedMotion:'reduce'});
  const errors=[],reads={reviews:0,corrections:0,questions:0,books:0};
  let release,blocked=true,grading=4,questions=2,failBooks=false;
  const gate=new Promise(r=>{release=r});
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/api/**',async route=>{
    const url=new URL(route.request().url()),path=url.pathname.split('/').pop();
    let kind,json;
    if(path==='desk-task'){kind='reviews';json={task:{grading,requests:1}};}
    else if(url.searchParams.get('summary')==='1'){
      if(path==='correction-desk'){kind='corrections';json={total:3};}
      if(path==='question-issues'){kind='questions';json={open:questions};}
      if(path==='inbox'){kind='books';json={open:1};}
    }
    if(!kind)return route.continue();
    reads[kind]++;
    if(blocked&&kind==='reviews')await gate;
    await route.fulfill({status:kind==='books'&&failBooks?503:200,json});
  });
  await page.goto(origin+'/teacher/#classes');
  const select=page.locator('#context-class');
  await select.waitFor({state:'attached'});
  const classes=await select.locator('option').evaluateAll(opts=>opts.map(o=>o.value));
  assert.ok(classes.length>=2);
  for(const id of [classes[1],classes[0]]){
    await page.locator('[data-class-view="'+id+'"]').click();
    await page.waitForFunction(v=>document.querySelector('#context-class')?.value===v,id);
  }
  await page.evaluate(()=>{location.hash='work/assignments'});
  await page.locator('.assignment-management-row').first().waitFor();
  blocked=false;release();
  const guide=badge('teacher-navigation','guide'),bank=badge('more-navigation','bank');
  await waitValue(page,guide,'11');
  for(const [nav,route,n] of [['teacher-navigation','work/reviews','5'],['teacher-navigation','corrections','3'],
    ['mobile-navigation','work/reviews','8'],['more-navigation','work/reviews','5'],['more-navigation','feedback','1'],['more-navigation','bank','2']])
    await waitValue(page,badge(nav,route),n);
  if(phone){
    await page.locator('#mobile-navigation [data-open-more]').click();
    assert.ok(await page.locator(bank).isVisible());
    await page.locator('#more-menu .sheet-close').click();
    assert.ok(await page.locator(badge('mobile-navigation','guide')).isVisible());
  }else{
    assert.equal(await page.locator('#toggle-teacher-sidebar').count(),0);
    assert.ok(await page.locator(guide).isVisible());
    const fits=await page.locator(guide).evaluate(b=>{
      const r=b.getBoundingClientRect(),a=b.parentElement.getBoundingClientRect();
      return r.width>0&&r.left>=a.left-1&&r.right<=a.right+1&&r.top>=a.top-1&&r.bottom<=a.bottom+1;
    });
    assert.ok(fits,'badge should stay inside compact rail link at '+width);
  }
  assert.deepEqual(reads,{reviews:1,corrections:1,questions:1,books:1});
  await page.evaluate(()=>{location.hash='guide'});
  await waitValue(page,'.guide-today b','5');
  assert.equal(reads.reviews,1);
  const focus='.guide-today a';
  await page.locator(focus).first().focus();
  grading=100;questions=0;failBooks=true;
  await page.evaluate(k=>window.dispatchEvent(new Event(k)),key);
  await waitValue(page,'.guide-today b','101');
  await waitValue(page,'.guide-today a:last-child b','—');
  await waitValue(page,guide,null);
  await waitValue(page,bank,null);
  assert.equal(await page.locator(badge('teacher-navigation','work/reviews')).textContent(),'99+');
  assert.equal(await page.locator(focus).first().evaluate(a=>a===document.activeElement),true);
  failBooks=false;grading=1;
  await page.evaluate(k=>window.dispatchEvent(new StorageEvent('storage',{key:k})),key);
  await waitValue(page,guide,'6');
  assert.deepEqual(errors,[]);
  console.log(width+'×'+height+' direct entry, class switches, shared counts, navigation, invalidation and recovery passed');
  await page.close();
 }
}finally{await browser.close();}
