import pg from 'pg';
import {collectPublished,isOrdinary,scopeFor} from './intake.mjs';
import {setTimeout as sleep} from 'node:timers/promises';
import {loadSource} from './worker.mjs';
import {reconcile} from './sync.mjs';
import {schoolClient} from './api.mjs';

// One connection per cycle, separate from the interactive homework pool.
export async function runCloudCycle(db,api,teacherId) {
  const policy=await db.query('SELECT writes_allowed FROM homework.school_score_policy WHERE teacher_id=$1',[teacherId]);
  if(policy.rowCount){
    await collectPublished(db,teacherId);
    if(!policy.rows[0].writes_allowed) return;
  }
  const selected="(enabled OR ($2 AND config->>'intakeMode' IN ('new','history')))";
  const params=[teacherId,Boolean(policy.rowCount)];
  const pendingDecisions=`SELECT e.event_id FROM homework.school_score_decision e WHERE e.teacher_id=s.config->>'teacherId'
    AND e.assignment_id=s.config->>'assignmentId' AND NOT EXISTS
    (SELECT FROM homework.school_score_event_receipt r WHERE r.binding_id=s.id AND r.event_id=e.event_id)`;
  const bindings=await db.query(`SELECT id FROM homework.school_score_sync s WHERE config->>'teacherId'=$1 AND ${selected}
    AND (config->>'intakeMode' IS DISTINCT FROM 'history' OR state ? 'pending' OR EXISTS (${pendingDecisions})) ORDER BY id`,params);
  for (const {id} of bindings.rows) {
    const {rows:[lock]}=await db.query("SELECT pg_try_advisory_lock(hashtext('school-gpa-cloud'),hashtext($1)) ok",[id]);
    if (!lock.ok) continue;
    try {
      const {rows:[binding]}=await db.query(`SELECT config,state FROM homework.school_score_sync
        WHERE config->>'teacherId'=$1 AND ${selected} AND id=$3 AND NOT EXISTS
        (SELECT FROM homework.school_score_policy WHERE teacher_id=$1 AND NOT writes_allowed)`,[...params,id]);
      if (!binding) continue;
      const {config,state}=binding;
      const save=value=>db.query('UPDATE homework.school_score_sync SET state=$2 WHERE id=$1',[id,value]);
      const events=config.intakeMode==='history'||config.intakeMode==='new' ?
        (await db.query(`SELECT pending.event_id FROM homework.school_score_sync s CROSS JOIN LATERAL (${pendingDecisions}) pending WHERE s.id=$1`,[id])).rows : [];
      const source=await loadSource(db,config);
      if(config.intakeMode==='new'){
        const active=scopeFor(source.assignment,config.classId,source.links);
        if(!isOrdinary(source.assignment)||!active||active.courseId!==config.courseId||active.audience!==config.audience)
          throw Error('作业范围变化，须核对学校课程');
        if(!config.maximumConfirmed && Number(source.assignment.rubric.reduce((n,q)=>n+q.maxPoints,0).toFixed(6))!==config.maximum)
          throw Error('题目总分已变更，须核对学校满分');
      }
      const result=await reconcile({api,config,state,source,save});
      if(events.length && ['已核对','已写入并回读'].includes(result.status) && !result.held && !result.conflicts){
        await db.query('INSERT INTO homework.school_score_event_receipt(binding_id,event_id) SELECT $1,unnest($2::text[]) ON CONFLICT DO NOTHING',[id,events.map(e=>e.event_id)]);
      }
      await db.query('UPDATE homework.school_score_sync SET checked_at=now(),result=$2 WHERE id=$1',[id,result]);
    } catch(e) {
      const result={status:'待核对',reason:e.reason || e.code || String(e.message).slice(0,150)};
      await db.query('UPDATE homework.school_score_sync SET checked_at=now(),result=$2 WHERE id=$1',[id,result]);
    } finally {await db.query("SELECT pg_advisory_unlock(hashtext('school-gpa-cloud'),hashtext($1))",[id]);}
  }
}
export async function startCloudSync() {
  const {token,teacherId}=JSON.parse(process.env.SCHOOL_GPA_PILOT);
  if (!token || !teacherId) throw Error('学校试点配置不完整');
  const api=schoolClient(token);
  for (;;) {
    const db=new pg.Client({connectionString:process.env.DATABASE_URL,connectionTimeoutMillis:8000,
      application_name:'mike-school-score-pilot',
      ...(process.env.HOMEWORK_DB_TLS_CERT ? {ssl:{ca:Buffer.from(process.env.HOMEWORK_DB_TLS_CERT,'base64').toString(),rejectUnauthorized:true,
        checkServerIdentity:(_host,cert)=>cert.fingerprint256===process.env.HOMEWORK_DB_TLS_FINGERPRINT?undefined:new Error('Database TLS certificate changed')}}:{})});
    try {await db.connect();await runCloudCycle(db,api,teacherId);}
    catch (error) {console.error('School grade sync cycle unavailable', error.code || error.name);}
    finally {await db.end().catch(()=>{});}
    await sleep(300000);
  }
}
