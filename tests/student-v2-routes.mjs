// Local fixture smoke checks for bookmarks / legacy deep links. No production reads or writes.
import assert from 'node:assert/strict';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
const {assignments}=await (await fetch(origin+'/api/homework/assignments')).json();
const routes=['assignments','grades','history','result/sub0001','mistakes','mistakes/books','mistakes/a01/q5','library','library/course/micro','library/micro-unit-2/2.3/slides','self-practice','self-practice/attempt/sample','self-practice/result/sample','mock-task/demo','submit/a09','mcq/demo-current','paper/sub0001','account'];
const failures=[];
for(const engine of (process.env.ENGINES||'chromium webkit').split(' ')){
 const browser=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  for(const hash of routes){
    const errors=[],p=await browser.newPage({viewport:{width:engine==='webkit'?390:1440,height:900}});
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+new URL(r.url()).pathname);});
    p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,75));});
    await p.route('**/api/homework/**',async r=>{
      const path=new URL(r.request().url()).pathname.slice(14),send=json=>r.fulfill({json});
      const now=new Date().toISOString();
      const q={id:'q1',type:'choice',topic:'2.3',maxPoints:1,prompt:'Demand',questionImages:[],optionLabels:['A','B','C','D'],options:['A','B','C','D'].map(label=>({label,text:label}))};
      const paper={id:'sample',status:'active',startedAt:now,course:'micro',topicIds:['2.3'],timerMode:'countup',questions:[q],answers:{},flags:[],index:0};
      if(path==='live/bootstrap')return send({role:'student',viewer:'s01',classes:[]});
      if(path==='library/catalog')return send({...await (await r.fetch()).json(),classes:[{id:'c1',course:'micro',name:'微观 1'}]});
      if(path==='correction-books')return send({books:[]});
      if(path==='assignments/a09')return send({assignment:assignments.find(a=>a.id==='a09'),submissions:[]});
      if(path==='self-practice/catalog')return send({course:'micro',courses:['micro'],units:[],counts:[10,20,30,45,60]});
      if(path==='self-practice/attempts')return send({attempts:[]});
      if(path==='self-practice/tasks/demo')return send({task:{id:'demo',title:'班级模考',course:'micro',questionCount:10,timeLimitMinutes:20,dueAt:new Date(Date.now()+3600000).toISOString()},serverNow:now});
      if(path==='self-practice/attempts/sample')return send({attempt:paper});
      if(path==='self-practice/attempts/sample/result')return send({attempt:{...paper,status:'submitted',result:{submittedAt:now,percent:100,total:1,maxPoints:1,durationSeconds:10,questions:[{...q,chosen:'A',correct:true,score:1,correctOption:'A'}],topics:[{topic:'2.3',count:1,correct:1}]}}});
      return r.continue();
    });
    try{
      await p.goto(origin+'/homework/#'+hash);
      await p.waitForFunction(()=>document.querySelector('main')?.innerText.trim()&&document.querySelector('main').getAttribute('aria-busy')!=='true',null,{timeout:4500});
      await p.waitForTimeout(350);
      const title=(await p.locator('main').innerText()).trim().replaceAll('\n',' ').slice(0,65);
      if(!title||/暂时无法|404|未找到页面|找不到这|页面不存在|未选修这门课/.test(title))errors.push('route error');
      console.log(engine,hash,title,errors.join(' | '));
    }catch(e){errors.push(e.message.slice(0,90));console.error(hash,errors);}
    if(errors.length)failures.push([hash,...errors]);
    await p.close();
  }
 }finally{await browser.close();}
}
assert.deepEqual(failures,[]);
