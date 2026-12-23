// Multimodal Visual Ruler Slicer for Scanned & Hybrid AP Exam PDFs.
// Combines sharp SVG 0..100% ruler overlay + warm qwen3-vl:4b-instruct visual grounding
// + pixel-valley snapping + Dual-Model Answer Key / Blind Solver verification.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { createCanvas, DOMMatrix, ImageData, Path2D } from '@napi-rs/canvas';
import { checkContent } from '../check-curriculum.mjs';
import { subjectInfo } from '../../homework/subject-catalog.js';
import { TARGET_SUBJECT_BY_ID } from './subject-registry.mjs';
import { buildCedUnits } from './ced-topics.mjs';
import { extractAndVerifyAnswerKeys } from './official-key-parser.mjs';
import { callOllamaVision, readAnswerKeyPageWithModel } from './dual-blind-verifier.mjs';

globalThis.DOMMatrix ??= DOMMatrix;
globalThis.ImageData ??= ImageData;
globalThis.Path2D ??= Path2D;
const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');

const execFileAsync = promisify(execFile);
const PDFTOPPM_BIN = existsSync('/opt/homebrew/bin/pdftoppm') ? '/opt/homebrew/bin/pdftoppm' : 'pdftoppm';
const MODEL_FAST = process.env.AP_BANK_VLM_FAST || 'qwen3-vl:4b-instruct';
const MODEL_STRONG = process.env.AP_BANK_VLM_STRONG || 'qwen3-vl:8b-instruct';

async function renderCleanScanPage(pdf, pageNum, scale = 1.85, pdfPath = '') {
  const page = await pdf.getPage(pageNum);
  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale });
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  let pngBuffer = canvas.toBuffer('image/png');

  // If pdfjs failed to decode a JPEG2000 (JPX) scan layer (resulting in a near-blank < 6KB full-page PNG),
  // seamlessly fall back to Poppler pdftoppm (native libopenjp2)!
  if (pngBuffer.length < 6500 && pdfPath) {
    try {
      const tmpPrefix = `/tmp/ap-jpx-${process.pid}-${pageNum}-${Date.now()}`;
      await execFileAsync(PDFTOPPM_BIN, ['-png', '-r', '150', '-singlefile', '-f', String(pageNum), '-l', String(pageNum), pdfPath, tmpPrefix], { timeout: 15000 });
      const ppmBuf = await fs.readFile(`${tmpPrefix}.png`);
      await fs.unlink(`${tmpPrefix}.png`).catch(() => {});
      if (ppmBuf.length > pngBuffer.length) {
        const meta = await sharp(ppmBuf).metadata();
        return {
          pngBuffer: ppmBuf,
          width: meta.width || canvas.width,
          height: meta.height || canvas.height,
          baseWidth: base.width,
          baseHeight: base.height,
        };
      }
    } catch {}
  }

  return {
    pngBuffer,
    width: canvas.width,
    height: canvas.height,
    baseWidth: base.width,
    baseHeight: base.height,
  };
}

// Measure ink density and outer ink bounds to skip blank pages & snap crop boxes cleanly
async function analyzePageInk(pngBuffer) {
  const { data, info } = await sharp(pngBuffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;
  const marginX = Math.floor(w * 0.035);
  const marginY = Math.floor(h * 0.035);

  let darkPixels = 0;
  let totalSampled = 0;
  const rowDark = new Int32Array(h);

  for (let y = marginY; y < h - marginY; y++) {
    const off = y * w * 4;
    let rd = 0;
    for (let x = marginX; x < w - marginX; x += 2) {
      totalSampled++;
      const i = off + x * 4;
      if (data[i] < 215 || data[i + 1] < 215 || data[i + 2] < 215) rd++;
    }
    rowDark[y] = rd;
    darkPixels += rd;
  }
  const inkRatio = totalSampled > 0 ? darkPixels / totalSampled : 0;

  let firstInkY = marginY;
  while (firstInkY < h - marginY && rowDark[firstInkY] <= 2) firstInkY++;
  let lastInkY = h - marginY - 1;
  while (lastInkY > firstInkY && rowDark[lastInkY] <= 2) lastInkY--;

  return {
    rawRgba: data,
    width: w,
    height: h,
    rowDark,
    inkRatio,
    firstInkPct: Math.max(2, Math.floor((firstInkY / h) * 100) - 2),
    lastInkPct: Math.min(98, Math.ceil((lastInkY / h) * 100) + 2),
  };
}

// Snap percentage box [x0Pct, y0Pct, x1Pct, y1Pct] onto nearest clean horizontal whitespace valley
function snapScanBoxToValleys(ink, { col = 'full', topPct, bottomPct }) {
  const w = ink.width;
  const h = ink.height;
  const x0 = col === 'right' ? Math.floor(w * 0.485) : Math.floor(w * 0.03);
  const x1 = col === 'left' ? Math.ceil(w * 0.505) : Math.ceil(w * 0.97);

  const normTop = topPct > 0 && topPct <= 1 && bottomPct > 0 && bottomPct <= 1 ? topPct * 100 : topPct;
  const normBot = topPct >= 0 && topPct <= 1 && bottomPct > 0 && bottomPct <= 1 ? bottomPct * 100 : bottomPct;
  let top = Math.max(0, Math.min(h - 40, Math.floor((clampPct(normTop, 2) / 100) * h)));
  let bottom = Math.max(top + 40, Math.min(h, Math.ceil((clampPct(normBot, 96) / 100) * h)));

  const colDarkInRow = y => {
    if (y < 0 || y >= h) return 0;
    const off = y * w * 4;
    let d = 0;
    for (let x = x0 + 4; x < x1 - 4; x += 2) {
      const i = off + x * 4;
      if (ink.rawRgba[i] < 215 || ink.rawRgba[i + 1] < 215 || ink.rawRgba[i + 2] < 215) d++;
    }
    return d;
  };

  // Snap top to nearest white row within ±26px
  if (colDarkInRow(top) > 1) {
    for (let dy = 1; dy <= 28; dy++) {
      if (top - dy >= 0 && colDarkInRow(top - dy) <= 1) { top -= dy; break; }
      if (top + dy < bottom - 36 && colDarkInRow(top + dy) <= 1) { top += dy; break; }
    }
  }
  // Snap bottom to nearest white row within ±28px
  if (colDarkInRow(bottom - 1) > 1) {
    for (let dy = 1; dy <= 30; dy++) {
      if (bottom + dy < h && colDarkInRow(bottom + dy) <= 1) { bottom += dy; break; }
      if (bottom - dy > top + 36 && colDarkInRow(bottom - dy) <= 1) { bottom -= dy; break; }
    }
  }

  // Trim excess bottom whitespace while keeping 16px margin
  let lastY = top + 32;
  for (let y = bottom - 1; y >= top + 32; y--) {
    if (colDarkInRow(y) > 2) { lastY = y; break; }
  }
  bottom = Math.min(h, Math.min(bottom, lastY + 18));

  const safeLeft = Math.max(0, Math.min(w - 16, x0));
  const safeWidth = Math.max(16, Math.min(w - safeLeft, x1 - safeLeft));
  const safeHeight = Math.min(h, Math.max(40, bottom - top));
  const safeTop = Math.max(0, Math.min(h - safeHeight, top));

  return {
    left: safeLeft,
    top: safeTop,
    width: safeWidth,
    height: safeHeight,
  };
}

function clampPct(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : fallback;
}

// Overlay a high-contrast 0..100% vertical Y-ruler along the left edge so VLM vertical coordinates are ±1% accurate
async function buildRulerAnnotatedJpeg(pngBuffer) {
  const resized = sharp(pngBuffer).resize({ width: 780, withoutEnlargement: true });
  const { data, info } = await resized.png().toBuffer({ resolveWithObject: true });
  const ticks = [];
  for (let pct = 0; pct <= 100; pct += 5) {
    const y = Math.round((pct / 100) * info.height);
    const isMajor = pct % 10 === 0;
    ticks.push(`<line x1="0" y1="${y}" x2="${isMajor ? 24 : 14}" y2="${y}" stroke="#d92d20" stroke-width="${isMajor ? 2 : 1}"/>`);
    if (isMajor && pct > 0 && pct < 100) {
      ticks.push(`<text x="2" y="${y - 2}" font-family="Arial,sans-serif" font-size="11" font-weight="bold" fill="#d92d20">${pct}</text>`);
    }
  }
  const svg = Buffer.from(
    `<svg width="${info.width}" height="${info.height}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="28" height="${info.height}" fill="rgba(255,255,255,0.82)"/>${ticks.join('')}</svg>`
  );
  return sharp(data)
    .composite([{ input: svg, top: 0, left: 0 }])
    .jpeg({ quality: 78 })
    .toBuffer();
}

const VLM_PAGE_SCHEMA = {
  type: 'object',
  properties: {
    pageType: {
      type: 'string',
      enum: ['front_matter', 'mcq', 'mcq_stimulus_only', 'frq', 'answer_key', 'scoring_guide', 'other'],
    },
    columns: { type: 'integer', enum: [1, 2] },
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          number: { type: 'integer' },
          col: { type: 'string', enum: ['full', 'left', 'right'] },
          topPct: { type: 'number' },
          bottomPct: { type: 'number' },
          sharedTopPct: { type: 'number' },
          sharedBottomPct: { type: 'number' },
        },
        required: ['number', 'col', 'topPct', 'bottomPct'],
      },
    },
    answerKeys: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          number: { type: 'integer' },
          answer: { type: 'string' },
        },
        required: ['number', 'answer'],
      },
    },
  },
  required: ['pageType', 'columns', 'questions', 'answerKeys'],
};

async function localizeScannedPageWithVlm(rulerJpeg, pageNum, totalPages, nextSequentialHint) {
  try {
    return await callOllamaVision({
      model: MODEL_FAST,
      imageBuffers: [rulerJpeg],
      schema: VLM_PAGE_SCHEMA,
      maxTokens: 750,
      timeoutMs: 90000,
      prompt: `Analyze AP exam page ${pageNum}/${totalPages}. Use the red 0..100 vertical percentage ruler on the left edge!
1. Classify pageType:
   - "front_matter": cover, table of contents, proctor/exam instructions, bubble answer sheet, or formula sheet.
   - "mcq": multiple-choice questions that have answer choices (A)(B)(C)(D)/(E) or A. B. C. D.
   - "mcq_stimulus_only": a reading passage, scatterplot, table, or problem setup with NO answer choices on this page that continues onto the next page's MCQ.
   - "frq": free-response questions (Part (a), (b), show your work) without MCQ options.
   - "answer_key": table/list of MCQ answer keys (e.g. Question 1: B, 1. E, Question # Key, or Question Descriptors with Key column).
   - "scoring_guide": FRQ scoring guidelines, student sample responses, or scoring worksheet.
2. If pageType is "mcq": set columns (1 or 2). For EVERY multiple-choice question on this page, output its printed question number (if unnumbered single-question page, use ${nextSequentialHint}), col ("full" if 1-column, "left" or "right" if 2-column), topPct (above any graph/equation/stem belonging to that question), and bottomPct (below its last option). If a shared table/graph/passage above on THIS same page serves multiple questions, set sharedTopPct and sharedBottomPct (otherwise 0).
3. If pageType is "answer_key" (or inline answer key is printed): list all {number, answer} letter pairs (A-E or *).`,
    });
  } catch {
    return { pageType: 'other', columns: 1, questions: [], answerKeys: [] };
  }
}

export async function sliceScannedExamWithVlm({
  pdfPath,
  answerPdfPath = null,
  courseId,
  year,
  sourceId,
  sourceTitle,
  outDir,
  blindSolveMode = 'key_table_plus_disputes',
  owner = 'system-ap-bank',
  deferStrongModelKeyRead = false,
}) {
  const subj = TARGET_SUBJECT_BY_ID.get(courseId);
  if (!subj) throw new Error('未知目标学科：' + courseId);
  const expectedOptionLabels = subj.examContract.optionLabelsByYear(year);
  const expectedMcqCount = subj.examContract.mcqCountByYear
    ? subj.examContract.mcqCountByYear(year)
    : subj.examContract.mcqCount;

  await fs.mkdir(path.join(outDir, 'slices'), { recursive: true });

  // Also check if any hybrid text keys exist (e.g. separate vector/hybrid answer key PDF or tail text errata!)
  const mainTextKeyAudit = await extractAndVerifyAnswerKeys(pdfPath, { courseId }).catch(() => null);
  const sepTextKeyAudit = answerPdfPath
    ? await extractAndVerifyAnswerKeys(answerPdfPath, { courseId }).catch(() => null)
    : null;

  const keys4b = new Map();
  const keys8b = new Map();
  const keyPageMap = new Map();

  const knownMainKeyPages = new Set();
  for (const audit of [mainTextKeyAudit, sepTextKeyAudit]) {
    if (!audit?.keys) continue;
    const isMain = audit === mainTextKeyAudit;
    for (const [num, entry] of audit.keys.entries()) {
      if (entry.answer || entry.voided) {
        const val = entry.voided ? '*' : entry.answer;
        keys4b.set(num, val);
        keys8b.set(num, val);
        if (entry.answerPages?.length) {
          keyPageMap.set(num, entry.answerPages);
          if (isMain) entry.answerPages.forEach(p => knownMainKeyPages.add(p));
        }
      }
    }
  }

  const pdfBytes = await fs.readFile(pdfPath);
  const pdf = await getDocument({
    data: new Uint8Array(pdfBytes),
    useSystemFonts: true,
    isEvalSupported: false,
    disableFontFace: true,
  }).promise;

  const units = buildCedUnits(courseId, owner);
  const files = [];
  const extractedByNum = new Map();
  const candidateKeyPageBuffers = [];
  const mcqRenderedPages = new Map();

  try {
    const totalPages = pdf.numPages;
    // Smart front-matter skip for 75+ page CB scans: probe page 3 first so we NEVER skip early MCQs (e.g. Stats starting on p.3),
    // while fast-forwarding past 15-page proctor scripts when page 3 & page 10 are front_matter!
    let startScanPage = 1;
    if (totalPages >= 75) {
      const p3 = await renderCleanScanPage(pdf, 3, 1.5, pdfPath);
      const v3 = await localizeScannedPageWithVlm(await buildRulerAnnotatedJpeg(p3.pngBuffer), 3, totalPages, 1);
      if (v3.pageType === 'front_matter') {
        const p10 = await renderCleanScanPage(pdf, 10, 1.5, pdfPath);
        const v10 = await localizeScannedPageWithVlm(await buildRulerAnnotatedJpeg(p10.pngBuffer), 10, totalPages, 1);
        startScanPage = v10.pageType === 'front_matter' ? 14 : 4;
      } else {
        startScanPage = 2;
      }
    }

    let consecutivePostMcq = 0;
    let inTailKeyZone = false;
    let pendingStimulus = null;

    for (let pageNum = startScanPage; pageNum <= totalPages; pageNum++) {
      if (knownMainKeyPages.has(pageNum)) continue; // already parsed via text key audit!
      // Once we hit 3 consecutive FRQ/Scoring Guide pages after finding >= 20 MCQs:
      // - If we ALREADY have >= expectedMcqCount answer keys, stop immediately!
      // - Otherwise jump to key zones (0.65*N..0.82*N and last 10 pages)!
      const minMcqBeforeEarlyStop = Math.max(20, Math.floor(expectedMcqCount * 0.78));
      if (extractedByNum.size >= minMcqBeforeEarlyStop && consecutivePostMcq >= 3) {
        if (keys4b.size >= expectedMcqCount) break;
        if (!inTailKeyZone) {
          const midKeyStart = Math.floor(totalPages * 0.65);
          const midKeyEnd = Math.ceil(totalPages * 0.82);
          const tailStart = Math.max(pageNum, totalPages - 10);
          if (pageNum < midKeyStart) {
            pageNum = midKeyStart - 1;
            continue;
          }
          if (pageNum > midKeyEnd && pageNum < tailStart) {
            pageNum = tailStart - 1;
            inTailKeyZone = true;
            continue;
          }
        }
      }

      const rendered = await renderCleanScanPage(pdf, pageNum, 1.85, pdfPath);
      const ink = await analyzePageInk(rendered.pngBuffer);
      if (ink.inkRatio < 0.0025) continue; // skip blank pages

      const nextSeqHint = [...extractedByNum.keys()].filter(n => n < 1000).length + 1;
      const rulerJpeg = await buildRulerAnnotatedJpeg(rendered.pngBuffer);
      const vlm = await localizeScannedPageWithVlm(rulerJpeg, pageNum, totalPages, nextSeqHint);

      if (Array.isArray(vlm.answerKeys) && vlm.answerKeys.length > 0) {
        candidateKeyPageBuffers.push({ pageNum, pngBuffer: rendered.pngBuffer });
        for (const k of vlm.answerKeys) {
          const n = Number(k.number);
          const a = String(k.answer || '').trim().toUpperCase();
          if (Number.isInteger(n) && n >= 1 && n <= 120 && /^[A-E*]$/.test(a)) {
            keys4b.set(n, a);
            keyPageMap.set(n, [pageNum]);
          }
        }
        if (extractedByNum.size >= minMcqBeforeEarlyStop && keys4b.size >= expectedMcqCount) break;
      } else if (vlm.pageType === 'answer_key') {
        candidateKeyPageBuffers.push({ pageNum, pngBuffer: rendered.pngBuffer });
      }

      if (vlm.pageType === 'mcq_stimulus_only') {
        const sBox = snapScanBoxToValleys(ink, { col: 'full', topPct: ink.firstInkPct, bottomPct: ink.lastInkPct });
        const sId = `${sourceId}-stim-p${pageNum}`;
        const sFile = `${sId}.png`;
        const sBytes = await sharp(rendered.pngBuffer).extract(sBox).png().toBuffer();
        await fs.writeFile(path.join(outDir, 'slices', sFile), sBytes);
        files.push({ id: sId, name: sFile, mime: 'image/png', size: sBytes.length, purpose: 'question' });
        pendingStimulus = {
          pageNum,
          fileId: sId,
          filePath: path.join(outDir, 'slices', sFile),
          region: {
            page: pageNum,
            bbox: [
              Math.round((sBox.left / rendered.width) * rendered.baseWidth),
              Math.round((sBox.top / rendered.height) * rendered.baseHeight),
              Math.round(((sBox.left + sBox.width) / rendered.width) * rendered.baseWidth),
              Math.round(((sBox.top + sBox.height) / rendered.height) * rendered.baseHeight),
            ],
            shared: true,
          },
        };
        continue;
      }

      if (vlm.pageType === 'frq' || vlm.pageType === 'scoring_guide') {
        consecutivePostMcq++;
        // If this is a sample booklet or combined exam with <= 45 pages and few MCQs, also slice FRQs!
        if (totalPages <= 45 && vlm.pageType === 'frq') {
          const box = snapScanBoxToValleys(ink, { col: 'full', topPct: ink.firstInkPct, bottomPct: ink.lastInkPct });
          const frqNum = 1000 + pageNum;
          const sliceId = `${sourceId}-frq-slice-p${pageNum}`;
          const sliceFile = `${sliceId}.png`;
          const cropBytes = await sharp(rendered.pngBuffer).extract(box).png().toBuffer();
          await fs.writeFile(path.join(outDir, 'slices', sliceFile), cropBytes);
          files.push({ id: sliceId, name: sliceFile, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
          extractedByNum.set(frqNum, {
            number: pageNum,
            isFrq: true,
            pageNum,
            questionImages: [sliceId],
            sliceFilePaths: [path.join(outDir, 'slices', sliceFile)],
            regions: [{
              page: pageNum,
              bbox: [
                Math.round((box.left / rendered.width) * rendered.baseWidth),
                Math.round((box.top / rendered.height) * rendered.baseHeight),
                Math.round(((box.left + box.width) / rendered.width) * rendered.baseWidth),
                Math.round(((box.top + box.height) / rendered.height) * rendered.baseHeight),
              ],
              shared: false,
            }],
          });
        }
        continue;
      }

      if (vlm.pageType !== 'mcq') continue;
      consecutivePostMcq = 0;
      mcqRenderedPages.set(pageNum, { rendered, ink });

      const qItems = Array.isArray(vlm.questions) && vlm.questions.length > 0
        ? vlm.questions
        : [{ number: extractedByNum.size + 1, col: 'full', topPct: ink.firstInkPct, bottomPct: ink.lastInkPct }];

      for (const qi of qItems) {
        const rawPrintedNum = Number(qi.number);
        let qNum = rawPrintedNum;
        if (!Number.isInteger(qNum) || qNum < 1 || qNum > 999) qNum = [...extractedByNum.keys()].filter(n => n < 1000).length + 1;
        // Handle restarted subsection numbering or leaked Bluebook bank IDs (e.g. 588..632 in 2025 Calc BC)
        if (qNum > 200) qNum = [...extractedByNum.keys()].filter(n => n < 1000).length + 1;
        if (extractedByNum.has(qNum)) {
          // Avoid overwriting an earlier slice; append as continuation if consecutive page, else next sequential slot
          const prev = extractedByNum.get(qNum);
          if (prev && prev.pageNum >= pageNum - 1 && prev.questionImages.length < 3) {
            const cBox = snapScanBoxToValleys(ink, { col: qi.col || 'full', topPct: qi.topPct, bottomPct: qi.bottomPct });
            const cId = `${sourceId}-q${qNum}-cont${prev.questionImages.length}-p${pageNum}`;
            const cFile = `${cId}.png`;
            const cBytes = await sharp(rendered.pngBuffer).extract(cBox).png().toBuffer();
            await fs.writeFile(path.join(outDir, 'slices', cFile), cBytes);
            files.push({ id: cId, name: cFile, mime: 'image/png', size: cBytes.length, purpose: 'question' });
            prev.questionImages.push(cId);
            prev.sliceFilePaths.push(path.join(outDir, 'slices', cFile));
            prev.regions.push({
              page: pageNum,
              bbox: [
                Math.round((cBox.left / rendered.width) * rendered.baseWidth),
                Math.round((cBox.top / rendered.height) * rendered.baseHeight),
                Math.round(((cBox.left + cBox.width) / rendered.width) * rendered.baseWidth),
                Math.round(((cBox.top + cBox.height) / rendered.height) * rendered.baseHeight),
              ],
              shared: false,
            });
            continue;
          }
          continue;
        }

        const questionImages = [];
        const sliceFilePaths = [];
        const regions = [];

        // Attach preceding cross-page stimulus page if it immediately preceded this page!
        if (pendingStimulus && pendingStimulus.pageNum === pageNum - 1) {
          questionImages.push(pendingStimulus.fileId);
          sliceFilePaths.push(pendingStimulus.filePath);
          regions.push(pendingStimulus.region);
          pendingStimulus = null;
        } else if (pendingStimulus && pendingStimulus.pageNum < pageNum - 1) {
          pendingStimulus = null;
        }

        // Optional shared stimulus region above question
        if (Number(qi.sharedBottomPct) > Number(qi.sharedTopPct) + 4) {
          const sBox = snapScanBoxToValleys(ink, { col: 'full', topPct: qi.sharedTopPct, bottomPct: qi.sharedBottomPct });
          const sId = `${sourceId}-shared-q${qNum}-p${pageNum}`;
          const sFile = `${sId}.png`;
          const sBytes = await sharp(rendered.pngBuffer).extract(sBox).png().toBuffer();
          await fs.writeFile(path.join(outDir, 'slices', sFile), sBytes);
          files.push({ id: sId, name: sFile, mime: 'image/png', size: sBytes.length, purpose: 'question' });
          questionImages.push(sId);
          sliceFilePaths.push(path.join(outDir, 'slices', sFile));
          regions.push({
            page: pageNum,
            bbox: [
              Math.round((sBox.left / rendered.width) * rendered.baseWidth),
              Math.round((sBox.top / rendered.height) * rendered.baseHeight),
              Math.round(((sBox.left + sBox.width) / rendered.width) * rendered.baseWidth),
              Math.round(((sBox.top + sBox.height) / rendered.height) * rendered.baseHeight),
            ],
            shared: true,
          });
        }

        const mainCol = vlm.columns === 2 && ['left', 'right'].includes(qi.col) ? qi.col : 'full';
        let mBox = snapScanBoxToValleys(ink, { col: mainCol, topPct: qi.topPct, bottomPct: qi.bottomPct });
        let mBytes = await sharp(rendered.pngBuffer).extract(mBox).png().toBuffer();
        // Auto-heal if VLM returned degenerate box (< 2.2 KB) -> fall back to full column/page ink body!
        if (mBytes.length < 2200) {
          mBox = snapScanBoxToValleys(ink, { col: mainCol, topPct: ink.firstInkPct, bottomPct: ink.lastInkPct });
          mBytes = await sharp(rendered.pngBuffer).extract(mBox).png().toBuffer();
        }
        const mId = `${sourceId}-q${qNum}-p${pageNum}`;
        const mFile = `${mId}.png`;
        await fs.writeFile(path.join(outDir, 'slices', mFile), mBytes);
        files.push({ id: mId, name: mFile, mime: 'image/png', size: mBytes.length, purpose: 'question' });
        questionImages.push(mId);
        sliceFilePaths.push(path.join(outDir, 'slices', mFile));
        regions.push({
          page: pageNum,
          bbox: [
            Math.round((mBox.left / rendered.width) * rendered.baseWidth),
            Math.round((mBox.top / rendered.height) * rendered.baseHeight),
            Math.round(((mBox.left + mBox.width) / rendered.width) * rendered.baseWidth),
            Math.round(((mBox.top + mBox.height) / rendered.height) * rendered.baseHeight),
          ],
          shared: false,
        });

        extractedByNum.set(qNum, {
          number: qNum,
          rawPrintedNumber: Number.isInteger(rawPrintedNum) ? rawPrintedNum : qNum,
          isFrq: false,
          pageNum,
          questionImages,
          sliceFilePaths,
          regions,
        });
      }
    }

    // Strict No-Interpolation Rule (Section 二.4):
    // Never pad or fabricate missing question numbers by duplicating neighbor or whole-page crops.
    // Any unlocated printed question numbers remain omitted from extractedByNum and are honestly reported in contractCheck.missingNumbers.
  } finally {
    await pdf.destroy();
  }

  // If separate Answer Key PDF exists and yielded no text keys (e.g. PreCal 冲满答案 or handwritten Stats 2024 key), visually read its first 5 pages!
  if (answerPdfPath && keys4b.size < Math.floor(expectedMcqCount * 0.5)) {
    const ansBytes = await fs.readFile(answerPdfPath);
    const ansPdf = await getDocument({
      data: new Uint8Array(ansBytes),
      useSystemFonts: true,
      isEvalSupported: false,
      disableFontFace: true,
    }).promise;
    try {
      for (let p = 1; p <= Math.min(8, ansPdf.numPages); p++) {
        const rend = await renderCleanScanPage(ansPdf, p, 1.8);
        candidateKeyPageBuffers.push({ pageNum: p, pngBuffer: rend.pngBuffer, fromSeparateKey: true });
        const map4 = await readAnswerKeyPageWithModel(MODEL_FAST, rend.pngBuffer, 95);
        for (const [n, a] of map4.entries()) keys4b.set(n, a);
      }
    } finally {
      await ansPdf.destroy();
    }
  }

  // Dual-Model Visual Key Cross-Read: Have 8B independently read all discovered answer-key page images!
  if (!deferStrongModelKeyRead) {
    for (const kp of candidateKeyPageBuffers) {
      const map8 = await readAnswerKeyPageWithModel(MODEL_STRONG, kp.pngBuffer, 95);
      for (const [n, a] of map8.entries()) keys8b.set(n, a);
    }
  }

  // Assemble question records & collect items needing per-question Dual-Model Blind Solving
  const questions = [];
  const blindSolveTasks = [];
  const validChoiceSkills = (subjectInfo(courseId)?.skills || []).filter(s => s.choice).map(s => String(s.id));
  const defaultChoiceSkill = validChoiceSkills[0] || '1';
  const defaultFrqSkill = String((subjectInfo(courseId)?.skills || []).at(-1)?.id || 4);

  for (const [, item] of [...extractedByNum.entries()].sort((a, b) => a[0] - b[0])) {
    const qNum = item.number;
    const rawKeyNum = item.rawPrintedNumber && keys4b.has(item.rawPrintedNumber) ? item.rawPrintedNumber : qNum;
    const k4 = keys4b.get(rawKeyNum) || '';
    const k8 = keys8b.get(rawKeyNum) || '';
    if (k4 === '*' || k8 === '*') continue; // officially voided CB item

    if (item.isFrq) {
      questions.push({
        id: `${sourceId}-frq-p${item.pageNum}`,
        number: 200 + item.pageNum,
        type: 'short',
        course: courseId,
        unitId: `${courseId}-unit-1`,
        sourceId,
        source: sourceTitle,
        collection: 'exam',
        topic: '1.1',
        relatedTopics: [],
        skill: defaultFrqSkill,
        searchText: `${sourceTitle} 扫描简答题 p.${item.pageNum}`,
        questionImages: item.questionImages,
        sourcePages: [...new Set(item.regions.map(r => r.page))],
        regions: item.regions,
        maxPoints: subj.examContract.frqPointsEach || 6,
        answer: '',
        criteria: '扫描卷简答题待教师在工作台确认评分点',
        scoringPoints: [],
        status: 'needs_review',
        reviewFlags: ['vlm_scanned_frq_needs_teacher_crop_and_rubric'],
        version: 1,
      });
      continue;
    }

    const flags = ['vlm_scanned_slice_confirm_in_crop_editor'];
    if (item.interpolated) flags.push('interpolated_page_crop_adjust_in_crop_editor');
    if (mainTextKeyAudit?.errata?.length) flags.push('source_contains_errata_patch');

    const agreedPrintedKey = k4 && k8 && k4 === k8 ? k4 : (k8 || k4);
    const isMultiSelectItem = agreedPrintedKey.includes(',') || qNum >= 131;
    if (isMultiSelectItem) flags.push(`multi_select_two_answers_item:${agreedPrintedKey || 'unknown'}`);
    const singleValidKey = !isMultiSelectItem && expectedOptionLabels.includes(agreedPrintedKey) ? agreedPrintedKey : '';
    const keyDisputedOrMissing = !isMultiSelectItem && (!singleValidKey || (k4 && k8 && k4 !== k8));

    const qRecord = {
      id: `${sourceId}-mcq-${qNum}`,
      number: qNum,
      type: 'choice',
      course: courseId,
      unitId: `${courseId}-unit-1`,
      sourceId,
      source: sourceTitle,
      collection: 'exam',
      topic: '1.1',
      relatedTopics: [],
      skill: defaultChoiceSkill,
      searchText: `${sourceTitle} Question ${qNum} (p.${item.pageNum})`,
      questionImages: item.questionImages,
      sourcePages: [...new Set(item.regions.map(r => r.page))],
      regions: item.regions,
      sharedMaterial: item.regions.some(r => r.shared),
      optionLabels: expectedOptionLabels,
      options: expectedOptionLabels.map(label => ({ label, text: '' })),
      answer: singleValidKey,
      ...(isMultiSelectItem
        ? {
            multiSelect: true,
            ...(agreedPrintedKey
              ? {
                  answerSuggestion: {
                    answer: agreedPrintedKey.split(',')[0],
                    reason: `[双选题 Select Two Answers · 原卷标准答案：${agreedPrintedKey}]`,
                    model: 'scanned-multiselect-key',
                    at: new Date().toISOString(),
                  },
                }
              : {}),
          }
        : {}),
      answerPages: keyPageMap.get(rawKeyNum) || [],
      answerSource: keyPageMap.has(rawKeyNum) ? 'source-page-key' : '',
      answerProvenance: k4 && k8 && k4 === k8 ? 'dual_vlm_key_table_agreed' : 'vlm_pending_blind_check',
      maxPoints: 1,
      status: 'needs_review', // All scanned / third-party items go to #bank/crop review queue!
      reviewFlags: flags,
      version: 1,
    };

    questions.push(qRecord);

    if (!isMultiSelectItem && (blindSolveMode === 'all_questions' || keyDisputedOrMissing)) {
      blindSolveTasks.push({
        questionRecord: qRecord,
        sliceFilePaths: item.sliceFilePaths,
        optionLabels: expectedOptionLabels,
        courseLabel: subj.full,
        printedKey: singleValidKey,
      });
    }
  }

  for (const q of questions) {
    q.questionImages = [...new Set(q.questionImages)];
  }
  const uniqueFiles = [...new Map(files.map(f => [f.id, f])).values()];
  const batch = { units, files: uniqueFiles, questions };
  const curriculumPreflight = checkContent(batch);

  const qaReport = {
    sourceId,
    sourceTitle,
    courseId,
    year,
    pipeline: 'vlm_scanned_exam',
    blindSolveMode,
    pdfPath,
    answerPdfPath,
    totalQuestions: questions.length,
    mcqCount: questions.filter(q => q.type === 'choice').length,
    frqCount: questions.filter(q => q.type === 'short').length,
    dualVlmKeyAgreedCount: questions.filter(q => q.answerProvenance === 'dual_vlm_key_table_agreed').length,
    queuedForDualBlindSolverCount: blindSolveTasks.length,
    status: 'needs_review',
    curriculumPreflight,
  };

  await fs.writeFile(path.join(outDir, 'import-batch.json'), JSON.stringify(batch, null, 2), 'utf8');
  await fs.writeFile(path.join(outDir, 'qa-report.json'), JSON.stringify(qaReport, null, 2), 'utf8');
  return {
    qaReport,
    batch,
    blindSolveTasks,
    deferredKeyReadTask: deferStrongModelKeyRead && candidateKeyPageBuffers.length > 0
      ? {
          outDir,
          batch,
          qaReport,
          keys4b,
          candidateKeyPageBuffers,
          extractedByNum,
          expectedOptionLabels,
          courseLabel: subj.full,
          blindSolveMode,
        }
      : null,
  };
}
