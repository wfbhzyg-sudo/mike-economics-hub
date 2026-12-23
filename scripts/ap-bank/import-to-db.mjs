import { reviewedPins } from './phase2-reviewed-pins.mjs';
import { phase2Contract } from './phase2-review-contract.mjs';
import { phase3ReviewedPins } from './phase3-reviewed-pins.mjs';
import { phase3Contract } from './phase3-review-contract.mjs';
import { phase4ReviewedPins } from './phase4-reviewed-pins.mjs';
import { phase4Contract } from './phase4-review-contract.mjs';
// Only reviewed Phase 1 outputs pass this importer. Files are immutable and staged
// before the short commit transaction. No schema bootstrap or implicit teacher.
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createStore, hash, now } from '../../homework-server/store.mjs';
import { createFiles } from '../../homework-server/files.mjs';
import { openPDF } from '../../homework-server/pdf-pages.mjs';
import { buildCedUnits } from './ced-topics.mjs';
import { requirePublishable } from '../../homework-server/library-model.mjs';

const root=fileURLToPath(new URL('../../local-data/',import.meta.url));
const PHASE_RELEASES={
  1:{
    phase:1,
    courses:['calculus-ab','calculus-bc','statistics','precalculus'],
    jobCount:70,
    jobsFile:'phase1-jobs.json',
    evidenceFile:'phase1-evidence.json',
    summaryFile:'phase1-batch-summary.json',
    reportFile:'db-import-report.json',
    evidenceHash:'cf650cc533632035b331983d4806061578fca97a7775c7ef4360ccadb6bb20bc',
    combinedBatchHash:'f9118f2f699e810b25755aac6d70048504d972b94a8a711eb0261cc194ac745b',
  },
  2:{
    phase:2,
    courses:['chemistry','biology','physics-1','physics-2','physics-c-mech','physics-c-em','csa','csp'],
    jobCount:143,
    jobsFile:'phase2-jobs.json',
    evidenceFile:'phase2-evidence.json',
    summaryFile:'phase2-batch-summary.json',
    reportFile:'db-import-phase2-report.json',
    retiredSources:['ap-physics-c-mech-2012-mcq-ap-college-board'],
    evidenceHash:'9c1ccd9a834933dbe75810fcee7ff215c153cadc3fcb9b806b89e6c9952a52cf',
    combinedBatchHash:'5c11e59bda78f7378f750e04cf6d628180358a00854e8ec8f656965cd2259f4e',
  },
  3:{
    phase:3,
    courses:['world-history','us-history','euro-history','human-geography','comp-gov','english-lang'],
    jobCount:89,
    jobsFile:'phase3-jobs.json',
    evidenceFile:'phase3-evidence.json',
    summaryFile:'phase3-batch-summary.json',
    reportFile:'db-import-phase3-report.json',
    evidenceHash:'',
    combinedBatchHash:'',
  },
  4:{
    phase:4,
    courses:['art-history','chinese','spanish-lang','french-lang','japanese-lang'],
    jobCount:44,
    jobsFile:'phase4-jobs.json',
    evidenceFile:'phase4-evidence.json',
    summaryFile:'phase4-batch-summary.json',
    reportFile:'db-import-phase4-report.json',
    evidenceHash:'',
    combinedBatchHash:'',
  },
};
const read=async file=>JSON.parse(await fs.readFile(file,'utf8'));
const ensure=(ok,reason)=>{if(!ok)throw new Error(reason);};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const localOwner='adcf3de6-5a8a-4df1-8764-ecac93ac5702';
export function target(options={}){
  const env=process.env, cloud=options.cloud===true;
  const dbUrl=options.dbUrl||env.DATABASE_URL||(!cloud&&'postgres://127.0.0.1:55439/postgres');
  const owner=options.owner||env.AP_BANK_OWNER_ID||(!cloud&&localOwner);
  const schema=options.schema||env.HOMEWORK_DB_SCHEMA||(!cloud&&'homework_dev');
  const dir=options.localFilesDir||env.HOMEWORK_LOCAL_FILES_DIR;
  const phaseNum=Number(options.phase??1);
  ensure([1,2,3,4].includes(phaseNum),'Only approved Phase 1, Phase 2, Phase 3 or Phase 4 batches are supported');
  ensure(owner&&schema&&dbUrl,'Explicit target and teacher required');
  const url=new URL(dbUrl), local=['localhost','127.0.0.1','[::1]'].includes(url.hostname);
  ensure(['postgres:','postgresql:'].includes(url.protocol)&&!url.searchParams.has('hostaddr'),'Invalid database target');
  if(cloud){
    ensure(!dir&&!env.HOMEWORK_LOCAL_FILES_DIR&&!local&&!url.searchParams.has('host')&&env.S3_BUCKET&&env.S3_ENDPOINT&&
      new URL(env.S3_ENDPOINT).protocol==='https:','Cloud target must have remote Postgres, HTTPS S3 and no local storage');
    ensure(env.AP_BANK_EXPECT_TARGET===[url.host,url.pathname,schema,owner,env.S3_ENDPOINT,env.S3_BUCKET].join('|'),'Cloud target not confirmed');
  }else{
    ensure(local&&(!url.searchParams.has('host')||url.searchParams.get('host').startsWith('/tmp/')),'Local database required');
  }
  return {phase:phaseNum,dbUrl,schema,owner,cloud,localDir:cloud?'':path.resolve(dir||path.join(root,'files'))};
}
export function protect(q){
  return Boolean(q&&(q.reviewedBy||q.reviewedAt||q.manualEdit||q.deletedAt||q.canonicalQuestionId||
    Number(q.version||1)!==Number(q.importVersion||1)));
}
async function loadBatches(dir,owner,phaseNum=1){
  const rel=phaseNum===2 ? {...PHASE_RELEASES[2],...reviewedPins} : phaseNum===3 ? {...PHASE_RELEASES[3],...phase3ReviewedPins} : phaseNum===4 ? {...PHASE_RELEASES[4],...phase4ReviewedPins} : PHASE_RELEASES[phaseNum];
  ensure(rel,'Unsupported phase');
  const {courses,jobCount}=rel;
  const {jobs}=await read(path.join(dir,rel.jobsFile));
  const evidence=await fs.readFile(path.join(dir,rel.evidenceFile));
  ensure(hash(evidence)===rel.evidenceHash,'Unapproved Phase '+phaseNum+' evidence');
  const proof=JSON.parse(evidence);
  const summary=await read(path.join(dir,rel.summaryFile));
  ensure(jobs.length===jobCount&&new Set(jobs.map(j=>j.jobId)).size===jobCount&&Object.keys(proof).length===jobCount,'Incomplete plan');
  // A self-consistent QA manifest is not independent approval. Bind the
  // ordered batch bytes (including slice digests) to the reviewed release.
  ensure(summary.jobs.length===jobCount&&summary.jobs.every((r,i)=>r.sourceId===jobs[i].jobId)&&
    hash(summary.jobs.map(r=>r.batchHash).join(''))===rel.combinedBatchHash,'Unapproved batch contents');
  const questions=new Map(),sources=[],expected=new Map(),retire=new Map(),assets=new Map();
  const units=new Map(courses.flatMap(k=>buildCedUnits(k,owner)).map(u=>[u.id,u]));
  for(const j of jobs){
    const sid=j.jobId, e=proof[sid], course=j.courseId;
    ensure(courses.includes(course)&&e?.courseId===course&&e.year===j.year&&/^ap-[a-z0-9-]+$/.test(sid)&&sid.startsWith('ap-'+course+'-'),'Unapproved source');
    const dest=path.join(dir,'batches',sid);
    const bytes=await fs.readFile(path.join(dest,'import-batch.json'));
    const qa=await read(path.join(dest,'qa-report.json')), batch=JSON.parse(bytes);
    ensure(qa.contractCheck?.passed&&qa.sourceId===sid&&qa.batchHash===hash(bytes)&&qa.batchHash===summary.jobs.find(x=>x.sourceId===sid)?.batchHash&&qa.sourceHash===e.sourceHash&&batch.questions.length===e.items.length,'Batch integrity: '+sid);
    if(phaseNum===2)phase2Contract(sid,batch.questions);
    if(phaseNum===3)phase3Contract(sid,batch.questions);
    if(phaseNum===4)phase4Contract(sid,batch.questions);
    const src={id:sid,owner,type:'library-source',apBankPhase:phaseNum,course,unitId:course+'-unit-1',unitNumber:1,
      title:j.title,year:j.year,collection:'exam',pipeline:j.pipeline,sourceHash:e.sourceHash,pageSizes:[]};
    const pdf=(file,digest,purpose)=>{
      ensure(file&&/^[a-f0-9]{64}$/.test(digest),'Missing PDF');
      const id='ap-'+purpose+'-'+hash(owner+':'+digest);
      assets.set(id,{id,file,digest,purpose});
      return id;
    };
    src.fileId=pdf(j.qpPath||j.pdfPath,e.sourceHash,'library');
    if(e.keyHash)src.answerFileId=pdf(j.sgPath||j.answerPdfPath,e.keyHash,'answer');
    if(e.supplement){
      const base=path.resolve((j.pdfPath||j.qpPath).slice(0,-j.relPath.length));
      const file=path.resolve(base,e.supplement.relPath);
      ensure(file.startsWith(base+path.sep),'Supplement path');
      src.supplementFileId=pdf(file,e.supplement.sha256,'answer');
    }
    const sourceBuffer=await fs.readFile(j.qpPath||j.pdfPath);
    ensure(hash(sourceBuffer)===e.sourceHash,'Unrecognized PDF');
    const doc=await openPDF(sourceBuffer);
    try{
      src.pages=doc.numPages;
      ensure(doc.numPages===j.pages&&doc.numPages<=500,'Wrong page count');
      for(let n=1;n<=doc.numPages;n++){
        const p=await doc.getPage(n),v=p.getViewport({scale:1});
        src.pageSizes.push([v.width,v.height]);p.cleanup();
      }
    }finally{await doc.destroy();}
    sources.push(src);
    const refs=new Set(),sets=new Set(),byImage=new Map();
    for(const f of batch.files){
      ensure(f.id==='ap-img-'+f.sha256&&/^[a-f0-9]{64}$/.test(f.sha256)&&f.name===f.id+'.png'&&!byImage.has(f.id),'Invalid image');
      const id='ap-img-'+hash(owner+':'+f.sha256);
      byImage.set(f.id,id);
      assets.set(id,{id,file:path.join(dest,'slices',f.name),digest:f.sha256,purpose:'question'});
    }
    for(const [pos,q]of batch.questions.entries()){
      const it=e.items[pos];
      ensure(q.sourceId===sid&&q.course===course&&q.unitId.startsWith(course+'-unit-')&&units.has(q.unitId)&&
        q.apBankPhase===phaseNum&&it.number===q.number&&q.type===it.type&&
        q.id===sid+'-'+(q.type==='choice'?'mcq':'frq')+'-'+q.number&&!questions.has(q.id),'Unexpected item: '+q.id);
      ensure(q.questionImages.length&&q.questionImages.length===q.regions.length&&q.regions.length===it.rects.length&&!sets.has(q.questionImages.join(',')),'Invalid or duplicate image set: '+q.id);
      sets.add(q.questionImages.join(','));
      for(const [i,r] of q.regions.entries()){
        const [n,...norm]=it.rects[i], [w,h]=src.pageSizes[n-1]||[];
        ensure(n===r.page&&w&&h&&r.bbox.length===4&&r.bbox.every((v,l)=>Number.isFinite(v)&&v>=0&&Math.abs(v-norm[l]*(l%2?h:w)/1000)<.02)&&r.bbox[2]<=w+.01&&r.bbox[3]<=h+.01,'Page geometry: '+q.id);
      }
      ensure(q.publicationHold===(it.unsafe||undefined)&&q.surfaceVerified===(q.status==='ready')&&
        (q.reviewFlags.length===0)===(q.status==='ready')&&(!it.unsafe||q.status==='needs_review'),'Review state mismatch');
      ensure(q.status==='needs_review'||q.status==='ready'&&it.trusted&&q.type==='choice','Unsafe ready state');
      if(q.status==='ready')requirePublishable(q);
      if(q.type==='choice')ensure(q.answer===it.key&&same(q.optionLabels,it.labels)&&(!q.answer||q.optionLabels.includes(q.answer))&&same(q.answerPages,it.keyPage?[it.keyPage]:[]),'Key mismatch');
      else ensure(q.manualOnly&&!q.answer&&!q.criteria&&!q.scoringPoints.length&&same(q.sourceAnswerPages||q.answerPages,it.sg),'Unsafe rubric');
      q.questionImages=q.questionImages.map(k=>{ensure(byImage.has(k),'Missing slice');refs.add(k);return byImage.get(k);});
      if(phaseNum===4){
        const evAudio=Array.isArray(it.audio)?it.audio:[];
        const qAudio=Array.isArray(q.audioSpecs)?q.audioSpecs:[];
        ensure(evAudio.length===qAudio.length&&same(evAudio.map(a=>a.sha256),qAudio.map(a=>a.sha256)),'Audio evidence mismatch: '+q.id);
        if(evAudio.length){
          q.audioFileIds=evAudio.map(a=>{
            ensure(a.filePath&&/^[a-f0-9]{64}$/.test(a.sha256),'Invalid audio asset: '+q.id);
            const aid='ap-audio-'+hash(owner+':'+a.sha256);
            assets.set(aid,{id:aid,file:a.filePath,digest:a.sha256,purpose:'question-audio'});
            return aid;
          });
          q.audioMeta=evAudio.map((a,idx)=>({
            fileId:q.audioFileIds[idx],
            order:a.order||idx+1,
            role:a.role,
            replayPolicy:a.replayPolicy,
            decodedDurationSec:a.decodedDurationSec,
            firstActiveSec:a.firstActiveSec,
            lastActiveSec:a.lastActiveSec,
            overallRmsDb:a.overallRmsDb,
            sha256:a.sha256,
          }));
        }
        delete q.audioSpecs;
      }
      Object.assign(q,{owner,source:j.title,sourceId:sid});
      if(it.sgLastPageBottom){
        ensure(/^[a-f0-9]{64}$/.test(q.answerExcerptHash)&&same(q.answerPages,it.sg.map((_,n)=>n+1)),'Missing clipped rubric');
        q.answerFileId=pdf(path.join(dest,q.answerExcerptHash+'.pdf'),q.answerExcerptHash,'answer');
      }else if(src.answerFileId&&(![2,3,4].includes(phaseNum)||q.answerPages?.length))q.answerFileId=src.answerFileId;
      else if(it.sgInternal)q.answerFileId=src.fileId;
      if(src.supplementFileId&&q.type==='short')q.supplementFileId=src.supplementFileId;
      q.importHash=hash(JSON.stringify(q));
      questions.set(q.id,q);expected.set(q.id,'library-question');
    }
    ensure(refs.size===byImage.size,'Unreferenced slice');
    for(const id of e.baseline){
      ensure(id.startsWith(sid+'-'),'Invalid prior record');
      if(!questions.has(id)){retire.set(id,sid);expected.set(id,'library-question');}
    }
    expected.set(sid,'library-source');
  }
  for(const id of units.keys())expected.set(id,'library-unit');
  for(const id of assets.keys())expected.set(id,'file');
  const retiredSources=Array.isArray(rel.retiredSources)?rel.retiredSources:[];
  for(const rsid of retiredSources)expected.set(rsid,'library-source');
  ensure(questions.size===summary.totalQuestions,'Summary mismatch');
  return {questions,sources,assets,units,expected,retire,retiredSources};
}
async function snapshot(db,expected,owner,c){
  const teacher=await db.getMany([owner],c,'user');
  ensure(teacher[0]?.role==='teacher'&&!teacher[0].deletedAt,'Teacher missing or inactive');
  const r=await (c||db.pool).query('SELECT kind,data FROM '+db.table+' WHERE id=ANY($1::text[])'+(c?' FOR UPDATE':''),[[...expected.keys()]]);
  for(const {kind,data}of r.rows)ensure(expected.get(data.id)===kind&&data.owner===owner,'Owner or type conflict: '+data.id);
  return new Map(r.rows.map(({data})=>[data.id,data]));
}
async function storeAssets(db,assets,existing,owner,localDir,staged){
  const pending=new Map();
  const storage=createFiles({get:async id=>existing.get(id),put:async(kind,row)=>pending.set(row.id,row)}, {localDir,onStage:id=>staged.add(id)});
  async function verify(row){
    async function digest(body){
      const h=createHash('sha256');
      for await(const chunk of body)h.update(chunk);
      return h.digest('hex');
    }
    const obj=await storage.readOriginal(row);
    ensure(await digest(obj)===assets.get(row.id).digest,'Original readback failed');
    ensure(await digest(await storage.read(row))===(row.sha256||assets.get(row.id).digest),'Object readback failed');
  }
  async function stage(a){
    const bytes=await fs.readFile(a.file);
    ensure(hash(bytes)===a.digest,'Content changed: '+a.id);
    const row=await storage.upload(bytes,{owner,purpose:a.purpose,name:path.basename(a.file),evidenceKey:a.id});
    await verify(row);
  }
  // PDFs run serially. A bounded number of workers handles small images.
  const images=[];
  for(const a of assets.values())if(a.purpose==='question')images.push(a);else await stage(a);
  for(let i=0;i<images.length;i+=4){
    const group=await Promise.allSettled(images.slice(i,i+4).map(stage));
    const fail=group.find(r=>r.status==='rejected');
    if(fail)throw fail.reason;
  }
  return pending;
}
async function writeRows(db,c,kind,rows){
  for(let i=0;i<rows.length;i+=100){
    const part=rows.slice(i,i+100);
    const r=await c.query('INSERT INTO '+db.table+" AS old(id,kind,data) SELECT obj->>'id',$1,obj FROM jsonb_array_elements($2::jsonb) obj ON CONFLICT(id) DO UPDATE SET data=excluded.data WHERE old.kind=excluded.kind AND old.data->>'owner'=excluded.data->>'owner'",[kind,JSON.stringify(part)]);
    ensure(r.rowCount===part.length,'Concurrent owner conflict');
  }
}
export async function importPhase1ToDatabase(opts={}){
  const {phase,dbUrl,schema,owner,cloud,localDir}=target(opts), dir=opts.dataRoot||path.join(root,'ap-bank',phase===2?'phase2-local-review':phase===3?'phase3-local-review':phase===4?'phase4-local-review':'');
  ensure(!([2,3,4].includes(phase)&&cloud),`Phase ${phase} local review is not approved for cloud import`);
  const batch=await loadBatches(dir,owner,phase);
  const db=createStore(dbUrl,schema);
  const {expected,assets,sources,questions,units,retire,retiredSources=[]}=batch;
  // A session lock serializes staging/cleanup only among importers, without
  // a long-running transaction or blocking normal application queries.
  const staged=new Set();
  let lock;
  try{
    lock=await db.pool.connect();
    const result=await lock.query('SELECT pg_try_advisory_lock(hashtext($1)) ok',['ap-bank-stage:'+schema]);
    ensure(result.rows[0].ok,'Another AP import is active');
    const before=await snapshot(db,expected,owner);
    const files=await storeAssets(db,assets,before,owner,localDir,staged);
    const start=performance.now();
    const report=await db.tx(async c=>{
      const waited=performance.now()-start;
      const current=await snapshot(db,expected,owner,c),stamp=now();
      if(phase===4)ensure(![...current.values()].some(q=>q.apBankPhase===4&&(q.languageTask||q.rubricProvenance||q.practiceOnly)),
        'Phase 4 已进行逐题复审，拒绝旧批次覆盖');
      const pending=[],history=[],remove=[],kept=[],removeSources=[];
      if(retiredSources.length){
        const oldQs=await db.find('library-question',{sourceId:retiredSources,owner},c);
        for(const oq of oldQs){
          if(protect(oq)){kept.push(oq.id);continue;}
          history.push({id:oq.id+':prior-ap-import:'+hash(stamp+oq.id),owner,questionId:oq.id,snapshot:oq,at:stamp});
          remove.push(oq.id);
        }
        for(const rsid of retiredSources){
          const oldSrc=current.get(rsid);
          if(oldSrc&&!oldQs.some(oq=>oq.sourceId===rsid&&protect(oq)))removeSources.push(rsid);
        }
      }
      for(const [key,q] of [...questions,...retire]){
        const old=current.get(key);
        if(!old&&!questions.has(key))continue;
        ensure(!old||old.sourceId===(typeof q==='string'?q:q.sourceId),'Question source conflict');
        if(protect(old)){kept.push(key);continue;}
        if(old&&old.importHash&&old.importHash===q.importHash)continue;
        if(old)history.push({id:key+':prior-ap-import:'+hash(stamp+key),owner,questionId:key,snapshot:old,at:stamp});
        if(typeof q==='string'){remove.push(key);continue;}
        const version=(old?.version||0)+1;
        pending.push({...q,version,importVersion:version,createdAt:old?.createdAt||stamp,updatedAt:stamp});
      }
      if(remove.length){
        const hits=await c.query("SELECT 1 FROM "+db.table+" WHERE kind IN ('assignment','answer-version','library-release','library-question') AND (data->>'canonicalQuestionId'=ANY($1) OR (kind<>'library-question' AND data::text LIKE ANY($2))) LIMIT 1",[remove,remove.map(k=>'%'+k+'%')]);
        ensure(!hits.rowCount,'Referenced legacy item: migrate explicitly');
        await c.query('DELETE FROM '+db.table+" WHERE kind='library-question' AND id=ANY($1)",[remove]);
      }
      if(removeSources.length){
        await c.query('DELETE FROM '+db.table+" WHERE kind='library-source' AND id=ANY($1)",[removeSources]);
      }
      await writeRows(db,c,'file',[...files.values()]);
      await writeRows(db,c,'library-question-history',history);
      await writeRows(db,c,'library-source',sources.map(s=>{
        const prev=current.get(s.id);
        ensure(!prev||prev.course===s.course,'Course conflict');
        ensure(!prev?.sourceHash||prev.sourceHash===s.sourceHash,'Source changed; migrate manual edits separately');
        return {...prev,...s,title:prev?.title||s.title,createdAt:prev?.createdAt||stamp,updatedAt:stamp};
      }));
      await writeRows(db,c,'library-question',pending);
      const counts=await c.query("SELECT data->>'unitId' unit,count(*)::int n FROM "+db.table+" WHERE kind='library-question' AND data->>'owner'=$1 AND data->>'unitId'=ANY($2) AND data->>'deletedAt' IS NULL GROUP BY 1",[owner,[...units.keys()]]);
      const unitRows=[...units.values()].map(u=>({...u,createdAt:stamp,...current.get(u.id),questionCount:counts.rows.find(x=>x.unit===u.id)?.n||0,updatedAt:stamp}));
      await writeRows(db,c,'library-unit',unitRows);
      const live=await db.find('library-question',{sourceId:sources.map(s=>s.id),owner},c);
      const ready=live.filter(q=>q.status==='ready').length;
      return {lockWaitMs:Math.round(waited),writeMs:Math.round(performance.now()-start-waited),importedAt:stamp,target:cloud?'cloud_s3_and_postgres':'local_disk_and_postgres',schema,ownerId:owner,
        importedJobs:sources.length,unitsUpserted:units.size,upsertedQuestions:pending.length,retired:remove,protected:kept,
        uploadedSlices:[...assets.values()].filter(a=>a.purpose==='question').length,
        uploadedAudioTracks:[...assets.values()].filter(a=>a.purpose==='question-audio').length,
        stagedFiles:files.size,
        totalQuestions:live.length,readyQuestions:ready,needsReviewQuestions:live.length-ready,unitCounts:unitRows.map(({id,questionCount})=>({id,questionCount}))};
    });
    if (![3,4].includes(phase) || (!cloud && schema === 'homework_dev')) await fs.writeFile(path.join(dir,PHASE_RELEASES[phase].reportFile),JSON.stringify(report,null,2));
    return report;
  }catch(error){
    if(staged.size){
      const rows=await db.getMany([...staged],lock);
      for(const row of rows)staged.delete(row.id);
      await createFiles(db,{localDir}).discardUncommitted(staged);
    }
    throw error;
  }finally{lock?.release(true);await db.pool.end();}
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const opts={};
  for(const arg of process.argv.slice(2)){
    if(arg==='--cloud'){opts.cloud=true;continue;}
    const [,name,val]=arg.match(/^--(phase|db-url|owner|schema|local-files-dir|data-root)=(.+)$/)||[];
    ensure(name,'Unknown option');
    opts[name.replace(/-(.)/g,(_,s)=>s.toUpperCase())]=val;
  }
  const r=await importPhase1ToDatabase(opts);
  console.log('Verified import',r.totalQuestions,'ready',r.readyQuestions,'protected',r.protected.length);
}
