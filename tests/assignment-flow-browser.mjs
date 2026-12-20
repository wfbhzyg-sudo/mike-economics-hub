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
for(const [width,height,engine] of [[1440,900,'chromium'],[834,1194,'webkit'],[390,844,'webkit']]){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  const p=await browser.newPage({viewport:{width,height},hasTouch:width!==1440,reducedMotion:'reduce'});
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
      if(!box||box.scrollWidth>box.clientWidth+2)bad.push('container overflow');
      if(innerWidth<1024)for(const x of document.querySelectorAll(selector+' :is(a,button,input,select)')){
        const r=x.getBoundingClientRect();
        if(!r.width||!r.height||x.closest('[hidden]')||x.matches('input[type=checkbox],input[type=radio]'))continue;
        if(r.height<43.9||r.width<43.9)bad.push([x.className||x.id||x.textContent.slice(0,10),Math.round(r.width),Math.round(r.height)].join(':'));
      }
      for(const row of box.querySelectorAll('.work-card')){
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
  }
  await first('[data-retake]:visible').click({trial:true});
  await first('.roster-back:visible,.tw-brand .compact-back:visible').click();
  await first('.assignment-management-row:not(.mock-management-row) .task-name[href*="overview/"]').click();
  await first('[data-detail=submissions]').waitFor();
  await check('ordinary','.assignment-detail');
  await first('[data-detail=paper]').click();await first('#assignment-paper').waitFor();
  await first('[data-detail=submissions]').click();
  await p.goto(origin+'/homework/#assignments');
  await first('.assignment-card').waitFor();
  await check('student','#task-workspace');
  await first('[data-filter=done]').click();
  await first('.card-score').waitFor();
  await check('scored','#task-workspace');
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
