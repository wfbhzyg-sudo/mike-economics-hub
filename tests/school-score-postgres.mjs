import {attemptIdFor,receiptIdFor} from '../homework-server/self-practice-model.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import pg from 'pg';
import {runCloudCycle} from '../scripts/school-gpa/cloud.mjs';
import {schoolClient} from '../scripts/school-gpa/api.mjs';
assert(process.env.PGHOST.includes('/gpa-smoke.') && process.env.PGDATABASE==='postgres' && !process.env.DATABASE_URL);
const db = new pg.Client();
const ops=[],origin='https://nebs.nekko.cn:12345';
const book={types:[{id:1,name:'Homework'}],items:[],rows:['f1','f2','f3'].map(student_id=>({student_id,records:[]}))};
globalThis.fetch=async (url,opt)=>{
 assert.equal(new URL(url).origin,origin);
 if(url.endsWith('/docs/scores')) return new Response('Contract-Version: 1\n');
 assert.equal(opt.headers.Authorization,'Bearer fixture-only');
 if(opt.method==='GET')return Response.json(book);
 const b=JSON.parse(opt.body);ops.push(opt.method);
 if(opt.method==='POST'){const id=book.items.length+1;book.items.push({...b,id,etag:'v0'});return Response.json({id});}
 const item=book.items.find(i=>url.endsWith('/'+i.id+'/records'));assert(item);
 assert.equal(b.etag,item.etag);item.etag+=1;
 for(const row of b.records){assert.deepEqual(Object.keys(row).sort(),['points','student_id']);const s=book.rows.find(s=>s.student_id===row.student_id);s.records=[...s.records.filter(r=>r.score_item_id!==item.id),{score_item_id:item.id,points:row.points}];}
 return Response.json({saved:b.records});
};
const api=schoolClient('fixture-only');
await db.connect();
try {
 await db.query('CREATE SCHEMA homework;CREATE TABLE homework.records (id text PRIMARY KEY,kind text,data jsonb,created timestamptz DEFAULT now())');
 await db.query('CREATE ROLE homework_app');
 await db.query(await fs.readFile(new URL('../scripts/school-gpa/schema.sql',import.meta.url),'utf8'));
 await db.query(await fs.readFile(new URL('../scripts/school-gpa/intake.sql',import.meta.url),'utf8'));
 const {rows:[access]}=await db.query("SELECT has_table_privilege('homework_app','homework.school_score_sync','SELECT') AS readable, has_column_privilege('homework_app','homework.school_score_sync','checked_at','UPDATE') AS receipt, has_column_privilege('homework_app','homework.school_score_sync','enabled','UPDATE') AS settings");
 assert.deepEqual(access,{readable:true,receipt:true,settings:false});
 const put=(kind,obj)=>db.query('INSERT INTO homework.records VALUES($1,$2,$3) ON CONFLICT(id) DO UPDATE SET data=excluded.data',[obj.id,kind,obj]);
 const rubric=Array.from({length:10},(_,i)=>({id:'Q'+i,type:'choice',maxPoints:1}));
 const a={id:'A',teacherId:'T',classIds:['C'],published:true,title:'New homework',dueAt:'2099-01-01T00:00:00Z',correctionCredit:true,rubric};
 await put('assignment',a);
 for(const k of ['1','2','3']) await put('school-enrollment-link',{id:'L'+k,studentId:'S'+k,schoolStudentId:'f'+k,teacherId:'T',classId:'C',schoolCourseId:'12',audience:'class',schoolOrigin:origin});
 const sub=(n,score)=>({id:'sub'+n,assignmentId:'A',studentId:'S'+n,status:'published',rubricSnapshot:rubric,publishedGrade:{total:score,maxPoints:10,questions:rubric.map((q,i)=>({...q,score:Number(i<score)}))}});
 await put('submission',sub(1,7));
 await put('submission',{...sub(2,0),status:'submitted',publishedGrade:null});
 await db.query('INSERT INTO homework.school_score_sync(id,config,enabled) VALUES($1,$2,true)',['pilot',{teacherId:'T',classId:'C',assignmentId:'A',courseId:'12',maximum:10}]);
 const step=async(expected)=>{await runCloudCycle(db,api,'T');const {rows:[r]}=await db.query('SELECT result FROM homework.school_score_sync');assert.notEqual(r.result.status,'待核对',r.result.reason);assert.deepEqual(book.rows.map(s=>s.records[0]?.points??null),expected);};
 await step([null,null,null]);assert.equal(book.items.length,0);
 await put('assignment',{...a,dueAt:'2025-01-01T00:00:00Z'});await step([8,null,null]);
 await put('submission',sub(2,0));await step([8,0,null]);
 for(const q of rubric.slice(7))await put('correction-review',{id:'R'+q.id,submissionId:'sub1',questionId:q.id,rubricHash:createHash('sha256').update(JSON.stringify(q)).digest('hex'),status:'passed'});
 await step([12,0,null]);await step([12,0,null]);assert.deepEqual(ops,['POST','PUT','PUT','PUT']);
 await db.query("INSERT INTO homework.school_score_policy(teacher_id,capture_from) VALUES('T',now()-interval '1 minute')");
 const urls=ops.length;
 const putEvent=(id,status)=>put('correction-review-event',{id,teacherId:'T',studentId:'S1',assignmentId:'NEW',reviewId:'R0',correctionId:'cor0',revision:1,status});
 await put('assignment',{...a,id:'NEW',published:false});await put('assignment',{...a,id:'NEW'});
 await put('assignment',{...a,id:'EXAM',assessmentCategory:'midterm'});
 await putEvent('e1','passed');await putEvent('e1','passed');await putEvent('e2','revise');
 const noSchool=new Proxy({},{get(){throw Error('学校 API 被调用');}});
 await db.query('GRANT USAGE ON SCHEMA homework TO homework_app; GRANT SELECT ON homework.records TO homework_app; SET ROLE homework_app');
 await runCloudCycle(db,noSchool,'T');await runCloudCycle(db,noSchool,'T');
 await db.query('RESET ROLE');
 assert.equal(ops.length,urls);
 assert.equal((await db.query("SELECT count(*)::int n FROM homework.school_score_decision")).rows[0].n,2);
 const enroll=await db.query("SELECT config,enabled FROM homework.school_score_sync WHERE config->>'assignmentId'='NEW'");
 assert.equal(enroll.rowCount,1);assert.equal(enroll.rows[0].enabled,false);assert.equal(enroll.rows[0].config.maximum,10);
 assert.equal((await db.query("SELECT FROM homework.school_score_sync WHERE config->>'assignmentId'='EXAM'")).rowCount,0);
 const nextWork={...a,id:'NEW',title:'Published ordinary homework',dueAt:'2025-01-01T00:00:00Z'};
 await put('assignment',nextWork);await put('submission',{...sub(3,7),id:'subN',assignmentId:'NEW'});
 await runCloudCycle(db,noSchool,'T');assert.equal(book.items.length,1);
 await db.query("UPDATE homework.school_score_policy SET writes_allowed=true WHERE teacher_id='T'");
 await runCloudCycle(db,api,'T');
 const points=()=>book.rows.find(s=>s.student_id==='f3').records.find(r=>r.score_item_id===2)?.points;
 assert.equal(points(),8);assert.equal(book.items.length,2);
 const binding=(await db.query("SELECT id,state,config FROM homework.school_score_sync WHERE config->>'assignmentId'='NEW'")).rows[0];
 const history={...binding.config,itemId:2,correctionsOnly:true,title:nextWork.title,intakeMode:'history'};
 await db.query('UPDATE homework.school_score_sync SET config=$2,state=$3 WHERE id=$1',[binding.id,history,{...binding.state,config:history,recoveryBaseline:{f3:0},openingPoints:{f3:8}}]);
 await db.query("UPDATE homework.school_score_policy SET writes_allowed=false WHERE teacher_id='T'");
 const q=rubric[7];
 await put('correction-review',{id:'Rnew',studentId:'S3',submissionId:'subN',assignmentId:'NEW',questionId:q.id,rubricHash:createHash('sha256').update(JSON.stringify(q)).digest('hex'),status:'passed'});
 await put('correction-review-event',{id:'e3',studentId:'S3',assignmentId:'NEW',reviewId:'Rnew',correctionId:'new-cor',revision:2,status:'passed'});
 await runCloudCycle(db,noSchool,'T');assert.equal(points(),8);
 await db.query("UPDATE homework.school_score_policy SET writes_allowed=true WHERE teacher_id='T'");
 await runCloudCycle(db,api,'T');assert.equal(points(),9);
 const verifiedWrites=ops.length;await runCloudCycle(db,api,'T');assert.equal(ops.length,verifiedWrites);
 assert.equal((await db.query("SELECT FROM homework.school_score_event_receipt WHERE binding_id=$1 AND event_id='e3'",[binding.id])).rowCount,1);
 console.log('Explicit release in fixture: new homework posted; historical correction moved 8 to 9 exactly once.');
 console.log('Paused mode: publish, correction approval, reversal and repeated polling verified without contacting school.');
 console.log('Isolated cloud worker + PostgreSQL + school request adapter: 5 cycles verified, 1 item created, 3 writes');
 // A second, explicitly enabled teacher with an isolated school course.
 const teacherId='MOCK',from='2025-01-01T16:00:00.000Z',opt=JSON.stringify({teacherId,from});
 await db.query("INSERT INTO homework.school_score_policy VALUES($1,$2,false)",[teacherId,from]);
 for(const studentId of ['A','B','C'])await put('school-enrollment-link',{id:'link'+studentId,studentId,teacherId,classId:'M',
   schoolOrigin:origin,schoolStudentId:'school'+studentId,schoolCourseId:'7',audience:'class'});
 const task={type:'assigned-mock',id:'assigned-mock:'+'a'.repeat(64),teacherId,classId:'M',course:'micro',title:'自主模考',mode:'common',
   questionCount:20,createdAt:from,dueAt:'2025-01-03T16:00:00.000Z'};
 const second={...task,id:'assigned-mock:'+'b'.repeat(64),mode:'personal',createdAt:'2025-01-01T17:00:00.000Z',questionCount:60};
 for(const t of [task,second,...[{createdAt:'2025-01-01T15:59:59.999Z'},{teacherId:'other'},{createdAt:'2025-01-01T19:00:00.000Z',dueAt:'2099-01-01T00:00:00.000Z'},
    {title:'专用测试'},{classId:'no-course'}].map((v,i)=>({...task,...v,id:'assigned-mock:'+String(i).repeat(64)}))])await put('assigned-mock',t);
 async function exam(t,s,n){
   const id=attemptIdFor(s,'assigned/'+t.id),receiptId=receiptIdFor(id);
   const base={id,taskId:t.id,course:t.course,studentId:s};
   if(n===null)return put('self-practice-attempt',{...base,status:'active'});
   const questions=Array.from({length:t.questionCount},(_,k)=>({id:'q'+k,answer:'A'})),submittedAt=t.dueAt;
   const result={total:n,maxPoints:t.questionCount};
   await put('self-practice-attempt',{...base,status:'submitted',questions,result,receiptId,submittedAt,
     answers:Object.fromEntries(questions.slice(0,n).map(q=>[q.id,'a']))});
   await put('self-practice-receipt',{id:receiptId,attemptId:id,studentId:s,submittedAt,...result});
 }
 await exam(task,'A',19);await exam(task,'B',null);await exam(task,'trial',20);await exam(second,'A',59);await exam(second,'B',0);
 const ledger={course_offered:{id:7,course:'AP Micro Economic 1'},types:[{name:'Homework',id:1}],items:[],
   rows:['schoolA','schoolB','schoolC'].map(student_id=>({student_id,records:[]}))};
 let reads=0,writes=0;
 const school={verify:async()=>{},book:async course=>{assert.equal(course,'7');reads++;return structuredClone(ledger);},
   create:async(course,item)=>{
     assert.equal(course,'7');assert.equal(item.record_date,'2025-01-02');assert.equal(item.due_date,'2025-01-04');
     assert.equal(item.type_id,1);assert.equal(item.weight,1);
     const id=100+ledger.items.length;ledger.items.push({...item,id,course_offered_id:7,etag:'v1'});return {id};
   },put:async(id,body)=>{
     const item=ledger.items.find(x=>x.id===id);assert.equal(item.etag,body.etag);item.etag+='v';writes++;
     for(const r of body.records){
       const s=ledger.rows.find(v=>v.student_id===r.student_id);
       s.records=s.records.filter(x=>x.score_item_id!==id);s.records.push({score_item_id:id,points:r.points});
     }
   }};
 async function cycle(setting,options){
   await db.query('SET ROLE homework_app');
   try {await runCloudCycle(db,school,teacherId,setting,options);}
   finally {await db.query('RESET ROLE');}
 }
 await cycle(opt);
 await db.query('UPDATE homework.school_score_policy SET writes_allowed=true WHERE teacher_id=$1',[teacherId]);
 await cycle(undefined);await cycle(JSON.stringify({teacherId:'other',from}));assert.equal(reads,0);
 await cycle(opt);
 const statuses=async()=>(await db.query("SELECT result FROM homework.school_score_sync WHERE config->>'teacherId'=$1",[teacherId])).rows.map(r=>r.result);
 const initial=await statuses();assert.equal(initial.length,2);assert.equal(initial.filter(s=>s.complete).length,1,JSON.stringify(initial));
 const column=max=>{
   const item=ledger.items.find(i=>i.max_points===max);
   assert.equal(item.title,'微观自主模考 2025-01-02'+(max===60?'（2）':''));
   return ledger.rows.map(r=>r.records.find(x=>x.score_item_id===item.id)?.points);
 };
 assert.deepEqual(column(20),[21,undefined,undefined]);assert.deepEqual(column(60),[62,0,undefined]);
 const waiting=reads;await cycle(opt);assert.equal(reads,waiting);
 await exam(task,'B',16);
 await cycle(undefined);assert.equal(writes,2);
 await cycle(opt);assert.deepEqual(column(20),[21,18,undefined]);assert.equal(writes,3);
 const done=reads;await cycle(opt);assert.equal(reads,done);assert.equal(ledger.items.length,2);
 assert((await statuses()).every(s=>s.complete));
 console.log('Assigned mock opt-in, dates, scope, zero, bonus cap, delayed settlement, idempotency and idle polling passed.');
 // A new class after the missing-work opt-in. No students have submitted.
 const start='2025-01-03T17:00:00.000Z';
 const late={...task,classId:'C2',id:'assigned-mock:'+'d'.repeat(64),createdAt:start,dueAt:'2025-01-04T16:00:00.000Z'};
 const students=['A','B','C'].map(id=>({id:'bookself:'+id}));
 for(const k of ['A','B','C'])await put('school-enrollment-link',{id:'new'+k,studentId:'bookself:'+k,teacherId,classId:'C2',
   schoolOrigin:origin,schoolStudentId:'school'+k,schoolCourseId:'7',audience:'class'});
 await put('assigned-mock-roster',{id:late.id+':roster',students});
 await put('assigned-mock',late);
 const options={setting:JSON.stringify({teacherId,from:start,exempt:[{students:['bookself:B'],school:['schoolB']}]}),
   identity:{query:async()=>({rows:['A','B'].map(student=>({student,classroom:'C2'}))})}};
 school.create=async(course,item)=>{
   assert.equal(item.record_date,'2025-01-04');assert.equal(item.due_date,'2025-01-05');
   ledger.items.push({...item,id:103,course_offered_id:7,etag:'v1'});return {id:103};
 };
 const latePoints=()=>ledger.rows.map(r=>r.records.find(x=>x.score_item_id===103)?.points);
 await cycle(opt,options);
 assert.deepEqual(latePoints(),[0,undefined,undefined],JSON.stringify(await statuses()));
 const idle=reads;await cycle(opt,options);assert.equal(reads,idle);
 await exam(late,'bookself:A',15);await exam(late,'bookself:B',19);
 await cycle(opt,options);
 assert.deepEqual(latePoints(),[17,21,undefined],JSON.stringify(await statuses()));
 assert.equal(ledger.items.length,3);
 const settled=reads;await cycle(opt,options);assert.equal(reads,settled);
 console.log('Missing mock, transfer, exemption, late receipt, same-column update and idle polling passed.');
 const owner='NEWTEACHER';
 await db.query('INSERT INTO homework.school_score_policy VALUES($1,$2,true)',[owner,from]);
 const work={...a,id:'upload',teacherId:owner,format:'upload',classIds:['C2'],recipients:{students:students.map(x=>({...x,classIds:['C2']}))},
   publishedAt:start,dueAt:late.dueAt,allowLate:true,lateUntil:'2099-01-01T00:00:00.000Z'};
 await put('assignment',work);
 for(const k of ['A','B','C'])await put('school-enrollment-link',{id:'hw'+k,studentId:'bookself:'+k,teacherId:owner,classId:'C2',
   schoolOrigin:origin,schoolStudentId:'school'+k,schoolCourseId:'7',audience:'class'});
 const hwOptions={...options,setting:JSON.stringify({...JSON.parse(options.setting),teacherId:owner})};
 const runHw=()=>runCloudCycle(db,school,owner,null,hwOptions);
 school.create=async(course,item)=>{ledger.items.push({...item,id:104,course_offered_id:7,etag:'v1'});return {id:104};};
 const hwPoints=()=>ledger.rows.map(r=>r.records.find(x=>x.score_item_id===104)?.points);
 await runHw();assert.deepEqual(hwPoints(),[0,undefined,undefined]);
 await put('submission',{...sub(1,6),assignmentId:work.id,id:'lateSub',studentId:'bookself:A'});
 await runHw();assert.deepEqual(hwPoints(),[7,undefined,undefined]);
 const count=writes;await runHw();assert.equal(writes,count);
 console.log('New upload: deadline zero, released grade replaces zero, no duplicate update.');
 await (await import("./school-bonus-fixture.mjs")).testBonus(db,put);
}finally{await db.end();}
