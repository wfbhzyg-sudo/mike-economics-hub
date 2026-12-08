import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {reconcile} from '../scripts/school-gpa/sync.mjs';
import {origin} from '../scripts/school-gpa/grades.mjs';

function fixture() {
  const config={assignmentId:'work',teacherId:'teacher',courseId:'123',classId:'class',maximum:10};
  const rubric=Array.from({length:10},(_,i)=>({id:'q'+i,type:'choice',maxPoints:1}));
  const ids=['a','b','c'];
  const submission=(id,n)=>({id:'sub'+id,studentId:id,status:'published',assignmentId:'work',createdAt:'2026-01-01',rubricSnapshot:rubric,
    publishedGrade:{total:n,maxPoints:10,questions:rubric.map((r,i)=>({...r,score:Number(i<n)}))}});
  const source={assignment:{id:'work',title:'试点',teacherId:'teacher',published:true,dueAt:'2026-01-02T00:00:00Z',classIds:['class'],rubric,correctionCredit:true},
    submissions:[submission('a',7)],reviews:[],links:ids.map(id=>({teacherId:'teacher',classId:'class',studentId:id,schoolStudentId:id,audience:'class',schoolOrigin:origin,schoolCourseId:'123'}))};
  const book={items:[],types:[{id:1,name:'Homework'}],rows:ids.map(student_id=>({student_id,records:[]}))};
  let puts=0,state={};
  const api={verify:async()=>{},book:async()=>structuredClone(book),create:async(c,col)=>{book.items.push({...col,id:2,etag:'v0'});return {id:2};},
    put:async(id,body)=>{assert.equal(body.etag,book.items[0].etag);book.items[0].etag='v'+(++puts);
      for(const r of body.records) book.rows.find(s=>s.student_id===r.student_id).records=[{score_item_id:id,points:r.points}];}};
  const sync=(now,preview=false)=>reconcile({source,config,state:structuredClone(state),save:async s=>{state=structuredClone(s);},api,now,preview});
  return {source,sync,api,config,submission,rubric,book,puts:()=>puts};
}
test('截止、正式发布、补交、人工待核对、通过订正和重复通知',async()=>{
  const f=fixture();
  assert.equal((await f.sync(0)).status,'未到截止时间');
  f.source.submissions.push({...f.submission('b',3),publishedGrade:null,status:'submitted'});
  assert.equal((await f.sync()).verified,1);
  assert.deepEqual(f.book.rows.map(s=>s.records[0]?.points),[8,undefined,undefined]);
  f.source.submissions[1]=f.submission('b',0);await f.sync();
  assert.equal(f.book.rows[1].records[0].points,0);
  f.source.reviews=f.rubric.slice(7).map(q=>({submissionId:'suba',questionId:q.id,status:'pending',rubricHash:createHash('sha256').update(JSON.stringify(q)).digest('hex')}));
  await f.sync();assert.equal(f.puts(),2);
  f.source.reviews.forEach(r=>r.status='passed');
  assert.equal((await f.sync()).verified,1);assert.equal(f.book.rows[0].records[0].points,12);
  await f.sync();assert.equal(f.puts(),3);
});
test('只同步指派学生，草稿和另一教学班的账号不进入学校列',async()=>{
  const f=fixture(); f.source.assignment.individualRecipients={class:['a']};
  f.source.submissions.push(f.submission('b',10),{...f.submission('c',9),status:'draft'});
  f.source.links[0].classId='another';await f.sync();assert.equal(f.puts(),0);
});
test('学校手工改分或备注时保留现值',async()=>{
  const f=fixture();await f.sync();f.book.rows[0].records[0].points=9;
  f.source.submissions[0]=f.submission('a',10);
  assert.equal((await f.sync()).conflicts,1);assert.equal(f.puts(),1);
});
test('学校已写但响应丢失，重启用回读完成原请求',async()=>{
  const f=fixture(),put=f.api.put;
  f.api.put=async(...args)=>{await put(...args);throw Error('响应丢失');};
  await assert.rejects(f.sync(),/响应丢失/);
  assert.equal((await f.sync()).verified,1);await f.sync();assert.equal(f.puts(),1);
});
test('两次独立版本冲突后暂停该作业',async()=>{
  const f=fixture(),ids=[];f.api.put=async(i,b)=>{ids.push(b.request_id);throw Object.assign(Error('冲突'),{reason:'ABORTED'});};
  await assert.rejects(f.sync());await assert.rejects(f.sync());assert.equal((await f.sync()).status,'待核对');assert.equal(new Set(ids).size,2);
});
test('旧作业只从接管以后通过的订正开始上调，重复触发不累计',async()=>{
  const f=fixture();f.config.correctionsOnly=true;f.config.itemId=2;
  f.book.items.push({id:2,etag:'v0',title:'试点',max_points:10,type_id:1,weight:1});
  f.book.rows[0].records=[{score_item_id:2,points:8}];
  assert.equal((await f.sync()).writes,0);assert.equal(f.puts(),0);
  f.source.reviews.push({submissionId:'suba',questionId:'q7',status:'passed',rubricHash:createHash('sha256').update(JSON.stringify(f.rubric[7])).digest('hex')});
  await f.sync();assert.equal(f.book.rows[0].records[0].points,9);
  await f.sync();assert.equal(f.puts(),1);
});

test('automatic publication separates class and individual courses and holds ambiguous rosters',async()=>{
  const {scopeFor,isOrdinary}=await import('../scripts/school-gpa/intake.mjs');
  const base={published:true,classIds:['bookself-class:C'],title:'Topic 1.2',assessmentCategory:'homework'};
  const row=(studentId,schoolCourseId,audience)=>({studentId,schoolCourseId,audience,classId:base.classIds[0]});
  const links=[row('s','cohort','class'),row('u','cohort','class'),row('s','solo','individual')];
  assert.equal(scopeFor(base,base.classIds[0],links).courseId,'cohort');
  const target=ids=>({...base,individualRecipients:{C:ids}});
  assert.equal(scopeFor(target(['s']),base.classIds[0],links).courseId,'solo');
  assert.equal(scopeFor(target(['u']),base.classIds[0],links).courseId,'cohort');
  assert.equal(scopeFor(target(['unknown']),base.classIds[0],links),null);
  assert.equal(scopeFor(base,base.classIds[0],[...links,row('s','another','class')]),null);
  for(const patch of [{assessmentCategory:'midterm'},{practiceOnly:true},{title:'期中考试 FRQ 订正作业'},{scoreMode:'bonus'}])
    assert.equal(isOrdinary({...base,...patch}),false);
});
test('an existing school column with a similar normalized title requires a confirmed ID',async()=>{
  const f=fixture();f.config.intakeMode='new';f.source.assignment.title='Topic 3.1 MCQ';
  f.book.items.push({id:5,title:'Unit 3.1 · MCQ'});
  await assert.rejects(f.sync(Date.now()),/已有同名/);assert.equal(f.puts(),0);
});
