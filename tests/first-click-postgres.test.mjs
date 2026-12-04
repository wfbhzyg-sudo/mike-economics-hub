import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore} from '../homework-server/store.mjs';

const url=process.env.TEST_DATABASE_URL;
test('review inbox agrees with the worklist and focused review has only its own assignment queue', {skip:!url}, async()=>{
 const parsed=new URL(url);
 assert(parsed.pathname.endsWith('_test') || parsed.searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
 const schema='click_test_'+Date.now(),db=createStore(url,schema);
 await db.init();
 try {
   for(const [id,teacherId] of [['a','teacher'],['b','teacher'],['c','other']]){
     await db.put('assignment',{id,type:'assignment',teacherId,title:'Title '+id,course:'micro'});
   }
   for(const [id,assignmentId,status,requested] of [
     ['grading','a','needs_review'],['focus','a','published'],['open','a','published',true],
     ['draft','a','draft',true],['other-work','b','needs_review'],['private','c','needs_review']
   ]){
     await db.put('submission',{id,type:'submission',assignmentId,studentId:'student',status,
       reviewRequests:requested?[{status:'open'}]:[],submittedAt:'2026-01-01T00:00:00Z'});
   }
   const old=(await db.teacherWorklist('teacher')).filter(s=>s.status!=='draft'&&(s.status==='needs_review'||s.reviewRequests.some(r=>r.status==='open')));
   const inbox=await db.teacherWorklist('teacher',{inbox:true});
   assert.deepEqual(inbox.map(s=>s.id).sort(),old.map(s=>s.id).sort());
   assert(inbox.every(s=>s.assignmentTitle==='Title '+s.assignmentId && s.assignmentCourse==='micro'));
   assert.deepEqual((await db.reviewQueue('teacher','a','focus')).map(s=>s.id).sort(),['focus','grading']);
   assert.deepEqual(await db.reviewQueue('teacher','c','private'),[]);
 } finally {await db.query('DROP SCHEMA '+schema+' CASCADE');await db.pool.end();}
});
