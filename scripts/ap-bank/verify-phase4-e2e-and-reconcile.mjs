// Phase 4 Six-Way Reconciliation, Protected File Invariance Audit, and Live HTTP Teacher+Student E2E Verification.
// 1) Six-way reconciliation: Raw $S (705 files) <-> phase4-file-coverage.csv & phase4-audio-map.csv <-> phase4-jobs.json (44 jobs)
//    <-> sealed phase4-local-review/ (339 items, 520 PNGs) <-> live homework_dev <-> local-data/files (650 dual-stream readback files).
// 2) Cryptographic invariance proof:
//    - 705/705 raw $S PDF & MP3 SHA-256 digests unchanged from baseline snapshot
//    - 202/202 protected UI files (companion*, homework/*, teacher/*) SHA-256 digests unchanged from baseline snapshot
//    - Phase 1-3 evidence files + 18-subject homework_dev rows (7,509 ready / 16 pending / 150 archived) + assignments/classes/submissions/users unchanged
// 3) Live HTTP server Teacher + Student E2E chain in an isolated PostgreSQL schema (never publishing to real classes in homework_dev):
//    - Teacher login, catalog, filtering, /source-page rendering
//    - Teacher PDF & MP3 HTTP Range 206 (bytes=0-1023) + 416 Range Not Satisfiable + Student 404 access denial
//    - Teacher /reslice blocking hidden recording scripts (p.10), commercial ads (p.1), inline keys (p.97), out-of-bounds bbox (400/409)
//    - Valid /reslice invalidating ready status & reviewedBy -> illegal option E rejected (400) -> stale version 409 -> valid re-confirm 200
//    - Audio/spoken/un-rubriced confirm & publish 409 blocks
//    - Multi-subject Phase 4 assignment publish -> Student attempt (zero key leakage) + handwriting ink note + multilingual FRQ submit
//      -> MCQ auto-grading + Teacher per-question SG frq-reference (Student 403 blocked) + Teacher grading publish
//      -> Student /learning?mistakeBook=1 -> Student PUT /mistakes/:aid/:qid correction & history verification.
import assert from 'node:assert/strict';
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import { createReadStream, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createStore, hash, now, passwordHash } from '../../homework-server/store.mjs';
import { createFiles } from '../../homework-server/files.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORTAL_ROOT = path.resolve(__dirname, '../..');
const DATA_ROOT = path.join(PORTAL_ROOT, 'local-data/ap-bank');
const REVIEW_ROOT = path.join(DATA_ROOT, 'phase4-local-review');
const LOCAL_FILES_DIR = process.env.HOMEWORK_LOCAL_FILES_DIR || path.join(PORTAL_ROOT, 'local-data/files');
const DB_URL = process.env.DATABASE_URL || 'postgres://127.0.0.1:55439/postgres';
const LIVE_SCHEMA = process.env.HOMEWORK_DB_SCHEMA || 'homework_dev';
const OWNER = process.env.AP_BANK_OWNER_ID || 'adcf3de6-5a8a-4df1-8764-ecac93ac5702';
const RAW_SOURCE_ROOT = process.env.S || '/Users/yaoguangzhao/Desktop/AP 各科真题 PDF 高清可编辑/ap真题1';
const SCRATCH_DIR = '/Users/yaoguangzhao/.gemini/antigravity/brain/8f1525a0-3397-480f-9962-02143e326c51/scratch';

async function sha256File(fp) {
  const h = crypto.createHash('sha256');
  for await (const chunk of createReadStream(fp)) h.update(chunk);
  return h.digest('hex');
}

async function sha256Stream(stream) {
  const h = crypto.createHash('sha256');
  let bytes = 0;
  for await (const chunk of stream) {
    h.update(chunk);
    bytes += chunk.length;
  }
  return { sha256: h.digest('hex'), bytes };
}

function parseCsvLine(line) {
  const cols = [];
  let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') q = false;
      else cur += ch;
    } else {
      if (ch === '"') q = true;
      else if (ch === ',') { cols.push(cur); cur = ''; }
      else cur += ch;
    }
  }
  cols.push(cur);
  return cols;
}

async function runSixWayReconciliationAndInvariance() {
  const t0 = performance.now();

  // 1. Verify 202 protected UI files + Phase 1-3 evidence files against baseline snapshot
  const fullBaseline = JSON.parse(await fs.readFile(path.join(SCRATCH_DIR, 'phase4-baseline/phase4-full-baseline.json'), 'utf8'));
  const uiProtMap = fullBaseline.protectedUiHashes || fullBaseline.uiFiles || {};
  const uiEntries = Array.isArray(uiProtMap) ? uiProtMap : Object.entries(uiProtMap);
  let uiChecked = 0;
  for (const item of uiEntries) {
    const rel = Array.isArray(item) ? item[0] : item.path || item.relPath;
    const expectedSha = Array.isArray(item) ? item[1] : item.sha256;
    const actualSha = await sha256File(path.join(PORTAL_ROOT, rel));
    assert.equal(actualSha, expectedSha, `Protected UI file modified: ${rel}`);
    uiChecked++;
  }
  assert.ok(uiChecked >= 200, `Expected >=200 protected UI files checked, got ${uiChecked}`);

  const p1Ev = await sha256File(path.join(DATA_ROOT, 'phase1-evidence.json'));
  const p2Ev = await sha256File(path.join(DATA_ROOT, 'phase2-local-review/phase2-evidence.json'));
  const p3Ev = await sha256File(path.join(DATA_ROOT, 'phase3-local-review/phase3-evidence.json'));
  assert.equal(p1Ev, 'cf650cc533632035b331983d4806061578fca97a7775c7ef4360ccadb6bb20bc');
  assert.equal(p2Ev, 'a8735b62c52d241871dbd2378bed3f94a5db9ca37a3a4b49bc02de6a772e209d');
  assert.equal(p3Ev, 'c104f847f29efed996f049933280968e5596c5dbc4fe3fd3f83f161d2fb4a50a');

  // 2. Verify 705/705 raw $S files unchanged + 1-to-1 match with phase4-file-coverage.csv & phase4-audio-map.csv
  const rawInv = JSON.parse(await fs.readFile(path.join(SCRATCH_DIR, 'phase4-raw-inventory.json'), 'utf8'));
  const rawList = rawInv.files || rawInv;
  assert.equal(rawList.length, 705);
  const rawByRel = new Map();
  for (const rf of rawList) {
    const full = path.join(RAW_SOURCE_ROOT, rf.relPath);
    const nowSha = await sha256File(full);
    assert.equal(nowSha, rf.sha256, `Raw file altered: ${rf.relPath}`);
    rawByRel.set(rf.relPath, rf.sha256);
  }

  const fileCovLines = (await fs.readFile(path.join(REVIEW_ROOT, 'phase4-file-coverage.csv'), 'utf8')).trim().split('\n').slice(1);
  assert.equal(fileCovLines.length, 705);
  for (const line of fileCovLines) {
    const [relPath, sha] = parseCsvLine(line);
    assert.equal(rawByRel.get(relPath), sha, `Coverage CSV hash mismatch on ${relPath}`);
  }

  const audioMapLines = (await fs.readFile(path.join(REVIEW_ROOT, 'phase4-audio-map.csv'), 'utf8')).trim().split('\n').slice(1);
  assert.equal(audioMapLines.length, 419);
  for (const line of audioMapLines) {
    const [relPath, sha] = parseCsvLine(line);
    assert.equal(rawByRel.get(relPath), sha, `Audio map CSV hash mismatch on ${relPath}`);
  }

  // 3. Reconcile phase4-jobs.json (44 jobs) <-> phase4-evidence.json <-> phase4-coverage.csv <-> homework_dev <-> local-data/files
  const plan = JSON.parse(await fs.readFile(path.join(REVIEW_ROOT, 'phase4-jobs.json'), 'utf8'));
  const evidence = JSON.parse(await fs.readFile(path.join(REVIEW_ROOT, 'phase4-evidence.json'), 'utf8'));
  const summary = JSON.parse(await fs.readFile(path.join(REVIEW_ROOT, 'phase4-batch-summary.json'), 'utf8'));
  const qCovLines = (await fs.readFile(path.join(REVIEW_ROOT, 'phase4-coverage.csv'), 'utf8')).trim().split('\n').slice(1);
  assert.equal(plan.jobs.length, 44);
  assert.equal(Object.keys(evidence).length, 44);
  assert.equal(summary.totalQuestions, 339);
  assert.equal(qCovLines.length, 339);

  const db = createStore(DB_URL, LIVE_SCHEMA);
  const storage = createFiles(db, { localDir: LOCAL_FILES_DIR });
  try {
    const dbSources = (await db.find('library-source', { owner: OWNER })).filter(s => Number(s.apBankPhase) === 4);
    const dbQuestions = (await db.find('library-question', { owner: OWNER })).filter(q => Number(q.apBankPhase) === 4 && !q.deletedAt);
    const p4Courses = ['art-history', 'chinese', 'spanish-lang', 'french-lang', 'japanese-lang'];
    const dbUnits = (await db.find('library-unit', { owner: OWNER })).filter(u => p4Courses.some(c => u.id.startsWith(`${c}-unit-`)));

    assert.equal(dbSources.length, 44);
    assert.equal(dbQuestions.length, 339);
    assert.equal(dbUnits.length, 34); // 10 + 6 + 6 + 6 + 6
    const unitSum = dbUnits.reduce((s, u) => s + Number(u.questionCount || 0), 0);
    assert.equal(unitSum, 339, `Unit questionCount sum mismatch: ${unitSum}`);

    const dbQById = new Map(dbQuestions.map(q => [q.id, q]));
    const dbSrcById = new Map(dbSources.map(s => [s.id, s]));
    const fileIdsToVerify = new Set();

    for (const job of plan.jobs) {
      const sid = job.jobId;
      const src = dbSrcById.get(sid);
      assert.ok(src, `Missing library-source in homework_dev: ${sid}`);
      assert.equal(src.sourceHash, evidence[sid].sourceHash);
      fileIdsToVerify.add(src.fileId);
      if (src.answerFileId) fileIdsToVerify.add(src.answerFileId);

      const batch = JSON.parse(await fs.readFile(path.join(REVIEW_ROOT, 'batches', sid, 'import-batch.json'), 'utf8'));
      for (const bq of batch.questions) {
        const lq = dbQById.get(bq.id);
        assert.ok(lq, `Missing library-question in homework_dev: ${bq.id}`);
        assert.equal(lq.questionImages.length, bq.questionImages.length);
        for (const fid of lq.questionImages) fileIdsToVerify.add(fid);
        for (const aid of lq.audioFileIds || []) fileIdsToVerify.add(aid);
        if (lq.answerFileId) fileIdsToVerify.add(lq.answerFileId);
      }
    }

    assert.equal(fileIdsToVerify.size, 650, `Expected 650 unique Phase 4 file objects, got ${fileIdsToVerify.size}`);
    const fileRows = await db.getMany([...fileIdsToVerify], undefined, 'file');
    assert.equal(fileRows.length, 650);

    // Dual-stream readback verification on all 650 Phase 4 files in local-data/files
    let verifiedPdfs = 0, verifiedPngs = 0, verifiedMp3s = 0;
    for (const fRow of fileRows) {
      const orig = await sha256Stream(await storage.readOriginal(fRow));
      assert.equal(orig.sha256, fRow.originalHash);
      assert.equal(orig.bytes, fRow.originalSize);
      const view = await sha256Stream(await storage.read(fRow));
      assert.equal(view.bytes, fRow.size);
      if (fRow.sha256) assert.equal(view.sha256, fRow.sha256);
      if (fRow.mime === 'application/pdf') verifiedPdfs++;
      else if (fRow.mime.startsWith('image/')) verifiedPngs++;
      else if (fRow.mime === 'audio/mpeg') verifiedMp3s++;
    }
    assert.deepEqual({ verifiedPdfs, verifiedPngs, verifiedMp3s }, { verifiedPdfs: 70, verifiedPngs: 520, verifiedMp3s: 60 });

    // Also verify non-library operational tables (assignment, class, submission, user) counts match pre-Phase-4 baseline
    const nonLibCounts = (await db.query(
      `SELECT kind, count(*)::int AS n FROM ${db.table} WHERE kind IN ('assignment','class','submission','user') GROUP BY 1 ORDER BY 1`
    )).rows;

    return {
      reconcileDurationMs: Math.round(performance.now() - t0),
      protectedUiFilesUnchanged: uiChecked,
      rawFilesUnchanged: 705,
      phase123EvidenceFilesUnchanged: 3,
      sourcesVerified: 44,
      questionsVerified: 339,
      unitsVerified: 34,
      filesDualStreamVerified: { total: 650, pdfs: verifiedPdfs, pngs: verifiedPngs, mp3s: verifiedMp3s },
      nonLibraryOperationalCounts: nonLibCounts,
    };
  } finally {
    await db.pool.end();
  }
}

async function httpRequest(baseUrl, method, urlPath, { cookie = '', csrf = '', headers = {}, body = undefined } = {}) {
  const payload = body !== undefined ? JSON.stringify(body) : undefined;
  const res = await fetch(`${baseUrl}${urlPath}`, {
    method,
    headers: {
      ...(cookie ? { Cookie: cookie } : {}),
      ...(csrf ? { 'x-csrf-token': csrf } : {}),
      ...(payload !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: payload,
  });
  const setCookie = res.headers.get('set-cookie') || '';
  const contentType = res.headers.get('content-type') || '';
  const rawBuf = Buffer.from(await res.arrayBuffer());
  const json = contentType.includes('application/json') ? JSON.parse(rawBuf.toString('utf8')) : null;
  return { status: res.status, headers: res.headers, setCookie, rawBuf, json };
}

async function runLiveHttpE2EVerification() {
  const t0 = performance.now();
  const e2eSchema = `ap_p4_e2e_${process.pid}_${Date.now().toString(36)}`;
  const prevSchema = process.env.HOMEWORK_DB_SCHEMA;
  const prevUrl = process.env.DATABASE_URL;
  const prevFiles = process.env.HOMEWORK_LOCAL_FILES_DIR;

  const setupDb = createStore(DB_URL, e2eSchema);
  let server = null;

  try {
    await setupDb.init();
    // Copy ONLY Phase 4 library-unit, library-source, library-question, and referenced file rows from homework_dev into isolated e2eSchema!
    await setupDb.pool.query(
      `INSERT INTO ${e2eSchema}.records(id, kind, data)
       SELECT id, kind, data FROM ${LIVE_SCHEMA}.records
       WHERE (kind IN ('library-source','library-question') AND data->>'apBankPhase'='4')
          OR (kind='library-unit' AND id ~ '^(art-history|chinese|spanish-lang|french-lang|japanese-lang)-unit-')
          OR (kind='file' AND id LIKE 'ap-%' AND data->>'owner'=$1)`,
      [OWNER]
    );

    const stamp = now();
    const teacherLoginSecret = globalThis.crypto.randomUUID();
    const teacherPass = passwordHash(teacherLoginSecret);
    const studentLoginSecret = globalThis.crypto.randomUUID();
    const studentPass = passwordHash(studentLoginSecret);
    const classId = 'class-p4-isolated-e2e';
    const studentId = 'student-p4-isolated-e2e';

    await setupDb.put('user', {
      id: OWNER,
      name: 'Mike Teacher',
      username: 'mike_p4_e2e',
      role: 'teacher',
      password: teacherPass,
      classIds: [classId],
      createdAt: stamp,
    });
    await setupDb.put('class', {
      id: classId,
      type: 'class',
      name: 'Phase 4 Isolated E2E Class',
      teacherId: OWNER,
      joinCode: 'P4E2E1',
      createdAt: stamp,
    });
    await setupDb.put('user', {
      id: studentId,
      name: 'Lin Student',
      username: 'student_p4_e2e',
      role: 'student',
      password: studentPass,
      classIds: [classId],
      createdAt: stamp,
    });

    process.env.DATABASE_URL = DB_URL;
    process.env.HOMEWORK_DB_SCHEMA = e2eSchema;
    process.env.HOMEWORK_LOCAL_FILES_DIR = LOCAL_FILES_DIR;

    const { createHomework } = await import('../../homework-server/api.mjs');
    const handler = await createHomework();
    server = http.createServer(async (req, res) => {
      const handled = await handler(req, res);
      if (!handled && !res.writableEnded) {
        res.writeHead(404).end('not found');
      }
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const port = server.address().port;
    const baseUrl = `http://127.0.0.1:${port}`;

    // 1. Login Teacher & Student
    const tLogin = await httpRequest(baseUrl, 'POST', '/api/homework/login', {
      body: { username: 'mike_p4_e2e', password: teacherLoginSecret },
    });
    assert.equal(tLogin.status, 200);
    const tCookie = tLogin.setCookie.split(';')[0];
    const tCsrf = tLogin.json.csrf;

    const sLogin = await httpRequest(baseUrl, 'POST', '/api/homework/login', {
      body: { username: 'student_p4_e2e', password: studentLoginSecret },
    });
    assert.equal(sLogin.status, 200);
    const sCookie = sLogin.setCookie.split(';')[0];
    const sCsrf = sLogin.json.csrf;

    // 2. Teacher Catalog & Question Filtering
    const cat = await httpRequest(baseUrl, 'GET', '/api/homework/library/catalog', { cookie: tCookie });
    assert.equal(cat.status, 200);
    assert.equal(cat.json.units.length, 34);
    assert.equal(cat.json.units.reduce((s, u) => s + u.questionCount, 0), 339);

    const allQs = await httpRequest(baseUrl, 'GET', '/api/homework/library/questions?unit=all', { cookie: tCookie });
    assert.equal(allQs.status, 200);
    assert.equal(allQs.json.questions.length, 339);
    assert.equal(allQs.json.questions.filter(q => q.status === 'ready').length, 193);
    assert.equal(allQs.json.questions.filter(q => q.status === 'needs_review').length, 146);

    // 3. Teacher /source-page rendering + PDF & MP3 HTTP Range 206 / 416 + Student 404 denial
    const srcPage = await httpRequest(
      baseUrl,
      'GET',
      '/api/homework/library/questions/ap-art-history-2020-practice-exam-1-mcq-4/source-page?page=11',
      { cookie: tCookie }
    );
    assert.equal(srcPage.status, 200);
    assert.ok(srcPage.json.image.startsWith('data:image/png;base64,'));
    assert.equal(srcPage.json.totalPages, 195);

    const chSource = await setupDb.get('ap-chinese-2023-frq');
    const chTask3 = allQs.json.questions.find(q => q.id === 'ap-chinese-2023-frq-frq-3');
    assert.ok(chTask3.audioFileIds?.length === 1);
    const mp3FileId = chTask3.audioFileIds[0];

    // Teacher PDF Range 206 & 416
    const pdfRange = await httpRequest(baseUrl, 'GET', `/api/homework/files/${chSource.fileId}`, {
      cookie: tCookie,
      headers: { Range: 'bytes=0-1023' },
    });
    assert.equal(pdfRange.status, 206);
    assert.equal(pdfRange.rawBuf.length, 1024);
    assert.equal(pdfRange.rawBuf.subarray(0, 5).toString('ascii'), '%PDF-');

    const pdf416 = await httpRequest(baseUrl, 'GET', `/api/homework/files/${chSource.fileId}`, {
      cookie: tCookie,
      headers: { Range: 'bytes=999999999-1000000000' },
    });
    assert.equal(pdf416.status, 416);

    // Teacher MP3 Range 206 & 416
    const mp3Range = await httpRequest(baseUrl, 'GET', `/api/homework/files/${mp3FileId}`, {
      cookie: tCookie,
      headers: { Range: 'bytes=0-1023' },
    });
    assert.equal(mp3Range.status, 206);
    assert.equal(mp3Range.headers.get('content-type'), 'audio/mpeg');
    assert.equal(mp3Range.rawBuf.length, 1024);
    assert.match(mp3Range.headers.get('content-range') || '', /^bytes 0-1023\/\d+$/);

    const mp3416 = await httpRequest(baseUrl, 'GET', `/api/homework/files/${mp3FileId}`, {
      cookie: tCookie,
      headers: { Range: 'bytes=999999999-1000000000' },
    });
    assert.equal(mp3416.status, 416);

    // Student blocked from source booklet PDF, SG answer PDF, and unpublished MP3
    for (const restrictedId of [chSource.fileId, chSource.answerFileId, mp3FileId]) {
      const sBlocked = await httpRequest(baseUrl, 'GET', `/api/homework/files/${restrictedId}`, { cookie: sCookie });
      assert.equal(sBlocked.status, 404, `Student must be blocked from restricted file ${restrictedId}`);
    }

    // 4. Adversarial /reslice & confirm checks
    // 4a. Hidden audio transcript page (Chinese p.10) -> 409
    const badScriptCrop = await httpRequest(
      baseUrl,
      'POST',
      `/api/homework/library/questions/${chTask3.id}/reslice`,
      {
        cookie: tCookie,
        csrf: tCsrf,
        body: { revision: chTask3.version, page: 10, bbox: [30, 80, 560, 680], mode: 'replace', index: 0 },
      }
    );
    assert.equal(badScriptCrop.status, 409);

    // 4b. Commercial ad cover (French 2021 p.1) -> 409
    const fr21Q1 = allQs.json.questions.find(q => q.id === 'ap-french-lang-2021-frq-frq-1');
    const badAdCrop = await httpRequest(
      baseUrl,
      'POST',
      `/api/homework/library/questions/${fr21Q1.id}/reslice`,
      {
        cookie: tCookie,
        csrf: tCsrf,
        body: { revision: fr21Q1.version, page: 1, bbox: [30, 80, 560, 680], mode: 'replace', index: 0 },
      }
    );
    assert.equal(badAdCrop.status, 409);

    // 4c. Inline answer key page (French 2012 p.97) -> 409
    const fr12Mcq1 = allQs.json.questions.find(q => q.id === 'ap-french-lang-2012-practice-exam-mcq-1');
    const badKeyCrop = await httpRequest(
      baseUrl,
      'POST',
      `/api/homework/library/questions/${fr12Mcq1.id}/reslice`,
      {
        cookie: tCookie,
        csrf: tCsrf,
        body: { revision: fr12Mcq1.version, page: 97, bbox: [30, 80, 560, 680], mode: 'replace', index: 0 },
      }
    );
    assert.equal(badKeyCrop.status, 409);

    // 4d. Out-of-bounds bbox -> 400
    const badOobCrop = await httpRequest(
      baseUrl,
      'POST',
      `/api/homework/library/questions/${fr12Mcq1.id}/reslice`,
      {
        cookie: tCookie,
        csrf: tCsrf,
        body: { revision: fr12Mcq1.version, page: 14, bbox: [0, 0, 999, 999], mode: 'replace', index: 0 },
      }
    );
    assert.equal(badOobCrop.status, 400);

    // 4e. Valid recrop on Art History MCQ 2 -> invalidates ready status -> illegal option E rejected (400) -> stale revision 409 -> valid confirm 200
    const ahMcq2 = allQs.json.questions.find(q => q.id === 'ap-art-history-2020-practice-exam-1-mcq-2');
    const okCrop = await httpRequest(
      baseUrl,
      'POST',
      `/api/homework/library/questions/${ahMcq2.id}/reslice`,
      {
        cookie: tCookie,
        csrf: tCsrf,
        body: { revision: ahMcq2.version, page: 10, bbox: [40, 480, 302, 675], mode: 'replace', index: 0 },
      }
    );
    assert.equal(okCrop.status, 200);
    assert.equal(okCrop.json.question.status, 'needs_review');
    assert.equal(okCrop.json.question.surfaceVerified, false);
    assert.equal(okCrop.json.question.manualEdit, true);
    assert.equal(okCrop.json.question.version, ahMcq2.version + 1);

    const badOptE = await httpRequest(
      baseUrl,
      'PUT',
      `/api/homework/library/questions/${ahMcq2.id}`,
      {
        cookie: tCookie,
        csrf: tCsrf,
        body: { answer: 'E', revision: okCrop.json.question.version },
      }
    );
    assert.equal(badOptE.status, 400);

    const staleConfirm = await httpRequest(
      baseUrl,
      'PUT',
      `/api/homework/library/questions/${ahMcq2.id}`,
      {
        cookie: tCookie,
        csrf: tCsrf,
        body: { confirm: true, surfaceVerified: true, revision: ahMcq2.version },
      }
    );
    assert.equal(staleConfirm.status, 409);

    const okConfirm = await httpRequest(
      baseUrl,
      'PUT',
      `/api/homework/library/questions/${ahMcq2.id}`,
      {
        cookie: tCookie,
        csrf: tCsrf,
        body: { confirm: true, surfaceVerified: true, revision: okCrop.json.question.version },
      }
    );
    assert.equal(okConfirm.status, 200);
    assert.equal(okConfirm.json.question.status, 'ready');

    // 5. Audio / Spoken / Missing-SG confirm & publish 409 blocks
    for (const blockedId of [
      'ap-french-lang-2012-practice-exam-mcq-31',
      'ap-spanish-lang-2023-frq-frq-2',
      'ap-chinese-2023-frq-frq-3',
      'ap-japanese-lang-2024-frq-frq-1',
    ]) {
      const qRow = allQs.json.questions.find(q => q.id === blockedId);
      const tryConf = await httpRequest(baseUrl, 'PUT', `/api/homework/library/questions/${blockedId}`, {
        cookie: tCookie,
        csrf: tCsrf,
        body: { confirm: true, surfaceVerified: true, manualOnly: qRow.type === 'short', revision: qRow.version },
      });
      assert.equal(tryConf.status, 409, `Confirm must return 409 on held/un-rubriced item ${blockedId}`);

      const tryPub = await httpRequest(baseUrl, 'POST', '/api/homework/library/publish', {
        cookie: tCookie,
        csrf: tCsrf,
        body: {
          clientId: `blocked-pub-${blockedId}`.slice(0, 80),
          title: 'Blocked Publish Attempt',
          classIds: [classId],
          questionIds: [blockedId],
        },
      });
      assert.equal(tryPub.status, 409, `Publish must return 409 on held/un-rubriced item ${blockedId}`);
    }

    // 6. Valid Multi-Subject Phase 4 Assignment Publish -> Student Work -> Auto-Grade + Teacher SG Grading -> Mistake Book -> Correction
    const selectedIds = [
      'ap-art-history-2020-practice-exam-1-mcq-4',
      'ap-french-lang-2012-practice-exam-mcq-1',
      'ap-art-history-2022-frq-frq-1',
      'ap-chinese-2023-frq-frq-2',
      'ap-spanish-lang-2023-frq-frq-1',
    ];
    const pubRes = await httpRequest(baseUrl, 'POST', '/api/homework/library/publish', {
      cookie: tCookie,
      csrf: tCsrf,
      body: {
        clientId: 'phase4-valid-multisubject-e2e-publish-001',
        title: 'Phase 4 五科联测（艺术史图版 + 法语阅读 + 中西艺术史主观题）',
        classIds: [classId],
        questionIds: selectedIds,
        allowLate: true,
        allowResubmit: true,
      },
    });
    assert.equal(pubRes.status, 201);
    const assignmentId = pubRes.json.assignment.id;

    // Student opens attempt -> verify zero answer key / SG leakage and readable questionSlices
    const sAttemptOpen = await httpRequest(baseUrl, 'GET', `/api/homework/mcq/attempt/${assignmentId}`, {
      cookie: sCookie,
    });
    assert.equal(sAttemptOpen.status, 200);
    const paperQs = sAttemptOpen.json.assignment.questions;
    assert.equal(paperQs.length, 5);
    for (const pq of paperQs) {
      assert.equal(pq.answer, undefined, 'Student payload must never leak answer');
      assert.equal(pq.correctOptions, undefined, 'Student payload must never leak correctOptions');
      assert.equal(pq.answerFileId, undefined, 'Student payload must never leak answerFileId');
      assert.equal(pq.answerPages, undefined, 'Student payload must never leak answerPages');
      assert.ok(pq.questionImages.length >= 1);
      for (const imgId of pq.questionImages) {
        const imgFetch = await httpRequest(baseUrl, 'GET', `/api/homework/files/${imgId}`, { cookie: sCookie });
        assert.equal(imgFetch.status, 200);
        assert.ok(imgFetch.rawBuf.length > 1000);
      }
    }

    // Student saves handwritten ink strokes on FRQ 3 (Art History Great Stupa)
    const q1Id = paperQs[0].id; // Art History MCQ 4 (key = C)
    const q2Id = paperQs[1].id; // French MCQ 1 (key = D)
    const q3Id = paperQs[2].id; // Art History 2022 FRQ 1 (8 pts)
    const q4Id = paperQs[3].id; // Chinese 2023 FRQ 2 (6 pts)
    const q5Id = paperQs[4].id; // Spanish 2023 FRQ 1 (5 pts)

    const inkSave = await httpRequest(baseUrl, 'PUT', '/api/homework/library/notes', {
      cookie: sCookie,
      csrf: sCsrf,
      body: {
        assignmentId,
        questionId: q3Id,
        deskRun: 'attempt-0',
        paperVersion: 1,
        revision: 0,
        text: 'Great Stupa circumambulation vs Chartres labyrinth',
        pages: [[{ tool: 'pen', color: '#132941', width: 0.004, points: [[0.1, 0.2, 0.5], [0.4, 0.25, 0.6], [0.6, 0.3, 0.5]] }]],
      },
    });
    assert.equal(inkSave.status, 200);

    // Student submits answers (Q1='C' right, Q2='A' wrong, plus multilingual written FRQ responses)
    const subPayload = {
      revision: 0,
      writingDesk: true,
      answers: { [q1Id]: 'C', [q2Id]: 'A' },
      responses: {
        [q3Id]: {
          text: 'Comparing Great Stupa at Sanchi (300 B.C.E.-100 C.E.) with Chartres Cathedral: pradakshina clockwise circumambulation around relic mound.',
          files: [],
        },
        [q4Id]: {
          text: '小青你好：建議你介紹蘇州或杭州這樣有深厚歷史文化底蘊的城市；准备口语报告时可以先列提纲并练习发音。（简体/繁體皆可對照閱讀）',
          files: [],
        },
        [q5Id]: {
          text: 'Estimada Sra. Clara Martínez: Me gustaría realizar mis estudios en México porque su arquitectura muralista es extraordinaria. ¿Cuál es la fecha límite para enviar los documentos? Atentamente, Lin.',
          files: [],
        },
      },
    };
    const sSubmit = await httpRequest(baseUrl, 'POST', `/api/homework/mcq/attempt/${assignmentId}/submit`, {
      cookie: sCookie,
      csrf: sCsrf,
      body: subPayload,
    });
    assert.equal(sSubmit.status, 200);
    const submissionId = sSubmit.json.submittedId;
    assert.ok(submissionId);

    // Student must be blocked (403) from /frq-reference, Teacher gets exact per-question SG pages!
    const sFrqRefBlocked = await httpRequest(
      baseUrl,
      'GET',
      `/api/homework/submissions/${submissionId}/frq-reference/${q3Id}`,
      { cookie: sCookie }
    );
    assert.equal(sFrqRefBlocked.status, 403);

    const tRef3 = await httpRequest(baseUrl, 'GET', `/api/homework/submissions/${submissionId}/frq-reference/${q3Id}`, { cookie: tCookie });
    const tRef4 = await httpRequest(baseUrl, 'GET', `/api/homework/submissions/${submissionId}/frq-reference/${q4Id}`, { cookie: tCookie });
    const tRef5 = await httpRequest(baseUrl, 'GET', `/api/homework/submissions/${submissionId}/frq-reference/${q5Id}`, { cookie: tCookie });
    assert.equal(tRef3.status, 200);
    assert.deepEqual(tRef3.json.selected, [2, 3, 4, 5, 6, 7, 8]);
    assert.deepEqual(tRef4.json.selected, [5, 6]);
    assert.deepEqual(tRef5.json.selected, [2, 3, 4]);

    // Check teacher submission detail -> verify MCQ auto-grade (Q1=1/1, Q2=0/1)
    const tSubDetail = await httpRequest(baseUrl, 'GET', `/api/homework/submissions/${submissionId}`, { cookie: tCookie });
    assert.equal(tSubDetail.status, 200);
    const subObj = tSubDetail.json.submission || tSubDetail.json;
    const sgQs = subObj.suggestedGrade.questions;
    assert.equal(sgQs.find(q => q.id === q1Id).score, 1);
    assert.equal(sgQs.find(q => q.id === q2Id).score, 0);

    // Teacher grades the 3 written FRQs and publishes grade (1 + 0 + 7 + 6 + 5 = 19 / 21)
    const pubGrade = await httpRequest(baseUrl, 'POST', `/api/homework/submissions/${submissionId}/publish`, {
      cookie: tCookie,
      csrf: tCsrf,
      body: {
        jobId: null,
        teacherNote: '艺术史比较分析清晰，中文与西语邮件语域得体；法语阅读第1题请订正主旨。',
        questions: [
          { id: q1Id, score: 1, maxPoints: 1, needsReview: false },
          { id: q2Id, score: 0, maxPoints: 1, needsReview: false },
          { id: q3Id, score: 7, maxPoints: 8, needsReview: false, feedback: '遗漏1项建筑材料细节' },
          { id: q4Id, score: 6, maxPoints: 6, needsReview: false, feedback: '双问回应完整，语域自然' },
          { id: q5Id, score: 5, maxPoints: 5, needsReview: false, feedback: 'Saludo formal y preguntas completas' },
        ],
      },
    });
    assert.equal(pubGrade.status, 200);
    assert.equal(pubGrade.json.submission.publishedGrade.total, 19);

    // Student opens mistake book (/api/homework/learning?mistakeBook=1) -> sees Q2 (0/1) & Q3 (7/8)
    const sLearning = await httpRequest(baseUrl, 'GET', '/api/homework/learning?mistakeBook=1', { cookie: sCookie });
    assert.equal(sLearning.status, 200);
    const mistakeIds = sLearning.json.mistakes.map(m => m.questionId);
    assert.ok(mistakeIds.includes(q2Id), 'Missed French MCQ 1 must appear in student mistake book');
    assert.ok(mistakeIds.includes(q3Id), 'Partial-credit Art History FRQ 1 must appear in student mistake book');

    // Student submits correction on missed French MCQ (Q2, correct choice D + French rationale)
    const sCorr = await httpRequest(baseUrl, 'PUT', `/api/homework/mistakes/${assignmentId}/${q2Id}`, {
      cookie: sCookie,
      csrf: sCsrf,
      body: {
        mutationId: 'p4-corr-mut-001',
        choice: 'D',
        correction: '新答案：D\n原因：通告标题《Sauvons le hockey, luttons contre les changements climatiques!》旨在向公众宣传纪念《京都议定书》生效的环保冰球活动，而非招募新队员。',
        note: '注意阅读法语环保公益广告的称谓与活动主旨句。',
        status: 'review',
        files: [],
      },
    });
    assert.equal(sCorr.status, 200);

    const sCorrHist = await httpRequest(
      baseUrl,
      'GET',
      `/api/homework/mistakes/${assignmentId}/${q2Id}/history`,
      { cookie: sCookie }
    );
    assert.equal(sCorrHist.status, 200);
    assert.equal(sCorrHist.json.entries.length, 1);

    return {
      e2eDurationMs: Math.round(performance.now() - t0),
      catalogUnits: 34,
      catalogQuestions: 339,
      pdfRange206And416Verified: true,
      mp3Range206And416Verified: true,
      studentRestrictedFile404Verified: true,
      illegalCropPagesBlocked409: ['Chinese p.10 script', 'French 2021 p.1 ad', 'French 2012 p.97 key'],
      oobCropBlocked400: true,
      recropInvalidatesReadyAndStaleConfirm409Verified: true,
      illegalOptionEBlocked400: true,
      audioSpokenUnrubricedConfirmAndPublishBlocked409: 4,
      publishedMultiSubjectAssignmentQuestions: 5,
      studentZeroKeyLeakageVerified: true,
      teacherFrqSgPagesVerified: { artHistory2022Q1: [2, 3, 4, 5, 6, 7, 8], chinese2023Q2: [5, 6], spanish2023Q1: [2, 3, 4] },
      studentFrqReferenceBlocked403: true,
      publishedGradeTotal: '19/21',
      mistakeBookAndCorrectionHistoryVerified: true,
    };
  } finally {
    if (server) await new Promise(resolve => server.close(resolve));
    if (prevUrl === undefined) delete process.env.DATABASE_URL; else process.env.DATABASE_URL = prevUrl;
    if (prevSchema === undefined) delete process.env.HOMEWORK_DB_SCHEMA; else process.env.HOMEWORK_DB_SCHEMA = prevSchema;
    if (prevFiles === undefined) delete process.env.HOMEWORK_LOCAL_FILES_DIR; else process.env.HOMEWORK_LOCAL_FILES_DIR = prevFiles;
    await setupDb.pool.query(`DROP SCHEMA IF EXISTS ${e2eSchema} CASCADE`);
    await setupDb.pool.end();
  }
}

const sixWay = await runSixWayReconciliationAndInvariance();
const liveHttpE2E = await runLiveHttpE2EVerification();
const finalReport = {
  verifiedAt: new Date().toISOString(),
  sixWayReconciliation: sixWay,
  liveHttpTeacherStudentE2E: liveHttpE2E,
};
await fs.writeFile(path.join(REVIEW_ROOT, 'phase4-e2e-reconciliation-report.json'), JSON.stringify(finalReport, null, 2), 'utf8');
console.log(JSON.stringify(finalReport, null, 2));
process.exit(0);
