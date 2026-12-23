// Phase 3 Job Planner (History, Social Sciences & English Language: 6 AP Subjects, 681 Source Files).
// Subjects: world-history, us-history, euro-history, human-geography, comp-gov, english-lang.
// 1) Rebuilds clean manifest via buildManifest() (with applyPhase3SourcePolicy).
// 2) Extracts clean official sub-PDFs from multi-year compilations (Human Geography 2016 Released MCQ p.98-131;
//    Human Geography 2018 & 2017 official vector FRQ+SG p.1-22).
// 3) Synthesizes pure official Scoring Guidelines PDFs from official CB "-apc-" / Sample Response packets
//    (strictly extracting only pages bearing official "Scoring Guidelines" headers and excluding all student samples & commentary)
//    for World History 2018, European History 2021-2024, Human Geography 2022 Set 1, and Comparative Government 2023-2024.
// 4) Synthesizes verifiable PDFs for standalone paired third-party answer-key JPGs (US History 2024/2025 APAC,
//    European History 2024 APAC, English Language 2024 NA & APAC).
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

const PDFTOTEXT_BIN = existsSync('/opt/homebrew/bin/pdftotext') ? '/opt/homebrew/bin/pdftotext' : 'pdftotext';
const PDFSEPARATE_BIN = existsSync('/opt/homebrew/bin/pdfseparate') ? '/opt/homebrew/bin/pdfseparate' : 'pdfseparate';
const PDFUNITE_BIN = existsSync('/opt/homebrew/bin/pdfunite') ? '/opt/homebrew/bin/pdfunite' : 'pdfunite';
const GS_BIN = existsSync('/usr/local/bin/gs') ? '/usr/local/bin/gs' : 'gs';

export const PHASE3_SUBJECTS = [
  'world-history',
  'us-history',
  'euro-history',
  'human-geography',
  'comp-gov',
  'english-lang',
];

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 42);
}

async function synthesizePdfFromImages(imagePaths, outPdfPath) {
  if (existsSync(outPdfPath)) return outPdfPath;
  await fs.mkdir(path.dirname(outPdfPath), { recursive: true });
  const pdfDoc = await PDFDocument.create();
  for (const imgPath of imagePaths) {
    const raw = await fs.readFile(imgPath);
    const jpegBuf = await sharp(raw).rotate().jpeg({ quality: 92 }).toBuffer();
    const meta = await sharp(jpegBuf).metadata();
    const jpg = await pdfDoc.embedJpg(jpegBuf);
    const pageW = 612;
    const pageH = Math.round((meta.height / meta.width) * pageW);
    const page = pdfDoc.addPage([pageW, pageH]);
    page.drawImage(jpg, { x: 0, y: 0, width: pageW, height: pageH });
  }
  await fs.writeFile(outPdfPath, await pdfDoc.save());
  return outPdfPath;
}

async function extractPdfPageSelections(selections, outPdfPath) {
  // selections: Array<{ pdfPath: string, pages: number[] }>
  if (existsSync(outPdfPath)) return outPdfPath;
  await fs.mkdir(path.dirname(outPdfPath), { recursive: true });
  const tmpDir = path.join(SYNTH_DIR, `tmp-p3-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
  await fs.mkdir(tmpDir, { recursive: true });
  try {
    const partFiles = [];
    let seq = 0;
    for (const sel of selections) {
      for (const p of sel.pages) {
        seq++;
        const outPart = path.join(tmpDir, `part-${String(seq).padStart(4, '0')}.pdf`);
        await execFileAsync(PDFSEPARATE_BIN, ['-f', String(p), '-l', String(p), sel.pdfPath, outPart], {
          timeout: 30000,
        });
        partFiles.push(outPart);
      }
    }
    if (partFiles.length === 0) return null;
    try {
      if (partFiles.length === 1) {
        await fs.copyFile(partFiles[0], outPdfPath);
      } else {
        await execFileAsync(PDFUNITE_BIN, [...partFiles, outPdfPath], { timeout: 60000 });
      }
    } catch {
      // Fallback to Ghostscript pdfwrite for College Board PDFs with owner-permission flags (preserves 100% vector text)
      await execFileAsync(
        GS_BIN,
        ['-q', '-dNOPAUSE', '-dBATCH', '-sDEVICE=pdfwrite', `-sOutputFile=${outPdfPath}`, ...partFiles],
        { timeout: 90000 }
      );
    }
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
  return outPdfPath;
}

// Deterministically locate ONLY the official "Scoring Guidelines" pages inside an AP Central Sample Responses PDF
async function findOfficialSgPagesInSamplePacket(pdfPath) {
  const { stdout } = await execFileAsync(PDFTOTEXT_BIN, ['-layout', pdfPath, '-'], {
    timeout: 20000,
    maxBuffer: 16 * 1024 * 1024,
  });
  const pages = stdout.split('\x0c');
  if (pages.length > 1 && !pages.at(-1).trim()) pages.pop();
  const sgPages = [];
  let startedSg = false;
  for (let i = 0; i < pages.length; i++) {
    const txt = pages[i];
    if (/PalmDrive Academy|关注.*公众号/.test(txt) && txt.replace(/\s+/g, '').length < 120) continue;
    if (/Sample\s+Student\s+Responses\s+and\s+Scoring\s+Commentary/i.test(txt)) continue;
    if (/Scoring\s+Commentary\b/i.test(txt)) break;
    if (/\bSample\s*:?\s*[1-9][A-C]\b/i.test(txt) && !/Scoring\s+Guidelines?/i.test(txt)) break;
    if (/^\s*[1-9][A-C]\s+1\s+of\s+\d+/im.test(txt)) break;

    if (/Scoring\s+Guidelines?/i.test(txt)) {
      startedSg = true;
      sgPages.push(i + 1);
    } else if (startedSg) {
      // Stop as soon as student sample pages begin (often scanned handwriting with empty text or "Sample 1A")
      break;
    }
  }
  return sgPages;
}

async function synthesizeOfficialSgFromSamplePackets(packetRecords, orderedPatterns, outPdfPath, sourceRoot) {
  const selections = [];
  const contributingRelPaths = [];
  for (const pat of orderedPatterns) {
    const rec = packetRecords.find(r => pat.test(path.basename(r.relInSubj)));
    if (!rec) continue;
    const full = path.join(sourceRoot, rec.relPath);
    const pages = await findOfficialSgPagesInSamplePacket(full);
    if (pages.length > 0) {
      selections.push({ pdfPath: full, pages });
      contributingRelPaths.push(`${rec.relPath}#p${pages[0]}-${pages.at(-1)}`);
    }
  }
  if (selections.length === 0) return null;
  const pdfPath = await extractPdfPageSelections(selections, outPdfPath);
  return pdfPath ? { pdfPath, contributingRelPaths } : null;
}

export async function english2024SetOne(records, sourceRoot) {
  if (!records.length) return null;
  const ordered = [1,2,3].map(n => records.find(r => r.relPath.endsWith('q'+n+'-set-1.pdf')));
  if (!ordered.every(Boolean)) throw new Error('Missing English Set 1 packet');
  const selections = [];
  for (const rec of ordered) {
    const pdfPath = path.join(sourceRoot, rec.relPath);
    const pages = await findOfficialSgPagesInSamplePacket(pdfPath);
    if (pages.filter(n => n > 1).join(',') !== '2,3,4,5') throw new Error('Verify English SG boundaries');
    selections.push({pdfPath, pages: [2,3,4,5]});
  }
  const pdfPath = await extractPdfPageSelections(selections, path.join(SYNTH_DIR,'ap-english-lang-2024-set-1-sg-synth.pdf'));
  return {pdfPath, contributingRelPaths:ordered.map(r => r.relPath + '#p2-5')};
}

export async function planPhase3Jobs(sourceRoot = SOURCE_ROOT) {
  await fs.mkdir(SYNTH_DIR, { recursive: true });
  const manifest = await buildManifest(sourceRoot);
  await fs.writeFile(path.join(OUT_DIR, 'ap-source-manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');

  const p3All = manifest.records.filter(r => r.phase === 3);
  const p3Active = p3All.filter(r => r.status === 'active_ingest');
  const jobs = [];

  // Pre-build synthesized official SG lookup from "-apc-" / Sample Response packets for orphan FRQ sets
  const synthSgByKey = new Map();

  // 1) World History 2018 SG (SAQ 2..4, DBQ 1, LEQ 2..4; SAQ 1 packet absent -> SAQ 1 stays missing_question_rubric)
  {
    const wh18Packets = p3All.filter(r => r.subjectId === 'world-history' && r.primaryYear === 2018 && r.role === 'frq_samples_stats');
    const built = await synthesizeOfficialSgFromSamplePackets(
      wh18Packets,
      [/saq-?1/i, /saq-?2/i, /saq-?3/i, /saq-?4/i, /dbq/i, /leq-?2/i, /leq-?3/i, /leq-?4/i],
      path.join(SYNTH_DIR, 'ap-world-history-2018-sg-synth.pdf'),
      sourceRoot
    );
    if (built) synthSgByKey.set('world-history:2018:main', built);
  }

  // 2) European History 2021 Set 1, 2022, 2023 Set 1/2, 2024 Set 1/2 SGs
  for (const [yr, st, dirFilter] of [
    [2021, 'set-1', r => r.relInSubj.startsWith('2021/2021 Sample Response/') && !/_\d{8}_/.test(r.relInSubj)],
    [2022, 'main', r => r.relInSubj.startsWith('2022/sample response/') && !/_\d{8}_/.test(r.relInSubj)],
    [2023, 'set-1', r => r.relInSubj.startsWith('2023/') && /set-1\.pdf$/i.test(r.relInSubj)],
    [2023, 'set-2', r => r.relInSubj.startsWith('2023/') && /set-2\.pdf$/i.test(r.relInSubj)],
    [2024, 'set-1', r => r.relInSubj.startsWith('2024/') && /set-1\.pdf$/i.test(r.relInSubj)],
    [2024, 'set-2', r => r.relInSubj.startsWith('2024/') && /set-2\.pdf$/i.test(r.relInSubj)],
  ]) {
    const packets = p3All.filter(r => r.subjectId === 'euro-history' && r.role === 'frq_samples_stats' && dirFilter(r));
    const built = await synthesizeOfficialSgFromSamplePackets(
      packets,
      [/saq\s*1/i, /saq\s*2/i, /saq\s*3/i, /saq\s*4/i, /dbq/i, /leq\s*2/i, /leq\s*3/i, /leq\s*4/i],
      path.join(SYNTH_DIR, `ap-euro-history-${yr}-${st}-sg-synth.pdf`),
      sourceRoot
    );
    if (built) synthSgByKey.set(`euro-history:${yr}:${st}`, built);
  }

  // 3) Human Geography 2022 Set 1 SG
  {
    const hug22Set1 = p3All.filter(
      r => r.subjectId === 'human-geography' && r.status === 'reference_supporting' && /2022年\/Commentary\/ap22-apc-human-geography-q[123]-set-1\.pdf$/i.test(r.relInSubj)
    );
    const built = await synthesizeOfficialSgFromSamplePackets(
      hug22Set1,
      [/q1-set-1/i, /q2-set-1/i, /q3-set-1/i],
      path.join(SYNTH_DIR, 'ap-human-geography-2022-set-1-sg-synth.pdf'),
      sourceRoot
    );
    if (built) synthSgByKey.set('human-geography:2022:set-1', built);
  }

  // English 2024 Set 1: only pages 2–5 in each packet are the official rubric.
  const english = p3All.filter(r => r.subjectId === 'english-lang' &&
    /ap24-apc-english-language-q[123]-set-1\.pdf$/i.test(r.relInSubj));
  const packet = await english2024SetOne(english, sourceRoot);
  if (packet) synthSgByKey.set('english-lang:2024:set-1', packet);

  // 4) Comparative Government 2023 Set 1/2 & 2024 Set 1/2 SGs
  for (const [yr, st] of [
    [2023, 'set-1'],
    [2023, 'set-2'],
    [2024, 'set-1'],
    [2024, 'set-2'],
  ]) {
    const packets = p3All.filter(
      r => r.subjectId === 'comp-gov' && r.role === 'frq_samples_stats' && r.primaryYear === yr && new RegExp(`${st}\\.pdf$`, 'i').test(r.relInSubj)
    );
    const built = await synthesizeOfficialSgFromSamplePackets(
      packets,
      [/q1-/i, /q2-/i, /q3-/i, /q4-/i],
      path.join(SYNTH_DIR, `ap-comp-gov-${yr}-${st}-sg-synth.pdf`),
      sourceRoot
    );
    if (built) synthSgByKey.set(`comp-gov:${yr}:${st}`, built);
  }

  for (const courseId of PHASE3_SUBJECTS) {
    const courseRecs = p3Active.filter(r => r.subjectId === courseId);

    // Special sub-PDF extractions for Human Geography multi-year compilations
    if (courseId === 'human-geography') {
      const mcqComp = courseRecs.find(r => path.basename(r.relInSubj) === '人文地理 选择题2001 2006 2008 2012 2015 2016.pdf');
      if (mcqComp) {
        const compFull = path.join(sourceRoot, mcqComp.relPath);
        const pages98to131 = Array.from({ length: 131 - 98 + 1 }, (_, idx) => 98 + idx);
        const hug2016Pdf = await extractPdfPageSelections(
          [{ pdfPath: compFull, pages: pages98to131 }],
          path.join(SYNTH_DIR, 'ap-human-geography-2016-released-mcq.pdf')
        );
        jobs.push({
          jobId: 'ap-human-geography-2016-mcq-released-scan',
          pipeline: 'vlm_scanned_exam',
          blindSolveMode: 'key_table_plus_disputes',
          courseId: 'human-geography',
          year: 2016,
          title: 'AP 人文地理 · 2016 官方真题 MCQ（合集 p.98–131 提取扫描待审卷）',
          pdfPath: hug2016Pdf,
          answerPdfPath: null,
          relPath: `${mcqComp.relPath}#p98-131`,
          pages: 34,
        });
      }

      const frqComp = courseRecs.find(r => path.basename(r.relInSubj) === '人文地理 2010-2018 简答题.pdf');
      if (frqComp) {
        const compFull = path.join(sourceRoot, frqComp.relPath);
        const qp18 = await extractPdfPageSelections(
          [{ pdfPath: compFull, pages: [1, 2, 3, 4] }],
          path.join(SYNTH_DIR, 'ap-human-geography-2018-frq-qp.pdf')
        );
        const sg18 = await extractPdfPageSelections(
          [{ pdfPath: compFull, pages: [5, 6, 7, 8, 9, 10, 11] }],
          path.join(SYNTH_DIR, 'ap-human-geography-2018-frq-sg.pdf')
        );
        jobs.push({
          jobId: 'ap-human-geography-2018-frq',
          pipeline: 'vector_frq',
          courseId: 'human-geography',
          year: 2018,
          title: 'AP 人文地理 · 2018 北美简答题 FRQ（矢量合集提取）',
          qpPath: qp18,
          sgPath: sg18,
          relPath: `${frqComp.relPath}#p1-4`,
          sgRelPath: `${frqComp.relPath}#p5-11`,
          pages: 4,
        });

        const qp17 = await extractPdfPageSelections(
          [{ pdfPath: compFull, pages: [12, 13, 14, 15] }],
          path.join(SYNTH_DIR, 'ap-human-geography-2017-frq-qp.pdf')
        );
        const sg17 = await extractPdfPageSelections(
          [{ pdfPath: compFull, pages: [16, 17, 18, 19, 20, 21, 22] }],
          path.join(SYNTH_DIR, 'ap-human-geography-2017-frq-sg.pdf')
        );
        jobs.push({
          jobId: 'ap-human-geography-2017-frq',
          pipeline: 'vector_frq',
          courseId: 'human-geography',
          year: 2017,
          title: 'AP 人文地理 · 2017 北美简答题 FRQ（矢量合集提取）',
          qpPath: qp17,
          sgPath: sg17,
          relPath: `${frqComp.relPath}#p12-15`,
          sgRelPath: `${frqComp.relPath}#p16-22`,
          pages: 4,
        });
      }
    }

    const frqQps = [];
    const frqSgs = [];
    const mcqExams = [];
    const mcqKeys = [];

    for (const r of courseRecs) {
      if (r.isMultiYearCompilation) continue; // handled above
      if (r.role === 'frq_questions') frqQps.push(r);
      else if (r.role === 'frq_scoring_guidelines') frqSgs.push(r);
      else if (r.role === 'mcq_or_full_exam') mcqExams.push(r);
      else if (r.role === 'mcq_or_full_answer_key') mcqKeys.push(r);
    }

    // 1. Pair FRQ Question Papers with Official or Synthesized-Official Scoring Guidelines
    const usedSgs = new Set();
    for (const qp of frqQps) {
      let sg = frqSgs.find(s => !usedSgs.has(s.relPath) && s.primaryYear === qp.primaryYear && s.setTag === qp.setTag);
      if (!sg) {
        sg = frqSgs.find(
          s => !usedSgs.has(s.relPath) && s.primaryYear === qp.primaryYear && (s.setTag === 'main' || qp.setTag === 'main')
        );
      }
      if (sg) usedSgs.add(sg.relPath);

      const synthKey = `${courseId}:${qp.primaryYear}:${qp.setTag || 'main'}`;
      const synthSg = !sg ? synthSgByKey.get(synthKey) : null;

      const setSuffix = qp.setTag && qp.setTag !== 'main' ? `-${qp.setTag}` : '';
      const jobId = `ap-${courseId}-${qp.primaryYear || 'unk'}-frq${setSuffix}`;

      jobs.push({
        jobId,
        pipeline: 'vector_frq',
        courseId,
        year: qp.primaryYear,
        title: `${qp.subjectLabel} · ${qp.primaryYear} 北美简答题 FRQ${setSuffix ? ' (' + qp.setTag + ')' : ''}`,
        qpPath: path.join(sourceRoot, qp.relPath),
        sgPath: sg ? path.join(sourceRoot, sg.relPath) : (synthSg?.pdfPath || null),
        relPath: qp.relPath,
        sgRelPath: sg ? sg.relPath : (synthSg ? synthSg.contributingRelPaths.join('; ') : null),
        pages: qp.pdfMeta?.pages || 0,
      });
    }

    // 2. Pair MCQ / Full Practice Exams with Separate Answer Key PDFs / Synthesized Key JPGs
    const usedKeys = new Set();
    for (const exam of mcqExams) {
      let keyRec = mcqKeys.find(
        k => !usedKeys.has(k.relPath) && k.primaryYear === exam.primaryYear && k.setTag === exam.setTag
      );
      if (!keyRec) {
        keyRec = mcqKeys.find(
          k => !usedKeys.has(k.relPath) && k.primaryYear === exam.primaryYear && (k.setTag === 'main' || exam.setTag === 'main')
        );
      }
      let answerPdfPath = null;
      let answerRelPath = null;
      if (keyRec) {
        usedKeys.add(keyRec.relPath);
        answerRelPath = keyRec.relPath;
        if (keyRec.ext === '.pdf') {
          answerPdfPath = path.join(sourceRoot, keyRec.relPath);
        } else if (keyRec.ext === '.jpg' || keyRec.ext === '.png') {
          const outKeyPdf = path.join(SYNTH_DIR, `ap-${courseId}-${exam.primaryYear}-${exam.setTag || 'main'}-key.pdf`);
          answerPdfPath = await synthesizePdfFromImages([path.join(sourceRoot, keyRec.relPath)], outKeyPdf);
        }
      }

      const bn = path.basename(exam.relInSubj, exam.ext);
      const setPart = exam.setTag && exam.setTag !== 'main' ? `${exam.setTag}-` : '';
      const slug = slugify(`${setPart}${bn}`) || 'exam';
      const jobId = `ap-${courseId}-${exam.primaryYear}-mcq-${slug}`.replace(/-+$/, '');

      // Note: sparse_or_hybrid PalmDrive-wrapped exams (Euro 2015/2017, CompGov 2019/2020) and 2025 APUSH APAC (2185..2239 retyped format)
      // require our Vision OCR / APAC slicer + dual-blind verification!
      const isRetyped2025ApushApac = courseId === 'us-history' && exam.primaryYear === 2025;
      const isScannedOrHybridBody = exam.pdfMeta?.textQuality !== 'editable_vector' || isRetyped2025ApushApac;

      if (isScannedOrHybridBody) {
        const blindMode =
          exam.explicitNoAnswer || exam.answerTier === 'tier_c_missing_key' || exam.primaryYear >= 2024
            ? 'all_questions'
            : 'key_table_plus_disputes';
        jobs.push({
          jobId,
          pipeline: 'vlm_scanned_exam',
          blindSolveMode: blindMode,
          courseId,
          year: exam.primaryYear,
          title: `${exam.subjectLabel} · ${exam.primaryYear} 真题${exam.setTag && exam.setTag !== 'main' ? ' (' + exam.setTag + ')' : ''}（视觉定位+双盲待审）`,
          pdfPath: path.join(sourceRoot, exam.relPath),
          answerPdfPath,
          relPath: exam.relPath,
          answerRelPath,
          pages: exam.pdfMeta?.pages || 0,
        });
      } else {
        const needsBlind = exam.answerTier !== 'tier_a_official_key';
        jobs.push({
          jobId,
          pipeline: 'vector_mcq',
          requireDualBlindSolve: needsBlind,
          courseId,
          year: exam.primaryYear,
          title: `${exam.subjectLabel} · ${exam.primaryYear} 官方真题 MCQ`,
          pdfPath: path.join(sourceRoot, exam.relPath),
          answerPdfPath,
          relPath: exam.relPath,
          answerRelPath,
          pages: exam.pdfMeta?.pages || 0,
        });
      }
    }
  }

  // Sort deterministically by courseId, year, jobId
  jobs.sort((a, b) => a.courseId.localeCompare(b.courseId) || a.year - b.year || a.jobId.localeCompare(b.jobId));

  const summary = {
    generatedAt: new Date().toISOString(),
    phase: 3,
    totalJobs: jobs.length,
    vectorMcqJobs: jobs.filter(j => j.pipeline === 'vector_mcq').length,
    vectorFrqJobs: jobs.filter(j => j.pipeline === 'vector_frq').length,
    vlmScannedJobs: jobs.filter(j => j.pipeline === 'vlm_scanned_exam').length,
    bySubject: Object.fromEntries(
      PHASE3_SUBJECTS.map(sid => {
        const sub = jobs.filter(j => j.courseId === sid);
        return [
          sid,
          {
            total: sub.length,
            vectorMcq: sub.filter(j => j.pipeline === 'vector_mcq').length,
            vectorFrq: sub.filter(j => j.pipeline === 'vector_frq').length,
            vlmScanned: sub.filter(j => j.pipeline === 'vlm_scanned_exam').length,
            frqWithSg: sub.filter(j => j.pipeline === 'vector_frq' && Boolean(j.sgPath)).length,
            frqMissingSg: sub.filter(j => j.pipeline === 'vector_frq' && !j.sgPath).length,
          },
        ];
      })
    ),
    jobs,
  };

  const outPlanPath = path.join(OUT_DIR, 'phase3-jobs.json');
  await fs.writeFile(outPlanPath, JSON.stringify(summary, null, 2), 'utf8');
  return summary;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const plan = await planPhase3Jobs(process.argv[2] || SOURCE_ROOT);
  console.log(JSON.stringify({ ...plan, jobs: undefined }, null, 2));
}
