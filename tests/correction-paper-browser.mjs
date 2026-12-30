// Run against the disposable scripts/ui-preview/server.mjs fixture only.
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL || 'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18836)+'/homework/';
const shots=process.env.CAPTURE_DIR;
if(shots)await mkdir(shots,{recursive:true});
const diagram='demo-graph', parts='correction-parts';
const sizes=[[768,1024],[1440,900],[1194,834],[834,1194],[390,844],[360,740]];
const near=(a,b,t=2)=>assert.ok(Math.abs(a-b)<=t,`${a} differs from ${b}`);

async function fixture(page){
  await page.route('**/api/homework/learning?**',async route=>{
    const json=await (await route.fetch()).json();
    const m=json.mistakes.find(x=>x.assignmentId==='a01'&&x.questionId==='q5');
    Object.assign(m,{assignmentVersion:3,bankVersion:7,source:'assignment',questionImages:[diagram,parts],type:'short',assignmentTitle:'微观经济学 · 供求与均衡',
      options:[],originalChoice:'',prompt:'Show how an increase in demand affects market equilibrium.',
      feedback:'在图上标出原均衡与新均衡的位置。'});
    await route.fulfill({json});
  });
  await page.route('**/api/homework/submissions/sub0001',async route=>{
    const json=await (await route.fetch()).json();
    json.submission.responses={...json.submission.responses,q5:{text:'The equilibrium price rises.'}};
    await route.fulfill({json});
  });
  await page.route('**/api/homework/files/'+parts+'**',route=>route.fulfill({contentType:'image/svg+xml',
    body:'<svg xmlns="http://www.w3.org/2000/svg" width="540" height="98"><g font-family="Georgia" font-size="19" fill="#142c42"><text x="8" y="25">(a) Draw the new demand curve.</text><text x="8" y="64">(b) Explain how equilibrium price and quantity change.</text></g></svg>'}));
}

function gesture(paper) {
  const target=paper.querySelector('img,.correction-prompt');
  const r=paper.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+Math.min(85,r.height/2);
  const fixed=()=>['.correction-editor','.v3-comment','.correction-save-actions','.ink-canvas'].map(s=>{
    const el=document.querySelector(s);
    if(!el)return null;
    const {x,y,width,height}=el.getBoundingClientRect();
    return [x,y,width,height];
  });
  function send(type,d,dx=0,extra={}){
    const event=new Event(type,{bubbles:true,cancelable:true});
    const touches=d?[-1,1].map((k,i)=>({identifier:i,target,clientX:cx+dx+k*d,clientY:cy,...(i?extra:{})})):[];
    Object.defineProperty(event,'touches',{value:touches});
    target.dispatchEvent(event);
    return event.defaultPrevented;
  }
  const before=fixed(),initial=target.getBoundingClientRect().width;
  const excluded=[send('touchstart',24,0,{target:document.querySelector('.correction-editor')}),
    send('touchstart',24,0,{touchType:'stylus'})];
  send('touchcancel',0);
  const handled=send('touchstart',24);
  send('touchmove',60);
  const left=paper.scrollLeft;
  send('touchmove',60,-18);
  send('touchend',0);
  return {before,after:fixed(),handled,excluded,ratio:target.getBoundingClientRect().width/initial,
    drift:paper.scrollLeft-left,viewport:visualViewport.scale,marks:paper.querySelectorAll('.mark-layer i').length};
}

async function run(browser,engine,width,height){
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<1400,isMobile:width<1024,reducedMotion:'reduce'});
  try{
    page.setDefaultTimeout(6500);
    const errors=[],writes=[];
    page.on('pageerror',err=>errors.push(err.message));
    page.on('request',req=>{if(req.method()!=='GET'&&req.url().includes('/mistakes/'))writes.push(req.method());});
    await fixture(page);
    await page.route('**/api/homework/library/notes?**',r=>r.fulfill({
      status:409,json:{error:'测试中断，仅重试当前纸面'}
    }),{times:1});
    const l=s=>page.locator(s);
    const shot=async name=>{
      if(!shots||width===360)return;
      await page.screenshot({path:`${shots}/${engine}-${width}-${name}.png`,animations:'disabled'});
    };
    const reports=new Map(),sent=[];
    let firstFailure=true;
    await page.route('**/api/homework/question-issues*',async route=>{
      const req=route.request();
      if(req.method()==='GET'){
        const params=new URL(req.url()).searchParams;
        return route.fulfill({json:{item:reports.get(params.get('questionId'))||null}});
      }
      const body=req.postDataJSON();
      if(firstFailure){
        firstFailure=false;
        return route.fulfill({status:503,json:{error:'反馈暂时未送达'}});
      }
      sent.push(body);
      const item={status:'open',reason:body.reason,note:body.note};
      reports.set(body.questionId,item);
      await route.fulfill({json:{item}});
    });
    const openIssue=async()=>{
      const menu=l('[popovertarget=v3-extra]');
      if(await menu.isVisible()){
        await menu.click();
        await shot('tools');
      }
      const action=l('#v3-extra [data-question-issue]');
      assert.equal(await action.count(),1);
      assert.equal(await action.innerText(),'题目反馈');
      const bounds=await action.boundingBox();
      assert(bounds.x>=0 && bounds.x+bounds.width<=width+1);
      if(width<1400)assert(bounds.height>=44);
      assert(await l('.correction-heading-info').evaluate(e=>e.scrollWidth<=e.clientWidth+1));
      await action.click();
      const d=l('.student-issue-dialog[open]>form');
      await d.waitFor();
      assert.equal(await l('#v3-extra:popover-open').count(),0);
      assert(await d.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
      return d;
    };
    const issueCheck=async()=>{
      let d=await openIssue();
      await d.locator('select').selectOption({label:'题干看不清'});
      await d.locator('textarea').fill('第二张图表注释不清晰');
      await d.locator('[data-close]').click();
      d=await openIssue();
      assert.equal(await d.locator('textarea').inputValue(),'第二张图表注释不清晰');
      await d.locator('[type=submit]:enabled').waitFor();
      await shot('issue');
      await d.locator('[type=submit]').click();
      await d.getByText('反馈暂时未送达').waitFor();
      assert.equal(sent.length,0);
      await d.locator('[type=submit]').click();
      await d.getByText(/已报告/).waitFor();
      assert.deepEqual(sent,[{source:'assignment',assignmentId:'a01',questionId:'q5',version:3,reason:'题干看不清',note:'第二张图表注释不清晰'}]);
      await d.locator('[data-close]').click();
      d=await openIssue();
      await d.getByText(/等待教师查看/).waitFor();
      assert.equal(await d.locator('[type=submit]').isVisible(),false);
      await d.locator('[data-close]').click();
    };
    const pane=l('.correction-paper'),zoom=l('#correction-zoom'),pen=l('.correction-reference .question-pen');
    const full=l('.paper-expand');
    const showQuestion=async()=>{
      if(width<768)await l('.v3-mobile [data-pane=question]').click();
      await pane.waitFor();
    };
    const decode=()=>pane.evaluate(async p=>{await Promise.all([...p.querySelectorAll('img')].map(img=>img.decode()));});
    const position=()=>pane.evaluate(p=>[+p.dataset.stemScale,p.scrollLeft,p.scrollTop]);
    await page.goto(base+'#mistakes/a01/q5');
    await showQuestion();
    await decode();
    await l('.correction-answer-text').waitFor({state:'attached'});
    await issueCheck();
    assert.match(await l('.correction-answer-text').innerText(),/equilibrium price rises/);
    assert.equal(await pane.locator('.question-slice').count(),2);
    assert.equal(await pane.evaluate(p=>p.closest('[data-frq-question]').scrollHeight<=p.closest('[data-frq-question]').clientHeight+1),true);
    if(width<768)await l('.v3-mobile [data-pane=edit]').click();
    const retry=l('[data-ink-host] .answer-sheet-status button');
    await retry.waitFor();
    assert.ok((await retry.boundingBox()).height>=44);
    assert.match(await l('[data-ink-host] [role=alert]').innerText(),/测试中断/);
    await retry.click();
    await l('[data-ink-host] .ink-canvas').waitFor();
    assert.equal(await retry.count(),0);
    if(width<768)await showQuestion();
    await shot('fit');
    await pen.click();
    const test=await pane.evaluate(gesture);
    assert.deepEqual(test.excluded,[false,false]);
    assert.ok(test.handled);
    near(test.ratio,2.5,.02);
    near(test.drift,18);
    assert.deepEqual(test.before,test.after);
    assert.equal(test.viewport,1);
    assert.equal(test.marks,0);
    if(width===1194){
      const r=await pane.boundingBox();
      await page.mouse.move(r.x+60,r.y+52);
      await page.mouse.down();
      await page.mouse.move(r.x+156,r.y+52,{steps:4});
      await page.mouse.up();
      assert.equal(await pane.locator('.mark-layer i').count(),1);
      await l('.question-tools [aria-label="撤销最近一次高亮"]').click();
      assert.equal(await pane.locator('.mark-layer i').count(),0);
    }
    await pen.click();
    const saved=await position();
    assert.ok(saved[1]>0);
    await shot('zoom');
    await full.click();
    await l('dialog.correction-reading[open]').waitFor();
    if(width===1194)await shot('reading');
    assert.deepEqual(await position(),[1,0,0]);
    await zoom.click();
    near((await position())[0],1.8,.01);
    if(width===1194)await shot('full');
    await page.keyboard.press('Escape');
    await l('dialog.correction-reading[open]').waitFor({state:'detached'});
    (await position()).forEach((v,i)=>near(v,saved[i],.02));
    assert.ok(await full.evaluate(b=>b===document.activeElement));
    await full.click();
    await full.click();
    await zoom.click();
    assert.equal((await position())[0],1);
    await l('#correction-text').click();
    assert.ok(await l('#correction-accessible').isVisible());
    await l('#correction-text').click();
    assert.equal(await l('#correction-accessible').isVisible(),false);
    const scales=await pane.evaluate(p=>{
      const simulate=(name,scale)=>{
        const e=new Event(name,{bubbles:true,cancelable:true});
        Object.defineProperty(e,'scale',{value:scale});
        p.dispatchEvent(e);
      };
      simulate('gesturestart',1);simulate('gesturechange',2);simulate('gestureend',2);
      const values=[+p.dataset.stemScale];
      for(const deltaY of [-500,500]){
        p.dispatchEvent(new WheelEvent('wheel',{ctrlKey:true,deltaY,cancelable:true,clientX:140,clientY:170}));
        values.push(+p.dataset.stemScale);
      }
      return values;
    });
    assert.deepEqual(scales,[2,4,1]);
    if(width>=1024){
      const split=l('.v3-split');
      await split.press('ArrowRight');
      assert.equal(await split.getAttribute('aria-valuenow'),'51');
      await split.dblclick();
      assert.equal(await split.getAttribute('aria-valuenow'),'48');
      await l('[data-collapse-reference]').click();
      assert.equal(await pane.isVisible(),false);
      await l('[data-collapse-reference]').click();
    }
    await zoom.click();
    await pane.evaluate(p=>{p.scrollLeft=52;p.scrollTop=60;});
    await l('.v3-history summary').click();
    await l('.v3-history summary').click();
    assert.deepEqual(writes,[]);
    const prior=await position();
    if(width<768)await l('.v3-mobile [data-pane=edit]').click();
    await l('[data-correction-nav=prev]').click();
    await l('.correction-paper[data-question-format=text]').waitFor({state:'attached'});
    await showQuestion();
    assert.equal((await position())[0],1);
    const text=await pane.evaluate(gesture);
    near(text.ratio,2.5,.02);
    assert.deepEqual(text.before,text.after);
    await zoom.click();
    await shot('text');
    if(width<768)await l('.v3-mobile [data-pane=edit]').click();
    await l('[data-correct-choice=B]').click();
    await l('.correction-modes [data-mode=text]').click();
    await l('[name=correction]').fill('保留我的订正草稿');
    const other=await openIssue();
    assert.equal(await other.locator('textarea').inputValue(),'');
    await other.locator('[data-close]').click();
    await showQuestion();
    await zoom.click();
    if(width<768)await l('.v3-mobile [data-pane=edit]').click();
    assert.equal(await l('[name=correction]').inputValue(),'保留我的订正草稿');
    await l('[data-correction-nav=next]').click();
    await l('.correction-paper[data-question-format=scan]').waitFor({state:'attached'});
    await showQuestion();
    await decode();
    await page.waitForFunction(()=>document.querySelector('.correction-paper').scrollLeft>0);
    (await position()).forEach((v,i)=>near(v,prior[i],i===0 ? .02 : 2));
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    console.log(engine,width,height,'PASS scan, text, gestures, focus, history, draft and return',prior);
  }finally{await page.close();}
}

for(const engine of ['chromium','webkit']){
  const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
  try{for(const [width,height] of sizes)await run(browser,engine,width,height);}
  finally{await browser.close();}
}
