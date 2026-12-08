import pg from 'pg';
import {setTimeout as sleep} from 'node:timers/promises';
import {loadSource} from './worker.mjs';
import {reconcile} from './sync.mjs';
import {schoolClient} from './api.mjs';

// One connection per cycle, separate from the interactive homework pool.
export async function runCloudCycle(db,api,teacherId) {
  const bindings=await db.query('SELECT id FROM homework.school_score_sync WHERE enabled AND config->>\'teacherId\'=$1 ORDER BY id',[teacherId]);
  for (const {id} of bindings.rows) {
    const {rows:[lock]}=await db.query("SELECT pg_try_advisory_lock(hashtext('school-gpa-cloud'),hashtext($1)) ok",[id]);
    if (!lock.ok) continue;
    try {
      const {rows:[binding]}=await db.query('SELECT config,state FROM homework.school_score_sync WHERE id=$1 AND enabled AND config->>\'teacherId\'=$2',[id,teacherId]);
      if (!binding) continue;
      const {config,state}=binding;
      const save=value=>db.query('UPDATE homework.school_score_sync SET state=$2 WHERE id=$1',[id,value]);
      const source=await loadSource(db,config);
      const result=await reconcile({api,config,state,source,save});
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
