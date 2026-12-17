import {createHash, randomBytes, timingSafeEqual} from 'node:crypto';
import {reportLinkActive,reportLinkLifetime} from './report-link-lifetime.mjs';
import {assert} from './validation.mjs';
import {PERIODS} from '../homework/learning-analytics-model.js';
import {readStudentReport} from './student-report.mjs';
import {renderStudentReport} from './student-report-view.mjs';
import {buildReportAnalysis,homeroomState,personalizeReport,reportShareId,reportScope} from './student-report-analysis.mjs';

const hash = value => createHash('sha256').update(value).digest('hex');
const grantId = (teacher, room) => 'homeroom-share:'+hash(JSON.stringify([teacher,room]));
const active = grant => grant?.type === 'homeroom-share' && grant.secretHash && reportLinkActive(grant);
const denied = '链接已失效，请向任课老师索取新的班级链接。';

function recoverKey(grant,decrypt){
  if(!active(grant)||!grant.encryptedSecret)return null;
  try{
    const secret=decrypt(grant.encryptedSecret);
    return hash(secret)===(grant.managedHash||grant.secretHash)?grant.id.slice('homeroom-share:'.length)+'.'+secret:null;
  }catch{return null;}
}

export async function manageShares({db,teacherId,availableStudents,method,input,encrypt,decrypt,permanent=false}){
  const students=await availableStudents();
  const ids=new Set(students.map(s=>s.id));
  const rooms=await db.getMany(students.map(s=>'homeroom:'+s.id));
  const counts=new Map();
  for(const r of rooms){
    if(r.type==='student-homeroom'&&ids.has(r.studentId)&&r.homeroom)
      counts.set(r.homeroom,(counts.get(r.homeroom)||0)+1);
  }
  const list=async client=>{
    const grants=await db.find('homeroom-share',{teacherId},client);
    const byName=new Map(grants.map(g=>[g.room,g]));
    const names=[...new Set([...counts.keys(),...grants.filter(active).map(g=>g.room)])].sort((a,b)=>a.localeCompare(b,'zh-CN',{numeric:true}));
    return names.map(name=>{
      const grant=byName.get(name),valid=active(grant),key=recoverKey(grant,decrypt);
      return {name,students:counts.get(name)||0,expires:grant?.expires||null,permanent:Boolean(valid&&grant.permanent===true),
        status:valid?(key?'active':grant.encryptedSecret?'unreadable':'legacy'):grant?'expired':'missing',
        key:counts.has(name)?key:null};
    });
  };
  if(method==='GET')return {rooms:await list()};
  assert(input&&typeof input==='object','内容格式不正确');
  const {action,room}=input;
  assert(['issue','ensure','ensure-all','revoke'].includes(action),'无效的操作');
  if(action!=='ensure-all')assert(typeof room==='string'&&room.length>0&&room.length<=80,'请选择行政班');
  return db.tx(async client=>{
    let created=0,skipped=0,result={};
    const ensure=async (name,replace=false)=>{
      assert(counts.has(name),'该行政班没有可分享的学生',404);
      const id=grantId(teacherId,name),old=await db.get(id,client);
      const key=recoverKey(old,decrypt);
      if(!replace&&active(old)){
        if(key)return {key,expires:old.expires,permanent:old.permanent===true};
        if(old.encryptedSecret){skipped++;return {};}
      }
      const secret=randomBytes(32).toString('base64url'),encryptedSecret=encrypt(secret);
      // Add a copyable credential to hash-only grants without invalidating the
      // already shared credential or changing its expiry.
      const record=!replace&&active(old)
        ? {...old,encryptedSecret,managedHash:hash(secret)}
        : {type:'homeroom-share',id,teacherId,room:name,...reportLinkLifetime(permanent),secretHash:hash(secret),encryptedSecret};
      await db.put('homeroom-share',record,client);
      created++;
      return {key:id.slice('homeroom-share:'.length)+'.'+secret,expires:record.expires,permanent:record.permanent===true};
    };
    if(action==='ensure-all'){
      for(const name of counts.keys())await ensure(name);
    }else if(action==='revoke'){
      const id=grantId(teacherId,room),grant=await db.get(id,client);
      if(grant?.teacherId===teacherId)await db.remove(id,client);
      result={ok:true};
    }else result=await ensure(room,action==='issue');
    return {...result,rooms:await list(client),created,skipped};
  },'homeroom-links:'+teacherId);
}

export async function readShare({db,authorization,input,correctionReview,reportAccess,decrypt,limit,request}){
  assert(input && typeof input==='object','内容格式不正确');
  const parts=/^Bearer ([a-f0-9]{64})\.([\w-]{43})$/.exec(authorization||'');
  assert(parts,denied,403);
  const grant=await db.get('homeroom-share:'+parts[1]);
  const matches=stored=>typeof stored==='string'&&stored.length===64&&timingSafeEqual(Buffer.from(hash(parts[2])),Buffer.from(stored));
  assert(active(grant)&&(matches(grant.secretHash)||matches(grant.managedHash)),denied,403);
  const access=await reportAccess(grant.teacherId);
  assert(access,denied,403);
  const roster=access.roster;
  const current=await db.getMany(roster.map(s=>'homeroom:'+s.id));
  const ids=new Set(current.filter(r=>r.type==='student-homeroom' && r.homeroom===grant.room).map(r=>r.studentId));
  const students=roster.filter(s=>ids.has(s.id));
  if(input.action==='roster') return {room:grant.room,students:students.map(({id,name})=>({id,name:name||'学生'})).sort((a,b)=>a.name.localeCompare(b.name,'zh-CN')),periods:PERIODS};
  assert(input.action==='report' && PERIODS.some(([p])=>p===input.period),'请选择有效的报告周期');
  assert(students.some(s=>s.id===input.student),'此链接无权查看这位学生',403);
  const query=new URLSearchParams({student:input.student,period:input.period});
  const report=await readStudentReport({db,teacherId:grant.teacherId,query,
    availableClasses:async()=>access.classes,availableStudents:async()=>roster,correctionReview});
  assert(report.homeroom===grant.room,'学生行政班已变更',403);
  const facts=buildReportAnalysis(report);
  const classes=students.find(s=>s.id===input.student)?.classIds||[];
  let state=await homeroomState(db,grant.teacherId,query,facts,report,classes);
  if(decrypt&&state.needsComment&&!state.openingText){
    const owner=reportShareId(grant.teacherId,input.student);
    try{
      limit?.(grant.id);
      await personalizeReport(db,decrypt,reportScope(grant.teacherId,query),facts,request,{owner,familyOnly:true});
      state=await homeroomState(db,grant.teacherId,query,facts,report,classes);
    }catch{
      // Unavailable provider, timeout or quota: the report still has its local assessment.
    }
    // A link can be revoked or the student moved while the model is writing.
    const [live,room]=await Promise.all([db.get(grant.id),db.get('homeroom:'+input.student)]);
    assert(active(live)&&(matches(live.secretHash)||matches(live.managedHash)),denied,403);
    assert(room?.studentId===input.student&&room.homeroom===grant.room,'学生行政班已变更',403);
  }
  return {html:await renderStudentReport(report,facts,state,{readOnly:true})};
}
