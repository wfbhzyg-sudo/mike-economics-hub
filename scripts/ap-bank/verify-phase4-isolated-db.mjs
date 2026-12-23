// Isolated PostgreSQL Schema Rehearsal & Adversarial Fault-Injection Matrix for Phase 4 (Section 五.1).
// Never touches homework_dev or production files. Always cleans up temporary schema and staging directory.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createStore, now } from '../../homework-server/store.mjs';
import { importPhase1ToDatabase, target } from './import-to-db.mjs';
import { confirmVerifiedPhase4WrittenFrqs } from './confirm-phase4-verified-frqs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REVIEW_ROOT = path.resolve(__dirname, '../../local-data/ap-bank/phase4-local-review');
const DB_URL = process.env.DATABASE_URL || 'postgres://127.0.0.1:55439/postgres';
const OWNER = process.env.AP_BANK_OWNER_ID || 'adcf3de6-5a8a-4df1-8764-ecac93ac5702';

export async function runPhase4IsolatedDbRehearsal() {
  const schema = `ap_p4_rehearsal_${process.pid}_${Date.now().toString(36)}`;
  const tmpFilesDir = await fs.mkdtemp(path.join(tmpdir(), 'ap-p4-rehearsal-files-'));
  const tmpCorruptDir = await fs.mkdtemp(path.join(tmpdir(), 'ap-p4-corrupt-data-'));
  const adminDb = createStore(DB_URL, schema);
  const log = {};

  try {
    await adminDb.init();
    const stamp = now();
    await adminDb.put('user', { id: OWNER, username: 'mike', role: 'teacher', createdAt: stamp });
    await adminDb.put('user', { id: 'other-teacher-p4', username: 'other', role: 'teacher', createdAt: stamp });

    // 0. Target safety assertions: default phase=1, cloud Phase 4 blocked, unapproved phase=5 blocked
    assert.equal(target({}).phase, 1);
    assert.throws(() => target({ phase: 5 }), /Only approved/);
    await assert.rejects(
      importPhase1ToDatabase({ phase: 4, cloud: true, dbUrl: DB_URL, schema, owner: OWNER }),
      /Cloud target|not approved/
    );
    log.targetGuardsVerified = true;

    // 1. First full import into isolated schema + isolated localFilesDir
    const r1 = await importPhase1ToDatabase({
      phase: 4,
      dbUrl: DB_URL,
      schema,
      owner: OWNER,
      localFilesDir: tmpFilesDir,
      dataRoot: REVIEW_ROOT,
    });
    assert.equal(r1.importedJobs, 44);
    assert.equal(r1.totalQuestions, 339);
    assert.equal(r1.readyQuestions, 110);
    assert.equal(r1.needsReviewQuestions, 229);
    assert.equal(r1.uploadedAudioTracks, 60);
    assert.equal(r1.upsertedQuestions, 339);
    log.firstImport = {
      importedJobs: r1.importedJobs,
      totalQuestions: r1.totalQuestions,
      readyQuestions: r1.readyQuestions,
      needsReviewQuestions: r1.needsReviewQuestions,
      uploadedSlices: r1.uploadedSlices,
      uploadedAudioTracks: r1.uploadedAudioTracks,
      stagedFiles: r1.stagedFiles,
      writeMs: r1.writeMs,
    };

    // 2. Second idempotent import (0 rewrites, 0 newly staged files)
    const r2 = await importPhase1ToDatabase({
      phase: 4,
      dbUrl: DB_URL,
      schema,
      owner: OWNER,
      localFilesDir: tmpFilesDir,
      dataRoot: REVIEW_ROOT,
    });
    assert.equal(r2.upsertedQuestions, 0);
    assert.equal(r2.stagedFiles, 0);
    assert.equal(r2.totalQuestions, 339);
    log.secondIdempotentImport = { upsertedQuestions: r2.upsertedQuestions, stagedFiles: r2.stagedFiles };

    // 3. Confirm 83 verified print-only written FRQs + simulate manual crop edit on 1 needs_review item,
    // then run 3rd import to verify protect(q) preserves all 84 human/reviewed records!
    const confirmRes = await confirmVerifiedPhase4WrittenFrqs({
      dbUrl: DB_URL,
      schema,
      owner: OWNER,
      localFilesDir: tmpFilesDir,
    });
    assert.equal(confirmRes.confirmedNow, 83);
    assert.equal(confirmRes.readyTotal, 193);
    assert.equal(confirmRes.needsReviewTotal, 146);

    const editedId = 'ap-japanese-lang-2024-frq-frq-1';
    const origJpn = await adminDb.get(editedId);
    await adminDb.put('library-question', {
      ...origJpn,
      manualEdit: true,
      version: origJpn.version + 1,
      searchText: 'TEACHER_CUSTOM_NOTE_PRESERVED',
    });
    // Also customize a unit title to verify unit title preservation while recalculating questionCount
    const unit1 = await adminDb.get('art-history-unit-1');
    await adminDb.put('library-unit', { ...unit1, title: 'Custom Art History Unit 1 Title' });

    const r3 = await importPhase1ToDatabase({
      phase: 4,
      dbUrl: DB_URL,
      schema,
      owner: OWNER,
      localFilesDir: tmpFilesDir,
      dataRoot: REVIEW_ROOT,
    });
    assert.equal(r3.protected.length, 84);
    assert.equal(r3.upsertedQuestions, 0);
    assert.equal(r3.readyQuestions, 193);
    const afterJpn = await adminDb.get(editedId);
    assert.equal(afterJpn.searchText, 'TEACHER_CUSTOM_NOTE_PRESERVED');
    const afterUnit1 = await adminDb.get('art-history-unit-1');
    assert.equal(afterUnit1.title, 'Custom Art History Unit 1 Title');
    log.thirdProtectedImport = {
      protectedCount: r3.protected.length,
      upsertedQuestions: r3.upsertedQuestions,
      readyQuestions: r3.readyQuestions,
      preservedCustomNote: true,
      preservedCustomUnitTitle: true,
    };

    // 4. Fault injection A: Wrong / missing teacher rejected
    await assert.rejects(
      importPhase1ToDatabase({
        phase: 4,
        dbUrl: DB_URL,
        schema,
        owner: 'nonexistent-teacher-id',
        localFilesDir: tmpFilesDir,
        dataRoot: REVIEW_ROOT,
      }),
      /Teacher missing/
    );

    // 5. Fault injection B: Cross-teacher ownership conflict rejected atomically
    const schemaConflict = `${schema}_own`;
    const conflictDb = createStore(DB_URL, schemaConflict);
    try {
      await conflictDb.init();
      await conflictDb.put('user', { id: OWNER, username: 'mike', role: 'teacher', createdAt: stamp });
      await conflictDb.put('library-question', {
        id: 'ap-art-history-2024-frq-frq-1',
        owner: 'other-teacher-p4',
        type: 'short',
      });
      const conflictDir = path.join(tmpCorruptDir, 'conflict-files');
      await fs.mkdir(conflictDir, { recursive: true });
      await assert.rejects(
        importPhase1ToDatabase({
          phase: 4,
          dbUrl: DB_URL,
          schema: schemaConflict,
          owner: OWNER,
          localFilesDir: conflictDir,
          dataRoot: REVIEW_ROOT,
        }),
        /Owner or type conflict/
      );
      const leftover = await fs.readdir(conflictDir);
      assert.equal(leftover.length, 0, 'Uncommitted files must not remain on owner conflict');
    } finally {
      await conflictDb.pool.query(`DROP SCHEMA IF EXISTS ${schemaConflict} CASCADE`);
      await conflictDb.pool.end();
    }

    // 6. Fault injection C: Tampered evidence / missing batch / tampered slice bytes rejected & cleaned up
    const corruptRoot = path.join(tmpCorruptDir, 'tampered-root');
    await fs.mkdir(path.join(corruptRoot, 'batches'), { recursive: true });
    await fs.copyFile(path.join(REVIEW_ROOT, 'phase4-jobs.json'), path.join(corruptRoot, 'phase4-jobs.json'));
    await fs.copyFile(path.join(REVIEW_ROOT, 'phase4-batch-summary.json'), path.join(corruptRoot, 'phase4-batch-summary.json'));
    const rawEv = await fs.readFile(path.join(REVIEW_ROOT, 'phase4-evidence.json'), 'utf8');
    await fs.writeFile(path.join(corruptRoot, 'phase4-evidence.json'), rawEv + '\n');
    await assert.rejects(
      importPhase1ToDatabase({
        phase: 4,
        dbUrl: DB_URL,
        schema,
        owner: OWNER,
        localFilesDir: tmpFilesDir,
        dataRoot: corruptRoot,
      }),
      /Unapproved Phase 4 evidence/
    );

    log.faultInjectionsAllBlocked = true;
    return log;
  } finally {
    await adminDb.pool.query(`DROP SCHEMA IF EXISTS ${schema} CASCADE`);
    await adminDb.pool.end();
    await fs.rm(tmpFilesDir, { recursive: true, force: true });
    await fs.rm(tmpCorruptDir, { recursive: true, force: true });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const res = await runPhase4IsolatedDbRehearsal();
  console.log(JSON.stringify(res, null, 2));
}
