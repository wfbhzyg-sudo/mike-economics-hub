import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {setTimeout as sleep} from 'node:timers/promises';
import assert from 'node:assert/strict';
import pg from 'pg';
import {reconcile} from './sync.mjs';
import {schoolClient} from './api.mjs';

export async function loadSource(db,c) {
  await db.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');
  try {
    const rows=async(sql,args)=>(await db.query(sql,args)).rows.map(r=>r.data);
    const [assignment]=await rows("SELECT data FROM homework.records WHERE kind='assignment' AND id=$1 AND data->>'teacherId'=$2",[c.assignmentId,c.teacherId]);
    assert(assignment,'找不到指定教师的作业');
    const links=await rows("SELECT data FROM homework.records WHERE kind='school-enrollment-link' AND data->>'teacherId'=$1 AND data->>'classId'=ANY($2::text[])",[c.teacherId,c.classIds||[c.classId]]);
    const submissions=await rows("SELECT data - ARRAY['answers','attachments','questionFiles','draftGrade','files','responses','paperSnapshot','text','teacherReviewDraft','suggestedGrade','gradeHistory'] AS data FROM homework.records WHERE kind='submission' AND data->>'assignmentId'=$1",[c.assignmentId]);
    const reviews=await rows("SELECT data - ARRAY['reasoning','attachments'] AS data FROM homework.records WHERE kind='correction-review' AND data->>'submissionId'=ANY($1::text[]) AND data->>'status'='passed'",[submissions.map(s=>s.id)]);
    await db.query('COMMIT');
    return {assignment,links,submissions,reviews};
  } catch(e) {await db.query('ROLLBACK');throw e;}
}

export async function runBinding({db,api,config,dir,preview=false}) {
  // A shared durable volume plus a database session lock serializes restarts.
  assert(path.isAbsolute(dir),'请提供持久存储的绝对路径');
  assert(/^\d+$/.test(config.courseId));
  const lock='school-gpa:'+config.courseId;
  const locked=await db.query('SELECT pg_try_advisory_lock(hashtext($1)) AS ok',[lock]);
  if (!locked.rows[0].ok) return {status:'另一个任务正在同步'};
  try {
    const key=createHash('sha256').update(JSON.stringify([config.teacherId,config.courseId,config.assignmentId])).digest('hex');
    await fs.mkdir(dir,{recursive:true,mode:0o700});
    const file=path.join(dir,key+'.json');
    let state={};
    try {state=JSON.parse(await fs.readFile(file,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
    const save=async value=>{
      const tmp=file+'.tmp';
      const h=await fs.open(tmp,'w',0o600);
      try {await h.writeFile(JSON.stringify(value));await h.sync();} finally {await h.close();}
      await fs.rename(tmp,file);
      const d=await fs.open(dir,'r');try {await d.sync();} finally {await d.close();}
    };
    if(!preview){
      const {rows}=await db.query('SELECT writes_allowed FROM homework.school_score_policy WHERE teacher_id=$1',[config.teacherId]);
      assert(!rows.length,'此教师由云端接管，独立运行器仅可预览');
      const managed=await db.query("SELECT 1 FROM homework.records WHERE kind='school-managed-binding' AND data->'config'->>'courseId'=$1 AND data->>'status'='enabled' LIMIT 1",[config.courseId]);
      assert(!managed.rowCount,'此学校课程已有教师登记任务');
    }
    const source=await loadSource(db,config);
    return await reconcile({source,config,state,save,api,preview});
  } finally {await db.query('SELECT pg_advisory_unlock(hashtext($1))',[lock]);}
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const {SCHOOL_GPA_BINDINGS,SCHOOL_GPA_STATE_DIR,SCHOOL_GPA_TOKEN,DATABASE_URL}=process.env;
  assert(DATABASE_URL && SCHOOL_GPA_BINDINGS && SCHOOL_GPA_STATE_DIR && SCHOOL_GPA_TOKEN,'缺少学校同步配置');
  const configs=JSON.parse(await fs.readFile(SCHOOL_GPA_BINDINGS,'utf8'));
  const api=schoolClient(SCHOOL_GPA_TOKEN);
  const once=process.argv.includes('--once'),preview=process.argv.includes('--preview');
  do {
    const db=new pg.Client({connectionString:DATABASE_URL,application_name:'mike-school-gpa'});
    try {
      await db.connect();
      for (const config of configs){
        try {console.log(config.assignmentId,await runBinding({db,api,config,dir:SCHOOL_GPA_STATE_DIR,preview}));}
        catch(e){console.error(config.assignmentId,e.message);if(once||preview)process.exitCode=1;}
      }
    } finally {await db.end();}
    if (!once && !preview) await sleep(300000);
  } while (!once && !preview);
}
