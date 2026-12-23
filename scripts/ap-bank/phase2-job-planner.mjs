// Phase 2 Job Planner (Natural Sciences & Computer Science: 8 AP Subjects, 1,123 Source Files).
// Subjects: chemistry, biology, physics-1, physics-2, physics-c-mech, physics-c-em, csa, csp.
// 1) Rebuilds clean manifest (filtering student portfolio commentaries, cross-subject Physics 1 inside Physics 2, etc.)
// 2) Extracts pure vector 2018 Chemistry & 2012 Chemistry sub-PDFs from 758-page AP Chem 2012-2019.pdf
// 3) Synthesizes multi-page PDFs for image-screenshot exams (2025 Physics C E&M 24 JPGs + Key JPG; 2024 CSP Key JPG)
// 4) Pairs all FRQ QP + SG sets and MCQ + separate Key/SG sets into vector_frq, vector_mcq, and vlm_scanned_exam jobs.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { PDFDocument } from 'pdf-lib';
import sharp from 'sharp';
import { buildManifest } from './build-manifest.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOURCE_ROOT = '/Users/yaoguangzhao/Desktop/AP 各科真题 PDF 高清可编辑/ap真题1';
const OUT_DIR = path.resolve(__dirname, '../../local-data/ap-bank');
const SYNTH_DIR = path.join(OUT_DIR, 'synthesized-pdfs');

const PDFSEPARATE_BIN = existsSync('/opt/homebrew/bin/pdfseparate') ? '/opt/homebrew/bin/pdfseparate' : 'pdfseparate';
const PDFUNITE_BIN = existsSync('/opt/homebrew/bin/pdfunite') ? '/opt/homebrew/bin/pdfunite' : 'pdfunite';

const PHASE2_SUBJECTS = [
  'chemistry',
  'biology',
  'physics-1',
  'physics-2',
  'physics-c-mech',
  'physics-c-em',
  'csa',
  'csp',
];

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

async function synthesizePdfFromImages(imagePaths, outPdfPath) {
  if (existsSync(outPdfPath)) return outPdfPath;
  await fs.mkdir(path.dirname(outPdfPath), { recursive: true });
  const pdfDoc = await PDFDocument.create();
  for (const imgPath of imagePaths) {
    const raw = await fs.readFile(imgPath);
    const jpegBuf = await sharp(raw).rotate().jpeg({ quality: 90 }).toBuffer();
    const meta = await sharp(jpegBuf).metadata();
    const jpg = await pdfDoc.embedJpg(jpegBuf);
    // Normalize page width to 612pt (standard US Letter 72dpi baseWidth) preserving aspect ratio
    const pageW = 612;
    const pageH = Math.round((meta.height / meta.width) * pageW);
    const page = pdfDoc.addPage([pageW, pageH]);
    page.drawImage(jpg, { x: 0, y: 0, width: pageW, height: pageH });
  }
  await fs.writeFile(outPdfPath, await pdfDoc.save());
  return outPdfPath;
}

async function extractPdfPageRange(srcPdfPath, firstPage, lastPage, outPdfPath) {
  if (existsSync(outPdfPath)) return outPdfPath;
  await fs.mkdir(path.dirname(outPdfPath), { recursive: true });
  const tmpDir = path.join(SYNTH_DIR, `tmp-${process.pid}-${Date.now()}`);
  await fs.mkdir(tmpDir, { recursive: true });
  try {
    const pattern = path.join(tmpDir, 'p-%04d.pdf');
    await execFileAsync(PDFSEPARATE_BIN, ['-f', String(firstPage), '-l', String(lastPage), srcPdfPath, pattern], {
      timeout: 60000,
    });
    const partFiles = [];
    for (let p = firstPage; p <= lastPage; p++) {
      partFiles.push(path.join(tmpDir, `p-${String(p).padStart(4, '0')}.pdf`));
    }
    await execFileAsync(PDFUNITE_BIN, [...partFiles, outPdfPath], { timeout: 60000 });
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
  return outPdfPath;
}

export async function planPhase2Jobs(sourceRoot = SOURCE_ROOT) {
  await fs.mkdir(SYNTH_DIR, { recursive: true });
  const manifest = await buildManifest(sourceRoot);
  await fs.writeFile(path.join(OUT_DIR, 'ap-source-manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');

  const p2All = manifest.records.filter(r => r.phase === 2);
  const p2Active = p2All.filter(r => r.status === 'active_ingest');
  const jobs = [];

  for (const courseId of PHASE2_SUBJECTS) {
    const courseRecs = p2Active.filter(r => r.subjectId === courseId);

    // -------------------------------------------------------------------------
    // Special Subject Synthesis & Pre-Pairing Adjustments
    // -------------------------------------------------------------------------
    if (courseId === 'chemistry') {
      // Extract 2018 Editable Vector Practice Exam (p.50..136) from 758p compilation (replaces scanned AP Chem 2018.pdf)!
      // Note: p.560..758 of AP Chem 2012-2019.pdf are 2010-2016 FRQs (2014-2016 already ingested via standalone North America FRQs; 2010-2013 pre-CED legacy).
      const compRec = courseRecs.find(r => path.basename(r.relInSubj) === 'AP Chem 2012-2019.pdf');
      if (compRec) {
        const compFull = path.join(sourceRoot, compRec.relPath);
        const chem2018Vec = await extractPdfPageRange(compFull, 50, 136, path.join(SYNTH_DIR, 'ap-chemistry-2018-vector.pdf'));

        jobs.push({
          jobId: 'ap-chemistry-2018-mcq-vector-ipe',
          pipeline: 'vector_mcq',
          requireDualBlindSolve: false,
          courseId: 'chemistry',
          year: 2018,
          title: 'AP 化学 · 2018 国际真题 MCQ（合集矢量提取版）',
          pdfPath: chem2018Vec,
          answerPdfPath: null,
          relPath: compRec.relPath + '#p50-136',
          pages: 87,
        });
      }
    }

    if (courseId === 'physics-c-em') {
      // Synthesize 2025 Physics C E&M Asia-Pacific screenshot folder (19 MCQ JPGs + 5 FRQ JPGs + 1 Key JPG) into PDFs!
      const jpgRecs = courseRecs.filter(r => r.ext === '.jpg' && /物理c电磁学\+2025/.test(r.relInSubj));
      if (jpgRecs.length > 0) {
        const mcqJpgs = jpgRecs.filter(r => /电磁学选择\//.test(r.relInSubj)).sort((a, b) => a.relInSubj.localeCompare(b.relInSubj));
        const frqJpgs = jpgRecs.filter(r => /电磁学简答\//.test(r.relInSubj)).sort((a, b) => a.relInSubj.localeCompare(b.relInSubj));
        const keyJpgs = jpgRecs.filter(r => /选择答案\//.test(r.relInSubj));
        const orderedExamImgs = [...mcqJpgs, ...frqJpgs].map(r => path.join(sourceRoot, r.relPath));
        if (orderedExamImgs.length > 0) {
          const examPdf = await synthesizePdfFromImages(orderedExamImgs, path.join(SYNTH_DIR, 'ap-physics-c-em-2025-apac.pdf'));
          const keyPdf = keyJpgs.length > 0
            ? await synthesizePdfFromImages(keyJpgs.map(r => path.join(sourceRoot, r.relPath)), path.join(SYNTH_DIR, 'ap-physics-c-em-2025-key.pdf'))
            : null;
          jobs.push({
            jobId: 'ap-physics-c-em-2025-mcq-apac-synth',
            pipeline: 'vlm_scanned_exam',
            blindSolveMode: 'all_questions',
            courseId: 'physics-c-em',
            year: 2025,
            title: 'AP 物理 C 电磁 · 2025 亚太真题（多图合成视觉定位待审）',
            pdfPath: examPdf,
            answerPdfPath: keyPdf,
            relPath: '2026物理C电磁学/物理c电磁学+2025 (24张原卷图合成)',
            answerRelPath: keyJpgs[0]?.relPath || null,
            pages: orderedExamImgs.length,
          });
        }
      }
    }

    // Filter out non-PDF records (already handled above) and special files handled explicitly
    const pdfRecs = courseRecs.filter(r => {
      if (r.ext !== '.pdf') return false;
      const bn = path.basename(r.relInSubj);
      if (courseId === 'chemistry' && (bn === 'AP Chem 2012-2019.pdf' || bn === 'AP Chem 2018.pdf')) return false; // replaced by extracted 2018 vector + 2012 scan!
      if (courseId === 'physics-1' && /\/2015\/[34]\.pdf$/.test(r.relInSubj)) return false; // 3.pdf & 4.pdf are Physics 2 2015
      if (courseId === 'physics-c-mech' && /AP Physics C_EM Practice Exam/i.test(bn)) return false; // cross-subject E&M duplicate misfiled in Mechanics folder
      return true;
    });

    // Reclassify special mislabeled full exams / keys
    const frqQps = [];
    const frqSgs = [];
    const mcqExams = [];
    const mcqKeys = [];

    for (const r of pdfRecs) {
      const bn = path.basename(r.relInSubj);
      if (courseId === 'physics-1' && /\/2015\/2\.pdf$/.test(r.relInSubj)) {
        frqSgs.push(r);
        continue;
      }
      if (courseId === 'physics-c-mech' && bn === 'AP 物理C 力学.pdf' && r.primaryYear === 2024) {
        mcqExams.push({ ...r, role: 'mcq_or_full_exam' });
        continue;
      }
      if (courseId === 'physics-c-mech' && bn === '物理c力学5分答案.pdf' && r.primaryYear === 2024) {
        mcqKeys.push({ ...r, role: 'mcq_or_full_answer_key' });
        continue;
      }
      if (courseId === 'csp' && /^AP CSP-201[68]\.pdf$/i.test(bn)) {
        // Cross-folder 2-page cover duplicate of 计算机 CSP 2016.pdf / 2018 选择题CSP.pdf!
        continue;
      }
      if (r.role === 'frq_questions') frqQps.push(r);
      else if (r.role === 'frq_scoring_guidelines') frqSgs.push(r);
      else if (r.role === 'mcq_or_full_exam') mcqExams.push(r);
      else if (r.role === 'mcq_or_full_answer_key') mcqKeys.push(r);
    }

    // 1. Pair FRQ Question Papers with FRQ Scoring Guidelines
    const usedSgs = new Set();
    for (const qp of frqQps) {
      if (/样题/.test(qp.relInSubj) && qp.pdfMeta?.textQuality === 'scanned_image') {
        jobs.push({
          jobId: `ap-${courseId}-${qp.primaryYear || 2021}-sample-scan`,
          pipeline: 'vlm_scanned_exam',
          blindSolveMode: 'all_questions',
          courseId,
          year: qp.primaryYear || 2021,
          title: `${qp.subjectLabel} · ${qp.primaryYear || 2021} 官方样题（扫描待审卷）`,
          pdfPath: path.join(sourceRoot, qp.relPath),
          answerPdfPath: null,
          relPath: qp.relPath,
          pages: qp.pdfMeta?.pages || 0,
        });
        continue;
      }

      // Prefer exact setTag match first, then fallback to 'main'
      let sg = frqSgs.find(s => !usedSgs.has(s.relPath) && s.primaryYear === qp.primaryYear && s.setTag === qp.setTag);
      if (!sg) {
        sg = frqSgs.find(
          s => !usedSgs.has(s.relPath) && s.primaryYear === qp.primaryYear && (s.setTag === 'main' || qp.setTag === 'main')
        );
      }
      if (sg) usedSgs.add(sg.relPath);

      const setSuffix = qp.setTag && qp.setTag !== 'main' ? `-${qp.setTag}` : '';
      const jobId = `ap-${courseId}-${qp.primaryYear || 'unk'}-frq${setSuffix}`;

      if (qp.pdfMeta?.textQuality === 'scanned_image') {
        jobs.push({
          jobId,
          pipeline: 'vlm_scanned_exam',
          blindSolveMode: 'key_table_plus_disputes',
          courseId,
          year: qp.primaryYear || 2025,
          title: `${qp.subjectLabel} · ${qp.primaryYear} 北美简答题 FRQ（扫描待审卷）`,
          pdfPath: path.join(sourceRoot, qp.relPath),
          answerPdfPath: sg ? path.join(sourceRoot, sg.relPath) : null,
          relPath: qp.relPath,
          answerRelPath: sg?.relPath || null,
          pages: qp.pdfMeta?.pages || 0,
        });
      } else {
        jobs.push({
          jobId,
          pipeline: 'vector_frq',
          courseId,
          year: qp.primaryYear || 2024,
          title: `${qp.subjectLabel} · ${qp.primaryYear} 北美简答题 FRQ${setSuffix ? ' (' + qp.setTag + ')' : ''}`,
          qpPath: path.join(sourceRoot, qp.relPath),
          sgPath: sg ? path.join(sourceRoot, sg.relPath) : null,
          relPath: qp.relPath,
          sgRelPath: sg?.relPath || null,
          pages: qp.pdfMeta?.pages || 0,
        });
      }
    }

    // 2. Pair MCQ / Full Practice Exams with separate Answer Key PDFs (or synthesized JPG keys)
    // Deduplicate same (year, setTag) MCQ exams across twin folders (e.g. Biology twin directories)
    const seenMcqYearSet = new Set();
    const usedKeys = new Set();

    for (const exam of mcqExams) {
      const ySetKey = `${exam.primaryYear}:${exam.setTag || 'main'}:${/样题/.test(exam.relInSubj) ? 'sample' : 'exam'}`;
      if (exam.primaryYear && seenMcqYearSet.has(ySetKey)) continue;
      if (exam.primaryYear) seenMcqYearSet.add(ySetKey);

      const examDir = path.dirname(exam.relInSubj);
      let sepKeyPath = null;
      let sepKeyRel = null;
      const sepKey = mcqKeys.find(
        k => !usedKeys.has(k.relPath) && (path.dirname(k.relInSubj) === examDir || k.primaryYear === exam.primaryYear)
      );
      if (sepKey) {
        usedKeys.add(sepKey.relPath);
        sepKeyPath = path.join(sourceRoot, sepKey.relPath);
        sepKeyRel = sepKey.relPath;
      } else if (courseId === 'csp' && exam.primaryYear === 2024) {
        // Synthesize 2024真题 CSP/2024-05-11 222338.jpg into ap-csp-2024-key.pdf!
        const jpgKey = courseRecs.find(r => r.ext === '.jpg' && /2024真题 CSP/.test(r.relInSubj));
        if (jpgKey) {
          sepKeyPath = await synthesizePdfFromImages([path.join(sourceRoot, jpgKey.relPath)], path.join(SYNTH_DIR, 'ap-csp-2024-key.pdf'));
          sepKeyRel = jpgKey.relPath;
        }
      }

      const isScannedOrHybrid =
        exam.pdfMeta?.textQuality === 'scanned_image' ||
        exam.pdfMeta?.textQuality === 'sparse_or_hybrid' ||
        /qp-2024-Physics\+1\.pdf$/i.test(exam.relInSubj);

      // Note: Chem 2024 (qp-2024-chemistry + sg-2024-chemistry), Physics 1 2021 (TB + SG_InternationalExam2021MCQ),
      // and CSP 2020/2021 (-mcq.pdf + -mcq-answers.pdf) have Official CB separate Answer/SG PDFs,
      // whereas Physics 1 2024 (ms-2024-Physics+1.pdf) is a 2024 APAC answer sheet!
      const isOfficialSeparateSg =
        sepKeyRel && /sg-2024-chemistry|SG_InternationalExam2021MCQ|-mcq-answers\.pdf$/i.test(sepKeyRel);

      const isRecentApacOrThirdParty =
        (!isOfficialSeparateSg && exam.primaryYear && exam.primaryYear >= 2024) ||
        exam.pdfMeta?.hasErrata ||
        (!isOfficialSeparateSg && Boolean(sepKeyPath)) ||
        /2021 Form I/i.test(path.basename(exam.relInSubj));

      const baseSlug = slugify(path.basename(exam.relInSubj, '.pdf')) || 'exam';
      const jobId = `ap-${courseId}-${exam.primaryYear || 'unk'}-mcq-${baseSlug.slice(0, 20)}`;

      if (isScannedOrHybrid) {
        jobs.push({
          jobId,
          pipeline: 'vlm_scanned_exam',
          blindSolveMode: isRecentApacOrThirdParty ? 'all_questions' : 'key_table_plus_disputes',
          courseId,
          year: exam.primaryYear || 2024,
          title: `${exam.subjectLabel} · ${exam.primaryYear} 亚太/国际套卷 MCQ（视觉定位待审）`,
          pdfPath: path.join(sourceRoot, exam.relPath),
          answerPdfPath: sepKeyPath,
          relPath: exam.relPath,
          answerRelPath: sepKeyRel,
          pages: exam.pdfMeta?.pages || 0,
        });
      } else {
        jobs.push({
          jobId,
          pipeline: 'vector_mcq',
          requireDualBlindSolve: isRecentApacOrThirdParty,
          courseId,
          year: exam.primaryYear || 2022,
          title: `${exam.subjectLabel} · ${exam.primaryYear} ${isRecentApacOrThirdParty ? '亚太卷 MCQ（双盲核验待审）' : '国际真题 MCQ'}`,
          pdfPath: path.join(sourceRoot, exam.relPath),
          answerPdfPath: sepKeyPath,
          relPath: exam.relPath,
          answerRelPath: sepKeyRel,
          pages: exam.pdfMeta?.pages || 0,
        });
      }
    }
  }

  const plan = {
    generatedAt: new Date().toISOString(),
    phase: 2,
    phase2TotalScannedFiles: p2All.length,
    phase2ActiveFiles: p2Active.length,
    totalJobs: jobs.length,
    countsByPipeline: {
      vector_mcq: jobs.filter(j => j.pipeline === 'vector_mcq').length,
      vector_frq: jobs.filter(j => j.pipeline === 'vector_frq').length,
      vlm_scanned_exam: jobs.filter(j => j.pipeline === 'vlm_scanned_exam').length,
      vector_mcq_with_blind_solve: jobs.filter(j => j.pipeline === 'vector_mcq' && j.requireDualBlindSolve).length,
    },
    countsByCourse: Object.fromEntries(
      PHASE2_SUBJECTS.map(cid => [
        cid,
        {
          total: jobs.filter(j => j.courseId === cid).length,
          vector_mcq: jobs.filter(j => j.courseId === cid && j.pipeline === 'vector_mcq').length,
          vector_frq: jobs.filter(j => j.courseId === cid && j.pipeline === 'vector_frq').length,
          vlm_scanned_exam: jobs.filter(j => j.courseId === cid && j.pipeline === 'vlm_scanned_exam').length,
        },
      ])
    ),
    jobs,
  };

  await fs.writeFile(path.join(OUT_DIR, 'phase2-jobs.json'), JSON.stringify(plan, null, 2), 'utf8');
  return plan;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const plan = await planPhase2Jobs();
  console.log(JSON.stringify({ ...plan, jobs: undefined }, null, 2));
  for (const j of plan.jobs) {
    console.log(
      `  [${j.pipeline}${j.requireDualBlindSolve ? '+blindSolve' : j.blindSolveMode ? ':' + j.blindSolveMode : ''}] ${j.jobId} (${j.pages}p) -> ${j.relPath}${j.sgRelPath ? ' + SG' : j.answerRelPath ? ' + KEY' : ''}`
    );
  }
}
