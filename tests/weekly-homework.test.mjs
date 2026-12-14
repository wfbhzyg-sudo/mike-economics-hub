import test from 'node:test';
import assert from 'node:assert/strict';
import {weeklyDates} from '../homework/weekly-schedule.js';
import {applyWeeklyHomework,sundayClose,saveSchedule} from '../homework-server/weekly-homework.mjs';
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

const auto={weeklySchedule:{autoDue:true,autoLate:true,allowLate:true}};
test('Shanghai weekdays use next working day at 13:30, including weekends with no later grace period',async()=>{
  for(const [i,day] of [15,16,17,18,21,21,21].entries()){
    const a={...base,publishedAt:'2026-12-'+(14+i)+'T15:59:59.999Z'};
    saveSchedule(a,auto);
    await applyWeeklyHomework(db,a);
    assert.equal(a.dueAt,'2026-12-'+day+'T05:30:00.000Z');
    assert.equal(a.lateUntil,'2026-12-20T15:59:59.999Z');
    assert.equal(a.weeklySchedule,undefined);
    assert.equal(windowClosed(a,Date.parse(a.dueAt)),false);
    assert.equal(windowClosed(a,Date.parse(a.dueAt)+1),i>=4);
    assert.equal(assignmentState(a,[],Date.parse(a.dueAt)+1).key==='closed',i>=4);
  }
  assert.equal(weeklyDates('2026-12-31T16:00:00.000Z').dueAt,'2027-01-04T05:30:00.000Z');
});
test('scheduled opening and publication day, not stale auto dates, decide the window',async()=>{
  const a={...base,opensAt:'2026-12-20T16:00:00.000Z'};
  saveSchedule(a,auto);await applyWeeklyHomework(db,a);
  assert.equal(a.dueAt,'2026-12-22T05:30:00.000Z');
  assert.equal(a.lateUntil,'2026-12-27T15:59:59.999Z');
});
test('manual and cleared dates persist, opt-out, tests and other accounts stay unchanged',async()=>{
  for(const dueAt of [null,base.dueAt]){
    const a={...base,dueAt},lateUntil='2026-12-16T13:59:59.999Z';
    saveSchedule(a,{weeklySchedule:{autoDue:false,autoLate:false,allowLate:true,lateUntil}});
    await applyWeeklyHomework(db,a);
    assert.equal(a.dueAt,dueAt);assert.equal(a.lateUntil,lateUntil);
  }
  for(const diff of [{assessmentCategory:'midterm'},{assessmentMode:'exam'},{teacherId:'other'},{offline:true}]){
    const a={...base,...diff};saveSchedule(a,auto);await applyWeeklyHomework(db,a);
    assert.equal(a.dueAt,base.dueAt);assert.equal(a.lateUntil,undefined);
  }
  const a={...base};
  saveSchedule(a,{weeklySchedule:{autoDue:true,autoLate:false,allowLate:false}});
  await applyWeeklyHomework(db,a);
  assert.equal(a.allowLate,false);assert.equal(a.lateUntil,undefined);
  assert.throws(()=>saveSchedule(a,{weeklySchedule:{autoDue:true,autoLate:false,allowLate:true,lateUntil:'bad'}}));
});
