import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {attemptIdFor,receiptIdFor,PRACTICE_COUNTS} from '../../homework-server/self-practice-model.mjs';
import {subjectInfo,namedSubject} from '../../homework/subject-catalog.js';
import {origin,homeworkPoints} from './grades.mjs';
import {scopeFor} from './intake.mjs';

const iso=value=>typeof value==='string' && Number.isFinite(Date.parse(value)) && new Date(value).toISOString()===value;
const day=value=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date(value));
export function mockStart(setting,teacherId,captureFrom){
  if(!setting)return null;
  try{
    const opt=JSON.parse(setting);
    if(opt.teacherId===teacherId&&iso(opt.from)&&Number.isFinite(+new Date(captureFrom)))
      return new Date(Math.max(Date.parse(opt.from),+new Date(captureFrom))).toISOString();
  }catch{/* A malformed opt-in must never stop ordinary homework. */}
  return null;
}
function eligible(t,teacherId,from){
  return iso(from)&&t?.teacherId===teacherId&&t.type==='assigned-mock'&&/^assigned-mock:[0-9a-f]{64}$/.test(t.id)
    &&t.classId&&subjectInfo(t.course)&&['personal','common'].includes(t.mode)&&PRACTICE_COUNTS.includes(t.questionCount)
    &&iso(t.createdAt)&&t.createdAt>=from&&iso(t.dueAt)&&t.dueAt>t.createdAt
    &&!t.deletedAt&&!t.practiceOnly&&!/专用测试|专用验收/.test(t.title);
}

async function enrollment(db,teacherId){
  const {rows}=await db.query(`SELECT data FROM homework.records WHERE kind='school-enrollment-link'
    AND data->>'teacherId'=$1 AND data->>'schoolOrigin'=$2 AND data->>'audience'='class'`,[teacherId,origin]);
  return rows.map(r=>r.data);
}

// Keep publication order even when two papers close in reverse order.
export async function collectMocks(db,teacherId,from){
  const {rows}=await db.query(`SELECT r.data,EXISTS(SELECT FROM homework.school_score_sync s
      WHERE s.config->>'teacherId'=$1 AND s.config->>'assignmentId'=r.id) AS bound
    FROM homework.records r WHERE r.kind='assigned-mock' AND r.data->>'teacherId'=$1
    AND r.data->>'createdAt'>=$2 AND r.id=r.data->>'id' ORDER BY r.data->>'createdAt',r.id`,[teacherId,from]);
  const numbers=new Map();
  let links,registered=0,unmapped=0;
  for(const {data:t,bound} of rows){
    if(!eligible(t,teacherId,from))continue;
    const date=day(t.createdAt),key=JSON.stringify([t.classId,t.course,date]);
    const n=(numbers.get(key)||0)+1;
    numbers.set(key,n);
    if(bound||Date.parse(t.dueAt)>Date.now())continue;
    links??=await enrollment(db,teacherId);
    const scope=scopeFor(t,t.classId,links);
    if(!scope||scope.audience!=='class'||!/^\d+$/.test(scope.courseId)){unmapped++;continue;}
    const title=subjectInfo(t.course).short+'自主模考 '+date+(n>1?'（'+n+'）':'');
    const config={teacherId,classId:t.classId,assignmentId:t.id,subject:t.course,maximum:t.questionCount,
      ...scope,title,createdAt:t.createdAt,intakeMode:'assigned-mock'};
    const id=createHash('sha256').update(JSON.stringify([teacherId,scope.courseId,t.id])).digest('hex');
    const insert=await db.query('INSERT INTO homework.school_score_sync(id,config) VALUES($1,$2) ON CONFLICT DO NOTHING',[id,config]);
    registered+=insert.rowCount;
  }
  return {registered,unmapped};
}

export async function loadMockSource(db,c,from){
  const {rows:[row]}=await db.query("SELECT data FROM homework.records WHERE kind='assigned-mock' AND id=$1",[c.assignmentId]);
  const t=row?.data;
  assert(eligible(t,c.teacherId,from)&&t.id===c.assignmentId&&t.classId===c.classId&&t.createdAt===c.createdAt&&
    t.course===c.subject&&t.questionCount===c.maximum&&c.audience==='class','模考范围或满分已变化');
  const links=(await enrollment(db,c.teacherId)).filter(l=>l.classId===t.classId);
  assert(scopeFor(t,t.classId,links)?.courseId===c.courseId,'模考学校课程不唯一或已变化');
  const ids=[];
  for(const {studentId:s} of links){
    ids.push(attemptIdFor(s,'assigned/'+t.id));
    if(t.retakes?.[s])ids.push(attemptIdFor(s,'retake/'+t.id));
  }
  // Only primary-key reads. Leave question text, answers and drafts inside the database.
  const {rows}=await db.query(`SELECT a.id,a.data->>'taskId' AS task,a.data->>'studentId' AS student,
    a.data->>'course' AS course,a.data->>'status' AS status,a.data->>'submittedAt' AS stamp,
    a.data->>'receiptId' AS receipt,a.data->>'replacesAttemptId' AS replaces,
    a.data#>'{result,total}' AS total,a.data#>'{result,maxPoints}' AS maximum,r.data AS proof,
    CASE WHEN a.data->>'status'='submitted' THEN jsonb_array_length(a.data->'questions') END AS count,
    CASE WHEN a.data->>'status'='submitted' THEN (SELECT count(*)::int FROM jsonb_array_elements(a.data->'questions') q
      WHERE upper(a.data->'answers'->>(q->>'id'))=upper(q->>'answer') AND q->>'answer'<>'') END AS correct
    FROM homework.records a LEFT JOIN homework.records r ON r.kind='self-practice-receipt' AND r.id=a.data->>'receiptId'
    WHERE a.kind='self-practice-attempt' AND a.id=ANY($1::text[]) AND a.data->>'id'=a.id`,[ids]);
  return {assignment:t,links,attempts:new Map(rows.map(r=>[r.id,r]))};
}

export function mockScores({assignment:t,links,attempts},c){
  const scores=[],held=[],students=new Set(),school=new Set();
  let active=0;
  for(const l of links){
    const s=l.studentId,id=l.schoolStudentId;
    assert(l.teacherId===c.teacherId&&l.classId===c.classId&&l.schoolOrigin===origin&&l.audience==='class'&&
      l.schoolCourseId===c.courseId&&s&&id&&!students.has(s)&&!school.has(id),'模考选课映射异常');
    students.add(s);school.add(id);
    const first=attemptIdFor(s,'assigned/'+t.id),retake=t.retakes?.[s];
    if(retake&&retake!==attemptIdFor(s,'retake/'+t.id)){held.push('补考关联异常');continue;}
    const second=retake&&attempts.get(retake);
    const a=second||attempts.get(first);
    if(!a)continue;
    // A latest-start exam can still be running after the opening window closes.
    if(a.status==='active'){active++;continue;}
    const r=a.proof;
    if(a.status!=='submitted'||a.student!==s||a.task!==t.id||a.course!==c.subject||
      (second?a.replaces!==first:!!a.replaces)||a.receipt!==receiptIdFor(a.id)||r?.id!==a.receipt||
      r.studentId!==s||r.attemptId!==a.id||!iso(a.stamp)||r.submittedAt!==a.stamp||
      a.count!==c.maximum||a.maximum!==c.maximum||r.maxPoints!==c.maximum||
      !Number.isInteger(a.total)||a.total<0||a.total>c.maximum||a.total!==a.correct||a.total!==r.total){
      held.push('模考逐题分与交卷回执需核对');continue;
    }
    scores.push({student_id:id,points:Math.min(c.maximum+2,homeworkPoints(a.total,c.maximum,c.maximum))});
  }
  return {scores,held,active};
}

export function verifyMockBook(book,c,scores){
  const course=book.course_offered;
  assert(String(course?.id)===c.courseId&&namedSubject(course.course)===c.subject,'请核对模考学校课程和学科');
  const roster=new Set(book.rows.map(r=>r.student_id));
  assert(roster.size===book.rows.length&&scores.every(r=>roster.has(r.student_id)),'模考选课名单变化');
}
export const mockDates=t=>({record_date:day(t.createdAt),due_date:day(t.dueAt)});
