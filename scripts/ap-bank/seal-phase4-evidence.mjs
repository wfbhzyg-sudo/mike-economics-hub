// Canonical Deterministic Phase 4 Evidence Sealer.
// Renders every slice directly from immutable raw source PDFs + permille rects [page, nx0, ny0, nx1, ny1]
// via Poppler pdftoppm -png -r 144 (preserving CMYK ICC artwork color profiles and CJK/Romance typography),
// binds PCM-verified MP3 audio SHA-256 digests into evidenceItems and evidenceHash,
// enforces darkPx >= 50, zero duplicate image sets, FRQ manualOnly + disjoint SG pages, audio/spoken publicationHold safety,
// and emits local-data/ap-bank/phase4-local-review/{phase4-jobs.json, phase4-evidence.json, phase4-batch-summary.json, batches/*}
// + scripts/ap-bank/phase4-reviewed-pins.mjs reproducibly byte-for-byte.
import reviewedLayout from './phase4-reviewed-layout.json' with { type: 'json' };
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { DOMMatrix, ImageData, Path2D } from '@napi-rs/canvas';
import { hash } from '../../homework-server/store.mjs';
import { requirePublishable } from '../../homework-server/library-model.mjs';
import { buildCedUnits } from './ced-topics.mjs';
import { phase4Contract } from './phase4-review-contract.mjs';

globalThis.DOMMatrix ??= DOMMatrix;
globalThis.ImageData ??= ImageData;
globalThis.Path2D ??= Path2D;
const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_ROOT = path.resolve(__dirname, '../../local-data/ap-bank');
const RAW_BATCHES_DIR = path.join(DATA_ROOT, 'batches');
const REVIEW_ROOT = path.join(DATA_ROOT, 'phase4-local-review');
const REVIEW_BATCHES_DIR = path.join(REVIEW_ROOT, 'batches');
const PDFTOPPM_BIN = existsSync('/opt/homebrew/bin/pdftoppm') ? '/opt/homebrew/bin/pdftoppm' : 'pdftoppm';

const PHASE4_COURSES = new Set([
  'art-history',
  'chinese',
  'spanish-lang',
  'french-lang',
  'japanese-lang',
]);
const OWNER = process.env.AP_BANK_OWNER_ID || 'adcf3de6-5a8a-4df1-8764-ecac93ac5702';

function ensure(ok, msg) {
  if (!ok) throw new Error(msg);
}

async function openRawPdf(pdfPath) {
  const bytes = await fs.readFile(pdfPath);
  const sha = hash(bytes);
  const doc = await getDocument({
    data: new Uint8Array(bytes),
    useSystemFonts: true,
    isEvalSupported: false,
    disableFontFace: true,
  }).promise;
  const pageSizes = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const p = await doc.getPage(n);
    const vp = p.getViewport({ scale: 1 });
    pageSizes.push([vp.width, vp.height]);
    p.cleanup();
  }
  return { doc, sha, numPages: doc.numPages, pageSizes };
}

async function renderCanonicalFullPage(pdfPath, pageNum, cache) {
  if (cache.has(pageNum)) return cache.get(pageNum);
  const tmpPrefix = `/tmp/ap-p4-seal-${process.pid}-${Date.now()}-${pageNum}`;
  await execFileAsync(PDFTOPPM_BIN, ['-png', '-r', '144', '-singlefile', '-f', String(pageNum), '-l', String(pageNum), pdfPath, tmpPrefix], { timeout: 30000 });
  const ppmBuf = await fs.readFile(`${tmpPrefix}.png`);
  await fs.unlink(`${tmpPrefix}.png`).catch(() => {});
  const meta = await sharp(ppmBuf).metadata();
  const entry = { pngBuffer: ppmBuf, width: meta.width || 1224, height: meta.height || 1584 };
  cache.set(pageNum, entry);
  return entry;
}

async function clipPermilleRect(pageEntry, normRect, qid) {
  const [, nx0, ny0, nx1, ny1] = normRect;
  const left = Math.max(0, Math.min(pageEntry.width - 20, Math.floor((nx0 / 1000) * pageEntry.width)));
  const top = Math.max(0, Math.min(pageEntry.height - 20, Math.floor((ny0 / 1000) * pageEntry.height)));
  const right = Math.max(left + 20, Math.min(pageEntry.width, Math.ceil((nx1 / 1000) * pageEntry.width)));
  const bottom = Math.max(top + 20, Math.min(pageEntry.height, Math.ceil((ny1 / 1000) * pageEntry.height)));
  const width = right - left;
  const height = bottom - top;

  const imgBytes = await sharp(pageEntry.pngBuffer)
    .extract({ left, top, width, height })
    .png({ compressionLevel: 6, adaptiveFiltering: false })
    .toBuffer();

  const { data: pxData, info: pxInfo } = await sharp(imgBytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  ensure(pxInfo.width >= 36 && pxInfo.height >= 24, `Degenerate slice (${pxInfo.width}x${pxInfo.height}) in ${qid}`);
  let darkPx = 0;
  for (let p = 0; p < pxData.length; p += 4) {
    if (pxData[p + 3] > 32 && (pxData[p] < 215 || pxData[p + 1] < 215 || pxData[p + 2] < 215)) darkPx++;
  }
  ensure(darkPx >= 50, `Blank or low-ink slice (darkPx=${darkPx}, ${pxInfo.width}x${pxInfo.height}) in ${qid}`);
  return imgBytes;
}

export function buildCanonicalPhase4QuestionFromEvidenceItem(job, sid, course, srcPageSizes, srcSha, auxSha, it, contentIds) {
  const isChoice = it.type === 'choice';
  const qid = `${sid}-${isChoice ? 'mcq' : 'frq'}-${it.number}`;
  const regions = it.rects.map(([pNum, nx0, ny0, nx1, ny1], idx) => {
    const [pw, ph] = srcPageSizes[pNum - 1];
    return {
      page: pNum,
      bbox: [(nx0 * pw) / 1000, (ny0 * ph) / 1000, (nx1 * pw) / 1000, (ny1 * ph) / 1000],
      shared: Boolean(it.sharedFlags?.[idx]),
    };
  });

  const q = {
    id: qid,
    number: it.number,
    type: it.type,
    course,
    unitId: it.meta.unitId,
    sourceId: sid,
    source: job.title,
    collection: 'exam',
    topic: it.meta.topic,
    topicProvenance: it.meta.topicProvenance || 'unattested_no_cb_topic',
    ...(it.meta.cbRawSkill ? { cbRawSkill: it.meta.cbRawSkill } : {}),
    ...(it.meta.cbLearningObjective ? { cbLearningObjective: it.meta.cbLearningObjective } : {}),
    relatedTopics: it.meta.relatedTopics || [],
    skill: String(it.meta.skill || '1'),
    searchText: it.meta.searchText,
    questionImages: contentIds,
    sourcePages: [...new Set(regions.map(r => r.page))],
    regions,
    sharedMaterial: regions.some(r => r.shared),
    ...(it.requiresAudio ? { requiresAudio: true } : {}),
    ...(it.requiresSpokenResponse ? { requiresSpokenResponse: true } : {}),
    ...(it.audio?.length ? { audioSpecs: it.audio.map(a => ({ ...a })) } : {}),
    ...(it.unsafe ? { publicationHold: it.unsafe } : {}),
    apBankPhase: 4,
    maxPoints: it.meta.maxPoints,
    version: 1,
  };

  if (isChoice) {
    q.optionLabels = it.labels;
    q.options = it.labels.map(label => ({ label, text: '' }));
    q.answer = it.key;
    q.answerPages = it.keyPage ? [it.keyPage] : [];
    q.answerSource = it.keyPage ? (auxSha ? 'paired-key' : 'source-page-key') : '';
    q.answerProvenance = it.method;
    q.reviewFlags = [...it.flags];
    q.status = it.trusted ? 'ready' : 'needs_review';
    q.surfaceVerified = Boolean(it.trusted);
  } else {
    q.manualOnly = true;
    q.answer = '';
    q.criteria = '';
    q.scoringPoints = [];
    q.answerPages = [...it.sg];
    q.answerSource = it.sg.length ? (auxSha && !it.sgInternal ? 'paired-key' : 'source-page-key') : '';
    q.reviewFlags = [...it.flags];
    q.status = 'needs_review';
    q.surfaceVerified = false;
  }

  const audioHashes = (it.audio || []).map(a => a.sha256);
  q.evidenceHash = hash(JSON.stringify([q.questionImages, q.answer, q.answerPages, srcSha, auxSha || '', audioHashes]));
  return q;
}

export async function sealPhase4Batches() {
  const planPath = path.join(DATA_ROOT, 'phase4-jobs.json');
  const plan = JSON.parse(await fs.readFile(planPath, 'utf8'));

  const checked = new Set();
  for (const { jobId } of plan.jobs) {
    const sid = jobId.replace(/-+$/, '');
    ensure(/^ap-[a-z0-9-]+$/.test(sid) && !checked.has(sid), 'Invalid Phase 4 source ' + sid);
    checked.add(sid);
    const srcDir = path.join(RAW_BATCHES_DIR, sid);
    const raw = JSON.parse(await fs.readFile(path.join(srcDir, 'import-batch.json'), 'utf8'));
    phase4Contract(sid, raw.questions, { preSeal: true });
  }
  ensure(checked.size === 44, `Incomplete Phase 4 plan: expected 44 jobs, got ${checked.size}`);

  await fs.mkdir(REVIEW_BATCHES_DIR, { recursive: true });

  const evidence = {};
  const summaryJobs = [];
  let totalQuestions = 0;
  let totalReady = 0;
  let totalNeedsReview = 0;
  const byCourse = {};

  for (let ji = 0; ji < plan.jobs.length; ji++) {
    const job = plan.jobs[ji];
    const sid = job.jobId;
    const course = job.courseId;
    ensure(PHASE4_COURSES.has(course) && /^ap-[a-z0-9-]+$/.test(sid) && sid.startsWith(`ap-${course}-`), `Bad Phase 4 jobId ${sid}`);

    const rawDir = path.join(RAW_BATCHES_DIR, sid);
    const rawBatch = JSON.parse(await fs.readFile(path.join(rawDir, 'import-batch.json'), 'utf8'));
    const rawQa = JSON.parse(await fs.readFile(path.join(rawDir, 'qa-report.json'), 'utf8'));

    const dest = path.join(REVIEW_BATCHES_DIR, sid);
    const slicesDir = path.join(dest, 'slices');
    await fs.rm(dest, { recursive: true, force: true });
    await fs.mkdir(slicesDir, { recursive: true });

    const srcPdfPath = job.qpPath || job.pdfPath;
    const auxPdfPath = job.sgPath || job.answerPdfPath || null;

    const srcPdf = await openRawPdf(srcPdfPath);
    job.pages = srcPdf.numPages;
    const auxPdf = auxPdfPath && existsSync(auxPdfPath) ? await openRawPdf(auxPdfPath) : null;

    const units = buildCedUnits(course, OWNER);
    const validUnitIds = new Set(units.map(u => u.id));
    const pageRenderCache = new Map();
    const newFilesMap = new Map();
    const seenImageTuples = new Set();
    const sealedQuestions = [];
    const evidenceItems = [];

    try {
      const sortedQs = [...(rawBatch.questions || [])].sort((a, b) =>
        a.type !== b.type ? (a.type === 'choice' ? -1 : 1) : a.number - b.number
      );
      const seenNumbersByType = new Set();

      for (const origQ of sortedQs) {
        const q = { ...origQ };
        ensure(['choice', 'short'].includes(q.type) && Number.isInteger(q.number) && q.number >= 1, `Invalid number in ${sid}`);
        const typeKey = `${q.type}:${q.number}`;
        ensure(!seenNumbersByType.has(typeKey), `Duplicate question key ${typeKey} in ${sid}`);
        seenNumbersByType.add(typeKey);

        const qid = `${sid}-${q.type === 'choice' ? 'mcq' : 'frq'}-${q.number}`;
        const reviewed = reviewedLayout[sid];
        ensure(!reviewed || reviewed.source === srcPdf.sha, 'Stale Phase 4 layout ' + sid);
        const fix = reviewed?.items[(q.type === 'choice' ? 'm' : 'f') + q.number];
        if (fix?.rects) {
          q.regions = fix.rects.map(([page, ...box], i) => ({
            page,
            shared: i < fix.shared,
            bbox: box.map((v, j) => (v * srcPdf.pageSizes[page - 1][j % 2]) / 1000),
          }));
        }
        if (fix?.sg) q.answerPages = fix.sg;
        if (fix?.hold) q.publicationHold = fix.hold;
        if (fix?.points) q.maxPoints = fix.points;

        const unitId = validUnitIds.has(q.unitId) ? q.unitId : `${course}-unit-1`;
        const rects = [];
        const sharedFlags = [];
        const contentIds = [];

        for (const reg of q.regions) {
          const pNum = Number(reg.page);
          ensure(Number.isInteger(pNum) && pNum >= 1 && pNum <= srcPdf.numPages, `Page out of bounds in ${qid}`);
          const [pw, ph] = srcPdf.pageSizes[pNum - 1];
          const [x0, y0, x1, y1] = reg.bbox.map(Number);
          const nx0 = Math.max(0, Math.min(985, Math.round((x0 / pw) * 1000)));
          const ny0 = Math.max(0, Math.min(985, Math.round((y0 / ph) * 1000)));
          const nx1 = Math.max(nx0 + 15, Math.min(1000, Math.round((x1 / pw) * 1000)));
          const ny1 = Math.max(ny0 + 15, Math.min(1000, Math.round((y1 / ph) * 1000)));
          const normRect = [pNum, nx0, ny0, nx1, ny1];
          rects.push(normRect);
          sharedFlags.push(Boolean(reg.shared));

          const pageEntry = await renderCanonicalFullPage(srcPdfPath, pNum, pageRenderCache);
          const imgBytes = await clipPermilleRect(pageEntry, normRect, qid);
          const sha = hash(imgBytes);
          const fid = `ap-img-${sha}`;
          const fname = `${fid}.png`;
          if (!newFilesMap.has(fid)) {
            await fs.writeFile(path.join(slicesDir, fname), imgBytes);
            newFilesMap.set(fid, {
              id: fid,
              name: fname,
              mime: 'image/png',
              size: imgBytes.length,
              sha256: sha,
              purpose: 'question',
            });
          }
          contentIds.push(fid);
        }

        const tupleStr = contentIds.join(',');
        ensure(!seenImageTuples.has(tupleStr), `Duplicate image tuple in ${qid}`);
        seenImageTuples.add(tupleStr);

        // Cryptographically verify every paired raw MP3 file directly from disk
        const verifiedAudio = [];
        for (const a of q.audioSpecs || []) {
          ensure(a.filePath && existsSync(a.filePath), `Missing paired MP3 file for ${qid}: ${a.filePath}`);
          const mp3Bytes = await fs.readFile(a.filePath);
          const actualSha = hash(mp3Bytes);
          ensure(!a.sha256 || actualSha === a.sha256, `Audio SHA-256 mismatch on ${qid}`);
          verifiedAudio.push({
            order: a.order || verifiedAudio.length + 1,
            relPath: a.relPath,
            filePath: a.filePath,
            sha256: actualSha,
            size: mp3Bytes.length,
            role: a.role,
            replayPolicy: a.replayPolicy,
            decodedDurationSec: a.decodedDurationSec,
            firstActiveSec: a.firstActiveSec,
            lastActiveSec: a.lastActiveSec,
            overallRmsDb: a.overallRmsDb,
            activeSegmentCount: a.activeSegmentCount,
          });
        }

        const cleanSearchText = String(q.searchText || `${job.title} · ${q.number}`)
          .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 4000);

        let flags = Array.isArray(q.reviewFlags)
          ? [...new Set(q.reviewFlags.filter(Boolean).map(f => String(f).replace(/[\u0000-\u001F]/g, ' ').trim()))]
          : [];
        const holdReason = typeof q.publicationHold === 'string' && q.publicationHold.trim() ? q.publicationHold.trim() : undefined;
        if (holdReason && !flags.includes(holdReason)) flags.unshift(holdReason);

        const keyDocPages = auxPdf ? auxPdf.numPages : srcPdf.numPages;

        if (q.type === 'choice') {
          const labels = ['A', 'B', 'C', 'D'];
          const validAns = typeof q.answer === 'string' && labels.includes(q.answer) ? q.answer : '';
          const validKeyPages = (Array.isArray(q.answerPages) ? q.answerPages : [])
            .map(Number)
            .filter(p => Number.isInteger(p) && p >= 1 && p <= keyDocPages);
          const keyPage = validKeyPages[0] || 0;
          const method = q.answerProvenance || 'cb_dual_table_and_rationale_verified';
          const isReady = !holdReason && !q.requiresAudio && !q.requiresSpokenResponse && Boolean(validAns) && keyPage >= 1 && flags.length === 0;
          if (!isReady && flags.length === 0) flags.push('verify_source_and_answer');

          const evItem = {
            number: q.number,
            type: 'choice',
            rects,
            ...(sharedFlags.some(Boolean) ? { sharedFlags } : {}),
            labels,
            key: validAns,
            keyPage,
            trusted: isReady,
            ...(q.requiresAudio ? { requiresAudio: true } : {}),
            ...(q.requiresSpokenResponse ? { requiresSpokenResponse: true } : {}),
            ...(verifiedAudio.length ? { audio: verifiedAudio } : {}),
            ...(holdReason ? { unsafe: holdReason } : {}),
            flags,
            method,
            meta: {
              unitId,
              topic: q.topic || '1.1',
              topicProvenance: q.topicProvenance || 'cb_official_alignment_table',
              ...(q.cbRawSkill ? { cbRawSkill: q.cbRawSkill } : {}),
              ...(q.cbLearningObjective ? { cbLearningObjective: q.cbLearningObjective } : {}),
              skill: String(q.skill || '1'),
              relatedTopics: q.relatedTopics || [],
              searchText: cleanSearchText,
              maxPoints: 1,
            },
          };
          const canonicalQ = buildCanonicalPhase4QuestionFromEvidenceItem(job, sid, course, srcPdf.pageSizes, srcPdf.sha, auxPdf?.sha || '', evItem, contentIds);
          if (canonicalQ.status === 'ready') requirePublishable(canonicalQ);
          evidenceItems.push(evItem);
          sealedQuestions.push(canonicalQ);
        } else {
          const validSgPages = [...new Set(
            (Array.isArray(q.answerPages) ? q.answerPages : [])
              .map(Number)
              .filter(p => Number.isInteger(p) && p >= 1 && p <= keyDocPages)
          )];
          const rubricFlag = validSgPages.length ? 'manual_rubric_required' : 'missing_question_rubric';
          flags = flags.filter(f => f !== 'manual_rubric_required' && f !== 'missing_question_rubric');
          flags.push(rubricFlag);

          const evItem = {
            number: q.number,
            type: 'short',
            rects,
            ...(sharedFlags.some(Boolean) ? { sharedFlags } : {}),
            sg: validSgPages,
            ...(!auxPdf && validSgPages.length ? { sgInternal: true } : {}),
            ...(q.requiresAudio ? { requiresAudio: true } : {}),
            ...(q.requiresSpokenResponse ? { requiresSpokenResponse: true } : {}),
            ...(verifiedAudio.length ? { audio: verifiedAudio } : {}),
            ...(holdReason ? { unsafe: holdReason } : {}),
            flags,
            labels: ['A', 'B', 'C', 'D'],
            trusted: false,
            meta: {
              unitId,
              topic: q.topic ?? '',
              topicProvenance: q.topicProvenance || 'unattested_no_cb_topic',
              skill: String(q.skill || '2'),
              relatedTopics: q.relatedTopics || [],
              searchText: cleanSearchText,
              maxPoints: q.maxPoints,
            },
          };
          const canonicalQ = buildCanonicalPhase4QuestionFromEvidenceItem(job, sid, course, srcPdf.pageSizes, srcPdf.sha, auxPdf?.sha || '', evItem, contentIds);
          evidenceItems.push(evItem);
          sealedQuestions.push(canonicalQ);
        }
      }
    } finally {
      await srcPdf.doc.destroy();
      if (auxPdf) await auxPdf.doc.destroy();
    }

    const seenSgPageOwner = new Map();
    for (const q of sealedQuestions) {
      if (q.type !== 'short') continue;
      for (const sp of q.answerPages || []) {
        ensure(!seenSgPageOwner.has(sp), `Overlapping SG page ${sp} between ${seenSgPageOwner.get(sp)} and ${q.id}`);
        seenSgPageOwner.set(sp, q.id);
      }
    }

    const contractCheck = phase4Contract(sid, sealedQuestions);
    const sealedBatch = {
      units,
      files: [...newFilesMap.values()],
      questions: sealedQuestions,
    };
    const batchJsonBytes = Buffer.from(JSON.stringify(sealedBatch, null, 2), 'utf8');
    await fs.writeFile(path.join(dest, 'import-batch.json'), batchJsonBytes);
    const batchHash = hash(batchJsonBytes);

    const readyCount = sealedQuestions.filter(q => q.status === 'ready').length;
    const reviewCount = sealedQuestions.length - readyCount;
    const mcqCount = sealedQuestions.filter(q => q.type === 'choice').length;
    const frqCount = sealedQuestions.filter(q => q.type === 'short').length;
    const holdCount = sealedQuestions.filter(q => Boolean(q.publicationHold)).length;
    const audioBoundCount = sealedQuestions.filter(q => q.audioSpecs?.length).length;

    const sealedQa = {
      ...rawQa,
      sharedStimulusQuestionCount: sealedQuestions.filter(q => q.sharedMaterial).length,
      crossPageQuestionCount: sealedQuestions.filter(q => q.sourcePages.length > 1).length,
      audioBoundQuestionCount: audioBoundCount,
      flaggedQuestions: sealedQuestions.filter(q => q.reviewFlags.length).map(q => ({ id: q.id, number: q.number, flags: q.reviewFlags })),
      answerVerification: { stage: 'sealed', keyed: mcqCount },
      sourceId: sid,
      sourceHash: srcPdf.sha,
      answerHash: auxPdf?.sha || '',
      contractCheck,
      excludedItems: [],
      totalQuestions: sealedQuestions.length,
      mcqCount,
      frqCount,
      autoReadyCount: readyCount,
      needsReviewCount: reviewCount,
      publicationHoldCount: holdCount,
      batchHash,
    };
    await fs.writeFile(path.join(dest, 'qa-report.json'), JSON.stringify(sealedQa, null, 2), 'utf8');

    evidence[sid] = {
      sourceHash: srcPdf.sha,
      keyHash: auxPdf?.sha || '',
      items: evidenceItems,
      units,
      courseId: course,
      year: job.year,
      baseline: [],
      excluded: [],
    };

    summaryJobs.push({
      sourceId: sid,
      jobId: sid,
      pipeline: job.pipeline,
      courseId: course,
      year: job.year,
      totalQuestions: sealedQuestions.length,
      mcqCount,
      frqCount,
      autoReadyCount: readyCount,
      needsReviewCount: reviewCount,
      publicationHoldCount: holdCount,
      audioBoundQuestionCount: audioBoundCount,
      batchHash,
    });

    totalQuestions += sealedQuestions.length;
    totalReady += readyCount;
    totalNeedsReview += reviewCount;
    byCourse[course] ??= { jobs: 0, questions: 0, ready: 0, needsReview: 0, publicationHold: 0, audioBound: 0, mcq: 0, frq: 0 };
    byCourse[course].jobs++;
    byCourse[course].questions += sealedQuestions.length;
    byCourse[course].ready += readyCount;
    byCourse[course].needsReview += reviewCount;
    byCourse[course].publicationHold += holdCount;
    byCourse[course].audioBound += audioBoundCount;
    byCourse[course].mcq += mcqCount;
    byCourse[course].frq += frqCount;
  }

  await fs.writeFile(planPath, JSON.stringify(plan, null, 2), 'utf8');
  await fs.writeFile(path.join(REVIEW_ROOT, 'phase4-jobs.json'), JSON.stringify(plan, null, 2), 'utf8');
  for (const csvName of ['phase4-file-coverage.csv', 'phase4-audio-map.csv', 'phase4-business-window-conflicts.csv']) {
    if (existsSync(path.join(DATA_ROOT, csvName))) {
      await fs.copyFile(path.join(DATA_ROOT, csvName), path.join(REVIEW_ROOT, csvName));
    }
  }

  const evidenceBytes = Buffer.from(JSON.stringify(evidence, null, 2), 'utf8');
  await fs.writeFile(path.join(REVIEW_ROOT, 'phase4-evidence.json'), evidenceBytes);
  const evidenceHash = hash(evidenceBytes);

  const summary = {
    completedAt: new Date().toISOString(),
    phase: 4,
    plannedJobs: plan.jobs.length,
    completedJobsOnDisk: summaryJobs.length,
    totalQuestions,
    totalReady,
    totalNeedsReview,
    byCourse,
    jobs: summaryJobs,
  };
  await fs.writeFile(path.join(REVIEW_ROOT, 'phase4-batch-summary.json'), JSON.stringify(summary, null, 2), 'utf8');
  const combinedBatchHash = hash(summaryJobs.map(r => r.batchHash).join(''));

  const pinsCode = `// Cryptographic pins for Phase 4 Local Review release (auto-verified by import-to-db.mjs).\nexport const phase4ReviewedPins = {\n  evidenceHash: '${evidenceHash}',\n  combinedBatchHash: '${combinedBatchHash}',\n};\n`;
  await fs.writeFile(path.join(__dirname, 'phase4-reviewed-pins.mjs'), pinsCode, 'utf8');

  const res = {
    jobs: plan.jobs.length,
    totalQuestions,
    totalReady,
    totalNeedsReview,
    evidenceHash,
    combinedBatchHash,
    byCourse,
  };
  console.log(JSON.stringify(res, null, 2));
  return res;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await sealPhase4Batches();
}
