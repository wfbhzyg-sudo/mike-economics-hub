// UI preview supplies account and teaching data. Integration tests exercise real storage & authorization.
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {audioMeta} from '../homework-server/voice.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18965);
const out=process.env.CAPTURE_DIR||'test-results/voice';
await mkdir(out,{recursive:true});
function installRecorder(){
 const wav=new Uint8Array(32044),v=new DataView(wav.buffer);
 for(const [k,s] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])wav.set(new TextEncoder().encode(s),k);
 for(const [k,n] of [[4,32036],[16,16],[24,8000],[28,16000],[40,32000]])v.setUint32(k,n,true);
 for(const [k,n] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(k,n,true);
 window.openTracks=0;
 const capture=async()=>{window.openTracks++;return {getTracks:()=>[{stop(){window.openTracks--}}]}};
 Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:capture}});
 window.SpeechRecognition=window.webkitSpeechRecognition=undefined;
 window.MediaRecorder=class{
   static isTypeSupported(){return true}
   start(){this.state='recording'}
   stop(){this.state='inactive';this.ondataavailable({data:new Blob([wav],{type:'audio/wav'})});this.onstop()}
 };
}
for(const engine of (process.env.ENGINES||'chromium webkit').split(' ')){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
 for(const [width,height] of [[1440,900],[834,1194],[390,844]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:width<1024});
   const prefix=out+'/'+engine+'-'+width+'-voice-',errors=[];
   p.setDefaultTimeout(5500);
   p.on('pageerror',e=>errors.push(e.message));
   p.on('console',e=>{if(engine==='webkit'&&e.text()==='Viewport argument key "interactive-widget" not recognized and ignored.')return;
     if(e.type()==='error')errors.push(e.text())});
   p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
   let blob,submitted,draft,uploads=0;
   await p.addInitScript(installRecorder);
   await p.route('**/api/homework/**',async route=>{
     const req=route.request(),url=new URL(req.url()),path=url.pathname.slice(14);
     const send=json=>route.fulfill({json});
     if(path==='learning'&&url.searchParams.get('view')==='mistakes'){
       const data=await (await route.fetch()).json();
       for(const row of data.mistakes.flatMap(m=>[m,...(m.occurrences||[])])){
         if(row.assignmentId==='a01'&&row.questionId==='q5'){
           row.verification={status:'revise',teacherAudio:[{fileId:'voice',durationSec:2}]};
         }
       }
       return send(data);
     }
     if(path==='live/bootstrap')return send({role:'student',viewer:'s01',classes:[]});
     if(path==='files'&&req.method()==='POST'){
       assert.equal(url.searchParams.get('purpose'),'correction-audio');uploads++;
       blob=req.postDataBuffer();return send({file:{id:'voice',...audioMeta(blob,Number(url.searchParams.get('durationSec')))}});
     }
     if(path==='files/voice/transcribe')return send({source:'cloud',transcript:'需求增加，均衡价格上升。'});
     if(path==='files/voice'){
       const m=/bytes=(\d+)-(\d*)/.exec(req.headers().range||'');
       const a=Number(m?.[1]||0),b=Math.min(blob.length-1,Number(m?.[2]||blob.length-1));
       return route.fulfill({status:m?206:200,headers:{'Content-Type':'audio/wav','Accept-Ranges':'bytes',...(m?{'Content-Range':'bytes '+a+'-'+b+'/'+blob.length}:{})},body:blob.subarray(a,b+1)});
     }
     if(path==='mistakes/a01/q5/draft'){
       if(req.method()==='PUT')draft={...req.postDataJSON(),revision:(draft?.revision||0)+1};
       return send({draft});
     }
     if(path==='mistakes/a01/q5'&&req.method()==='PUT'){
       submitted=req.postDataJSON();
       return send({note:{status:'review',revision:2,corrections:[{id:'qa',createdAt:new Date().toISOString(),...submitted}]},verification:{status:'manual',revision:1,id:'v'}});
     }
     if(path.startsWith('correction-desk/')){
       const data=await (await route.fetch()).json();
       return send({...data,correction:{...data.correction,choice:submitted.choice,text:'',audioClips:submitted.audioClips}});
     }
     return route.continue();
   });
   const loc=s=>p.locator(s).first(),click=s=>loc(s).click();
   async function shot(name){
     await p.waitForTimeout(150);
     await p.screenshot({path:prefix+name+'.png'});
     assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&!/[\u{1f000}-\u{1faff}]/u.test(document.body.innerText)));
   }
   async function listen(prefix=''){
     const loc=selector=>p.locator(prefix+selector).first(),click=selector=>loc(selector).click();
     assert.ok(await loc('.vc-bubble').evaluate(el=>
       el.querySelector('.vc-play').getBoundingClientRect().bottom<=el.querySelector('input').getBoundingClientRect().top
     ),'Seeking must not activate playback');
     await click('.vc-play');await loc('.vc-playing').waitFor();
     await click('.vc-speed');assert.equal(await loc('.vc-speed').innerText(),'1.5x');await click('.vc-play');
     await click('.vc-speed');assert.equal(await loc('.vc-speed').innerText(),'2x');
     await click('.vc-speed');assert.equal(await loc('.vc-speed').innerText(),'1x');
   }
   try{
     await p.goto(base+'/homework/#mistakes/a01/q5');
     await loc('#correction-form').waitFor({state:'attached'});
     if(width<768)await click('[data-pane=edit]');
     await click('[data-correct-choice=B]');await click('[data-mode=voice]');
     const hold=loc('.vc-hold');
     const touch=await hold.isVisible();
     let x,y;
     if(touch){
       await hold.scrollIntoViewIfNeeded();
       const box=await hold.boundingBox();
       x=box.x+box.width/2;y=box.y+box.height/2;
       await p.mouse.move(x,y);await p.mouse.down();await loc('.vc-hud').waitFor();
       await p.mouse.move(x,y-90);await p.mouse.up();
     }else{
       await click('.vc-toggle');await loc('.vc-hud').waitFor();await click('.vc-hud [data-cancel]');
     }
     await loc('.vc-hud').waitFor({state:'hidden'});
     assert.equal(uploads,0);assert.equal(await p.evaluate(()=>openTracks),0);
     await click(touch?'.vc-lock':'.vc-toggle');await loc('.vc-hud').waitFor();
     await p.evaluate(()=>window.dispatchEvent(new Event('pagehide')));
     assert.equal(await p.evaluate(()=>openTracks),0);
     if(touch){
       await p.mouse.move(x,y);await p.mouse.down();
       if(width===834){
         await loc('.vc-hud').waitFor();
         await p.mouse.move(x+80,y);await p.mouse.up();
         await loc('[data-finish]').waitFor();
       }
     }else await click('.vc-toggle');
     await loc('.vc-hud').waitFor();await shot('record');await p.waitForTimeout(1630);
     if(touch&&width===390)await p.mouse.up();else await click('[data-finish]');
     await loc('.vc-clip textarea').waitFor();
     await p.waitForFunction(()=>document.querySelector('.vc-clip textarea')?.value.includes('均衡'));
     assert.equal(await p.evaluate(()=>openTracks),0);
     await loc('.vc-clip textarea').fill('供给不变时，需求增加使均衡价格上升。');
     // The teacher's feedback and a fresh recording must use one playback owner.
     const paused=await p.evaluate(()=>{
       const first=document.querySelector('.tv-player .vc-play');
       const second=document.querySelector('.vc-editor .vc-play');
       if(!first||!second)return false;
       const pause=HTMLMediaElement.prototype.pause;
       let count=0;
       HTMLMediaElement.prototype.pause=function(){count++;return pause.call(this);};
       try{
         first.click();
         const previous=count;
         second.click();
         return count===previous+1;
       }finally{HTMLMediaElement.prototype.pause=pause;}
     });
     assert.equal(paused,true,'new recording pauses teacher feedback');
     await loc('.vc-editor .vc-playing').waitFor({state:'attached'});
     await click('.vc-editor .vc-play');
     await listen('.vc-editor ');await shot('draft');await click('[data-mode=text]');await loc('.vc-editor .vc-play').waitFor({state:'attached'});
     await click('[data-mode=photo]');await loc('.vc-editor .vc-play').waitFor({state:'attached'});await click('[data-mode=voice]');await loc('.vc-editor .vc-play').waitFor();
     await Promise.all([p.waitForResponse(r=>r.url().endsWith('/mistakes/a01/q5')&&r.request().method()==='PUT'),click('[data-correction-save=next]')]);
     assert.equal(uploads,1);assert.deepEqual(submitted.files,[]);assert.equal(submitted.choice,'B');
     assert.deepEqual(submitted.audioClips,draft.audioClips);
     assert.match(submitted.audioClips[0].transcript,/供给不变/);
     await p.goto(base+'/teacher/#corrections');
     await loc('.cd-row').waitFor({state:'attached'});
     if(!await loc('.vc-play').isVisible()&&await loc('.cd-row').isVisible())await click('.cd-row');
     await loc('.vc-play').waitFor();await listen();await shot('teacher');
     await p.evaluate(async()=>{
       const {renderVoices}=await import('/homework/voice-correction.js');
       const section=document.createElement('div');document.body.append(section);
       renderVoices(section,[{fileId:'voice',durationSec:2},{fileId:'voice',durationSec:2}]);
       window.testVoices=section;
     });
     for(const i of [0,1]){
       await p.evaluate(k=>testVoices.querySelectorAll('.vc-play')[k].click(),i);
       await p.waitForFunction(k=>testVoices.querySelectorAll('.vc-play')[k].classList.contains('vc-playing')&&testVoices.querySelectorAll('.vc-playing').length===1,i);
     }
     await p.evaluate(()=>testVoices.remove());
     if(width===834){
       // A question switch waits for the recording to be saved to its original draft.
       await p.evaluate(async()=>{
         const {mountVoice}=await import('/homework/voice-correction.js');
         const tools=document.createElement('div');document.body.append(tools);
         window.fixtureVoice=mountVoice(tools,{api:async()=>({source:'unavailable'}),changed(){},blocked:()=>false});
         fixtureVoice.show(true);document.querySelector('.vc-lock').click();
       });
       await p.waitForFunction(()=>openTracks===1);await p.waitForTimeout(1600);
       const saved=await p.evaluate(async()=>{
         document.querySelector('[data-finish]').click();
         const busy=fixtureVoice.busy();await fixtureVoice.flush();
         const result=[busy,fixtureVoice.snapshot().length,openTracks];fixtureVoice.destroy();return result;
       });
       assert.deepEqual(saved,[true,1,0]);
     }
     assert.match(await loc('.vc-clip').innerText(),/供给不变/);assert.deepEqual(errors,[]);
     console.log(engine,width,'PASS voice student + teacher, 0 errors, 0 leaked tracks');
   }catch(e){await p.screenshot({path:prefix+'failure.png'});console.error(errors,(await p.innerText('body')).slice(-420));throw e}
   await p.close();
 }
 }finally{await browser.close()}
}
