// Synthetic assignment variants in the local preview. Never inject fixtures on a live site.
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const pw=await import(process.env.PLAYWRIGHT_MODULE_URL||'playwright');
const origin='http://127.0.0.1:'+Number(process.argv[2]||18836);
if(process.env.CAPTURE_DIR)await mkdir(process.env.CAPTURE_DIR,{recursive:true});
for(const [engine,sizes] of [['chromium',[[1440,900],[960,760]]],['webkit',[[834,1194],[1194,834],[390,844],[844,390],[320,568],[390,844]]]]){
 const b=await pw[engine].launch({executablePath:process.env[engine.toUpperCase()+'_EXECUTABLE_PATH']});
 try{
  const touch=engine==='webkit';
  const p=await b.newPage({viewport:{width:sizes[0][0],height:sizes[0][1]},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await p.goto(origin+'/homework/#assignments');
  await p.locator('.assignment-card').first().waitFor();
  await p.evaluate(async()=>{
   const {createStudentAssignmentCards}=await import('/homework/student-assignment-cards.js');
   const state={assignmentFilter:'todo',submissions:[],assignmentSearch:''};
   const {studentCard,mockCard}=createStudentAssignmentCards({
    state,h:String,date:()=> '12/31 23:59',publicationLabel:a=>a.publishedAt?'<time>布置 12/15</time>':'',
    link:(target,label,cls)=>'<a class="'+cls+'" href="#'+target+'">'+label+'</a>'
   });
   const card=(id,title,format,courseId,options={})=>studentCard({
    id,title,courseId,format,publishedAt:'2026-12-15',dueAt:'2099-12-31',...options
   },new Map());
   const mock={id:'m',course:'micro',title:'自主模考 · 综合练习',questionCount:40,timeLimitMinutes:60,dueAt:'2099-12-31'};
   const grid=document.querySelector('.assignment-grid');
   grid.innerHTML=[
    card('a','需求与供给','mcq','micro',{questions:[{},{}]}),
    card('b','宏观经济学 · 期中考试','upload','macro',{assessmentCategory:'midterm'}),
    card('c','价格弹性 · 课堂练习','score','igcse-0455',{offline:true,dueAt:null,publishedAt:null}),
    mockCard(mock),
    card('d','Unit 2 · Cognitive Psychology and Human Memory','mixed','psychology',{assessmentCategory:'unit-test',attemptProgress:{started:true,index:3},questions:Array(24).fill({})}),
    mockCard({...mock,id:'e',title:'补考 · 综合练习',retake:true,dueAt:'2020-01-01'}),
    card('f','综合练习 · 补交','upload','custom-course',{courseName:'一门名称很长的自定义学科 LongCourseName',dueAt:'2020-01-01',lateUntil:'2099-12-31',allowLate:true}),
   ].join('');
  });
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});await p.waitForTimeout(300);
   const result=await p.evaluate(()=>{
    const rect=el=>el.getBoundingClientRect(),issues=[];
    const rows=[...document.querySelector('.assignment-grid').children];
    const positions=rows.map(row=>{
     const [subject,type,status]=['.subject-tag','.assessment-badge','.ui-flow-status'].map(sel=>row.querySelector(sel));
     const [a,b,c]=[subject,type,status].map(rect);
     if(Math.abs(a.top+a.height/2-b.top-b.height/2)>1||a.right>b.left||b.height>24)issues.push('label alignment');
     if(a.height>24&&subject.dataset.subject!=='custom-course')issues.push('standard label height');
     if(rect(row.querySelector('h3')).right>c.left+1)issues.push('status collision');
     for(const el of row.querySelectorAll('.card-meta,.work-schedule,.work-badges,.subject-tag,.assessment-badge,.card-progress,.ui-flow-status,a')){
      if(el.scrollWidth>el.clientWidth+1&&el.clientWidth||el.scrollHeight>el.clientHeight+1&&el.clientHeight)issues.push(el.className+' clipped');
      if(el.matches('a')&&matchMedia('(pointer:coarse)').matches&&rect(el).height<43.9)issues.push('touch '+el.className);
     }
     return [a.x,b.x,c.x].map(Math.round);
    });
    return {issues,positions,overflow:document.documentElement.scrollWidth-innerWidth};
   });
   if(process.env.CAPTURE_DIR){
    await p.locator('.assignment-grid').first().evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
    await p.screenshot({path:process.env.CAPTURE_DIR+'/cards-'+width+'.png'});
   }
   assert.equal(result.positions.length,7);
   const [subjectX,typeX,statusX]=result.positions[0];
   assert(result.positions.every(([a,b,c],i)=>a===subjectX&&(i===6||b===typeX)&&c===statusX),JSON.stringify(result));
   assert.equal(result.overflow,0);
   assert.deepEqual(result.issues,[],width+' '+JSON.stringify(result));
   console.log('PASS',engine,width,height,result.positions[0]);
  }
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
}
