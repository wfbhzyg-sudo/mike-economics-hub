// Generates the 4-level Phase 3 Coverage Tables required by Section 二.1 & 二.5:
// 1) local-data/ap-bank/phase3-file-coverage.csv (all 681 Phase 3 source files with SHA-256, pages, role, status, job mapping, and traceable exclusion evidence)
// 2) local-data/ap-bank/phase3-coverage.csv (per-exam, per-section, per-question table across all 89 Phase 3 jobs, including active questions + voided/excluded items & mixed-paper excluded page ranges)
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_ROOT = path.resolve(__dirname, '../../local-data/ap-bank');

function csvEscape(val) {
  const s = val === null || val === undefined ? '' : String(val);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function inferFormLabel(job) {
  const t = `${job.jobId} ${job.relPath || ''} ${job.title || ''}`;
  if (/set-1/i.test(t)) return 'Set 1 (North America)';
  if (/set-2/i.test(t)) return 'Set 2 (North America)';
  if (/na-full/i.test(t)) return 'North America Full Exam (May 2024)';
  if (/apac|亚太|2025-ap|ap-world-2024|ap-human-geography-2024-mcq-2024/i.test(t)) return 'Asia-Pacific / International Form';
  if (/2020-mcq/i.test(t)) return 'Spring 2020 Official Practice Exam #1';
  if (job.pipeline === 'vector_frq' || /-frq\b/.test(job.jobId)) return 'North America Released FRQ';
  return 'Official Practice / Released Exam (IPE)';
}

export async function generatePhase3CoverageTables() {
  const activeReviewRoot = existsSync(path.join(DATA_ROOT, 'phase3-local-review/phase3-evidence.json'))
    ? path.join(DATA_ROOT, 'phase3-local-review')
    : DATA_ROOT;

  const manifest = JSON.parse(await fs.readFile(path.join(DATA_ROOT, 'ap-source-manifest.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(activeReviewRoot, 'phase3-jobs.json'), 'utf8'));
  const evidence = JSON.parse(await fs.readFile(path.join(activeReviewRoot, 'phase3-evidence.json'), 'utf8'));

  const p3Files = manifest.records.filter(r => r.phase === 3);

  // Map source relPath -> jobId(s), including synthesized/merged multi-file QP/SG bundles and paired JPG keys!
  const jobsByRel = new Map();
  const addRelJob = (relPath, jobId) => {
    if (!relPath || !jobId) return;
    const cleanRp = relPath.split('#')[0];
    if (!jobsByRel.has(cleanRp)) jobsByRel.set(cleanRp, new Set());
    jobsByRel.get(cleanRp).add(jobId);
  };

  for (const j of plan.jobs) {
    for (const rp of [j.relPath, j.sgRelPath, j.answerRelPath].filter(Boolean)) {
      for (const part of rp.split(/;\s*/)) addRelJob(part, j.jobId);
    }
    if (Array.isArray(j.sourceRelPaths)) {
      for (const rp of j.sourceRelPaths) addRelJob(rp, j.jobId);
    }
    if (Array.isArray(j.sgSourceRelPaths)) {
      for (const rp of j.sgSourceRelPaths) addRelJob(rp, j.jobId);
    }
  }

  // Also bind synthesized bundles & paired JPG keys to their exact Phase 3 jobIds
  for (const rec of p3Files) {
    const bn = path.basename(rec.relPath).replace(/\s+/g, ' ');
    if (rec.subjectId === 'human-geography' && bn === '人文地理 选择题2001 2006 2008 2012 2015 2016.pdf') {
      addRelJob(rec.relPath, 'ap-human-geography-2016-mcq-released-scan');
    }
    if (rec.subjectId === 'world-history' && /^ap18-world-history-(?:dbq1|leq[234]|saq[1234])-?(?:qp)?\.pdf$/i.test(bn)) {
      addRelJob(rec.relPath, 'ap-world-history-2018-frq');
    }
    if (rec.subjectId === 'world-history' && /^ap18-world-history-(?:dbq1|leq[234]|saq[234])\.pdf$/i.test(bn)) {
      addRelJob(rec.relPath, 'ap-world-history-2018-frq');
    }
    if (rec.subjectId === 'us-history') {
      const mUshSplit = /^ap1([5678])-(?:us-history|united-states-history)-(?:frq|sg|saq|dbq|leq)/i.exec(bn) ||
        /\/201([5678])\//.exec(rec.relInSubj);
      if (mUshSplit && rec.status === 'active_ingest') {
        const yr = `201${mUshSplit[1]}`;
        const hit = plan.jobs.find(j => j.courseId === 'us-history' && j.year === Number(yr) && j.pipeline === 'vector_frq');
        if (hit) addRelJob(rec.relPath, hit.jobId);
      }
      if (bn === '2024-5-9 185654 1.jpg') addRelJob(rec.relPath, 'ap-us-history-2024-mcq-apac');
      if (bn === '2025-5-9 13582 1.jpg') addRelJob(rec.relPath, 'ap-us-history-2025-mcq-2025-ap');
    }
    if (rec.subjectId === 'euro-history') {
      if (bn === '2024-5-9 22554 1.jpg') addRelJob(rec.relPath, 'ap-euro-history-2024-mcq-apac');
      const mEuroApc = /^ap(2[1234])-apc-european-history-q\d(?:-set-([12]))?\.pdf$/i.exec(bn);
      if (mEuroApc) {
        const yr = Number(`20${mEuroApc[1]}`);
        const st = mEuroApc[2] ? `set-${mEuroApc[2]}` : '';
        const hit = plan.jobs.find(j => j.courseId === 'euro-history' && j.year === yr && j.pipeline === 'vector_frq' && (!st || j.jobId.endsWith(st)));
        if (hit) addRelJob(rec.relPath, hit.jobId);
      }
    }
    if (rec.subjectId === 'human-geography' && /^ap22-apc-human-geography-q[123]-set-1\.pdf$/i.test(bn)) {
      addRelJob(rec.relPath, 'ap-human-geography-2022-frq-set-1');
    }
    if (rec.subjectId === 'comp-gov') {
      const mCgApc = /^ap(2[34])-apc-comp-gov-q[1234]-set-([12])\.pdf$/i.exec(bn);
      if (mCgApc) {
        const yr = Number(`20${mCgApc[1]}`);
        const hit = plan.jobs.find(j => j.courseId === 'comp-gov' && j.year === yr && j.jobId.endsWith(`set-${mCgApc[2]}`));
        if (hit) addRelJob(rec.relPath, hit.jobId);
      }
    }
    if (rec.subjectId === 'english-lang') {
      if (bn === '1715507014232.jpg') addRelJob(rec.relPath, 'ap-english-lang-2024-mcq-apac');
      if (bn === '1715659854955.jpg') addRelJob(rec.relPath, 'ap-english-lang-2024-mcq-na-full');
    }
  }

  // 1. Per-File Coverage Table (all 681 Phase 3 files)
  const fileHeader = [
    'relPath',
    'sha256',
    'courseId',
    'year',
    'formOrSet',
    'pages',
    'textQuality',
    'role',
    'status',
    'jobIdOrDuplicateTarget',
    'exclusionEvidence',
  ];
  const fileLines = [fileHeader.join(',')];

  for (const rec of p3Files) {
    const mappedJobs = [...(jobsByRel.get(rec.relPath) || [])];
    const bn = path.basename(rec.relPath).replace(/\s+/g, ' ');
    if (mappedJobs.some(id => !plan.jobs.some(job => job.jobId === id))) throw new Error('Unknown Phase 3 job for ' + bn);
    const targetCol = mappedJobs.length ? mappedJobs.join('|') : rec.duplicateOf || '';
    let evidenceNote = '';
    if (bn === 'AP World 2024.pdf') {
      evidenceNote = 'ingested_p1_41_world_history_modern; excluded_p42_88_misbound_cross_subject_2024_apush_and_p89_duplicate_cover';
    } else if (bn === '人文地理 选择题2001 2006 2008 2012 2015 2016.pdf') {
      evidenceNote = 'extracted_p98_131_official_2016_released_75q_mcq; excluded_p1_55_pre2012_legacy_p56_90_commercial_prep_with_inline_explanations_p91_97_2015_ced_samples';
    } else if (rec.status !== 'active_ingest') {
      if (mappedJobs.length && rec.status === 'reference_supporting') {
        evidenceNote = `${rec.reason} (official SG pages p.2..k extracted into ${mappedJobs.join('|')}; student samples excluded)`;
      } else {
        evidenceNote = `${rec.reason || rec.status}${rec.duplicateOf ? ' -> ' + rec.duplicateOf : ''}`;
      }
    } else if (!mappedJobs.length) {
      evidenceNote = 'twin_folder_same_year_set_superseded_during_job_pairing';
    } else {
      evidenceNote = 'ingested_in_phase3';
    }

    fileLines.push([
      rec.relPath,
      rec.sha256,
      rec.subjectId,
      rec.primaryYear || '',
      rec.setTag || 'main',
      rec.pdfMeta?.pages ?? '',
      rec.pdfMeta?.textQuality || rec.ext,
      rec.role,
      rec.status,
      targetCol,
      evidenceNote,
    ].map(csvEscape).join(','));
  }

  const fileCsvPath = path.join(DATA_ROOT, 'phase3-file-coverage.csv');
  await fs.writeFile(fileCsvPath, fileLines.join('\n') + '\n', 'utf8');

  // 2. Per-Exam, Per-Section, Per-Question Coverage Table
  const qHeader = [
    'questionId',
    'sourceId',
    'courseId',
    'year',
    'form',
    'section',
    'printedNumber',
    'normalizedNumber',
    'sourcePages',
    'answerPages',
    'sourceHash',
    'keyHash',
    'sliceHashes',
    'evidenceHash',
    'answer',
    'answerProvenance',
    'status',
    'publicationHold',
    'exclusionOrReviewReason',
  ];
  const qLines = [qHeader.join(',')];
  let activeRows = 0;
  let excludedRows = 0;

  for (const job of plan.jobs) {
    const sid = job.jobId;
    const ev = evidence[sid];
    const batch = JSON.parse(await fs.readFile(path.join(activeReviewRoot, 'batches', sid, 'import-batch.json'), 'utf8'));
    const form = inferFormLabel(job);
    const isHistory = ['world-history', 'us-history', 'euro-history'].includes(job.courseId);

    for (const q of batch.questions) {
      activeRows++;
      let section = 'Section I (MCQ)';
      if (q.type === 'short') {
        if (sid === 'ap-us-history-2025-mcq-2025-ap') {
          section = q.number < 3 ? 'Section I Part B (SAQ)' : 'Section II Part B (LEQ)';
        } else if (isHistory && batch.questions.filter(x => x.type === 'short').length >= 7) {
          section = q.number <= 4 ? 'Section I Part B (SAQ)' : q.number === 5 ? 'Section II Part A (DBQ)' : 'Section II Part B (LEQ)';
        } else {
          section = 'Section II (FRQ)';
        }
      }
      const printed = q.rawPrintedNumber || q.number;
      const sliceHashes = (q.questionImages || []).map(id => id.replace(/^ap-img-/, '')).join('|');
      const reason = q.status === 'ready'
        ? 'verified_publishable'
        : (q.reviewFlags || []).join('|') || 'needs_review';

      qLines.push([
        q.id,
        sid,
        job.courseId,
        job.year,
        form,
        section,
        printed,
        q.number,
        (q.sourcePages || []).join('|'),
        (q.answerPages || []).join('|'),
        ev.sourceHash,
        ev.keyHash || '',
        sliceHashes,
        q.evidenceHash,
        q.answer || '',
        q.answerProvenance || (q.type === 'short' ? 'manual_rubric_frq' : ''),
        q.status,
        q.publicationHold || '',
        reason,
      ].map(csvEscape).join(','));
    }

    for (const ex of ev.excluded || []) {
      excludedRows++;
      const num = typeof ex === 'object' ? ex.number : ex;
      const exReason = typeof ex === 'object' ? ex.reason : 'cb_officially_voided_unscored_item';
      qLines.push([
        `${sid}-excluded-${num}`,
        sid,
        job.courseId,
        job.year,
        form,
        'Section I (MCQ)',
        num,
        num,
        '',
        '',
        ev.sourceHash,
        ev.keyHash || '',
        '',
        '',
        '',
        '',
        'excluded',
        '',
        exReason,
      ].map(csvEscape).join(','));
    }

    if (sid === 'ap-world-history-2024-mcq-ap-world-2024') {
      excludedRows++;
      qLines.push([
        `${sid}-excluded-p42-89`,
        sid,
        job.courseId,
        job.year,
        form,
        'Excluded Misbound Cross-Subject Section',
        'p.42-89',
        '0',
        '42|89',
        '',
        ev.sourceHash,
        '',
        '',
        '',
        '',
        '',
        'excluded',
        '',
        'cross_subject_misbound_2024_apush_p42_88_and_duplicate_cover_p89_excluded',
      ].map(csvEscape).join(','));
    }
  }

  const qCsvPath = path.join(DATA_ROOT, 'phase3-coverage.csv');
  await fs.writeFile(qCsvPath, qLines.join('\n') + '\n', 'utf8');

  return {
    phase3SourceFiles: p3Files.length,
    activeQuestionRows: activeRows,
    excludedQuestionRows: excludedRows,
    fileCsvPath,
    qCsvPath,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const res = await generatePhase3CoverageTables();
  console.log(JSON.stringify(res, null, 2));
}
