import assert from 'node:assert/strict';
import {origin} from './grades.mjs';
import {audienceClasses} from '../../homework/assignment-audience.js';
import {classKey} from '../../homework/course-scope.js';
import {attemptIdFor} from '../../homework-server/self-practice-model.mjs';
import {activeExam} from '../../homework-server/mcq-model.mjs';

// The opt-in belongs to one teacher. Never infer exceptions from display names.
export function missingPolicy(setting,teacherId,captureFrom){
  if(!setting||!captureFrom)return null;
  try {
    const {teacherId:owner,from,exempt}=JSON.parse(setting);
    const valid=id=>typeof id==='string'&&id.trim().length>0;
    if(owner!==teacherId||!valid(teacherId)||new Date(from).toISOString()!==from||
      !Array.isArray(exempt)||!exempt.length||!exempt.every(e=>Array.isArray(e.students)&&e.students.length&&
        e.students.every(valid)&&Array.isArray(e.school)&&e.school.every(valid)))return null;
    return {teacherId,from:new Date(Math.max(Date.parse(from),+new Date(captureFrom))).toISOString(),
      students:new Set(exempt.flatMap(e=>e.students)),school:new Set(exempt.flatMap(e=>e.school))};
  }catch{return null;}
}

export function inScope(a,c,policy,now){
  const mock=c.intakeMode==='assigned-mock';
  const stamp=mock?a.createdAt:a.publishedAt;
  return policy&&policy.teacherId===c.teacherId&&a.teacherId===c.teacherId&&c.assignmentId===a.id&&
    !a.deletedAt&&!c.correctionsOnly&&Date.parse(stamp)>=Date.parse(policy.from)&&
    Date.parse(a.dueAt)>Date.parse(stamp)&&Date.parse(a.dueAt)<=now&&
    (mock ? a.classId===c.classId : c.intakeMode==='new'&&a.published&&!a.offline&&a.format!=='score');
}

// Read current class membership once per cycle. A transfer cannot create a new
// obligation or carry a missing mark over to another teaching class.
export async function memberships(identity,teacherId){
  const {rows}=await identity.query(`SELECT c.id AS classroom,u.id AS student FROM econquest.classes c
    JOIN econquest.users u ON c.id=ANY(u.class_ids) WHERE c.teacher_id=$1 AND u.role='student'
    UNION SELECT c.id,e.student_id FROM econquest.ap_classes c
    JOIN econquest.ap_enrollments e ON e.class_id=c.id WHERE c.teacher_id=$1`,[teacherId.replace(/^bookself:/,'')]);
  const classes=new Map();
  for(const {classroom,student} of rows){
    if(!classes.has(classroom))classes.set(classroom,new Set());
    classes.get(classroom).add('bookself:'+student);
  }
  return classes;
}

export function missingScores(source,c,policy,now){
  const {assignment:a,links,current}=source;
  const scores=[],watch=[];
  if(!inScope(a,c,policy,now))return {scores,watch};
  const mock=c.intakeMode==='assigned-mock';
  const recipients=mock?source.roster:a.recipients?.students;
  assert(current instanceof Set&&Array.isArray(recipients),'缺少布置名单或在班名单');
  const expected=new Set(recipients.filter(r=>mock||audienceClasses(a,r).includes(c.classId)).map(r=>r.id));
  const submitted=new Set((source.submissions||[]).filter(r=>r.assignmentId===a.id&&
    (r.status!=='draft'||r.submittedAt||r.publishedGrade)).map(r=>r.studentId));
  for(const t of source.examStates||[])if(t.submittedId||activeExam(t,a,now))submitted.add(t.studentId);
  for(const l of links){
    const id=l.schoolStudentId,s=l.studentId;
    if(l.teacherId!==c.teacherId||l.schoolOrigin!==origin||l.classId!==c.classId||l.audience!==c.audience||
       String(l.schoolCourseId)!==c.courseId||!id||!s||!expected.has(s)||!current.has(s))continue;
    if(mock){
      const first=attemptIdFor(s,'assigned/'+a.id);
      if(a.retakes?.[s]||source.attempts.has(first))continue;
      // Exemption only suppresses a zero. A later real grade is still due.
      watch.push(first);
    }else{
      if(submitted.has(s))continue;
      const p=a.accommodations?.find(r=>r.studentId===s);
      if([p?.dueAt,p?.extraLateUntil,p?.lateUntil].some(t=>t&&!(Date.parse(t)<=now)))continue;
    }
    if(!policy.students.has(s)&&!policy.school.has(id))scores.push({student_id:id,points:0,missing:true});
  }
  return {scores,watch};
}

export async function attachRoster(db,source,c,classes){
  source.current=classes.get(classKey(c.classId))||new Set();
  if(c.intakeMode==='assigned-mock'){
    const {rows}=await db.query("SELECT data->'students' AS students FROM homework.records WHERE kind='assigned-mock-roster' AND id=$1",[c.assignmentId+':roster']);
    source.roster=rows[0]?.students;
  }else if(['mcq','mixed'].includes(source.assignment.format)){
    // Only read attempt timing and submission status. Never load answers.
    const {rows}=await db.query(`SELECT data->>'studentId' AS "studentId",data->>'mode' AS mode,
      data->'version' AS version,data->>'startedAt' AS "startedAt",data->>'submittedId' AS "submittedId"
      FROM homework.records WHERE kind='mcq-attempt' AND data->>'assignmentId'=$1`,[c.assignmentId]);
    source.examStates=rows;
  }
}
