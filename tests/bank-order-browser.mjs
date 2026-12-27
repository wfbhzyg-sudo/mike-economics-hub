import {fixtureBank,settledBank} from './fixtures/bank-route.mjs';
// Run against the isolated UI preview. Check actual draft order, not just labels.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
const questions=Array.from({length:65},(_,i)=>({id:'test'+i,number:i+1,version:i+2,course:'micro',unitId:'micro-unit-2',type:'choice',prompt:'Production and opportunity cost '+(i+1),skill:'2.A',maxPoints:1,questionImages:['test'],answer:'B',status:'ready'}));
for(const engine of ['chromium','webkit']){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
 for(const [mode,width,height] of [['desktop',1440,900],['tablet',834,1112],['phone',390,844],['phone',320,640]]){
  const mobile=mode!=='desktop',phone=mode==='phone',p=await b.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce'});
  p.setDefaultTimeout(5000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const host=phone?'#bank-cart-dialog':'#bank-cart';
  const cart=s=>p.locator(host+' '+s).first();
  const draft=()=>p.evaluate(()=>JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('teacher:question-bank:')))).ids);
  const checkHeader=async()=>{
   await p.waitForTimeout(200);
   const buttons=await p.locator('.bank-head-actions > button:visible,.bank-more > summary').evaluateAll(els=>els.map(e=>{
    const {x,y,width,height}=e.getBoundingClientRect();
    return {x,y,width,height};
   }));
   const last=buttons.at(-1);
   assert(buttons.length>=3&&buttons.every(r=>Math.abs(r.y-last.y)<=1&&Math.abs(r.height-last.height)<=1),JSON.stringify(buttons));
   await p.locator('.bank-more > summary').click();
   const panel=p.locator('.bank-more .work-tools-menu');
   await panel.waitFor();
   await p.waitForTimeout(160);
   const rect=await panel.boundingBox();
   assert(Math.abs(rect.x+rect.width-last.x-last.width)<2.1,JSON.stringify({rect,last}));
   await panel.locator('a').first().click({trial:true});
   await p.keyboard.press('Escape');
   await panel.waitFor({state:'hidden'});
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  };
  await fixtureBank(p,[{id:'micro-unit-2',title:'Unit 2',topics:[]}],questions);
  await p.goto(base+'/');
  await p.evaluate(m=>localStorage.setItem('mike-ui-device-mode',m),mode);
  await p.goto(base+'/teacher/#bank');
  await p.locator('#bank-select-all').waitFor();
  console.log(engine,mode,width);
  await checkHeader();
  await p.locator('#bank-select-all').click();await settledBank(p);
  if(phone){
   assert(await p.locator('[data-bank-count]').evaluate(el=>getComputedStyle(el).color===getComputedStyle(el.parentElement).color));
   await p.locator('[data-bank-show-cart]').click();
  }
  const ids=await draft();
  assert.equal(ids.length,65);
  await cart('[data-bank-shuffle]').click();
  const mixed=await draft();
  assert.deepEqual(new Set(mixed),new Set(ids));
  assert.notDeepEqual(mixed,ids);
  await p.locator('.ui-undo-toast').filter({hasText:'已打乱'}).getByRole('button').click();
  assert.deepEqual(await draft(),ids);
  const grip=cart('[data-bank-grip]');
  const a=await grip.boundingBox(),z=await cart('[data-position="2"]').boundingBox();
  const x=a.x+a.width/2,y=a.y+a.height/2,target=z.y+z.height*.8;
  if(engine==='chromium'&&mobile){
   const c=await p.context().newCDPSession(p);
   const touch=(type,ty)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:ty}]});
   await touch('touchStart',y);await touch('touchMove',y+20);await touch('touchMove',target);await touch('touchEnd');
   await c.detach();
  }else{
   await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x,target,{steps:8});await p.mouse.up();
  }
  await p.waitForTimeout(100);
  const moved=[ids[1],ids[2],ids[0],...ids.slice(3)];
  assert.deepEqual((await draft()).slice(0,5),moved.slice(0,5));
  await grip.press('End');
  assert.equal((await draft()).at(-1),ids[1]);
  await cart('[data-position="64"] [data-bank-grip]').press('Home');
  assert.deepEqual(await draft(),moved);
  await cart('[data-bank-move="1"]').click();
  [moved[0],moved[1]]=[moved[1],moved[0]];
  assert.deepEqual(await draft(),moved);
  if(mode==='desktop'){
   // Drag over a page boundary, then cancel before releasing.
   const list=cart('.bank-cart-list'),box=await list.boundingBox();
   await p.mouse.move(x,y);await p.mouse.down();
   await p.mouse.move(x,box.y+box.height-4,{steps:5});
   await cart('[data-position="60"]').waitFor({timeout:12000});
   await p.keyboard.press('Escape');await p.mouse.up();
   assert.deepEqual(await draft(),moved);
   assert(await cart('[data-position="0"]').isVisible());
  }
  if(phone)await p.locator('[data-bank-close-cart]').click();
  await p.reload();await p.locator('#bank-select-all').waitFor();
  assert.deepEqual(await draft(),moved);
  if(mobile&&width>320){
   await p.setViewportSize({width:height,height:width});
   await checkHeader();
  }
  if(mode==='desktop'){
   let packet;
   await p.route('**/api/homework/library/publish',r=>{
    packet=r.request().postDataJSON();
    return r.fulfill({status:409,json:{error:'Order checked locally'}});
   });
   await p.locator('#bank-publish').click();
   await p.locator('.bank-publish-dialog button[name=draft]').click();
   await p.locator('.bank-publish-dialog .tw-form-error').waitFor();
   assert(packet.draft);
   assert.deepEqual(packet.questionIds,moved);
   assert.deepEqual(packet.versions,moved.map(id=>questions.find(q=>q.id===id).version));
   assert.deepEqual(await draft(),moved);
  }
  assert.deepEqual(errors,[]);
  await p.close();
 }
 }finally{await b.close()}
}
