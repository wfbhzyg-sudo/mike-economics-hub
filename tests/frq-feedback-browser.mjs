// Start scripts/ui-preview/server.mjs. All work and grades here are synthetic.
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.env.PREVIEW_PORT||18836);
const shots=process.env.CAPTURE_DIR;
if(shots)await mkdir(shots,{recursive:true});
const file=id=>({id,mime:'image/svg+xml',size:500,pages:1});
const submissionId='sub0001';
const first={id:'mark-0001',source:'answer',kind:'bad',fileId:'paper',page:1,x:.33,y:.4,comment:'请在图上标出新的均衡点。'};
const second={id:'mark-0002',source:'question',kind:'good',fileId:'second',page:1,x:.52,y:.33,comment:'判断正确，注意标明变化方向。'};
const third={id:'mark-0003',source:'answer',kind:'good',fileId:null,offset:3,comment:'文字推理正确。'};
const sizeList=[[1366,768],[834,1194],[390,844],[320,640]];
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const [width,height] of sizeList){
   const touch=width<1024,p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'});
   const errors=[],writes=[],opened=[];
   const l=s=>p.locator(s).first(),click=s=>touch?l(s).tap():l(s).click();
   const shot=async name=>{if(shots)await p.screenshot({path:shots+'/'+engine+'-'+width+'-'+name+'.png'});};
   p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(8000);
   const rubric=[{id:'q5',type:'short',prompt:'Draw the market equilibrium.',maxPoints:5,questionImages:['first','second']}];
   const grade={total:3,maxPoints:5,questions:[{id:'q5',score:3,maxPoints:5,type:'short',feedback:'曲线方向正确，请补充均衡价格和数量。'}]};
   const marks=()=>[first,second,third].map(m=>({...m}));
   let teacher=false,fail=false,retry=false,rev=0,pins=[],full=false;
   const info=()=>({version:'v1',marks:teacher?pins:marks(),revision:rev,unpublished:rev>0,questionSlices:true,
     documents:{question:{files:[file('first'),file('second')]},answer:{text:'Supply increases as cost falls.',files:[file('paper')]}}});
   try{
    await p.route('**/api/homework/**',async r=>{
     const req=r.request(),url=new URL(req.url()),path=url.pathname.slice(14),send=json=>r.fulfill({json});
     if(path.startsWith('files/')){
      const isAnswer=path.endsWith('paper'),line=path.endsWith('second')?'(b) Explain the change in equilibrium.':'(a) Draw the market for coffee.';
      return r.fulfill({contentType:'image/svg+xml',body:`<svg xmlns="http://www.w3.org/2000/svg" width="700" height="${isAnswer?820:320}"><rect width="100%" height="100%" fill="white"/><text x="40" y="64" font-size="25" fill="#152e44">${isAnswer?'Market for coffee':line}</text>${isAnswer?'<path d="M120 140V620H590 M160 190L525 540 M160 540L525 190" stroke="#254060" fill="none" stroke-width="4"/><path d="M245 540L610 190" stroke="#007869" stroke-width="4"/><text x="540" y="190" font-size="26">S</text><text x="540" y="540" font-size="26">D</text>':'<path d="M40 136H650M40 200H650M40 264H650" stroke="#c9d8df"/>'}</svg>`});
     }
     if(path==='submissions/'+submissionId+'/frq-feedback/q5'){
      if(req.method()==='PUT'){
       assert(teacher);
       const body=req.postDataJSON();writes.push(body);
       if(fail){fail=false;return r.fulfill({status:503,json:{error:'暂时无法保存'}});}
       assert.equal(body.revision,rev);
       pins=body.pins;return send({...info(),revision:++rev,unpublished:true});
      }
      opened.push(path);
      if(retry){retry=false;return r.fulfill({status:503,json:{error:'原件读取中断'}});}
      return send(info());
     }
     if(path==='submissions/'+submissionId){
      const common={id:submissionId,assignmentId:'a01',status:'published',version:1,files:[],responses:{q5:{text:'Supply increases as cost falls.'}},publishedGrade:full?{...grade,total:5,questions:[{...grade.questions[0],score:5}]}:grade,assignment:{id:'a01',format:'mixed',title:'Unit 4 · FRQ 复习练习'}};
      if(teacher)return send({queue:[{id:submissionId}],submission:{...common,rubricSnapshot:rubric,studentName:'学生甲',studentId:'s01',jobId:'job'},initialFeedback:{question:'q5',submissionId,data:info()}});
      return send({submission:{...common,questions:rubric,frqFeedback:[{id:'q5',count:3}]}});
     }
     if(path==='learning'&&!teacher){
      const json=await (await r.fetch()).json();
      const m=json.mistakes?.find(m=>m.assignmentId==='a01'&&m.questionId==='q5');
      if(m)Object.assign(m,{type:'short',submissionId,questionImages:['first','second'],options:[],score:3,maxPoints:5});
      return send(json);
     }
     if(path==='mistakes/a01/q5/draft'&&req.method()==='GET')return send({draft:null,frq:{id:'q5',count:3,submissionId}});
     return r.continue();
    });
    const compactMenu=async(trigger,panel,maxWidth)=>{
      await click(trigger);
      const box=l(panel);
      await box.waitFor();
      await p.waitForTimeout(200);
      const bounds=await box.boundingBox();
      assert(bounds.width<=maxWidth&&bounds.x>=-1&&bounds.x+bounds.width<=width+1);
      assert(bounds.y>=-1&&bounds.y+bounds.height<=height+1);
      const last=box.locator('button:visible,a:visible').last();
      await last.scrollIntoViewIfNeeded();
      assert(await last.evaluate(el=>{
        const r=el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
      }));
      await p.keyboard.press('Escape');
      await box.waitFor({state:'hidden'});
    };
    const geometry=async()=>{
      await p.waitForTimeout(130);
      const result=await p.evaluate(()=>{
        const card=document.querySelector('.fi-notes:not([hidden])'),box=card.getBoundingClientRect();
        return [box.left,box.top,innerWidth-box.right,innerHeight-box.bottom,innerWidth-document.documentElement.scrollWidth,card.clientWidth-card.scrollWidth];
      });
      assert(result.every(x=>x>=-1),'overflow '+result);
    };
    const pin='.fa-pin[data-id="mark-0001"]',comment='.fi-notes [data-comment]';
    const inspect=async()=>{
      await l(pin).waitFor();await l(comment).waitFor();await geometry();
      assert.equal(await l(comment).textContent(),first.comment);
      assert.equal(await p.locator('dialog[open]').count(),1);
      assert.deepEqual(await p.locator('.frq-reader-view .fi-notes textarea,[data-fi-view=reference],.frq-reader-view [data-save]').evaluateAll(els=>els.map(e=>e.outerHTML.slice(0,120))),[]);
      await click(pin);await l(comment).waitFor({state:'hidden'});
      await click(pin);await geometry();await l(comment).waitFor();
      await l('[data-marks]').selectOption(third.id);await p.getByText(third.comment,{exact:true}).waitFor();
      await l('[data-marks]').selectOption(second.id);await p.getByText(second.comment,{exact:true}).waitFor();
      await geometry();await click('[data-dismiss]');await click('.fa-head [data-close]');
      await l('.frq-reader-view').waitFor({state:'detached'});
    };
    await p.goto(origin+'/homework/#assignments');
    await click('[data-filter=done]');await click('[href="#result/sub0001"]');
    await click('[data-frq]');await l(pin).waitFor();
    assert((await l('.frq-reader-view').boundingBox()).height>height*.9);await p.waitForTimeout(200);await shot('student');
    await inspect();assert(await l('[data-frq]').isVisible());
    await click('.v2-receipt [aria-label=关闭回执]');
    full=true;retry=true;
    await p.goto(origin+'/homework/#result/'+submissionId);
    await click('[data-frq-reader=all]');await click('.fi-sync [data-retry]');await inspect();
    await p.goto(origin+'/homework/#mistakes/a01/q5/edit');
    await l('.v3-studio').waitFor();
    if(width<768)await click('.v3-mobile [data-pane=question]');
    if(width<=600)await compactMenu('[popovertarget=v3-extra]','#v3-extra',180);
    await l('[data-correction-frq]').scrollIntoViewIfNeeded();await shot('correction');
    const correction=l('[name=correction]');
    const saved=await correction.inputValue();
    await click('[data-correction-frq]');await inspect();
    assert.equal(await correction.inputValue(),saved);assert(await l('.v3-studio').isVisible());
    assert.equal(writes.length,0);assert.equal(opened.length,4);
    teacher=true;
    await p.goto(origin+'/teacher/#work/review/'+submissionId+'/item-q5');
    const answer='[data-document-source=answer] .rv-stage';
    await l(answer+' img').waitFor();
    if(width<=600){
      await compactMenu('.rv-work-menu summary','.rv-work-menu>div',160);
      await compactMenu('.fi-document .rv-gallery-more summary','.fi-document .rv-gallery-more>div',140);
    }
    await click('[data-mode=bad]');await l(answer).scrollIntoViewIfNeeded();
    const bounds=await l(answer).boundingBox();
    const x=bounds.x+bounds.width*.32,y=bounds.y+bounds.height*.32;
    if(touch)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
    const input=l('.fi-notes textarea');
    await input.fill('均衡价格应下降。');await geometry();await shot('teacher');
    if(width<=600){
      assert((await l('.fi-notes').boundingBox()).width<=264);
      const font=async selector=>l(selector).evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
      assert(await font('[data-marks]')<=13);
      assert(await font('.fi-notes textarea')>=16);
      assert((await l('.fi-notes [data-save]').boundingBox()).height>=44);
    }
    if(width===1366)assert((await input.boundingBox()).x>x);
    await click('.fi-notes [data-save]');await input.waitFor({state:'hidden'});
    assert.equal(pins[0].comment,'均衡价格应下降。');
    await click('.fa-pin');await input.fill('补充横轴的数量。');fail=true;
    await click('.fi-notes [data-save]');
    await l('.fi-sync [data-retry]').waitFor();
    assert.equal(await input.inputValue(),'补充横轴的数量。');
    await click('.fi-notes [data-save]');await input.waitFor({state:'hidden'});
    assert.equal(pins[0].comment,'补充横轴的数量。');
    await click('.fa-pin');await click('.fi-notes [data-remove]');await l('.fa-pin').waitFor({state:'detached'});
    await click('.fa-tools [data-undo]');await input.waitFor();
    assert.equal(await input.inputValue(),'补充横轴的数量。');
    await click('.fi-notes [data-save]');await input.waitFor({state:'hidden'});
    assert.equal(pins.length,1);
    await click('.fa-pin');
    const long='新均衡'.repeat(200);await input.fill(long);await geometry();
    await input.press('Escape');await input.waitFor({state:'hidden'});
    await click('.fa-pin');assert.equal(await input.inputValue(),long);
    await click('.fi-notes [data-save]');await input.waitFor({state:'hidden'});
    assert.equal(pins[0].comment,long);
    assert.deepEqual(errors,[]);
    console.log('PASS',engine,width,'receipt, result, correction, pin, save, retry, delete and undo');
   }catch(e){await shot('failure');console.log(engine,width,p.url(),errors);throw e;}
   finally{await p.close();}
  }
 }finally{await browser.close();}
}
