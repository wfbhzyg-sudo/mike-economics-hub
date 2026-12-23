// Phase 1 is a pinned release. Reconcile new forms separately before approval.
// A sample or a different section of the same year is not a duplicate by default.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildManifest } from './build-manifest.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOURCE_ROOT = '/Users/yaoguangzhao/Desktop/AP 各科真题 PDF 高清可编辑/ap真题1';

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export async function planPhase1Jobs(sourceRoot = SOURCE_ROOT) {

  const outDir = path.resolve(__dirname, '../../local-data/ap-bank');
  // Never replace approved references with heuristic year matching.
  const evidence = path.join(outDir, 'phase1-evidence.json');
  const pinned = await fs.readFile(evidence, 'utf8').catch(e => {
    if (e.code !== 'ENOENT') throw e;
    return null;
  });
  if (pinned !== null) {
    const proof = JSON.parse(pinned);
    const plan = JSON.parse(await fs.readFile(path.join(outDir, 'phase1-jobs.json'), 'utf8'));
    if (plan.jobs.length !== 70 || !plan.jobs.every(j => proof[j.jobId]?.courseId === j.courseId &&
        path.resolve(sourceRoot,j.relPath) === (j.qpPath || j.pdfPath))) throw new Error('Reconcile approved sources first');
    return plan;
  }
  // New plans are proposals. Do not replace live sources or batch metadata.
  const manifest = await buildManifest(sourceRoot);
  await fs.mkdir(outDir, { recursive: true });


  const p1Active = manifest.records.filter(r => r.phase === 1 && r.status === 'active_ingest');
  const jobs = [];

  for (const courseId of ['calculus-ab', 'calculus-bc', 'statistics', 'precalculus']) {
    const courseRecs = p1Active.filter(r => r.subjectId === courseId);

    // 1. Pair FRQ Question Papers with FRQ Scoring Guidelines
    const frqQps = courseRecs.filter(r => r.role === 'frq_questions');
    const frqSgs = courseRecs.filter(r => r.role === 'frq_scoring_guidelines');
    const usedSgs = new Set();

    for (const qp of frqQps) {
      // Check if it's actually a 2021 scanned sample exam booklet (contains both MCQ & FRQ)
      if (/样题/.test(qp.relInSubj) && qp.pdfMeta?.textQuality === 'scanned_image') {
        jobs.push({
          jobId: `ap-${courseId}-${qp.primaryYear || 2021}-sample-scan`,
          pipeline: 'vlm_scanned_exam',
          blindSolveMode: 'all_questions',
          courseId,
          year: qp.primaryYear || 2021,
          title: `${qp.subjectLabel} · ${qp.primaryYear || 2021} 官方样题（扫描待审卷）`,
          pdfPath: path.join(sourceRoot, qp.relPath),
          relPath: qp.relPath,
          answerPdfPath: null,
          pages: qp.pdfMeta?.pages || 0,
        });
        continue;
      }

      const sg = frqSgs.find(
        s => !usedSgs.has(s.relPath) && s.primaryYear === qp.primaryYear && (s.setTag === qp.setTag || s.setTag === 'main' || qp.setTag === 'main')
      );
      if (sg) usedSgs.add(sg.relPath);
      const setSuffix = qp.setTag && qp.setTag !== 'main' ? `-${qp.setTag}` : '';
      jobs.push({
        jobId: `ap-${courseId}-${qp.primaryYear}-frq${setSuffix}`,
        pipeline: qp.pdfMeta?.textQuality === 'scanned_image' ? 'vlm_scanned_exam' : 'vector_frq',
        courseId,
        year: qp.primaryYear,
        title: `${qp.subjectLabel} · ${qp.primaryYear} 北美简答题 FRQ${setSuffix ? ' (' + qp.setTag + ')' : ''}`,
        qpPath: path.join(sourceRoot, qp.relPath),
        sgPath: sg ? path.join(sourceRoot, sg.relPath) : null,
        relPath: qp.relPath,
        sgRelPath: sg?.relPath || null,
        pages: qp.pdfMeta?.pages || 0,
      });
    }

    // 2. Pair MCQ / Full Practice Exams with any separate Answer Key PDFs
    const mcqExams = courseRecs.filter(r => r.role === 'mcq_or_full_exam');
    const mcqKeys = courseRecs.filter(r => r.role === 'mcq_or_full_answer_key');
    const usedKeys = new Set();

    for (const exam of mcqExams) {
      // Find matching separate answer key PDF in same subfolder or same year
      const examDir = path.dirname(exam.relInSubj);
      const sepKey = mcqKeys.find(
        k => !usedKeys.has(k.relPath) && (path.dirname(k.relInSubj) === examDir || k.primaryYear === exam.primaryYear)
      );
      if (sepKey) usedKeys.add(sepKey.relPath);

      const baseName = path.basename(exam.relInSubj);
      // Force VLM visual slicer for watermarked scans (AP Calc BC 2013), hybrid scan+vector-key (Stats 2017), garbled-OCR 2024 APAC (AP Calc BC 2024), and unnumbered 1-per-page 2025 Stats APAC
      const forceVlmVisual =
        baseName === 'AP Calc BC 2013.pdf' ||
        baseName === '2017 选择题.pdf' ||
        baseName === 'AP Calc BC 2024.pdf' ||
        baseName === '2025 AP统计 选择题+答案 亚太卷.pdf';

      const isScannedOrHybrid =
        forceVlmVisual ||
        exam.pdfMeta?.textQuality === 'scanned_image' ||
        exam.pdfMeta?.textQuality === 'sparse_or_hybrid';

      const isRecentApacOrThirdParty =
        (exam.primaryYear && exam.primaryYear >= 2024) ||
        exam.pdfMeta?.hasErrata ||
        Boolean(sepKey) ||
        /2021 Form I|ap-calc[- ]AB 2022|AP-calc[- ]BC 2022|2022 统计/i.test(baseName);

      // For 2021 Form I combined AB+BC compilation (80 MCQs, Q26 is also BC-only),
      // scope Calculus AB to [27, 80] pending individual AB eligibility review.
      const questionNumberRange =
        courseId === 'calculus-ab' && /2021 Form I/.test(baseName) ? [27, 80] : null;

      const baseSlug = slugify(path.basename(exam.relInSubj, '.pdf'));
      const jobId = `ap-${courseId}-${exam.primaryYear || 'unk'}-mcq-${baseSlug.slice(0, 20)}`;

      if (isScannedOrHybrid) {
        jobs.push({
          jobId,
          pipeline: 'vlm_scanned_exam',
          // Run full per-question Dual-Model Blind Solving on 2024-2025 / third-party / errata papers;
          // Run Dual-Model Visual Key-Table Cross-Read (+ blind solver on any conflict/missing) on 2013-2021 Official CB scans!
          blindSolveMode: (exam.primaryYear && exam.primaryYear >= 2024) || exam.pdfMeta?.hasErrata || Boolean(sepKey)
            ? 'all_questions'
            : 'key_table_plus_disputes',
          courseId,
          year: exam.primaryYear || 2024,
          title: `${exam.subjectLabel} · ${exam.primaryYear} 亚太/国际套卷 MCQ（视觉定位待审）`,
          pdfPath: path.join(sourceRoot, exam.relPath),
          answerPdfPath: sepKey ? path.join(sourceRoot, sepKey.relPath) : null,
          relPath: exam.relPath,
          answerRelPath: sepKey?.relPath || null,
          pages: exam.pdfMeta?.pages || 0,
        });
      } else {
        jobs.push({
          jobId,
          pipeline: 'vector_mcq',
          // Run Dual-Model Blind Solver verification & push as needs_review whenever an exam relies on a single retyped grid key
          requireDualBlindSolve: isRecentApacOrThirdParty,
          questionNumberRange,
          courseId,
          year: exam.primaryYear || 2022,
          title: `${exam.subjectLabel} · ${exam.primaryYear} ${isRecentApacOrThirdParty ? '国际套卷 MCQ（双盲核验待审）' : '国际真题 MCQ'}`,
          pdfPath: path.join(sourceRoot, exam.relPath),
          answerPdfPath: sepKey ? path.join(sourceRoot, sepKey.relPath) : null,
          relPath: exam.relPath,
          answerRelPath: sepKey?.relPath || null,
          pages: exam.pdfMeta?.pages || 0,
        });
      }
    }
  }

  const plan = {
    generatedAt: new Date().toISOString(),
    phase1ActivePdfFiles: p1Active.length,
    totalJobs: jobs.length,
    countsByPipeline: {
      vector_mcq: jobs.filter(j => j.pipeline === 'vector_mcq').length,
      vector_frq: jobs.filter(j => j.pipeline === 'vector_frq').length,
      vlm_scanned_exam: jobs.filter(j => j.pipeline === 'vlm_scanned_exam').length,
      vector_mcq_with_blind_solve: jobs.filter(j => j.pipeline === 'vector_mcq' && j.requireDualBlindSolve).length,
    },
    jobs,
  };

  await fs.writeFile(path.join(outDir, 'phase1-proposal.json'), JSON.stringify(plan, null, 2), 'utf8');
  return plan;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const plan = await planPhase1Jobs();
  console.log(JSON.stringify({ ...plan, jobs: undefined }, null, 2));
  for (const j of plan.jobs) {
    console.log(`  [${j.pipeline}${j.requireDualBlindSolve ? '+blindSolve' : j.blindSolveMode ? ':' + j.blindSolveMode : ''}] ${j.jobId} (${j.pages}p) -> ${j.relPath}${j.sgRelPath ? ' + SG' : j.answerRelPath ? ' + KEY' : ''}`);
  }
}
