import {assignmentCourse,conflictingCourse,courseSourceStamp,classKey} from '../homework/course-scope.js';
import {assert,boundedText} from './validation.mjs';
function choices(work,classes){
  return [...new Set(classes.filter(c=>c.managed&&work.classIds?.some(id=>classKey(c.id)===classKey(id))).map(c=>c.course))];
}
export async function courseAttribution({db,user,availableClasses,req,res,url,route,method,body,json}){
  const classes=await availableClasses();
  if(method==='GET'&&route.length===1){
    // Keyset page bounds the scan even if a teacher has years of clean assignments.
    const {rows}=await db.query(`SELECT id,jsonb_build_object('id',id,'title',data->>'title','course',data->>'course','courseId',data->>'courseId',
      'libraryCourse',data->>'libraryCourse','classIds',data->'classIds','libraryUnit',data->>'libraryUnit','librarySourceUnit',data->>'librarySourceUnit',
      'libraryUnits',data->'libraryUnits','courseResolution',data->'courseResolution') AS meta
      FROM ${db.table} WHERE kind='assignment' AND data->>'teacherId'=$1 AND data->>'deletedAt' IS NULL AND id>$2 ORDER BY id LIMIT 101`,[user.id,url.searchParams.get('after')||'']);
    const page=rows.slice(0,100);
    const issues=page.map(r=>r.meta).filter(a=>conflictingCourse(a)||assignmentCourse(a,classes)==='unknown').map(a=>({
      id:a.id,title:a.title,reason:conflictingCourse(a)?'班课或题库来源冲突':'缺少可确认的课程',
      sources:[a.courseId,a.libraryCourse,a.libraryUnit,a.librarySourceUnit,...(a.libraryUnits||[])].filter(Boolean),
      courses:choices(a,classes),stamp:courseSourceStamp(a)
    }));
    json(res,{issues,next:rows.length>100?page.at(-1).id:null});return true;
  }
  assert(method==='POST'&&route[1]==='confirm','没有这个操作',404);
  const b=await body(req,12000),note=boundedText(b.note,300,'归属核对依据');assert(note.trim(),'请填写核对依据');
  await db.tx(async c=>{
    const work=await db.get(b.id,c);
    assert(work?.type==='assignment'&&work.teacherId===user.id&&!work.deletedAt,'找不到本人的作业',404);
    assert(courseSourceStamp(work)===b.stamp&&(conflictingCourse(work)||assignmentCourse(work,classes)==='unknown'),'归属已变化，请重新核对',409);
    const candidates=choices(work,classes);
    assert(candidates.length===1&&candidates[0]===b.course,'请先核对所有教学班的课程，跨科班需另行确认',409);
    assert(work.classIds.every(id=>classes.some(cls=>cls.managed&&classKey(cls.id)===classKey(id)&&cls.course===b.course)),'仍有教学班未核对课程',409);
    work.courseResolution={id:b.course,source:b.stamp,note,actor:user.id,at:new Date().toISOString()};
    await db.put('assignment',work,c);await db.audit(user.id,'confirm_course_attribution',work.id,c);
  },b.id);
  json(res,{ok:true});return true;
}
