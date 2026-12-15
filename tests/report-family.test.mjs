import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore} from '../homework-server/store.mjs';
import {reportScope,reportShareId,buildReportAnalysis,editReport,homeroomState} from '../homework-server/student-report-analysis.mjs';
import {renderStudentReport,reportPanels} from '../homework-server/student-report-view.mjs';
import {readStudentReport} from '../homework-server/student-report.mjs';
import {readShare,manageShares} from '../homework-server/homeroom-share.mjs';
import {recentWork} from '../homework-server/report-details.mjs';
import {workCounts} from '../homework-server/report-highlights.mjs';
import {chaptersFor} from '../homework-server/report-progress.mjs';
import {courseCharts} from '../homework-server/report-charts.mjs';
import {trendFigure} from '../homework-server/student-report-figures.mjs';

const at='2026-12-15T05:30:00Z';
const course={course:'micro',label:'微观',cells:[],mockHistory:[]};
const report={at,name:'同学甲',classNames:['甲班'],period:'本学期',courses:[course]};
const date=n=>new Date(Date.parse(at)-n*86400000).toISOString();

test('family detail includes last seven, older missing work and two exams without counting future work as missing',()=>{
  const cells=Array.from({length:14},(_,i)=>({
    status:i===11?'missing':i===0?'todo':'graded',assignment:{id:String(i),title:'题目#'+i+'。',dueAt:date(i-1),assessmentCategory:[9,10,13].includes(i)?'midterm':'homework'},
    record:{grade:{total:0,maxPoints:10,scoreSources:{original:0,recovered:0}},effective:{},attempts:[]}
  }));
  cells.push({assignment:{id:'secret',title:'未开放'},status:'todo',label:'尚未开放'});
  const c={...course,cells};
  const page=recentWork(c,at);
  assert.equal((page.match(/<tr class=/g)||[]).length,10);
  for(const i of [0,6,9,10,11])assert(page.includes('题目#'+i+'。'));
  assert.doesNotMatch(page,/题目#13。|未开放/);
  assert.match(page,/逾期未交/);assert.match(page,/明日 13:30/);
  assert.equal(workCounts(c).submitted,12);
  const trend=trendFigure(c,true,true);
  assert.match(trend,/×/);assert.match(trend,/期中/);assert.doesNotMatch(trend,/题目#0。|未开放/);
  const r={...report,courses:[c]},p=reportPanels(r,buildReportAnalysis(r));
  assert.match(p.tasks,/先确认开放时间/);
  assert.match(p.wechat,/题目#11。/);assert.equal(p.wechat.split('\n').length,3);
});

test('three scored questions qualify, two do not; student charts retain review links and translated titles',()=>{
  const questions=Array.from({length:5},(_,i)=>({id:String(i),score:0,maxPoints:1}));
  const unit='micro-unit-1',effective={id:'v',publishedGrade:{total:0,questions},rubricSnapshot:questions.map((q,i)=>({id:q.id,lessonUnit:unit,lessonTopic:i<3?'1.1':'1.2'}))};
  const cells=[{status:'graded',record:{attempts:[effective],effective,grade:{total:0,maxPoints:5}},assignment:{id:'x'}}];
  const chapters=chaptersFor('micro',cells,[{id:unit,topics:[{id:'1.1'},{id:'1.2'}]}],new Map(),[]);
  assert.deepEqual(chapters.weak.map(t=>t.id),['1.1']);
  const c={...course,chapters,cells,mockHistory:[{id:'second',rate:75,date:at},{id:'first',rate:58.4,date:date(1)}]};
  const html=courseCharts(c,{student:true});
  assert.match(html,/Scarcity/);assert.match(html,/稀缺性/);assert.match(html,/样本较少/);
  assert.match(html,/self-practice\/result\/second/);assert.match(html,/16.6 个百分点/);
});

test('empty and managed reports stay lightweight, script-free for sharing and avoid exam predictions',async()=>{
  const empty=await renderStudentReport(report);
  assert(Buffer.byteLength(empty)<22000);
  assert.doesNotMatch(empty,/<script(?![^>]* src=)/);
  const courses=['micro','macro','psychology','igcse-0455','custom'].map(id=>({...course,course:id,label:id,evidence:{index:{level:2,value:37}},average:0}));
  const body=await renderStudentReport({...report,courses},undefined,{openingText:'老师 <&> 意见'},{readOnly:true});
  assert.equal((body.match(/class="badge"/g)||[]).length,5);
  assert.match(body,/老师 &lt;&amp;&gt; 意见/);assert.doesNotMatch(body,/<script|实考|<dialog|id="edit-opening"/);
});

const url=process.env.TEST_DATABASE_URL;
test('PostgreSQL: a scoped teacher edit reaches the authorized room only, respects custom deadlines, version checks and revocation',{skip:!url},async()=>{
  const db=createStore(url,'family_'+process.pid+'_'+Date.now());
  await db.init();
  try{
    const teacherId='teacher',student='A',room='R',roster=[{id:student,name:'同学甲',classIds:['C']},{id:'B',name:'同学乙',classIds:['C']}];
    const classes=[{id:'C',course:'micro',name:'教学班'}],availableStudents=async()=>roster;
    const correctionReview={reviews:async()=>[]};
    await db.put('student-homeroom',{id:'homeroom:A',studentId:'A',homeroom:room,type:'student-homeroom'});
    const a={id:'a',teacherId,type:'assignment',course:'micro',published:true,title:'练习题',classIds:['C'],createdAt:date(6),dueAt:date(3),allowLate:true,lateUntil:date(2),
      accommodations:[{studentId:'B',extraLateUntil:date(-10)},{studentId:'A',extraLateUntil:date(-1)}]};
    await db.put('assignment',a);
    const query=new URLSearchParams({student,class:'C',period:'all'}),scope=reportScope(teacherId,query);
    const r=await readStudentReport({db,teacherId,at:new Date(at),query,availableClasses:async()=>classes,availableStudents,correctionReview});
    const facts=buildReportAnalysis(r),share=reportShareId(teacherId,student);
    assert.equal(r.courses[0].cells[0].assignment.lateUntil,date(-1));
    assert.match(reportPanels(r,facts).tasks,/12\/16 13:30/);
    const edit=(revision,body)=>editReport(db,scope,facts,{version:facts.version,revision,...body},r,share);
    await edit(0,{action:'edit-opening',text:'专属总评'});
    await assert.rejects(edit(0,{action:'edit-opening',text:'旧页面'}),/其他页面/);
    await assert.rejects(edit(1,{action:'edit-opening',text:'甲'.repeat(301)}),/300/);
    const task={action:'task',course:'micro',title:'专项任务',text:'练习读图',important:true};
    await edit(1,task);
    const read=(teacher=teacherId,id=student,rep=r)=>homeroomState(db,teacher,new URLSearchParams({student:id,period:'term'}),facts,rep,['C']);
    const state=await read();assert.equal(state.openingText,'专属总评');assert.equal(state.tasks.length,1);
    for(const other of [await read('other'),await read(teacherId,'B'),await read(teacherId,student,{courses:[{course:'macro'}]})]){
      assert(!other.openingText);assert.equal(other.tasks.length,0);
    }
    const shares={db,teacherId,availableStudents,method:'POST',encrypt:s=>s,decrypt:s=>s};
    const {key}=await manageShares({...shares,input:{action:'issue',room}});
    const view=id=>readShare({db,authorization:'Bearer '+key,correctionReview,reportAccess:async()=>({roster,classes}),input:{action:'report',period:'term',student:id}});
    const {html}=await view('A');assert.match(html,/专属总评/);assert.match(html,/专项任务/);assert.doesNotMatch(html,/同学乙|<script/);
    await assert.rejects(view('B'),/无权/);
    await edit(2,{...task,ref:state.tasks[0].id,title:'修改任务'});
    const next=await read();assert.equal(next.tasks.length,1);assert.equal(next.tasks[0].title,'修改任务');
    await edit(3,{action:'remove-task',ref:next.tasks[0].id});assert.equal((await read()).tasks.length,0);
    await edit(4,{action:'edit-opening',text:''});assert.equal((await read()).openingText,'');
    await manageShares({...shares,input:{action:'revoke',room}});
    await assert.rejects(view('A'),/链接已失效/);
  }finally{await db.pool.end();}
});
