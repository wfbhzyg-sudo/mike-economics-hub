import {optionalHistory,audienceClasses} from '../../homework/assignment-audience.js';
import {classKey,singleClassCourse} from '../../homework/course-scope.js';
import {isDeepStrictEqual} from 'node:util';
import {assert} from '../../homework-server/validation.mjs';

export function managedWriter(teacher,env=process.env){
  return env.SCHOOL_GPA_MANAGED==='1' && (env.SCHOOL_GPA_MANAGED_WRITERS||'').split(',').map(s=>s.trim()).includes(teacher);
}
export function selectedClasses(work,classes,input){
  const ids=input.classIds??[input.classId];
  assert(Array.isArray(ids)&&ids.length>0&&ids.length<=60&&ids.every(s=>typeof s==='string')&&new Set(ids).size===ids.length&&ids.includes(input.classId),'请选择本次作业的教学班');
  const allowed=new Map(classes.filter(c=>work.classIds?.includes(c.id)).map(c=>[c.id,c]));
  const selected=[...ids].sort().map(id=>allowed.get(id));
  const first=selected[0],subject=singleClassCourse(first);
  assert(first?.term&&subject&&selected.every(c=>c?.term===first.term&&singleClassCourse(c)===subject),'所选教学班须属于同一学期和科目',409);
  return selected;
}
export function collectMembers(work,classes,students,keys,links,book,courseId,makeups=[]){
  const keyMap=new Map(keys.map(k=>[k.student,String(k.school)]));
  const school=new Map(book.rows.map(r=>[String(r.student_id),r]));
  assert(school.size===book.rows.length,'学校开课包含重复学生编号',409);
  const local=new Map(students.map(s=>[s.id,s]));
  const assigned=work.recipients?.students,snapshot=new Map((assigned||[]).map(s=>[s.id,s]));
  const matches=new Map(),issues=new Map(),classCounts=[];
  for(const cls of classes){
    const key=classKey(cls.id),roster=students.filter(s=>s.classIds.includes(cls.id));
    const historical=assigned?.filter(s=>s.classIds?.some(c=>classKey(c)===key));
    const targets=new Set(work.individualRecipients?.[key]??(historical||roster).map(s=>s.id));
    for(const s of makeups){
      if(s.assignmentId===work.id&&s.optionalHistory===true&&s.status==='published'&&!s.manualScoreEntry&&
         Number.isFinite(Date.parse(s.submittedAt))&&optionalHistory(work,s.studentId)&&
         audienceClasses(work,{id:s.studentId,classIds:s.classIds}).includes(cls.id)&&
         local.get(s.studentId)?.classIds.includes(cls.id))targets.add(s.studentId);
    }
    const legacy=new Map();
    for(const l of links.filter(l=>l.classId===cls.id&&String(l.schoolCourseId)===courseId)){
      const n=String(l.schoolStudentId);
      assert((!legacy.has(l.studentId)||legacy.get(l.studentId)===n)&&(!keyMap.has(l.studentId)||keyMap.get(l.studentId)===n),'学校学生编号存在冲突，请核对',409);
      legacy.set(l.studentId,n);
    }
    let matched=0;
    for(const id of targets){
      const n=keyMap.get(id)||legacy.get(id),student=local.get(id);
      const reason=!student?.classIds.includes(cls.id)?'已不在本教学班':!n?'尚无已确认的学校学生编号':!school.has(n)?'学校开课名单缺少该编号':'';
      if(reason){issues.set(id,{name:student?.name||snapshot.get(id)?.name||'原指派学生',reason:cls.name+' · '+reason});continue;}
      const member=matches.get(id)||{studentId:id,schoolStudentId:n,mapping:keyMap.has(id)?'identity':'course',classIds:[]};
      assert(member.schoolStudentId===n,'同一学生在不同班的学校编号不一致',409);
      member.classIds.push(cls.id);matches.set(id,member);matched++;
    }
    classCounts.push({id:cls.id,name:cls.name,assigned:targets.size,matched});
  }
  const members=[...matches.values()].sort((a,b)=>a.studentId.localeCompare(b.studentId));
  assert(new Set(members.map(m=>m.schoolStudentId)).size===members.length,'两个账号对应同一学校学生编号',409);
  const duplicate=members.filter(m=>m.classIds.length>1).length;
  if(classes.length===1)for(const member of members)delete member.classIds;
  return {members,unmatched:[...issues.values()],duplicate,classCounts,local,school};
}
// A reviewed expansion may only add recipients to the same assignment and column.
export function expandedState(prior,config){
  const state=structuredClone(prior?.state||{});
  if(!prior)return state;
  const old=prior.config;
  if(!config.classIds){
    assert(!old.classIds&&old.classId===config.classId,'已有绑定须保留全部已审批班级',409);
    return state;
  }
  assert((old.classIds||[old.classId]).every(id=>config.classIds.includes(id)),'合列不能移除已绑定的班级',409);
  for(const key of ['assignmentId','teacherId','courseId','term','subject','typeId','maximum','weight','scorePolicy','title']){
    assert(old[key]===config[key],'合列不能更改原成绩列的计分设置',409);
  }
  assert(old.members.every(m=>config.members.some(n=>n.studentId===m.studentId&&n.schoolStudentId===m.schoolStudentId)),'已绑定学生或学校编号变化，请先核对旧列',409);
  if(!isDeepStrictEqual(old,config)){
    assert(!state.pending&&!state.create&&!state.blocked,'已有未清算的学校回执，请先核对',409);
    if(state.config)state.config={...config};
  }
  return state;
}
