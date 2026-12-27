// Run against scripts/ui-preview/server.mjs. A delayed mock response must not reorder painted cards.
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
const capture=process.env.CAPTURE_DIR;
if(capture)await mkdir(capture,{recursive:true});
const task={id:'test-mock',title:'自主模考 · 单元综合练习',classId:'bookself-class:c1',course:'micro',questionCount:20,timeLimitMinutes:35,deadlineRule:'hard',mode:'personal',
  dueAt:'2099-01-01T08:00:00Z',publishedAt:new Date().toISOString(),summary:{submitted:4,missing:2,published:4}};
const students=Array.from({length:6},(_,i)=>({name:i?'测试学生 '+i:'学生甲 Alexandra Taylor',studentId:'s'+i,
  progress:i<4?{status:'submitted',total:i+12,topics:[{topic:'2.1',correct:1,count:2}],switchCount:i}:null}));
for(const [width,height,engine] of [[1920,1080,'chromium'],[1440,900,'chromium'],[834,1194,'webkit'],[390,844,'webkit']]){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  const p=await browser.newPage({viewport:{width,height},hasTouch:engine==='webkit',reducedMotion:'reduce'});
  p.setDefaultTimeout(6000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',e=>{if(e.type()==='error'&&!e.text().includes('interactive-widget'))errors.push(e.text())});
  p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  const check=async (name,root)=>{
    await p.waitForTimeout(200);
    const bad=await p.evaluate(selector=>{
      const bad=[],box=document.querySelector(selector);
      if(document.documentElement.scrollWidth>innerWidth+1)bad.push('document overflow');
      if(box.querySelector('.assignment-detail-tabs')?.scrollWidth>box.clientWidth+1)bad.push('tab overflow');
      if(box.querySelector('[role=alert]')?.innerText.trim())bad.push('alert '+box.querySelector('[role=alert]').innerText);
      for(const icon of box.querySelectorAll('button svg,summary svg'))if(icon.getBoundingClientRect().width>90)bad.push('oversize icon');
      if(!box||box.scrollWidth>box.clientWidth+2)bad.push('container overflow');
      if(innerWidth<1024)for(const x of document.querySelectorAll(selector+' :is(a,button,input,select)')){
        const r=x.getBoundingClientRect();
        if(!r.width||!r.height||x.closest('[hidden]')||x.matches('input[type=checkbox],input[type=radio]'))continue;
        if(r.height<43.9||r.width<43.9)bad.push([x.className||x.id||x.textContent.slice(0,10),Math.round(r.width),Math.round(r.height)].join(':'));
      }
      if(box.matches('.brand')){
        const items=[...box.querySelectorAll('.v2-context strong,.v2-context a,.v2-courses button,#mobile-subject,[data-live-code],#account,.platform-feedback-trigger')]
          .filter(x=>x.offsetWidth&&!x.closest('[hidden]'));
        const pill=box.querySelector('.v2-context a').getBoundingClientRect();
        for(const x of items){
          const r=x.getBoundingClientRect();
          if(x.matches('a,button,select')&&r.height<(matchMedia('(pointer:coarse)').matches?44:28))bad.push('header height '+x.className);
          if(Math.abs((r.top+r.bottom)-(pill.top+pill.bottom))>3)bad.push('baseline '+x.className);
          if(!x.matches('.v2-context a')&&r.left<pill.right-1&&r.right>pill.left+1)bad.push('pending overlap '+x.className);
        }
      }
      for(const row of box.querySelectorAll('.work-card')){
        const tags=[...row.querySelectorAll('.task-tags > span')].filter(e=>e.offsetWidth);
        if(tags.length===2){
          const [a,b]=tags.map(el=>el.getBoundingClientRect());
          if(Math.abs(a.height-b.height)>1||Math.abs(a.y-b.y)>1||a.right>b.left)bad.push('task tag mismatch');
        }
        const pair=[row.querySelector('.phone-work-status'),row.querySelector('footer')];
        if(!pair.every(x=>x?.offsetWidth))continue;
        const [a,b]=pair.map(x=>x.getBoundingClientRect());
        if(a.right>b.left+1&&a.bottom>b.top+1&&a.top<b.bottom-1)bad.push('status overlaps action');
      }
      return [...new Set(bad)];
    },root);
    if(capture)await p.screenshot({path:capture+'/'+width+'-'+name+'.png'});
    console.log(width,name,bad,errors);
    assert.deepEqual(bad,[]);
  };
  await p.route('**/api/homework/self-practice/tasks',async r=>{await new Promise(f=>setTimeout(f,240));await r.fulfill({json:{tasks:[task]}})});
  await p.route('**/api/homework/self-practice/tasks/test-mock',r=>r.fulfill({json:{task,students,serverNow:new Date().toISOString()}}));
  await p.addInitScript(()=>{
    new MutationObserver(()=>{
      if(window.firstMock==null&&document.querySelector('.work-card'))window.firstMock=!!document.querySelector('.work-card[data-kind=mock]');
    }).observe(document,{childList:true,subtree:true});
  });
  await p.route('**/api/homework/assignments/*/review-links',r=>r.fulfill({json:{
    catalog:[{key:'test',book:'micro',unit:2,id:'test',bookTitle:'AP 微观',title:'供给和需求'}],revision:0,defaults:['test'],
    questions:[{id:'q1',prompt:'供给和需求',knowledge:'Topic 2',chapters:null,links:[{key:'test'}]}]
  }}));
  await p.goto(origin+'/teacher/#work/assignments');
  const first=x=>p.locator(x).first();
  const link='.mock-management-row .task-name';
  await first(link).waitFor();
  assert(await p.evaluate(()=>window.firstMock));
  await check('teacher','#task-workspace');
  await first(link).click();
  await first('.mock-records [data-detail]').waitFor();
  for(const id of ['topics','settings','submissions']){
    await first('[data-detail='+id+']').click();
    assert.equal(await p.locator('[role=tabpanel]:visible').count(),1);
    await check('mock-'+id,'.assignment-detail');
    if(width>=1440&&id==='settings'){
      const config=await first('.mock-config').boundingBox();
      const roster=await first('#assignment-settings table').boundingBox();
      assert(config.x+config.width<=roster.x&&Math.abs(config.y-roster.y)<2);
      assert(await p.locator('.assignment-detail-tabs button').evaluateAll(tabs=>tabs.every(t=>t.offsetWidth<=200)));
    }
  }
  await first('[data-retake]:visible').click();
  await first('dialog.ui-decision[open]').waitFor();
  await check('retake','dialog.ui-decision[open]');
  await p.keyboard.press('Escape');
  await first('dialog.ui-decision[open]').waitFor({state:'hidden'});
  await first('.roster-back:visible,.tw-brand .compact-back:visible').click();
  await first('.assignment-management-row:not(.mock-management-row) .task-name[href*="overview/"]').click();
  await first('[data-detail=submissions]').waitFor();
  await check('ordinary','.assignment-detail');
  if(width<700){
    const tools=first('.assignment-detail .paper-head .roster-more summary');
    await tools.click();
    const actions=p.locator('.assignment-detail .paper-head .actions > :visible');
    await actions.first().waitFor();
    assert(await actions.count()>=2);
    await check('roster-open','.assignment-detail');
    assert(await actions.evaluateAll(items=>items.every((e,i)=>{
      const r=e.getBoundingClientRect();
      return r.x>=0&&r.right<=innerWidth&&(!i||items[i-1].getBoundingClientRect().bottom<=r.y+1)
        &&e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    })),'all actions must be individually reachable');
    await p.keyboard.press('Escape');
    await actions.first().waitFor({state:'hidden'});
    assert(await tools.evaluate(e=>e===document.activeElement));
    const filters=await p.locator('[data-roster-filter]').evaluateAll(items=>items.map(e=>e.offsetTop));
    assert.equal(filters.length,6);
    assert.equal(new Set(filters).size,1,'one scrollable filter row');
    for(const name of ['published','all']){
      const button=first('[data-roster-filter="'+name+'"]');
      await button.click();
      assert.equal(await button.getAttribute('aria-pressed'),'true');
      assert(await button.evaluate(e=>{
        const a=e.getBoundingClientRect(),r=e.parentElement.getBoundingClientRect();
        return a.left>=r.left-1&&a.right<=r.right+1&&e.contains(document.elementFromPoint(a.x+a.width/2,a.y+a.height/2));
      }));
    }
  }
  for(const id of ['entry','paper','chapters','corrections']){
    const tab=first('[data-detail='+id+']');
    await tab.click();
    await first('#'+await tab.getAttribute('aria-controls')).waitFor({state:'attached'});
    assert.equal(await tab.getAttribute('aria-selected'),'true');
    await check('ordinary-'+id,'.assignment-detail');
    if(id==='paper'&&width>=1440){
      await first('.paper-text-questions').waitFor();
      assert(await first('.published-question').evaluate(el=>el.offsetWidth<950&&el.offsetTop===el.nextElementSibling.offsetTop));
    }
    if(id==='chapters'){
      await first('[data-edit-default]').click();
      await first('.review-link-dialog[open]').waitFor();
      await check('choose-chapters','.review-link-dialog[open]');
      await first('.review-link-dialog [data-cancel]').click();
    }
  }
  await first('[data-detail=submissions]').click();
  await p.goto(origin+'/homework/#assignments');
  await first('.assignment-card').waitFor();
  await check('student','#task-workspace');
  await first('[data-filter=done]').click();
  await first('.card-score').waitFor();
  await check('scored','#task-workspace');
  await p.locator('.v2-context strong').evaluate(el=>el.textContent='高中经济学跨学科复习作业与订正材料');
  await check('header','body > .brand');
  await p.route('**/api/homework/learning?**',async r=>{
    const res=await r.fetch(),data=await res.json();
    data.mistakes.find(m=>m.status==='mastered').lessonReference.unit='macro-unit-2';
    await r.fulfill({json:data});
  });
  await first('.card-correct').click();
  await first('.mistake-row').waitFor();
  assert.equal(await first('#mistake-assignment').inputValue(),'assignment:a01');
  assert.equal(await first('#mistake-state').inputValue(),'todo');
  await first('.v2-context a').click();
  await p.waitForFunction(()=>document.querySelector('#mistake-assignment')?.value==='');
  await first('.mistake-row').waitFor();
  assert.equal(await first('#mistake-state').inputValue(),'todo');
  assert.equal(await first('[data-mistake-course][aria-pressed=true]').getAttribute('data-mistake-course'),'micro');
  await check('pending','.v3-inbox');
  assert.deepEqual(errors,[]);
 }catch(e){console.error(width,e.message);process.exitCode=1}finally{await browser.close()}
}
