// Canonical Deterministic Phase 3 Evidence Sealer.
// Renders every slice directly from immutable raw source PDFs + permille rects [page, nx0, ny0, nx1, ny1],
// handles /JPXDecode (JPEG2000) historical photographs deterministically via pdftoppm -r 144,
// enforces darkPx >= 50, zero duplicate image sets, FRQ manualOnly + disjoint SG pages, publicationHold safety,
// and emits local-data/ap-bank/phase3-local-review/{phase3-jobs.json, phase3-evidence.json, phase3-batch-summary.json, batches/*}
// + scripts/ap-bank/phase3-reviewed-pins.mjs reproducibly byte-for-byte.
import reviewedLayout from './phase3-reviewed-layout.json' with { type: 'json' };
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { createCanvas, DOMMatrix, ImageData, Path2D } from '@napi-rs/canvas';
import { hash } from '../../homework-server/store.mjs';
import { requirePublishable } from '../../homework-server/library-model.mjs';
import { buildCedUnits } from './ced-topics.mjs';
import { phase3Contract } from './phase3-review-contract.mjs';

globalThis.DOMMatrix ??= DOMMatrix;
globalThis.ImageData ??= ImageData;
globalThis.Path2D ??= Path2D;
const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_ROOT = path.resolve(__dirname, '../../local-data/ap-bank');
const RAW_BATCHES_DIR = path.join(DATA_ROOT, 'batches');
const REVIEW_ROOT = path.join(DATA_ROOT, 'phase3-local-review');
const REVIEW_BATCHES_DIR = path.join(REVIEW_ROOT, 'batches');
const PDFTOPPM_BIN = existsSync('/opt/homebrew/bin/pdftoppm') ? '/opt/homebrew/bin/pdftoppm' : 'pdftoppm';

const PHASE3_COURSES = new Set([
  'world-history',
  'us-history',
  'euro-history',
  'human-geography',
  'comp-gov',
  'english-lang',
]);
const OWNER = process.env.AP_BANK_OWNER_ID || 'adcf3de6-5a8a-4df1-8764-ecac93ac5702';

function ensure(ok, msg) {
  if (!ok) throw new Error(msg);
}

async function openRawPdf(pdfPath) {
  const bytes = await fs.readFile(pdfPath);
  const sha = hash(bytes);
  const hasJpx = bytes.includes(Buffer.from('/JPXDecode'));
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
  return { doc, sha, hasJpx, numPages: doc.numPages, pageSizes };
}

async function renderCanonicalFullPage(pdfObj, pdfPath, pageNum, cache) {
  if (cache.has(pageNum)) return cache.get(pageNum);
  if (pdfObj.hasJpx && pdfPath) {
    const tmpPrefix = `/tmp/ap-p3-seal-jpx-${process.pid}-${pageNum}`;
    await execFileAsync(PDFTOPPM_BIN, ['-png', '-r', '144', '-singlefile', '-f', String(pageNum), '-l', String(pageNum), pdfPath, tmpPrefix], { timeout: 20000 });
    const ppmBuf = await fs.readFile(`${tmpPrefix}.png`);
    await fs.unlink(`${tmpPrefix}.png`).catch(() => {});
    const meta = await sharp(ppmBuf).metadata();
    const entry = { pngBuffer: ppmBuf, width: meta.width || 1224, height: meta.height || 1584 };
    cache.set(pageNum, entry);
    return entry;
  }

  const page = await pdfObj.doc.getPage(pageNum);
  const viewport = page.getViewport({ scale: 2.0 });
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  let pngBuffer = canvas.toBuffer('image/png');
  let width = canvas.width;
  let height = canvas.height;
  page.cleanup();

  if (pngBuffer.length < 6500 && pdfPath) {
    const tmpPrefix = `/tmp/ap-p3-seal-scan-${process.pid}-${pageNum}`;
    await execFileAsync(PDFTOPPM_BIN, ['-png', '-r', '144', '-singlefile', '-f', String(pageNum), '-l', String(pageNum), pdfPath, tmpPrefix], { timeout: 20000 });
    const ppmBuf = await fs.readFile(`${tmpPrefix}.png`);
    await fs.unlink(`${tmpPrefix}.png`).catch(() => {});
    if (ppmBuf.length > pngBuffer.length) {
      const meta = await sharp(ppmBuf).metadata();
      pngBuffer = ppmBuf;
      width = meta.width || width;
      height = meta.height || height;
    }
  }
  const entry = { pngBuffer, width, height };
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

export function buildCanonicalQuestionFromEvidenceItem(job, sid, course, srcPageSizes, srcSha, auxSha, it, contentIds) {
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
    ...(it.rawPrintedNumber && it.rawPrintedNumber !== it.number ? { rawPrintedNumber: it.rawPrintedNumber } : {}),
    type: it.type,
    course,
    unitId: it.meta.unitId,
    sourceId: sid,
    source: job.title,
    collection: 'exam',
    topic: it.meta.topic,
    relatedTopics: it.meta.relatedTopics || [],
    skill: String(it.meta.skill || '1'),
    searchText: it.meta.searchText,
    questionImages: contentIds,
    sourcePages: [...new Set(regions.map(r => r.page))],
    regions,
    sharedMaterial: regions.some(r => r.shared),
    ...(it.unsafe ? { publicationHold: it.unsafe } : {}),
    apBankPhase: 3,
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
    if (it.multiSelect) q.multiSelect = true;
    if (it.answerSuggestion) q.answerSuggestion = it.answerSuggestion;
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

  q.evidenceHash = hash(JSON.stringify([q.questionImages, q.answer, q.answerPages, srcSha, auxSha || '']));
  return q;
}

export async function sealPhase3Batches() {
  const planPath = path.join(DATA_ROOT, 'phase3-jobs.json');
  const plan = JSON.parse(await fs.readFile(planPath, 'utf8'));

  // Reject incomplete extractions before writing sealed review artifacts
  const checked = new Set();
  for (const { jobId } of plan.jobs) {
    const sid = jobId.replace(/-+$/, '');
    ensure(/^ap-[a-z0-9-]+$/.test(sid) && !checked.has(sid), 'Invalid Phase 3 source ' + sid);
    checked.add(sid);
    const srcDir = path.join(RAW_BATCHES_DIR, existsSync(path.join(RAW_BATCHES_DIR, sid)) ? sid : jobId);
    const raw = JSON.parse(await fs.readFile(path.join(srcDir, 'import-batch.json'), 'utf8'));
    phase3Contract(sid, raw.questions, { preSeal: true });
  }
  ensure(checked.size === 89, 'Incomplete Phase 3 plan: expected 89 jobs');

  await fs.mkdir(REVIEW_BATCHES_DIR, { recursive: true });

  const evidence = {};
  const summaryJobs = [];
  let totalQuestions = 0;
  let totalReady = 0;
  let totalNeedsReview = 0;
  const byCourse = {};

  for (let ji = 0; ji < plan.jobs.length; ji++) {
    const job = plan.jobs[ji];
    const sid = job.jobId.replace(/-+$/, '');
    job.jobId = sid;
    const course = job.courseId;
    ensure(PHASE3_COURSES.has(course) && /^ap-[a-z0-9-]+$/.test(sid) && sid.startsWith(`ap-${course}-`), `Bad jobId ${sid}`);

    const rawDir = path.join(RAW_BATCHES_DIR, sid);
    const rawBatch = JSON.parse(await fs.readFile(path.join(rawDir, 'import-batch.json'), 'utf8'));
    const rawQa = JSON.parse(await fs.readFile(path.join(rawDir, 'qa-report.json'), 'utf8'));

    const dest = path.join(REVIEW_BATCHES_DIR, sid);
    const slicesDir = path.join(dest, 'slices');
    await fs.rm(dest, { recursive: true, force: true });
    await fs.mkdir(slicesDir, { recursive: true });

    const srcPdfPath = job.qpPath || job.pdfPath;
    // Note: for ap-human-geography-2024-mcq-2024, answerPdfPath is the third-party yellow-highlighted booklet (2024-人文地理答案.pdf);
    // keep it linked as auxPdf so teachers can inspect the third-party highlighted answer PDF in #bank/crop!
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
        if (seenNumbersByType.has(typeKey)) continue;
        seenNumbersByType.add(typeKey);

        const qid = `${sid}-${q.type === 'choice' ? 'mcq' : 'frq'}-${q.number}`;
        // Corrections are bound to immutable PDF bytes and displayed (rotated) page coordinates.
        const reviewed = reviewedLayout[sid];
        ensure(!reviewed || reviewed.source === srcPdf.sha, 'Stale Phase 3 layout ' + sid);
        const fix = reviewed?.items[(q.type === 'choice' ? 'm' : 'f') + q.number];
        if (fix?.rects) {
          q.regions = fix.rects.map(([page, ...box], i) => ({
            page, shared: i < fix.shared,
            bbox: box.map((v, j) => v * srcPdf.pageSizes[page - 1][j % 2] / 1000),
          }));
        }
        if (fix?.sg) q.answerPages = fix.sg;
        if (fix?.flag) q.reviewFlags = [...(q.reviewFlags || []), fix.flag];
        if (fix?.hold) q.publicationHold = fix.hold;
        if (fix?.points) q.maxPoints = fix.points;
        if (fix?.answer) {
          const [letter, page, method] = fix.answer;
          q.answer = letter;
          q.answerPages = [page];
          q.answerProvenance = method;
          q.reviewFlags = (q.reviewFlags || []).filter(flag => !['missing_or_out_of_range_answer_key','no_reliable_key'].includes(flag));
          if (['cb_answer_key_table','cb_descriptor_table'].includes(method)) q.reviewFlags.push('recovered_key_teacher_check');
        }
        if (fix?.priorBlind) {
          q.reviewFlags = [...(q.reviewFlags || []), 'prior_blind_on_previous_crop_recheck'];
          delete q.answerSuggestion;
        }
        const unitId = validUnitIds.has(q.unitId) ? q.unitId : `${course}-unit-1`;
        const rawRegs = Array.isArray(q.regions) && q.regions.length > 0
          ? q.regions
          : [{ page: q.sourcePages?.[0] || 1, bbox: [18, 45, 594, 745], shared: false }];

        const rects = [];
        const sharedFlags = [];
        const contentIds = [];

        for (let ri = 0; ri < rawRegs.length; ri++) {
          const reg = rawRegs[ri];
          const pNum = Math.max(1, Math.min(srcPdf.numPages, Number(reg.page) || 1));
          if (sid === 'ap-world-history-2024-mcq-ap-world-2024') {
            ensure(pNum <= 41, `Misbound APUSH page ${pNum} detected in ${qid}`);
          }
          const [pw, ph] = srcPdf.pageSizes[pNum - 1];
          let [x0, y0, x1, y1] = Array.isArray(reg.bbox) && reg.bbox.length === 4 ? reg.bbox.map(Number) : [0, 0, pw, ph];
          if (![x0, y0, x1, y1].every(Number.isFinite)) [x0, y0, x1, y1] = [0, 0, pw, ph];
          const nx0 = Math.max(0, Math.min(985, Math.round((x0 / pw) * 1000)));
          const ny0 = Math.max(0, Math.min(985, Math.round((y0 / ph) * 1000)));
          const nx1 = Math.max(nx0 + 15, Math.min(1000, Math.round((x1 / pw) * 1000)));
          const ny1 = Math.max(ny0 + 15, Math.min(1000, Math.round((y1 / ph) * 1000)));
          const normRect = [pNum, nx0, ny0, nx1, ny1];
          rects.push(normRect);
          sharedFlags.push(Boolean(reg.shared));

          const pageEntry = await renderCanonicalFullPage(srcPdf, srcPdfPath, pNum, pageRenderCache);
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

        let tupleStr = contentIds.join(',');
        // Guard against identical crop boxes across two distinct questions
        ensure(!seenImageTuples.has(tupleStr), `Duplicate image tuple in ${qid}`);
        seenImageTuples.add(tupleStr);

        const cleanSearchText = String(q.searchText || `${job.title} · ${q.number}`)
          .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 4000);

        let flags = Array.isArray(q.reviewFlags)
          ? [...new Set(q.reviewFlags.filter(Boolean).map(f => String(f).replace(/[\u0000-\u001F]/g, ' ').trim()))]
          : [];
        const holdReason = typeof q.publicationHold === 'string' && q.publicationHold.trim()
          ? q.publicationHold.trim()
          : undefined;
        if (holdReason && !flags.includes(holdReason)) flags.unshift(holdReason);
        if (course === 'world-history' && job.year < 2020 && !flags.includes('pre_2020_world_history_verify_1200ce_modern_ced_scope')) {
          flags.push('pre_2020_world_history_verify_1200ce_modern_ced_scope');
        }

        const keyDocPages = auxPdf ? auxPdf.numPages : srcPdf.numPages;

        if (q.type === 'choice') {
          const labels = Array.isArray(q.optionLabels) && q.optionLabels.length >= 2 ? q.optionLabels : ['A', 'B', 'C', 'D'];
          const validAns = typeof q.answer === 'string' && labels.includes(q.answer) ? q.answer : '';
          const validKeyPages = (Array.isArray(q.answerPages) ? q.answerPages : [])
            .map(Number)
            .filter(p => Number.isInteger(p) && p >= 1 && p <= keyDocPages);
          const keyPage = validKeyPages[0] || 0;
          const method = q.answerProvenance || (job.pipeline === 'vlm_scanned_exam' ? 'vlm_dual_blind' : 'vector');

          const isTrustedVectorMcq =
            !holdReason &&
            job.pipeline === 'vector_mcq' &&
            !job.requireDualBlindSolve &&
            !q.multiSelect &&
            Boolean(validAns) &&
            keyPage >= 1 &&
            !String(method).includes('needs_dual') &&
            !String(method).includes('third_party') &&
            !String(method).includes('missing') &&
            !String(method).includes('conflict') &&
            !String(method).includes('vlm');

          if (!isTrustedVectorMcq && flags.length === 0) flags.push('verify_source_and_answer');
          if (!validAns && !flags.includes('no_reliable_key')) flags.push('no_reliable_key');

          const isReady = !holdReason && isTrustedVectorMcq && flags.length === 0 && Boolean(validAns);
          let cleanSuggestion = undefined;
          if (q.answerSuggestion && typeof q.answerSuggestion.answer === 'string' && labels.includes(q.answerSuggestion.answer)) {
            cleanSuggestion = {
              answer: q.answerSuggestion.answer,
              reason: String(q.answerSuggestion.reason || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ').slice(0, 240),
              model: String(q.answerSuggestion.model || 'dual-blind'),
              at: String(q.answerSuggestion.at || '2026-12-22T00:00:00.000Z'),
            };
          }

          const evItem = {
            number: q.number,
            ...(q.rawPrintedNumber && q.rawPrintedNumber !== q.number ? { rawPrintedNumber: q.rawPrintedNumber } : {}),
            type: 'choice',
            rects,
            ...(sharedFlags.some(Boolean) ? { sharedFlags } : {}),
            labels,
            key: validAns,
            keyPage,
            trusted: isReady,
            ...(holdReason ? { unsafe: holdReason } : {}),
            ...(q.multiSelect ? { multiSelect: true } : {}),
            ...(cleanSuggestion ? { answerSuggestion: cleanSuggestion } : {}),
            flags,
            method,
            meta: {
              unitId,
              topic: q.topic || '1.1',
              skill: String(q.skill || '1'),
              relatedTopics: q.relatedTopics || [],
              searchText: cleanSearchText || `${job.title} · ${q.number}`,
              maxPoints: 1,
            },
          };
          const canonicalQ = buildCanonicalQuestionFromEvidenceItem(job, sid, course, srcPdf.pageSizes, srcPdf.sha, auxPdf?.sha || '', evItem, contentIds);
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
          flags = flags.filter(f => f !== 'manual_rubric_required' && f !== 'missing_question_rubric' && f !== 'missing_paired_scoring_guideline');
          flags.push(rubricFlag);

          const evItem = {
            number: q.number,
            ...(q.rawPrintedNumber && q.rawPrintedNumber !== q.number ? { rawPrintedNumber: q.rawPrintedNumber } : {}),
            type: 'short',
            rects,
            ...(sharedFlags.some(Boolean) ? { sharedFlags } : {}),
            sg: validSgPages,
            ...(!auxPdf && validSgPages.length ? { sgInternal: true } : {}),
            ...(holdReason ? { unsafe: holdReason } : {}),
            flags,
            labels: ['A', 'B', 'C', 'D'],
            trusted: false,
            meta: {
              unitId,
              topic: q.topic || '1.1',
              skill: String(q.skill || '1'),
              relatedTopics: q.relatedTopics || [],
              searchText: cleanSearchText || `${job.title} FRQ ${q.number}`,
              maxPoints: q.maxPoints || 6,
            },
          };
          const canonicalQ = buildCanonicalQuestionFromEvidenceItem(job, sid, course, srcPdf.pageSizes, srcPdf.sha, auxPdf?.sha || '', evItem, contentIds);
          evidenceItems.push(evItem);
          sealedQuestions.push(canonicalQ);
        }
      }
    } finally {
      await srcPdf.doc.destroy();
      if (auxPdf) await auxPdf.doc.destroy();
    }

    // Verify no unclipped cross-question shared SG pages within the same FRQ exam (Section 四.5)
    const seenSgPageOwner = new Map();
    for (const q of sealedQuestions) {
      if (q.type !== 'short') continue;
      for (const sp of q.answerPages || []) {
        ensure(!seenSgPageOwner.has(sp), `Unclipped cross-question shared SG page ${sp} between ${seenSgPageOwner.get(sp)} and ${q.id}`);
        seenSgPageOwner.set(sp, q.id);
      }
    }

    const contractCheck = phase3Contract(sid, sealedQuestions);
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

    const excludedList = [
      ...(rawQa.voidedQuestionsExcluded || []).map(n => ({ number: typeof n === 'object' ? n.number : n, reason: 'cb_officially_voided_unscored_item' })),
      ...(rawQa.unlocatedQuestionNumbers || []).map(n => ({ number: typeof n === 'object' ? n.number : n, reason: 'unlocated_in_scanned_source_no_interpolation' })),
    ];

    const sealedQa = {
      ...rawQa,
      sharedStimulusQuestionCount: sealedQuestions.filter(q => q.sharedMaterial).length,
      crossPageQuestionCount: sealedQuestions.filter(q => q.sourcePages.length > 1).length,
      flaggedQuestions: sealedQuestions.filter(q => q.reviewFlags.length).map(q => ({id:q.id, number:q.number, flags:q.reviewFlags})),
      answerVerification: { stage: 'sealed', keyed: mcqCount - sealedQuestions.filter(q => q.type === 'choice' && !q.answer).length },

      sourceId: sid,
      sourceHash: srcPdf.sha,
      answerHash: auxPdf?.sha || '',
      contractCheck,
      excludedItems: excludedList,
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
      excluded: excludedList,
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
      batchHash,
    });

    totalQuestions += sealedQuestions.length;
    totalReady += readyCount;
    totalNeedsReview += reviewCount;
    byCourse[course] ??= { jobs: 0, questions: 0, ready: 0, needsReview: 0, publicationHold: 0, mcq: 0, frq: 0 };
    byCourse[course].jobs++;
    byCourse[course].questions += sealedQuestions.length;
    byCourse[course].ready += readyCount;
    byCourse[course].needsReview += reviewCount;
    byCourse[course].publicationHold += holdCount;
    byCourse[course].mcq += mcqCount;
    byCourse[course].frq += frqCount;
  }

  await fs.writeFile(planPath, JSON.stringify(plan, null, 2), 'utf8');
  await fs.writeFile(path.join(REVIEW_ROOT, 'phase3-jobs.json'), JSON.stringify(plan, null, 2), 'utf8');

  const evidenceBytes = Buffer.from(JSON.stringify(evidence, null, 2), 'utf8');
  await fs.writeFile(path.join(REVIEW_ROOT, 'phase3-evidence.json'), evidenceBytes);
  const evidenceHash = hash(evidenceBytes);

  const summary = {
    completedAt: new Date().toISOString(),
    phase: 3,
    plannedJobs: plan.jobs.length,
    completedJobsOnDisk: summaryJobs.length,
    totalQuestions,
    totalReady,
    totalNeedsReview,
    byCourse,
    jobs: summaryJobs,
  };
  await fs.writeFile(path.join(REVIEW_ROOT, 'phase3-batch-summary.json'), JSON.stringify(summary, null, 2), 'utf8');
  const combinedBatchHash = hash(summaryJobs.map(r => r.batchHash).join(''));

  const pinsCode = `// Cryptographic pins for Phase 3 Local Review release (auto-verified by import-to-db.mjs).\nexport const phase3ReviewedPins = {\n  evidenceHash: '${evidenceHash}',\n  combinedBatchHash: '${combinedBatchHash}',\n};\n`;
  await fs.writeFile(path.join(__dirname, 'phase3-reviewed-pins.mjs'), pinsCode, 'utf8');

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
  await sealPhase3Batches();
}
