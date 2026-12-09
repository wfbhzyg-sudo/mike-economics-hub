import {randomUUID,createHash} from 'node:crypto';
import {assert} from './validation.mjs';
import {bindingId,connectionId,managedResult} from '../scripts/school-gpa/managed.mjs';
import {origin} from '../scripts/school-gpa/grades.mjs';
import {schoolClient} from '../scripts/school-gpa/api.mjs';
import {seal,unseal} from '../scripts/school-gpa/secret.mjs';
import {conflictingCourse,assignmentCourse,classKey,singleClassCourse} from '../homework/course-scope.js';

const bindingKind='school-managed-binding',connKind='school-teacher-connection';
const proof=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
async function handshake(path,method,secret){
 const r=await fetch(origin+path,{method,redirect:'error',signal:AbortSignal.timeout(12000),headers:secret?{Authorization:'Bearer '+secret}:{}});
 assert(r.ok,'学校授权服务暂时不可用，请稍后重试',502);return r.json();
}
export async function schoolConnections(ctx){
 const {db,user,req,res,route,method,json,body,externalAuth,availableClasses,availableStudents,rate}=ctx;
 assert(externalAuth&&user.role==='teacher','需要任课教师统一账号',403);
 const action=route[1],id=connectionId(user.id),saved=await db.get(id);
 const input=method==='POST'?await body(req,12000):{};
 if(action==='status'&&method==='GET'){
   const rows=await db.find(bindingKind,{teacherId:user.id});
   json(res,{connected:saved?.status==='connected',username:saved?.username,enabled:process.env.SCHOOL_GPA_MANAGED==='1',
     bindings:rows.map(r=>({id:r.id,title:r.config.title,courseId:r.config.courseId,status:r.status,checkedAt:r.checkedAt,result:r.result}))});return true;
 }
 if(action==='connect'&&method==='POST'){
   rate(req,'school-connect',4,user.id);seal('check');
   const result=await db.tx(async c=>{
     const prior=await db.get(id,c);assert(prior?.status!=='connected','已连接学校账号；请先暂停并断开',409);
     if(prior?.status==='pending' && Date.parse(prior.expires)>Date.now())return {url:prior.url};
     const data=await handshake('/api/agent-links','POST');
     assert(new URL(data.url).origin===origin&&data.link_id&&data.poll_secret&&Date.parse(data.expires_at)>Date.now(),'学校授权回执无效',502);
     await db.put(connKind,{id,teacherId:user.id,status:'pending',url:data.url,link:data.link_id,poll:seal(data.poll_secret),expires:data.expires_at},c);
     return {url:data.url};
   },id);json(res,result);return true;
 }
 if(action==='poll'&&method==='POST'){
   const result=await db.tx(async c=>{
     const entry=await db.get(id,c);
     if(entry?.status==='connected')return {status:'connected'};
     assert(entry?.status==='pending'&&Date.parse(entry.expires)>Date.now(),'授权已到期，请重新连接',409);
     if(Date.now()-(entry.polledAt||0)<2000)return {status:'pending'};
     const data=await handshake('/api/agent-links/'+encodeURIComponent(entry.link),'GET',unseal(entry.poll));
     if(data.status==='pending'){await db.put(connKind,{...entry,polledAt:Date.now()},c);return {status:'pending'};}
     if(data.status!=='approved'||!data.token||!data.user?.roles?.some(r=>['admin','teacher'].includes(r))||String(data.user.username).toLowerCase()!==String(user.username).toLowerCase()){
       await db.put(connKind,{id,teacherId:user.id,status:'disconnected'},c);
       return {status:'unmatched',message:'学校账号未成功匹配；请核对教师用户名并按需在学校撤销授权。'};
     }
     await db.put(connKind,{id,teacherId:user.id,username:data.user.username,status:'connected',token:seal(data.token),generation:randomUUID()},c);
     return {status:'connected'};
   },id);json(res,result);return true;
 }
 if(action==='disconnect'&&method==='POST'){
   await db.tx(async c=>{
     await c.query('SELECT pg_advisory_xact_lock(hashtext($1))',['school-account:'+user.id]);
     await db.put(connKind,{id,teacherId:user.id,status:'disconnected'},c);
   },id);
   json(res,{ok:true});return true;
 }
 if(action==='pause'&&method==='POST'){
   await db.tx(async c=>{
     const r=await db.get(input.id,c);assert(r?.type===bindingKind&&r.teacherId===user.id,'找不到该登记任务',404);
     await c.query('SELECT pg_advisory_xact_lock(hashtext($1))',['school-gpa:'+r.config.courseId]);
     const fresh=await db.get(input.id,c);await db.put(bindingKind,{...fresh,status:'paused'},c);
   },input.id);json(res,{ok:true});return true;
 }
 assert(saved?.status==='connected','请先连接自己的学校账号',409);
 const api=schoolClient(unseal(saved.token));
 await api.verify();
 if(action==='courses'&&method==='GET'){json(res,{courses:(await api.courses()).map(({id,course,session})=>({id,course,session}))});return true;}
 assert(['modules','preview','enable'].includes(action)&&method==='POST','没有这个操作',404);
 const courseId=String(input.courseId||'');
 assert(/^\d{1,16}$/.test(courseId),'学校课程编号无效');
 const courses=await api.courses();
 assert(courses.some(c=>String(c.id)===courseId),'该学校开课不在本人的授课清单内',403);
 const book=await api.book(courseId);
 if(action==='modules'){json(res,{types:book.types.map(({id,name})=>({id,name}))});return true;}
 const work=await db.get(input.assignmentId);
 assert(work?.type==='assignment'&&work.teacherId===user.id&&work.published&&!conflictingCourse(work),'请核对已发布作业及学科',400);
 const cls=(await availableClasses()).find(c=>c.id===input.classId&&work.classIds.includes(c.id));
 const subject=singleClassCourse(cls);
 assert(cls?.term && subject && subject===assignmentCourse(work),'教学班、学期或作业科目尚未核对',409);
 const maximum=Number(input.maximum),typeId=Number(input.typeId),weight=Number(input.weight);
 assert(book.types.some(t=>t.id===typeId)&&maximum>0&&maximum<=100000&&weight>0&&weight<=100&&['raw','proportional'].includes(input.scorePolicy),'请核对评分模块、规则、满分及权重',400);
 const local=(await availableStudents()).filter(s=>s.classIds.includes(cls.id));
 const keys=await externalAuth.schoolKeys(local.map(s=>s.id));
 const assigned=work.recipients?.students;
 const snapshot=Array.isArray(assigned)?assigned.filter(s=>s.classIds?.some(id=>classKey(id)===classKey(cls.id))).map(s=>s.id):null;
 const expectedIds=work.individualRecipients?.[classKey(cls.id)]||snapshot||local.map(s=>s.id);
 const localIds=new Set(local.map(s=>s.id));
 const schoolRows=new Map(book.rows.map(r=>[String(r.student_id),r]));
 const resolved=new Map(keys.map(k=>[k.student,String(k.school)])),identityIds=new Set(resolved.keys());
 const savedLinks=await db.find('school-enrollment-link',{teacherId:user.id,classId:cls.id});
 for(const link of savedLinks.filter(l=>l.schoolOrigin===origin&&String(l.schoolCourseId)===courseId)){
   const existing=resolved.get(link.studentId);
   assert(!existing||existing===String(link.schoolStudentId),'学校学生编号存在冲突，请核对',409);
   resolved.set(link.studentId,String(link.schoolStudentId));
 }
 const members=expectedIds.filter(id=>localIds.has(id)&&schoolRows.has(resolved.get(id))).map(id=>({studentId:id,schoolStudentId:resolved.get(id),mapping:identityIds.has(id)?'identity':'course'})).sort((a,b)=>a.studentId.localeCompare(b.studentId));
 assert(members.length===new Set(members.map(m=>m.schoolStudentId)).size,'同一个学校学生编号映射到多个账号');
 const matchedIds=new Set(members.map(m=>m.studentId));
 const unmatched=expectedIds.filter(id=>!matchedIds.has(id)).map(id=>({
   name:local.find(s=>s.id===id)?.name||assigned?.find(s=>s.id===id)?.name||'原指派学生',
   reason:!localIds.has(id)?'已不在本教学班':!resolved.has(id)?'尚无已确认的学校学生编号':'学校当前开课名单中没有该编号'
 }));
 const missing=unmatched.length;
 const config={assignmentId:work.id,classId:cls.id,teacherId:user.id,courseId,subject,term:cls.term,typeId,weight,maximum,scorePolicy:input.scorePolicy,members,title:work.title,onPublication:true};
 const key=bindingId(courseId,work.id);
 const client=await db.pool.connect();
 let result,prior;
 try{
   prior=await db.get(key,client);assert(!prior||prior.teacherId===user.id,'该学校列已有负责人',409);
   if(prior)assert(prior.config.classId===config.classId,'此作业已有另一教学班绑定到同一学校列，请先确认合班范围',409);
   if(prior?.state && Object.keys(prior.state).length)assert(JSON.stringify(prior.config.members)===JSON.stringify(members)&&(prior.generation===saved.generation||(!prior.state.pending&&!prior.state.create&&prior.schoolUsername===saved.username)),'已有登分回执，需先核对连接和名单',409);
   result=await managedResult({db:client,api,book,config,state:structuredClone(prior?.state||{}),save:async()=>{throw Error('预览不能保存学校请求');},preview:true});
 }finally{client.release();}
 const fingerprint=proof([config,saved.generation,result,prior?.revision||0]);
 if(action==='preview'){
   json(res,{fingerprint,result,matched:members.length,missing,unmatched,members:members.map(m=>({name:local.find(s=>s.id===m.studentId)?.name,school:schoolRows.get(m.schoolStudentId)?.student_name,number:m.schoolStudentId,current:result.schoolCells?.[m.schoolStudentId]?.points??null,commentPresent:Boolean(result.schoolCells?.[m.schoolStudentId]?.comment)}))});return true;
 }
 assert(process.env.SCHOOL_GPA_MANAGED==='1','当前环境仅开放登分预览',409);
 assert(!missing && members.length && input.fingerprint===fingerprint,'名单或成绩已变化，请重新核对预览',409);
 await db.tx(async c=>{
   await c.query('SELECT pg_advisory_xact_lock(hashtext($1))',['school-gpa:'+courseId]);
   const current=await db.get(key,c),conn=await db.get(id,c);
   assert(conn?.generation===saved.generation&&(current?.revision||0)===(prior?.revision||0),'连接或配置已变化，请重新预览',409);
   const legacy=(await c.query("SELECT to_regclass('homework.school_score_sync') AS table")).rows[0].table;
   if(legacy)assert(!(await c.query("SELECT 1 FROM homework.school_score_sync WHERE config->>'courseId'=$1 LIMIT 1",[courseId])).rowCount,'该课程正使用原有成绩同步',409);
   assert(!process.env.SCHOOL_GPA_PILOT||JSON.parse(process.env.SCHOOL_GPA_PILOT).teacherId!==user.id,'该教师正使用原有同步，请先完成交接',409);
   await db.put(bindingKind,{id:key,type:bindingKind,teacherId:user.id,config,schoolUsername:saved.username,generation:saved.generation,state:current?.state||{},status:'enabled',revision:(current?.revision||0)+1},c);
 },key);
 json(res,{ok:true});return true;
}
