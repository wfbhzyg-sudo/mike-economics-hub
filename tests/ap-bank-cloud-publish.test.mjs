import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { buildCedUnits } from '../scripts/ap-bank/ced-topics.mjs';
import { subjectInfo } from '../homework/subject-catalog.js';
import {
  LOCAL_REVIEW_OWNER,
  deriveOwnedFileId,
  phase4Digest,
  verifyPhase4,
} from '../homework-server/phase4-integrity.mjs';
import { validateSelection } from '../homework-server/library-model.mjs';
import { createStore, hash, now } from '../homework-server/store.mjs';
import {
  resolvePublishConfig,
  redactDbUrl,
  isCloudProtectedQuestion,
  computeQuestionSyncDigest,
  publishVerifiedBankToCloud,
} from '../scripts/ap-bank/publish-verified-bank-to-cloud.mjs';

const pinned = JSON.parse(
  readFileSync(new URL('../homework-server/phase4-reviewed.json', import.meta.url), 'utf8')
);

test('Phase 4 subjects all provide official Chinese unitLabels and subtopics without generic placeholders', () => {
  const phase4Courses = [
    ['art-history', 10],
    ['chinese', 6],
    ['spanish-lang', 6],
    ['french-lang', 6],
    ['japanese-lang', 6],
  ];
  for (const [courseId, expectedUnits] of phase4Courses) {
    const info = subjectInfo(courseId);
    assert.equal(info.unitLabels?.length, expectedUnits, `${courseId} missing unitLabels`);
    const units = buildCedUnits(courseId, LOCAL_REVIEW_OWNER);
    assert.equal(units.length, expectedUnits);
    for (const u of units) {
      assert(!/^Unit\s+\d+\s*·\s*Unit\s+\d+$/.test(u.title), `Generic unit title on ${u.id}: ${u.title}`);
      for (const t of u.topics) {
        assert(!/^Topic\s+\d+\.\d+$/.test(t.title), `Generic topic title on ${u.id}/${t.id}: ${t.title}`);
      }
    }
  }
});

test('publishVerifiedBankToCloud target guards block unsafe cloud, localhost, missing teacher, and unconfirmed apply', async t => {
  const sourceFilesDir = await fs.mkdtemp(path.join(os.tmpdir(), 'bank-config-'));
  t.after(() => fs.rm(sourceFilesDir, {recursive: true, force: true}));
  assert.equal(
    redactDbUrl('postgres://fixture:'+crypto.randomUUID()+'@db.example.com:5432/prod_db?sslmode=require'),
    'postgres://db.example.com:5432/prod_db'
  );

  // Rejects localhost URL in cloud mode
  assert.throws(
    () =>
      resolvePublishConfig({
        sourceFilesDir,
        targetMode: 'cloud',
        targetDbUrl: 'postgres://127.0.0.1:55439/postgres',
        targetSchema: 'homework',
        targetOwner: '11111111-2222-4333-8444-555555555555',
        s3Endpoint: 'https://s3.example.com',
        s3Bucket: 'prod-bucket',
        s3AccessKeyId: crypto.randomUUID(),
        s3SecretAccessKey: crypto.randomUUID(),
      }),
    /remote PostgreSQL host/
  );

  // Rejects HTTP (non-HTTPS) S3 endpoint
  assert.throws(
    () =>
      resolvePublishConfig({
        sourceFilesDir,
        targetMode: 'cloud',
        targetDbUrl: 'postgres://db.example.com:5432/railway',
        targetSchema: 'homework',
        targetOwner: '11111111-2222-4333-8444-555555555555',
        s3Endpoint: 'http://s3.example.com',
        s3Bucket: 'prod-bucket',
        s3AccessKeyId: crypto.randomUUID(),
        s3SecretAccessKey: crypto.randomUUID(),
        env: {},
      }),
    /HTTPS/
  );

  // Rejects missing confirmation token when apply=true on cloud
  assert.throws(
    () =>
      resolvePublishConfig({
        sourceFilesDir,
        apply: true,
        targetMode: 'cloud',
        targetDbUrl: 'postgres://db.example.com:5432/railway',
        targetSchema: 'homework',
        targetOwner: '11111111-2222-4333-8444-555555555555',
        s3Endpoint: 'https://s3.example.com',
        s3Bucket: 'prod-bucket',
        s3AccessKeyId: crypto.randomUUID(),
        s3SecretAccessKey: crypto.randomUUID(),
        env: {},
      }),
    /Cloud target not confirmed/
  );

  // Accepts valid confirmed cloud config
  const okCfg = resolvePublishConfig({
    sourceFilesDir,
    apply: true,
    targetMode: 'cloud',
    targetDbUrl: 'postgres://db.example.com:5432/railway',
    targetSchema: 'homework',
    targetOwner: '11111111-2222-4333-8444-555555555555',
    s3Endpoint: 'https://s3.example.com',
    s3Bucket: 'prod-bucket',
    s3AccessKeyId: crypto.randomUUID(),
    s3SecretAccessKey: crypto.randomUUID(),
    confirmPublish: 'db.example.com:5432|/railway|homework|11111111-2222-4333-8444-555555555555|https://s3.example.com|prod-bucket',
    env: {},
  });
  assert.equal(okCfg.target.confirmed, true);

  // Rejects local-rehearsal overwriting homework_dev or homework
  assert.throws(
    () =>
      resolvePublishConfig({
        sourceFilesDir,
        apply: true,
        targetMode: 'local-rehearsal',
        targetSchema: 'homework_dev',
        targetOwner: LOCAL_REVIEW_OWNER,
        targetFilesDir: '/tmp/isolated-rehearsal-files',
      }),
    /cannot overwrite/
  );
});

test('Phase 4 cryptographic integrity supports deterministic cloud teacher file remap and blocks any tampering', () => {
  // Construct a synthetic question and compare against tampering behavior; also verify cloud protection predicates
  const cloudOwner = '99999999-8888-4777-8666-555555555555';
  const f1 = 'ap-img-aaaabbbbccccddddeeeeffff0000111122223333444455556666777788889999';
  const derived = deriveOwnedFileId(cloudOwner, f1);
  assert(derived.startsWith('ap-own-'));
  assert.notEqual(derived, f1);
  assert.equal(deriveOwnedFileId(LOCAL_REVIEW_OWNER, f1), f1);

  // Verify cloud edit protection detection
  const synced = { id: 'q1', version: 2, answer: 'B', status: 'ready' };
  const digest = computeQuestionSyncDigest(synced);
  const stored = { ...synced, cloudSyncedVersion: 2, cloudSyncHash: digest };
  assert.equal(isCloudProtectedQuestion(stored), false);
  assert.equal(isCloudProtectedQuestion({ ...stored, answer: 'C' }), true);
  assert.equal(isCloudProtectedQuestion({ ...stored, version: 3 }), true);
  assert.equal(isCloudProtectedQuestion({ id: 'q1', version: 1, answer: 'B' }), true);
  assert.equal(Object.keys(pinned).length, 339);
});

test(
  'isolated PostgreSQL end-to-end cloud publish rehearsal supports owner remapping, idempotency, cloud manual-edit protection, and rollback on owner collision',
  { skip: !process.env.TEST_DATABASE_URL },
  async () => {
    const dbUrl = process.env.TEST_DATABASE_URL;
    const suffix = `${process.pid}_${Date.now()}`;
    const srcSchema = `ap_pub_src_${suffix}`;
    const tgtSchema = `ap_pub_tgt_${suffix}`;
    const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'ap-cloud-pub-test-'));
    const srcFilesDir = path.join(tmpRoot, 'src-files');
    const tgtFilesDir = path.join(tmpRoot, 'tgt-files');
    await fs.mkdir(srcFilesDir, { recursive: true });

    const srcOwner = LOCAL_REVIEW_OWNER;
    const cloudOwner = '77777777-6666-4555-8444-333333333333';
    const otherTeacher = '22222222-3333-4444-8555-666666666666';

    const srcDb = createStore(dbUrl, srcSchema);
    const tgtDb = createStore(dbUrl, tgtSchema);

    const writeLocalBlob = async (key, bytes) => {
      await fs.writeFile(path.join(srcFilesDir, Buffer.from(key).toString('base64url')), bytes);
    };

    try {
      await srcDb.init();
      await tgtDb.init();
      await srcDb.put('user', { id: srcOwner, role: 'teacher', username: 'mike_local', name: 'Mike Local' });
      await tgtDb.put('user', { id: cloudOwner, role: 'teacher', username: 'mike_cloud', name: 'Mike Cloud' });
      await tgtDb.put('user', { id: otherTeacher, role: 'teacher', username: 'other_t', name: 'Other' });

      // Seed Calculus AB (Phase 1) + Physics 1 dual-choice (Phase 2) in source schema
      const calcUnits = buildCedUnits('calculus-ab', srcOwner);
      const physUnits = buildCedUnits('physics-1', srcOwner);
      for (const u of [...calcUnits, ...physUnits]) {
        await srcDb.put('library-unit', { ...u, questionCount: u.id.endsWith('-unit-1') ? 1 : 0 });
      }

      const pdfBytes = Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n');
      const pngBytes = Buffer.from('89504e470d0a1a0a0000000d4948445200000001000000010802000000907753de0000000c49444154789c63f8cfc0000003010100c9fe92ef0000000049454e44ae426082', 'hex');
      const jpgBytes = Buffer.from('ffd8ffe000104a46494600010100000100010000ffd9', 'hex');

      const srcPdfId = `ap-library-${hash(srcOwner + ':pdf1')}`;
      const img1Id = `ap-img-${hash(srcOwner + ':img1')}`;
      const img2Id = `ap-img-${hash(srcOwner + ':img2')}`;

      await writeLocalBlob(srcPdfId, pdfBytes);
      await writeLocalBlob(`${srcPdfId}/original`, pdfBytes);
      await writeLocalBlob(img1Id, jpgBytes);
      await writeLocalBlob(`${img1Id}/original`, pngBytes);
      await writeLocalBlob(img2Id, jpgBytes);
      await writeLocalBlob(`${img2Id}/original`, pngBytes);

      await srcDb.put('file', {
        id: srcPdfId, owner: srcOwner, purpose: 'library', name: 'exam.pdf',
        mime: 'application/pdf', originalMime: 'application/pdf', pages: 10,
        size: pdfBytes.length, originalSize: pdfBytes.length, originalHash: hash(pdfBytes), createdAt: now(),
      });
      for (const iid of [img1Id, img2Id]) {
        await srcDb.put('file', {
          id: iid, owner: srcOwner, purpose: 'question', name: 'q.png',
          mime: 'image/jpeg', originalMime: 'image/png', pages: 1, width: 1, height: 1,
          size: jpgBytes.length, sha256: hash(jpgBytes),
          originalSize: pngBytes.length, originalHash: hash(pngBytes), createdAt: now(),
        });
      }

      await srcDb.put('library-source', {
        id: 'ap-calculus-ab-2024-test', owner: srcOwner, type: 'library-source',
        apBankPhase: 1, course: 'calculus-ab', unitId: 'calculus-ab-unit-1', unitNumber: 1,
        title: 'AP Calc AB 2024', year: 2024, collection: 'exam', fileId: srcPdfId, pages: 10,
      });
      await srcDb.put('library-source', {
        id: 'ap-physics-1-2024-test', owner: srcOwner, type: 'library-source',
        apBankPhase: 2, course: 'physics-1', unitId: 'physics-1-unit-1', unitNumber: 1,
        title: 'AP Physics 1 2024', year: 2024, collection: 'exam', fileId: srcPdfId, pages: 10,
      });

      await srcDb.put('library-question', {
        id: 'ap-calculus-ab-2024-test-mcq-1', owner: srcOwner, apBankPhase: 1,
        course: 'calculus-ab', unitId: 'calculus-ab-unit-1', sourceId: 'ap-calculus-ab-2024-test',
        number: 1, type: 'choice', topic: '1.1', skill: '1', collection: 'exam',
        optionLabels: ['A', 'B', 'C', 'D'],
        options: [{ label: 'A', text: '' }, { label: 'B', text: '' }, { label: 'C', text: '' }, { label: 'D', text: '' }],
        answer: 'C', maxPoints: 1, status: 'ready', surfaceVerified: true, reviewFlags: [],
        questionImages: [img1Id], regions: [{ page: 2, bbox: [10, 10, 200, 120] }],
        version: 2, reviewedBy: 'codex-local',
      });
      await srcDb.put('library-question', {
        id: 'ap-physics-1-2024-test-mcq-131', owner: srcOwner, apBankPhase: 2,
        course: 'physics-1', unitId: 'physics-1-unit-1', sourceId: 'ap-physics-1-2024-test',
        number: 131, type: 'choice', choiceMode: 'multiple', choiceCount: 2, multiSelect: true,
        topic: '1.1', skill: '1', collection: 'exam',
        optionLabels: ['A', 'B', 'C', 'D'],
        options: [{ label: 'A', text: '' }, { label: 'B', text: '' }, { label: 'C', text: '' }, { label: 'D', text: '' }],
        answer: '', correctAnswers: ['A', 'D'], maxPoints: 1, status: 'ready', surfaceVerified: true, reviewFlags: [],
        questionImages: [img2Id], regions: [{ page: 4, bbox: [10, 10, 200, 120] }],
        version: 3, reviewedBy: 'codex-local',
      });

      const baseOpts = {
        phases: [1, 2],
        courses: ['calculus-ab', 'physics-1'],
        sourceDbUrl: dbUrl,
        sourceSchema: srcSchema,
        sourceOwner: srcOwner,
        sourceFilesDir: srcFilesDir,
        targetMode: 'local-rehearsal',
        targetDbUrl: dbUrl,
        targetSchema: tgtSchema,
        targetOwner: cloudOwner,
        targetFilesDir: tgtFilesDir,
        verifySourceSha: true,
      };

      // 1. Read-only target preflight (--dry-run)
      const preflight = await publishVerifiedBankToCloud({ ...baseOpts, apply: false });
      assert.equal(preflight.apply, false);
      assert.equal(preflight.sourceStats.readyCount, 2);
      assert.equal(preflight.targetPreflight.filesToUploadCount, 3);

      // 2. First --apply publish with owner remapping
      const first = await publishVerifiedBankToCloud({ ...baseOpts, mode:'ready-only', apply: true });
      assert.equal(first.publishResult.transaction.exact,true);
      assert.equal(first.publishResult.transaction.mismatches,0);
      assert.equal(first.publishResult.transaction.ready,2);
      assert.equal(first.publishResult.uploadedNewFiles, 3);
      assert.equal(first.publishResult.upsertedQuestions, 2);
      assert.equal(first.publishResult.targetLiveTotals.ready, 2);

      const syncedQ1 = await tgtDb.get('ap-calculus-ab-2024-test-mcq-1');
      assert.equal(syncedQ1.owner, cloudOwner);
      assert.equal(syncedQ1.questionImages[0], deriveOwnedFileId(cloudOwner, img1Id));
      validateSelection([syncedQ1.id], [syncedQ1]);

      // 3. Second --apply is 100% idempotent (0 writes, 0 uploads)
      const second = await publishVerifiedBankToCloud({ ...baseOpts, apply: true });
      assert.equal(second.publishResult.uploadedNewFiles, 0);
      assert.equal(second.publishResult.upsertedQuestions, 0);
      assert.equal(second.publishResult.unchangedQuestions, 2);

      // 4. Cloud teacher edits answer on Q1 and customizes unit title -> 3rd sync protects both!
      await tgtDb.put('library-question', { ...syncedQ1, answer: 'D', version: syncedQ1.version + 1, reviewedBy: 'cloud-teacher' });
      const u1 = await tgtDb.get('calculus-ab-unit-1');
      await tgtDb.put('library-unit', { ...u1, title: 'Unit 1 · 学校定制微积分导学' });

      const third = await publishVerifiedBankToCloud({ ...baseOpts, apply: true });
      assert.deepEqual(third.publishResult.protectedCloudQuestions, ['ap-calculus-ab-2024-test-mcq-1']);
      assert.deepEqual(third.publishResult.protectedCloudUnits, ['calculus-ab-unit-1']);
      assert.equal((await tgtDb.get('ap-calculus-ab-2024-test-mcq-1')).answer, 'D');
      assert.equal((await tgtDb.get('calculus-ab-unit-1')).title, 'Unit 1 · 学校定制微积分导学');

      // 5. Cross-teacher ownership conflict aborts before staging any new blobs
      const badSchema = `ap_pub_bad_${suffix}`;
      const badFilesDir = path.join(tmpRoot, 'bad-files');
      const badDb = createStore(dbUrl, badSchema);
      try {
        await badDb.init();
        await badDb.put('user', { id: cloudOwner, role: 'teacher', username: 'mike_cloud', name: 'Mike Cloud' });
        await badDb.put('library-source', { id: 'ap-calculus-ab-2024-test', owner: otherTeacher, course: 'calculus-ab' });
        await assert.rejects(
          () =>
            publishVerifiedBankToCloud({
              ...baseOpts,
              targetSchema: badSchema,
              targetFilesDir: badFilesDir,
              apply: true,
            }),
          /ownership or kind conflict/
        );
        const leaked = await fs.readdir(badFilesDir).catch(() => []);
        assert.equal(leaked.length, 0);
      } finally {
        await badDb.query(`DROP SCHEMA IF EXISTS ${badSchema} CASCADE`).catch(() => {});
        await badDb.pool.end();
      }
    } finally {
      await srcDb.query(`DROP SCHEMA IF EXISTS ${srcSchema} CASCADE`).catch(() => {});
      await tgtDb.query(`DROP SCHEMA IF EXISTS ${tgtSchema} CASCADE`).catch(() => {});
      await srcDb.pool.end();
      await tgtDb.pool.end();
      await fs.rm(tmpRoot, { recursive: true, force: true });
    }
  }
);
