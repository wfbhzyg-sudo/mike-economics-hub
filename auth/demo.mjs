import {randomBytes} from 'node:crypto';
import {digest} from './shared.mjs';
import {demoClass,demoTeacher,demoStudents,isDemo} from '../homework-server/demo-access.mjs';
import {readBody} from '../homework-server/files.mjs';

const fail=(status,message)=>Object.assign(Error(message),{status});
const throttles=new Map();
function limit(req,env){
  const peer=(env.RAILWAY_ENVIRONMENT_ID && req.headers['x-real-ip'])||req.socket.remoteAddress;
  const minute=Math.floor(Date.now()/60000);
  let slot=throttles.get(peer);
  if(slot?.minute!==minute){
    if(throttles.size>=4096){
      for(const [key,item] of throttles)if(item.minute!==minute)throttles.delete(key);
      if(throttles.size>=4096)throw fail(429,'体验人数较多，请稍后再试。');
    }
    throttles.set(peer,slot={minute,count:0});
  }
  if(++slot.count>60)throw fail(429,'操作过于频繁，请稍后再试。');
}

// Only issue sessions for two server-selected identities and the pinned roster.
// An existing personal account must be logged out explicitly.
export async function demoLogin({req,res,pool,auth,env,platformOwner}){
  if(req.headers.origin!==auth.portalOrigin || !/^application\/json(?:;|$)/i.test(req.headers['content-type']||'')){
    throw fail(403,'请从本站体验页进入。');
  }
  limit(req,env);
  let body;
  try{body=JSON.parse(await readBody(req,256));}catch{throw fail(400,'请选择体验身份。');}
  const role=body?.role;
  if(!['teacher','student'].includes(role)||Object.keys(body).length!==1)throw fail(400,'请选择体验身份。');
  const id=role==='teacher'?demoTeacher:demoStudents[0];
  const username=role==='teacher'?'trialteacher':'trial1';
  if(platformOwner({role:'teacher',id:demoTeacher}))throw fail(403,'当前暂不可体验。');
  const current=await auth.session(req);
  if(current&&!isDemo(current))throw fail(409,'你已登录个人账号。请先退出，或在无痕窗口打开体验页。');
  const raw=randomBytes(32).toString('base64url');
  const result=await pool.query(`INSERT INTO econquest.sessions(token_hash,user_id,expires_at)
    SELECT $1,u.id,now()+interval '2 hours' FROM econquest.users u
    JOIN econquest.ap_classes c ON c.id=$5 AND c.teacher_id=$6 AND c.course='micro'
    WHERE u.id=$2 AND u.role=$3 AND u.username=$4 AND NOT coalesce(u.must_change_password,false)
      AND NOT EXISTS(SELECT FROM econquest.ap_classes WHERE teacher_id=$6 AND id<>c.id)
      AND NOT EXISTS(SELECT FROM econquest.classes WHERE teacher_id=$6)
      AND NOT EXISTS(SELECT FROM econquest.ap_enrollments WHERE class_id=c.id AND NOT(student_id=ANY($7::uuid[])))
      AND (SELECT count(DISTINCT student_id) FROM econquest.ap_enrollments WHERE class_id=c.id)=10
      AND NOT EXISTS(SELECT FROM econquest.ap_enrollments WHERE student_id=ANY($7::uuid[]) AND class_id<>c.id)
      AND NOT EXISTS(SELECT FROM econquest.users WHERE id=ANY($7::uuid[]) AND (role<>'student' OR cardinality(class_ids)>0))`,
    [digest(raw),id,role,username,demoClass,demoTeacher,demoStudents]);
  if(result.rowCount!==1)throw fail(403,'体验班正在维护，请稍后再试。');
  if(current)await auth.revoke(auth.token(req));
  res.setHeader('Set-Cookie',auth.cookie(auth.cookieName,raw,null));
  return {role};
}
