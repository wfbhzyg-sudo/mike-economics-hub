import {createHash} from 'node:crypto';
import {categoryOf} from '../../homework/assessment-category.js';
import {classKey} from '../../homework/course-scope.js';

export function scopeFor(a, classId, links) {
  const selected=a.individualRecipients?.[classKey(classId)];
  const inClass=links.filter(l=>l.classId===classId);
  const courses=list=>[...new Set(list.map(l=>l.schoolCourseId))];
  // A dedicated one-student course is used only when its whole roster is selected.
  const individual=selected?.length ? courses(inClass.filter(l=>l.audience==='individual')).filter(id=>{
    const members=inClass.filter(l=>l.schoolCourseId===id && l.audience==='individual');
    return members.length===selected.length && members.every(l=>selected.includes(l.studentId));
  }) : [];
  const candidates=individual.length?individual:courses(inClass.filter(l=>l.audience==='class'));
  if(candidates.length!==1)return null;
  const courseId=candidates[0];
  if(selected && (!selected.length || selected.some(id=>!inClass.some(l=>l.studentId===id&&l.schoolCourseId===courseId))))return null;
  return {courseId,audience:individual.length?'individual':'class'};
}

export function isOrdinary(a){
  return !!a?.published && !a.deletedAt && !a.practiceOnly && !a.examGroup && !a.makeupFor &&
    !Object.keys(a.makeupForByClass||{}).length && a.scoreMode!=='bonus' &&
    !/期中考试\s*FRQ\s*订正|专用验收|专用测试|Participation|Behavior/i.test(a.title||'') &&
    categoryOf(a).id==='homework';
}

// Publisher registration uses no school network, student responses, or write token.
export async function collectPublished(db,teacherId){
  await db.query('BEGIN');
  try{
    const {rows}=await db.query(`SELECT p.assignment_id,a.data FROM homework.school_score_publication p
      JOIN homework.records a ON a.id=p.assignment_id AND a.kind='assignment'
      WHERE p.teacher_id=$1 AND p.result IS NULL ORDER BY p.observed_at,p.assignment_id
      LIMIT 50 FOR UPDATE OF p SKIP LOCKED`,[teacherId]);
    if(rows.length){
      const {rows:links}=await db.query(`SELECT data FROM homework.records WHERE kind='school-enrollment-link'
        AND data->>'teacherId'=$1 AND data->>'schoolOrigin'='https://nebs.nekko.cn:12345'`,[teacherId]);
      for(const row of rows){
        const a=row.data, result=[];
        if(isOrdinary(a)&&a.teacherId===teacherId){
          for(const classId of a.classIds||[]){
            const scope=scopeFor(a,classId,links.map(l=>l.data));
            const rubric=a.rubric||[];
            const max=rubric.length && rubric.every(q=>Number.isFinite(q.maxPoints)&&q.maxPoints>0)
              ? Number(rubric.reduce((sum,q)=>sum+q.maxPoints,0).toFixed(6)) : null;
            if(!scope||!max){result.push({classId,status:!scope?'核对学校课程':'核对满分'});continue;}
            const config={teacherId,classId,assignmentId:a.id,...scope,maximum:max,intakeMode:'new'};
            const id=createHash('sha256').update(JSON.stringify([teacherId,scope.courseId,a.id])).digest('hex');
            const insert=await db.query('INSERT INTO homework.school_score_sync(id,config) VALUES($1,$2) ON CONFLICT DO NOTHING',[id,config]);
            if(!insert.rowCount){
              const {rows:[existing]}=await db.query(`SELECT config FROM homework.school_score_sync WHERE config->>'teacherId'=$1
                AND config->>'courseId'=$2 AND config->>'assignmentId'=$3`,[teacherId,scope.courseId,a.id]);
              if(!existing || existing.config.classId!==classId || (existing.config.audience||'class')!==scope.audience){
                result.push({classId,courseId:scope.courseId,status:'学校列已关联其他范围'});continue;
              }
            }
            result.push({classId,courseId:scope.courseId,status:'已接入'});
          }
        }
        await db.query('UPDATE homework.school_score_publication SET result=$3 WHERE teacher_id=$1 AND assignment_id=$2',
          [teacherId,a.id,JSON.stringify(result.length?result:[{status:'不属普通作业或没有教学班'}])]);
      }
    }
    await db.query('COMMIT');
  }catch(e){await db.query('ROLLBACK');throw e;}
}
