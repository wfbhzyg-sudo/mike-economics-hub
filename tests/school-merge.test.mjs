import test from 'node:test';
import assert from 'node:assert/strict';
import {collectMembers,selectedClasses,expandedState,managedWriter} from '../scripts/school-gpa/merge-scope.mjs';
import {approvalCurrent,reviewMerge} from '../homework-server/school-merge-approval.mjs';
import {currentRoster} from '../scripts/school-gpa/current-roster.mjs';
const [a,b,c]=['a','b','c'].map(id=>({id:'bookself-class:'+id,name:id,term:'T',course:'micro'}));
const alice={id:'bookself:1',classIds:[a.id,b.id]},ben={id:'bookself:2',classIds:[b.id]},work={classIds:[a.id,b.id],recipients:{students:[alice,ben]}};
const keys=[{student:alice.id,school:'52'},{student:ben.id,school:'53'}],book={rows:[{student_id:'52'},{student_id:'53'}]};
const collect=(w,students=[alice,ben],ids=keys)=>collectMembers(w,[a,b],students,ids,[],book,'9');
test('the same assignment, subject and term are required across teacher-owned classes',()=>{
  assert.deepEqual(selectedClasses(work,[a,b,c],{classId:b.id,classIds:[b.id,a.id]}),[a,b]);
  for(const other of [{...b,term:'old'},{...b,course:'macro'},c])assert.throws(()=>selectedClasses(work,[a,other],{classId:a.id,classIds:[a.id,other.id]}));
});
test('merge keeps one school cell per assigned student and applies individual permissions first',()=>{
  const r=collect(work);assert.equal(r.duplicate,1);assert.equal(r.members.length,2);assert.deepEqual(r.classCounts.map(c=>c.matched),[1,2]);
  const restricted=collect({...work,individualRecipients:{b:[ben.id]}});assert.equal(restricted.duplicate,0);assert.equal(restricted.members.length,2);
  assert.equal(collect(work,[alice]).unmatched.length,1);
  assert.throws(()=>collect(work,[alice,ben],keys.map(k=>({...k,school:'52'}))));
});
test('expand preserves old receipts, enforces the reviewed column and rejects unsettled school operations',()=>{
  const member={studentId:alice.id,schoolStudentId:'52',mapping:'identity'},config={classId:a.id,maximum:3,members:[member]};
  const state={item:71,cells:{52:{points:2,comment:null}},config};
  const prior={state,config},next={...config,classIds:[a.id,b.id],members:collect(work).members};
  assert.deepEqual(expandedState(prior,next),{...state,config:next});
  assert.throws(()=>expandedState(prior,{...next,maximum:10}));
  assert.throws(()=>expandedState({...prior,state:{...state,pending:{}}},next));
  assert.throws(()=>expandedState(prior,{...next,members:[next.members[1]]}));
});
test('read-only is default and cannot be lifted by approval; applicant cannot approve their request',async()=>{
  const env={SCHOOL_GPA_MANAGED:'1',SCHOOL_GPA_MANAGED_WRITERS:'bookself:other'};
  assert.equal(managedWriter(alice.id,env),false);
  assert.equal(managedWriter(alice.id,{...env,SCHOOL_GPA_MANAGED_WRITERS:alice.id}),true);
  assert.equal(managedWriter(alice.id,{SCHOOL_GPA_MANAGED_WRITERS:alice.id}),false);
  assert.equal(approvalCurrent({scope:'a',expiresAt:'2000-01-01'},'a'),false);
  assert.equal(approvalCurrent({scope:'b',expiresAt:'2099-01-01'},'a'),false);
  await assert.rejects(()=>reviewMerge({admin:true,user:alice,action:'decide',method:'POST',input:{id:'merge-approval:school-binding:'+('0'.repeat(64)),version:2,decision:'approved'},db:{get:async()=>({teacherId:alice.id,status:'pending',version:2,expiresAt:'2099-01-01'})}}),err=>err.status===403);
});
test('live worker holds a merged scope when a reviewed membership or school number changes',async()=>{
  const config={teacherId:'bookself:t',classIds:[a.id,b.id],members:collect(work).members};
  const rows=[{student:'1',classroom:'a',school_id:'52'},{student:'1',classroom:'b',school_id:'52'},{student:'2',classroom:'b',school_id:'53'}];
  const live=rows=>currentRoster({query:async()=>({rows})},config);
  assert.deepEqual(await live(rows),new Set([alice.id,ben.id]));
  assert.deepEqual(await live(rows.slice(1)),new Set([ben.id]));
  assert.deepEqual(await live(rows.map(r=>({...r,school_id:'changed'}))),new Set());
});
