import {createHash} from 'node:crypto';
import {audienceClasses,optionalHistory} from '../homework/assignment-audience.js';
import {classKey} from '../homework/course-scope.js';
import {submissionCloseTime} from '../homework/late-window.js';
import {correctionSubmissionsPaused,correctionDeadlineFor,correctionIntakeFor} from './correction-intake.mjs';
import {assert} from './validation.mjs';

const fields=['extraLateUntil','extraCorrectionUntil'];
const legacyLate=p=>Boolean(p?.lateUntil && !Object.hasOwn(p,'allowLate'));
const exam=a=>a.assessmentMode==='exam'||a.timeLimitMinutes>0;
const offline=a=>a.offline||a.format==='score';

function submissionLimit(a) {
  if(!a.allowLate&&a.dueAt)return a.dueAt;
  if(!a.lateUntil)return null;
  return new Date(submissionCloseTime(a)).toISOString();
}

// Only apply extensions to a bounded window. A later class extension always wins.
export function personalTiming(a,studentId,p=a.accommodations?.find(x=>x.studentId===studentId)){
  const r={...a,...p};
  if(optionalHistory(r,studentId)){
    // Preserve opensAt and correction policies. No historical late penalty.
    Object.assign(r,{optionalHistory:true,dueAt:null,lateUntil:null,allowLate:true});
  }
  if(!p)return r;
  // Older single-student Sunday extensions stored just lateUntil. Respect
  // a subsequent class-wide extension, including an unlimited window.
  if(legacyLate(p)&&a.allowLate&&(!a.lateUntil||Date.parse(a.lateUntil)>Date.parse(p.lateUntil))){
    r.lateUntil=a.lateUntil;
  }
  if(p.extraLateUntil&&!exam(a)&&!exam(r)){
    const base=submissionLimit(r);
    if(base&&Date.parse(p.extraLateUntil)>Date.parse(base)){
      r.lateUntil=p.extraLateUntil;
      r.allowLate=true;
    }
  }
  if(p.extraCorrectionUntil){
    r.correctionDueAt=correctionDeadlineFor(a,studentId,p);
    r.correctionIntake=correctionIntakeFor(a,studentId,p);
  }
  return r;
}

function policy(a,studentId,p=a.accommodations?.find(x=>x.studentId===studentId)||{}){
  const base={...a,...p};
  if(legacyLate(p))base.lateUntil=a.lateUntil;
  const late=submissionLimit(base);
  const correction=base.correctionDueAt||null;
  const returnedOnly=base.correctionIntake==='returned-only';
  const personal=personalTiming(a,studentId,p);
  const rules={
    extraLateUntil:{
      base:late, value:p.extraLateUntil||(legacyLate(p)?p.lateUntil:null),
      effective:submissionLimit(personal),
      disabled:personal.optionalHistory?'入班前作业可自愿补做，无需延期':exam(a)||exam(base)?'限时或考试作业不调整作答时段':offline(base)&&!base.makeupMode?'未设置线上补交方式':!late?'未设补交截止':''
    },
    extraCorrectionUntil:{
      base:correction,value:p.extraCorrectionUntil||null,effective:personal.correctionDueAt||null,returnedOnly,
      disabled:correctionSubmissionsPaused()?'全站已暂停订正':!correction&&!returnedOnly?'未设订正截止':''
    }
  };
  const revision=createHash('sha256').update(JSON.stringify([a.id,a.version,a.editRevision,studentId,p,rules])).digest('hex');
  const extended=Object.values(rules).some(r=>Date.parse(r.value)>Date.now()&&
    (r.returnedOnly||r.effective===r.value));
  return {revision,rules,extended};
}

function roster(a,students,classes){
  assert(a.published&&!a.deletedAt,'仅可调整已发布的作业',409);
  const names=new Map(classes.map(c=>[classKey(c.id),c.name]));
  const seen=new Set();
  return students.flatMap(s=>{
    const ids=audienceClasses(a,s).map(classKey).filter(id=>names.has(id));
    if(!ids.length||seen.has(s.id)||s.role&&s.role!=='student')return [];
    seen.add(s.id);
    return [{id:s.id,name:s.name,username:s.username||'',classes:ids.map(id=>({id,name:names.get(id)}))}];
  });
}

export function deadlineRoster(a,students,classes){
  const settings=new Map((a.accommodations||[]).map(p=>[p.studentId,p]));
  return {students:roster(a,students,classes).map(s=>({...s,...policy(a,s.id,settings.get(s.id)||{})}))};
}

// Add only a flag to the teacher's single-assignment roster.
export function markExtensions(a,rows){
  if(!a.accommodations?.length)return;
  const active=new Set(a.accommodations.filter(p=>policy(a,p.studentId,p).extended).map(p=>p.studentId));
  for(const row of rows)if(active.has(row.id))row.extended=true;
}

export async function changeDeadlines({db,requireAssignment,user,id,students,classes,input}){
  assert(user.role==='teacher','请使用教师账号',403);
  const {studentId,changes,revision}=input||{};
  assert(typeof studentId==='string'&&studentId&&changes&&typeof changes==='object'&&!Array.isArray(changes)&&
    Object.keys(changes).length&&Object.keys(changes).every(k=>fields.includes(k)),'请选择学生和要调整的期限');
  return db.tx(async c=>{
    const a=await requireAssignment(id,user,c);
    assert(a.teacherId===user.id,'无权修改这份作业',403);
    const member=roster(a,students,classes).find(s=>s.id===studentId);
    assert(member,'学生不在这份作业的当前名单内',403);
    const current=policy(a,studentId);
    assert(revision===current.revision,'期限已变更，请重新读取后核对',409);
    const existing=a.accommodations||[];
    const matches=existing.filter(x=>x.studentId===studentId);
    assert(matches.length<=1,'该学生有重复的个人设置，请先核对',409);
    const prior=matches[0]||{studentId},next={...prior};
    for(const [field,value] of Object.entries(changes)){
      const rule=current.rules[field];
      if(value===null){
        assert(rule.value,'该项没有个人延期',409);
        delete next[field];
        if(field==='extraLateUntil'&&legacyLate(next))delete next.lateUntil;
        continue;
      }
      assert(!rule.disabled,rule.disabled);
      const ms=typeof value==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(value)?Date.parse(value):NaN;
      assert(Number.isFinite(ms)&&new Date(ms).toISOString()===value&&ms>Date.now(),'请填写有效的未来时间');
      assert(ms>Math.max(Date.parse(rule.base)||0,Date.parse(rule.value)||0,Date.parse(rule.effective)||0),'新期限必须晚于现有期限');
      next[field]=value;
    }
    const keep=Object.keys(next).length>1;
    a.accommodations=existing.flatMap(x=>x.studentId!==studentId?[x]:keep?[next]:[]);
    if(!matches.length&&keep)a.accommodations.push(next);
    a.editRevision=(a.editRevision||0)+1;
    await db.put('assignment',a,c);
    await db.audit(user.id,'individual_deadlines',a.id+':'+studentId,c);
    await db.put('deadline-change',{id:crypto.randomUUID(),assignmentId:a.id,studentId,actor:user.id,
      at:new Date().toISOString(),before:prior,after:next},c);
    return {...policy(a,studentId),editRevision:a.editRevision};
  });
}
