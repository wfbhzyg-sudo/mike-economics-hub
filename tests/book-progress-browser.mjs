// Run with node scripts/ui-preview/server.mjs 18961 in a second shell.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const books=['micro','macro'].map(course=>({id:'ap-'+course+'economics',title:course==='micro'?'微观经济学':'宏观经济学',topics:[]}));
const classes=['micro','macro','empty','old'].map((id,i)=>({id,name:['微观一班','宏观二班','新建空班','通用班级'][i],
  managed:id!=='old',course:i===3?'':i===1?'macro':'micro',students:i===2?0:1}));
const baseURL='http://127.0.0.1:18961';
for(const [width,height,engine] of [[1440,900,'chromium'],[834,1194,'webkit'],[390,844,'webkit']]){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
   const p=await browser.newPage({baseURL,viewport:{width,height},isMobile:width<1100,hasTouch:width<1100});
   p.setDefaultTimeout(6000);
   const calls=[],errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   let status=200,reviewContent=false;
   await p.route('**/api/teacher-portal/core/teacher/workspace',r=>r.fulfill({json:{classes,books,capabilities:{reviewContent}}}));
   await p.route('**/api/teacher-portal/core/teacher/workspace/questions?*',r=>r.fulfill({json:{total:0,page:1,pages:1,questions:[]}}));
   await p.route('**/api/teacher-portal/core/teacher/performance?*',r=>{
     const q=new URL(r.request().url()).searchParams,id=q.get('class'),book=q.get('book');
     calls.push([id,book]);
     const students=id==='empty'?[]:[{name:'测试学生',read:2,pages:32,attempts:3,overall:{percent:50}}];
     return r.fulfill({status,json:status===200?{students}:{error:'unavailable'}});
   });
   const links=p.locator('a[href^="#books/progress/"]'),panel=p.locator('[data-book-progress]');
   const choose=async name=>{
     if(!await p.locator("#teacher-class-slot .class-pill").isVisible()){
       await p.locator("#context-class").selectOption(classes.find(c=>c.name===name).id);return;
     }
     await p.locator('#teacher-class-slot .class-pill').click();
     await p.locator('dialog[open] button').filter({hasText:name}).click();
   };
   const bounds=async()=>{
     await p.waitForTimeout(260);
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     assert(await panel.isVisible());
     const back=await panel.locator('a').boundingBox();
     assert(back.width>=44&&back.x>=0&&back.x+back.width<=p.viewportSize().width+1);
     if(width<1100)assert(back.height>=44);
   };
   await p.goto('/teacher/#books');
   await links.first().waitFor();assert.equal(await links.count(),1);
   await links.first().click();await panel.locator('tbody tr').waitFor();
   assert.equal(await p.locator('#context-book').count(),0);
   await bounds();
   if(width<1100)for(const size of [{width:height,height:width},{width,height}]){
     await p.setViewportSize(size);await bounds();
   }
   await choose('宏观二班');
   await panel.locator('h2').filter({hasText:'宏观经济学'}).waitFor();
   assert.equal(new URL(p.url()).hash,'#books/progress/'+books[1].id);
   await p.reload();await panel.locator('tbody tr').waitFor();
   await p.goto('/teacher/#books/progress/'+books[0].id);
   await p.getByText('这本教材与当前教学班不匹配').waitFor();
   assert.deepEqual(calls,[['micro',books[0].id],['macro',books[1].id],['macro',books[1].id]]);
   await links.click();await panel.waitFor();
   await choose('新建空班');await panel.getByText('班内暂无学生').waitFor();
   await panel.locator('a').click();await links.waitFor();
   await choose('通用班级');await links.nth(1).waitFor();await links.nth(1).click();
   await panel.waitFor();assert.equal(await p.locator('#context-book').inputValue(),books[1].id);
   assert.deepEqual(calls.at(-1),['old',books[1].id]);
   status=404;await choose('微观一班');await p.getByText('当前班级的教材进度不可用').waitFor();
   status=503;await p.reload();await p.locator('#retry-page').waitFor();
   status=200;await p.locator('#retry-page').click();await panel.waitFor();
   reviewContent=true;await p.goto('/teacher/#books');await p.reload();await p.locator('#question-filters').waitFor();
   assert.equal(await p.locator('#context-book option').count(),2);
   assert.deepEqual(errors,[]);console.log('PASS',width,engine,calls.length);
 }finally{await browser.close();}
}
