import {enrolledCourses} from '../homework/course-scope.js';
import pg from 'pg';
import {sharedAuth,safePath} from './shared.mjs';
import {readBody} from '../homework-server/files.mjs';
import {coreRequest} from './core-request.mjs';
export async function createPortalAuth(env=process.env){
 const pool=new pg.Pool({connectionString:env.IDENTITY_DATABASE_URL,max:6,connectionTimeoutMillis:10000});
 const auth=sharedAuth({pool,env});await auth.init();
 // Classroom membership remains authoritative in Bookself. Never create a
 // second roster or accept a class ID supplied by the homework browser.
 async function classrooms(user){
  const teacher=user.role==='teacher';
  const legacy=teacher
   ? 'SELECT c.id,c.name,c.code,c.created_at FROM econquest.classes c WHERE c.teacher_id=$1'
   : "SELECT c.id,c.name,NULL::text AS code,c.created_at FROM econquest.users u JOIN econquest.classes c ON c.id=ANY(u.class_ids) WHERE u.id=$1 AND u.role='student'";
  const membership=teacher?'c.teacher_id=$1':'p.active AND EXISTS(SELECT 1 FROM econquest.ap_enrollments e WHERE e.class_id=c.id AND e.student_id=$1)';
  const rows=(await pool.query(`SELECT l.*,NULL::text AS course,NULL::text AS "courseName",NULL::jsonb AS "courseSkills" FROM (${legacy}) l
    UNION ALL SELECT c.id,c.name,NULL,NULL,c.course,p.name,p.curriculum->'skillDefinitions' FROM econquest.ap_classes c JOIN econquest.ap_courses p ON p.id=c.course
    WHERE ${membership} ORDER BY created_at NULLS LAST,name,id`,[user.id])).rows;
  return rows.map(c=>({id:'bookself-class:'+c.id,name:c.name,source:'bookself',...(c.course?{course:c.course,courseName:c.courseName,managed:true,...(Array.isArray(c.courseSkills)?{courseSkills:c.courseSkills}:{})}:{}),...(teacher&&c.code?{invite:c.code}:{})}));
 }
 async function students(user){
  if(user.role!=='teacher')return [];
  const rows=(await pool.query(`WITH members AS (
    SELECT u.id,c.id AS class_id FROM econquest.classes c JOIN econquest.users u ON c.id=ANY(u.class_ids) WHERE c.teacher_id=$1 AND u.role='student'
    UNION ALL SELECT e.student_id,c.id FROM econquest.ap_classes c JOIN econquest.ap_enrollments e ON e.class_id=c.id WHERE c.teacher_id=$1
  ) SELECT u.id,u.name,u.username,array_agg(m.class_id ORDER BY m.class_id) AS class_ids FROM members m
    JOIN econquest.users u ON u.id=m.id GROUP BY u.id ORDER BY u.name,u.id`,[user.id])).rows;
  return rows.map(u=>({id:'bookself:'+u.id,name:u.name,username:u.username,classIds:u.class_ids.map(id=>'bookself-class:'+id)}));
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
    await auth.revoke(auth.token(req));res.setHeader('Set-Cookie',auth.cookie(auth.cookieName,'',0));json(res,{ok:true});return true;
   }
   json(res,{error:'没有这个接口'},404);
  }catch(e){json(res,{error:e.status?e.message:'账号服务暂时不可用，请稍后重试'},e.status||503);}return true;
 }
 return {...auth,platformOwner,classrooms,students,reportAccess,handle,close:()=>pool.end()};
}
