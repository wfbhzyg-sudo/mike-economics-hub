import {classKey,assignmentCourse} from '../../homework/course-scope.js';
import {isOrdinary} from './intake.mjs';
import {ruleMaximum} from './advisor-policy.mjs';
import {stamp} from './proposals.mjs';
import {checkGrant,lockAccount} from './permissions.mjs';

export function eligibleWork(a){
 return isOrdinary(a)&&!a.offline&&a.format!=='score'&&a.type==='assignment'&&!!a.publishedAt;
}
export function forWork(t,a){
 const c=t.config;
 if(!eligibleWork(a)||a.teacherId!==t.teacherId||!a.classIds?.includes(c.classId)||
   assignmentCourse(a)!==c.subject||!(Date.parse(a.publishedAt)>=Date.parse(t.from))||
   (t.until&&!(Date.parse(a.publishedAt)<Date.parse(t.until))))return;
 const key=classKey(c.classId);
 const list=a.recipients?.students?.filter(s=>s.classIds?.some(id=>classKey(id)===key));
 const targets=new Set(a.individualRecipients?.[key]||list?.map(s=>s.id));
 if(!list||!targets.size)throw Error('缺少发布时的指派名单');
 const members=c.members.filter(m=>targets.has(m.studentId)&&list.some(s=>s.id===m.studentId));
 if(members.length!==targets.size)throw Error('出现未确认的学生，请核对名单');
 return {...c,members,assignmentId:a.id,title:a.title,maximum:ruleMaximum(a,c.rule),
   ruleVersion:t.version,template:t.id,publishedAt:a.publishedAt};
}

// A rule version has an inclusive start and exclusive end. Delayed polling
// cannot adopt historical work or reapply a newer formula to an existing column.
export async function enrollRules(db){
 const rules=(await db.query("SELECT data FROM homework.records WHERE kind='school-rule' AND data->>'status' IN ('active','previous')")).rows;
 for(const {data:t} of rules){
   const {teacherId,config:c}=t;
   try{
     const candidates=await db.query(`SELECT data FROM homework.records a WHERE kind='assignment' AND
       data->>'teacherId'=$1 AND data->>'publishedAt'>=$2 AND ($3::text IS NULL OR data->>'publishedAt'<$3)
       AND data->'classIds' ? $4 AND NOT EXISTS (SELECT 1 FROM homework.records b
        WHERE b.kind='school-managed-binding' AND b.data->'config'->>'assignmentId'=a.id
        AND b.data->'config'->>'courseId'=$5)
       ORDER BY data->>'publishedAt',id`,[teacherId,t.from,t.until||null,c.classId,c.courseId]);
     let problem='',created=0;
     for(const {data:a} of candidates.rows){
       let config;
       try{config=forWork(t,a);}catch(e){problem=e.message;continue;}
       if(!config)continue;
       const id='school-binding:'+stamp([c.courseId,a.id]);
       const record={id,type:'school-managed-binding',teacherId,grantVersion:t.grantVersion,
         config,generation:t.generation,schoolUsername:t.schoolUsername,state:{},revision:1,
         status:c.rule.mode==='auto'?'enabled':'review'};
       await db.query('BEGIN');
       try{
         await lockAccount(db,teacherId);
         const rights=await checkGrant(db,teacherId);
         const fresh=(await db.query("SELECT data FROM homework.records WHERE id=$1",[t.id])).rows[0]?.data;
         if(rights.enabled&&rights.revision===t.grantVersion&&stamp(t)===stamp(fresh||{})){
           await db.query("INSERT INTO homework.records(id,kind,data) VALUES($1,'school-managed-binding',$2) ON CONFLICT DO NOTHING",[id,record]);
           created++;
         }
         await db.query('COMMIT');
       }catch(error){await db.query('ROLLBACK');throw error;}
       if(created>=24)break;
     }
     if(problem!==(t.problem||''))await db.query("UPDATE homework.records SET data=data||$2::jsonb WHERE id=$1",[t.id,JSON.stringify({problem})]);
   }catch(error){console.error('School rule intake paused',error.code||error.name);}
 }
}
