import assert from 'node:assert/strict';
import test from 'node:test';
import {attemptProgress,assignmentTask,assignedMockTask,compareTasks} from '../homework/student-agenda.js';

const now=Date.parse('2026-12-04T00:00:00Z'), day=86400000;
const questions=Array.from({length:10},(_,i)=>({id:'q'+i}));
test('saved answers, attachments and resumed cursor are independent on mixed papers',()=>{
 const progress=attemptProgress({index:8,answers:{q0:'A',q3:'B',q4:'D',retired:'A'},responses:{q3:{text:'both'},q1:{text:'ok'},q5:{files:['photo']},q2:{text:'  '}}},questions);
 assert.equal(progress.answered,5);assert.equal(progress.index,8);
 const a=assignmentTask({id:'a',format:'mixed',questions,attemptProgress:progress},[]);
 assert.equal(a.action,'继续第 9 题');assert.equal(a.answered,5);assert.equal(a.total,10);
});
test('timed assigned mock, hard deadline, active draft, other required work; graded and locked rows skip',()=>{
 const work=(id,props)=>({id,format:'mcq',questions,...props}), due=new Date(now+day/2).toISOString();
 const rows=[work('draft',{attemptProgress:{started:true,index:4,answered:1}}),work('hard',{dueAt:due}),work('soft',{dueAt:due,allowLate:true}),work('future',{opensAt:due}),work('done',{})];
 const tasks=rows.map(a=>assignmentTask(a,[{id:'s',assignmentId:'done',status:'published',publishedGrade:{total:2}}],[],now)).filter(Boolean);
 const mock={id:'m',dueAt:due,progress:{id:'p',status:'active',deadlineAt:due,index:3,answered:1}};
 tasks.push(assignedMockTask(mock,now));assert.deepEqual(tasks.sort(compareTasks).map(t=>t.id),['m','hard','draft','soft']);
 assert.equal(assignedMockTask({...mock,progress:{status:'submitted'}},now),null);
});
