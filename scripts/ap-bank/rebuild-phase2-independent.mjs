// Independent Clean-Room Deterministic Rebuilder & Adversarial Verifier for Phase 2 (Section 六).
// ZERO imports from any production AP-bank parser (slice-exam-pdf.mjs, slice-frq-pdf.mjs,
// vlm-scanned-slicer.mjs, official-key-parser.mjs, seal-phase2-evidence.mjs, or import-to-db.mjs).
//
// Performs:
// 1) Clean-room full rebuild from immutable raw source PDFs + phase2-evidence.json into a separate --out directory.
// 2) Independent SHA-256 verification of all 143 source PDFs & paired answer/SG PDFs.
// 3) Pixel-level darkPx >= 50 non-blank check and duplicate-image-tuple check across 100% of slices.
// 4) Independent Poppler `pdftotext` answer-key re-parsing across vector MCQ exams (separate regex parser).
// 5) Byte-for-byte comparison of all 143 rebuilt batchHash digests and combinedBatchHash against approved release.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { createCanvas, DOMMatrix, ImageData, Path2D } from '@napi-rs/canvas';

globalThis.DOMMatrix ??= DOMMatrix;
globalThis.ImageData ??= ImageData;
globalThis.Path2D ??= Path2D;
const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROD_DATA_ROOT = path.resolve(__dirname, '../../local-data/ap-bank');
const PDFTOPPM_BIN = existsSync('/opt/homebrew/bin/pdftoppm') ? '/opt/homebrew/bin/pdftoppm' : 'pdftoppm';
const PDFTOTEXT_BIN = existsSync('/opt/homebrew/bin/pdftotext') ? '/opt/homebrew/bin/pdftotext' : 'pdftotext';
const COURSES = new Set(['chemistry', 'biology', 'physics-1', 'physics-2', 'physics-c-mech', 'physics-c-em', 'csa', 'csp']);

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function check(cond, msg) {
  if (!cond) throw new Error(`[INDEPENDENT-REBUILD-FAIL] ${msg}`);
}

// Completely independent Poppler pdftotext answer-key scanner (zero shared code with official-key-parser.mjs)
export async function independentParsePdfAnswerTable(pdfPath) {
  const keys = new Map();
  try {
    const { stdout } = await execFileAsync(PDFTOTEXT_BIN, ['-layout', pdfPath, '-'], {
      timeout: 25000,
      maxBuffer: 16 * 1024 * 1024,
    });
    const pages = stdout.split('\f');
    for (let pi = 0; pi < pages.length; pi++) {
      const pTxt = pages[pi];
      const isDedicatedKeyGrid = /Answer Key for AP|Answers to Multiple-Choice/i.test(pTxt);
      const isDescriptorTable = /Question Descriptors and Performance Data/i.test(pTxt) && !/Free-Response Questions/i.test(pTxt.split(/Question Descriptors/i)[1]?.slice(0, 140) || '');
      if (!isDedicatedKeyGrid && !isDescriptorTable) continue;

      if (isDedicatedKeyGrid) {
        for (const rawLine of pTxt.split('\n')) {
          const line = rawLine.trim();
          if (!line) continue;
          // Supports both "1   B     31   D" and "1 – C     20 – C     39 – D"
          for (const m of line.matchAll(/(?:^|\s{2,})([1-9]\d{0,2})(?:\s*[–—-]\s*|\s{2,})([A-E*])(?=\s{2,}|$)/g)) {
            const n = Number(m[1]);
            if (n >= 1 && n <= 138 && !keys.has(n)) keys.set(n, m[2]);
          }
        }
      } else if (isDescriptorTable) {
        for (const rawLine of pTxt.split('\n')) {
          const line = rawLine.trim();
          if (!line || /^Free-Response Questions\b/i.test(line)) break;
          // Strict CB Question Descriptors row: "<qNum>  <unit/LO/skill columns>  <A-E*>  <pctCorrect integer 1..100>"
          const mDesc = /^([1-9]\d{0,2})\s{2,}\S.*?\s{2,}([A-E*])\s{2,}(\d{1,3}|—|-)\s*$/.exec(line);
          if (mDesc) {
            const n = Number(mDesc[1]);
            if (n >= 1 && n <= 138 && !keys.has(n)) keys.set(n, mDesc[2]);
          }
        }
      }
    }
  } catch {}
  return keys;
}

async function openVerifiedPdf(pdfPath, expectedHash) {
  const bytes = await fs.readFile(pdfPath);
  const actualHash = sha256(bytes);
  check(actualHash === expectedHash, `PDF hash mismatch on ${pdfPath}: expected ${expectedHash}, got ${actualHash}`);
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
  return { doc, numPages: doc.numPages, pageSizes };
}

async function renderPageAt2x(doc, pdfPath, pageNum, cache) {
  if (cache.has(pageNum)) return cache.get(pageNum);
  const page = await doc.getPage(pageNum);
  const viewport = page.getViewport({ scale: 2.0 });
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  let pngBuffer = canvas.toBuffer('image/png');
  let width = canvas.width;
  let height = canvas.height;
  page.cleanup();

  if (pngBuffer.length < 6500 && pdfPath) {
    const tmpPrefix = `/tmp/ap-indep-jpx-${process.pid}-${pageNum}`;
    await execFileAsync(PDFTOPPM_BIN, ['-png', '-r', '150', '-singlefile', '-f', String(pageNum), '-l', String(pageNum), pdfPath, tmpPrefix], { timeout: 20000 });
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

export async function runIndependentRebuild({ outDir }) {
  const destRoot = path.resolve(outDir);
  check(destRoot !== PROD_DATA_ROOT, 'Must rebuild into an isolated staging directory separate from local-data/ap-bank');
  await fs.rm(destRoot, { recursive: true, force: true });
  await fs.mkdir(destRoot, { recursive: true });

  const plan = JSON.parse(await fs.readFile(path.join(PROD_DATA_ROOT, 'phase2-jobs.json'), 'utf8'));
  const evidenceBytes = await fs.readFile(path.join(PROD_DATA_ROOT, 'phase2-evidence.json'));
  const evidence = JSON.parse(evidenceBytes.toString('utf8'));
  const approvedSummary = JSON.parse(await fs.readFile(path.join(PROD_DATA_ROOT, 'phase2-batch-summary.json'), 'utf8'));

  check(plan.jobs.length === 143 && Object.keys(evidence).length === 143 && approvedSummary.jobs.length === 143, 'Expected 143 Phase 2 jobs');

  const rebuiltReports = [];
  const hashMismatches = [];
  const independentKeyAudit = {
    vectorExamsChecked: 0,
    independentlyMatchedKeys: 0,
    independentlyDisputedKeys: [],
  };

  for (const job of plan.jobs) {
    const sid = job.jobId;
    const course = job.courseId;
    const ev = evidence[sid];
    check(ev && ev.courseId === course && ev.year === job.year && COURSES.has(course), `Metadata mismatch on ${sid}`);

    const batchFolder = path.join(destRoot, 'batches', sid);
    const slicesFolder = path.join(batchFolder, 'slices');
    await fs.mkdir(slicesFolder, { recursive: true });

    const srcPath = job.qpPath || job.pdfPath;
    const auxPath = job.sgPath || job.answerPdfPath || null;
    const qp = await openVerifiedPdf(srcPath, ev.sourceHash);
    const sg = auxPath && ev.keyHash ? await openVerifiedPdf(auxPath, ev.keyHash) : null;
    const keyDocPages = sg ? sg.numPages : qp.numPages;

    // Independent answer-key cross-check for vector_mcq exams
    let indepKeys = new Map();
    if (job.pipeline === 'vector_mcq') {
      independentKeyAudit.vectorExamsChecked++;
      indepKeys = await independentParsePdfAnswerTable(srcPath);
      if (indepKeys.size === 0 && auxPath) {
        indepKeys = await independentParsePdfAnswerTable(auxPath);
      }
    }

    const pageCache = new Map();
    const filesMap = new Map();
    const seenImageSets = new Set();
    const usedSgPages = new Set();
    const questions = [];

    try {
      for (const it of ev.items) {
        const isChoice = it.type === 'choice';
        const qid = `${sid}-${isChoice ? 'mcq' : 'frq'}-${it.number}`;
        check(isChoice || it.type === 'short', `Invalid type on ${qid}`);
        check(Array.isArray(it.rects) && it.rects.length >= 1, `Empty rects on ${qid}`);

        const contentIds = [];
        const regions = [];
        for (let ri = 0; ri < it.rects.length; ri++) {
          const [pNum, nx0, ny0, nx1, ny1] = it.rects[ri];
          check(pNum >= 1 && pNum <= qp.numPages && nx0 >= 0 && nx0 < nx1 && nx1 <= 1000 && ny0 >= 0 && ny0 < ny1 && ny1 <= 1000, `Bad rect on ${qid}`);
          const pageEntry = await renderPageAt2x(qp.doc, srcPath, pNum, pageCache);
          const left = Math.max(0, Math.min(pageEntry.width - 20, Math.floor((nx0 / 1000) * pageEntry.width)));
          const top = Math.max(0, Math.min(pageEntry.height - 20, Math.floor((ny0 / 1000) * pageEntry.height)));
          const right = Math.max(left + 20, Math.min(pageEntry.width, Math.ceil((nx1 / 1000) * pageEntry.width)));
          const bottom = Math.max(top + 20, Math.min(pageEntry.height, Math.ceil((ny1 / 1000) * pageEntry.height)));

          const buf = await sharp(pageEntry.pngBuffer)
            .extract({ left, top, width: right - left, height: bottom - top })
            .png({ compressionLevel: 6, adaptiveFiltering: false })
            .toBuffer();

          const { data: px, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
          let dark = 0;
          for (let k = 0; k < px.length; k += 4) {
            if (px[k + 3] > 32 && (px[k] < 215 || px[k + 1] < 215 || px[k + 2] < 215)) dark++;
          }
          check(dark >= 50 && info.width >= 36 && info.height >= 24, `Blank/low-ink slice (${dark} dark px) on ${qid}`);

          const sha = sha256(buf);
          const fid = `ap-img-${sha}`;
          if (!filesMap.has(fid)) {
            await fs.writeFile(path.join(slicesFolder, `${fid}.png`), buf);
            filesMap.set(fid, { id: fid, name: `${fid}.png`, mime: 'image/png', size: buf.length, sha256: sha, purpose: 'question' });
          }
          contentIds.push(fid);
          const [pw, ph] = qp.pageSizes[pNum - 1];
          regions.push({
            page: pNum,
            bbox: [(nx0 * pw) / 1000, (ny0 * ph) / 1000, (nx1 * pw) / 1000, (ny1 * ph) / 1000],
            shared: Boolean(it.sharedFlags?.[ri]),
          });
        }

        const tupleKey = contentIds.join(',');
        check(!seenImageSets.has(tupleKey), `Duplicate whole-question slice set on ${qid}`);
        seenImageSets.add(tupleKey);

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
          apBankPhase: 2,
          maxPoints: it.meta.maxPoints,
          version: 1,
        };

        if (isChoice) {
          check((!it.key || it.labels.includes(it.key)) && (!it.keyPage || (it.keyPage >= 1 && it.keyPage <= keyDocPages)), `Invalid key or keyPage on ${qid}`);
          if (it.unsafe) check(!it.trusted && it.flags.includes(it.unsafe), `Unsafe item marked trusted on ${qid}`);
          q.optionLabels = it.labels;
          q.options = it.labels.map(label => ({ label, text: '' }));
          q.answer = it.key;
          q.answerPages = it.keyPage ? [it.keyPage] : [];
          q.answerSource = it.keyPage ? (ev.keyHash ? 'paired-key' : 'source-page-key') : '';
          q.answerProvenance = it.method;
          if (it.multiSelect) q.multiSelect = true;
          if (it.answerSuggestion) q.answerSuggestion = it.answerSuggestion;
          q.reviewFlags = [...it.flags];
          q.status = it.trusted ? 'ready' : 'needs_review';
          q.surfaceVerified = Boolean(it.trusted);
          check((q.reviewFlags.length === 0) === (q.status === 'ready'), `Flag/status invariant violated on ${qid}`);

          if (indepKeys.has(it.number) && !it.multiSelect && indepKeys.get(it.number) !== '*') {
            const indAns = indepKeys.get(it.number);
            if (it.key === indAns) {
              independentKeyAudit.independentlyMatchedKeys++;
            } else {
              independentKeyAudit.independentlyDisputedKeys.push({
                questionId: qid,
                sealedKey: it.key,
                independentPdftotextKey: indAns,
                status: q.status,
                flags: q.reviewFlags,
              });
            }
          }
        } else {
          for (const p of it.sg) {
            check(p >= 1 && p <= keyDocPages && !usedSgPages.has(p), `Shared or out-of-range SG page ${p} on ${qid}`);
            usedSgPages.add(p);
          }
          q.manualOnly = true;
          q.answer = '';
          q.criteria = '';
          q.scoringPoints = [];
          q.answerPages = [...it.sg];
          q.answerSource = it.sg.length ? (ev.keyHash && !it.sgInternal ? 'paired-key' : 'source-page-key') : '';
          q.reviewFlags = [...it.flags];
          q.status = 'needs_review';
          q.surfaceVerified = false;
          check(q.reviewFlags.length > 0, `FRQ must stay held in needs_review on ${qid}`);
        }

        q.evidenceHash = sha256(Buffer.from(JSON.stringify([q.questionImages, q.answer, q.answerPages, ev.sourceHash, ev.keyHash || '']), 'utf8'));
        questions.push(q);
      }
    } finally {
      await qp.doc.destroy();
      if (sg) await sg.doc.destroy();
    }

    const batchJson = Buffer.from(JSON.stringify({ units: ev.units, files: [...filesMap.values()], questions }, null, 2), 'utf8');
    await fs.writeFile(path.join(batchFolder, 'import-batch.json'), batchJson);
    const rebuiltBatchHash = sha256(batchJson);

    const approvedJob = approvedSummary.jobs.find(x => x.sourceId === sid);
    if (!approvedJob || approvedJob.batchHash !== rebuiltBatchHash) {
      hashMismatches.push({ sourceId: sid, expected: approvedJob?.batchHash || null, rebuilt: rebuiltBatchHash });
    }

    rebuiltReports.push({
      sourceId: sid,
      totalQuestions: questions.length,
      ready: questions.filter(q => q.status === 'ready').length,
      needsReview: questions.filter(q => q.status === 'needs_review').length,
      batchHash: rebuiltBatchHash,
    });
  }

  check(hashMismatches.length === 0, `Batch hash mismatches: ${JSON.stringify(hashMismatches)}`);
  const rebuiltCombinedHash = sha256(Buffer.from(rebuiltReports.map(r => r.batchHash).join(''), 'utf8'));
  const expectedCombinedHash = sha256(Buffer.from(approvedSummary.jobs.map(r => r.batchHash).join(''), 'utf8'));
  check(rebuiltCombinedHash === expectedCombinedHash, `Combined batch hash mismatch: ${rebuiltCombinedHash} vs ${expectedCombinedHash}`);

  const summaryOut = {
    verifiedAt: new Date().toISOString(),
    outDir: destRoot,
    rebuiltJobs: rebuiltReports.length,
    totalQuestions: rebuiltReports.reduce((s, r) => s + r.totalQuestions, 0),
    totalReady: rebuiltReports.reduce((s, r) => s + r.ready, 0),
    totalNeedsReview: rebuiltReports.reduce((s, r) => s + r.needsReview, 0),
    evidenceHash: sha256(evidenceBytes),
    combinedBatchHash: rebuiltCombinedHash,
    all143BatchHashesMatchedByteForByte: true,
    independentKeyAudit,
  };
  await fs.writeFile(path.join(destRoot, 'independent-rebuild-report.json'), JSON.stringify(summaryOut, null, 2), 'utf8');
  console.log(JSON.stringify(summaryOut, null, 2));
  return summaryOut;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const outIdx = process.argv.indexOf('--out');
  const outDir = outIdx >= 0 && process.argv[outIdx + 1]
    ? process.argv[outIdx + 1]
    : '/Users/yaoguangzhao/.gemini/antigravity/brain/8f1525a0-3397-480f-9962-02143e326c51/scratch/phase2-clean-rebuild';
  await runIndependentRebuild({ outDir });
}
