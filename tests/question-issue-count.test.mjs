import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore} from '../homework-server/store.mjs';
import {questionIssues} from '../homework-server/question-issues.mjs';

test('question issue badges count visible open groups without loading report text',{skip:!process.env.TEST_DATABASE_URL},async()=>{
 const url=process.env.TEST_DATABASE_URL;
 assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
 const db=createStore(url,'todo_issue_test_'+process.pid);
 try{
   await db.init();
   const summary=questionIssues(db);
   const ctx={method:'GET',route:['question-issues'],req:{url:'/question-issues?summary=1'},user:{role:'teacher'},
     availableClasses:async()=>[{id:'bookself-class:c1'},{id:'c2'}],
     availableStudents:async()=>[{id:'s1',classIds:['bookself-class:c1']},{id:'s2',classIds:['c2']}]};
   assert.deepEqual(await summary({...ctx,availableStudents:assert.fail}),{open:0});
   for(const [id,group,studentId,classId,status] of [
     ['a','one','s1','c1','open'],['b','one','s2','c2','checking'],['c','two','s2','c2','checking'],
     ['d','three','s2','c2','resolved'],['e','four','s1','c2','open'],['f','five','foreign','c1','open']]){
     await db.put('student-question-issue',{id,group,studentId,classIds:[classId],status,note:'private test text'});
   }
   assert.deepEqual(await summary(ctx),{open:2});
   const rows=await db.pendingQuestionIssueGroups();
   assert.equal(rows.length,5);
   assert.deepEqual(Object.keys(rows[0]).sort(),['classIds','group','studentId']);
 }finally{await db.query('DROP SCHEMA IF EXISTS '+db.table.split('.')[0]+' CASCADE');await db.pool.end();}
});
