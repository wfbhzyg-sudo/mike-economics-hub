// Run against scripts/ui-preview/server.mjs only. No live classes or assignments.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
const units=['biology','micro'].map(course=>({id:course+'-unit-1',title:course+' Unit 1',topics:[{id:'1.1',title:'Models'},{id:'1.2',title:'Data'}]}));
const row=(i,course='biology')=>({id:course+i,course,unitId:course+'-unit-1',number:i+1,topic:i%2?'1.1':'1.2',
 type:i%2?'short':'choice',skill:'2.A',cedSkills:i%2?['2.A','4.C']:['2.A'],cedSkillTag:{basis:'task'},status:'ready',
 prompt:'Model '+(i+1),questionImages:['demo'],answer:'A',version:1});
const questions=[row(0,'micro'),...Array.from({length:91},(_,i)=>row(i)),{...row(91),questionImages:[]},{...row(92),bankBlocked:true}];
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
 for(const [mode,w,h] of [['desktop',1366,900],['tablet',768,1024],['phone',375,812]]){
  const p=await browser.newPage({viewport:{width:w,height:h},reducedMotion:'reduce',hasTouch:mode!=='desktop',isMobile:mode!=='desktop'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
  const el=s=>p.locator(s).first();
  const draft=()=>p.evaluate(()=>JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('teacher:question-bank:')))).ids);
  await p.route('**/api/homework/library/catalog*',r=>r.fulfill({json:{units}}));
  await p.route('**/api/homework/library/questions?*',r=>r.fulfill({json:{questions,revision:'test'}}));
  await p.route('**/api/homework/files/demo',r=>r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72"><text x="10" y="42">x + y</text></svg>'}));
  let deliver;
  const delayed=new Promise(resolve=>{deliver=resolve;});
  await p.route('**/api/homework/library/question-accuracy',async r=>{
   await delayed;
   await r.fulfill({json:{rates:{biology0:{total:10,correct:1,version:'1'},biology2:{total:10,correct:3,version:'1'}}}});
  });
  await p.goto(base+'/');
  await p.evaluate(v=>localStorage.setItem('mike-ui-device-mode',v),mode);
  await p.goto(base+'/teacher/#bank');
  const skill=el('#bank-skill'),all=el('#bank-select-all');
  const layout=async()=>{
   await p.waitForTimeout(160);
   assert(await p.evaluate(()=>{
    const [a,b,c]=['#bank-skill','#bank-select-all','#bank-type'].map(s=>document.querySelector(s).getBoundingClientRect());
    return document.documentElement.scrollWidth<=innerWidth+1&&b.right<=innerWidth&&a.width>70&&a.right<=b.left&&Math.abs(a.height-b.height)<=1&&(!c.height||Math.abs(a.height-c.height)<=1);
   }),engine+' '+mode+' toolbar');
  };
  await el('[data-bank-pick="micro0"]').click();
  await skill.selectOption('biology|4.C');
  assert.match(await el('#bank-count').textContent(),/共 46 道/);
  if(process.env.BANK_SCREENSHOTS)await p.screenshot({path:process.env.BANK_SCREENSHOTS+'/'+engine+'-'+mode+'-ready.png'});
  await skill.selectOption('biology|2');
  await el('[data-bank-page="next"]').click();
  await layout();
  await all.click();
  assert.equal((await draft()).length,92);
  assert(await all.isDisabled());
  assert.equal(await el('.bank-row').getAttribute('data-bank-q'),'biology40');
  await el('.ui-undo-toast button').click();
  assert.deepEqual(await draft(),['micro0']);
  await skill.selectOption('biology|2.A');
  await all.click();
  assert.deepEqual(await draft(),questions.slice(0,92).map(q=>q.id));
  await p.reload();await all.waitFor();
  assert.equal(await skill.inputValue(),'biology|2.A');
  assert(await all.isDisabled());
  if(mode==='phone'){
   await el('[data-bank-show-cart]').click();
   await el('#bank-cart-dialog [data-cart-page="1"]').click();
   assert.equal(await el('#bank-cart-dialog [data-bank-remove]').getAttribute('data-bank-remove'),'biology59');
   await el('[data-bank-close-cart]').click();
  }
  if(mode==='desktop'){
   await el('#bank-cart [data-cart-page="1"]').click();
   assert.equal(await el('#bank-cart [data-bank-remove]').getAttribute('data-bank-remove'),'biology59');
   await el('#bank-cart [data-bank-remove]').click();
   assert.equal((await draft()).length,91);
   assert(await all.isEnabled());
  }
  await p.setViewportSize({width:h,height:w});await layout();
  await p.setViewportSize({width:w,height:h});await layout();
  await el('.bank-subject summary').click();
  await el('[data-bank-course="biology"]').click();
  assert.equal(await skill.inputValue(),'');
  await skill.selectOption('biology|4.C');
  assert.equal(await skill.locator('option[value="micro|2.A"]').count(),0);
  if(process.env.BANK_SCREENSHOTS)await p.screenshot({path:process.env.BANK_SCREENSHOTS+'/'+engine+'-'+mode+'.png'});
  if(mode==='desktop'){
   await el('#bank-cart [data-bank-clear]').click();
   await skill.selectOption('biology|2.A');
   await el('#bank-type').selectOption('choice');
   await el('#bank-search').fill('Model 1');
   await all.click();
   assert.equal((await draft()).length,6);
   await el('[data-bank-pick="biology0"]').click();
   await el('[data-bank-pick="biology0"]').click();
   await p.locator('.ui-undo-toast button').last().click();
   assert.deepEqual(await draft(),['biology0']);
   await el('#bank-search').fill('');
   await el('#bank-filter-anchor .ui-filter-more summary').click();
   await el('#bank-maxAccuracy').selectOption('40');
   assert(await all.isDisabled());
   deliver();
   await p.waitForFunction(()=>!document.querySelector('#bank-select-all').disabled);
   await p.keyboard.press('Escape');
   await all.click();
   assert.deepEqual(await draft(),['biology0','biology2']);
  }
  assert.deepEqual(errors,[]);
  await p.close();console.log(engine,mode,'OK');
 }
 }finally{await browser.close();}
}
