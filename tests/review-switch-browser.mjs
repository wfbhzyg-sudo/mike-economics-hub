// Start scripts/ui-preview/server.mjs first. All submission reads/writes are synthetic.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.env.PREVIEW_PORT||18836);
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const [width,height] of [[1366,768],[820,1180],[390,844]]){
   const touch=width<1000;
   const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch});
   p.setDefaultTimeout(8000);
   const errors=[],reads=[],writes=[];
   p.on('pageerror',e=>errors.push(e.message));
   const l=s=>p.locator(s).first();
   const click=async s=>touch?l(s).tap():l(s).click();
   const stem='[data-document-source=question]',answer='[data-document-source=answer]';
   const rubric=[1,2].map(n=>({id:'q'+n,type:'short',maxPoints:5,questionImages:n===2?['stem2','stem2b','stem2c']:['stem1']}));
   const data=(id,q)=>({question:q,version:id+q,marks:id==='a'?[{id:'mark-0001',source:'question',kind:'good',fileId:q==='q2'?'stem2c':'stem1',page:1,x:.5,y:.4,comment:'甲的评语'}]:[],revision:0,unpublished:false,documents:{
    question:{files:rubric.find(row=>row.id===q).questionImages.map(id=>({id,mime:'image/svg+xml',pages:1,size:400}))},
    answer:{files:[],text:id+'-'+q+' 作答'}
   }});
   let retrySlice=width===820;
   let fail=false,conflict=false,changedVersion=false;
   await p.route('**/api/homework/**',async r=>{
    const req=r.request(),url=new URL(req.url()),path=url.pathname.slice(14);
    if(req.method()==='GET'&&!path.startsWith('companion/'))reads.push(path);
    if(path.startsWith('files/stem')){
      if(path==='files/stem2b'&&retrySlice){retrySlice=false;return r.abort();}
      if(path==='files/stem2')await new Promise(resolve=>setTimeout(resolve,90));
      const w=path.endsWith('b')?1600:817,h=path.endsWith('b')?1400:path.endsWith('c')?920:462;
      return r.fulfill({contentType:'image/svg+xml',headers:{'Cache-Control':'no-store'},body:`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><text x="10" y="30">${path}</text></svg>`});
    }
    const match=/^submissions\/([abc])(?:\/(.+))?$/.exec(path);
    if(!match)return r.continue();
    const [,id,action]=match;
    if(req.method()!=='GET'){
      const body=req.postDataJSON();
      writes.push({id,action,body});
      if(action==='review-draft'){
        if(conflict)return r.fulfill({status:503,json:{error:'暂时无法保存'}});
        return r.fulfill({json:{draft:{revision:body.revision+1}}});
      }
      if(action?.startsWith('frq-feedback/'))return r.fulfill({json:{revision:1,unpublished:true}});
      if(action==='publish')return r.fulfill({json:{ok:true}});
      throw Error('unexpected write '+path);
    }
    if(action?.startsWith('frq-feedback/'))return r.fulfill({json:data(id,action.split('/')[1])});
    if(action?.startsWith('frq-reference/'))return r.fulfill({json:{files:[]}});
    if(id!=='a')await new Promise(resolve=>setTimeout(resolve,260));
    if(fail)return r.fulfill({status:503,json:{error:'模拟读取中断'}});
    const q=url.searchParams.get('feedback')||'q1',templateHit=!changedVersion&&url.searchParams.get('template')==='paper1';
    return r.fulfill({json:{queue:['a','b','c'].map(id=>({id})),reviewTemplate:'paper1',templateHit,
     submission:{id,studentName:'同学'+id,studentId:'u-'+id,version:changedVersion?2:1,assignmentId:'paper',status:'needs_review',jobId:'job-'+id,files:[],
      ...(!templateHit?{rubricSnapshot:rubric,assignment:{id:'paper',title:'FRQ 练习',version:1,format:'mixed'}}:{}),
      suggestedGrade:{questions:rubric.map(({id:q})=>({id:q,score:id==='a'?1:id==='b'?2:3}))}},
     initialFeedback:{submissionId:id,question:q,data:data(id,q)}}});
   });
   // Only the destination student has a local recovery journal.
   await p.addInitScript(()=>{
    sessionStorage.setItem('hw-review-edits:preview-teacher:b:job-b',JSON.stringify({revision:0,rows:[{id:'q2',value:'3'}]}));
   });
   await p.goto(origin+'/teacher/#work/review/a/item-q2');
   await l(stem+' .rv-stage img').waitFor();
   const slices=stem+' .rv-slice img';
   if(width===820)await click(stem+' .rv-slice button');
   await p.locator(slices).nth(2).waitFor();
   const checkSlices=async()=>{
    const rects=await p.locator(slices).evaluateAll(imgs=>imgs.map(img=>{
      const {width,height,y,bottom}=img.getBoundingClientRect();
      return {width,height,y,bottom,id:img.src.split('/').pop(),ratio:img.naturalHeight/img.naturalWidth};
    }));
    assert.deepEqual(rects.map(r=>r.id),['stem2','stem2b','stem2c']);
    for(const [i,r] of rects.entries()){
      assert(r.width>0&&Math.abs(r.height-r.width*r.ratio)<1,JSON.stringify(rects));
      if(i)assert(Math.abs(r.y-rects[i-1].bottom)<1);
    }
    assert.equal(await p.locator(stem+' [data-page]:visible,'+stem+' [data-gallery=next]:visible,'+stem+' [data-gallery=album]:visible').count(),0);
    return rects;
   };
   const rects=await checkSlices();
   await l(stem+' .fa-pin').waitFor();
   const point=await l(stem+' .fa-pin').evaluate(el=>{const r=el.getBoundingClientRect();return r.top+r.height/2;});
   assert(Math.abs(point-rects[2].y-rects[2].height*.4)<1);
   await l(stem+' .rv-viewport').evaluate(el=>{el.scrollTop=el.scrollHeight;});
   assert(await l(stem+' .rv-viewport').evaluate(el=>el.scrollTop+el.clientHeight>=el.scrollHeight-1));
   if(width===1366){
    const more=stem+' .rv-gallery-more summary';
    await click(more);
    assert.equal(await p.locator(stem+' .rv-download:visible').count(),3);
    await click(stem+' [data-gallery=rotate]');
    const rotated=await p.locator(slices).nth(2).boundingBox();
    const pin=await l(stem+' .fa-pin').boundingBox();
    assert(Math.abs(pin.x+pin.width/2-rotated.x-.6*rotated.width)<1);
    for(let i=0;i<3;i++){await click(more);await click(stem+' [data-gallery=rotate]');}
    await checkSlices();
   }
   if(width===1366){
    await click(stem+' [data-gallery=plus]');
    await l(stem+' .rv-viewport').evaluate(el=>{el.scrollTop=56;});
   }
   const selectors=['.review-studio','.rv-score-panel','#review-form','[name=score]','.fa-tools',stem,stem+' .rv-stage img'];
   await p.evaluate(ss=>{
    window.nodes=ss.map(q=>document.querySelector(q));
    window.nodes[0].style.setProperty('--score-width','318px');
    window.addEventListener('click',()=>{window.started=performance.now();},{capture:true});
   },selectors);
   const retained=()=>p.evaluate(ss=>ss.every((q,i)=>document.querySelector(q)===window.nodes[i]),selectors);
   const next='[data-student=next]';
   const turn=p.waitForRequest('**/api/homework/submissions/b?*');
   reads.length=0;
   await click(next);
   await turn;
   const stable=await retained();
   await p.locator('.rv-heading strong').getByText('同学b').waitFor();
   await p.locator(answer+' article').waitFor();
   const same=await retained();
   const ms=await p.evaluate(()=>Math.round(performance.now()-window.started));
   console.log(engine,width,{stable,same,ms,reads});
   assert(stable&&same);
   await checkSlices();
   assert.deepEqual(reads,['submissions/b']);
   if(width===1366){
    assert.equal(await l(stem+' .rv-zoom').textContent(),'125%');
    assert.equal(await l(stem+' .rv-viewport').evaluate(el=>el.scrollTop),56);
   }
   assert.equal(await l(answer+' article').textContent(),'b-q2 作答');
   assert.equal(await l('[data-grade][data-active=true] input').inputValue(),'3');
   assert.equal(await p.locator('.fa-pin').count(),0);
   assert.equal(await l('.fi-notes textarea').inputValue(),'');
   assert.equal(await l('.review-studio').evaluate(el=>el.style.getPropertyValue('--score-width')),'318px');
   assert(!await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1));
   assert(p.url().endsWith('#work/review/b'));
   fail=true;
   await click(next);
   await p.waitForFunction(()=>!document.querySelector('.review-studio').inert&&document.querySelector('.rv-error').textContent);
   assert(await retained());assert(p.url().endsWith('#work/review/b'));
   fail=false;
   if(width===1366){
    conflict=true;
    await l('[data-grade][data-active=true] input').fill('4');
    await click(next);
    await l('.rv-save-retry').waitFor();
    assert.equal(await l('[data-grade][data-active=true] input').inputValue(),'4');
    assert(p.url().endsWith('#work/review/b'));
    conflict=false;
    await click('.rv-save-retry');
    await l('.rv-save-retry').waitFor({state:'hidden'});
    assert(writes.every(w=>w.id==='b'&&w.body.jobId==='job-b'&&w.body.question.id==='q2'));
    await click('.rv-publish');
    await p.getByText('c-q2 作答',{exact:true}).waitFor();
    assert.equal(writes.at(-1).id,'b');assert.equal(writes.at(-1).action,'publish');
    assert.equal(writes.at(-1).body.questions[1].score,4);
    assert(await retained());
   }else{
    await p.setViewportSize({width:height,height:width});
    await click(next);
    await p.getByText('c-q2 作答',{exact:true}).waitFor();
    assert(await retained());
   }
   await click('[data-student=prev]');
   await p.getByText('b-q2 作答',{exact:true}).waitFor();
   assert(await retained());
   await p.goBack();await p.getByText('c-q1 作答',{exact:true}).waitFor();
   // Different question, same class: check a warmed image is consumed once.
   await p.waitForTimeout(600);
   const requestCount=()=>reads.filter(v=>v==='files/stem2').length;
   const before=requestCount();
   const select='[data-qid=q2] .rv-question-id:visible,[data-question=next]:visible';
   if(!await l(select).count())await click('.rv-expand');
   await click(select);
   await p.getByText('c-q2 作答',{exact:true}).waitFor();
   await l(stem+' .rv-stage img').waitFor();
   if(width===1366)assert.equal(requestCount(),before);
   if(width===1366){
    // A late detail must never reclaim the workspace after Back.
    const previous=p.waitForRequest('**/api/homework/submissions/b?*');
    await click('[data-student=prev]');
    await previous;
    await p.goBack();
    await p.getByText('b-q1 作答',{exact:true}).waitFor();
    assert(p.url().endsWith('#work/review/b'));
    await p.goBack();
    await p.getByText('a-q2 作答',{exact:true}).waitFor();
    await p.waitForTimeout(380);
    assert(p.url().endsWith('#work/review/a/item-q2'));
    await l(stem+' .fa-pin').click();
    await l('.fi-notes textarea').fill('仅供甲复核');
    await click('[data-mode=bad]');
    const middle=p.locator(slices).nth(1);
    await middle.evaluate(img=>img.scrollIntoView({block:'center',inline:'center',behavior:'instant'}));
    const box=await middle.boundingBox();
    await p.mouse.click(box.x+box.width/2,box.y+box.height/2);
    await p.locator(stem+' .fa-pin').nth(1).waitFor();
    await click(next);
    await p.getByText('b-q2 作答',{exact:true}).waitFor();
    assert.equal(writes.at(-1).id,'a');
    assert.equal(writes.at(-1).body.pins[0].comment,'仅供甲复核');
    const pin=writes.at(-1).body.pins[1];
    assert.equal(pin.fileId,'stem2b');assert.equal(pin.page,1);
    assert(Math.abs(pin.x-.5)<.02&&Math.abs(pin.y-.5)<.02,JSON.stringify(pin));
    assert.equal(await l('.fi-notes textarea').inputValue(),'');
    assert.equal(await p.locator('.fa-pin').count(),0);
   }
   if(width===1366){
    await p.evaluate(ss=>{window.nodes=ss.map(q=>document.querySelector(q));},selectors);
    changedVersion=true;
    await click(next);
    await p.getByText('c-q1 作答',{exact:true}).waitFor();
    assert(!await retained(),'version change must discard the previous studio');
   }
   assert.deepEqual(errors,[]);
   await p.close();
  }
 }finally{await browser.close();}
}
