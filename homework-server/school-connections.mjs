import {optionalHistory} from '../homework/assignment-audience.js';
import {permission,grantId,lockAccount,checkGrant} from '../scripts/school-gpa/permissions.mjs';
import {selectedClasses,collectMembers,expandedState} from '../scripts/school-gpa/merge-scope.mjs';
import {mergeKind,mergeKey,approvalCurrent,reviewMerge} from './school-merge-approval.mjs';
import {isDeepStrictEqual} from 'node:util';
import {randomUUID,createHash} from 'node:crypto';
import {assert} from './validation.mjs';
import {bindingId,connectionId,managedResult} from '../scripts/school-gpa/managed.mjs';
import {origin} from '../scripts/school-gpa/grades.mjs';
import {schoolClient} from '../scripts/school-gpa/api.mjs';
import {seal,unseal} from '../scripts/school-gpa/secret.mjs';
import {conflictingCourse,assignmentCourse,singleClassCourse} from '../homework/course-scope.js';

const bindingKind='school-managed-binding',connKind='school-teacher-connection';
const proof=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
async function handshake(path,method,secret){
 const r=await fetch(origin+path,{method,redirect:'error',signal:AbortSignal.timeout(12000),headers:secret?{Authorization:'Bearer '+secret}:{}});
 assert(r.ok,'学校授权服务暂时不可用，请稍后重试',502);return r.json();
}
export async function prepareScope({db,teacherId,externalAuth,classrooms,roster,courseId,book,input}){
 const work=await db.get(input.assignmentId);
 assert(work?.type==='assignment'&&work.teacherId===teacherId&&work.published&&!conflictingCourse(work),'请核对已发布作业及学科',400);
 const classes=selectedClasses(work,classrooms,input),cls=classes[0],subject=singleClassCourse(cls);
 assert(subject===assignmentCourse(work),'作业科目与教学班不符',409);
 const merged=classes.length>1,ids=classes.map(c=>c.id);
 const maximum=Number(input.maximum),typeId=Number(input.typeId),weight=Number(input.weight);
 assert(book.types.some(t=>t.id===typeId)&&maximum>0&&maximum<=100000&&weight>0&&weight<=100&&['raw','proportional'].includes(input.scorePolicy),'请核对评分模块、规则、满分及权重',400);
 const students=roster.filter(s=>s.classIds.some(id=>ids.includes(id)));
 const [keys,links,makeups]=await Promise.all([
   externalAuth.schoolKeys(students.map(s=>s.id)),db.find('school-enrollment-link',{teacherId:teacherId,classId:ids}),
   students.some(s=>optionalHistory(work,s.id)) ? db.query(`SELECT data->>'studentId' AS "studentId",data->>'assignmentId' AS "assignmentId",
     data->'classIds' AS "classIds", data->'optionalHistory' AS "optionalHistory",data->>'submittedAt' AS "submittedAt",data->>'status' AS status
     FROM ${db.table} WHERE kind='submission' AND data->>'assignmentId'=$1 AND data->>'status'='published'
       AND data->>'optionalHistory'='true' AND data->>'manualScoreEntry' IS DISTINCT FROM 'true'
       AND jsonb_typeof(data#>'{publishedGrade,total}')='number'`,[work.id]) : {rows:[]}
 ]);
 const {members,unmatched,duplicate,classCounts,local,school:schoolRows}=collectMembers(work,classes,students,keys,links.filter(l=>l.schoolOrigin===origin),book,courseId,makeups.rows);
 const missing=unmatched.length;
 const config={assignmentId:work.id,classId:cls.id,...(merged?{classIds:ids}:{}),teacherId:teacherId,courseId,subject,term:cls.term,typeId,weight,maximum,scorePolicy:input.scorePolicy,members,title:work.title,onPublication:true};
 return {config,work,classes,cls,subject,merged,classCounts,members,missing,unmatched,duplicate,local,schoolRows,maximum,typeId,weight};
}
async function checkApprovalScope(db,externalAuth,request){
 const {teacherId,selection:input}=request;
 const conn=await db.get(connectionId(teacherId));
 assert(conn?.status==='connected'&&input,'申请人的学校连接已变化，请重新预览',409);
 const access=await externalAuth.reportAccess(teacherId);
 assert(access,'申请教师的任课权限已变化',409);
 const api=schoolClient(unseal(conn.token)),courseId=input.courseId;
 await api.verify();
 const courses=await api.courses();
 assert(courses.some(c=>String(c.id)===courseId),'学校授课范围已变化',409);
 const book=await api.book(courseId);
 const current=await prepareScope({db,teacherId,externalAuth,classrooms:access.classes,roster:access.roster,courseId,book,input});
 assert(!current.missing&&proof([current.config,conn.generation])===request.scope,'名单、学校连接或计分设置已变化，请申请人重新预览',409);
}
import {isDemo} from './demo-access.mjs';
export async function schoolConnections(ctx){
 const {db,user,req,res,route,method,json,body,externalAuth,availableClasses,availableStudents,rate}=ctx;
 assert(externalAuth&&user.role==='teacher','需要任课教师统一账号',403);
 const action=route[1],id=connectionId(user.id),saved=await db.get(id);
 assert(!isDemo(user)||action==='status','演示账号不能连接学校或操作成绩',403);
 const admin=externalAuth.platformOwner(ctx.auth.signed)||(process.env.SCHOOL_GPA_MERGE_REVIEWER_IDS||'').split(',').map(id=>id.trim()).includes(user.id);
 const input=method==='POST'?await body(req,12000):{};
 if(['requests','inspect','decide'].includes(action))return reviewMerge({db,user,admin,action,method,input,res,json,checkCurrent:r=>checkApprovalScope(db,externalAuth,r)});
 const rights=permission(user.id,await db.get(grantId(user.id)));
 if(action==='enable')assert(rights.enabled,'当前教师仅开放登分预览',409);
 if(action==='status'&&method==='GET'){
   const rows=await db.find(bindingKind,{teacherId:user.id});
   json(res,{connected:saved?.status==='connected',username:saved?.username,enabled:rights.enabled,pilot:rights.pilot,admin,
     bindings:rows.filter(r=>!r.config.rule).map(r=>({id:r.id,title:r.config.title,courseId:r.config.courseId,status:r.status,checkedAt:r.checkedAt,result:r.result}))});return true;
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
     await c.query(`UPDATE ${db.table} SET data=data||'{"status":"paused","intent":null}'::jsonb WHERE
       kind IN ('school-managed-binding','school-rule') AND data->>'teacherId'=$1`,[user.id]);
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
 assert(['modules','preview','request-merge','enable'].includes(action)&&method==='POST','没有这个操作',404);
 const courseId=String(input.courseId||'');
 assert(/^\d{1,16}$/.test(courseId),'学校课程编号无效');
 const courses=await api.courses();
 assert(courses.some(c=>String(c.id)===courseId),'该学校开课不在本人的授课清单内',403);
 const book=await api.book(courseId);
 if(action==='modules'){json(res,{types:book.types.map(({id,name})=>({id,name}))});return true;}
 const [classrooms,roster]=await Promise.all([availableClasses(),availableStudents()]);
 const {config,work,classes,cls,subject,merged,classCounts,members,missing,unmatched,duplicate,local,schoolRows,maximum,typeId,weight}=await prepareScope({db,teacherId:user.id,externalAuth,classrooms,roster,courseId,book,input});
 const key=bindingId(courseId,work.id);
 const client=await db.pool.connect();
 let result,prior;
 try{
   prior=await db.get(key,client);assert(!prior||prior.teacherId===user.id,'该学校列已有负责人',409);
   const state=expandedState(prior,config);
   assert(!prior?.config?.rule,'此作业由登分助手管理，请在助手内核对',409);
   if(prior?.state && Object.keys(prior.state).length)assert((merged||isDeepStrictEqual(prior.config.members,members))&&(prior.generation===saved.generation||(!prior.state.pending&&!prior.state.create&&prior.schoolUsername===saved.username)),'已有登分回执，需先核对连接和名单',409);
   result=await managedResult({db:client,api,book,config,state,save:async()=>{throw Error('预览不能保存学校请求');},preview:true});
 }finally{client.release();}
 const fingerprint=proof([config,saved.generation,result,prior?.revision||0]);
 const approvalId=mergeKey(key),scope=proof([config,saved.generation]);
 const request=merged?await db.get(approvalId):null;
 const approval=approvalCurrent(request,scope)?request.status:'required';
 if(action==='request-merge'){
   assert(merged&&!missing&&members.length&&classCounts.every(c=>c.matched>0)&&input.fingerprint===fingerprint,'请重新预览并核对每个教学班的名单',409);
   const summary={teacher:user.name,title:work.title,courseId,schoolCourse:courses.find(c=>String(c.id)===courseId)?.course,term:cls.term,subject,classCounts,matched:members.length,duplicate,typeId,maximum,weight,scorePolicy:input.scorePolicy,
     members:members.map(m=>({name:local.get(m.studentId)?.name,number:m.schoolStudentId,classes:m.classIds.map(id=>classes.find(c=>c.id===id).name)}))};
   await db.tx(async c=>{
     const current=await db.get(approvalId,c);
     if(approvalCurrent(current,scope)&&['pending','approved'].includes(current.status))return;
     const selection={courseId,classId:cls.id,classIds:config.classIds,assignmentId:work.id,typeId,maximum,weight,scorePolicy:config.scorePolicy};
     const expiresAt=new Date(Date.now()+7*86400000).toISOString();
     await db.put(mergeKind,{id:approvalId,version:(current?.version||0)+1,status:'pending',teacherId:user.id,selection,scope,summary,requestedAt:new Date().toISOString(),expiresAt},c);
     await db.audit(user.id,'school_merge_requested',approvalId,c);
   },approvalId);
   json(res,{ok:true});return true;
 }
 if(action==='preview'){
   json(res,{fingerprint,result,merged,approval,approvalNote:approvalCurrent(request,scope)?request.note:undefined,duplicate,classCounts,matched:members.length,missing,unmatched,members:members.map(m=>({name:local.get(m.studentId)?.name,school:schoolRows.get(m.schoolStudentId)?.student_name,number:m.schoolStudentId,current:result.schoolCells?.[m.schoolStudentId]?.points??null,commentPresent:Boolean(result.schoolCells?.[m.schoolStudentId]?.comment)}))});return true;
 }

 assert(!missing && members.length && input.fingerprint===fingerprint,'名单或成绩已变化，请重新核对预览',409);
 await db.tx(async c=>{
   await c.query('SELECT pg_advisory_xact_lock(hashtext($1))',['school-gpa:'+courseId]);
   await lockAccount(c,user.id);
   const grant=await checkGrant(c,user.id,db.table);
   assert(grant.enabled&&rights.revision===grant.revision,'登分权限已变化',409);
   const current=await db.get(key,c),conn=await db.get(id,c);
   assert(!(await c.query(`SELECT 1 FROM ${db.table} WHERE kind IN ('school-rule','school-managed-binding') AND data->'config'->>'courseId'=$1 AND data->>'teacherId'<>$2 LIMIT 1`,[courseId,user.id])).rowCount,'该开课已有负责人',409);
   assert(!current||current.teacherId===user.id,'学校成绩列已被占用',409);
   assert(conn?.generation===saved.generation&&(current?.revision||0)===(prior?.revision||0),'连接或配置已变化，请重新预览',409);
   let approvalVersion;
   if(merged){
     await c.query(`SELECT id FROM ${db.table} WHERE id=$1 FOR UPDATE`,[approvalId]);
     const approved=await db.get(approvalId,c);
     assert(approvalCurrent(approved,scope)&&approved.status==='approved','合列须经管理员审批，名单变化后需重新申请',409);
     approvalVersion=approved.version;
   }
   const legacy=(await c.query("SELECT to_regclass('homework.school_score_sync') AS table")).rows[0].table;
   if(legacy)assert(!(await c.query("SELECT 1 FROM homework.school_score_sync WHERE config->>'courseId'=$1 LIMIT 1",[courseId])).rowCount,'该课程正使用原有成绩同步',409);
   assert(!process.env.SCHOOL_GPA_PILOT||JSON.parse(process.env.SCHOOL_GPA_PILOT).teacherId!==user.id,'该教师正使用原有同步，请先完成交接',409);
   await db.put(bindingKind,{id:key,type:bindingKind,teacherId:user.id,grantVersion:grant.revision,config,schoolUsername:saved.username,generation:saved.generation,state:expandedState(current,config),...(merged?{approvalId,approvalVersion}:{}),status:'enabled',revision:(current?.revision||0)+1},c);
 },key);
 json(res,{ok:true});return true;
}
