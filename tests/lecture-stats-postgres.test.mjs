import test from 'node:test';import assert from 'node:assert/strict';
import {createStore} from '../homework-server/store.mjs';
import {lectureDesk,lectureKey} from '../homework-server/lecture-desk.mjs';
import {lectureStatistics} from '../homework-server/lecture-stats.mjs';
import {reviewOrder,rankedRef,workOptions} from '../homework-server/live-materials.mjs';
const url=process.env.TEST_DATABASE_URL;
test('class/version-scoped SQL statistics drive atomic threshold adds, ordering, deletion and restore',{skip:!url},async()=>{
 assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'),'Isolated local DB only');
 const schema='lecture_test_'+process.pid+'_'+Date.now(),db=createStore(url,schema);await db.init();
 try{
  const rubric=[0,20,40,60,80,100].map(rate=>({id:'q'+rate,type:'choice',maxPoints:1,prompt:'Synthetic '+rate,options:[{label:'A',text:'A'},{label:'B',text:'B'}]}));rubric.push({id:'ungraded',type:'choice',maxPoints:1});
  const assignment={id:'work',type:'assignment',title:'Synthetic work',courseId:'micro',version:1,teacherId:'teacher',published:true,classIds:['bookself-class:C','D'],rubric};await db.put('assignment',assignment);
  const students=Array.from({length:5},(_,i)=>({id:'student-'+i,classIds:['C']}));
  for(let i=0;i<5;i++){
   const questions=rubric.map((q,n)=>({id:q.id,score:n===6?null:i<n?1:0,maxPoints:1}));
   const s={id:'score-'+i,type:'submission',assignmentId:'work',studentId:students[i].id,version:1,status:'published',classIds:['C'],submittedAt:'2026-12-01',text:'PRIVATE ANSWER '.repeat(1000),choices:Object.fromEntries(rubric.map((q,n)=>[q.id,i<n?'A':'B'])),publishedGrade:{total:questions.reduce((n,q)=>n+(q.score||0),0),maxPoints:7,questions}};await db.put('submission',s);
   await db.put('submission',{...s,id:'old-'+i,submittedAt:'2026-11-01',publishedGrade:{...s.publishedGrade,questions:questions.map(q=>({...q,score:1}))}});
   await db.put('submission',{...s,id:'other-class-'+i,studentId:'other-'+i,classIds:['D'],publishedGrade:{...s.publishedGrade,questions:questions.map(q=>({...q,score:1}))}});
  }
  const refs=rubric.map(q=>({source:'work',document:'work',version:1,question:q.id})),key=q=>lectureKey(refs.find(r=>r.question===q));
  const stats=await lectureStatistics({db,teacherId:'teacher',classId:'C',studentIds:students.map(s=>s.id),refs});
  for(const rate of [0,20,40,60,80,100]){assert.equal(stats[key('q'+rate)].rate,rate);assert.equal(stats[key('q'+rate)].graded,5);}
  assert.equal(stats[key('ungraded')],undefined);assert.deepEqual(stats[key('q40')].distribution,[{label:'A',count:2},{label:'B',count:3}]);assert(!JSON.stringify(stats).includes('student'));assert(!JSON.stringify(stats).includes('PRIVATE'));
  assert.deepEqual(await lectureStatistics({db,teacherId:'other-teacher',classId:'C',studentIds:students.map(s=>s.id),refs}),{});
  assert.deepEqual(await lectureStatistics({db,teacherId:'teacher',classId:'C',studentIds:students.map(s=>s.id),refs:refs.map(r=>({...r,version:2}))}),{});
  const call=(route=[],body)=>lectureDesk({db,library:{},publicAssignment:a=>({...a,questions:a.rubric}),user:{id:'teacher'},classes:[{id:'C'}],availableStudents:async()=>students,route:['lecture-desk','C',...route],url:new URL('http://local/'),method:body?'POST':'GET',readBody:()=>body});
  const ctx={db,user:{id:'teacher'},room:{cls:'C',course:'micro',name:'AP 微观'},library:{}};
  const roster=async()=>[...students,{id:'other-0',classIds:['D']}];
  const ref={kind:'work',document:'work',version:1};
  const order=await reviewOrder(ctx,ref,40,roster);
  assert.deepEqual(order.rows.map(q=>q.rate),[0,20,40]);
  const options=await workOptions({...ctx,room:{...ctx.room,position:{lectureRef:ref}}},roster);
  assert.deepEqual(options[2].counts,{A:2,B:3});assert.equal(options[6],null);
  assert.deepEqual(order.rows[2].counts,options[2].counts);
  assert.deepEqual(rankedRef(order,2),{...ref,index:2});
  await assert.rejects(reviewOrder(ctx,{...ref,version:2},null,roster),e=>e.status===409);
  await assert.rejects(reviewOrder({...ctx,room:{...ctx.room,cls:'F'}},ref,null,roster),e=>e.status===403);
  const source=await call(['questions','work']);assert.equal(source.questions.length,7);assert.equal(source.questions[4].stats.rate,80);assert.equal(source.questions[6].stats,null);
  let doc=await call();const act=async(action,extra={})=>doc=await call([],{action,revision:doc.revision,...extra});
  for(const [limit,expected] of [[20,2],[40,3],[60,4],[80,5]]){await act('add-below',{document:'work',version:1,limit});assert.equal(doc.lists[0].items.length,expected);}
  await act('add-below',{document:'work',version:1,limit:80});assert.equal(doc.added,0);assert.equal(doc.lists[0].items.length,5);
  await act('present',{key:key('q40')});await act('sort',{direction:'desc'});assert.deepEqual(doc.lists[0].items.map(x=>x.question),['q80','q60','q40','q20','q0']);assert.equal(doc.lists[0].cursor,key('q40'));
  const fromList=await reviewOrder(ctx,{kind:'queue'},60,roster);
  assert.deepEqual(fromList.rows.map(q=>q.rate),[0,20,40,60]);
  assert.deepEqual(rankedRef(fromList,1),{kind:'queue',key:key('q20')});
  assert.deepEqual((await call()).lists,doc.lists);await assert.rejects(call([],{action:'sort',direction:'asc',revision:doc.revision-1}),e=>e.status===409);
  await assert.rejects(call([],{action:'add-below',document:'work',version:1,limit:90,revision:doc.revision}),e=>e.status===400);
  const saved=structuredClone(doc.lists[0]);await act('delete');assert.equal(doc.lists[0].items.length,0);await act('restore',{deleted:saved.id});assert.deepEqual(doc.lists.find(l=>l.id===saved.id),saved);
  const missing=await db.get('score-0');delete missing.choices;await db.put('submission',missing);
  const changed=await lectureStatistics({db,teacherId:'teacher',classId:'C',studentIds:students.map(s=>s.id),refs});assert.equal(changed[key('q40')].distribution.find(d=>d.label==='未记录选项').count,1);
  missing.choices={};
  missing.publishedGrade.questions[0].selectedOptions=['D'];
  missing.publishedGrade.questions[1].selectedOptions=['B','C'];
  await db.put('submission',missing);
  const fallback=await workOptions({...ctx,room:{...ctx.room,position:{lectureRef:ref}}},roster);
  assert.equal(fallback[0].counts.D,1);assert.equal(fallback[1].counts.multi,1);
  assert.equal(fallback[1].counts.C,1);assert.equal(fallback[2].counts.blank,1);
  await db.put('assignment',{...assignment,individualRecipients:{C:['student-0']}});
  const restricted=await lectureStatistics({db,teacherId:'teacher',classId:'C',studentIds:students.map(s=>s.id),refs});assert.equal(restricted[key('q40')].graded,1);
 }finally{await db.pool.end();}
});
