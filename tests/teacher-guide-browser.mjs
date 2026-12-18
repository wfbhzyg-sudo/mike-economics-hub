// Run with the isolated ui-preview server. All fixtures remain in the browser.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const [width,height] of [[1440,900],[834,1194],[390,844],[844,390],[320,568]]){
  const touch=width<1200,webkit=touch&&!!process.env.WEBKIT_EXECUTABLE_PATH;
  const browser=await (webkit?pw.webkit:pw.chromium).launch({executablePath:webkit?process.env.WEBKIT_EXECUTABLE_PATH:process.env.CHROMIUM_EXECUTABLE_PATH});
  try{
    const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
    p.setDefaultTimeout(6000);
    const errors=[],reads=[];
    p.on('pageerror',e=>errors.push(e.message));
    let fail=false,live=false,slow=false;
    await p.route('**/api/**',async r=>{
      const url=new URL(r.request().url()),path=url.pathname.split('/homework/')[1];
      if(path)reads.push(path+url.search);
      if(path?.endsWith('/report'))return r.fulfill({json:{items:[],summary:null}});
      if(path==='live/bootstrap')return r.fulfill({json:{role:'teacher',classes:live?[{cls:'c1',sid:'demo',name:'课堂一'}]:[]}});
      if(path==='correction-desk'&&url.searchParams.get('class')==='c2')await new Promise(resolve=>setTimeout(resolve,650));
      if(path==='guide-overview'&&fail)return r.fulfill({status:503,json:{error:'offline'}});
      if(path?.startsWith('class-attention/')&&!path.endsWith('/report')){
        if(slow&&path.endsWith('c1'))await new Promise(resolve=>setTimeout(resolve,240));
        return r.fulfill({json:{total:1,items:[{name:'Member '+path.slice(-2),reason:'订正等待核对'}]}});
      }
      return r.continue();
    });
    const ready=()=>p.waitForSelector('.guide[data-stats=ready]');
    const press=async s=>{
      const a=p.locator(s).first();
      await a.evaluate(e=>e.scrollIntoView({block:'center',inline:'center'}));
      await p.waitForTimeout(180);
      if(touch)await a.tap();else await a.click();
    };
    const back=async()=>{await p.goBack();await ready();};
    await p.goto(origin+'/teacher/#guide');await ready();
    assert.equal(await p.locator('.guide-tile').count(),9);
    await p.waitForSelector('.guide-today[aria-busy=false]');
    for(const prefix of ['desk-task','question-issues?summary=1','correction-desk?status=manual&summary=1'])
      assert.equal(reads.filter(s=>s===prefix).length,1);
    assert.equal(await p.locator('.guide-last').getAttribute('href'),'#lecture/play');
    assert.equal(await p.locator('.guide-primary').getAttribute('href'),'/classroom?class=c1');
    await press('.gt-review h2 a');
    await p.waitForSelector('[data-work-scroll] .assignment-row');
    await press('[data-work-scroll] .assignment-row a');
    await p.waitForSelector('.review-studio');
    assert(p.url().endsWith('/class/c1'));
    await press('.rv-back');
    await p.waitForSelector('[data-work-scroll] .assignment-row');
    assert(p.url().endsWith('reviews/class/c1'));
    await p.evaluate(()=>location.hash='guide');await ready();
    await press('[data-pick=c2]');
    assert.equal(await p.locator('#context-class').inputValue(),'c2');
    assert.equal(await p.locator('.guide-primary').getAttribute('href'),'/classroom?class=c2');
    assert.equal(await p.locator('.guide-last').getAttribute('href'),'#lecture/add');
    slow=true;
    await p.locator('[data-pick=c1]').evaluate(b=>b.click());
    await p.locator('[data-pick=c2]').evaluate(b=>b.click());
    await p.waitForTimeout(370);
    assert.equal(await p.locator('.guide-radar b').textContent(),'Member c2');
    await press('.gt-review h2 a');
    await p.waitForSelector('[data-work-scroll]');
    assert(reads.includes('guide-reviews/c2'));
    assert.equal(await p.locator('#teacher-class-slot select').inputValue(),'c2');
    assert.equal(await p.locator('#teacher-navigation [data-nav-route="corrections"]').getAttribute('href'),'#corrections/todo/guide/c2');
    await back();
    assert(await p.locator('.gt-review h2 a').evaluate(a=>a===document.activeElement));
    await press('.gt-correction h2 a');
    await p.waitForSelector('.cd[aria-busy=true]');
    const checkScope=async()=>{
      assert.equal(await p.locator('#teacher-class-slot select').inputValue(),'c2');
      assert.equal(await p.locator('#teacher-navigation [data-nav-route="work/reviews"]').getAttribute('href'),'#work/reviews/class/c2');
    };
    await checkScope();
    await p.waitForSelector('.cd:not([aria-busy])');
    await checkScope();
    assert(reads.some(s=>s.startsWith('correction-desk?')&&s.includes('class=c2')));
    await back();
    await press('.gt-review nav a');
    await p.waitForSelector('#review-history-list');
    assert.equal(await p.locator('#review-history-class').inputValue(),'bookself-class:c2');
    assert.equal(await p.locator('#teacher-navigation [data-nav-route="work/reviews"]').getAttribute('href'),'#work/reviews/class/c2');
    await back();
    await press('.gt-assignment h2 a');
    await p.waitForSelector('#assignment-class',{state:'attached'});
    assert.equal(await p.locator('#assignment-class').inputValue(),'bookself-class:c2');
    await back();
    await press('.gt-mock h2 a');
    await p.waitForSelector('.study-stats');
    assert.match(await p.locator('select[name=classId]').first().inputValue(),/c2$/);
    await back();
    await press('.guide-report-cover');
    await p.waitForSelector('.attention-paper').catch(async e=>{console.log(p.url(),errors,await p.locator('body').innerText().then(s=>s.slice(-140)));throw e;});
    if(touch)assert(await p.locator('.compact-back,.phone-context').evaluateAll(nodes=>nodes.every(e=>!e.clientWidth||e.scrollWidth<=e.clientWidth+1)));
    await back();
    live=true;await p.reload();await ready();
    await p.waitForSelector('.guide-primary[href="/classroom"]');
    assert.match(await p.locator('.guide-primary').textContent(),/课堂一/);
    assert.equal(await p.locator('[data-for=c2]').getAttribute('href'),'#lecture');
    fail=true;await p.reload();await p.waitForSelector('.guide[data-stats=partial]');
    assert.match(await p.locator('.gt-review .guide-metric').innerText(),/—/);
    fail=false;await press('[data-retry]');await ready();
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
    assert.deepEqual(errors,[]);
    console.log('PASS',width,height);
  }finally{await browser.close();}
}
