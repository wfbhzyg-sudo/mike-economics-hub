import {checkGrant} from './permissions.mjs';
import {attachRoster} from './missing.mjs';
import {classKey} from '../../homework/course-scope.js';
import {createHash} from 'node:crypto';
import {currentRoster} from './current-roster.mjs';
import {schoolClient} from './api.mjs';
import {unseal} from './secret.mjs';
import {loadSource} from './worker.mjs';
import {reconcile} from './sync.mjs';
import {isOrdinary} from './intake.mjs';
import {officialScores,origin} from './grades.mjs';
import {assignmentCourse} from '../../homework/course-scope.js';

export const connectionId=teacher=>'school-connection:'+teacher;
export const bindingId=(course,assignment)=>'school-binding:'+createHash('sha256').update(JSON.stringify([course,assignment])).digest('hex');
export async function managedResult({db,api,config,state,save,preview,book,members,intent}){
 const source=await loadSource(db,config);
 if(!isOrdinary(source.assignment)||assignmentCourse(source.assignment)!==config.subject)throw Error('请核对作业学科和发布状态');
 if(config.rule&&(!source.assignment.classIds.includes(config.classId)||source.assignment.publishedAt!==config.publishedAt||
    source.assignment.offline||source.assignment.format==='score'||source.assignment.title!==config.title))throw Error('任务已变化，请核对原规则');
 if(config.rule&&!preview&&!intent&&!state.pending&&!state.create&&Date.parse(source.assignment.dueAt)>Date.now())return {status:'未到截止时间'};
 if(!book){
   await api.verify();
   if(!(await api.courses()).some(c=>String(c.id)===config.courseId))throw Error('该学校开课已不在本人的授课范围');
 }
 const actual=book||await api.book(config.courseId),active=new Set(actual.rows.map(r=>String(r.student_id)));
 if(config.rule&&(String(actual.course_offered?.id)!==config.courseId||active.size!==actual.rows.length))throw Error('学校开课或选课回执异常');
 const mapped=new Map(source.links.filter(l=>l.schoolOrigin===origin&&String(l.schoolCourseId)===config.courseId).map(l=>[JSON.stringify([l.classId,l.studentId]),String(l.schoolStudentId)]));
 if(config.members.some(m=>m.mapping==='course'&&(m.classIds||[config.classId]).some(id=>mapped.get(JSON.stringify([id,m.studentId]))!==m.schoolStudentId)))throw Error('原学校学生编号映射已经变化，请重新预览');
 source.links=config.members.filter(m=>active.has(m.schoolStudentId)&&(!members||members.has(m.studentId))).map(m=>({...m,schoolOrigin:origin,teacherId:config.teacherId,classId:m.classIds?.[0]||config.classId,schoolCourseId:config.courseId,audience:'class'}));
 // Capture an immutable mapping when this assignment is accepted. Retired students are never written.
 const retired=config.members.length-source.links.length;
 if(config.rule&&retired)throw Error('当前在册名单已变化，请重新核对');
 if(config.classIds&&retired&&!preview)throw Error('合列的在册名单或学校编号已变化，需重新核对');
 let firstRead=true;
 const verifiedApi={...api,verify:async()=>{},book:async course=>{
   if(firstRead&&course===config.courseId){firstRead=false;return actual;}
   return api.book(course);
 }};
 let missing;
 if(['zero','review'].includes(config.rule?.missing)){
   await attachRoster(db,source,config,new Map([[classKey(config.classId),members]]));
   missing={teacherId:config.teacherId,from:config.publishedAt,students:new Set(config.exempt||[]),school:new Set()};
 }
 const result=await reconcile({api:verifiedApi,config,state,source,save,preview,missing,intent});
 if(preview&&!config.rule){
   const {scores}=officialScores(source,config);
   const ids=new Set(config.members.map(m=>m.schoolStudentId));
   const schoolCells={};
   for(const row of actual.rows){
     if(!ids.has(String(row.student_id)))continue;
     const cell=row.records.find(v=>state.item&&v.score_item_id===state.item&&!v.deleted_at);
     if(cell)schoolCells[row.student_id]={points:cell.points===''?null:cell.points,comment:Boolean(cell.comment)};
   }
   return {...result,schoolCells,retired,cells:scores.map(r=>({number:String(r.student_id),points:r.points})).sort((a,b)=>a.number.localeCompare(b.number))};
 }
 return {...result,retired};
}
export async function managedCycle(db,legacyTeacher,clientFor=schoolClient,identity=db,lane=0,lanes=1){
 const {rows}=await db.query("SELECT id,data->'config'->>'courseId' AS course FROM homework.records WHERE kind='school-managed-binding' AND data->>'status'='enabled' AND ($1::text IS NULL OR data->'config'->>'teacherId'<>$1) AND COALESCE(data->>'retryAfter','')<=to_char(now() AT TIME ZONE 'UTC','YYYY-MM-DD HH24:MI:SS') AND mod(abs(hashtext(data->'config'->>'teacherId')::bigint),$2::integer)=$3 ORDER BY (data->>'intent' IS NOT NULL) DESC, COALESCE(data->>'checkedAt',''),id LIMIT 24",[legacyTeacher||null,lanes,lane]);
 const clients=new Map();
 for(const row of rows){
   const lock='school-gpa:'+row.course;
   let account,previousFailures=0;
   if(!(await db.query('SELECT pg_try_advisory_lock(hashtext($1)) AS ok',[lock])).rows[0].ok)continue;
   try{
     const {rows:[binding]}=await db.query("SELECT data FROM homework.records WHERE id=$1 AND data->>'status'='enabled'",[row.id]);
     if(!binding)continue;
     previousFailures=Number(binding.data.failures)||0;
     const {config,state={}}=binding.data;
     if(binding.data.teacherId!==config.teacherId||config.courseId!==row.course)throw Error('学校绑定归属不符');
     const grant=async()=>{
       const g=await checkGrant(db,config.teacherId);
       if(!g.enabled||g.revision!==(binding.data.grantVersion||0))throw Error('当前教师仅开放登分预览，请重新授权');
     };
     const accountKey='school-account:'+config.teacherId;
     if(!(await db.query('SELECT pg_try_advisory_lock(hashtext($1)) AS ok',[accountKey])).rows[0].ok)continue;
     account=accountKey;
     await grant();
     if(!(await identity.query("SELECT 1 FROM econquest.users WHERE id::text=$1 AND role='teacher'",[config.teacherId.replace(/^bookself:/,'')])).rowCount)throw Error('教师身份已变化');
     const conn=(await db.query("SELECT data FROM homework.records WHERE id=$1 AND data->>'status'='connected'",[connectionId(config.teacherId)])).rows[0]?.data;
     if(!conn||conn.generation!==binding.data.generation||(config.rule&&conn.teacherId!==config.teacherId))throw Error('学校连接已暂停或已更换，请重新预览');
     const legacy=await db.query("SELECT to_regclass('homework.school_score_sync') AS table");
     if(legacy.rows[0].table && (await db.query("SELECT 1 FROM homework.school_score_sync WHERE config->>'courseId'=$1 LIMIT 1",[row.course])).rowCount)throw Error('该学校课程已由原成绩同步负责');
     if(!clients.has(config.teacherId))clients.set(config.teacherId,clientFor(unseal(conn.token)));
     const api=clients.get(config.teacherId);
     const save=async value=>{await db.query("UPDATE homework.records SET data=jsonb_set(data,'{state}',$2::jsonb) WHERE id=$1",[row.id,JSON.stringify(value)]);};
     const members=await currentRoster(identity,config);
     if(!config.members.some(m=>members.has(m.studentId)))throw Error('原绑定在当前教学班已无在册学生');
     const guarded={...api};
     for(const action of ['create','put'])guarded[action]=async(...args)=>{
       await grant();
       const live=await db.query("SELECT 1 FROM homework.records b JOIN homework.records a ON a.id=$2 WHERE b.id=$1 AND b.data->>'status'='enabled' AND a.data->>'status'='connected' AND a.data->>'generation'=$3",[row.id,connectionId(config.teacherId),conn.generation]);
       if(!live.rowCount)throw Error('学校连接或绑定已暂停');
       const current=await currentRoster(identity,config);
       const targets=action==='put'?new Set(args[1].records.map(r=>String(r.student_id))):null;
       if(config.classIds&&current.size!==config.members.length)throw Error('合列名单已变化，需重新核对');
       if(config.members.some(m=>(targets?targets.has(m.schoolStudentId):members.has(m.studentId))&&!current.has(m.studentId)))throw Error('本班名单已变化，请重新核对');
       return api[action](...args);
     };
     const intent=binding.data.intent||undefined;
     if(intent&&!state.pending&&Date.now()>intent.expires)throw Error('确认已过期，请重新预览');
     const result=await managedResult({db,api:guarded,config,state,save,members,preview:false,intent});
     await db.query("UPDATE homework.records SET data=data||$2::jsonb WHERE id=$1",[row.id,JSON.stringify({...(intent?{intent:null,status:binding.data.afterIntent||'review'}:{}),failures:0,retryAfter:'',checkedAt:new Date().toISOString(),result})]);
   } catch(e){
     const failures=previousFailures+1,transient=[429,502,503,504].includes(e.status)||['TimeoutError','AbortError'].includes(e.name)||e.cause?.code==='ECONNRESET';
     const retry=transient&&failures<=3;
     const delay=Math.max(Number(e.retryAfter)||0,300*failures);
     const retryAfter=retry?new Date(Date.now()+Math.min(delay,86400)*1000).toISOString().slice(0,19).replace('T',' '):'';
     await db.query("UPDATE homework.records SET data=data||$2::jsonb WHERE id=$1",[row.id,JSON.stringify({status:retry?'enabled':'held',...(!retry?{intent:null}:{}),failures,retryAfter,checkedAt:new Date().toISOString(),result:{status:retry?'等待学校恢复':'需核对',reason:String(e.reason||e.message).slice(0,140)}})]);
   } finally{if(account)await db.query('SELECT pg_advisory_unlock(hashtext($1))',[account]);
     await db.query('SELECT pg_advisory_unlock(hashtext($1))',[lock]);}
 }
}
