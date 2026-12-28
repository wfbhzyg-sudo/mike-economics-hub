import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compute,policy,isLate,samples} from '../scripts/school-gpa/advisor-policy.mjs';
import {propose,recordReceipt,stamp} from '../scripts/school-gpa/proposals.mjs';
import {forWork} from '../scripts/school-gpa/enrol.mjs';
import {permission} from '../scripts/school-gpa/permissions.mjs';
import {interview} from '../homework-server/grade-interview.mjs';
import {demoTeacher} from '../homework-server/demo-access.mjs';
import {homeworkPoints} from '../scripts/school-gpa/grades.mjs';
const rule=policy({source:'official',maximum:10,round:'exact',late:'review',missing:'review',mode:'auto',weight:1,perTen:0,full:0,extra:0});
const config={teacherId:'teacher',courseId:'123',term:'fall',classId:'A',subject:'micro',rule,maximum:10,
 members:[{schoolStudentId:'1',studentId:'a'},{schoolStudentId:'2',studentId:'b'}]};
const cell=points=>({points,comment:null});
const base={config,state:{},live:{1:cell(null),2:cell(null)},scores:[{student_id:'1',points:8},{student_id:'2',points:7}]};

test('a rule is closed data, rejects ambiguous numbers and cannot select a school',()=>{
 assert.deepEqual(policy({...rule,teacherId:'someone',courseId:'999',formula:'anything'}),rule);
 for(const bad of [{late:'sometimes'},{maximum:NaN},{perTen:0.005},{weight:0},{maximum:'12'},{late:'discount',latePercent:0}])
   assert.throws(()=>policy({...rule,...bad}));
 assert.deepEqual(policy({courseId:'1',source:'invalid',latePercent:75},true),{latePercent:75});
});
test('initial, half recovery and official scores stay separate from pilot math',()=>{
 const data={raw:15,recovered:1,count:20,max:20,late:true};
 assert.deepEqual(['initial','half','official'].map(source=>compute({...rule,source},data).points),[7.5,7.75,8]);
 assert.equal(compute({...rule,late:'discount',latePercent:80},data).points,6.4);
 assert.equal(compute({...rule,maximum:0},data).points,16);
 assert.equal(homeworkPoints(16,20,20),18);
 assert.equal(homeworkPoints(20,20,20),22);
 assert.equal(homeworkPoints(0,20,20),0);
});
test('bonus, cap and rounding are applied to the correct bands',()=>{
 assert.deepEqual(samples({...rule,round:'up',perTen:0.3,full:2,extra:1}).map(s=>s.points),[9,8,11,0,9]);
 assert.equal(compute({...rule,round:'tenths'},{raw:1,max:3,count:3}).points,3.3);
 assert.throws(()=>compute(rule,{raw:11,count:5,max:10}));
});
test('individual extension takes precedence for late work',()=>{
 const a={dueAt:'2026-12-01',accommodations:[{studentId:'a',dueAt:'2026-12-04'}]};
 assert.equal(isLate(a,{studentId:'a',submittedAt:'2026-12-03'}),false);
 assert.equal(isLate(a,{studentId:'b',submittedAt:'2026-12-03'}),true);
});
test('assignment intake is prospective, by teacher, class, subject and release-time roster',()=>{
 const t={teacherId:'teacher',config,version:3,id:'t',from:'2026-11-01',until:'2026-12-01'};
 const a={id:'w',teacherId:'teacher',type:'assignment',course:'micro',format:'mcq',classIds:['A'],published:true,
   title:'micro practice',publishedAt:t.from,rubric:[{maxPoints:8}],recipients:{students:[{id:'a',classIds:['A']}]}};
 assert.deepEqual(forWork(t,a).members,[config.members[0]]);
 for(const v of [{teacherId:'other'},{course:'macro'},{publishedAt:t.until},{classIds:['B']},{offline:true},{publishedAt:'2026-09-01'},{practiceOnly:true},{examGroup:'exam'},{published:false},{deletedAt:'today'}])
   assert.equal(forWork(t,{...a,...v}),undefined);
 assert.throws(()=>forWork(t,{...a,recipients:{students:[{id:'c',classIds:['A']}]}}));
});
test('late and missing under review require confirmation, scoped to selected student',()=>{
 const input={...base,scores:[{student_id:'1',points:0,missing:true},{student_id:'2',points:7,late:true}]};
 assert.equal(propose(input).review,2);
 assert.equal(propose(input).writes.length,0);
 assert.deepEqual(propose({...input,intent:{confirmed:true,student:'1'}}).writes,[{student_id:'1',points:0}]);
});
test('school edits including comments are preserved and prior grades never auto-decrease',()=>{
 const state={cells:{1:cell(9)}};
 const live={1:cell(9),2:{points:null,comment:'teacher'}};
 const result=propose({...base,state,live});
 assert.equal(result.conflicts,1);assert.equal(result.review,1);assert.deepEqual(result.writes,[]);
 live[1]=cell(8.5);
 assert.equal(propose({...base,state,live,intent:{confirmed:true}}).conflicts,2);
});
test('changed rows or student selection invalidate confirmed work, including an unrelated cell edit',()=>{
 const intent={confirmed:true,student:'1'};
 const {digest}=propose({...base,intent});
 assert.equal(propose({...base,intent:{...intent,digest}}).writes.length,1);
 assert.throws(()=>propose({...base,intent:{...intent,digest,student:'2'}}));
 assert.throws(()=>propose({...base,intent:{...intent,digest},live:{1:cell(null),2:cell(5)}}));
 assert.equal(stamp({a:0,b:1}),stamp({b:1,a:0}));
});
test('a verified adjustment is pinned, undo restores numbers only and never clears a grade',()=>{
 const state={cells:{1:cell(9),2:cell(7)}};
 recordReceipt(state,{op:'adjust',before:{1:cell(8),2:cell(null)},body:{request_id:'r',records:[{student_id:'1',points:9},{student_id:'2',points:7}]}});
 const data={...base,state,live:state.cells};
 assert.deepEqual(propose(data).writes,[]);
 assert.deepEqual(propose({...data,intent:{op:'undo',confirmed:true}}).writes,[{student_id:'1',points:8}]);
 assert.deepEqual(propose({...data,intent:{op:'adjust',student:'2',confirmed:true,delta:6}}).writes,[{student_id:'2',points:10}]);
});
test('preview is the default, a mismatched grant cannot be borrowed, explicit revoke wins, demo and pilot stay separate',()=>{
 const keep={...process.env};
 try{
   process.env.SCHOOL_GPA_PILOT=JSON.stringify({teacherId:'old'});
   process.env.SCHOOL_GPA_MANAGED='1';process.env.SCHOOL_GPA_MANAGED_WRITERS='other';
   const g={teacherId:'a',enabled:true,revision:5};
   assert(!permission('a').enabled);assert(permission('a',g).enabled);assert(!permission('b',g).enabled);
   assert(!permission('other',{teacherId:'other',enabled:false}).enabled);
   for(const teacherId of ['old','bookself:'+demoTeacher])assert(!permission(teacherId,{...g,teacherId}).enabled);
   process.env.SCHOOL_GPA_MANAGED='0';assert(!permission('a',g).enabled);
 }finally{process.env=keep}
});
test('model output can only suggest a draft or action, school identifiers are masked and failures leave manual choices',async()=>{
 const rows=new Map();
 const db={get:async id=>rows.get(id),put:async(k,r)=>rows.set(r.id,r),tx:fn=>fn({})};
 const args={db,user:{id:'teacher'},input:{text:'按 12345678 的规则给分',rule:{courseId:'999'}}};
 const r=await interview({...args,model:async(db,key,m)=>{
   assert.doesNotMatch(JSON.stringify(m),/12345678|999/);
   return {action:'configure',fields:{maximum:10,teacherId:'alien'},enabled:true};
 }});
 assert.deepEqual(r,{action:'configure',fields:{maximum:10}});
 for(const model of [async()=>({action:'grant'}),async()=>({action:'adjust',delta:101}),async()=>{throw Error()}])
   assert.equal((await interview({...args,model})).action,'clarify');
 assert.equal(rows.size,1);assert.equal([...rows.values()][0].count,3);
});
test('no duplicate static control IDs between the course center and assistant',()=>{
 const read=name=>readFileSync(new URL('../assets/course-center/'+name,import.meta.url),'utf8');
 const ids=[...(read('index.html')+read('grades.js')).matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(ids.length,new Set(ids).size);
});
