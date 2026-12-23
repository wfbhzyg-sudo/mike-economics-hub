import test from 'node:test';
import assert from 'node:assert/strict';
import {classPriorities,pilotClasses} from '../homework-server/tutor-class.mjs';
import {createStore} from '../homework-server/store.mjs';
import {createCompanion} from '../homework-server/companion.mjs';
import {memoryScope} from '../homework-server/tutor-memory.mjs';
import {courseTopics} from '../homework-server/companion-knowledge.mjs';

const teacher={id:'teacher',role:'teacher'};
const cls={id:'bookself-class:c',teacherId:teacher.id,course:'micro',name:'test'};
const topic='2.3',unitId='micro-unit-2',classIds=['c'];
test('common patterns are learner-weighted, gated, ranked and never created by questions alone',()=>{
 const topics=courseTopics('micro');
 const group=(size,count,stage='focus')=>Array.from({length:size},(_,i)=>({
   plans:[{topic,diagnosis:{stage:i<count?stage:'steady',skill:'2.C'}}],asked:new Set([topic])}));
 for(const [size,count] of [[4,4],[5,2],[10,3],[35,0]])
   assert.deepEqual(classPriorities('micro',topics,group(size,count)),[]);
 for(const stage of ['focus','check','transfer']){
   const [r]=classPriorities('micro',topics,group(9,3,stage));
   assert.deepEqual([r.stage,r.n,r.affected,r.frequent],[stage,9,3,true]);
 }
 assert.deepEqual(pilotClasses(teacher,[{...cls,teacherId:'other'},{...cls,course:'bio'},{...cls,active:false}]),[]);
 assert.deepEqual(pilotClasses({...teacher,managedCourseIds:['macro']},[cls]),[]);
});
const url=process.env.TEST_DATABASE_URL;
test('class coach enforces teacher, live roster, course, private memory and exercise boundaries',{skip:!url},async()=>{
 assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
 const schema='classcoach_'+process.pid+'_'+Date.now(),db=createStore(url,schema);
 const at=new Date(Date.now()-60000).toISOString(),now=new Date().toISOString();
 const roster=Array.from({length:8},(_,i)=>({id:'PRIVATE'+i,classIds:i===7?['other']:classIds,role:'student'}));
 const scope=i=>memoryScope(roster[i],{id:'micro',classes:classIds});
 const handler=createCompanion({db,canTeach:(u,t)=>u.owner===t.id,callModel:()=>assert.fail('model called')});
 let classes=[cls];
 const read=async(user=teacher,id=cls.id,method='GET')=>{
   let out;
   await handler({req:{url:'/?classId='+id+'&course=macro&studentId=PRIVATE0'},res:{setHeader:(k,v)=>assert.match(v,/no-store/)},
     route:['companion','class-coach'],method,user,availableClasses:async()=>classes,availableStudents:async()=>[...roster,roster[0]],json:(_,data)=>{out=data;}});
   assert.doesNotMatch(JSON.stringify(out),/PRIVATE|answer|studentId|ticket|learner|roster|pending/);
   return out;
 };
 try{
   await db.init();db.excludedStudentId=roster[6].id;
   await assert.rejects(read(roster[0]),{status:403});
   await assert.rejects(read({...teacher,id:'other'}),{status:403});
   await assert.rejects(read(teacher,'other'),{status:403});
   await assert.rejects(read(teacher,cls.id,'POST'),{status:405});
   const unit={id:unitId,type:'library-unit',owner:teacher.id,topics:[{id:topic}]};
   await db.put('library-unit',unit);
   await db.put('library-release',{id:'rel',owner:teacher.id,unitId,classIds});
   const work={id:'work',teacherId:teacher.id,classIds,courseId:'micro',published:true,rubric:[{libraryQuestionId:'a'}]};
   await db.put('assignment',work);
   await db.put('assigned-mock',{id:'task',teacherId:teacher.id,classId:'c',course:'micro'});
   await db.put('assigned-mock-pool',{id:'task:pool',items:[{id:'b'}]});
   for(const id of ['a','b','c1','d','e','f']){
     await db.put('library-question',{id,unitId,topic,type:'choice',status:'ready',questionImages:['img'+id],number:id,
       answer:'A',answerEvidence:'PRIVATE',skill:id==='e'?'2.C':'1.A',optionLabels:['A','B','C','D']});
     if(id!=='c1')await db.put('file',{id:'img'+id,mime:'image/png',purpose:'question'});
   }
   const refs=['x','y'].map(id=>({id,lessonUnit:unitId,lessonTopic:topic,skill:'2.C',type:'choice',prompt:'PRIVATE'}));
   for(const [i,u] of roster.entries()){
     await db.put('submission',{id:'s'+i,assignmentId:'work',studentId:u.id,submittedAt:at,status:'published',
       choices:{x:'A',y:'B'},rubricSnapshot:refs,publishedGrade:{revision:2,questions:refs.map(({id})=>({id,maxPoints:1,score:i<3?0:1}))}});
     if(i<6)await db.put('tutor-memory',{id:scope(i).id,roster:scope(i).roster,enabled:i!==5,
       events:Array(i===0?80:1).fill({topic,at}),pending:[{ticket:'PRIVATE'}]});
   }
   const first=await read(),item=first.items[0];
   assert.deepEqual([first.size,item.n,item.affected,item.stage,item.frequent],[6,5,3,'focus',true]);
   assert.deepEqual(item.exercises.map(q=>q.number),['e','d']);
   const memory={id:scope(0).id,roster:scope(0).roster,enabled:true,events:[]};
   await db.put('tutor-memory',{...memory,practice:['p1','p2'].map(question=>({topic,at:now,correct:true,question}))});
   assert.deepEqual((await read()).items,[]);
   await db.put('tutor-memory',{...memory,practice:['p1','p2'].map(question=>({topic,at:now,correct:true,question})),roster:'old'});
   assert.equal((await read()).items[0].frequent,false);
   await db.put('correction-review',{id:'r',status:'passed',assignmentId:'work',studentId:roster[0].id,submissionId:'s0',questionId:'x',gradeRevision:2});
   assert.equal((await read()).items[0].stage,'check');
   await db.put('assignment',{...work,teacherId:'other'});
   assert.deepEqual((await read()).items,[]);
   await db.put('assignment',{...work,individualRecipients:{c:[roster[0].id]}});
   assert.deepEqual((await read()).items,[]);
   for(const [i,u] of roster.entries())await db.put('self-practice-attempt',{id:'m'+i,taskId:'task',studentId:u.id,
     course:'micro',submittedAt:now,status:'submitted',result:{questions:refs.map(({id})=>({id,unitId,topic,score:0,maxPoints:1,chosen:'A'}))}});
   assert.equal((await read()).items[0].affected,5);
   await db.put('assigned-mock',{id:'task',teacherId:'other',classId:'c',course:'micro'});
   assert.deepEqual((await read()).items,[]);
   for(const [i,u] of roster.entries())await db.put('self-practice-attempt',{id:'z'+i,studentId:u.id,classIds:['c','other'],
     course:'micro',submittedAt:now,status:'submitted',result:{questions:refs.map(({id})=>({id,unitId,topic,score:0,maxPoints:1,chosen:'A'}))}});
   assert.deepEqual((await read()).items,[]);
   await db.put('assignment',work);
   assert.equal((await read()).items[0].stage,'check');
   await db.put('library-release',{id:'rel',owner:teacher.id,unitId,classIds:['other']});
   assert.deepEqual((await read()).items,[]);
   await db.put('library-release',{id:'rel',owner:teacher.id,unitId,classIds});
   await db.put('library-unit',{...unit,owner:'other'});
   assert.deepEqual((await read()).items,[]);
   classes=[];await assert.rejects(read(),{status:403});
 }finally{await db.query('DROP SCHEMA IF EXISTS '+schema+' CASCADE');await db.pool.end();}
});

test('all pilot topics have distinct classroom questions and support improvement without overdiagnosis',()=>{
 const prompts=new Set();
 for(const course of ['micro','macro']){
   const topics=courseTopics(course);
   for(const t of topics){
     const learners=Array.from({length:10},(_,i)=>({asked:new Set(),plans:[
       {topic:t.id,diagnosis:{stage:i<4?'focus':'observe',skill:'3.A'}}
     ]}));
     const [r]=classPriorities(course,topics,learners);
     assert.equal(r.topic,t.id);assert.match(r.anchor,/？/);assert.equal(r.anchor,t.discussion);
     assert(!prompts.has(r.anchor));prompts.add(r.anchor);
     for(const x of learners)x.plans[0].diagnosis.stage='improving';
     assert.equal(classPriorities(course,topics,learners)[0].stage,'transfer');
     for(const x of learners)x.plans[0].diagnosis.stage='steady';
     assert.deepEqual(classPriorities(course,topics,learners),[]);
   }
 }
 assert.equal(prompts.size,78);
});
