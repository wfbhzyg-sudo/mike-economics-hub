// Isolated ui-preview server only. No live keys, answers or requests.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:1024,height:768},reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(9000);
  await page.route('**/paper-fixture',r=>r.fulfill({contentType:'text/html',body:
    '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/homework/frq-studio.css"><p id="outside">select me</p><div class="writing-desk"><div class="writing-answer"><div id="paper" style="width:450px;height:500px"></div></div></div><p>after paper</p>'}));
  await page.goto(origin+'/paper-fixture');
  const result=await page.evaluate(async()=>{
   const {mountInk}=await import('/homework/ink.js');
   const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
   const root=document.querySelector('#paper'), q=s=>root.querySelector(s);
   const a={tool:'pen',color:'#111111',width:.003,points:[[.2,.2,.5]]};
   const note={pages:[[a],[{...a,color:'#999999'}]],revision:1,annotations:[]};
   const writes=[];
   const mount=()=>mountInk(root,{desk:true,userId:'fixture',scope:{attempt:'test'},
     api:async()=>({note}),put:async(_,data)=>{
       writes.push(structuredClone(data.pages));
       return {note:{revision:note.revision+1,deskWriteId:data.deskWriteId}};
     }});
   let ink=await mount();
   const send=(action,id,type='touch',width=8,x=110,primary=true,target=q('canvas'))=>
     target.dispatchEvent(new PointerEvent('pointer'+action,{pointerType:type,pointerId:id,button:0,width,height:width,
       bubbles:true,cancelable:true,clientX:x,clientY:190,isPrimary:primary}));
   const click=s=>q(s).click(), sizes=()=>note.pages.map(x=>x.length);
   const out={};
   await wait(150);
   send('down',1);click('[data-next]');send('down',2,'pen');send('up',2,'pen');send('up',1);
   await ink.save();
   out.cross=writes.at(-1).map(strokes=>strokes.map(s=>s.color));
   await wait(240);
   const native=(type,touches)=>{
     const e=new Event(type,{bubbles:true,cancelable:true});
     Object.assign(e,{touches,changedTouches:touches});
     q('canvas').dispatchEvent(e);
   };
   // Repeat after auto detects a pen, and with the explicit pen-only setting.
   // A finger's contact patch can exceed the stroke filter's 30px threshold.
   const zoomPair=(source,width)=>{
     ink.setZoom(1);
     const direct=x=>[100,x].map((clientX,i)=>({identifier:i+1,touchType:'direct',
       clientX,clientY:190,radiusX:width/2,radiusY:width/2,target:q('canvas')}));
     if(source!=='native')send('down',41,'touch',width,100);
     if(source==='pointer')send('down',42,'touch',width,200,false);
     else native('touchstart',direct(200));
     const samples=[];
     for(const x of [270,170]){
       if(source==='pointer')send('move',42,'touch',width,x,false);
       else native('touchmove',direct(x));
       samples.push(Number(ink.getZoom().toFixed(2)));
     }
     if(source==='pointer')send('up',42,'touch',width,170,false);
     else native('touchend',[]);
     if(source!=='native')send('up',41,'touch',width,100);
     return samples;
   };
   out.guardZoom=[];
   for(const mode of ['auto','pen-only']){
     if(mode==='pen-only'){
       click('[data-palm-toggle]'); // auto with a detected pen → all
       click('[data-palm-toggle]'); // all → explicit pen-only
     }
     const guard=root.dataset.palmGuard;
     const original=sizes();
     const pointer=zoomPair('pointer',38),touch=zoomPair('native',38);
     const mixed=zoomPair('partial',38),palm=zoomPair('pointer',84);
     out.guardZoom.push({mode:q('[data-palm-toggle]').dataset.palmMode,guard,pointer,touch,mixed,palm,unchanged:String(original)===String(sizes())});
   }
   await wait(170); // Allow the post-pinch suppression window to expire.
   click('[data-palm-toggle]');
   click('[data-undo]');await wait(55);
   send('down',3);send('cancel',3);await wait(50);
   out.redo=[q('[data-redo]').disabled,...sizes()];
   click('[data-redo]');await ink.save();
   out.restored=sizes();
   send('down',4);dispatchEvent(new Event('pagehide'));send('cancel',4);
   out.draft=Object.keys(localStorage).filter(k=>k.startsWith('mike-ink:')).length;
   send('down',5);q('canvas').dispatchEvent(new PointerEvent('lostpointercapture',{pointerId:5,pointerType:'touch',bubbles:true}));
   out.lost=sizes();
   send('down',6,'touch',32);send('up',6,'touch',32);
   out.finger=sizes();
   const before=ink.getZoom();
   send('down',7);send('down',8,'touch',8,210,false);send('move',8,'touch',8,300,false);
   out.pinch=ink.getZoom()/before;
   send('up',7);send('up',8,'touch',8,300,false);
   const pair=x=>[{identifier:1,touchType:'stylus',clientX:100,clientY:100},{identifier:2,touchType:'direct',clientX:x,clientY:100}];
   const z=ink.getZoom();
   send('down',10,'pen');native('touchstart',pair(150));native('touchmove',pair(250));native('touchend',[]);send('up',10,'pen');
   out.stylusZoom=ink.getZoom()/z;
   const undo=q('[data-undo]');
   out.taps=[send('down',11,'touch',9,100,true,undo),undo.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))];
   send('down',12,'touch',52,100,true,undo);
   out.keyboardClick=undo.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:0}));
   send('over',13,'pen');
   const selection=getSelection();
   selection.selectAllChildren(document.querySelector('#outside'));await wait(55);
   out.selection=selection.toString();
   selection.selectAllChildren(document.body);await wait(60);out.cleared=selection.isCollapsed;
   click('[data-nb-tool=text]');
   q('canvas').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
   const field=q('.paper-text-item textarea');
   field.value='写字 test';field.dispatchEvent(new Event('input',{bubbles:true}));field.select();
   out.editor=[document.activeElement===field,field.selectionEnd,field.value.length];
   click('[data-text-action=delete]');out.focus=document.activeElement===q('canvas');
   click('[data-nb-tool=pen]');click('[data-nb-tool=pen]');
   click('.nb-seg [data-palm-mode=pen-only]');click('.nb-seg [data-palm-mode=auto]');
   out.auto=root.dataset.palmGuard;
   await ink.save();ink.destroy();
   ink=await mount();out.reload=sizes();
   for(const width of [450,340,296]){
     root.style.width=width+'px';await wait(80);
     const btn=q('[data-palm-toggle]'),r=btn.getBoundingClientRect();
     (out.hits??=[]).push(btn.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)));
   }
   ink.destroy();return out;
  });
  assert.deepEqual(result.guardZoom.map(s=>s.mode),['auto','pen-only']);
  for(const sample of result.guardZoom){
    assert.equal(sample.guard,'pen-only');
    assert.deepEqual(sample.pointer,[1.7,0.7]);
    assert.deepEqual(sample.touch,[1.7,0.7]);
    assert.deepEqual(sample.mixed,[1.7,0.7]);
    assert.deepEqual(sample.palm,[1,1]);
    assert(sample.unchanged);
  }
  assert.deepEqual(result.cross,[['#111111'],['#999999','#132941']]);
  assert.deepEqual(result.redo,[false,1,1]);
  assert.deepEqual(result.restored,[1,2]);
  assert.equal(result.draft,0);assert.deepEqual(result.lost,[1,2]);assert.deepEqual(result.finger,[1,3]);
  assert.ok(result.pinch>1.8);assert.equal(result.stylusZoom,1);
  assert.deepEqual(result.taps,[true,true]);assert(result.keyboardClick);
  assert.equal(result.selection,'select me');assert(result.cleared);
  assert(result.editor[0]&&result.editor[1]===result.editor[2]);assert(result.focus);
  assert.equal(result.auto,'all');assert.deepEqual(result.reload,[1,2]);
  assert.deepEqual(result.hits,[true,true,true]);
  console.log(engine,'transactions, contacts, selection and toolbar passed');
  await page.setViewportSize({width:390,height:844});
  const keyboard=async selector=>{
    await page.evaluate(selector=>{
      const input=[...document.querySelectorAll(selector)].find(e=>e.offsetWidth);
      input.focus({preventScroll:true});
      Object.defineProperty(window.visualViewport,'height',{value:500,configurable:true});
      if(navigator.virtualKeyboard)Object.defineProperty(navigator,'virtualKeyboard',{value:undefined,configurable:true});
      visualViewport.dispatchEvent(new Event('resize'));
    },selector);
    await page.waitForTimeout(400);
  };
  await page.evaluate(async()=>{
    const guard=await import('/assets/notebook/viewport.js?v=ink-1223-v1');
    guard.installViewportGuard();
    guard.installViewportGuard();
    window.readKeyboard=()=>[guard.isHardwareKeyboardActive(),guard.measureSafeViewport().room];
    const input=document.createElement('textarea');
    input.id='switch-keyboard';
    document.body.prepend(input);
    input.focus();
  });
  await page.keyboard.press('a');
  await keyboard('#switch-keyboard');
  assert.deepEqual(await page.evaluate(()=>window.readKeyboard()),[true,844]);
  await page.evaluate(()=>{
    const input=document.querySelector('#switch-keyboard');
    input.dispatchEvent(new KeyboardEvent('keydown',{bubbles:true,isComposing:true,keyCode:229}));
  });
  assert.deepEqual(await page.evaluate(()=>window.readKeyboard()),[true,844]);
  await page.locator('#switch-keyboard').tap();
  assert.deepEqual(await page.evaluate(()=>window.readKeyboard()),[false,500]);
  await page.goto(origin+'/teacher/#guide');
  await page.locator('.gt-review h2 a').first().click();
  await page.locator('[data-work-scroll] .assignment-row a').first().click();
  await page.waitForSelector('.review-studio');
  await keyboard('.rv-scores [name=score]');
  assert.equal(await page.locator('.review-studio').evaluate(e=>e.clientHeight),500);
  assert(await page.evaluate(()=>document.activeElement.getBoundingClientRect().bottom<=500));
  await page.goto(origin+'/homework/#mistakes/a01/q5/edit');
  await page.waitForSelector('.v3-studio');
  await page.locator('[popovertarget=v3-extra]').click();
  await page.locator('[popovertarget=v3-note]').click();
  await keyboard('#v3-note textarea');
  const bottom=await page.locator('.correction-save-actions').evaluate(e=>e.getBoundingClientRect().bottom);
  assert(bottom<=500&&bottom>=495);
  assert.deepEqual(errors,[]);
  console.log(engine,'keyboard, review and correction actions passed');
 }finally{await browser.close();}
}
