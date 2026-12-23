// Start scripts/ui-preview/server.mjs first. No live accounts, data or remote services.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const engine of ['chromium','webkit']){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  const sizes=engine==='chromium'?[[768,1024],[1440,900],[320,568],[844,390]]:[[390,844],[834,1194],[1024,768],[1194,834],[812,375]];
  for(const [width,height] of sizes){
   const touch=width!==1440,p=await b.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.setDefaultTimeout(6500);
   const go=path=>p.goto(origin+path,{waitUntil:'domcontentloaded'});
   const press=selector=>touch?p.locator(selector).first().tap():p.locator(selector).first().click();
   const check=async selector=>{
    await p.locator(selector).first().waitFor();
    const result=await p.evaluate(selector=>{
     const issues=[];
     if(document.documentElement.scrollWidth>innerWidth+1)issues.push('page overflow');
     for(const e of document.querySelectorAll(selector)){
      if(!e.offsetWidth||!e.offsetHeight)continue;
      if(e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+2)issues.push(e.outerHTML.slice(0,78));
     }
     return issues;
    },selector);
    assert.deepEqual(result,[],width+' '+p.url()+' '+JSON.stringify(result));
   };
   try{
    await go('/teacher/#guide');
    await p.locator('.guide[data-stats=ready]').waitFor();
    assert.equal(await p.locator('.guide-tile').count(),9);
    assert.equal(await p.locator('.guide-tile a[href^="#analytics/students"]').count(),1);
    assert.equal(await p.locator('.is-current .gc-open:visible').count(),0);
    const phone=await p.evaluate(()=>document.documentElement.dataset.uiMode==='phone');
    assert.equal(await p.locator('.guide-foot summary').isVisible(),phone);
    const group=phone?'.guide-foot':await p.locator('#teacher-secondary summary').isVisible()?'#teacher-secondary':'#more-navigation';
    await press(group==='#more-navigation'?'[data-open-more]:visible,.phone-launch:visible':group+' summary');
    await check(group+' a[href="#feedback"]');
    await p.locator(group+' a[href="#books"]').waitFor();
    await go('/teacher/#bank');
    await check('#bank-build,.bank-head-actions>button,.bank-head-actions summary');
    const bounds=await p.locator('.bank-head-actions>:is(button,details):visible').evaluateAll(items=>items.map(e=>e.getBoundingClientRect()));
    assert.ok(bounds.length>=2 && bounds.every((r,i)=>Math.abs(r.height-bounds[0].height)<2&&r.left>=0&&r.right<=width && bounds.slice(0,i).every(b=>r.left>=b.right-1||b.left>=r.right-1||r.top>=b.bottom-1||b.top>=r.bottom-1)),JSON.stringify({width,bounds}));
    // Native selects must not resize to the longest option of a newly selected subject.
    await p.evaluate(()=>document.fonts.ready);
    const filterRects=()=>p.locator('#bank-unit,#bank-topic,#bank-type,#bank-search,#bank-filter-anchor .ui-filter-more>summary')
      .evaluateAll(controls=>controls.map(el=>{
       const {x,y,width,height}=el.getBoundingClientRect();
       return [x,y,width,height];
      }));
    const baseline=await filterRects();
    assert.equal(baseline.length,5);
    assert.equal(baseline[3][1],baseline[4][1],'search and more filters should wrap together');
    const subject=p.locator('details.bank-subject');
    const trigger=subject.locator('summary'), list=subject.locator('.bank-subject-list');
    const start=await trigger.boundingBox();
    assert(start.y>=0&&start.y+start.height<=height,'Bank inherited previous view scroll');
    assert.equal(start.height,baseline[0][3]);
    assert.equal(await list.isVisible(),false);
    for(const course of ['micro','igcse-0455','macro','all']){
     await press('.bank-subject summary');
     await list.waitFor();
     const bounds=await list.boundingBox();
     const at=await trigger.boundingBox();
     assert.ok(bounds.y>=at.y+at.height-1&&bounds.y+bounds.height<=height+1);
     assert.deepEqual(await filterRects(),baseline,'opening subjects moved the filters');
     const selector='[data-bank-course="'+course+'"]';
     await press(selector);
     await list.waitFor({state:'hidden'});
     assert.equal(await p.locator(selector).getAttribute('aria-pressed'),'true');
     assert.equal(await trigger.innerText(),await p.locator(selector).textContent());
     assert.equal(await subject.locator('[aria-pressed=true]').count(),1);
     assert.deepEqual(await trigger.boundingBox(),start);
     assert.deepEqual(await filterRects(),baseline,'bank filters moved at '+width+' for '+course);
    }
    await trigger.focus();
    await p.keyboard.press('ArrowDown');
    await list.locator('[aria-pressed=true]:focus').waitFor();
    await p.keyboard.press('End');
    await list.locator('button:last-child:focus').waitFor();
    await p.keyboard.press('Escape');
    await list.waitFor({state:'hidden'});
    assert.ok(await trigger.evaluate(node=>node===document.activeElement));
    if(width===768||width===834){
     await press('#bank-filter-anchor .ui-filter-more > summary');
     const menu=p.locator('#bank-filter-anchor .ui-filter-fields');
     await menu.waitFor();
     for(const [w,h] of [[width,height],[height,width],[width,height]]){
      await p.setViewportSize({width:w,height:h});
      await p.waitForTimeout(350);
      const r=await menu.boundingBox();
      assert.ok(r&&r.x>=0&&r.x+r.width<=w&&r.y>=0&&r.y+r.height<=h,'bank filters '+JSON.stringify({w,r}));
     }
     await p.keyboard.press('Escape');
     await menu.waitFor({state:'hidden'});
     await go('/teacher/#work/new');
     await check('.assignment-mode strong');
     await p.waitForTimeout(350);
     assert.ok((await p.locator('.tw-sidebar').boundingBox()).width<=66,'compact sidebar');
    }
    await go('/teacher/#classes');
    await check('[data-manage]');
    await go('/homework/#assignments');
    await check('[data-filter],.assignment-card footer a');
    await go('/homework/#mistakes');
    await check('[data-upload-corrections],#topic-start');
    await press('[data-upload-corrections]');
    await press('[data-whole-paper]');
    await check('.cb-dialog footer button');
    await press('.cb-dialog [data-close]');
    if(width>=768&&width<1024){
     await go('/homework/#mistakes/a01/q5/edit');
     await p.locator('.v3-studio #correction-form').waitFor({state:'attached'});
     // The preview question is text-only. Trigger the same layout as an image slice.
     await p.locator('.v3-studio .correction-reference-body').evaluate(e=>{
      const slice=document.createElement('div');slice.className='question-slice';e.append(slice);
     });
     const form=p.locator('#correction-form');
     assert.ok(await form.evaluate(e=>e.clientHeight>=100),'editor height at '+width);
     await press('.correction-modes [data-mode=text]');
     await p.locator('[name=correction]').waitFor();
     await press('[data-collapse-reference]');
     await press('.v3-peek');
     await press('.correction-modes [data-mode=ink]');
     await p.locator('[data-ink-host] canvas.ink-canvas').first().waitFor();
    }
    await p.route('**/api/**',r=>{
     const url=new URL(r.request().url()).pathname;
     const data={courses:[],legacy:[],rooms:[],teachers:[],classes:[],students:[],user:{role:'teacher'}};
     if(url.endsWith('/context'))data.rooms=[{name:'测试班',term:'秋',id:'r1'}];
     if(url.endsWith('/homeroom-view'))Object.assign(data,{students:[{id:'s1',name:'测试学生'}],room:'测试班',periods:[['term','本学期']],html:'<main data-filename="sample">测试报告</main>'});
     return r.fulfill({json:data});
    });
    await go('/assets/homeroom/index.html#sample');
    await p.selectOption('#student','s1');
    await press('#viewer button');
    await press('#exports summary');
    await check('#exports button');
    await go('/assets/course-center/index.html?room=r1');
    await p.locator('#adviser #download').click({trial:true});
    await check('#download');
    assert.match(await p.locator('#download').getAttribute('href'),/course-reports/);
    await go('/assets/platform/index.html');
    for(const btn of await p.locator('[data-tab]').all()){
     await btn.click();
     await check('nav button');
     assert.ok(await p.locator('#'+await btn.getAttribute('data-tab')).isVisible());
    }
    assert.deepEqual(errors,[]);
    console.log('PASS',engine,width);
   }finally{await p.close()}
  }
 }finally{await b.close()}
}
