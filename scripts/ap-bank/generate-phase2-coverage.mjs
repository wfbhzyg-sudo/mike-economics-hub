// Generates the 4-level Phase 2 Coverage Tables required by Section 二.1 & 二.5:
// 1) local-data/ap-bank/phase2-file-coverage.csv (all 1,123 Phase 2 source files with SHA-256, pages, role, status, job mapping, and traceable exclusion evidence)
// 2) local-data/ap-bank/phase2-coverage.csv (per-exam, per-section, per-question table across all 143 jobs, including active questions + voided/unlocated excluded items)
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_ROOT = path.resolve(__dirname, '../../local-data/ap-bank');
const ACTIVE_REVIEW_ROOT = existsSync(path.join(DATA_ROOT, 'phase2-local-review/phase2-evidence.json'))
  ? path.join(DATA_ROOT, 'phase2-local-review')
  : DATA_ROOT;

function csvEscape(val) {
  const s = val === null || val === undefined ? '' : String(val);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function inferFormLabel(job) {
  const t = `${job.jobId} ${job.relPath || ''} ${job.title || ''}`;
  if (/set-1/i.test(t)) return 'Set 1 (North America)';
  if (/set-2/i.test(t)) return 'Set 2 (North America)';
  if (/form-i\b/i.test(t)) return 'Form I (International)';
  if (/apac|亚太|2025-ap|ap-csa-a|2024-cs|csp2024|bio24|2-2024|ap-c\b/i.test(t)) return 'Asia-Pacific / International Form';
  if (/sample/i.test(t)) return 'Official Sample Questions';
  if (job.pipeline === 'vector_frq' || /-frq\b/.test(job.jobId)) return 'North America Released FRQ';
  return 'International Practice Exam (IPE)';
}

export async function generatePhase2CoverageTables() {
  const manifest = JSON.parse(await fs.readFile(path.join(DATA_ROOT, 'ap-source-manifest.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(ACTIVE_REVIEW_ROOT, 'phase2-jobs.json'), 'utf8'));
  const evidence = JSON.parse(await fs.readFile(path.join(ACTIVE_REVIEW_ROOT, 'phase2-evidence.json'), 'utf8'));

  // Map source relPath -> jobId(s)
  const jobsByRel = new Map();
  for (const j of plan.jobs) {
    for (const rp of [j.relPath, j.sgRelPath, j.answerRelPath].filter(Boolean)) {
      const cleanRp = rp.split('#')[0];
      if (!jobsByRel.has(cleanRp)) jobsByRel.set(cleanRp, []);
      jobsByRel.get(cleanRp).push(j.jobId);
    }
    if (/ap-physics-c-em-2025-mcq-apac-synth/.test(j.jobId)) {
      for (const rec of manifest.records) {
        if (rec.phase === 2 && rec.subjectId === 'physics-c-em' && /物理c电磁学\+2025/.test(rec.relInSubj)) {
          jobsByRel.set(rec.relPath, [j.jobId]);
        }
      }
    }
  }

  // 1. Per-File Coverage Table (all 1,123 Phase 2 files)
  const p2Files = manifest.records.filter(r => r.phase === 2);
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

  for (const rec of p2Files) {
    const mappedJobs = jobsByRel.get(rec.relPath) || [];
    const targetCol = mappedJobs.length
      ? mappedJobs.join('|')
      : rec.duplicateOf || '';
    let evidenceNote = '';
    if (rec.status !== 'active_ingest') {
      evidenceNote = `${rec.reason || rec.status}${rec.duplicateOf ? ' -> ' + rec.duplicateOf : ''}`;
    } else if (!mappedJobs.length) {
      evidenceNote = 'twin_folder_same_year_set_superseded_during_job_pairing';
    } else {
      evidenceNote = 'ingested_in_phase2';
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
  const fileCsvPath = path.join(DATA_ROOT, 'phase2-file-coverage.csv');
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
    const batch = JSON.parse(await fs.readFile(path.join(ACTIVE_REVIEW_ROOT, 'batches', sid, 'import-batch.json'), 'utf8'));
    const form = inferFormLabel(job);

    for (const q of batch.questions) {
      activeRows++;
      const section = q.type === 'choice'
        ? (q.multiSelect ? 'Section I Part B (Multi-Select MCQ)' : 'Section I (MCQ)')
        : 'Section II (FRQ)';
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
  }

  const qCsvPath = path.join(DATA_ROOT, 'phase2-coverage.csv');
  await fs.writeFile(qCsvPath, qLines.join('\n') + '\n', 'utf8');

  return {
    phase2SourceFiles: p2Files.length,
    activeQuestionRows: activeRows,
    excludedQuestionRows: excludedRows,
    fileCsvPath,
    qCsvPath,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const res = await generatePhase2CoverageTables();
  console.log(JSON.stringify(res, null, 2));
}
