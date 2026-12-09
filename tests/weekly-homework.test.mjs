import test from 'node:test';
import assert from 'node:assert/strict';
import {applyWeeklyHomework,sundayClose} from '../homework-server/weekly-homework.mjs';
import {windowClosed,deadlineText,submissionCloseTime} from '../homework/late-window.js';
import {assignmentState} from '../homework/learning-model.js';
import {attemptClock} from '../homework/mcq-session.js';
const base={type:'assignment',id:'week',teacherId:'teacher',publishedAt:'2026-12-06T16:00:00.000Z',title:'习题',dueAt:'2026-12-09T05:00:00.000Z',allowLate:false};
const db={get:async id=>id==='weekly-homework:teacher'?{enabled:true}:undefined};
test('Shanghai publication week, scheduled opening, midnight and Sunday last minute',async()=>{
  assert.equal(sundayClose('2026-12-06T15:59:59.999Z'),'2026-12-06T15:59:59.999Z');
  const a={...base};await applyWeeklyHomework(db,a);
  assert.equal(a.lateUntil,'2026-12-13T15:59:59.999Z');assert.equal(a.dueAt,base.dueAt);
  const end=Date.parse(a.lateUntil);assert(!windowClosed(a,end));assert(windowClosed(a,end+1));
  assert.equal(assignmentState(a,[],end).label,'可补交');assert.equal(assignmentState(a,[],end+1).key,'closed');
  assert(!attemptClock(a,{},end).expired);assert(attemptClock(a,{},end+1).expired);
  const undated={...a,dueAt:null};assert.equal(assignmentState(undated,[],end).label,'待完成');
  assert.equal(deadlineText(undated,x=>x),'截止 '+a.lateUntil);
  assert.equal(submissionCloseTime({...a,dueAt:'2026-12-15T03:00Z'}),Date.parse('2026-12-15T03:00Z'));
  const scheduled={...base,opensAt:'2026-12-13T16:00:00Z'};await applyWeeklyHomework(db,scheduled);assert.equal(scheduled.lateUntil,'2026-12-20T15:59:59.999Z');
});
test('only enabled teachers and ordinary published student work receive default',async()=>{
  for(const diff of [{teacherId:'other'},{assessmentCategory:'midterm'},{assessmentMode:'exam'},{type:'assigned-mock'},{offline:true},{publishedAt:null},{format:'score'},{deletedAt:'now'},{makeupFor:'exam'}]){
    const a={...base,...diff};await applyWeeklyHomework(db,a);assert.equal(a.lateUntil,undefined);
  }
  const a={...base,lateUntil:'2027-01-01T15:00Z'};await applyWeeklyHomework(db,a);assert.equal(a.lateUntil,'2027-01-01T15:00Z');
});
