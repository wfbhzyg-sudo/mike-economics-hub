// Zero-Omission FRQ Question Paper (QP) + Official Scoring Guidelines (SG) Slicer & Pair Verifier.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { createCanvas, DOMMatrix, ImageData, Path2D } from '@napi-rs/canvas';

const execFileAsync = promisify(execFile);
const PDFTOPPM_BIN = existsSync('/opt/homebrew/bin/pdftoppm') ? '/opt/homebrew/bin/pdftoppm' : 'pdftoppm';
import { checkContent } from '../check-curriculum.mjs';
import { subjectInfo } from '../../homework/subject-catalog.js';
import { TARGET_SUBJECT_BY_ID } from './subject-registry.mjs';
import { buildCedUnits } from './ced-topics.mjs';
import { extractPdfPagesLayoutText, inferUnitAndTopic } from './official-key-parser.mjs';

globalThis.DOMMatrix ??= DOMMatrix;
globalThis.ImageData ??= ImageData;
globalThis.Path2D ??= Path2D;
const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');

async function renderPagePngAndBoxes(pdf, pageNum, scale = 2.25, yClipNorm = null, jpxPdfPath = null) {
  const page = await pdf.getPage(pageNum);
  const base = page.getViewport({ scale: 1 });
  let pngBuffer;
  if (jpxPdfPath) {
    const dpi = Math.round(72 * scale);
    const tmpPrefix = `/tmp/ap-frq-jpx-${process.pid}-${pageNum}-${Date.now()}`;
    await execFileAsync(PDFTOPPM_BIN, ['-png', '-r', String(dpi), '-singlefile', '-f', String(pageNum), '-l', String(pageNum), jpxPdfPath, tmpPrefix], { timeout: 20000 });
    pngBuffer = await fs.readFile(`${tmpPrefix}.png`);
    await fs.unlink(`${tmpPrefix}.png`).catch(() => {});
  } else {
    const viewport = page.getViewport({ scale });
    const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
    pngBuffer = canvas.toBuffer('image/png');
  }
  const { data: rawRgba, info } = await sharp(pngBuffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

  // Trim header/footer whitespace cleanly while supporting vertical sub-page split when 2 short FRQs share a page!
  const left = Math.floor(info.width * 0.04);
  const right = Math.ceil(info.width * 0.96);
  const minTop = yClipNorm ? Math.max(0, Math.floor(info.height * yClipNorm[0])) : Math.floor(info.height * 0.075);
  const maxBot = yClipNorm ? Math.min(info.height - 1, Math.ceil(info.height * yClipNorm[1])) : Math.ceil(info.height * 0.935);

  const rowHasInk = y => {
    const off = y * info.width * 4;
    let dark = 0;
    for (let x = left; x < right; x++) {
      const idx = off + x * 4;
      if (rawRgba[idx] < 220 || rawRgba[idx + 1] < 220 || rawRgba[idx + 2] < 220) {
        if (++dark > 3) return true;
      }
    }
    return false;
  };

  let top = minTop;
  while (top < maxBot - 40 && !rowHasInk(top)) top++;
  top = Math.max(0, top - 16);

  let bottom = maxBot;
  while (bottom > top + 40 && !rowHasInk(bottom)) bottom--;
  bottom = Math.min(info.height, bottom + 18);

  const cropBytes = await sharp(pngBuffer)
    .extract({ left, top, width: right - left, height: Math.max(40, bottom - top) })
    .png()
    .toBuffer();

  return {
    cropBytes,
    bbox: [
      Math.round((left / info.width) * base.width),
      Math.round((top / info.height) * base.height),
      Math.round((right / info.width) * base.width),
      Math.round((bottom / info.height) * base.height),
    ],
  };
}

const HISTORY_TWO_SECTION_COURSES = new Set(['world-history', 'us-history', 'euro-history']);
const STIMULUS_ABOVE_ANCHOR_COURSES = new Set(['world-history', 'us-history', 'euro-history', 'human-geography', 'comp-gov']);

async function groupHistoryTwoSectionFrqPages(qpPdf, pagesText) {
  // AP History FRQ booklets have:
  //   Section I, Part B: Short-Answer Questions 1..4 (canonical numbers 1..4, 3 pts each)
  //   Section II: Document-Based Question 1 (canonical number 5, 7 pts) + Long Essay Questions 2..4 (or 2..3 in 2015-2017; canonical numbers 6..8 or 6..7, 6 pts each)
  const pageGroups = new Map();
  let inSectionII = false;
  let currentCanonical = null;
  let maxLeqPrinted = 3;

  for (let i = 0; i < pagesText.length; i++) {
    const pageNum = i + 1;
    const txt = pagesText[i];
    if (i === 0 && !/SECTION\s+I/i.test(txt)) continue;
    // Wrappers can duplicate invisible text. Do not attach section end cards or ads to a DBQ.
    const flat = txt.replace(/\s+/g, '');
    if (/PalmDriveAcademy|关注.*公众号/i.test(flat) && !/Document[1-7]|[1234]\.(Evaluate|Describe|Explain)/i.test(flat)) continue;
    if (/ENDOFSECTIONI|ENDOFEXAM|ENDOFDOCUMENTSFORQUESTION1/i.test(flat) &&
        !/Document[1-7]|[1234]\.|Source:|\([abc]\)/i.test(flat) && flat.length < 260) continue;
    const compactLen = txt.replace(/\s+/g, '').length;
    if ((/\bSTOP\b[\s\S]{0,40}\bEND OF EXAM\b/i.test(txt) || /\bEND OF SECTION I\b/i.test(txt)) && compactLen < 200) continue;
    if (/WHEN YOU FINISH WRITING,\s*CHECK YOUR WORK/i.test(txt) && compactLen < 220) continue;
    if (/PalmDrive Academy|关注.*公众号/.test(txt) && compactLen < 140) continue;
    if (/Third-party trademarks?|Acknowledgments\b/i.test(txt) && !/\b(?:Document|Question)\s+[1-7]\b/i.test(txt) && i >= pagesText.length - 2) continue;

    if (/SECTION\s*II\b/i.test(txt) || /Document-Based Question/i.test(txt)) {
      inSectionII = true;
    }

    if (!inSectionII) {
      // Section I, Part B (SAQ 1..4)
      const saqMatches = [
        ...[...txt.matchAll(/(?:^|\n)\s*([1-4])\.\s+(?=[A-Za-z"“‘(])/g)].map(m => Number(m[1])),
        ...[...txt.matchAll(/(?:^|\n)\s*Question\s+([1-4])\s*(?:\n|$)/gi)].map(m => Number(m[1])),
      ];
      const fresh = [...new Set(saqMatches)].filter(n => !pageGroups.has(n));
      if (fresh.length === 0) {
        if (/SECTION\s*I,?\s*Part\s*B/i.test(txt) && /\bDirections\s*:/i.test(txt)) continue;
        if (currentCanonical !== null && currentCanonical <= 4 && txt.replace(/\s+/g, '').length > 60) {
          pageGroups.get(currentCanonical).push({ pageNum, text: txt, yClipNorm: null, shared: false });
        }
        continue;
      }

      const page = await qpPdf.getPage(pageNum);
      const base = page.getViewport({ scale: 1 });
      const tc = await page.getTextContent();

      if (fresh.length >= 2) {
        // e.g. Question 3 and Question 4 sharing page 4/5
        const yByNum = new Map();
        for (const it of tc.items) {
          const s = it.str.trim();
          const m = /^([1-4])\.(?:\s|$)/.exec(s);
          if (m && it.transform[4] < base.width * 0.22) {
            const n = Number(m[1]);
            const yTop = base.height - it.transform[5] - (it.height || 12);
            if (fresh.includes(n) && !yByNum.has(n)) {
              yByNum.set(n, Math.max(0.06, (yTop - 10) / base.height));
            }
          }
        }
        const ordered = [...fresh].sort((a, b) => (yByNum.get(a) ?? 0) - (yByNum.get(b) ?? 0));
        for (let idx = 0; idx < ordered.length; idx++) {
          const qn = ordered[idx];
          const y0 = idx === 0 && !/SECTION\s*I,?\s*Part\s*B/i.test(txt) ? 0.075 : (yByNum.get(qn) ?? 0.075);
          const y1 = idx + 1 < ordered.length ? Math.max(y0 + 0.08, (yByNum.get(ordered[idx + 1]) ?? 0.935) - 0.015) : 0.935;
          pageGroups.set(qn, [{ pageNum, text: txt, yClipNorm: [y0, y1], shared: false, rawPrintedNumber: qn, maxPoints: 3 }]);
          currentCanonical = qn;
        }
      } else {
        const qn = fresh[0];
        // On Section I Part B intro page, crop below "Directions: ... notes written in this booklet." if stimulus+Q1 sit on bottom half!
        let y0 = 0.075;
        if (/SECTION\s*I,?\s*Part\s*B/i.test(txt) && /\bDirections\s*:/i.test(txt)) {
          let dirEndNorm = 0.075;
          for (const it of tc.items) {
            const s = it.str.trim();
            if (/notes written in this booklet|entered in this application|warnings\.|space provided\./i.test(s)) {
              const yBot = (base.height - it.transform[5]) / base.height;
              if (yBot < 0.58) dirEndNorm = Math.max(dirEndNorm, yBot + 0.018);
            }
          }
          if (dirEndNorm > 0.15) y0 = dirEndNorm;
        }
        pageGroups.set(qn, [{ pageNum, text: txt, yClipNorm: y0 > 0.08 ? [y0, 0.935] : null, shared: false, rawPrintedNumber: qn, maxPoints: 3 }]);
        currentCanonical = qn;
      }
      continue;
    }

    // Section II: DBQ (canonical 5) vs LEQ (canonical 6..8 for printed 2..4)
    const isLeqPage =
      /Long\s+Essay|Question\s+2,\s*3,\s*or\s*4|Question\s+2\s+or\s+Question\s+3(?:\s+or\s+Question\s+4)?|Question\s+2\s+or\s+3/i.test(txt) ||
      (currentCanonical >= 6 && /(?:^|\n)\s*[34]\.\s+[A-Z]/.test(txt));

    if (!isLeqPage) {
      // Skip pure Section II timing cover if DBQ prompt starts on next page
      if (/SECTION\s*II\b/i.test(txt) && !/Document-Based Question|\b1\.\s+(?:Evaluate|Analyze|Explain|Compare|Assess)/i.test(txt)) {
        continue;
      }
      if (!pageGroups.has(5)) {
        pageGroups.set(5, []);
      }
      pageGroups.get(5).push({ pageNum, text: txt, yClipNorm: null, shared: false, rawPrintedNumber: 1, maxPoints: 7 });
      currentCanonical = 5;
      continue;
    }

    // LEQ Page(s): Find printed 2., 3., 4. anchors and shared LEQ directions block above 2.!
    const leqNums = [...new Set([...txt.matchAll(/(?:^|\n)\s*([234])\.\s+(?=[A-Z"“‘])/g)].map(m => Number(m[1])))].sort((a, b) => a - b);
    if (leqNums.length > 0) {
      maxLeqPrinted = Math.max(maxLeqPrinted, ...leqNums);
      const page = await qpPdf.getPage(pageNum);
      const base = page.getViewport({ scale: 1 });
      const tc = await page.getTextContent();
      const yByLeq = new Map();
      for (const it of tc.items) {
        const s = it.str.trim();
        const m = /^([234])\.(?:\s|$)/.exec(s);
        if (m && it.transform[4] < base.width * 0.24) {
          const n = Number(m[1]);
          const yTop = base.height - it.transform[5] - (it.height || 12);
          if (leqNums.includes(n) && !yByLeq.has(n)) {
            yByLeq.set(n, Math.max(0.07, (yTop - 10) / base.height));
          }
        }
      }
      const firstLeqY = yByLeq.get(leqNums[0]) ?? 0.35;
      const sharedDirEntry = firstLeqY > 0.20 && /Directions\s*:|In your response,?\s+you should do the following/i.test(txt)
        ? { pageNum, text: '', yClipNorm: [0.075, firstLeqY - 0.014], shared: true }
        : null;

      for (let idx = 0; idx < leqNums.length; idx++) {
        const printedN = leqNums[idx];
        const canonN = 4 + printedN; // 2 -> 6, 3 -> 7, 4 -> 8
        const y0 = yByLeq.get(printedN) ?? 0.075;
        const y1 = idx + 1 < leqNums.length ? Math.max(y0 + 0.07, (yByLeq.get(leqNums[idx + 1]) ?? 0.935) - 0.014) : 0.935;
        const list = [];
        if (sharedDirEntry) list.push({ ...sharedDirEntry });
        list.push({ pageNum, text: txt, yClipNorm: [y0, y1], shared: false, rawPrintedNumber: printedN, maxPoints: 6 });
        pageGroups.set(canonN, list);
        currentCanonical = canonN;
      }
    } else if (currentCanonical >= 6 && pageGroups.has(currentCanonical) && txt.replace(/\s+/g, '').length > 60) {
      pageGroups.get(currentCanonical).push({ pageNum, text: txt, yClipNorm: null, shared: false });
    }
  }

  const expectedTotal = 4 + 1 + (maxLeqPrinted - 1); // 7 in 2015-2017 (LEQ 2..3), 8 in 2018-2025 (LEQ 2..4)
  return { pageGroups, expectedTotal };
}

function groupHistoryTwoSectionSgPages(sgPagesText) {
  const sgByQ = new Map();
  let currentQ = null;
  let seenDbq = false;

  for (let i = 0; i < sgPagesText.length; i++) {
    const pageNum = i + 1;
    const txt = sgPagesText[i];
    if (i === 0 && !/Short[- ]Answer|Question\s+1\b|Document-Based/i.test(txt)) continue;

    const mSaq =
      /\bShort[- ]Answer\s+Question\s+([1-4])\b/i.exec(txt) ||
      /\bQuestion\s+([1-4])\s*[:—-]\s*(?:Short[- ]Answer|No\s+Stimulus\s+3\s+points)/i.exec(txt);
    const isDbq =
      /\bQuestion\s+1\s*[:—-]\s*Document-Based\s+Question/i.test(txt) ||
      /\bDocument-Based\s+Question\b[\s\S]{0,120}\b(?:7\s+points|Maximum\s+Possible\s+Points|Thesis)/i.test(txt);
    const mLeq =
      /\bQuestion\s+([234])\s*[:—-]\s*Long\s+Essay/i.exec(txt) ||
      /\bLong\s+Essay\s+Question\s+([234])\b/i.exec(txt) ||
      (seenDbq ? /(?:^|\n)\s*Question\s+([234])(?:\s+\(continued\))?\s*(?:\n|$)/i.exec(txt) : null);

    if (mSaq) {
      currentQ = Number(mSaq[1]);
    } else if (isDbq) {
      seenDbq = true;
      currentQ = 5;
    } else if (mLeq) {
      currentQ = 4 + Number(mLeq[1]);
    }

    if (currentQ !== null) {
      if (!sgByQ.has(currentQ)) sgByQ.set(currentQ, []);
      sgByQ.get(currentQ).push({ pageNum, text: txt });
    }
  }
  return sgByQ;
}

async function groupFrqQuestionPagesWithPdf(qpPdf, pagesText, expectedCount, courseId = '') {
  const pageGroups = new Map();
  let currentQ = null;

  for (let i = 0; i < pagesText.length; i++) {
    const pageNum = i + 1;
    const txt = pagesText[i];
    if (/Third-party trademarks?|Acknowledgments\b/i.test(txt) && !/\b(?:Question|Source)\s+[1-9A-G]\b/i.test(txt) && i >= pagesText.length - 2) {
      continue;
    }
    const candidateNums = [
      ...[...txt.matchAll(/Begin your respons[es]+\s+to\s+QUESTION\s+([1-9])\b/gi)].map(m => Number(m[1])),
      ...[...txt.matchAll(/(?:^|\n)\s*(?:Question|QUESTION)\s+([1-9])(?:\s|\n|$)/g)].map(m => Number(m[1])),
      ...[...txt.matchAll(/(?:^|\n)\s*(?:Mech|E&M)\.?\s*([1-9])\.(?:\s|$)/gi)].map(m => Number(m[1])),
      ...[...txt.matchAll(/(?:^|\n)\s*([1-9])\.\s+(?=[A-Za-z"“‘(\[0-9])/g)].map(m => Number(m[1])),
    ];
    const allMatches = [...new Set(candidateNums)].filter(
      n => n >= 1 && n <= expectedCount && !pageGroups.has(n)
    );

    const isDirectionsOnly = /\bDirections\s*:/i.test(txt) && allMatches.length === 0;
    const isCoverOnly = i === 0 && allMatches.length === 0;
    const isFormulaOrPeriodicTable =
      allMatches.length === 0 &&
      currentQ === null &&
      /PERIODIC TABLE OF THE ELEMENTS|STANDARD REDUCTION POTENTIALS|CONSTANTS AND CONVERSIONS|ADVANCED PLACEMENT PHYSICS.*EQUATIONS|Java Quick Reference/i.test(txt);
    if (isCoverOnly || isDirectionsOnly || isFormulaOrPeriodicTable) continue;

    if (allMatches.length >= 2) {
      // Multiple short FRQs share this single page (e.g. Biology 2015 P8 has Q4 & Q5, P10 has Q7 & Q8)!
      // Find their exact vertical y-positions on the page via pdfjs textContent.
      const page = await qpPdf.getPage(pageNum);
      const base = page.getViewport({ scale: 1 });
      const tc = await page.getTextContent();
      const yByNum = new Map();
      for (const it of tc.items) {
        const s = it.str.trim();
        const m = /^(?:Question\s+)?([1-9])\.?(?:\s|$)/i.exec(s);
        if (m && (it.transform[4] < base.width * 0.25 || /^Question\s+[1-9]$/i.test(s))) {
          const n = Number(m[1]);
          const yTop = base.height - it.transform[5] - (it.height || 12);
          if (allMatches.includes(n) && !yByNum.has(n)) {
            yByNum.set(n, Math.max(0.06, (yTop - 10) / base.height));
          }
        }
      }
      const ordered = [...new Set(allMatches)].sort((a, b) => (yByNum.get(a) ?? 0) - (yByNum.get(b) ?? 0));
      const firstY = yByNum.get(ordered[0]) ?? 0.075;
      if (!STIMULUS_ABOVE_ANCHOR_COURSES.has(courseId) && currentQ !== null && firstY > 0.24 && pageGroups.has(currentQ)) {
        pageGroups.get(currentQ).push({ pageNum, text: txt, yClipNorm: [0.075, firstY - 0.015] });
      }
      for (let idx = 0; idx < ordered.length; idx++) {
        const qn = ordered[idx];
        const y0 = idx === 0 && (firstY <= 0.24 || STIMULUS_ABOVE_ANCHOR_COURSES.has(courseId)) ? 0.075 : (yByNum.get(qn) ?? 0.075);
        const y1 = idx + 1 < ordered.length ? Math.max(y0 + 0.1, (yByNum.get(ordered[idx + 1]) ?? 0.935) - 0.015) : 0.935;
        pageGroups.set(qn, [{ pageNum, text: txt, yClipNorm: [y0, y1] }]);
        currentQ = qn;
      }
      continue;
    }

    if (allMatches.length === 1) {
      const nextQ = allMatches[0];
      const page = await qpPdf.getPage(pageNum);
      const base = page.getViewport({ scale: 1 });
      const tc = await page.getTextContent();
      let anchorNormY = 0.075;
      for (const it of tc.items) {
        const s = it.str.trim();
        if (new RegExp(`^(?:Question\\s+)?${nextQ}\\.?(?:\\s|$)`, 'i').test(s) && (it.transform[4] < base.width * 0.25 || /^Question\s+[1-9]$/i.test(s))) {
          anchorNormY = Math.max(0.06, (base.height - it.transform[5] - (it.height || 12) - 10) / base.height);
          break;
        }
      }
      // In Humanities/Geography/CompGov, a map/table/quote at the top of a new page above "2." is Q2's stimulus, NOT Q1's continuation!
      if (!STIMULUS_ABOVE_ANCHOR_COURSES.has(courseId) && currentQ !== null && anchorNormY > 0.26 && pageGroups.has(currentQ)) {
        pageGroups.get(currentQ).push({ pageNum, text: txt, yClipNorm: [0.075, anchorNormY - 0.015] });
        pageGroups.set(nextQ, [{ pageNum, text: txt, yClipNorm: [anchorNormY, 0.935] }]);
      } else {
        pageGroups.set(nextQ, [{ pageNum, text: txt, yClipNorm: null }]);
      }
      currentQ = nextQ;
      continue;
    }

    if (currentQ !== null && !/^\s*STOP\s*\n\s*END OF EXAM\s*$/im.test(txt)) {
      if (txt.replace(/\s+/g, '').length > 50 && !/THIS PAGE MAY BE USED FOR SCRATCH WORK/i.test(txt)) {
        pageGroups.get(currentQ).push({ pageNum, text: txt, yClipNorm: null });
      }
    }
  }
  return pageGroups;
}

function groupSgPages(sgPagesText, expectedCount, courseId = '') {
  if (HISTORY_TWO_SECTION_COURSES.has(courseId)) {
    return groupHistoryTwoSectionSgPages(sgPagesText);
  }
  const sgByQ = new Map();
  let currentQ = null;
  for (let i = 0; i < sgPagesText.length; i++) {
    const pageNum = i + 1;
    const txt = sgPagesText[i];
    if (i === 0 && !/Question\s+1\b|Synthesis\s+Essay|Written\s+Response\s+1/i.test(txt)) continue;
    let detectedQ = null;
    const mQ =
      /\bQuestion\s+([1-9])\b/i.exec(txt) ||
      /(?:^|\n)\s*Part\s+[AB]\s*[:—-]?\s*Question\s+([1-9])/i.exec(txt) ||
      /\bWritten\s+Response\s+([1-9])\b/i.exec(txt);
    if (mQ && Number(mQ[1]) <= expectedCount) {
      detectedQ = Number(mQ[1]);
    } else if (courseId === 'english-lang') {
      if (/\bSynthesis\s+Essay\b[\s\S]{0,160}\b6\s+points\b/i.test(txt)) detectedQ = 1;
      else if (/\bRhetorical\s+Analysis\b[\s\S]{0,160}\b6\s+points\b/i.test(txt)) detectedQ = 2;
      else if (/\bArgument\s+Essay\b[\s\S]{0,160}\b6\s+points\b/i.test(txt)) detectedQ = 3;
    }
    if (detectedQ !== null) {
      currentQ = detectedQ;
      if (!sgByQ.has(currentQ)) sgByQ.set(currentQ, []);
    }
    if (currentQ !== null) {
      sgByQ.get(currentQ).push({ pageNum, text: txt });
    }
  }
  return sgByQ;
}

export async function sliceAndVerifyFrqPair({
  qpPath,
  sgPath,
  courseId,
  year,
  sourceId,
  sourceTitle,
  outDir,
  owner = 'system-ap-bank',
}) {
  const subj = TARGET_SUBJECT_BY_ID.get(courseId);
  if (!subj) throw new Error('未知学科：' + courseId);
  const isHistoryTwoSection = HISTORY_TWO_SECTION_COURSES.has(courseId);
  let expectedFrqCount = subj.examContract.frqCountByYear
    ? subj.examContract.frqCountByYear(year)
    : subj.examContract.frqCount;
  const defaultPoints =
    courseId === 'human-geography'
      ? 7
      : courseId === 'comp-gov'
        ? 4
        : courseId === 'english-lang'
          ? (year >= 2020 ? 6 : 9)
          : subj.examContract.frqPointsEach || (courseId === 'statistics' ? 4 : 9);

  await fs.mkdir(path.join(outDir, 'slices'), { recursive: true });

  const qpPagesText = await extractPdfPagesLayoutText(qpPath);
  const sgPagesText = sgPath ? await extractPdfPagesLayoutText(sgPath) : [];

  const qpBytes = await fs.readFile(qpPath);
  const hasJpxStream = qpBytes.includes(Buffer.from('/JPXDecode'));
  const qpPdf = await getDocument({
    data: new Uint8Array(qpBytes),
    useSystemFonts: true,
    isEvalSupported: false,
    disableFontFace: true,
  }).promise;

  let qpGroups;
  if (isHistoryTwoSection) {
    const hist = await groupHistoryTwoSectionFrqPages(qpPdf, qpPagesText);
    qpGroups = hist.pageGroups;
    expectedFrqCount = hist.expectedTotal;
  } else {
    qpGroups = await groupFrqQuestionPagesWithPdf(qpPdf, qpPagesText, expectedFrqCount, courseId);
  }
  const sgGroups = groupSgPages(sgPagesText, expectedFrqCount, courseId);

  const units = buildCedUnits(courseId, owner);
  const files = [];
  const questions = [];
  const sharedFrqCache = new Map();

  try {
    for (const [qNum, pList] of [...qpGroups.entries()].sort((a, b) => a[0] - b[0])) {
      const questionImages = [];
      const regions = [];
      const sourcePages = [];
      const combinedText = pList.map(p => p.text).join('\n').replace(/\s+/g, ' ').trim();

      for (const { pageNum, yClipNorm, shared = false } of pList) {
        const cacheKey = shared ? `p${pageNum}:${JSON.stringify(yClipNorm)}` : null;
        if (cacheKey && sharedFrqCache.has(cacheKey)) {
          const cached = sharedFrqCache.get(cacheKey);
          questionImages.push(cached.sliceId);
          regions.push({ page: pageNum, bbox: cached.bbox, shared: true });
          if (!sourcePages.includes(pageNum)) sourcePages.push(pageNum);
          continue;
        }
        const { cropBytes, bbox } = await renderPagePngAndBoxes(qpPdf, pageNum, 2.25, yClipNorm, hasJpxStream ? qpPath : null);
        const sliceId = shared
          ? `${sourceId}-frq-shared-p${pageNum}`
          : `${sourceId}-frq-${qNum}-p${pageNum}`;
        const sliceFile = `${sliceId}.png`;
        await fs.writeFile(path.join(outDir, 'slices', sliceFile), cropBytes);
        files.push({ id: sliceId, name: sliceFile, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
        if (cacheKey) sharedFrqCache.set(cacheKey, { sliceId, bbox });
        questionImages.push(sliceId);
        regions.push({ page: pageNum, bbox, shared: Boolean(shared) });
        if (!sourcePages.includes(pageNum)) sourcePages.push(pageNum);
      }

      const sgEntries = sgGroups.get(qNum) || [];
      const hasScannedOfficialSgPdf = Boolean(sgPath && sgPagesText.length >= expectedFrqCount && !sgGroups.size);
      const sgText = sgEntries.length
        ? sgEntries.map(e => e.text).join('\n').replace(/\s+/g, ' ').trim()
        : hasScannedOfficialSgPdf
          ? `Official College Board ${year} Scoring Guidelines（官方原版评分标准扫描 PDF 已随题绑定，共 ${sgPagesText.length} 页）`
          : '';
      const subParts = [...new Set([...combinedText.matchAll(/\(([a-d])\)/g)].map(m => m[1]))].sort();
      const { unitNumber, topicId } = inferUnitAndTopic(courseId, { topicText: combinedText });
      const frqSkillId = String((subjectInfo(courseId)?.skills || []).at(-1)?.id || 4);

      const flags = [];
      if (!sgEntries.length && !hasScannedOfficialSgPdf) flags.push('missing_paired_scoring_guideline');
      if (subParts.length > 1) {
        const expectedParts = 'abcd'.slice(0, subParts.length).split('');
        if (subParts.join('') !== expectedParts.join('')) {
          flags.push(`non_contiguous_subparts_${subParts.join('')}`);
        }
      }

      const nonSharedMeta = pList.find(p => !p.shared) || pList[0];
      const humanitiesPoints = courseId === 'comp-gov' && year >= 2023 ? (qNum === 1 ? 4 : 5)
        : courseId === 'human-geography' && Number(year) === 2017 ? [7, 8, 6][qNum - 1]
        : courseId === 'human-geography' && Number(year) === 2018 ? [6, 6, 8][qNum - 1]
        : courseId === 'human-geography' && Number(year) === 2019 && /set-1$/.test(sourceId) ? [7, 7, 6][qNum - 1]
        : undefined;
      const maxPoints = humanitiesPoints || nonSharedMeta?.maxPoints || (courseId === 'statistics' && qNum === 6 ? 4 : defaultPoints);
      const rawPrintedNumber = nonSharedMeta?.rawPrintedNumber || qNum;
      questions.push({
        id: `${sourceId}-frq-${qNum}`,
        number: qNum,
        ...(rawPrintedNumber !== qNum ? { rawPrintedNumber } : {}),
        type: 'short',
        course: courseId,
        unitId: `${courseId}-unit-${unitNumber}`,
        sourceId,
        source: sourceTitle,
        collection: 'exam',
        topic: topicId,
        relatedTopics: [],
        skill: frqSkillId,
        searchText: combinedText.slice(0, 4000) || `${sourceTitle} FRQ ${qNum}`,
        questionImages,
        sourcePages,
        regions,
        sharedMaterial: regions.some(r => r.shared),
        maxPoints,
        answer: sgText ? sgText.slice(0, 3500) : '',
        criteria: sgText ? `Official College Board ${year} Scoring Guidelines (${maxPoints} pts)` : '',
        scoringPoints: sgText
          ? [{ id: '1', criterion: `依据 ${year} 官方 Scoring Guidelines 逐项核分（共 ${maxPoints} 分）`, maxPoints }]
          : [],
        answerPages: sgEntries.map(e => e.pageNum),
        status: flags.length === 0 && sgText ? 'ready' : 'needs_review',
        reviewFlags: flags,
        version: 1,
      });
    }
  } finally {
    await qpPdf.destroy();
  }

  const extractedNums = questions.map(q => q.number);
  const expectedNums = Array.from({ length: expectedFrqCount }, (_, i) => i + 1);
  const missingFrqs = expectedNums.filter(n => !extractedNums.includes(n));

  const batch = { units, files, questions };
  const curriculumPreflight = checkContent(batch);

  const qaReport = {
    sourceId,
    sourceTitle,
    courseId,
    year,
    qpPath,
    sgPath,
    contractCheck: {
      passed: missingFrqs.length === 0 && questions.length === expectedFrqCount,
      expectedTotal: expectedFrqCount,
      actualTotal: questions.length,
      missingNumbers: missingFrqs,
    },
    pairedSgCount: questions.filter(q => q.answerPages.length > 0).length,
    autoReadyCount: questions.filter(q => q.status === 'ready').length,
    needsReviewCount: questions.filter(q => q.status === 'needs_review').length,
    curriculumPreflight,
  };

  await fs.writeFile(path.join(outDir, 'import-batch.json'), JSON.stringify(batch, null, 2), 'utf8');
  await fs.writeFile(path.join(outDir, 'qa-report.json'), JSON.stringify(qaReport, null, 2), 'utf8');
  return qaReport;
}
