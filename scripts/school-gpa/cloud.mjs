import {enrollRules} from './enrol.mjs';
import {reconcileBonus} from './correction-bonus.mjs';
import {missingPolicy,inScope,memberships,attachRoster} from './missing.mjs';
import {collectMocks,loadMockSource,mockStart} from './assigned-mocks.mjs';
import pg from 'pg';
import {managedCycle} from './managed.mjs';
import {collectPublished,isOrdinary,scopeFor} from './intake.mjs';
import {setTimeout as sleep} from 'node:timers/promises';
import {loadSource} from './worker.mjs';
import {reconcile} from './sync.mjs';
import {schoolClient} from './api.mjs';

// One connection per cycle, separate from the interactive homework pool.
export async function runCloudCycle(db,api,teacherId,mockSetting,options={}) {
  const policy=await db.query('SELECT writes_allowed,capture_from FROM homework.school_score_policy WHERE teacher_id=$1',[teacherId]);
  if(policy.rowCount){
    await collectPublished(db,teacherId);
    if(!policy.rows[0].writes_allowed) return;
  }
  const from=mockStart(mockSetting,teacherId,policy.rows[0]?.capture_from);
  if(from){
    try{
      const {registered,unmapped}=await collectMocks(db,teacherId,from);
      console.info('Assigned mock intake checked', {from,registered,unmapped});
    }
    catch(error){console.error('Assigned mock intake unavailable',error.code||error.name);}
  }
  const missing=missingPolicy(options.setting,teacherId,policy.rows[0]?.capture_from);
  let classes;
  if(options.setting){
    if(!missing||!options.identity)console.error('Missing score policy unavailable');
    else console.info('Missing score policy checked',{from:missing.from,exempt:missing.students.size});
  }
  // A settled exam only wakes up when a previously absent student submits.
  const late=missing&&options.identity?`OR EXISTS (
    SELECT 1 FROM jsonb_array_elements_text(s.result->'watch') w(attempt)
    JOIN homework.records r ON r.id=w.attempt AND r.kind='self-practice-attempt'
    WHERE r.data->>'status'='submitted' AND r.data->>'taskId'=s.config->>'assignmentId')`:'';
  const selected=`(CASE WHEN config->>'intakeMode'='assigned-mock' THEN
    $2 AND ${from?'TRUE':'FALSE'} AND (result->>'complete' IS DISTINCT FROM 'true' OR state ? 'pending' OR state ? 'create' ${late})
    ELSE enabled OR ($2 AND config->>'intakeMode' IN ('new','history')) END)`;
  const params=[teacherId,Boolean(policy.rowCount)];
  const pendingDecisions=`SELECT e.event_id FROM homework.school_score_decision e WHERE e.teacher_id=s.config->>'teacherId'
    AND e.assignment_id=s.config->>'assignmentId' AND NOT EXISTS
    (SELECT FROM homework.school_score_event_receipt r WHERE r.binding_id=s.id AND r.event_id=e.event_id)`;
  const bindings=await db.query(`SELECT id FROM homework.school_score_sync s WHERE config->>'teacherId'=$1 AND ${selected}
    AND (config->>'intakeMode' IS DISTINCT FROM 'history' OR state ? 'pending' OR EXISTS (${pendingDecisions})) ORDER BY id`,params);
  for (const {id} of bindings.rows) {
    const {rows:[lock]}=await db.query("SELECT pg_try_advisory_lock(hashtext('school-gpa-cloud'),hashtext($1)) ok",[id]);
    if (!lock.ok) continue;
    let courseLock;
    try {
      const {rows:[binding]}=await db.query(`SELECT config,state FROM homework.school_score_sync s
        WHERE config->>'teacherId'=$1 AND ${selected} AND id=$3 AND NOT EXISTS
        (SELECT FROM homework.school_score_policy WHERE teacher_id=$1 AND NOT writes_allowed)`,[...params,id]);
      if (!binding) continue;
      const {config,state}=binding;
      const key='school-gpa:'+config.courseId;
      if(!(await db.query('SELECT pg_try_advisory_lock(hashtext($1)) AS ok',[key])).rows[0].ok)continue;
      courseLock=key;
      const managed=await db.query("SELECT 1 FROM homework.records WHERE kind='school-managed-binding' AND data->'config'->>'courseId'=$1 AND data->>'status'='enabled' LIMIT 1",[config.courseId]);
      if(managed.rowCount)throw Error('该课程已有教师登记任务，请先核对归属');
      const save=value=>db.query('UPDATE homework.school_score_sync SET state=$2 WHERE id=$1',[id,value]);
      const events=config.intakeMode==='history'||config.intakeMode==='new' ?
        (await db.query(`SELECT pending.event_id FROM homework.school_score_sync s CROSS JOIN LATERAL (${pendingDecisions}) pending WHERE s.id=$1`,[id])).rows : [];
      const source=config.intakeMode==='assigned-mock'?await loadMockSource(db,config,from):await loadSource(db,config);
      if(config.intakeMode==='new'){
        const active=scopeFor(source.assignment,config.classId,source.links);
        if(!isOrdinary(source.assignment)||!active||active.courseId!==config.courseId||active.audience!==config.audience)
          throw Error('作业范围变化，须核对学校课程');
        if(!config.maximumConfirmed && Number(source.assignment.rubric.reduce((n,q)=>n+q.maxPoints,0).toFixed(6))!==config.maximum)
          throw Error('题目总分已变更，须核对学校满分');
      }
      const now=Date.now();
      if(inScope(source.assignment,config,missing,now)){
        classes??=await memberships(options.identity,teacherId);
        await attachRoster(db,source,config,classes);
      }
      if(policy.rowCount && config.intakeMode==='new' && state.correctionBonus?.enabled && !state.pending){
        await reconcileBonus({db,api,config,state,source,save,now});
      }
      const result=await reconcile({api,config,state,source,save,missing,now});
      if(state.correctionBonus?.last)result.correctionBonus=state.correctionBonus.last;
      if(events.length && ['已核对','已写入并回读'].includes(result.status) && !result.held && !result.conflicts){
        await db.query('INSERT INTO homework.school_score_event_receipt(binding_id,event_id) SELECT $1,unnest($2::text[]) ON CONFLICT DO NOTHING',[id,events.map(e=>e.event_id)]);
      }
      await db.query('UPDATE homework.school_score_sync SET checked_at=now(),result=$2 WHERE id=$1',[id,result]);
    } catch(e) {
      const result={status:'待核对',reason:e.reason || e.code || String(e.message).slice(0,150)};
      await db.query('UPDATE homework.school_score_sync SET checked_at=now(),result=$2 WHERE id=$1',[id,result]);
    } finally {if(courseLock)await db.query('SELECT pg_advisory_unlock(hashtext($1))',[courseLock]);
      await db.query("SELECT pg_advisory_unlock(hashtext('school-gpa-cloud'),hashtext($1))",[id]);}
  }
}
export async function startCloudSync() {
  const pilot=process.env.SCHOOL_GPA_PILOT?JSON.parse(process.env.SCHOOL_GPA_PILOT):null;
  if(pilot&&(!pilot.token||!pilot.teacherId))throw Error('学校试点配置不完整');
  const api=pilot?schoolClient(pilot.token):null;
  const setting=process.env.SCHOOL_GPA_MISSING;
  const managed=process.env.SCHOOL_GPA_MANAGED!=='0';
  const identity=(managed||setting)&&process.env.IDENTITY_DATABASE_URL?new pg.Pool({connectionString:process.env.IDENTITY_DATABASE_URL,max:1,connectionTimeoutMillis:8000}):null;
  const connection=()=>new pg.Client({connectionString:process.env.DATABASE_URL,connectionTimeoutMillis:8000,
      application_name:'mike-school-score-pilot',
      ...(process.env.HOMEWORK_DB_TLS_CERT ? {ssl:{ca:Buffer.from(process.env.HOMEWORK_DB_TLS_CERT,'base64').toString(),rejectUnauthorized:true,
        checkServerIdentity:(_host,cert)=>cert.fingerprint256===process.env.HOMEWORK_DB_TLS_FINGERPRINT?undefined:new Error('Database TLS certificate changed')}}:{})});
  // Independent timers keep a slow school account from delaying the existing pilot.
  async function repeat(cycle){
    for (;;) {
      const db=connection();
      try {await db.connect();await cycle(db);}
      catch(error){console.error('School grade sync cycle unavailable',error.code||error.name);}
      finally {await db.end().catch(()=>{});}
      await sleep(300000);
    }
  }
  const tasks=[];
  if(pilot)tasks.push(repeat(db=>runCloudCycle(db,api,pilot.teacherId,process.env.SCHOOL_GPA_ASSIGNED_MOCK,{identity,setting})));
  if(managed&&identity)tasks.push(repeat(async db=>{
    await enrollRules(db);
    if(!(await db.query("SELECT 1 FROM homework.records WHERE kind='school-managed-binding' AND data->>'status'='enabled' LIMIT 1")).rowCount)return;
    const second=connection();
    try{
      await second.connect();
      const done=await Promise.allSettled([db,second].map((client,lane)=>managedCycle(client,pilot?.teacherId,schoolClient,identity,lane,2)));
      for(const job of done)if(job.status==='rejected')throw job.reason;
    }finally{await second.end().catch(()=>{});}
  }));
  await Promise.all(tasks);
}
