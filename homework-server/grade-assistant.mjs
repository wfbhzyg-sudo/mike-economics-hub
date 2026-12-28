import {access as toolAccess} from './teacher-tools.mjs';
import {randomUUID} from 'node:crypto';
import {assert} from './validation.mjs';
import {isDemo} from './demo-access.mjs';
import {interview} from './grade-interview.mjs';
import {schoolClient} from '../scripts/school-gpa/api.mjs';
import {permission,grantId,checkGrant,lockAccount} from '../scripts/school-gpa/permissions.mjs';
import {policy,samples} from '../scripts/school-gpa/advisor-policy.mjs';
import {stamp} from '../scripts/school-gpa/proposals.mjs';
import {connectionId,managedResult} from '../scripts/school-gpa/managed.mjs';
import {collectMembers} from '../scripts/school-gpa/merge-scope.mjs';
import {unseal} from '../scripts/school-gpa/secret.mjs';
import {singleClassCourse} from '../homework/course-scope.js';
import {origin} from '../scripts/school-gpa/grades.mjs';

const ruleKind='school-rule',bindingKind='school-managed-binding';
const now=()=>new Date().toISOString();
const stale='预览已过期或数据已变化，请重新预览';
const recent=(i,proof)=>assert(i.proof===proof&&Number.isSafeInteger(i.at)&&Date.now()>=i.at&&Date.now()-i.at<600000,stale,409);
const targetOf=(r,id,kind)=>assert(r&&r.teacherId===id&&r.type===kind,'找不到本人记录',404);

async function admin({db,externalAuth,user,auth},action,input){
 assert(externalAuth.platformOwner(auth.signed),'仅平台管理员可以分配登分权限',403);
 const target=await externalAuth.schoolTeacher(String(input.teacher||''));
 assert(target,'请选择有效的任课教师',404);
 const teacher='bookself:'+target.id,id=grantId(teacher);
 const read=async c=>permission(teacher,await db.get(id,c));
 if(action==='access'){
   const scope=externalAuth.classrooms?await externalAuth.classrooms({...target,role:'teacher'}):[];
   const jobs=await db.find('mike-plan',{teacherId:teacher});
   const job=await db.get('paper-weekly:'+teacher);
   return {...await read(),tools:await toolAccess(db,teacher),name:target.name,username:target.username,
    plans:jobs.filter(j=>j.status==='active').length+Number(job?.status==='active'),
    scope:scope.map(c=>({id:c.id,name:c.name,course:singleClassCourse(c)})).filter(c=>c.course)};
 }
 assert(typeof input.enabled==='boolean','请明确开通或撤销');
 return db.tx(async c=>{
   await lockAccount(c,teacher);
   const r=await read(c);
   assert(!r.blocked,'演示账号、原试点或已停用的服务不能切换授权',409);
   assert(input.revision===r.revision&&r.enabled!==input.enabled,'权限已改变，请刷新后再试',409);
   const row={id,teacherId:teacher,enabled:input.enabled,revision:r.revision+1,actor:user.id,at:now()};
   await db.put('school-grant',row,c);
   if(!row.enabled){
     await c.query(`UPDATE ${db.table} SET data=data||'{"status":"paused","intent":null}'::jsonb WHERE
        kind IN ('school-managed-binding','school-rule') AND data->>'teacherId'=$1`,[teacher]);
   }
   await db.audit(user.id,row.enabled?'school_grant_enabled':'school_grant_revoked',teacher,c);
   return permission(teacher,row);
 },id);
}
async function availableCourse(c,course,teacher,table){
 if((await c.query("SELECT to_regclass('homework.school_score_sync') AS t")).rows[0].t)
   assert(!(await c.query("SELECT 1 FROM homework.school_score_sync WHERE config->>'courseId'=$1 LIMIT 1",[course])).rowCount,'原通道已负责这门课，不能重复登记',409);
 assert(!(await c.query(`SELECT 1 FROM ${table} WHERE kind IN ('school-rule','school-managed-binding')
  AND data->'config'->>'courseId'=$1 AND data->>'teacherId'<>$2 LIMIT 1`,[course,teacher])).rowCount,'该学校开课已有其他教师负责，请核对',409);
}
async function live(ctx,courseId){
 const {conn,user}=ctx;
 assert(conn?.status==='connected'&&conn.teacherId===user.id,'请先连接本人学校账号',409);
 const api=schoolClient(unseal(conn.token));
 await api.verify();
 assert((await api.courses()).some(c=>String(c.id)===courseId),'学校开课不在本人授课范围',403);
 const book=await api.book(courseId);
 assert(String(book.course_offered?.id)===courseId,'课程回执与所选课程不符',409);
 return {api,book};
}
async function guarded(ctx,course,callback){
 const {db,user:{id},conn,rights}=ctx;
 return db.tx(async c=>{
   await c.query('SELECT pg_advisory_xact_lock(hashtext($1))',['school-gpa:'+course]);
   await lockAccount(c,id);
   const grant=await checkGrant(c,id,db.table);
   assert(grant.enabled&&grant.revision===rights.revision,'当前没有写入权限',403);
   const fresh=await db.get(connectionId(id),c);
   assert(fresh?.status==='connected'&&fresh.generation===conn.generation,stale,409);
   await availableCourse(c,course,id,db.table);
   return callback(c);
 },'grade:'+id);
}
async function listing({db,user:{id},rights,conn}){
 const rules=(await db.find(ruleKind,{teacherId:id})).map(t=>({id:t.id,version:t.version,from:t.from,until:t.until,
   status:t.status,problem:t.problem,classId:t.config.classId,courseId:t.config.courseId,rule:t.config.rule,term:t.config.term,typeId:t.config.typeId}));
 const bindings=(await db.query(`SELECT data-'state'-'config'-'intent' AS row,data->'config'->>'title' AS title,
   data->'config'->>'classId' AS class,data->'config'->>'ruleVersion' AS version,
   data->'config'->>'template' AS template,data->>'intent' IS NOT NULL AS queued
   FROM ${db.table} WHERE kind='school-managed-binding' AND data->>'teacherId'=$1 AND data->'config' ? 'rule' ORDER BY created DESC`,[id])).rows.map(x=>({
    id:x.row.id,title:x.title,classId:x.class,status:x.row.status,version:x.version,template:x.template,queued:x.queued,
    checkedAt:x.row.checkedAt,result:x.row.result}));
 return {rules,bindings,...rights,connected:conn?.status==='connected'};
}
async function configure(ctx,input,commit){
 const {db,user:{id},externalAuth,availableClasses,availableStudents,conn,rights}=ctx;
 const rule=policy(input.rule),courseId=String(input.courseId||''),typeId=Number(input.typeId);
 assert(/^\d{1,16}$/.test(courseId),'请选择学校开课');
 const cls=(await availableClasses()).find(k=>k.id===input.classId);
 const subject=cls&&singleClassCourse(cls);
 assert(cls?.term&&subject,'请选择本人任教、已关联学期和学科的教学班',403);
 const {book}=await live(ctx,courseId);
 const type=book.types.find(t=>t.id===typeId);
 assert(type,'请选择有效的学校成绩模块');
 const students=(await availableStudents()).filter(s=>s.classIds.includes(cls.id));
 const keys=await externalAuth.schoolKeys(students.map(s=>s.id));
 const links=await db.find('school-enrollment-link',{teacherId:id,classId:cls.id});
 const {members,unmatched,local,school}=collectMembers({},[cls],students,keys,links.filter(l=>l.schoolOrigin===origin),book,courseId);
 const roster=members.map(m=>({student:local.get(m.studentId)?.name,school:school.get(m.schoolStudentId)?.student_name,number:m.schoolStudentId}));
 const config={teacherId:id,classId:cls.id,term:cls.term,subject,courseId,typeId,weight:rule.weight,
   scorePolicy:'proportional',rule,members,intakeMode:'new',audience:'class',onPublication:true};
 const previous=(await db.find(ruleKind,{teacherId:id,classId:cls.id})).sort((a,b)=>b.version-a.version)[0];
 const at=commit?input.at:Date.now();
 const proof=stamp([at,config,conn.generation,rights.revision,previous?.id,previous?.status,roster,type.name]);
 if(!commit)return {proof,at,roster,unmatched,samples:samples(rule),module:type.name,version:(previous?.version||0)+1};
 recent(input,proof);
 assert(rule.mode!=='preview'&&members.length&&!unmatched.length,'仅预览或名单不完整，不能启用',409);
 return guarded(ctx,courseId,async c=>{
   const old=(await db.find(ruleKind,{teacherId:id,classId:cls.id},c)).sort((a,b)=>b.version-a.version)[0];
   assert(old?.id===previous?.id&&old?.status===previous?.status,stale,409);
   const others=await db.find(ruleKind,{teacherId:id,status:'active'},c);
   assert(!others.some(t=>t.classId!==cls.id&&t.config.courseId===courseId),'多班合列须先走原合列审批，不能使用单班规则',409);
   const from=now();
   if(old?.status==='active')await db.put(ruleKind,{...old,status:'previous',until:from},c);
   const t={id:'school-rule:'+randomUUID(),type:ruleKind,teacherId:id,classId:cls.id,config,from,
     version:(old?.version||0)+1,generation:conn.generation,schoolUsername:conn.username,grantVersion:rights.revision,status:'active'};
   await db.put(ruleKind,t,c);
   await db.audit(id,'school_rule_enabled',t.id,c);
   return {version:t.version,from};
 });
}
async function inspect(ctx,input,commit){
 const {db,user:{id},externalAuth,availableClasses,availableStudents,conn,rights}=ctx;
 const r=await db.get(input.id);targetOf(r,id,bindingKind);
 const {config,state={}}=r;
 assert(r.status!=='paused','这份作业已暂停，不能继续登记',409);
 assert(config.teacherId===id&&config.rule&&r.generation===conn?.generation&&r.grantVersion===rights.revision,'绑定已失效或属于旧通道，请核对',409);
 const cls=(await availableClasses()).find(t=>t.id===config.classId);
 assert(cls?.term===config.term&&singleClassCourse(cls)===config.subject,'当前学期或教学班已变更',403);
 const students=(await availableStudents()).filter(s=>s.classIds.includes(cls.id));
 const keys=await externalAuth.schoolKeys(students.map(s=>s.id));
 const names=new Map();
 for(const member of config.members){
   const student=students.find(s=>s.id===member.studentId),key=keys.find(k=>k.student===member.studentId);
   assert(student&&(key?String(key.school)===member.schoolStudentId:member.mapping==='course'),'学生映射已变化，需重新核对',409);
   names.set(member.schoolStudentId,student.name);
 }
 const journal=(state.journal||[]).slice().reverse().map(j=>({...j,changes:j.changes.map(v=>({...v,name:names.get(v.id)}))}));
 const op=input.op||'repair',student=input.student||'',delta=op==='adjust'?input.delta:0;
 assert(['repair','undo','adjust'].includes(op)&&(!student||names.has(student)),'请核对操作和学生');
 if(op==='adjust')assert(Number.isFinite(delta)&&delta!==0&&Math.abs(delta)<=100&&Number(delta.toFixed(2))===delta,'加减分须在 100 分以内');
 const plan={op,student,delta,confirmed:true};
 if(state.pending||state.create||r.intent){
   assert(!commit,'已有未决请求，先核对回执',409);
   return {journal,status:state.pending||state.create?'有未决请求，须先核对学校回执':'已排队，请稍后刷新'};
 }
 const {api,book}=await live(ctx,config.courseId);
 const client=await db.pool.connect();
 let result;
 try{
   result=await managedResult({db:client,api,book,config,state:structuredClone(state),members:new Set(config.members.map(m=>m.studentId)),preview:true,intent:plan});
 }finally{client.release();}
 const at=commit?input.at:Date.now();
 const proof=stamp([at,id,r.id,r.revision,r.status,r.generation,r.grantVersion,result.digest,plan,state.item,book.items.find(k=>k.id===state.item)?.etag]);
 if(!commit)return {...result,journal,proof,at,rows:result.rows?.map(r=>({...r,name:names.get(r.id)}))};
 recent(input,proof);
 assert(result.writes>0&&result.digest&&!state.blocked,'暂无可登记的变更',409);
 return guarded(ctx,config.courseId,async c=>{
   const fresh=await db.get(r.id,c);
   assert(fresh&&stamp(fresh)===stamp(r),stale,409);
   const intent={...plan,digest:result.digest,expires:Date.now()+30*60*1000};
   await db.put(bindingKind,{...r,revision:r.revision+1,intent,afterIntent:r.status==='enabled'?'enabled':'review',
     status:'enabled',retryAfter:'',failures:0,result:{status:'等待回读'}},c);
   await db.audit(id,'school_'+op+'_requested',r.id,c);
   return {queued:true};
 });
}
async function pause(ctx,input){
 const {db,user:{id}}=ctx;
 const r=await db.get(input.id);
 targetOf(r,id,ruleKind);
 await db.tx(async c=>{
   await lockAccount(c,id);
   const latest=await db.get(input.id,c);
   assert(latest.status==='active',stale,409);
   await c.query(`UPDATE ${db.table} SET data=data||'{"status":"paused","intent":null}'::jsonb
     WHERE data->>'teacherId'=$1 AND ((kind='school-rule' AND data->>'classId'=$2)
      OR (kind='school-managed-binding' AND data->'config'->>'classId'=$2 AND data->'config' ? 'rule'))`,[id,r.classId]);
   await db.audit(id,'school_rule_paused',r.id,c);
 },'grade:'+id);
 return {paused:true};
}
export async function gradeAssistant(ctx){
 const {route,method,user,auth,externalAuth,req,body,rate,db}=ctx;
 assert(externalAuth&&user.role==='teacher'&&user.id==='bookself:'+auth.signed.id&&!isDemo(user),'需要正式教师账号',403);
 assert(route.length===2&&method==='POST','操作不支持',404);
 const action=route[1],input=await body(req,10000);
 assert(input&&typeof input==='object','请核对输入');
 if(['access','grant'].includes(action))return admin(ctx,action,input);
 const rights=permission(user.id,await db.get(grantId(user.id)));
 const context={...ctx,rights,conn:await db.get(connectionId(user.id))};
 if(action==='list')return listing(context);
 if(action==='pause')return pause(context,input);
 if(action==='ask'){
   rate(req,'school-interview',12,user.id);
   return interview({...ctx,input});
 }
 if(action==='sample'){
   const rule=policy(input.rule);
   return {rule,samples:samples(rule)};
 }
 if(['enable','submit'].includes(action))assert(rights.enabled,'当前仅允许试算或预览',403);
 if(['preview','enable'].includes(action))return configure(context,input,action==='enable');
 if(['inspect','submit'].includes(action))return inspect(context,input,action==='submit');
 assert(false,'未找到登分操作',404);
}
