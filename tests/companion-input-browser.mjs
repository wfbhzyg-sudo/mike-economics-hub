// Real composer and controls, deterministic speech callbacks. Never open the
// tester's microphone or submit a recording to a speech provider.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const teacher of [false,true]){
   const p=await browser.newPage({viewport:{width:834,height:1194},isMobile:true,hasTouch:true});
   const posts=[],errors=[],requests=[];
   p.setDefaultTimeout(4500);
   p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{
     window.EventSource=undefined;
     window.SpeechRecognition=undefined;
     window.webkitSpeechRecognition=class{
       constructor(){window.rec=this;}
       start(){this.onstart();}
       result(...words){this.onresult({results:words.map(transcript=>[{transcript}])});}
       stop(){this.stopped=true;}
       abort(){this.aborted=true;}
     };
   });
   const profile={student:!teacher,appearanceKey:teacher?'teacher':'student',equipped:0,unread:true};
   let locked=false;
   await p.route('**/*',async r=>{
     const req=r.request(),path=new URL(req.url()).pathname;
     requests.push(path);
     if(path==='/')return r.fulfill({contentType:'text/html',body:'<!doctype html><html data-ui-mode="tablet" data-teacher-workspace="'+teacher+'"><meta name="viewport" content="width=device-width, initial-scale=1"><script type="module" src="/companion.js"></script><main aria-busy="true"></main></html>'});
     if(['/companion.js','/companion.css','/assets/notebook/viewport.js'].includes(path))
       return r.fulfill({path:new URL('..'+path,import.meta.url).pathname});
     if(path.endsWith('/me'))return r.fulfill({json:{user:{id:'test',role:teacher?'teacher':'student'},csrf:'test'}});
     if(path.endsWith('/exam-policy'))return r.fulfill({json:{student:!teacher,scopes:locked?[{course:'micro'}]:[]}});
     if(path.endsWith('/companion')&&req.method()==='POST'){
       const body=req.postDataJSON();posts.push(body);
       assert.equal(Object.keys(body).some(k=>/audio|record|file|speech/i.test(k)),false);
     }
     return r.fulfill({json:{profile,mode:'learning',messages:[],reply:'已回答',csrf:'test'}});
   });
   await p.goto('https://companion.test/');
   const find=s=>p.locator('#mike-companion '+s),mic=find('[data-action=voice]'),send=find('[type=submit]');
   const input=find('textarea'),button=find('.mike-launcher');
   const open=async()=>{await button.tap();await find('[type=submit]:enabled').waitFor();};
   const done=async count=>{await find('.mike-message.user').nth(count-1).waitFor();await find('[type=submit]:enabled').waitFor();assert.equal(posts.length,count);};
   const greeting=find('.mike-greeting'),orb=find('.mike-orb');
   const scrollPastButton=async()=>{
     const initial=await button.boundingBox();
     const samples=await p.evaluate(async initial=>{
       const area=document.createElement('div');
       area.style.cssText='height:100vh;overflow:auto;position:fixed;inset:0';
       const link=document.createElement('button');
       link.style.cssText='position:absolute;left:0;right:0;top:'+initial.y+'px;height:60px';
       const spacer=document.createElement('div');spacer.style.height='240vh';
       area.append(link,spacer);document.body.append(area);
       const coords=[];
       const launcher=document.querySelector('#mike-companion').shadowRoot.querySelector('.mike-launcher');
       for(const top of [0,220,0]) {
         area.scrollTop=top;await new Promise(r=>setTimeout(r,210));
         const {x,y}=launcher.getBoundingClientRect();coords.push([x,y]);
       }
       area.remove();return coords;
     },initial);
     assert(samples.every(([x,y])=>Math.abs(x-initial.x)<=1&&Math.abs(y-initial.y)<=1),'scroll moved the launcher: '+JSON.stringify(samples));
   };
   if(teacher){
     await button.waitFor();
     await p.waitForTimeout(420);
     assert(!await greeting.isVisible(),'do not spend the invitation while restoring a route');
   }
   await p.locator('main').evaluate(el=>el.setAttribute('aria-busy','false'));
   await greeting.waitFor();
   await p.evaluate(()=>document.dispatchEvent(new Event('scroll')));
   assert(await greeting.isVisible(),'restored scroll should not dismiss the greeting');
   assert.match(await greeting.textContent(),/有问题可以问我/);
   await scrollPastButton();
   const start=await button.boundingBox();
   for(const height of [1132,1194]){
     await p.setViewportSize({width:834,height});await p.waitForTimeout(230);
     assert(Math.abs((await button.boundingBox()).y-start.y)<1,'browser bar moved the portrait');
   }
   if(!teacher){
     await find('.mike-launcher[data-edge=right]').waitFor({timeout:10500});
     assert(!await greeting.isVisible());
     await p.waitForTimeout(440);
     const tab=await button.boundingBox();
     assert(tab.width>=44&&tab.height>=44&&Math.abs(tab.x+tab.width-834)<1);
     const half=await orb.boundingBox();
     assert.equal(half.width,56);assert(Math.abs(half.x+half.width/2-834)<1,'half the same portrait stays visible');
     await scrollPastButton();
     assert.equal(await p.evaluate(()=>localStorage.getItem('mike.launcher.position.v2')),null);
   }
   await open();
   await p.waitForTimeout(460);
   const face=await orb.boundingBox(),dialog=await find('.mike-chat').boundingBox();
   assert(face&&face.width===56&&face.x+face.width<=834&&face.x>=dialog.x+dialog.width);
   for(const [width,height] of [[320,568],[390,844],[844,390],[600,800],[601,900],[834,1194]]){
     await p.setViewportSize({width,height});
     await p.waitForTimeout(200);
     const boxes=await find('.mike-clip summary,[data-action=voice],[type=submit]').evaluateAll(nodes=>nodes.map(n=>{
       const b=n.getBoundingClientRect();
       return [b.x,b.y,b.width,b.height,b.right,b.bottom,n.scrollWidth-n.clientWidth];
     }));
     assert.equal(boxes.length,3);
     assert(boxes.every(([x,y,w,h,r,b,overflow],i)=>x>=0&&y>=0&&w>=44&&h>=44&&r<=width+1&&b<=height+1&&overflow<2&&(!i||x>=boxes[i-1][4])),JSON.stringify({width,boxes}));
   }
   await input.fill('草稿');
   for(const [width,height,offset,room] of [[834,1194,45,655],[1194,834,10,425],[390,844,20,375],[844,390,10,178]]){
     await p.setViewportSize({width,height});await input.focus();
     await p.evaluate(([offsetTop,height])=>{
       if(height===655){
         const action=document.createElement('button');
         action.id='page-action';
         action.style.cssText='position:fixed;top:635px;right:12px;width:68px;height:48px';
         document.body.append(action);
       }
       for(const [k,value] of Object.entries({offsetTop,height}))Object.defineProperty(visualViewport,k,{configurable:true,value});
       visualViewport.dispatchEvent(new Event('resize'));
     },[offset,room]);
     await p.waitForTimeout(250);
     const panel=find('.mike-chat');
     const boxes=await find('textarea,[type=submit],[data-action=voice],[data-action=close],.mike-clip summary').evaluateAll(nodes=>nodes.map(el=>{
       const b=el.getBoundingClientRect();
       const hit=el.getRootNode().elementFromPoint(b.x+b.width/2,b.y+b.height/2);
       return [b.x,b.y,b.width,b.height,el.contains(hit)];
     }));
     assert.equal(boxes.length,5);
     assert(boxes.every(([x,y,w,h,hit])=>hit&&x>=0&&y>=offset&&w>=44&&h>=44&&x+w<=width+1&&y+h<=offset+room),JSON.stringify({width,height,boxes}));
     if(width>600){
       const a=await orb.boundingBox(),c=await panel.boundingBox();
       assert(a.y>=offset&&a.y+a.height<=offset+room&&a.x>=c.x+c.width);
       if(room===655)assert(a.y+a.height<=635,'temporary keyboard position covers a page action');
     }
     await p.evaluate(()=>{document.getElementById('page-action')?.remove();delete visualViewport.offsetTop;delete visualViewport.height;visualViewport.dispatchEvent(new Event('resize'));});
   }
   await p.setViewportSize({width:834,height:1194});await p.waitForTimeout(350);
   assert.equal(await input.inputValue(),'草稿');
   assert(Math.abs((await button.boundingBox()).y-start.y)<1);
   await input.fill('需求');
   await input.evaluate(e=>{
     e.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true}));
     e.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
     e.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true}));
     e.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',isComposing:true,bubbles:true,cancelable:true}));
   });
   await input.press('Shift+Enter');await input.pressSequentially('supply');
   assert.equal(posts.length,0);
   await input.press('Enter');await done(1);assert.equal(posts[0].message,'需求\nsupply');
   await input.fill('问题');await mic.tap();
   await p.evaluate(()=>{rec.result('临时');rec.result('利率');});
   await send.tap();
   assert.equal(posts.length,1);
   await p.evaluate(()=>{if(!rec.stopped)throw Error('capture still active');rec.result('利率','和债券价格');rec.onend();});
   await done(2);assert.equal(posts[1].message,'问题 利率和债券价格');
   await input.fill('草稿');await mic.tap();
   await p.evaluate(()=>{rec.result('要取消');window.late=rec.onresult;});
   await mic.tap();await p.evaluate(()=>late({results:[[{transcript:'迟到'}]]}));
   assert.equal(await input.inputValue(),'草稿');
   await mic.tap();await p.evaluate(()=>rec.onerror({error:'not-allowed'}));
   assert.match(await find('.mike-chat-status').textContent(),/权限|允许/);
   assert.equal(await input.inputValue(),'草稿');
   await mic.tap();await send.tap();await p.evaluate(()=>rec.onend());
   assert.equal(posts.length,2);assert.equal(await input.inputValue(),'草稿');
   await mic.tap();await p.evaluate(()=>{rec.result('补充');rec.onend();});
   assert.equal(await input.inputValue(),'草稿 补充');assert.equal(posts.length,2);
   await mic.tap();await p.evaluate(()=>{window.endLate=rec.onend;rec.result('不要发出');});
   await find('[data-action=close]').tap();await button.waitFor();
   assert(await p.evaluate(()=>rec.aborted));await p.evaluate(()=>endLate());
   await open();assert.equal(await input.inputValue(),'草稿 补充');
   await mic.tap();await p.evaluate(()=>{location.hash='library/micro-unit-2/2.1';});
   await p.waitForFunction(()=>rec.aborted);await find('[type=submit]:enabled').waitFor();
   assert.equal(await input.inputValue(),'');
   if(!teacher){
     await mic.tap();locked=true;
     await p.evaluate(()=>window.mikeExam.examChanged());
     await p.waitForFunction(()=>window.mikeExam.scopes?.length&&rec.aborted&&!document.querySelector('#mike-companion').getClientRects().length);
     locked=false;await p.evaluate(()=>window.mikeExam.examChanged());await open();
   }
   await p.evaluate(()=>{window.webkitSpeechRecognition=undefined;});
   await mic.tap();assert.match(await find('.mike-chat-status').textContent(),/键盘听写/);
   // A drag must never move an open conversation, and rotating the device
   // while holding the pointer must not save an unfinished position.
   await p.waitForTimeout(420);
   const pos=async()=>p.evaluate(()=>localStorage.getItem('mike.launcher.position.v2'));
   const grab=async()=>{
     const b=await button.boundingBox();
     await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();
   };
   const before=await find('.mike-chat').boundingBox();
   await grab();await p.mouse.move(55,280,{steps:8});await p.mouse.up();await p.waitForTimeout(450);
   assert((await orb.boundingBox()).x<25);
   assert.deepEqual(await find('.mike-chat').boundingBox(),before);
   const saved=await pos();assert(saved);
   await grab();await p.mouse.move(400,430,{steps:5});
   await p.setViewportSize({width:1194,height:834});await p.waitForTimeout(260);await p.mouse.up();
   assert.equal(await pos(),saved);
   await p.setViewportSize({width:834,height:1194});await p.waitForTimeout(350);
   assert((await orb.boundingBox()).x<25);
   assert.equal(posts.length,2);assert.deepEqual(errors,[]);
   if(teacher)assert(!requests.includes('/api/quest/companion-outfit'));
   await p.close();console.log('PASS',engine,teacher?'teacher':'student','IME, Enter, Shift+Enter, voice finalization, cancel, retry, close, route, policy and fallback');
  }
 }finally{await browser.close();}
}
