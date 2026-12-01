import {createHash, randomBytes, timingSafeEqual} from 'node:crypto';
import {assert} from './validation.mjs';
import {PERIODS} from '../homework/learning-analytics-model.js';
import {readStudentReport} from './student-report.mjs';
import {renderStudentReport} from './student-report-view.mjs';
import {buildReportAnalysis, reportScope, reportState} from './student-report-analysis.mjs';

const hash = value => createHash('sha256').update(value).digest('hex');
const grantId = (teacher, room) => 'homeroom-share:'+hash(JSON.stringify([teacher,room]));
const lifetime = 14 * 86400000;
const active = grant => grant?.type === 'homeroom-share' && grant.secretHash && grant.expires > Date.now();
const denied = '链接已失效，请向任课老师索取新的班级链接。';

export async function manageShares({db, teacherId, availableStudents, method, input}) {
  const students = await availableStudents();
  const ids = new Set(students.map(s => s.id));
  const rooms = await db.getMany(students.map(s => 'homeroom:'+s.id));
  const enrolled = rooms.filter(r => r.type === 'student-homeroom' && ids.has(r.studentId) && r.homeroom);
  const names = [...new Set(enrolled.map(r => r.homeroom))].sort((a,b)=>a.localeCompare(b,'zh-CN',{numeric:true}));
  if (method === 'GET') {
    const grants = await db.find('homeroom-share',{teacherId});
    const byName = new Map(grants.filter(active).map(g=>[g.room,g]));
    return {rooms:[...new Set([...names,...byName.keys()])].map(name=>({name,expires:byName.get(name)?.expires||null}))};
  }
  assert(input && typeof input==='object','内容格式不正确');
  const room=input.room;
  assert(typeof room==='string' && room.length>0 && room.length<=80,'请选择行政班');
  const id=grantId(teacherId,room);
  if(input.action==='revoke'){
    const grant=await db.get(id);
    if(grant?.teacherId===teacherId) await db.remove(id);
    return {ok:true};
  }
  assert(input.action==='issue' && names.includes(room),'该行政班没有可分享的学生',404);
  const secret=randomBytes(32).toString('base64url'),expires=Date.now()+lifetime;
  await db.put('homeroom-share',{type:'homeroom-share',id,teacherId,room,expires,secretHash:hash(secret)});
  return {key:id.slice('homeroom-share:'.length)+'.'+secret,expires};
}

export async function readShare({db,authorization,input,correctionReview,reportAccess}){
  assert(input && typeof input==='object','内容格式不正确');
  const parts=/^Bearer ([a-f0-9]{64})\.([\w-]{43})$/.exec(authorization||'');
  assert(parts,denied,403);
  const grant=await db.get('homeroom-share:'+parts[1]);
  assert(active(grant) && timingSafeEqual(Buffer.from(hash(parts[2])),Buffer.from(grant.secretHash)),denied,403);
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
  return {html:await renderStudentReport(report,facts,await reportState(db,reportScope(grant.teacherId,query),facts),{readOnly:true})};
}
