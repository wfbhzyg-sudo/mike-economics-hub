import {test} from 'node:test';
import assert from 'node:assert/strict';
import {byPublication, publicationTime} from '../homework/assignment-navigation.js';

test('published work uses the first release or original paper date in both directions', () => {
  const rows = [
    {id:'draft-2', published:false}, {id:'past', published:true, publishedAt:'2026-10-01T00:00:00Z', updatedAt:'2027-03-20'},
    {id:'draft-1'}, {id:'no-date', published:true, createdAt:'2026-12-01', opensAt:'2027-01-01', dueAt:'2027-03-01', recipients:{at:'2026-12-01'}},
    {id:'paper', published:true, offline:true, opensAt:'2026-11-11T00:00:00+08:00', createdAt:'2026-12-12'},
    {id:'same-b', published:true, publishedAt:'2026-11-15T05:00:00Z'}, {id:'same-a', published:true, publishedAt:'2026-11-15T13:00:00+08:00'}
  ];
  const original = structuredClone(rows);
  const ids = order => byPublication(rows, order).map(row => row.id);
  assert.deepEqual(ids('desc'), ['same-a','same-b','paper','past','no-date','draft-2','draft-1']);
  assert.deepEqual(ids('asc'), ['past','paper','same-a','same-b','no-date','draft-2','draft-1']);
  assert.deepEqual(rows, original);
  assert.equal(publicationTime({published:true, publishedAt:'invalid'}), null);
  assert.equal(publicationTime({published:true, format:'score', createdAt:'2027-01-01'}), null);
});

test('learning order resumes the saved question and keeps the closest open deadline visible',async()=>{
 const {byLearningPriority,studentAssignmentAction}=await import('../homework/assignment-navigation.js');
 const now=Date.parse('2026-11-24T05:00Z');
 const task=(id,extra={})=>({id,published:true,publishedAt:'2026-11-22',format:'mcq',...extra});
 const active=task('active',{attemptProgress:{started:true,index:6,answered:1,updatedAt:'2026-11-24'}});
 const old=task('old',{attemptProgress:{started:true,index:1,updatedAt:'2026-11-23'}});
 const due=task('due',{dueAt:'2026-11-25'}),late=task('late',{dueAt:'2026-11-20',allowLate:true});
 const future=task('not-yet',{opensAt:'2026-11-26',dueAt:'2026-11-27'}),graded=task('graded');
 const subs=[{id:'s',assignmentId:'graded',status:'published',publishedGrade:{total:1}}];
 assert.deepEqual(byLearningPriority([graded,future,late,old,due,active],subs,now).slice(0,4).map(a=>a.id),['due','active','old','late']);
 const resume=studentAssignmentAction(active,subs,now);
 assert.equal(resume.target,'mcq/active');assert.equal(resume.action,'继续第 7 题');
 assert.equal(studentAssignmentAction(future,subs,now).target,null);
});

test('A closed assignment with saved progress opens questions without resuming the attempt',async()=>{
 const {studentAssignmentAction,assignmentTask}=await import('../homework/assignment-navigation.js');
 const now=Date.parse('2026-12-17T05:00Z');
 const closed={id:'a',format:'mcq',dueAt:'2026-12-16',attemptProgress:{started:true,index:3}};
 const draft={assignmentId:'a',id:'d',status:'draft',createdAt:'2026-12-17'};
 const returned={assignmentId:'a',id:'r',status:'returned',submittedAt:'2026-12-15'};
 for(const [a,rows] of [[closed,[]],[{...closed,format:'mixed'},[]],
   [{...closed,format:'upload',attemptProgress:null},[draft]],
   [{...closed,allowLate:true,lateUntil:'2026-12-17T04:59Z'},[returned]]]){
   const item=studentAssignmentAction(a,rows,now);
   assert.equal(item.info.canSubmit,false);
   assert.equal(item.action,'查看题目');
   assert.equal(item.target,'submit/a?view=questions');
   assert.equal(assignmentTask(a,rows,[],now),null);
 }
 const late={...closed,allowLate:true,lateUntil:'2026-12-18'};
 assert.equal(studentAssignmentAction(late,[],now).action,'继续第 4 题');
 assert.equal(studentAssignmentAction({...late,format:'upload',attemptProgress:null},[draft],now).action,'继续作答');
 assert.equal(studentAssignmentAction({...closed,format:'upload',attemptProgress:null},[returned],now).action,'补充作业');
 assert.equal(studentAssignmentAction(closed,[{...returned,status:'published',publishedGrade:{total:4}}],now).target,'result/r');
});
