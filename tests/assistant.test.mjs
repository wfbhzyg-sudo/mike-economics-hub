import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {createStore} from '../homework-server/store.mjs';
import {createLibrary} from '../homework-server/library.mjs';
import {bankDraftQuestion} from '../homework/library-draft.js';
import {coach,refresh} from '../homework-server/assistant.mjs';
import {scope} from '../homework-server/assistant-data.mjs';
import {studentCanAccessAssignment} from '../homework-server/assignment-audience.mjs';
import {collect,divide} from '../homework-server/assistant-model.mjs';

test('two independent misses, correction and recovery, even split without singleton leftovers',()=>{
 const xs=[1,2,3,4].map(time=>({time,unit:'u',topic:'4.2',skill:'A',sid:'x',correct:time>2}));
 assert.equal(collect(xs).size,0);
 assert.equal(collect(xs.slice(0,2)).size,1);
 assert.equal(collect([{...xs[0],fixed:true},xs[1]]).size,0);
 const nine=Array.from({length:9},(_,i)=>['s'+i,xs.slice(0,2)]);
 assert.deepEqual(divide(nine,{groups:[]},'T',8).map(g=>g.members.length),[5,4]);
});
test('group evidence excludes unrelated choices and corrected work, including cross-skill patterns',()=>{
 const rows=['A','A','B','C'].map((skill,i)=>({skill,qid:'q'+i,choice:'B',time:i,fixed:i===3}));
 const [fallback]=divide([['s',rows]],{groups:[]},'T',8);
 assert.deepEqual(fallback.members[0].rows.map(r=>r.basis),[true,true,false,false]);
 const [mixed]=divide([['s',rows]],{groups:[{title:'T',codes:['q0|B','q2|B','q3|B']}]},'T',8);
 assert.equal(mixed.skill,'');
 assert.deepEqual(mixed.members[0].rows.map(r=>r.basis),[true,false,true,false]);
});
const url=process.env.TEST_DATABASE_URL;
test('coach: real SQL, anonymous clustering, transactional targeted delivery, replay, expiry and cancellation',{skip:!url},async()=>{
 assert.match(new URL(url).searchParams.get('host'),/^\/tmp\/(mike-hw-qa-|ai-mike-)/);
 const schema='assistant_'+Date.now(),db=createStore(url,schema),user={id:'teacher',role:'teacher'};
 const cls={id:'bookself-class:c1',name:'微观 1 班',course:'micro',teacherId:user.id},unit={id:'micro-unit-4',title:'U4',owner:user.id,topics:[{id:'4.2',title:'垄断定价'}]};
 const students=Array.from({length:10},(_,i)=>({id:'learner'+i,name:'同学'+i,classIds:[i===9?'other':'c1']}));
 const {canTeach,publishPaper}=createLibrary({db});
 let modelCalls=0,leak=false;
 const ctx={db,user,availableClasses:async()=>[cls],availableStudents:async()=>students,canTeach,publishPaper,
  model:async(d,x,msgs)=>{modelCalls++;leak=/同学|learner/.test(JSON.stringify(msgs));return {groups:[
    {title:'从成本曲线读价',teach:'在最优产量处沿需求曲线读价。',errors:[0,1],practice:[0,1,2]},
    {title:'混淆两种最大化',teach:'比较新增收益和成本。',errors:[2,3],practice:[3,4,5]}]}}};
 const qs=Array.from({length:13},(_,i)=>({id:'q'+String(i).padStart(2,'0'),owner:user.id,unitId:unit.id,source:'Unit',topic:'4.2',type:'choice',status:'ready',
  skill:i%2?'A':'B',version:1,number:i+1,answer:'A',optionLabels:['A','B','C','D'],questionImages:['img'+i],searchText:'A monopolist sells '+i+' units at a single price. Which output is optimal?'}));
 try{
   await db.init();await db.put('library-unit',unit);
   await db.put('settings',{id:'model-settings',cloudConsent:true});
   for(const q of qs){
     await db.put('library-question',q);
     await db.put('file',{id:q.questionImages[0],purpose:'question',owner:user.id,mime:'image/png'});
   }
   const rubric=qs.slice(0,2).map((q,i)=>bankDraftQuestion(q,unit,i,{}));
   const at=new Date(Date.now()-86400000).toISOString();
   await db.put('assignment',{id:'work',version:1,title:'U4 小测',teacherId:user.id,courseId:'micro',classIds:['c1'],published:true,rubric,publishedAt:at});
   for(const [i,s] of students.entries()){
     const selected=i<4?'B':i<7?'C':'A';
     await db.put('submission',{id:'sub'+i,assignmentId:'work',version:1,studentId:s.id,status:'published',publishedGrade:{total:0},
       choices:{1:selected,2:selected},submittedAt:at,rubricSnapshot:rubric});
   }
   students.push({id:'unobserved',name:'缺测',classIds:['c1']});
   await db.put('coach-delivery',{id:'coach-log:previous',cls:cls.id,teacherId:user.id,at:Date.now(),
     due:new Date(Date.now()+1e6).toISOString(),items:[{aid:'prev',title:'上次练习',ids:['learner8'],qids:['unused']}]});
   const start=performance.now();await refresh(await scope(ctx));
   const read=performance.now(),summary=await coach(ctx);
   assert.equal(summary.classes[0].total,7);assert.equal(modelCalls,1);assert(!leak);
   const view=(await coach(ctx,{cls:cls.id})).classes[0];
   assert.equal(summary.classes[0].independent,undefined);
   assert.equal(summary.classes[0].groups[0].members,undefined);
   assert.deepEqual(view.independent,['同学7']);
   assert.deepEqual(view.deferred,['同学8']);
   assert.deepEqual(view.unobserved,['缺测']);
   const members=view.groups.flatMap(g=>g.members);
   assert.ok(members.every(m=>m.rows.filter(r=>r.basis).length===2));
   const roster=[...members.map(m=>m.name),...view.independent,...view.deferred,...view.unobserved];
   assert.equal(new Set(roster).size,view.size);
   assert.equal(roster.length,view.size);
   assert(!roster.includes('同学9'));
   assert.deepEqual(view.groups.map(g=>g.count),[4,3]);assert(view.groups.every(g=>g.ai));
   assert.ok(view.groups.every(g=>g.options.every(k=>!['q00','q01'].includes(k))));
   await assert.rejects(()=>coach(ctx,{cls:'other'}));
   await assert.rejects(()=>coach({...ctx,user:{id:'x',role:'student'}}));
   const send={action:'send',key:randomUUID(),group:'all',cls:cls.id,due:summary.due,version:view.version,cycle:view.cycle};
   await assert.rejects(()=>coach(ctx,{...send,cls:'other'}));
   await assert.rejects(()=>coach(ctx,{...send,picks:{0:[0,1,1]}}));
   const ready=performance.now();
   const [a,b]=await Promise.all([coach(ctx,send),coach(ctx,send)]);
   console.log('coach timings ms',Math.round(read-start),Math.round(ready-read),Math.round(performance.now()-ready));
   assert.deepEqual(a.receipt,b.receipt);assert.equal(a.receipt.items.length,2);
   const papers=await db.getMany(a.receipt.items.map(i=>i.aid));
   for(const paper of papers){
     assert(paper.practiceOnly&&paper.published&&paper.scoreMode==='bonus'&&paper.gradingMode==='auto');
     assert.equal(paper.rubric.length,3);assert.equal(paper.recipients.students.length,paper.individualRecipients.c1.length);
     assert(!studentCanAccessAssignment(paper,students[7]));
   }
   for(const s of students.slice(0,7))assert.equal(papers.filter(a=>studentCanAccessAssignment(a,s)).length,1);
   await assert.rejects(()=>coach(ctx,{...send,key:randomUUID()}));
   assert.equal((await coach(ctx)).classes[0].total,0);
   await coach(ctx,{action:'undo',id:a.receipt.id});
   assert.equal((await coach(ctx)).classes[0].total,7);
   const first=await coach(ctx,{...send,group:0,key:randomUUID()});
   assert.equal((await coach(ctx)).classes[0].total,3);
   await db.put('mcq-attempt',{id:'attempt',assignmentId:first.receipt.items[0].aid,startedAt:new Date().toISOString()});
   await assert.rejects(()=>coach(ctx,{action:'undo',id:first.receipt.id}),/开始作答/);
   const next=(await coach(ctx)).classes[0];
   const req={...send,cycle:next.cycle,key:randomUUID()};
   await assert.rejects(()=>coach({...ctx,availableStudents:async()=>students.slice(1)},req));
   const exclude=view.groups[1].options[0];await db.remove(exclude);
   await assert.rejects(()=>coach(ctx,req));
   assert.equal((await db.list('assignment')).filter(a=>a.coach&&!a.deletedAt).length,1);
 }finally{await db.query('DROP SCHEMA '+schema+' CASCADE');await db.pool.end()}
});
