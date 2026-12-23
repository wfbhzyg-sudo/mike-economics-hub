// Phase 1 always uses the approved four-course layout and rubric data.
// Outputs are staged for review. This command never imports Phase 1 into a DB.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { planPhase1Jobs } from './phase1-job-planner.mjs';
import { planPhase2Jobs } from './phase2-job-planner.mjs';
import { sliceAndVerifyExamPdf } from './slice-exam-pdf.mjs';
import { sliceAndVerifyFrqPair } from './slice-frq-pdf.mjs';
import { sliceScannedExamWithVlm } from './vlm-scanned-slicer.mjs';
import { TARGET_SUBJECT_BY_ID } from './subject-registry.mjs';
import {
  readAnswerKeyPageWithModel,
  runDualModelBlindVerificationBatch,
} from './dual-blind-verifier.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_ROOT = path.resolve(__dirname, '../../local-data/ap-bank');
const BATCHES_DIR = path.join(DATA_ROOT, 'batches');
const DEFAULT_TEACHER_OWNER = process.env.AP_BANK_OWNER_ID || 'adcf3de6-5a8a-4df1-8764-ecac93ac5702';
const MODEL_STRONG = process.env.AP_BANK_VLM_STRONG || 'qwen3-vl:8b-instruct';

function parseArgs(argv) {
  const opts = {
    phase: 1,
    stage: 'all', // 'vector' | 'vlm' | 'all'
    owner: DEFAULT_TEACHER_OWNER,
    force: false,
    vectorConcurrency: 3,
    vlmConcurrency: 2,
  };
  for (const arg of argv) {
    if (arg === '--force') opts.force = true;
    else if (arg.startsWith('--phase=')) opts.phase = Number(arg.split('=')[1]);
    else if (arg.startsWith('--stage=')) opts.stage = arg.split('=')[1];
    else if (arg.startsWith('--owner=')) opts.owner = arg.split('=')[1];
    else if (arg.startsWith('--vlm-concurrency=')) opts.vlmConcurrency = Math.max(1, Number(arg.split('=')[1]) || 2);
  }
  return opts;
}

async function readExistingJobCheckpoint(job, force = false) {
  if (force) return null;
  const outDir = path.join(BATCHES_DIR, job.jobId);
  const qaPath = path.join(outDir, 'qa-report.json');
  const batchPath = path.join(outDir, 'import-batch.json');
  if (!existsSync(qaPath) || !existsSync(batchPath)) return null;
  try {
    const qaReport = JSON.parse(await fs.readFile(qaPath, 'utf8'));
    const batch = JSON.parse(await fs.readFile(batchPath, 'utf8'));
    if (typeof qaReport?.curriculumPreflight?.questions !== 'number') return null;
    if ((job.pipeline === 'vector_frq' || job.pipeline === 'vector_mcq') && !qaReport?.contractCheck?.passed) return null;
    if (job.pipeline === 'vlm_scanned_exam' && !qaReport.dualBlindCompleted) return null;
    return { qaReport, batch };
  } catch {
    return null;
  }
}

export async function runPhase1Batch(rawOpts = {}) {
  const opts = { ...parseArgs([]), ...rawOpts };
  if (![1,2].includes(opts.phase)) throw new Error('Unknown phase');
  if (opts.phase === 1) {
    if (opts.stage !== 'all') throw new Error('Phase 1 requires a complete reviewed build');
    await fs.access(path.join(DATA_ROOT, 'phase1-evidence.json'));
    await planPhase1Jobs();
    const stagingDirectory = await fs.mkdtemp(path.join(DATA_ROOT, 'phase1-stage-'));
    await promisify(execFile)(process.env.AP_BANK_PYTHON || 'python3',
      [path.join(__dirname,'rebuild-phase1.py'),'--out',stagingDirectory], {maxBuffer: 4*1024*1024});
    const report = JSON.parse(await fs.readFile(path.join(stagingDirectory, 'phase1-batch-summary.json'), 'utf8'));
    return {...report, stagingDirectory};
  }
  await fs.mkdir(BATCHES_DIR, { recursive: true });

  const planFileName = opts.phase === 2 ? 'phase2-jobs.json' : 'phase1-jobs.json';
  const planPath = path.join(DATA_ROOT, planFileName);
  const plan = existsSync(planPath)
    ? JSON.parse(await fs.readFile(planPath, 'utf8'))
    : opts.phase === 2
      ? await planPhase2Jobs()
      : await planPhase1Jobs();

  const startedAt = Date.now();
  const vectorJobs = plan.jobs.filter(j => j.pipeline === 'vector_frq' || j.pipeline === 'vector_mcq');
  const vlmJobs = plan.jobs.filter(j => j.pipeline === 'vlm_scanned_exam');

  const completedReports = new Map();
  // Deduplicated blind-solve task registry keyed by `${pdfPath}::${qNum}` so shared compilations solve once!
  const blindTaskGroups = new Map();

  const enqueueBlindTask = (pdfKey, task, outDir, batch, qaReport) => {
    const groupKey = `${pdfKey}::${task.questionRecord.number}`;
    if (!blindTaskGroups.has(groupKey)) {
      blindTaskGroups.set(groupKey, {
        primaryTask: task,
        mirrors: [{ questionRecord: task.questionRecord, outDir, batch, qaReport }],
      });
    } else {
      blindTaskGroups.get(groupKey).mirrors.push({
        questionRecord: task.questionRecord,
        outDir,
        batch,
        qaReport,
      });
    }
  };

  // ============================================================================
  // STAGE 1: Vector FRQ (27 pairs) + Vector MCQ (22 exams)
  // ============================================================================
  if (opts.stage === 'all' || opts.stage === 'vector') {
    console.log(`\n[Stage 1] Running ${vectorJobs.length} editable vector jobs (concurrency=${opts.vectorConcurrency})...`);
    let vIdx = 0;
    async function vectorWorker() {
      while (vIdx < vectorJobs.length) {
        const idx = vIdx++;
        const job = vectorJobs[idx];
        const outDir = path.join(BATCHES_DIR, job.jobId);
        const cached = await readExistingJobCheckpoint(job, opts.force);

        if (cached && (!job.requireDualBlindSolve || cached.qaReport.dualBlindCompleted)) {
          completedReports.set(job.jobId, cached.qaReport);
          console.log(`  [skip-cached ${idx + 1}/${vectorJobs.length}] ${job.jobId} -> ${cached.batch.questions.length} items`);
          continue;
        }

        const t0 = Date.now();
        try {
          let qa;
          if (job.pipeline === 'vector_frq') {
            qa = await sliceAndVerifyFrqPair({
              qpPath: job.qpPath,
              sgPath: job.sgPath,
              courseId: job.courseId,
              year: job.year,
              sourceId: job.jobId,
              sourceTitle: job.title,
              outDir,
              owner: opts.owner,
            });
          } else {
            qa = await sliceAndVerifyExamPdf({
              pdfPath: job.pdfPath,
              answerPdfPath: job.answerPdfPath || null,
              courseId: job.courseId,
              year: job.year,
              sourceId: job.jobId,
              sourceTitle: job.title,
              outDir,
              owner: opts.owner,
              questionNumberRange: job.questionNumberRange || null,
            });
          }

          // Check if single-grid-key vector MCQ needs Dual-Model Blind Verification
          const batch = JSON.parse(await fs.readFile(path.join(outDir, 'import-batch.json'), 'utf8'));
          const isOfficiallyVerified =
            job.pipeline === 'vector_frq' ||
            String(qa.answerVerification?.provenanceLevel || '').startsWith('level_a');

          if (job.pipeline === 'vector_mcq') {
            const needFullBlind = job.requireDualBlindSolve && !isOfficiallyVerified;
            const subj = TARGET_SUBJECT_BY_ID.get(job.courseId);
            const pdfSignature = path.basename(job.pdfPath);
            for (const q of batch.questions) {
              if (q.type !== 'choice' || q.multiSelect) continue;
              const needItemBlind =
                needFullBlind ||
                !q.answer ||
                (q.reviewFlags || []).some(f => f.includes('official_tables_answer_conflict') || f.includes('missing_or_out_of_range_answer_key'));
              if (!needItemBlind) continue;
              const slicePaths = q.questionImages.map(fid => path.join(outDir, 'slices', `${fid}.png`));
              enqueueBlindTask(
                pdfSignature,
                {
                  questionRecord: q,
                  sliceFilePaths: slicePaths,
                  optionLabels: q.optionLabels,
                  courseLabel: subj?.full || job.courseId,
                  printedKey: q.answer || '',
                },
                outDir,
                batch,
                qa
              );
            }
          }

          completedReports.set(job.jobId, qa);
          const sec = ((Date.now() - t0) / 1000).toFixed(1);
          const count = qa.activeQuestionsInBatch ?? qa.contractCheck?.actualTotal ?? batch.questions.length;
          console.log(
            `  [vector ${idx + 1}/${vectorJobs.length}] ${job.jobId} (${sec}s) -> items=${count}, ready=${qa.autoReadyCount}, review=${qa.needsReviewCount}, contract=${qa.contractCheck?.passed}`
          );
        } catch (err) {
          console.error(`  [ERROR vector] ${job.jobId}:`, err.message);
          throw err;
        }
      }
    }
    await Promise.all(Array.from({ length: opts.vectorConcurrency }, () => vectorWorker()));
  }

  // ============================================================================
  // STAGE 2: VLM Scanned & 2024-2025 APAC Exams (21 jobs) + Global Dual-Blind Pass
  // ============================================================================
  const deferredKeyReads = [];
  if (opts.stage === 'all' || opts.stage === 'vlm') {
    // If stage === 'vlm', also check if any vector_mcq (full blind-solve OR isolated missing/conflicted key item) needs blind solve!
    if (opts.stage === 'vlm') {
      for (const job of vectorJobs.filter(j => j.pipeline === 'vector_mcq')) {
        const outDir = path.join(BATCHES_DIR, job.jobId);
        const qaPath = path.join(outDir, 'qa-report.json');
        const batchPath = path.join(outDir, 'import-batch.json');
        if (!existsSync(qaPath) || !existsSync(batchPath)) continue;
        const qa = JSON.parse(await fs.readFile(qaPath, 'utf8'));
        if (qa.dualBlindCompleted) continue;
        const isOfficiallyVerified = String(qa.answerVerification?.provenanceLevel || '').startsWith('level_a');
        const needFullBlind = job.requireDualBlindSolve && !isOfficiallyVerified;
        const batch = JSON.parse(await fs.readFile(batchPath, 'utf8'));
        const subj = TARGET_SUBJECT_BY_ID.get(job.courseId);
        const pdfSignature = path.basename(job.pdfPath);
        for (const q of batch.questions) {
          if (q.type !== 'choice' || q.multiSelect || q.answerSuggestion) continue;
          const needItemBlind =
            needFullBlind ||
            !q.answer ||
            (q.reviewFlags || []).some(f => f.includes('official_tables_answer_conflict') || f.includes('missing_or_out_of_range_answer_key'));
          if (!needItemBlind) continue;
          enqueueBlindTask(
            pdfSignature,
            {
              questionRecord: q,
              sliceFilePaths: q.questionImages.map(fid => path.join(outDir, 'slices', `${fid}.png`)),
              optionLabels: q.optionLabels,
              courseLabel: subj?.full || job.courseId,
              printedKey: q.answer || '',
            },
            outDir,
            batch,
            qa
          );
        }
      }
    }

    console.log(`\n[Stage 2A - 4B Resident] Visual localization across ${vlmJobs.length} scanned/APAC exams (concurrency=${opts.vlmConcurrency})...`);
    let sIdx = 0;
    async function vlmSlicerWorker() {
      while (sIdx < vlmJobs.length) {
        const idx = sIdx++;
        const job = vlmJobs[idx];
        const outDir = path.join(BATCHES_DIR, job.jobId);
        const cached = await readExistingJobCheckpoint(job, opts.force);
        if (cached) {
          completedReports.set(job.jobId, cached.qaReport);
          console.log(`  [skip-cached ${idx + 1}/${vlmJobs.length}] ${job.jobId} -> ${cached.batch.questions.length} items`);
          continue;
        }

        // Also reuse Stage-2A slice checkpoint if slicing succeeded earlier and only Stage-2B Dual-Blind remains!
        const qaPath = path.join(outDir, 'qa-report.json');
        const batchPath = path.join(outDir, 'import-batch.json');
        if (!opts.force && existsSync(qaPath) && existsSync(batchPath)) {
          try {
            const prevQa = JSON.parse(await fs.readFile(qaPath, 'utf8'));
            const prevBatch = JSON.parse(await fs.readFile(batchPath, 'utf8'));
            if (prevQa?.curriculumPreflight?.subjects && !prevQa.dualBlindCompleted) {
              const subj = TARGET_SUBJECT_BY_ID.get(job.courseId);
              let queued = 0;
              for (const q of prevBatch.questions) {
                if (q.type !== 'choice' || q.multiSelect) continue;
                const needSolve =
                  (job.blindSolveMode || 'key_table_plus_disputes') === 'all_questions' ||
                  !q.answer ||
                  q.answerProvenance !== 'dual_vlm_key_table_agreed';
                if (needSolve) {
                  queued++;
                  enqueueBlindTask(
                    job.jobId,
                    {
                      questionRecord: q,
                      sliceFilePaths: q.questionImages.map(fid => path.join(outDir, 'slices', `${fid}.png`)),
                      optionLabels: q.optionLabels,
                      courseLabel: subj?.full || job.courseId,
                      printedKey: q.answer || '',
                    },
                    outDir,
                    prevBatch,
                    prevQa
                  );
                }
              }
              if (queued === 0) {
                prevQa.dualBlindCompleted = true;
                await fs.writeFile(qaPath, JSON.stringify(prevQa, null, 2), 'utf8');
              }
              completedReports.set(job.jobId, prevQa);
              console.log(`  [reuse-sliced ${idx + 1}/${vlmJobs.length}] ${job.jobId} -> items=${prevBatch.questions.length}, blindQueue=${queued}`);
              continue;
            }
          } catch {}
        }

        const t0 = Date.now();
        const res = await sliceScannedExamWithVlm({
          pdfPath: job.pdfPath,
          answerPdfPath: job.answerPdfPath || null,
          courseId: job.courseId,
          year: job.year,
          sourceId: job.jobId,
          sourceTitle: job.title,
          outDir,
          blindSolveMode: job.blindSolveMode || 'key_table_plus_disputes',
          owner: opts.owner,
          deferStrongModelKeyRead: true,
        });

        if (res.deferredKeyReadTask) {
          deferredKeyReads.push({ job, ...res.deferredKeyReadTask });
        }
        for (const task of res.blindSolveTasks) {
          enqueueBlindTask(job.jobId, task, outDir, res.batch, res.qaReport);
        }
        if (!res.blindSolveTasks.length && !res.deferredKeyReadTask) {
          res.qaReport.dualBlindCompleted = true;
          await fs.writeFile(path.join(outDir, 'qa-report.json'), JSON.stringify(res.qaReport, null, 2), 'utf8');
        }
        completedReports.set(job.jobId, res.qaReport);
        const sec = ((Date.now() - t0) / 1000).toFixed(1);
        console.log(
          `  [vlm-slice ${idx + 1}/${vlmJobs.length}] ${job.jobId} (${sec}s) -> mcqs=${res.qaReport.mcqCount}, frqs=${res.qaReport.frqCount}, blindQueue=${res.blindSolveTasks.length}`
        );
      }
    }
    await Promise.all(Array.from({ length: opts.vlmConcurrency }, () => vlmSlicerWorker()));

    // First execute 4B + 8B Dual-Blind Verification across all currently queued tasks,
    // wait: if deferredKeyReads discovers any new 4B-vs-8B key table dispute on a 2016-2021 CB scan,
    // let's run Dual-Blind on primary tasks FIRST (Pass 1 uses already-warm 4B, Pass 2 loads 8B),
    // and THEN while 8B is warm in VRAM, run deferredKeyReads with 8B!
    const uniqueGroups = [...blindTaskGroups.values()];
    if (uniqueGroups.length > 0) {
      console.log(`\n[Stage 2B - Dual-Model Blind Verifier] Verifying ${uniqueGroups.length} unique questions (4B pass -> 8B pass)...`);
      const primaryTasks = uniqueGroups.map(g => g.primaryTask);
      const summary = await runDualModelBlindVerificationBatch(primaryTasks, {
        concurrency: opts.vlmConcurrency,
        onProgress: (pass, done, total) => {
          if (done % 25 === 0 || done === total) {
            console.log(`  [${pass}] ${done}/${total}`);
          }
        },
      });
      console.log(`  Dual-Blind Summary:`, JSON.stringify(summary));

      // Mirror verified answers & answerSuggestions to any shared compilation mirror & persist files!
      const dirtyBatches = new Map();
      for (const grp of uniqueGroups) {
        const src = grp.primaryTask.questionRecord;
        for (const m of grp.mirrors) {
          if (m.questionRecord !== src) {
            m.questionRecord.answer = src.answer;
            m.questionRecord.answerProvenance = src.answerProvenance;
            m.questionRecord.answerSuggestion = src.answerSuggestion;
            m.questionRecord.reviewFlags = [...src.reviewFlags];
            m.questionRecord.status = 'needs_review';
          }
          m.qaReport.dualBlindCompleted = true;
          dirtyBatches.set(m.outDir, { batch: m.batch, qaReport: m.qaReport });
        }
      }
      for (const [outDir, { batch, qaReport }] of dirtyBatches.entries()) {
        qaReport.autoReadyCount = batch.questions.filter(q => q.status === 'ready').length;
        qaReport.needsReviewCount = batch.questions.filter(q => q.status === 'needs_review').length;
        await fs.writeFile(path.join(outDir, 'import-batch.json'), JSON.stringify(batch, null, 2), 'utf8');
        await fs.writeFile(path.join(outDir, 'qa-report.json'), JSON.stringify(qaReport, null, 2), 'utf8');
      }
    }

    // While 8B is warm in VRAM, cross-read all deferred scanned Answer Key pages with 8B!
    if (deferredKeyReads.length > 0) {
      console.log(`\n[Stage 2C - 8B Key Cross-Read] Cross-verifying answer key tables across ${deferredKeyReads.length} scanned exams...`);
      const extraDisputeTasks = [];
      for (const dk of deferredKeyReads) {
        const keys8b = new Map();
        for (const kp of dk.candidateKeyPageBuffers) {
          const map8 = await readAnswerKeyPageWithModel(MODEL_STRONG, kp.pngBuffer, 95);
          for (const [n, a] of map8.entries()) keys8b.set(n, a);
        }
        for (const q of dk.batch.questions) {
          if (q.type !== 'choice') continue;
          const item = dk.extractedByNum.get(q.number);
          const lookupNum = item?.rawPrintedNumber && dk.keys4b.has(item.rawPrintedNumber) ? item.rawPrintedNumber : q.number;
          const k4 = dk.keys4b.get(lookupNum) || '';
          const k8 = keys8b.get(lookupNum) || '';
          if (k4 && k8 && k4 === k8 && dk.expectedOptionLabels.includes(k8)) {
            if (!q.answer) q.answer = k8;
            if (q.answerProvenance === 'vlm_pending_blind_check') {
              q.answerProvenance = 'dual_vlm_key_table_agreed';
            }
          } else if (dk.blindSolveMode !== 'all_questions' && (!q.answerSuggestion) && item) {
            // Newly discovered 4B vs 8B key table disagreement on a 2016-2021 CB scan -> blind-solve it!
            extraDisputeTasks.push({
              task: {
                questionRecord: q,
                sliceFilePaths: item.sliceFilePaths,
                optionLabels: dk.expectedOptionLabels,
                courseLabel: dk.courseLabel,
                printedKey: dk.expectedOptionLabels.includes(k8 || k4) ? (k8 || k4) : '',
              },
              dk,
            });
          }
        }
        dk.qaReport.dualVlmKeyAgreedCount = dk.batch.questions.filter(q => q.answerProvenance === 'dual_vlm_key_table_agreed').length;
        dk.qaReport.dualBlindCompleted = true;
      }

      if (extraDisputeTasks.length > 0) {
        console.log(`  Running Dual-Blind Solver on ${extraDisputeTasks.length} key-table dispute/missing items...`);
        await runDualModelBlindVerificationBatch(
          extraDisputeTasks.map(x => x.task),
          { concurrency: opts.vlmConcurrency }
        );
      }

      for (const dk of deferredKeyReads) {
        await fs.writeFile(path.join(dk.outDir, 'import-batch.json'), JSON.stringify(dk.batch, null, 2), 'utf8');
        await fs.writeFile(path.join(dk.outDir, 'qa-report.json'), JSON.stringify(dk.qaReport, null, 2), 'utf8');
      }
    }
  }

  // Summarize all completed batches on disk
  const allReports = [];
  let totalQuestions = 0;
  let totalReady = 0;
  let totalNeedsReview = 0;
  const byCourse = {};

  for (const job of plan.jobs) {
    const qaPath = path.join(BATCHES_DIR, job.jobId, 'qa-report.json');
    const batchPath = path.join(BATCHES_DIR, job.jobId, 'import-batch.json');
    if (!existsSync(qaPath) || !existsSync(batchPath)) continue;
    const qa = JSON.parse(await fs.readFile(qaPath, 'utf8'));
    const batch = JSON.parse(await fs.readFile(batchPath, 'utf8'));
    const qCount = batch.questions.length;
    const rCount = batch.questions.filter(q => q.status === 'ready').length;
    const nrCount = batch.questions.filter(q => q.status === 'needs_review').length;
    totalQuestions += qCount;
    totalReady += rCount;
    totalNeedsReview += nrCount;
    byCourse[job.courseId] ??= { jobs: 0, questions: 0, ready: 0, needsReview: 0, mcq: 0, frq: 0 };
    byCourse[job.courseId].jobs++;
    byCourse[job.courseId].questions += qCount;
    byCourse[job.courseId].ready += rCount;
    byCourse[job.courseId].needsReview += nrCount;
    byCourse[job.courseId].mcq += batch.questions.filter(q => q.type === 'choice').length;
    byCourse[job.courseId].frq += batch.questions.filter(q => q.type === 'short').length;
    allReports.push({
      jobId: job.jobId,
      pipeline: job.pipeline,
      courseId: job.courseId,
      year: job.year,
      questions: qCount,
      ready: rCount,
      needsReview: nrCount,
      preflightOk: typeof qa.curriculumPreflight?.questions === 'number',
    });
  }

  const summary = {
    completedAt: new Date().toISOString(),
    elapsedSeconds: Number(((Date.now() - startedAt) / 1000).toFixed(1)),
    stageExecuted: opts.stage,
    plannedJobs: plan.totalJobs,
    completedJobsOnDisk: allReports.length,
    totalQuestions,
    totalReady,
    totalNeedsReview,
    byCourse,
    jobs: allReports,
  };

  const summaryFile = opts.phase === 2 ? 'phase2-batch-summary.json' : 'phase1-batch-summary.json';
  await fs.writeFile(path.join(DATA_ROOT, summaryFile), JSON.stringify(summary, null, 2), 'utf8');
  return summary;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const opts = parseArgs(process.argv.slice(2));
  const summary = await runPhase1Batch(opts);
  console.log(`\n=== PHASE ${opts.phase} BATCH SUMMARY ===`);
  console.log(JSON.stringify({ ...summary, jobs: undefined }, null, 2));
}
