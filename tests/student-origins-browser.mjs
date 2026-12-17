// Only synthetic voices, bookmarks and books from the loopback preview.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const base='http://127.0.0.1:'+Number(process.argv[2]||19371)+'/homework/';
for(const engine of ['chromium','webkit']){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const [width,height] of [[1440,900],[834,1194],[390,844]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:width<1024});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.setDefaultTimeout(6500);
   const first=s=>p.locator(s).first();
   const click=async s=>first(s).click();
   const item={tag:'A1',assignmentId:'a01',questionId:'q5',title:'小测',number:5};
   const book={id:'book',title:'错题册',items:[item],code:'B001',revision:1};
   await p.route('**/api/homework/**',r=>{
     const path=new URL(r.request().url()).pathname.slice(14);
     const send=json=>r.fulfill({json});
     if(path==='correction-books')return send({books:[book]});
     if(path==='correction-books/book')return send({book});
     if(path==='correction-books/book/receipts')return send({receipts:[{tag:'A1',status:'revise'}]});
     if(path==='question-bookmarks')return send({items:[{...item,id:'fixture',source:'assignment',course:'micro'}]});
     if(path==='question-bookmarks/fixture')return send({readable:true,item:{prompt:'Test',images:[],options:[]}});
     return r.continue();
   });
   await p.goto(base+'#mistakes/books');
   await click('.book-start');
   await first('.md-basket').waitFor();
   await click('[data-cancel-pick]');
   await click('.v3-links a[href="#mistakes/books"]');
   await click('[data-book]');await click('[data-source-book]');
   await first('.v3-studio').waitFor();await click('.correction-heading-info a');
   await first('[data-receipt-tag="A1"]').waitFor();
   assert.match(p.url(),/book=book.*tag=A1/);
   await p.goto(base+'#mistakes/bookmarks');
   await click('.study-book-row summary');
   const original=first('[data-book-preview] a[href^="#result/"]');
   await original.waitFor();assert.match(await original.getAttribute('href'),/\/q5$/);
   await original.click();await first('[data-review-id=q5][open]').waitFor();
   await click('.compact-back');await first('.study-book-row').waitFor();
   await p.goto(base+'#mistakes?pending=1&assignment=a01');
   await first('.mistake-row').waitFor();
   assert.equal(await first('#mistake-assignment').inputValue(),'assignment:a01');
   await click('.mistake-row a');await first('.v3-studio').waitFor();
   if(width<768)await click('[popovertarget=v3-extra]');
   await click('.lesson-link');
   await first('[data-full-lesson],[data-lesson-topic],[data-retry-lesson]').waitFor().catch(async e=>{console.log((await first('[data-lesson-body]').innerText()).slice(0,110));throw e});
   if(await first('[data-lesson-topic]').isVisible())await click('[data-lesson-topic]');
   await click('[data-full-lesson]');
   await click('[data-origin-back]');await first('.v3-studio').waitFor();
   let writes=0;
   await p.route('**/api/homework/**',async r=>{
     if(r.request().method()!=='GET'){writes++;return r.fulfill({status:409,json:{error:'Unexpected write'}})}
     if(r.request().url().includes('/learning?')){
       const response=await r.fetch(),data=await response.json();
       for(const m of data.mistakes.flatMap(g=>[g,...(g.occurrences||[])])){
         if(m.assignmentId==='a01'&&m.questionId==='q5')Object.assign(m,{progressStatus:'verified',status:'verified',verification:{status:'passed',revision:2}});
       }
       return r.fulfill({json:{...data,reviewTools:{books:1,bookmarks:4}}});
     }
     if(r.request().url().includes('/self-practice/recall'))return r.fulfill({json:{}});
     return r.fallback();
   });
   await p.goto(base+'#mistakes/a01/q5/edit');
   await first('.v3-rehearse > button').click();
   await first('.v3-scratch textarea').fill('独立试写');
   await click('.v3-scratch div button');
   if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+engine+'-'+width+'-rehearse.png'});
   await click('.v3-scratch > button');
   await first('.v3-rehearse > button').click();
   assert.equal(await first('.v3-scratch textarea').inputValue(),'');
   await click('.v3-scratch > button');
   await p.goto(base+'#mistakes');await first('.v3-links').waitFor();
   assert.match(await first('.v3-links').innerText(),/错题册\s*\(1\)[\s\S]*书签\s*\(4\)/);
   assert.equal(writes,0);
   assert.deepEqual(errors,[]);
   console.log(engine,width,'PASS pick, book return, bookmark original, assignment scope, lesson return');
   await p.close();
  }
 }finally{await browser.close()}
}
