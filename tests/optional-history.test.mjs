import test from 'node:test';
import assert from 'node:assert/strict';
import {captureRecipients,assignmentRoster,updateRecipients} from '../homework-server/roster.mjs';
import {personalTiming} from '../homework-server/individual-deadlines.mjs';
import {studentCanAccessAssignment} from '../homework-server/assignment-audience.mjs';
import {assignmentTask,studentAssignmentAction,studentQueue} from '../homework/assignment-navigation.js';
import {cellsFor,cellSummary} from '../homework/grade-journey-model.js';
import {weightedPerformance} from '../homework/weighted-performance.js';
import {collectMembers} from '../scripts/school-gpa/merge-scope.mjs';
import {officialScores,origin} from '../scripts/school-gpa/grades.mjs';
import {missingScores} from '../scripts/school-gpa/missing.mjs';

const old={id:'a',name:'A',classIds:['c']},fresh={id:'b',name:'B',classIds:['bookself-class:c']};
const at='2026-01-01T00:00:00Z';
const work={id:'past',teacherId:'owner',published:true,publishedAt:at,title:'Homework',format:'mcq',
  classIds:['c'],recipients:captureRecipients(['c'],[old],at),dueAt:'2026-01-03',lateUntil:'2026-01-04',
  rubric:[{id:'q',maxPoints:10}]};
const receipt=(assignmentId,total)=>({id:'s'+assignmentId,assignmentId,studentId:fresh.id,classIds:['c'],
  status:'published',submittedAt:'2026-02-01',rubricSnapshot:work.rubric,optionalHistory:true,
  publishedGrade:{total,maxPoints:10,questions:[{...work.rubric[0],score:total}]}});
test('a late joiner has no debt or reminder, can resume and cannot bypass release or class restrictions',()=>{
  const a=personalTiming(work,fresh.id);
  assert(a.optionalHistory&&!a.dueAt&&!a.lateUntil);
  const draft={...receipt(work.id,0),publishedGrade:null,status:'draft'};
  assert.equal(assignmentTask(a,[draft]),null);
  const action=studentAssignmentAction({...a,attemptProgress:{started:true,index:1}},[]);
  assert.equal(studentQueue(action.info),'optional');
  assert.equal(action.target,'mcq/past');
  assert.equal(studentAssignmentAction({...a,opensAt:'2099-01-01'},[]).target,null);
  assert(!studentCanAccessAssignment({...work,individualRecipients:{c:['a']}},fresh));
  assert(!studentCanAccessAssignment(work,{...fresh,classIds:['d']}));
  assert.equal(personalTiming(work,old.id).dueAt,work.dueAt);
  for(const patch of [{recipients:null},{timeLimitMinutes:10},{assessmentMode:'exam'},{assessmentCategory:'unit-test'},
    {sheetPublication:true},{format:'score'},{offline:true},{individualRecipients:{c:['b']}}]){
    assert.equal(personalTiming({...work,...patch},fresh.id).dueAt,work.dueAt);
  }
  const {rows,counts}=assignmentRoster(work,[old,fresh],[draft]);
  assert.equal(counts.expected,1);assert.equal(counts.missing,1);
  assert.equal(rows.find(r=>r.id===fresh.id).grade,null);
});
test('unchanged classes preserve prior membership when adding a new class',()=>{
  const added={...fresh,id:'d',classIds:['d']};
  const updated={...work,classIds:['bookself-class:c','d'],metadataHistory:[work]};
  const next=updateRecipients(updated,[{...old,classIds:['elsewhere']},fresh,added],at);
  assert.deepEqual(next.students.map(s=>s.id),['a','d']);
  assert.equal(assignmentRoster({...updated,recipients:next},[old,fresh,added],[]).counts.expected,2);
});
test('blank and draft do not enter averages. A real 70, 100 or zero counts exactly once',()=>{
  const assignments=[work,{...work,id:'current',recipients:captureRecipients(['c'],[old,fresh],at)}];
  for(const [score,expected] of [[null,90],[7,80],[10,95],[0,45]]){
    const submissions=[receipt('current',9),score===null?{...receipt('past',0),status:'draft'}:receipt('past',score)];
    const cells=cellsFor({assignments,submissions},fresh,assignments);
    assert.equal(cells[0].rate,score===null?null:score*10);
    assert.equal(cellSummary(cells).average,expected);
    const grades=new Map(cells.map(c=>[c.assignment.id,c.record?.grade]));
    assert.equal(weightedPerformance(assignments,grades).breakdown[0].average,expected);
    assert.equal(assignmentRoster(work,[old,fresh],submissions).counts.missing,1);
    assert.equal(assignmentTask(personalTiming(work,fresh.id),submissions),null);
  }
});
test('school export never inserts missing zeros for new students and requires a reviewed mapping for actual scores',()=>{
  const config={assignmentId:work.id,teacherId:'owner',courseId:'9',classId:'c',maximum:10,scorePolicy:'raw',intakeMode:'new',audience:'class'};
  const source={assignment:work,current:new Set(['a','b']),reviews:[],submissions:[],
    links:['a','b'].map(studentId=>({...config,studentId,schoolStudentId:studentId,schoolOrigin:origin,schoolCourseId:'9'}))};
  const missing=missingScores(source,config,{teacherId:'owner',from:at,students:new Set(),school:new Set()},Date.parse('2026-02-01'));
  assert.deepEqual(missing.scores.map(r=>r.student_id),['a']);
  const submitted=receipt('past',7);
  const preview=s=>collectMembers(work,[{id:'c'}],[old,{...fresh,classIds:['c']}],[],source.links,{rows:[{student_id:'a'},{student_id:'b'}]},'9',[s]).members;
  assert.equal(preview({...submitted,manualScoreEntry:true}).length,1);
  source.submissions=[submitted];
  assert.deepEqual(officialScores(source,config).scores,[]);
  config.members=preview(submitted);
  assert.equal(config.members.length,2);
  assert.deepEqual(officialScores(source,config).scores,[{student_id:'b',points:7,recovered:0}]);
  for(const patch of [{optionalHistory:false},{manualScoreEntry:true},{classIds:['d']},{status:'draft'}]){
    assert.deepEqual(officialScores({...source,submissions:[{...submitted,...patch}]},config).scores,[]);
  }
});
