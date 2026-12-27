// Run with scripts/ui-preview/server.mjs. Test only synthetic teacher papers.
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {draftFixture,originals} from './fixtures/saved-paper.mjs';
import {fixtureBank} from './fixtures/bank-route.mjs';
import {unit} from './fixtures/print-bank.mjs';
import {questionPaperPDF} from '../homework-server/question-paper.mjs';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||18992),out=process.env.PRINT_OUTPUT;
const picture=await sharp(Buffer.from('<svg width="700" height="90"><text x="16" y="40" font-size="24">Question  /  Sample</text></svg>')).png().toBuffer();
for(const engine of (process.env.PAPER_ENGINE?[process.env.PAPER_ENGINE]:['chromium','webkit'])){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
 for(const [width,height,mode] of [[1366,850,'desktop'],[390,844,'phone'],[834,1112,'tablet'],[320,640,'phone']]){
 const p=await b.newPage({viewport:{width,height},isMobile:mode!=='desktop',hasTouch:mode!=='desktop',reducedMotion:'reduce'});
 p.setDefaultTimeout(6000);
 const err=[],formats=[],requests=[];
 let pdf,failSave=false;
 const {a,db,call}=await draftFixture(null,async(req,res,u,key,paper,questions,answerKey)=>{
   formats.push(paper.print.format);
   pdf=await questionPaperPDF({paper,questions,answerKey,readAttachment:async()=>({mime:'image/png',bytes:picture})});
 });
 const l=s=>p.locator(s).first(),shot=async name=>{if(out)await p.screenshot({path:out+'/'+engine+width+name+'.png'})};
 const click=s=>l(s).click(),wait=s=>l(s).waitFor();
 const download=async(s,kind)=>{
  const [file]=await Promise.all([p.waitForEvent('download',{timeout:13000}),click(s)]);
  assert(file.suggestedFilename().includes(kind),file.suggestedFilename());
  if(out)await file.saveAs(out+'/'+engine+width+kind+'.pdf');
 };
 const valid=async()=>{
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('dialog[open]')].every(d=>d.scrollWidth<=d.clientWidth+1)));
 };
 p.on('pageerror',e=>err.push(e.message));
 await fixtureBank(p,[unit],originals);
 await p.route('**/api/homework/files/image-*',r=>r.fulfill({contentType:'image/png',body:picture}));
 await p.route('**/api/homework/**',async r=>{
   const req=r.request(),path=req.url().split('/api/homework/')[1],method=req.method();
   if(path==='assignments?view=cards'||path==='assignments?trash=1'){
     const item=await db.get(a.id);return r.fulfill({json:{assignments:!!item.deletedAt===path.endsWith('trash=1')?[item]:[]}});
   }
   if(!/^(library\/(drafts\/sample-draft|assembled-papers)|assignments\/sample-draft)/.test(path))return r.fallback();
   if(path.includes('publish'))throw Error('unexpected publish');
   requests.push(method+' '+path);
   if(method==='PUT'&&failSave)return r.fulfill({status:409,json:{error:'模拟保存冲突'}});
   try{
    const json=await call(path,method,req.postData()?req.postDataJSON():undefined);
    return json?r.fulfill({json}):r.fulfill({body:pdf,contentType:'application/pdf'});
   }catch(e){console.error(path,e.message);return r.fulfill({status:e.status||500,json:{error:e.message}})}
 });
 try{
 await p.goto(base+'/');await p.evaluate(m=>localStorage.setItem('mike-ui-device-mode',m),mode);
 await p.goto(base+'/teacher/#bank');await click('[data-bank-papers]');await wait('[data-paper]');await shot('list');await valid();
 assert.equal(formats.length,0);
 await download('[data-paper]','题纸');assert.equal(requests.length,2);
 await click('[data-paper-more]');await wait('[data-trash]');await shot('options');await click('[data-edit]');
 await wait('#library-draft');await shot('editor');await valid();
 await l('[name=title]').fill('Unit 2 Test');
 await click('[data-expand]');await l('[data-field=maxPoints]').fill('3');
 failSave=true;
 await click('[data-print-book]');await click('[data-ok]');
 await p.waitForFunction(()=>document.querySelector('#library-draft .form-error')?.textContent.includes('模拟保存冲突'));
 assert.equal(formats.length,1);failSave=false;
 await click('[data-print-book]');await download('[data-ok]','题纸');
 assert.equal((await db.get(a.id)).rubric[0].maxPoints,3);
 await p.reload();await wait('#library-draft');
 assert.equal(await l('[name=title]').inputValue(),'Unit 2 Test');
 await click('[data-print-more]');await click('[data-format=settings]');await wait('#paper-print');
 await l('#paper-print [name=minutes]').fill('46');
 await download('#paper-print [data-download]','学生完整卷');
 await click('#paper-print [data-close]');
 await click('[data-print-more]');await click('[data-format=settings]');await wait('#paper-print');
 assert.equal(await l('#paper-print [name=minutes]').inputValue(),'46');
 await click('#paper-print [data-close]');
 await click('[data-print-more]');await click('[data-trash]');await click('[data-cancel]');
 assert(!(await db.get(a.id)).deletedAt);
 await p.goto(base+'/teacher/#work/assignments');
 await click('[data-more=sample-draft]');await wait('[data-export=book]');await shot('actions');await valid();
 await download('[data-export=teacher]','含答案');
 await p.keyboard.press('Escape');
 await p.goto(base+'/teacher/#bank');await click('[data-bank-papers]');await click('[data-paper-more]');await click('[data-trash]');await click('[data-ok]');
 await wait('.ui-undo-toast button');assert((await db.get(a.id)).deletedAt);await click('.ui-undo-toast button');await wait('[data-paper]');
 assert(!(await db.get(a.id)).deletedAt);
 await click('[data-paper-more]');await click('[data-trash]');await click('[data-ok]');
 await p.waitForFunction(()=>document.querySelector('[data-papers]')?.textContent.includes('还没有'));
 await click('.paper-trash');await click('[data-restore]');
 await p.waitForFunction(()=>document.querySelector('.empty-inline')?.textContent.includes('回收站'));
 assert(!(await db.get(a.id)).deletedAt);assert.deepEqual(err,[]);console.log(engine,width,formats.join(','),'OK');
 }catch(e){
   await shot('failed');console.error(engine,width,err,requests.slice(-4),await p.locator('dialog[open],#library-draft .form-error').allTextContents().then(v=>v.join(' ').slice(-130)));throw e;
 }finally{await p.close()}
 }
 }finally{await b.close()}
}
