import {courtBridge} from './court.mjs';
import {demoLogin} from './demo.mjs';
import {enrolledCourses} from '../homework/course-scope.js';
import pg from 'pg';
import {sharedAuth} from './shared.mjs';
import {readBody} from '../homework-server/files.mjs';
import {coreRequest} from './core-request.mjs';
export async function createPortalAuth(env=process.env){
 const pool=new pg.Pool({connectionString:env.IDENTITY_DATABASE_URL,max:Number(env.IDENTITY_DB_POOL_MAX)||16,connectionTimeoutMillis:10000});
 const auth=sharedAuth({pool,env});await auth.init();
 const enterCourt=courtBridge(auth);
 // Only committed account sign-outs revoke the player's game sessions.
 async function revoke(raw){
   const id=await auth.revoke(raw);
   if(id)enterCourt.signOut(id);
 }
 const {excludedStudentId,classrooms,students}=await classroomDirectory(pool,env);
 async function schoolTeacher(id){
   return (await pool.query("SELECT id::text,username,name FROM econquest.users WHERE id::text=$1 AND role='teacher'",[id])).rows[0];
 }
 async function schoolKeys(ids){
  if(!ids.length)return [];
  return (await pool.query("SELECT school_id AS school, 'bookself:'||student_id AS student FROM econquest.ap_student_keys WHERE student_id::text=ANY($1::text[])",[ids.map(id=>id.replace(/^bookself:/,''))])).rows;
 }
 const today="(now() AT TIME ZONE 'Asia/Shanghai')::date";
 async function reviewClasses(user){
  if(user.role!=='teacher')return [];
  const {rows}=await pool.query(`SELECT c.id,c.name,c.term,c.course,c.teacher_id
    FROM econquest.ap_class_reviewers g JOIN econquest.ap_classes c ON g.class_id=c.id
    WHERE g.teacher_id=$1 AND g.revoked_at IS NULL AND ${today} BETWEEN g.starts AND g.ends
    ORDER BY c.term,c.name`,[user.id]);
  return rows.map(c=>({id:'bookself-class:'+c.id,name:c.name,term:c.term,course:c.course,owner:'bookself:'+c.teacher_id}));
 }
 async function reviewMembers(user,classId){
   const {rows}=await pool.query(`SELECT 'bookself:'||u.id AS id,u.name FROM econquest.ap_enrollments e
     JOIN econquest.users u ON u.id=e.student_id WHERE e.class_id::text=$2 AND EXISTS
     (SELECT 1 FROM econquest.ap_class_reviewers g WHERE g.class_id=e.class_id AND g.teacher_id=$1
      AND g.revoked_at IS NULL AND ${today} BETWEEN g.starts AND g.ends)`,[user.id,classId.replace(/^bookself-class:/,'')]);
   return rows;
 }
 async function adviserRooms(user,roomId){
  if(user.role!=='teacher')return [];
  const {rows}=await pool.query(`SELECT DISTINCT r.id,r.name,r.term,a.id AS grant FROM econquest.report_homerooms r
    JOIN econquest.report_advisers a ON a.room_id=r.id WHERE a.teacher_id=$1 AND a.revoked_at IS NULL
    AND ${today} BETWEEN a.starts AND a.ends AND ($2::text IS NULL OR r.id::text=$2) ORDER BY r.term,r.name`,[user.id,roomId||null]);
  return rows;
 }
 async function roomAdviser(username,roomId){
   const {rows}=await pool.query(`SELECT a.id AS grant, u.id, r.id AS room FROM econquest.report_advisers a
     JOIN econquest.users u ON u.id=a.teacher_id JOIN econquest.report_homerooms r ON r.id=a.room_id
     WHERE u.username=$1 AND u.role='teacher' AND r.id::text=$2 AND a.revoked_at IS NULL AND ${today} BETWEEN a.starts AND a.ends`,[username,roomId]);
   return rows.length===1?rows[0]:null;
 }
 async function adviserStudents(user,roomId){
  const {rows}=await pool.query(`SELECT DISTINCT u.id,u.name FROM econquest.report_room_members m JOIN econquest.users u ON m.student_id=u.id
    WHERE m.room_id::text=$2 AND m.revoked_at IS NULL AND ${today} BETWEEN m.starts AND m.ends
    AND EXISTS(SELECT 1 FROM econquest.report_advisers a WHERE a.teacher_id=$1 AND a.room_id=m.room_id AND a.revoked_at IS NULL AND ${today} BETWEEN a.starts AND a.ends)
    ORDER BY u.name,u.id`,[user.id,roomId]);
  return rows.map(row=>({id:'bookself:'+row.id,name:row.name}));
 }
 function platformOwner(u){return !!u&&u.role==='teacher'&&u.id===(env.HOMEWORK_OWNER_UNIVERSAL_ID||env.HOMEWORK_OWNER_BOOKSELF_ID);}
 async function reportAccess(teacherId){
  if(!teacherId.startsWith('bookself:'))return null;
  const user={id:teacherId.slice(9),role:'teacher'};
  const result=await pool.query("SELECT 1 FROM econquest.users WHERE id=$1 AND role='teacher'",[user.id]);
  if(!result.rowCount)return null;
  const [classes,roster]=await Promise.all([classrooms(user),students(user)]);
  return {classes,roster};
 }
 const json=(res,value,status=200)=>res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}).end(JSON.stringify(value));
 async function handle(req,res){
  if(await auth.handle(req,res,'portal'))return true;
  const url=new URL(req.url,auth.portalOrigin);if(!url.pathname.startsWith('/api/portal/'))return false;
  try{
   const route=url.pathname.slice('/api/portal/'.length);auth.checkOrigin(req,auth.portalOrigin);
   if(route==='demo'&&req.method==='POST'){
     json(res,await demoLogin({req,res,pool,auth:{...auth,revoke},env,platformOwner}));return true;
   }
   if(route==='my-courses'&&req.method==='GET'){
     const actor=await auth.session(req);
     if(!actor){json(res,{error:'请先登录'},401);return true;}
     const courses=actor.role==='student'&&!actor.must_change_password?enrolledCourses(await classrooms(actor)).map(({id,name})=>({id,name})):[];
     json(res,{role:actor.role,courses});return true;
   }
   if(route==='session'&&req.method==='GET'){const actor=await auth.session(req);json(res,{user:auth.publicUser(actor),platformManager:platformOwner(actor),csrf:auth.csrf(req),coreOrigin:auth.coreOrigin,teacherWorkspace:env.TEACHER_WORKSPACE_ENABLED==='1',notebookEnabled:env.NOTEBOOK_HOME_ENABLED!=='0'});return true;}
   if(['login','register','recover','password'].includes(route)&&req.method==='POST'){
    const bytes=await readBody(req,6000);let b;try{b=JSON.parse(bytes);}catch{throw Object.assign(Error('请输入有效内容'),{status:400});}
    if(route==='password'&&(!await auth.session(req)||req.headers['x-csrf-token']!==auth.csrf(req)))throw Object.assign(Error('请重新登录后再试'),{status:403});
    const endpoint=route==='password'?'/api/account/password':'/api/auth/'+route;
    const response=await coreRequest(new URL(endpoint,env.CORE_INTERNAL_ORIGIN||auth.coreOrigin),{method:'POST',headers:{'Content-Type':'application/json','Host':new URL(auth.coreOrigin).host,'Origin':auth.coreOrigin,'Cookie':req.headers.cookie||'','X-Real-IP':String(req.headers['x-real-ip']||req.socket.remoteAddress)},body:bytes,redirect:'manual',signal:AbortSignal.timeout(60000)});
    const result=await response.json();
    if(response.ok){const cookies=response.headers.getSetCookie();if(cookies.length)res.setHeader('Set-Cookie',cookies.map(c=>{c=c.replace(/SameSite=Strict/ig,'SameSite=Lax');return b.remember===true?c:c.replace(/; Max-Age=[1-9]\d*/i,'');}));}
    json(res,result,response.status);return true;
   }
   if(route==='logout'&&req.method==='POST'){
    if(req.headers['x-csrf-token']!==auth.csrf(req))throw Object.assign(Error('登录已更新，请刷新页面'),{status:403});
    await revoke(auth.token(req));res.setHeader('Set-Cookie',auth.cookie(auth.cookieName,'',0));json(res,{ok:true});return true;
   }
   json(res,{error:'没有这个接口'},404);
  }catch(e){json(res,{error:e.status?e.message:'账号服务暂时不可用，请稍后重试'},e.status||503);}return true;
 }
 async function teachingClasses(signed,rows){
   const prefs=await pool.query('SELECT class_id::text id FROM econquest.teacher_class_preferences WHERE teacher_id=$1 AND archived',[signed.id]);
   const archived=new Set(prefs.rows.map(p=>p.id));
   return rows.filter(r=>!archived.has(String(r.id).replace(/^bookself-class:/,'')));
 }
 return {...auth,enterCourt,revoke,excludedStudentId,platformOwner,schoolTeacher,teachingClasses,classrooms,students,adviserRooms,adviserStudents,roomAdviser,reviewClasses,reviewMembers,schoolKeys,reportAccess,handle,close:()=>pool.end()};
}

// Separate from SSO setup so membership and scope can also be verified read-only.
export async function classroomDirectory(pool,env){
 // Optional deployment policy. Match a pinned identity, never a username prefix.
 const owner=env.HOMEWORK_OWNER_UNIVERSAL_ID||env.HOMEWORK_OWNER_BOOKSELF_ID;
 const installed=owner && (await pool.query("SELECT to_regclass('portal_sso.trial_account') AS policy")).rows[0].policy;
 const trial=installed && (await pool.query(`SELECT u.id FROM portal_sso.trial_account a
    JOIN econquest.users u ON u.id=a.student_id AND u.teacher_id=a.owner_id
    WHERE a.owner_id::text=$1 AND u.role='student' AND u.username='trial'`,[owner])).rows[0]?.id;
 const excludedStudentId=trial?'bookself:'+trial:null;
 // Read current class grants for the test session only. Core remains the
 // authority for teachers, official seats and all ordinary student enrollments.
 async function classrooms(user){
  const teacher=user.role==='teacher';
  const testing=!teacher && !!trial && user.role==='student' && user.id===trial && user.username==='trial' && user.teacher_id===owner;
  const extra=testing?' OR EXISTS(SELECT FROM portal_sso.trial_classes g WHERE g.student_id=$1 AND g.legacy_id=c.id)':'';
  const legacy=teacher
   ? 'SELECT c.id,c.name,c.code,c.created_at FROM econquest.classes c WHERE c.teacher_id=$1'
   : `SELECT c.id,c.name,NULL::text AS code,c.created_at FROM econquest.users u JOIN econquest.classes c ON (c.id=ANY(u.class_ids)${extra}) WHERE u.id=$1 AND u.role='student'`;
  const managed=testing?' OR EXISTS(SELECT FROM portal_sso.trial_classes g WHERE g.student_id=$1 AND g.managed_id=c.id)':'';
  const membership=teacher?'c.teacher_id=$1':`p.active AND (EXISTS(SELECT 1 FROM econquest.ap_enrollments e WHERE e.class_id=c.id AND e.student_id=$1)${managed})`;
  const rows=(await pool.query(`SELECT l.*,m.course,p.name AS "courseName",p.curriculum->'skillDefinitions' AS "courseSkills",p.revision,m.term
    FROM (${legacy}) l LEFT JOIN econquest.ap_legacy_course m ON m.class_id=l.id LEFT JOIN econquest.ap_courses p ON p.id=m.course
    UNION ALL SELECT c.id,c.name,NULL,NULL,c.course,p.name,p.curriculum->'skillDefinitions',p.revision,c.term FROM econquest.ap_classes c JOIN econquest.ap_courses p ON p.id=c.course
    WHERE ${membership} ORDER BY created_at NULLS LAST,name,id`,[user.id])).rows;
  return rows.map(c=>({id:'bookself-class:'+c.id,name:c.name,source:'bookself',...(c.course?{course:c.course,term:c.term,courseRevision:c.revision,courseName:c.courseName,managed:true,...(Array.isArray(c.courseSkills)?{courseSkills:c.courseSkills}:{})}:{}),...(teacher&&c.code?{invite:c.code}:{})}));
 }
 async function students(user){
  if(user.role!=='teacher')return [];
  const rows=(await pool.query(`WITH members AS (
    SELECT u.id,c.id AS class_id FROM econquest.classes c JOIN econquest.users u ON c.id=ANY(u.class_ids) WHERE c.teacher_id=$1 AND u.role='student'
    UNION ALL SELECT e.student_id,c.id FROM econquest.ap_classes c JOIN econquest.ap_enrollments e ON e.class_id=c.id WHERE c.teacher_id=$1
  ) SELECT u.id,u.name,u.username,array_agg(m.class_id ORDER BY m.class_id) AS class_ids FROM members m
    JOIN econquest.users u ON u.id=m.id GROUP BY u.id ORDER BY u.name,u.id`,[user.id])).rows;
  return rows.filter(u=>u.id!==trial).map(u=>({id:'bookself:'+u.id,name:u.name,username:u.username,classIds:u.class_ids.map(id=>'bookself-class:'+id)}));
 }
 return {excludedStudentId,classrooms,students};
}
