// Dedicated AP Question Bank (Phases 1-4 R2, 23 subjects) verified local-to-cloud
// preflight & atomic publisher.
//
// Why this tool exists instead of `import-to-db.mjs --cloud`:
//   `local-data/ap-bank/phase1..4-evidence.json` are initial pre-review slicing
//   snapshots. All per-question adversarial fixes, answer corrections, cleaned
//   slices, dual-choice contracts, and Phase 4 R2 audio/rubric bindings live in
//   local `homework_dev` + `local-data/files`. This publisher reads ONLY the
//   verified local database & actively referenced file blobs as Single Source of
//   Truth, defaults to 100% read-only preflight (`--dry-run`), and never prints
//   or falls back to implicit credentials, owners, or targets.

import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import { createReadStream, existsSync } from 'node:fs';
import { buffer } from 'node:stream/consumers';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
} from '@aws-sdk/client-s3';
import { createStore, hash, now } from '../../homework-server/store.mjs';
import {
  requirePublishable,
  validateSelection,
  validatePhaseOneSnapshot,
} from '../../homework-server/library-model.mjs';
import {
  LOCAL_REVIEW_OWNER,
  deriveOwnedFileId,
  verifyPhase4,
} from '../../homework-server/phase4-integrity.mjs';
import { phase4QuestionPage } from '../../homework-server/phase4-pages.mjs';
import { phase3QuestionPage } from '../../homework-server/phase3-pages.mjs';
import { bankDraftQuestion } from '../../homework/library-draft.js';
import { TARGET_AP_SUBJECTS } from './subject-registry.mjs';

const PORTAL_ROOT = fileURLToPath(new URL('../../', import.meta.url));
const DEFAULT_SOURCE_DB_URL = 'postgres://127.0.0.1:55439/postgres';
const DEFAULT_SOURCE_SCHEMA = 'homework_dev';
const DEFAULT_SOURCE_OWNER = LOCAL_REVIEW_OWNER;
const DEFAULT_SOURCE_FILES_DIR = path.join(PORTAL_ROOT, 'local-data', 'files');

const ALL_COURSES_BY_PHASE = new Map([
  [1, TARGET_AP_SUBJECTS.filter(s => s.phase === 1).map(s => s.id)],
  [2, TARGET_AP_SUBJECTS.filter(s => s.phase === 2).map(s => s.id)],
  [3, TARGET_AP_SUBJECTS.filter(s => s.phase === 3).map(s => s.id)],
  [4, TARGET_AP_SUBJECTS.filter(s => s.phase === 4).map(s => s.id)],
]);
const ALL_23_COURSES = new Set(TARGET_AP_SUBJECTS.map(s => s.id));
const COURSE_TO_PHASE = new Map(TARGET_AP_SUBJECTS.map(s => [s.id, s.phase]));

function ensure(ok, reason) {
  if (!ok) throw new Error(reason);
}

function canonicalJson(value) {
  if (Array.isArray(value)) return value.map(canonicalJson);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .filter(k => value[k] !== undefined)
        .map(k => [k, canonicalJson(value[k])])
    );
  }
  return value;
}

const SYNC_META_KEYS = new Set(['cloudSyncHash', 'cloudSyncedVersion', 'cloudSyncedAt', 'updatedAt']);

export function computeQuestionSyncDigest(q) {
  const clean = Object.fromEntries(
    Object.entries(q).filter(([k, v]) => !SYNC_META_KEYS.has(k) && v !== undefined)
  );
  return hash(JSON.stringify(canonicalJson(clean)));
}

export function isCloudProtectedQuestion(existing) {
  if (!existing) return false;
  // Any pre-existing cloud question NOT placed by this publisher, or modified on
  // cloud after sync (version bumped or content diverged from cloudSyncHash), is
  // strictly protected from overwrite.
  if (!existing.cloudSyncHash || existing.cloudSyncedVersion == null) return true;
  if (Number(existing.version || 1) !== Number(existing.cloudSyncedVersion)) return true;
  return computeQuestionSyncDigest(existing) !== existing.cloudSyncHash;
}

const GENERIC_UNIT_TITLE_RE = /^Unit\s+\d+\s*·\s*Unit\s+\d+$/;

export function redactDbUrl(rawUrl) {
  if (!rawUrl) return '';
  try {
    const u = new URL(rawUrl);
    return `${u.protocol}//${u.host}${u.pathname}`;
  } catch {
    return '<invalid-url>';
  }
}

function isLocalHostname(hostname) {
  return ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
}

export function resolvePublishConfig(options = {}) {
  const env = options.env || process.env;
  const apply = options.apply === true;
  const mode = options.mode || 'full';
  ensure(['full', 'ready-only'].includes(mode), 'Invalid mode: must be full or ready-only');

  const phases = options.phases
    ? [...new Set((Array.isArray(options.phases) ? options.phases : String(options.phases).split(',')).map(Number))]
    : [1, 2, 3, 4];
  ensure(phases.length > 0 && phases.every(p => [1, 2, 3, 4].includes(p)), 'Phases must be a subset of 1,2,3,4');

  const phaseCourses = new Set(phases.flatMap(p => ALL_COURSES_BY_PHASE.get(p) || []));
  const courses = options.courses
    ? [...new Set((Array.isArray(options.courses) ? options.courses : String(options.courses).split(',')).map(s => s.trim()).filter(Boolean))]
    : [...phaseCourses];
  ensure(courses.length > 0 && courses.every(c => ALL_23_COURSES.has(c) && phaseCourses.has(c)),
    'Courses must belong to the selected AP Bank phases (23 approved AP courses)');

  const concurrency = Number(options.concurrency ?? 6);
  ensure(Number.isInteger(concurrency) && concurrency >= 1 && concurrency <= 16, 'Concurrency must be an integer between 1 and 16');

  // Source (must ALWAYS be local PostgreSQL + local disk)
  const sourceDbUrl = options.sourceDbUrl || DEFAULT_SOURCE_DB_URL;
  const sourceSchema = options.sourceSchema || DEFAULT_SOURCE_SCHEMA;
  const sourceOwner = options.sourceOwner || DEFAULT_SOURCE_OWNER;
  const sourceFilesDir = path.resolve(options.sourceFilesDir || DEFAULT_SOURCE_FILES_DIR);
  const srcParsed = new URL(sourceDbUrl);
  ensure(['postgres:', 'postgresql:'].includes(srcParsed.protocol) && !srcParsed.searchParams.has('hostaddr'), 'Invalid source database URL');
  ensure(isLocalHostname(srcParsed.hostname) && (!srcParsed.searchParams.has('host') || srcParsed.searchParams.get('host').startsWith('/tmp/')),
    'Source database must be local PostgreSQL');
  ensure(sourceOwner && sourceSchema && existsSync(sourceFilesDir), 'Explicit local source database, schema, owner, and files directory required');

  const targetMode = options.targetMode || (options.cloud ? 'cloud' : options.targetDbUrl || options.targetSchema ? 'local-rehearsal' : 'preflight-only');
  ensure(['preflight-only', 'local-rehearsal', 'cloud'].includes(targetMode), 'Invalid targetMode');
  if (apply) {
    ensure(targetMode === 'local-rehearsal' || targetMode === 'cloud', 'Applying publish requires explicit --target=local-rehearsal or --target=cloud');
  }

  let target = null;
  if (targetMode === 'local-rehearsal') {
    const targetDbUrl = options.targetDbUrl || sourceDbUrl;
    const targetSchema = options.targetSchema;
    const targetOwner = options.targetOwner;
    const targetFilesDir = options.targetFilesDir ? path.resolve(options.targetFilesDir) : '';
    ensure(targetSchema && /^[a-z][a-z0-9_]*$/.test(targetSchema), 'Explicit valid targetSchema required for local rehearsal');
    ensure(!['public', 'homework', 'homework_dev', sourceSchema].includes(targetSchema),
      'Local rehearsal targetSchema cannot overwrite homework, homework_dev, public, or sourceSchema');
    ensure(targetOwner && typeof targetOwner === 'string' && targetOwner.trim() === targetOwner,
      'Explicit targetOwner required (no implicit fallback to first teacher)');
    ensure(targetFilesDir && targetFilesDir !== sourceFilesDir,
      'Local rehearsal requires an isolated targetFilesDir distinct from sourceFilesDir');
    const tgtParsed = new URL(targetDbUrl);
    ensure(['postgres:', 'postgresql:'].includes(tgtParsed.protocol) && !tgtParsed.searchParams.has('hostaddr') &&
      isLocalHostname(tgtParsed.hostname) && (!tgtParsed.searchParams.has('host') || tgtParsed.searchParams.get('host').startsWith('/tmp/')),
      'Local rehearsal targetDbUrl must be local PostgreSQL');
    target = {
      kind: 'local-rehearsal',
      dbUrl: targetDbUrl,
      redactedDbUrl: redactDbUrl(targetDbUrl),
      schema: targetSchema,
      owner: targetOwner,
      filesDir: targetFilesDir,
    };
  } else if (targetMode === 'cloud') {
    const targetDbUrl = options.targetDbUrl || env.TARGET_DATABASE_URL;
    const targetSchema = options.targetSchema || env.TARGET_DB_SCHEMA;
    const targetOwner = options.targetOwner || env.TARGET_OWNER_ID;
    const s3Endpoint = options.s3Endpoint || env.S3_ENDPOINT;
    const s3Bucket = options.s3Bucket || env.S3_BUCKET;
    const s3Region = options.s3Region || env.S3_REGION || 'auto';
    const s3AccessKeyId = options.s3AccessKeyId || env.S3_ACCESS_KEY_ID;
    const s3SecretAccessKey = options.s3SecretAccessKey || env.S3_SECRET_ACCESS_KEY;
    const confirmToken = options.confirmPublish || env.AP_BANK_CONFIRM_PUBLISH;

    ensure(!options.targetFilesDir && !env.HOMEWORK_LOCAL_FILES_DIR, 'Cloud publish forbids HOMEWORK_LOCAL_FILES_DIR / local targetFilesDir');
    ensure(targetDbUrl && targetSchema && targetOwner, 'Cloud publish requires explicit TARGET_DATABASE_URL, TARGET_DB_SCHEMA, and TARGET_OWNER_ID');
    const tgtParsed = new URL(targetDbUrl);
    ensure(['postgres:', 'postgresql:'].includes(tgtParsed.protocol) && !tgtParsed.searchParams.has('hostaddr') &&
      !tgtParsed.searchParams.has('host') && !isLocalHostname(tgtParsed.hostname),
      'Cloud TARGET_DATABASE_URL must be a remote PostgreSQL host without host/hostaddr overrides');
    ensure(s3Endpoint && s3Bucket && s3AccessKeyId && s3SecretAccessKey, 'Cloud publish requires S3_ENDPOINT, S3_BUCKET, S3_ACCESS_KEY_ID, and S3_SECRET_ACCESS_KEY');
    const s3Url = new URL(s3Endpoint);
    ensure(s3Url.protocol === 'https:', 'Cloud S3_ENDPOINT must use HTTPS');

    const expectedConfirm = [tgtParsed.host, tgtParsed.pathname, targetSchema, targetOwner, s3Endpoint, s3Bucket].join('|');
    if (apply) {
      ensure(confirmToken === expectedConfirm, 'Cloud target not confirmed: set AP_BANK_CONFIRM_PUBLISH to exact host|db|schema|owner|s3Endpoint|s3Bucket');
    }

    target = {
      kind: 'cloud',
      dbUrl: targetDbUrl,
      redactedDbUrl: redactDbUrl(targetDbUrl),
      schema: targetSchema,
      owner: targetOwner,
      s3Endpoint,
      s3Bucket,
      s3Region,
      s3ForcePathStyle: env.S3_FORCE_PATH_STYLE !== 'false',
      s3Credentials: { accessKeyId: s3AccessKeyId, secretAccessKey: s3SecretAccessKey },
      confirmed: confirmToken === expectedConfirm,
    };
  }

  return {
    apply,
    mode,
    phases,
    courses,
    concurrency,
    verifySourceSha: options.verifySourceSha === true,
    baselineCsvPath: options.baselineCsvPath || '',
    source: {
      dbUrl: sourceDbUrl,
      redactedDbUrl: redactDbUrl(sourceDbUrl),
      schema: sourceSchema,
      owner: sourceOwner,
      filesDir: sourceFilesDir,
    },
    targetMode,
    target,
  };
}

function localBlobPath(dir, key) {
  return path.join(dir, Buffer.from(String(key)).toString('base64url'));
}

export function createBlobAdapter(target) {
  if (target.kind === 'local-rehearsal') {
    return {
      async put(key, bytes) {
        await fs.mkdir(target.filesDir, { recursive: true });
        await fs.writeFile(localBlobPath(target.filesDir, key), bytes, {flag:'wx'});
      },
      async readBytes(key) {
        const stream = createReadStream(localBlobPath(target.filesDir, key));
        return Buffer.from(await buffer(stream));
      },
    };
  }
  const s3 = new S3Client({
    maxAttempts: 5,
    requestHandler: {connectionTimeout: 15000, socketTimeout: 120000},
    region: target.s3Region,
    endpoint: target.s3Endpoint,
    forcePathStyle: target.s3ForcePathStyle,
    credentials: target.s3Credentials,
  });
  const Bucket = target.s3Bucket;
  return {
    async put(key, bytes, contentType) {
      await s3.send(new PutObjectCommand({ Bucket, Key: key, Body: bytes, ContentType: contentType, IfNoneMatch: "*" }));
    },
    async readBytes(key) {
      const out = await s3.send(new GetObjectCommand({ Bucket, Key: key }));
      return Buffer.from(await out.Body.transformToByteArray());
    },
    close(){s3.destroy();},
  };
}

// Files are immutable. On a failed or indeterminate commit retain staged blobs
// for exact-digest reuse. Never infer absence from a failed database read.
export async function stageVerifiedStream(adapter,key,bytes,mime,expected,existing=false){
  ensure(hash(bytes)===expected,'Source bytes changed during staging');
  let uploaded=false;
  for(let attempt=0;attempt<4;attempt++){
    try{
      if(!uploaded&&!existing){
        try{await adapter.put(key,bytes,mime);uploaded=true;}
        catch(e){
          if(e?.code!=='EEXIST'&&e?.$metadata?.httpStatusCode!==412)throw e;
        }
      }
      const read=await adapter.readBytes(key);
      ensure(read.length===bytes.length&&hash(read)===expected,'Immutable target digest conflict');
      return {uploaded,bytes:read.length};
    }catch(e){
      if(attempt===3||!(['ETIMEDOUT','ECONNRESET','ERR_STREAM_PREMATURE_CLOSE','EPIPE'].includes(e.code)
        ||['TimeoutError','AbortError'].includes(e.name)||[408,409,429,500,502,503,504].includes(e?.$metadata?.httpStatusCode)))throw e;
      await new Promise(resolve=>setTimeout(resolve,400*2**attempt));
    }
  }
}

function parseBaselineCsv(text) {
  const lines = text.trim().splitlines ? text.trim().splitlines() : text.trim().split(/\r?\n/);
  const header = lines[0].split(',');
  const map = new Map();
  for (const line of lines.slice(1)) {
    if (!line.trim()) continue;
    const cols = line.split(',');
    const row = Object.fromEntries(header.map((h, i) => [h, cols[i]]));
    map.set(row.course, row);
  }
  return map;
}

function remapEntityForTarget(sourceOwner, targetOwner, { units, sources, questions, files }) {
  const mapFid = fid => (fid ? deriveOwnedFileId(targetOwner, fid) : fid);
  const sameOwner = targetOwner === sourceOwner;

  const remappedUnits = units.map(u => ({
    ...u,
    owner: targetOwner,
    resources: Array.isArray(u.resources)
      ? u.resources.map(r => (r?.fileId ? { ...r, fileId: mapFid(r.fileId) } : r))
      : [],
  }));

  const remappedSources = sources.map(s => ({
    ...s,
    owner: targetOwner,
    ...(s.fileId ? { fileId: mapFid(s.fileId) } : {}),
    ...(s.answerFileId ? { answerFileId: mapFid(s.answerFileId) } : {}),
    ...(s.supplementFileId ? { supplementFileId: mapFid(s.supplementFileId) } : {}),
  }));

  const remappedQuestions = questions.map(q => {
    const next = structuredClone(q);
    next.owner = targetOwner;
    if (Array.isArray(q.questionImages)) next.questionImages = q.questionImages.map(mapFid);
    if (q.answerFileId) next.answerFileId = mapFid(q.answerFileId);
    if (q.supplementFileId) next.supplementFileId = mapFid(q.supplementFileId);
    if (Array.isArray(q.audioFileIds)) next.audioFileIds = q.audioFileIds.map(mapFid);
    if (Array.isArray(q.audioMeta)) next.audioMeta = q.audioMeta.map(m => ({ ...m, fileId: mapFid(m.fileId) }));
    if (q.languageTask?.track) next.languageTask = { ...q.languageTask, track: mapFid(q.languageTask.track) };

    if (!sameOwner && q.apBankPhase === 4) {
      const baseRefs = q.canonicalFileRefs || {
        questionImages: q.questionImages,
        ...(q.answerFileId ? { answerFileId: q.answerFileId } : {}),
        ...(q.audioFileIds?.length ? { audioFileIds: q.audioFileIds } : {}),
        ...(q.languageTask?.track ? { track: q.languageTask.track } : {}),
      };
      next.canonicalFileRefs = baseRefs;
    }
    return next;
  });

  const remappedFiles = new Map();
  for (const [origId, f] of files.entries()) {
    const newId = mapFid(origId);
    const nextFile = {
      ...f,
      id: newId,
      owner: targetOwner,
    };
    if (f.originalKey) {
      nextFile.originalKey = f.originalKey === origId ? newId : `${newId}/original`;
    }
    remappedFiles.set(newId, { origId, sourceRow: f, targetRow: nextFile });
  }

  return {
    units: remappedUnits,
    sources: remappedSources,
    questions: remappedQuestions,
    files: remappedFiles,
  };
}

async function loadAndVerifySourceSnapshot(cfg) {
  const { source, courses, mode, verifySourceSha, baselineCsvPath } = cfg;
  const db = createStore(source.dbUrl, source.schema);
  const client = await db.pool.connect();
  try {
    await client.query('BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY');

    const teacher = await db.getMany([source.owner], client, 'user');
    ensure(teacher[0]?.role === 'teacher' && !teacher[0].deletedAt, 'Source local teacher missing or inactive');

    const unitPattern = `^(${courses.join('|')})-unit-[1-9]\\d{0,2}$`;
    const unitsRes = await client.query(
      `SELECT id, data FROM ${db.table}
       WHERE kind='library-unit' AND data->>'owner'=$1 AND id ~ $2
       ORDER BY id COLLATE "C"`,
      [source.owner, unitPattern]
    );
    const sourcesRes = await client.query(
      `SELECT id, data FROM ${db.table}
       WHERE kind='library-source' AND data->>'owner'=$1 AND data->>'course'=ANY($2::text[])
         AND data->>'apBankPhase' IN ('1','2','3','4')
       ORDER BY id COLLATE "C"`,
      [source.owner, courses]
    );
    const questionsRes = await client.query(
      `SELECT id, data, encode(sha256(convert_to(data::text,'UTF8')),'hex') AS row_sha
       FROM ${db.table}
       WHERE kind='library-question' AND data->>'owner'=$1 AND data->>'course'=ANY($2::text[])
         AND data->>'apBankPhase' IN ('1','2','3','4')
       ORDER BY id COLLATE "C"`,
      [source.owner, courses]
    );

    const units = unitsRes.rows.map(r => r.data);
    const unitMap = new Map(units.map(u => [u.id, u]));
    const allSources = sourcesRes.rows.map(r => r.data);
    const allQuestions = questionsRes.rows.map(r => r.data);
    ensure(allQuestions.length > 0 && units.length > 0 && allSources.length > 0, 'No AP Bank records found for selected courses');

    // Optional frozen baseline CSV verification
    if (baselineCsvPath) {
      const csvText = await fs.readFile(baselineCsvPath, 'utf8');
      const expectedByCourse = parseBaselineCsv(csvText);
      const shasByCourse = new Map();
      for (const r of questionsRes.rows) {
        const c = r.data.course;
        if (!shasByCourse.has(c)) shasByCourse.set(c, []);
        shasByCourse.get(c).push(r.row_sha);
      }
      for (const c of courses) {
        const exp = expectedByCourse.get(c);
        ensure(exp, `Course ${c} missing from baseline CSV`);
        const digest = createHash('sha256').update((shasByCourse.get(c) || []).join('')).digest('hex');
        ensure(digest === exp.question_rows_sha256, `Source DB drift detected on course ${c} vs frozen baseline CSV`);
      }
    }

    // Filter questions according to mode ('full' vs 'ready-only')
    const byId = new Map(allQuestions.map(q => [q.id, q]));
    let selectedQuestions = allQuestions;
    if (mode === 'ready-only') {
      const keepIds = new Set(allQuestions.filter(q => q.status === 'ready' && !q.deletedAt).map(q => q.id));
      for (const qid of keepIds) {
        const q = byId.get(qid);
        if(q?.canonicalQuestionId){
        const linked=byId.get(q.canonicalQuestionId);
        ensure(linked?.status==='ready'&&!linked.deletedAt,'Canonical item unavailable for ready-only release');
        keepIds.add(linked.id);
      }
      }
      selectedQuestions = allQuestions.filter(q => keepIds.has(q.id));
    }

    const usedSourceIds = new Set(selectedQuestions.map(q => q.sourceId));
    const selectedSources = mode === 'ready-only'
      ? allSources.filter(s => usedSourceIds.has(s.id))
      : allSources;
    const sourceMap = new Map(selectedSources.map(s => [s.id, s]));

    // Validate every question, region, page boundary, and publishability contract
    const refFileIds = new Set();
    for (const u of units) {
      ensure(!GENERIC_UNIT_TITLE_RE.test(u.title || ''), `Unit ${u.id} still has placeholder title ${u.title}`);
      for (const r of u.resources || []) if (r?.fileId) refFileIds.add(r.fileId);
    }
    for (const s of selectedSources) {
      ensure(s.fileId, `Source ${s.id} missing fileId`);
      refFileIds.add(s.fileId);
      if (s.answerFileId) refFileIds.add(s.answerFileId);
      if (s.supplementFileId) refFileIds.add(s.supplementFileId);
    }

    let readyCount = 0;
    let pendingCount = 0;
    let archivedCount = 0;

    for (const q of selectedQuestions) {
      ensure(sourceMap.has(q.sourceId), `Question ${q.id} references missing source ${q.sourceId}`);
      if (q.deletedAt || q.status === 'archived') {
        archivedCount++;
      } else {
        ensure(unitMap.has(q.unitId), `Active question ${q.id} references missing unit ${q.unitId}`);
        if (q.status === 'ready') readyCount++;
        else pendingCount++;
      }
      if (q.canonicalQuestionId) {
        ensure(byId.has(q.canonicalQuestionId), `Question ${q.id} references missing canonicalQuestionId ${q.canonicalQuestionId}`);
      }
      const phase = Number(q.apBankPhase || COURSE_TO_PHASE.get(q.course));
      if (phase === 3 && !q.deletedAt) {
        for (const r of q.regions || []) ensure(phase3QuestionPage(q.sourceId, r.page), `Illegal Phase 3 page on ${q.id}: p.${r.page}`);
      }
      if (phase === 4 && !q.deletedAt) {
        verifyPhase4(q);
        for (const r of q.regions || []) ensure(phase4QuestionPage(q.sourceId, r.page), `Illegal Phase 4 page on ${q.id}: p.${r.page}`);
      }
      if (q.status === 'ready' && !q.deletedAt) {
        requirePublishable(q);
        validateSelection([q.id], [q]);
        const draftRow = bankDraftQuestion(q, unitMap.get(q.unitId));
        await validatePhaseOneSnapshot(db, client, [draftRow]);
      }
      for (const fid of q.questionImages || []) refFileIds.add(fid);
      for (const fid of q.audioFileIds || []) refFileIds.add(fid);
      if (q.answerFileId) refFileIds.add(q.answerFileId);
      if (q.supplementFileId) refFileIds.add(q.supplementFileId);
      if (q.languageTask?.track) refFileIds.add(q.languageTask.track);
      for(const m of q.audioMeta||[])ensure(q.audioFileIds?.includes(m.fileId),'Detached audio reference');
      if(q.languageTask?.track)ensure(q.audioFileIds?.includes(q.languageTask.track),'Unbound audio track');
    }

    const fileRows = await db.getMany([...refFileIds], client, 'file');
    const filesMap = new Map(fileRows.map(f => [f.id, f]));
    ensure(filesMap.size === refFileIds.size,
      `Missing referenced file records in source DB: expected ${refFileIds.size}, found ${filesMap.size}`);

    // Verify local disk presence (and optional full SHA-256 readback) for all referenced files
    let totalDisplayBytes = 0;
    let totalOriginalBytes = 0;
    const byPurpose = {};

    for (const [fid, f] of filesMap.entries()) {
      ensure(f.owner === source.owner, `Source file owner mismatch on ${fid}`);
      const dispPath = localBlobPath(source.filesDir, fid);
      const origKey = f.originalKey || (f.originalSize ? `${fid}/original` : fid);
      const origPath = localBlobPath(source.filesDir, origKey);
      const [dispStat, origStat] = await Promise.all([
        fs.stat(dispPath).catch(() => null),
        fs.stat(origPath).catch(() => null),
      ]);
      ensure(dispStat?.isFile(), `Missing local display blob for ${fid}`);
      ensure(origStat?.isFile(), `Missing local original blob for ${fid}`);
      totalDisplayBytes += dispStat.size;
      totalOriginalBytes += origStat.size;
      byPurpose[f.purpose] = (byPurpose[f.purpose] || 0) + 1;

      if (verifySourceSha) {
        const [dispBuf, origBuf] = await Promise.all([fs.readFile(dispPath), fs.readFile(origPath)]);
        if (f.originalHash) ensure(hash(origBuf) === f.originalHash, `Source originalHash mismatch on ${fid}`);
        const displayDigest=hash(dispBuf);
        if (f.sha256) ensure(displayDigest === f.sha256, 'Source display digest mismatch');
        ensure(f.size===dispStat.size && (f.originalSize??f.size)===origStat.size,'File size mismatch');
        if(!f.sha256 && f.mime==='application/pdf')ensure(displayDigest===hash(origBuf),'Unexpected modified PDF');
        f.sha256=displayDigest; f.originalHash??=hash(origBuf);
      }
    }

    await client.query('ROLLBACK');
    return {
      units,
      sources: selectedSources,
      questions: selectedQuestions,
      files: filesMap,
      stats: {
        coursesCount: courses.length,
        unitsCount: units.length,
        sourcesCount: selectedSources.length,
        questionsTotal: selectedQuestions.length,
        readyCount,
        pendingCount,
        archivedCount,
        referencedFilesCount: filesMap.size,
        filesByPurpose: byPurpose,
        totalDisplayBytes,
        totalOriginalBytes,
      },
    };
  } finally {
    await client.query('ROLLBACK').catch(() => {});
    client.release();
    await db.pool.end();
  }
}

async function writeBatchRows(db, client, kind, rows, locked) {
  for (let i = 0; i < rows.length; i += 100) {
    const part = rows.slice(i, i + 100);
    const res = await client.query(
      `INSERT INTO ${db.table} AS old(id, kind, data)
       SELECT obj->>'id', $1, obj FROM jsonb_array_elements($2::jsonb) obj
       ON CONFLICT(id) DO UPDATE SET data = excluded.data
       WHERE old.id=ANY($3::text[]) AND old.kind = excluded.kind AND old.data->>'owner' = excluded.data->>'owner'`,
      [kind, JSON.stringify(part), part.filter(row=>locked.has(row.id)).map(row=>row.id)]
    );
    ensure(res.rowCount === part.length, `Concurrent owner/kind conflict while writing ${kind}`);
  }
}

// First import: move all JSON over the network before taking classroom locks.
// pg_temp is session-private and drops on disconnect. Conflicts must abort,
// including IDs first created while objects were being verified.
async function prepareNewBank(client,rows,files) {
  const stamp=now();
  const counts=new Map();
  const questions=rows.questions.map(q=>{
    if(!q.deletedAt) counts.set(q.unitId,(counts.get(q.unitId)||0)+1);
    const version=Number(q.version||1);
    const record={...q,version,cloudSyncedVersion:version,cloudSyncedAt:stamp,updatedAt:stamp};
    record.cloudSyncHash=computeQuestionSyncDigest(record);
    if(record.apBankPhase===4)verifyPhase4(record);
    requirePublishable(record);
    return record;
  });
  const units=rows.units.map(u=>({...u,questionCount:counts.get(u.id)||0,createdAt:u.createdAt||stamp,updatedAt:stamp}));
  const sources=rows.sources.map(s=>({...s,createdAt:s.createdAt||stamp,updatedAt:stamp}));
  await client.query('CREATE TEMP TABLE ap_new_rows(id text PRIMARY KEY,kind text NOT NULL,data jsonb NOT NULL)');
  for(const [kind,batch] of [['file',files],['library-unit',units],['library-source',sources],['library-question',questions]]){
    for(let i=0;i<batch.length;i+=800){
      const part=batch.slice(i,i+800);
      const res=await client.query("INSERT INTO pg_temp.ap_new_rows SELECT obj->>'id',$1,obj FROM jsonb_array_elements($2::jsonb) obj",[kind,JSON.stringify(part)]);
      ensure(res.rowCount===part.length,'Incomplete staging');
    }
  }
}

async function insertNewBank(c,table,owner,expected,rows,streams){
  const result=await c.query(`INSERT INTO ${table}(id,kind,data)
    SELECT id,kind,data FROM pg_temp.ap_new_rows WHERE data->>'owner'=$1 ORDER BY id`,[owner]);
  ensure(result.rowCount===expected,'Incomplete insert');
  const {rows:[proof]}=await c.query(`WITH changed AS (
    SELECT id,kind,data FROM ${table} WHERE xmin=pg_current_xact_id()::text::xid
  ), unit_counts AS (
    SELECT data->>'unitId' AS unit,count(*)::int AS n FROM ${table}
      WHERE kind='library-question' AND data->>'owner'=$1 AND data->>'deletedAt' IS NULL GROUP BY 1
  ) SELECT pg_current_xact_id()::text AS xid,count(*)::int AS written,
    count(*) FILTER(WHERE a.kind='library-question' AND a.data->>'status'='ready')::int AS ready,
    count(*) FILTER(WHERE a.kind='library-unit' AND (a.data->>'questionCount')::int IS DISTINCT FROM coalesce(u.n,0))::int AS mismatches,
    bool_and(t.id IS NOT NULL AND a.kind=t.kind AND a.data=t.data) AS exact
    FROM changed a LEFT JOIN pg_temp.ap_new_rows t USING(id) LEFT JOIN unit_counts u ON a.id=u.unit`,[owner]);
  ensure(proof.written===expected&&proof.exact&&proof.mismatches===0&&proof.ready===rows.questions.length,'Unexpected transaction write set');
  return {transaction:proof,streams,uploadedNewFiles:rows.files.size,upsertedSources:rows.sources.length,
    upsertedQuestions:proof.ready,unchangedQuestions:0,protectedCloudQuestions:[],upsertedUnits:rows.units.length,
    protectedCloudUnits:[],historySnapshotsWritten:0,targetLiveTotals:{raw:proof.ready,ready:proof.ready,pending:0,archived:0}};
}

// Private Railway databases have no public endpoint. Keep the remote identity
// and confirmation tuple intact. Only the transport connects to an SSH forward.
export function targetTransport(target, env=process.env) {
  if (target.kind!=='cloud'||!env.AP_BANK_SSH_PORT) return [target.dbUrl,target.schema];
  const url=new URL(target.dbUrl);
  const port=Number(env.AP_BANK_SSH_PORT);
  ensure(url.hostname.endsWith('.railway.internal') && !url.search &&
    Number.isInteger(port) && port>=1024 && port<=65535 && port!==55439,
    'Invalid Railway forwarding destination');
  const cert=env.AP_BANK_TARGET_CERT;
  const fingerprint=env.AP_BANK_TARGET_FINGERPRINT;
  ensure(cert&&/^(?:[0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(fingerprint),'Pinned database TLS required');
  url.hostname='127.0.0.1';
  url.port=String(port);
  return [url.href,target.schema,{HOMEWORK_DB_TLS_CERT:cert,HOMEWORK_DB_TLS_FINGERPRINT:fingerprint}];
}

export async function publishVerifiedBankToCloud(options = {}) {
  const cfg = resolvePublishConfig(options);
  if(cfg.targetMode==='cloud'){
    ensure(cfg.source.dbUrl===DEFAULT_SOURCE_DB_URL&&cfg.source.schema===DEFAULT_SOURCE_SCHEMA&&cfg.source.owner===LOCAL_REVIEW_OWNER,'Non-authoritative source');
    ensure(cfg.baselineCsvPath&&hash(await fs.readFile(cfg.baselineCsvPath))==='04e66d54b7e6d13a9df5183b3ba2c8a58f4c1ea8519cbba7fdc182cb23bea8a9','Frozen baseline required');
    cfg.verifySourceSha=true;
  }
  const srcSnapshot = await loadAndVerifySourceSnapshot(cfg);

  if (!cfg.target) {
    return {
      apply: false,
      targetMode: 'preflight-only',
      mode: cfg.mode,
      courses: cfg.courses,
      source: {
        db: cfg.source.redactedDbUrl,
        schema: cfg.source.schema,
        owner: cfg.source.owner,
      },
      sourceStats: srcSnapshot.stats,
    };
  }

  const remapped = remapEntityForTarget(cfg.source.owner, cfg.target.owner, srcSnapshot);
  const expectedKinds = new Map();
  for (const u of remapped.units) expectedKinds.set(u.id, 'library-unit');
  for (const s of remapped.sources) expectedKinds.set(s.id, 'library-source');
  for (const q of remapped.questions) expectedKinds.set(q.id, 'library-question');
  for (const fid of remapped.files.keys()) expectedKinds.set(fid, 'file');

  // Verify remapped ready questions still satisfy all runtime contracts (incl. Phase 4 owner remap!)
  const remappedUnitMap = new Map(remapped.units.map(u => [u.id, u]));
  for (const q of remapped.questions) {
    if (q.apBankPhase === 4 && !q.deletedAt) verifyPhase4(q);
    if (q.status === 'ready' && !q.deletedAt) {
      requirePublishable(q);
      validateSelection([q.id], [q]);
      bankDraftQuestion(q, remappedUnitMap.get(q.unitId));
    }
  }

  const targetDb = createStore(...targetTransport(cfg.target,options.env));
  const blobStore = createBlobAdapter(cfg.target);
  ensure(expectedKinds.size===remapped.units.length+remapped.sources.length+remapped.questions.length+remapped.files.size,'Duplicate IDs in publish set');
  const streams={uploaded:0,uploadedBytes:0,verified:0,verifiedBytes:0};
  let lockClient, heartbeat, lostLock=false;

  try {
    lockClient = await targetDb.pool.connect();
    lockClient.on('error',()=>{lostLock=true;});
    if (cfg.apply) {
      const lockRes = await lockClient.query(
        'SELECT pg_try_advisory_lock(hashtext($1)) AS ok',
        [`ap-bank-cloud-publish:${cfg.target.schema}`]
      );
      ensure(lockRes.rows[0]?.ok, 'Another AP Bank cloud publish is currently active on target schema');
    }

    if(!cfg.apply)await lockClient.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');
    // Check target teacher & pre-scan target IDs for cross-owner or kind conflicts
    const targetTeacher = await targetDb.getMany([cfg.target.owner], lockClient, 'user');
    ensure(targetTeacher[0]?.role === 'teacher' && !targetTeacher[0].deletedAt,
      `Target teacher ${cfg.target.owner} missing, inactive, or not a teacher in target schema`);

    const allTargetIds = [...expectedKinds.keys()];
    const existingMap = new Map();
    for (let i = 0; i < allTargetIds.length; i += 2000) {
      const slice = allTargetIds.slice(i, i + 2000);
      const res = await lockClient.query(
        `SELECT id, kind, data FROM ${targetDb.table} WHERE id = ANY($1::text[])`,
        [slice]
      );
      for (const row of res.rows) {
        ensure(row.kind === expectedKinds.get(row.id) && row.data?.owner === cfg.target.owner,
          `Target ownership or kind conflict on ${row.id} (expected ${expectedKinds.get(row.id)} owned by ${cfg.target.owner})`);
        existingMap.set(row.id, row.data);
      }
    }

    for(const [fid,{targetRow:f}] of remapped.files){
      const old=existingMap.get(fid);
      if(old)ensure(old.originalHash===f.originalHash&&old.sha256===f.sha256&&old.mime===f.mime&&old.size===f.size&&old.purpose===f.purpose&&
        old.originalKey===f.originalKey&&old.originalSize===f.originalSize,'Existing file metadata conflict');
    }
    if(cfg.targetMode==='cloud'){
      for(const u of remapped.units){
        const old=existingMap.get(u.id);
        if(old)ensure(old.course===u.course,'Existing unit course conflict');
      }
      for(const q of remapped.questions){
        const old=existingMap.get(q.id);
        if(old)ensure(!isCloudProtectedQuestion(old)&&old.cloudSyncHash===computeQuestionSyncDigest(q),'Existing question differs. Resolve separately.');
      }
      for(const s of remapped.sources){
        const old=existingMap.get(s.id);
        if(old)ensure(computeQuestionSyncDigest(old)===computeQuestionSyncDigest(s),'Existing source differs. Resolve separately.');
      }
    }
    if (!cfg.apply) {
      let existingQuestions = 0;
      let protectedQuestions = 0;
      let existingFiles = 0;
      for (const q of remapped.questions) {
        const old = existingMap.get(q.id);
        if (old) {
          existingQuestions++;
          if (isCloudProtectedQuestion(old)) protectedQuestions++;
        }
      }
      for (const fid of remapped.files.keys()) {
        if (existingMap.has(fid)) existingFiles++;
      }
      return {
        apply: false,
        targetMode: cfg.targetMode,
        mode: cfg.mode,
        courses: cfg.courses,
        source: { db: cfg.source.redactedDbUrl, schema: cfg.source.schema, owner: cfg.source.owner },
        target: { db: cfg.target.redactedDbUrl, schema: cfg.target.schema, owner: cfg.target.owner },
        sourceStats: srcSnapshot.stats,
        targetPreflight: {
          teacherVerified: true,
          ownerConflicts: 0,
          existingUnitsCount: remapped.units.filter(u=>existingMap.has(u.id)).length,
          existingSourcesCount: remapped.sources.filter(s=>existingMap.has(s.id)).length,
          existingFilesCount: existingFiles,
          filesToUploadCount: remapped.files.size - existingFiles,
          existingQuestionsCount: existingQuestions,
          protectedCloudQuestionsCount: protectedQuestions,
        },
      };
    }

    // Stage missing file blobs to target storage with bounded concurrency & dual-stream readback SHA-256 verification
    const filesToStage = [];
    const fileRowsToUpsert = [];

    for (const entry of remapped.files.values()) filesToStage.push(entry);
    async function stageOneFile({origId,sourceRow,targetRow}){
      const exists=existingMap.has(targetRow.id);
      const srcKey=sourceRow.originalKey||(sourceRow.originalSize?origId+'/original':origId);
      const dstKey=targetRow.originalKey||(targetRow.originalSize?targetRow.id+'/original':targetRow.id);
      const tasks=[[origId,targetRow.id,targetRow.mime,targetRow.sha256]];
      if(dstKey!==targetRow.id)tasks.push([srcKey,dstKey,targetRow.originalMime||targetRow.mime,targetRow.originalHash]);
      for(const [from,to,mime,digest] of tasks){
        const buf=await fs.readFile(localBlobPath(cfg.source.filesDir,from));
        const outcome=await stageVerifiedStream(blobStore,to,buf,mime,digest||hash(buf),exists);
        if(outcome.uploaded){streams.uploaded++;streams.uploadedBytes+=outcome.bytes;}
        streams.verified++;streams.verifiedBytes+=outcome.bytes;
      }
      if(!exists)fileRowsToUpsert.push(targetRow);
    }
    filesToStage.sort((a,b)=>b.targetRow.size-a.targetRow.size);
    let index=0,failed;
    heartbeat=setInterval(()=>lockClient.query('SELECT 1').catch(()=>{lostLock=true;}),15000);
    async function worker(){
      while(!lostLock&&!failed&&index<filesToStage.length){
        const entry=filesToStage[index++];
        try{
          await stageOneFile(entry);
          if(options.progress&&streams.verified%200===0)options.progress({...streams});
        }catch(error){failed=error;}
      }
    }
    await Promise.all(Array.from({length:cfg.concurrency},worker));
    clearInterval(heartbeat);
    if(failed)throw failed;
    ensure(!lostLock,'Publisher advisory lock connection lost');
    const fresh=existingMap.size===0&&cfg.mode==='ready-only';
    if(fresh)await prepareNewBank(lockClient,remapped,fileRowsToUpsert);
    // Short atomic transaction for database switch
    const txStart = performance.now();
    // Keep the transaction on the session holding the publisher lock.
    const writeLocked = async c => {
      // Lock existing target rows in deterministic order
      const currentMap = new Map();
      await c.query("SET LOCAL lock_timeout='4s'");
      const teacher=await c.query("SELECT data FROM "+targetDb.table+" WHERE id=$1 AND kind='user' FOR SHARE",[cfg.target.owner]);
      ensure(teacher.rows[0]?.data.role==='teacher'&&!teacher.rows[0].data.deletedAt,'Teacher changed during transfer');
      if(fresh)return insertNewBank(c,targetDb.table,cfg.target.owner,expectedKinds.size,remapped,streams);
      const nonFileIds = [...expectedKinds.keys()].sort();
      for (let i = 0; i < nonFileIds.length; i += 2000) {
        const part = nonFileIds.slice(i, i + 2000);
        const res = await c.query(
          `SELECT id, kind, data FROM ${targetDb.table} WHERE id = ANY($1::text[]) ORDER BY id FOR UPDATE`,
          [part]
        );
        for (const row of res.rows) {
          ensure(row.kind === expectedKinds.get(row.id) && row.data?.owner === cfg.target.owner,
            `Concurrent ownership conflict during commit on ${row.id}`);
          currentMap.set(row.id, row.data);
        }
      }

      ensure(currentMap.size===existingMap.size,'Concurrent record addition or removal during upload');
      for(const [id,data] of currentMap)ensure(JSON.stringify(data)===JSON.stringify(existingMap.get(id)),'Record changed during upload');
      const stamp = now();
      const questionsToWrite = [];
      const historyToWrite = [];
      const protectedIds = [];
      let unchangedCount = 0;

      for (const q of remapped.questions) {
        const syncDigest = computeQuestionSyncDigest(q);
        const old = currentMap.get(q.id);
        if (old) {
          ensure(old.sourceId === q.sourceId && old.course === q.course, `Question course/source conflict on ${q.id}`);
          if (isCloudProtectedQuestion(old)) {
            protectedIds.push(q.id);
            continue;
          }
          if (old.cloudSyncHash === syncDigest) {
            unchangedCount++;
            continue;
          }
          historyToWrite.push({
            id: `${q.id}:prior-cloud-sync:${hash(stamp + q.id)}`,
            owner: cfg.target.owner,
            questionId: q.id,
            snapshot: old,
            at: stamp,
            actor: 'ap-bank-cloud-publisher',
          });
        }
        const nextVersion = old ? Math.max(Number(old.version || 1) + 1, Number(q.version || 1)) : Number(q.version || 1);
        if(q.apBankPhase===4)ensure(nextVersion===q.version,'Unreviewed version bump');
        const record = {
          ...q,
          version: nextVersion,
          cloudSyncedVersion: nextVersion,
          cloudSyncedAt: stamp,
          updatedAt: stamp,
        };
        record.cloudSyncHash = computeQuestionSyncDigest(record);
        questionsToWrite.push(record);
      }

      const sourcesToWrite = [];
      for (const s of remapped.sources) {
        const old = currentMap.get(s.id);
        if (old) {
          ensure(old.course === s.course, `Source course conflict on ${s.id}`);
          const merged = {
            ...old,
            ...s,
            title: old.title || s.title,
            createdAt: old.createdAt || s.createdAt || stamp,
            updatedAt: old.updatedAt || stamp,
          };
          if (JSON.stringify(canonicalJson(old)) === JSON.stringify(canonicalJson(merged))) continue;
          sourcesToWrite.push({ ...merged, updatedAt: stamp });
        } else {
          sourcesToWrite.push({ ...s, createdAt: s.createdAt || stamp, updatedAt: stamp });
        }
      }

      await writeBatchRows(targetDb, c, 'file', fileRowsToUpsert,currentMap);
      await writeBatchRows(targetDb, c, 'library-question-history', historyToWrite,currentMap);
      await writeBatchRows(targetDb, c, 'library-source', sourcesToWrite,currentMap);
      await writeBatchRows(targetDb, c, 'library-question', questionsToWrite,currentMap);

      // Recompute live unit counts directly from non-deleted target records and protect custom cloud unit titles/resources
      const unitIds = remapped.units.map(u => u.id);
      const countRes = await c.query(
        `SELECT data->>'unitId' AS unit_id, count(*)::int AS n
         FROM ${targetDb.table}
         WHERE kind='library-question' AND data->>'owner'=$1 AND data->>'unitId'=ANY($2::text[]) AND data->>'deletedAt' IS NULL
         GROUP BY 1`,
        [cfg.target.owner, unitIds]
      );
      const liveCounts = new Map(countRes.rows.map(r => [r.unit_id, r.n]));
      const unitsToWrite = [];
      const protectedUnitIds = [];

      for (const u of remapped.units) {
        const old = currentMap.get(u.id);
        const liveCount = liveCounts.get(u.id) || 0;
        if (old) {
          const customTitle = old.title && !GENERIC_UNIT_TITLE_RE.test(old.title) && old.title !== u.title;
          if (customTitle) protectedUnitIds.push(u.id);
          const nextTitle = customTitle ? old.title : u.title;
          const nextTopics = (Array.isArray(old.topics) && old.topics.length && cfg.targetMode==='cloud') || Array.isArray(old.topics) && old.topics.length >= u.topics.length &&
            old.topics.some(t => t?.title && !/^Topic\s+\d+\.\d+$/.test(t.title) && !u.topics.some(ut => ut.id === t.id && ut.title === t.title))
            ? old.topics
            : u.topics;
          const nextResources = Array.isArray(old.resources) && old.resources.length > 0 ? old.resources : u.resources;
          if (old.title === nextTitle && Number(old.questionCount || 0) === liveCount &&
              JSON.stringify(old.topics) === JSON.stringify(nextTopics) &&
              JSON.stringify(old.resources || []) === JSON.stringify(nextResources || [])) {
            continue;
          }
          unitsToWrite.push({
            ...u,
            ...old,
            title: nextTitle,
            topics: nextTopics,
            resources: nextResources,
            questionCount: liveCount,
            updatedAt: stamp,
          });
        } else {
          unitsToWrite.push({
            ...u,
            questionCount: liveCount,
            createdAt: u.createdAt || stamp,
            updatedAt: stamp,
          });
        }
      }

      await writeBatchRows(targetDb, c, 'library-unit', unitsToWrite,currentMap);

      // Post-write in-transaction verification on committed target state
      const verifyRes = await c.query(
        `SELECT data FROM ${targetDb.table}
         WHERE kind='library-question' AND data->>'owner'=$1 AND data->>'course'=ANY($2::text[])
           AND data->>'apBankPhase' IN ('1','2','3','4')`,
        [cfg.target.owner, cfg.courses]
      );
      let liveReady = 0;
      let livePending = 0;
      let liveArchived = 0;
      for (const { data: lq } of verifyRes.rows) {
        if (lq.deletedAt || lq.status === 'archived') {
          liveArchived++;
          continue;
        }
        if (lq.apBankPhase === 4 && !isCloudProtectedQuestion(lq)) verifyPhase4(lq);
        if (lq.status === 'ready') {
          requirePublishable(lq);
          liveReady++;
        } else {
          livePending++;
        }
      }

      return {
        txWriteMs: Math.round(performance.now() - txStart),
        streams,uploadedNewFiles: fileRowsToUpsert.length,
        upsertedSources: sourcesToWrite.length,
        upsertedQuestions: questionsToWrite.length,
        unchangedQuestions: unchangedCount,
        protectedCloudQuestions: protectedIds,
        upsertedUnits: unitsToWrite.length,
        protectedCloudUnits: protectedUnitIds,
        historySnapshotsWritten: historyToWrite.length,
        targetLiveTotals: {
          raw: verifyRes.rows.length,
          ready: liveReady,
          pending: livePending,
          archived: liveArchived,
        },
      };
    };
    await lockClient.query('BEGIN');
    let txReport;
    try {
      await lockClient.query("SET LOCAL lock_timeout='4s'");
      await lockClient.query('SELECT pg_advisory_xact_lock_shared(hashtext($1))',[cfg.target.schema]);
      txReport=await writeLocked(lockClient);
      await lockClient.query('COMMIT');
      txReport.txWriteMs=Math.round(performance.now()-txStart);
    } catch(error) {
      await lockClient.query('ROLLBACK').catch(()=>{});
      throw error;
    }

    return {
      apply: true,
      targetMode: cfg.targetMode,
      mode: cfg.mode,
      courses: cfg.courses,
      source: { db: cfg.source.redactedDbUrl, schema: cfg.source.schema, owner: cfg.source.owner },
      target: { db: cfg.target.redactedDbUrl, schema: cfg.target.schema, owner: cfg.target.owner },
      sourceStats: srcSnapshot.stats,
      publishResult: txReport,
    };
  } finally {
    clearInterval(heartbeat);
    blobStore.close?.();
    if(!cfg.apply&&lockClient)await lockClient.query('ROLLBACK').catch(()=>{});
    if (cfg.apply && lockClient) {
      await lockClient.query('SELECT pg_advisory_unlock(hashtext($1))', [`ap-bank-cloud-publish:${cfg.target.schema}`]).catch(() => {});
    }
    lockClient?.release();
    await targetDb.pool.end();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const opts = {};
  for (const arg of process.argv.slice(2)) {
    if (arg === '--apply') { opts.apply = true; continue; }
    if (arg === '--dry-run') { opts.apply = false; continue; }
    if (arg === '--verify-source-sha') { opts.verifySourceSha = true; continue; }
    const m = arg.match(/^--(target|mode|phases|courses|concurrency|target-db-url|target-schema|target-owner|target-files-dir|baseline-csv)=(.+)$/);
    ensure(m,'Unknown or malformed CLI flag');
    const [, key, val] = m;
    if (key === 'target') opts.targetMode = val;
    else if (key === 'baseline-csv') opts.baselineCsvPath = val;
    else opts[key.replace(/-(.)/g, (_, ch) => ch.toUpperCase())] = val;
  }
  try{
    if(opts.apply)opts.progress=s=>console.error('verified',s.verified,s.verifiedBytes);
    const report=await publishVerifiedBankToCloud(opts);
    console.log(JSON.stringify(report,null,2));
  }catch{
    console.error('Publish gate failed. No automatic deletion. Verify committed state before retry.');
    process.exitCode=1;
  }
}
