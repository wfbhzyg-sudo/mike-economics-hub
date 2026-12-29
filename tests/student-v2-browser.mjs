// Run with the loopback scripts/ui-preview/server.mjs fixture. No live accounts.
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {createLibrary} from '../homework-server/library.mjs';
import {Readable} from 'node:stream';
import {PDFDocument} from 'pdf-lib';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836);
const out=process.env.CAPTURE_DIR||'test-results/student-v2';
await mkdir(out,{recursive:true});
const screens=[[1440,900],[834,1194],[390,844]];
const metrics=[];
for(const engine of (process.env.ENGINES||'chromium webkit').split(' ')){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
 for(const [width,height] of screens){
  const p=await browser.newPage({viewport:{width,height},hasTouch:width<1024});
  p.setDefaultTimeout(4500);
  const prefix=out+'/'+engine+'-'+width;
  const errors=[];
  p.on('console',msg=>{if(msg.type()!=='error')return;
    // WebKit reports the Chromium soft-keyboard viewport hint as a console error.
    if(engine==='webkit'&&msg.text()==='Viewport argument key "interactive-widget" not recognized and ignored.')return;
    errors.push(msg.text());});
  p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
  p.on('pageerror',err=>errors.push(err.stack||err.message));
  let attachment,submission,draft,exports=0;
  const records=new Map([['sub0001',{id:'sub0001',studentId:'s01',assignmentId:'a01',publishedGrade:true,rubricSnapshot:[{id:'q5'},{id:'round1'},{id:'round2'}]}]]);
  const library=createLibrary({
    requireAssignment:async id=>({id}),
    db:{get:async id=>records.get(id),put:async(_,n)=>records.set(n.id,n),tx:fn=>fn({})},
    files:{upload:async(bytes,meta)=>{
      const pages=(await PDFDocument.load(bytes)).getPageCount();
      assert.equal(pages,2);exports++;
      await writeFile(prefix+'.pdf',bytes);
      attachment={...meta,id:'demo-ink-pdf-'+exports,mime:'application/pdf',pages,size:bytes.length};
      records.set(attachment.id,attachment);
      return attachment;
    }}
  });
  await p.route('**/api/homework/**',async route=>{
    const req=route.request(),url=new URL(req.url()),path=url.pathname.slice(14);
    const send=json=>route.fulfill({json});
    if(path==='submissions/sub0001'&&url.searchParams.has('receipt')){
      const response=await route.fetch(),data=await response.json();
      const clips=[{fileId:'fixture',mime:'audio/wav',durationSec:2}];
      data.submission.voiceFeedback={items:[{questionId:'',clips},{questionId:'q5',clips}]};
      return send(data);
    }
    if(path==='live/bootstrap')return send({role:'student',viewer:'s01',classes:engine==='webkit'?[{sid:'demo',course:'micro',name:'AP 微观经济学 1 班'}]:[]});
    if(path==='self-practice/catalog')return send({course:'micro',courses:['micro'],units:[{unitId:'micro-unit-2',title:'Unit 2 · Supply and Demand',questionCount:60,topics:Array.from({length:14},(_,i)=>'2.'+(i+1)).map((id,i)=>({id,name:['Demand','Supply','Elasticity'][i]||'Practice '+id,count:20}))}],counts:[10,20,30,45,60]});
    if(path==='self-practice/attempts')return send({attempts:[]});
    if(path==='learning/my-report')return send({topics:[{unit:'micro-unit-2',id:'2.3',name:'弹性',rate:46}],weak:1,sampled:1});
    if(path==='learning'&&!req.headers().referer.includes('/teacher/')){
      const data=await (await route.fetch()).json();
      if(submission)for(const m of data.mistakes)if(m.assignmentId==='a01'&&m.questionId==='q5')Object.assign(m,submission.note,{progressStatus:'review',verification:submission.verification});
      data.performance=[{course:'micro',index:{value:65,level:4},focus:1,next:15,corrections:{total:5,done:2},axes:[2,4,3,5].map((band,i)=>({skill:i+1,band,count:12,value:band*18,references:[]}))}];
      return send(data);
    }
    if(path==='library/notes'||path==='library/notes/export'){
      const stream=Readable.from([req.postDataBuffer()||Buffer.alloc(0)]);stream.url=url.href;
      let result;
      await library.handle({req:stream,route:path.split('/'),method:req.method(),user:{id:'s01',role:'student'},json:(_,v)=>result=v});
      return send(result);
    }
    if(path.startsWith('files/demo-ink-pdf-'))return send({file:records.get(path.split('/')[1])});
    if(path==='mistakes/a01/q5/draft'){
      if(req.method()==='PUT')draft={...req.postDataJSON(),revision:(draft?.revision||0)+1};
      return send({draft});
    }
    if(path==='mistakes/a01/q5'&&req.method()==='PUT'){
      const payload=req.postDataJSON();
      assert.deepEqual(payload.files,[attachment.id]);assert.equal(payload.choice,'B');
      submission={note:{status:'review',revision:2,corrections:[{id:'qa',createdAt:new Date().toISOString(),...payload}]},verification:{status:'manual',revision:1,id:'v'}};
      return send(submission);
    }
    return route.continue();
  });
  const l=s=>p.locator(s).first();
  async function press(element){
    await element.waitFor();
    await element.scrollIntoViewIfNeeded();
    if(engine!=='webkit')return element.click();
    // WebKit's injected click listener can fail on top-layer controls.
    // Allow scrolling and transitions to finish, then verify the actual hit target.
    await p.waitForTimeout(220);
    const {x,y,width:w,height:h}=await element.boundingBox();
    if(width>=1024)await p.mouse.move(x+w/2,y+h/2);
    assert.ok(await element.evaluate((el,{x,y})=>el.contains(document.elementFromPoint(x,y)),
      {x:x+w/2,y:y+h/2}), 'Covered target '+element);
    if(width<1024)await p.touchscreen.tap(x+w/2,y+h/2);
    else await p.mouse.click(x+w/2,y+h/2,{delay:25});
    await p.waitForTimeout(100);
  }
  const click=s=>press(l(s));
  const shot=async name=>{
    await p.waitForTimeout(350);
    if(engine==='webkit'&&['tasks','analytics','mistakes','practice','course'].includes(name))
      {
        const invite=l('.v2-live a[href="/join?sid=demo"]');
        await invite.waitFor();
        const box=await invite.boundingBox();
        assert.ok(box.y>=47&&box.y+box.height<=(await p.locator('main').first().boundingBox()).y+1);
      }
    await p.screenshot({path:prefix+'-'+name+'.png'});
    const result=await p.evaluate(()=>{
      const els=[...document.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea')].filter(el=>{
        const r=el.getBoundingClientRect(),s=getComputedStyle(el);
        return r.width>2&&r.height>2&&s.visibility==='visible'&&s.opacity!=='0'&&(!document.querySelector('dialog[open]')||el.closest('dialog[open]'))&&
          document.elementsFromPoint(r.x+r.width/2,r.y+r.height/2).some(n=>el===n||el.contains(n));
      });
      const collisions=[];
      for(const [i,a] of els.entries())for(const b of els.slice(i+1)){
        if(a.contains(b)||b.contains(a))continue;
        // Top-layer surfaces deliberately cover the page. Check each layer independently.
        if(a.closest(':popover-open,dialog[open]')!==b.closest(':popover-open,dialog[open]'))continue;
        // Elements near the scroll edge may have parts of their box clipped by main.
        const visibleBox=el=>{
          const box=el.getBoundingClientRect();
          const clip=el.closest('main')?.getBoundingClientRect();
          if(!clip||el.closest(':popover-open,dialog[open]')||getComputedStyle(el).position==='fixed')return box;
          return {top:Math.max(box.top,clip.top),bottom:Math.min(box.bottom,clip.bottom),left:Math.max(box.left,clip.left),right:Math.min(box.right,clip.right)};
        };
        const x=visibleBox(a),y=visibleBox(b);
        if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>2&&Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>2)collisions.push([a.outerHTML.slice(0,90),b.outerHTML.slice(0,90)]);
      }
      const doc=document.documentElement, main=document.querySelector('main');
      return {width:doc.scrollWidth-doc.clientWidth,main:main.scrollWidth-main.clientWidth,collisions};
    });
    metrics.push({engine,viewport:{width,height},name,...result});
    console.log(engine,width,name,JSON.stringify(result).slice(0,420),errors.join('|').slice(0,240));
  };
  try{
    await p.goto(base+'/homework/#assignments');
    await l('[data-filter=done]').waitFor();await shot('tasks');
    assert.equal(await p.locator('#dock a.work-nav-item').count(),5);
    const order=await p.locator('#dock a.work-nav-item').evaluateAll(els=>els.map(a=>({hash:a.hash,x:a.getBoundingClientRect().x,y:a.getBoundingClientRect().y})).sort((a,b)=>a.y-b.y||a.x-b.x).map(a=>a.hash));
    assert.deepEqual(order,['#assignments','#grades','#mistakes','#library','#self-practice']);
    assert.equal(await p.locator('[data-filter=correct]').count(),0);
    const inline=await p.evaluate(()=>innerWidth>=960&&document.documentElement.dataset.uiMode!=='phone');
    const filterButton=l('[popovertarget=v2-filters]');
    assert.equal(await filterButton.isVisible(),!inline);
    if(!inline){await filterButton.click();await l('#v2-filters:popover-open').waitFor();}
    await l('#assignment-category').waitFor();await shot('filters');
    await l('#assignment-category').selectOption({index:1});
    await l('#student-assignment-order').selectOption('asc');
    assert.equal(await l('#student-assignment-order').inputValue(),'asc');
    if(!inline){
      await p.keyboard.press('Escape');
      await l('[popovertarget=v2-filters][data-active]').waitFor();
      await filterButton.click();
    }
    await click('[data-reset-category]');
    assert.equal(await l('#assignment-category').inputValue(),'');
    await click('[data-filter=submitted]');await click('[data-filter=done]');await click('[href="#result/sub0001"]');
    await l('.v2-receipt .primary').waitFor();await shot('receipt');
    assert.equal(await p.locator('.v2-receipt .tv-player').count(),2);
    assert.equal(await p.locator('.v2-receipt a .tv-player').count(),0);
    await click('.v2-receipt .primary');await l('.v3-studio [data-inline-close]').waitFor();
    await click('[data-inline-close]');await l('.v2-receipt .primary').waitFor();
    const count=async()=>Number((await l('.v2-context a').textContent()).match(/\d+/)?.[0]);
    const before=await count();
    await l('.v2-receipt [data-whole]').waitFor();
    await click('.v2-receipt .primary');
    await l('#correction-form').waitFor({state:'attached'});
    if(width<768)await click('[data-pane=edit]');
    await click('[data-correct-choice=B]');await click('.correction-modes [data-mode=ink]');
    const canvas=l('[data-ink-host] canvas.ink-canvas');
    await canvas.waitFor();await shot('editor');
    if(width<768){
      await click('.v3-peek');await l('.correction-reference-body').waitFor();await shot('peek');await click('.v3-peek');
      await click('[popovertarget=v3-extra]');await l('#v3-extra:popover-open').waitFor();await shot('tools');
      await p.keyboard.press('Escape');
    }
    if(width===834){
      await click('[data-collapse-reference]');await l('.v3-studio[data-folded]').waitFor();await shot('fold');
      await click('.v3-peek');await l('.correction-reference-body').waitFor();
    }
    await click('[aria-label="订正附件"]');await l('.correction-files:popover-open').waitFor();await shot('files');
    await click('[aria-label="订正附件"]');
    await click('.correction-modes [data-mode=text]');await l('[name=correction]').waitFor();
    await click('.correction-modes [data-mode=ink]');
    const full=p.getByRole('button',{name:'全屏',exact:true}).first();
    await press(full);await l('dialog.ink-fullscreen[open]').waitFor();await shot('fullscreen');
    await click('dialog.ink-fullscreen header button');
    await l('dialog.ink-fullscreen[open]').waitFor({state:'detached'});
    await click('[data-nb-tool=pen]');
    if(!(await l('[data-pen-color]').isVisible()))await click('[data-nb-tool=pen]');
    await l('[data-pen-color]').waitFor();await shot('pen');
    await press(p.locator('[data-pen-color]').nth(2));
    await p.waitForFunction(()=>document.querySelectorAll('[data-pen-color]')[2]?.getAttribute('aria-pressed')==='true');
    await p.keyboard.press('Escape');
    await l('.ink-scroll').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    await p.waitForTimeout(300);
    const {x,y}=await canvas.evaluate(el=>{
      const box=el.getBoundingClientRect(),viewport=el.closest('.ink-scroll').getBoundingClientRect();
      const x=Math.max(box.x,viewport.x)+42;
      for(let y=Math.max(box.y,viewport.y,0)+50;y+50<Math.min(box.bottom,viewport.bottom,innerHeight);y+=12){
        if([[x,y],[x+60,y+45],[x+100,y+6]].every(([u,v])=>document.elementFromPoint(u,v)?.closest('.ink-sheet, .writing-ink canvas, .ink-text-layer')))return {x,y};
      }
      throw Error('No visible area to draw on the answer sheet');
    });
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+60,y+45,{steps:12});await p.mouse.move(x+100,y+6,{steps:8});await p.mouse.up();
    // Ink persists off the pointer path. Either the local draft or the server receipt must contain a stroke.
    const recorded=async()=>await p.evaluate(()=>Object.keys(localStorage).some(key=>key.startsWith('mike-ink:')&&JSON.parse(localStorage[key]).pages[0].length>0))||[...records.values()].some(n=>n.pages?.[0]?.length);
    for(let n=0;n<30&&!await recorded();n++)await p.waitForTimeout(50);
    assert.ok(await recorded(),'No pen stroke was recorded');
    await click('[data-ink-host] [data-add]');await shot('page2');
    await click('.v3-summary');
    await l('.v3-check[open]').waitFor();
    assert(await l('.v3-check').evaluate(d=>d.offsetHeight<innerHeight*.75 && d.scrollWidth<=d.clientWidth+1));
    await click('.v3-check button:has-text("清空")');
    await click('.v3-check button:has-text("撤销")');await click('.v3-check [data-close]');
    if(await l('#v3-extra:popover-open').isVisible())await p.keyboard.press('Escape');
    await click('[data-correction-save=next]');
    await p.waitForFunction(n=>document.querySelector('.v2-context a')?.textContent.includes(String(n-1)),before);
    assert.equal(await count(),before-1);assert.equal(exports,1);assert.ok(submission);
    if(await l('.v3-studio').isVisible())await click('[data-inline-close]');
    if(width===834){
      submission.verification={status:'revise',revision:2,id:'v'};
      draft={...draft,...submission.note.corrections[0],revision:3};
      await p.goto(base+'/homework/#mistakes/a01/q5/edit');
      await canvas.waitFor();await shot('revise');
      await p.waitForFunction(()=>!document.querySelector('[data-ink-host] [data-next]')?.disabled);
      assert.equal(await l('[aria-label="订正附件"]').textContent(),'附件 1');
      await click('[data-correction-save=next]');
      await p.waitForFunction(n=>document.querySelector('.v2-context a')?.textContent.includes(String(n-1)),before);
      assert.equal(exports,1);
    }
    await p.waitForTimeout(380);
    if(await l('.v3-studio').isVisible())await click('.correction-heading-info a[href="#mistakes"],[data-inline-close]');
    await click('#dock a[href="#grades"]');await l('[data-point]').waitFor();await shot('analytics');
    assert.equal(await p.locator('.gj-work').count(),0);
    await click('[data-open-grade]');await l('.v2-receipt .v2-score').waitFor();await click('[aria-label=关闭回执]');
    await click('[data-point]');await l('.v2-receipt .v2-score').waitFor();await click('[aria-label=关闭回执]');
    await l('[data-bill]').scrollIntoViewIfNeeded();await shot('bill');
    await click('[data-chapters] a[href^="#library"]');await l('.v2-review').waitFor();await shot('course');
    await click('#dock a[href="#grades"]');await click('[data-chapters] a[href^="#self-practice"]');
    await l('[data-topic="2.3"]:checked').waitFor({state:'attached'});await shot('practice');
    if(width<768){
      const boxes=await p.evaluate(()=>['.sp-picker','.sp-create-actions','#dock'].map(q=>document.querySelector(q).getBoundingClientRect().toJSON()));
      const [picker,actions,dock]=boxes;
      assert(picker.bottom<=actions.top&&actions.bottom<=dock.top&&actions.width>=picker.width-2,JSON.stringify(boxes));
      await l('.sp-picker').evaluate(el=>{el.scrollTop=el.scrollHeight});
      await l('[data-topic="2.14"]').waitFor();
      assert.ok(await l('[data-topic="2.14"]').evaluate(el=>el.getBoundingClientRect().bottom<=document.querySelector('.sp-create-actions').getBoundingClientRect().top));
      await click('[data-view-mode=recent]');await l('.sp-recent').waitFor();await shot('recent');await click('[data-view-mode=create]');}
    assert.ok(await l('#sp-rules').isVisible());
    await click('[data-weak-topics]');await click('#dock a[href="#mistakes"]');await l('.mistake-row').waitFor();await shot('mistakes');
    // The last answer leaves the pending list. Check the summary as well as both writes.
    const learning=await (await p.request.get(base+'/api/homework/learning?mistakeBook=1')).json();
    const example=learning.mistakes.find(m=>m.assignmentId==='a01'&&m.questionId==='q5');
    const pair=[1,2].map(n=>({...example,questionId:'round'+n,questionNumber:n,corrections:[],occurrences:[],status:'todo',progressStatus:'todo'}));
    const drafts=new Map(), submitted=[];
    await p.route('**/api/homework/learning?**',r=>r.fulfill({json:{...learning,mistakes:pair,pendingCount:2-submitted.length}}));
    await p.route(/\/api\/homework\/mistakes\/a01\/round[12](?:\/draft)?$/,r=>{
      const req=r.request(),path=new URL(req.url()).pathname;
      const item=pair.find(m=>path.includes('/'+m.questionId));
      if(path.endsWith('/draft')){
        if(req.method()==='PUT')drafts.set(item,{...req.postDataJSON(),revision:(drafts.get(item)?.revision||0)+1});
        return r.fulfill({json:{draft:drafts.get(item)||null}});
      }
      const payload=req.postDataJSON();
      submitted.push([item.questionId,payload.choice,payload.correction]);
      const note={status:'review',revision:2,corrections:[{id:item.questionId,createdAt:new Date().toISOString(),...payload}]};
      const verification={status:'manual',revision:1,id:'review-'+item.questionId};
      Object.assign(item,note,{progressStatus:'review',verification});
      return r.fulfill({json:{note,verification}});
    });
    await p.evaluate(()=>window.dispatchEvent(new Event('student:correction')));
    await click('.v2-context a');
    const focusCount=l('[data-focus-copy]:has-text("2 题待订正")');
    await focusCount.waitFor({state:'attached'});
    if (width<768 && await focusCount.getAttribute('data-repeat-count')!==null) {
      // On phones the active bucket carries the count exactly once.
      await l('[data-bucket=todo]:has-text("待订正 2")').waitFor();
      assert.equal(await focusCount.isVisible(),false);
    } else await focusCount.waitFor();
    await click('#topic-start');
    await l('.correction-question-nav[data-position="1 / 2"]').waitFor({state:'attached'});
    if(width<768)await click('[data-pane=edit]');
    await click('[data-correction-save=next]');await l('.v3-choice-hint:not(:empty)').waitFor();
    await click('[data-mode=text]');await l('[name=correction]').fill('保留未提交的文字');
    await click('[data-correction-nav=next]');await l('.correction-question-nav[data-position="2 / 2"]').waitFor({state:'attached'});
    assert.equal(submitted.length,0);
    await click('[data-correction-nav=prev]');
    await l('.correction-question-nav[data-position="1 / 2"]').waitFor({state:'attached'});
    assert.equal(await l('[name=correction]').inputValue(),'保留未提交的文字');
    for(const n of [1,2]){
      await l('.correction-question-nav[data-position="'+n+' / 2"]').waitFor({state:'attached'});
      if(width<768)await click('[data-pane=edit]');
      await click('[data-mode=text]');await click('[data-correct-choice=B]');
      await l('[name=correction]').fill('订正理由 '+n);
      await click('[data-mode=photo]');await click('[data-mode=text]');
      assert.equal(await l('[name=correction]').inputValue(),'订正理由 '+n);
      if(n===2)assert.match(await l('[data-correction-save=next]').innerText(),/完成本轮/);
      await click('[data-correction-save=next]');
    }
    await l('#topic-progress:has-text("待订正 0 题 · 待验收 2 题")').waitFor();
    assert.equal(await p.locator('.mistake-row').count(),0);
    assert.deepEqual(submitted,[['round1','B','新答案：B\n订正理由 1'],['round2','B','新答案：B\n订正理由 2']]);
    await shot('completed');
    await p.goto(base+'/teacher/#work/assignments');await l('.assignment-management-row').waitFor();await shot('teacher');
    assert.equal(await p.locator('[data-student-v2]').count(),0);
    assert.deepEqual(errors,[]);
  }catch(e){console.error(e.message,errors,await p.locator('body').innerText().then(v=>v.slice(0,260)));await p.screenshot({path:prefix+'-fail.png'});if(!process.env.EXPLORE)throw e;}
  finally{await p.close();}
 }
 }finally{await browser.close();}
}
await writeFile(out+'/geometry.json',JSON.stringify(metrics,null,2));
for(const m of metrics){assert.equal(m.width,0);assert.equal(m.main,0);assert.deepEqual(m.collisions,[]);}
