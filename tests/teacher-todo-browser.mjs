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
  let release,blocked=true,grading=4,requests=1,corrections=3,questions=2,failBooks=false;
  const gate=new Promise(r=>{release=r});
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/api/**',async route=>{
    const url=new URL(route.request().url()),path=url.pathname.split('/').pop();
    let kind,json;
    if(path==='desk-task'){kind='reviews';json={task:{grading,requests}};}
    else if(url.searchParams.get('summary')==='1'){
      if(path==='correction-desk'){kind='corrections';json={total:corrections};}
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
    ['mobile-navigation','work/reviews','5'],['mobile-navigation','corrections','3'],['more-navigation','work/reviews','5'],['more-navigation','feedback','1'],['more-navigation','bank','2']])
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
  if(phone){
    const dock=page.locator('#mobile-navigation');
    assert.deepEqual(await dock.locator(':scope > a > span').allTextContents(),['今日','作业','批阅','订正','学情']);
    assert.equal(await dock.locator('[data-open-more]').textContent(),'全部');
    const link=id=>dock.locator('[data-nav-route="'+id+'"]');
    const refresh=()=>page.evaluate(k=>window.dispatchEvent(new Event(k)),key);
    const counts=async (r,c)=>{
      await waitValue(page,badge('mobile-navigation','work/reviews'),r);
      await waitValue(page,badge('mobile-navigation','corrections'),c);
    };
    grading=0;requests=0;
    await refresh();await counts(null,'3');
    corrections=0;grading=5;
    await refresh();await counts('5',null);
    corrections=104;grading=102;
    await refresh();await counts('99+','99+');
    await page.setViewportSize({width:320,height:568});
    await page.evaluate(()=>document.fonts.ready);
    const fits=await dock.evaluate(nav=>{
      const links=[...nav.children];
      const box=nav.getBoundingClientRect();
      return links.length===6&&links.every(a=>{
        const r=a.getBoundingClientRect(),b=a.querySelector('small')?.getBoundingClientRect();
        return r.width>=44&&r.height>=44&&r.top>=box.top&&r.bottom<=box.bottom&&
          (!b||b.left>=r.left&&b.right<=r.right&&b.bottom<=r.bottom&&b.top>=r.top)&&
          a.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
      });
    });
    assert.ok(fits,'Six dock targets must fit one row with their own badges');
    for(const id of ['corrections','work/reviews']){
      await link(id).click();
      await dock.locator('[data-nav-route="'+id+'"][aria-current=page]').waitFor();
      assert.ok(new URL(page.url()).hash.startsWith('#'+id));
      if(id==='corrections'){
        const todo=page.locator('.cd-tabs [data-tab="todo"][aria-pressed="true"]');
        await todo.waitFor();
        await page.locator('.cd-tabs [data-tab="all"]').click();
        await link(id).click();
        await todo.waitFor();
      }
      await counts('99+','99+');
    }
    grading=corrections=0;
    await refresh();await counts(null,null);
    assert.ok(await link('corrections').isVisible()&&await link('work/reviews').isVisible());
  }
  assert.deepEqual(errors,[]);
  console.log(width+'×'+height+' direct entry, class switches, shared counts, navigation, invalidation and recovery passed');
  await page.close();
 }
}finally{await browser.close();}
