// Local ui-preview only. The extra courses, download and release writes are synthetic.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
const url=base+'/teacher/#library/micro-unit-2/2.1/packs';
async function run(browser,width,height){
  const touch=width<1200;
  const page=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
  page.setDefaultTimeout(6500);
  const errors=[],posts=[];
  page.on('pageerror',e=>errors.push(e.message));
  let extraFiles=false,fail=true;
  const classes=Array.from({length:18},(_,i)=>({id:'bookself-class:c'+(i+1),name:i===2?'AP Environmental Science · 长班名测试 '.repeat(4):'示例 '+(i+1)+' 班'}));
  const $=selector=>page.locator(selector);
  const click=selector=>touch?$(selector).tap():$(selector).click();
  const hasSpace=async selector=>{
    const bad=await $(selector).evaluateAll(nodes=>nodes.filter(el=>{
      const r=el.getBoundingClientRect();
      return r.x< -1||r.right>innerWidth+1||r.height<(matchMedia('(pointer:coarse)').matches?44:34)||el.scrollWidth>el.clientWidth+1;
    }).map(el=>[el.className,el.getBoundingClientRect().toJSON(),el.scrollWidth]));
    assert.deepEqual(bad,[],selector+' '+JSON.stringify(bad));
  };
  try{
    await page.route('**/api/homework/library/catalog',async route=>{
      const json=await (await route.fetch()).json();
      for(let i=0;i<22;i++)json.units.push({...json.units[0],id:'new-'+i+'-unit-1',courseName:'AP Course '+i+' · 跨学科长课程名'});
      await route.fulfill({json});
    });
    await page.route('**/api/homework/library/unit?*',async route=>{
      const json=await (await route.fetch()).json();
      if(extraFiles)json.unit.resources.push({kind:'pptx',fileId:'extra',name:'第二份课件'});
      await route.fulfill({json});
    });
    await page.route('**/api/homework/library/release',async route=>{
      const body=route.request().postDataJSON();
      posts.push(body);
      if(fail){fail=false;return route.fulfill({status:400,json:{error:'请重试'}});}
      await route.fulfill({json:{release:{id:'demo-rel',...body}}});
    });
    await page.goto(url);
    await $('[data-release]').waitFor();
    await hasSpace('.lib-teacher-actions > *');
    assert.equal(await $('.lib-teacher-actions summary').count(),0);
    const [download]=await Promise.all([page.waitForEvent('download'),click('.lib-teacher-actions > a')]);
    assert.equal(download.suggestedFilename(),'slides.pptx');
    assert.equal(await download.failure(),null);
    const directory='[data-directory]',trigger='.lib-course-picker summary',choices='.lib-course-picker [data-positioned]';
    const mobile=await $(directory).isVisible();
    if(mobile)await click(directory);
    await click(trigger);
    await $(choices).waitFor();
    await hasSpace(choices+' button');
    assert(await $(choices).evaluate(el=>el.scrollHeight>el.clientHeight&&el.getBoundingClientRect().bottom<=innerHeight));
    if(!touch){
      await $(trigger).focus();
      await page.keyboard.press('End');
      assert(await $(choices+' button:last-child').evaluate(el=>el===document.activeElement));
      await page.keyboard.press('Home');
    }
    await click(choices+' button[aria-pressed=true]');
    assert.equal(await $(trigger).evaluate(el=>el.parentElement.open),false);
    assert.equal(new URL(page.url()).hash,'#library/micro-unit-2/2.1/packs');
    await click(trigger);
    await $(choices).waitFor();
    await page.keyboard.press('Escape');
    assert(await $(trigger).evaluate(el=>!el.parentElement.open&&document.activeElement===el));
    if(mobile)await page.keyboard.press('Escape');
    await page.route('**/api/homework/classes',route=>route.fulfill({json:{classes}}));
    await click('[data-release]');
    const save='.access-actions button';
    await $(save).waitFor();
    assert(await $(save).isDisabled());
    const fixed='.access-row input[value="bookself-class:c1"]';
    assert(await $(fixed).isDisabled()&&await $(fixed).isChecked());
    await hasSpace('.access-row');
    await click('.access-row input[value="bookself-class:c2"]');
    await click('.access-row input[value="bookself-class:c18"]');
    assert.match(await $(save).innerText(),/2 个班级/);
    if(touch){
      await page.setViewportSize({width:height,height:width});
      await page.waitForTimeout(280);
      await hasSpace('.access-row, .access-actions button');
      assert.equal(await $('.access-row input:checked').count(),3);
      await page.setViewportSize({width,height});
      await page.waitForTimeout(280);
    }
    await click(save);
    await $('.access-actions [role=alert]:not(:empty)').waitFor();
    assert.equal(await $('.access-row input:checked').count(),3);
    await click(save);
    await page.getByText('资料开放 · 3 班',{exact:true}).first().waitFor();
    assert.equal(posts.length,2);
    assert.deepEqual(posts[1],posts[0]);
    assert.equal(posts[0].unitId,'micro-unit-2');
    assert.deepEqual(posts[0].classIds.sort(),['bookself-class:c1','bookself-class:c18','bookself-class:c2']);
    classes.splice(1);
    await click('[data-release]');
    await $('.access-sheet[open] .access-row').waitFor();
    assert.equal(await $('.access-sheet[open] .access-form button[type=submit]').count(),0);
    await click('.access-sheet[open] [data-close]');
    classes.pop();
    await click('[data-release]');
    await $('.access-sheet[open] .access-empty').waitFor();
    await click('.access-sheet[open] [data-close]');
    if(mobile)await click(directory);
    await click(trigger);
    await click(choices+' [data-course=macro]');
    await page.waitForURL(/macro-unit-1.*packs/);
    await $('.lib-course-picker [data-course=macro][aria-pressed=true]').waitFor({state:'attached'});
    assert.equal(await $('.lib-teacher-actions a').count(),0);
    extraFiles=true;
    await page.goto(url);
    await click('.lib-slide-downloads summary');
    await $('.lib-slide-downloads [data-positioned]').waitFor();
    assert.equal(await $('.lib-slide-downloads a').count(),2);
    await hasSpace('.lib-slide-downloads a');
    await page.keyboard.press('Escape');
    assert.deepEqual(errors,[]);
  }finally{await page.close();}
}
for(const engine of ['chromium','webkit']){
  const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{
    for(const [w,h] of [[1440,900],[834,1194],[390,844],[932,430],[320,568],[568,320]]){
      console.log('Testing',engine,w,h);await run(browser,w,h);console.log('PASS',engine,w,h);
    }
  }finally{await browser.close();}
}
