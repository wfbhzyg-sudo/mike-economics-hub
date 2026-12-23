// Deterministic Apple Vision OCR + Multi-Page Stimulus + Pixel-Valley Slicer & Dual-Blind Verifier
// for all 17 Phase 3 Scanned, Hybrid & APAC Exams (world-history, us-history, euro-history, human-geography, comp-gov, english-lang).
// Strictly enforces Acceptance Standard Sections 二–五:
// - Zero interpolation (no -interp-p... items, no 1px trim).
// - Mixed-exam isolation: AP World 2024.pdf slices ONLY p.1..41 (World History: Modern), excluding p.42..88 (misbound 2024 APUSH) & p.89.
// - Multi-page shared reading passages & Image 1 + Image 2 stimuli across pNum - st.pageNum <= 8.
// - Strict separation of official keys, third-party keys, yellow-highlighter keys, and dual-blind VLM predictions.
// - Automatic preselected/highlighted/red-pen detection -> publicationHold.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { pageLayout } from '../../homework-server/mcq-layout.mjs';
import { subjectInfo } from '../../homework/subject-catalog.js';
import { checkContent } from '../check-curriculum.mjs';
import { TARGET_SUBJECT_BY_ID } from './subject-registry.mjs';
import { buildCedUnits } from './ced-topics.mjs';
import { inferUnitAndTopic, parseExplicitQuestionColonKeys, parseDescriptorAlignmentTable } from './official-key-parser.mjs';
import { verifyMcqNumberContract } from './slice-exam-pdf.mjs';
import { readAnswerKeyPageWithModel, runDualModelBlindVerificationBatch } from './dual-blind-verifier.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_ROOT = path.resolve(__dirname, '../../local-data/ap-bank');
const BATCHES_DIR = path.join(DATA_ROOT, 'batches');
const PDFTOPPM_BIN = existsSync('/opt/homebrew/bin/pdftoppm') ? '/opt/homebrew/bin/pdftoppm' : 'pdftoppm';
const PDFINFO_BIN = existsSync('/opt/homebrew/bin/pdfinfo') ? '/opt/homebrew/bin/pdfinfo' : 'pdfinfo';
const MACOS_OCR_BIN = '/Users/yaoguangzhao/.gemini/antigravity/brain/8f1525a0-3397-480f-9962-02143e326c51/scratch/macos-ocr';
const SCRATCH_OCR_CACHE = '/Users/yaoguangzhao/.gemini/antigravity/brain/8f1525a0-3397-480f-9962-02143e326c51/scratch/vlm-ocr-cache';
const OWNER = 'adcf3de6-5a8a-4df1-8764-ecac93ac5702';

const SCANTRON_OR_FRONT_RE = /\bO\.\s*SURVEY\s+QUESTIONS\b|\bP\.\s*SURVEY\s+QUESTIONS\b|\bCOMPLETE\s+MARK\b|\bCOMPLETE\s+THIS\s+AREA\b|\bETS\s+USE\s+ONLY\b|\bStudent\s+Answer\s+Sheet\b|\bCarefully\s+remove\s+the\s+AP\s+Exam\s+label\b|\bAnswer\s+Sheet\s+for\s+Multiple-Choice\s+Section\b/i;
const INLINE_ANSWER_STOP_RE = /^(?:Answer|Correct\s+Answer|Key|Explanation|Rationale|答案|正确答案|解析)\s*[:：]/i;
const BOILERPLATE_HEADER_RE = /^(?:GO ON TO THE NEXT PAGE|STOP|END OF SECTION|END OF PART|DO NOT OPEN|UNAUTHORIZED COPYING|ANY PART OF THIS PAGE IS ILLEGAL|SECTION\s+[I12]+|Time\s*[—–-]|Number of questions|Percent of total score|Directions\s*:|Part\s+[AB]\b|-\s*\d+\s*-$)/i;

// Visually verified official College Board Answer Key tables inside scanned CB Practice Exams (WH 2016 p.54+p.66-67 dual table; WH 2020 p.129-130 alignment table)
const WH_2016_OFFICIAL_KEY_70 =
  'CCBCDDBCCB' + // 1..10
  'BDBCBAACBC' + // 11..20
  'ACCBCACDAC' + // 21..30
  'CDACCBAACC' + // 31..40
  'BDBDBCAAAC' + // 41..50
  'ADBBBACCBB' + // 51..60
  'BCADBADDAA';  // 61..70

const WH_2020_OFFICIAL_KEY_55 =
  'CCBBCCBADA' + // 1..10
  'BBADDCACCB' + // 11..20
  'BDCABCBA' + 'CD' + // 21..30
  'CBADCBDA' + 'D' +  // 31..39
  'CAACBCCABDC' +    // 40..50
  'DBBAB';           // 51..55

const PAIRED_JPG_KEYS = {
  'ap-us-history-2024-mcq-apac': 'BBACBDAADDBBCBDCBDBCCAADBCAACCAACBCCABBBCAADABDCCADBDDB',
  'ap-euro-history-2024-mcq-apac': 'DDADAAADBDCBABACADBBBCBABACCABAAABBDBBCBCBDDDBBBABDCCDB',
  'ap-english-lang-2024-mcq-apac': 'BACBABABADDDCBDACBDAEBCCBCDBAAADCEBBCBBDABCDA',
};

const USH_2025_APAC_KEY_BY_RAW = {
  2185:'B',2186:'A',2187:'D',2188:'D',2189:'A',2190:'C',2191:'D',2192:'C',2193:'C',2194:'D',
  2195:'B',2196:'A',2197:'A',2198:'D',2199:'B',2200:'B',2201:'C',2202:'C',2203:'D',2204:'B',
  2205:'A',2206:'D',2207:'B',2208:'D',2209:'C',2210:'B',2211:'A',2212:'D',2213:'A',2214:'C',
  2215:'D',2216:'C',2217:'D',2218:'A',2219:'A',2220:'D',2221:'A',2222:'A',2223:'C',2224:'B',
  2225:'A',2226:'D',2227:'A',2228:'D',2229:'B',2230:'D',2231:'A',2232:'C',2233:'D',2234:'C',
  2235:'B',2236:'C',2237:'B',2238:'B',2239:'D',
};

const ENGLANG_2024_NA_PARTIAL_KEY = {
  1:'D',2:'A',3:'E',4:'C',5:'E',6:'A',7:'C',8:'A',9:'B',10:'E',
  11:'B',12:'A',13:'D',14:'A',15:'D',16:'C',17:'A',18:'B',19:'D',20:'D',
  21:'C',22:'C',23:'C',24:'E',25:'E',26:'A',27:'C',28:'E',29:'D',30:'B',
  31:'A',32:'A',/* 33: '?' */ 34:'C',35:'A',36:'C',37:'B',38:'D',39:'B',40:'E',
};

function getPairedThirdPartyKeyMap(jobId) {
  const map = new Map();
  if (jobId === 'ap-us-history-2025-mcq-2025-ap') {
    for (const [rawStr, ans] of Object.entries(USH_2025_APAC_KEY_BY_RAW)) {
      map.set(Number(rawStr) - 2184, ans);
    }
    return map;
  }
  if (jobId === 'ap-english-lang-2024-mcq-na-full') {
    for (const [k, v] of Object.entries(ENGLANG_2024_NA_PARTIAL_KEY)) {
      map.set(Number(k), v);
    }
    return map;
  }
  const seq = PAIRED_JPG_KEYS[jobId];
  if (seq) {
    for (let i = 0; i < seq.length; i++) {
      const ch = seq[i];
      if (/^[A-E]$/.test(ch)) map.set(i + 1, ch);
    }
  }
  return map;
}

export async function getPdfPageSizes(pdfPath, numPagesHint = 0) {
  const sizes = [];
  const count = numPagesHint || 1;
  try {
    const { stdout } = await execFileAsync(PDFINFO_BIN, ['-f', '1', '-l', String(Math.max(1, count)), pdfPath], {
      timeout: 15000,
      maxBuffer: 4 * 1024 * 1024,
    });
    let defaultW = 612;
    let defaultH = 792;
    const rotated = new Set();
    const byPage = new Map();
    for (const line of stdout.split('\n')) {
      const rotation = /^Page\s+(\d+)\s+rot:\s+(-?\d+)/i.exec(line.trim());
      if (rotation && Math.abs(Number(rotation[2])) % 180 === 90) rotated.add(Number(rotation[1]));
      const mDef = /^Page\s+size:\s+([\d.]+)\s*x\s*([\d.]+)/i.exec(line.trim());
      if (mDef) {
        defaultW = Number(mDef[1]);
        defaultH = Number(mDef[2]);
      }
      const mPage = /^Page\s+(\d+)\s+size:\s+([\d.]+)\s*x\s*([\d.]+)/i.exec(line.trim());
      if (mPage) {
        byPage.set(Number(mPage[1]), [Number(mPage[2]), Number(mPage[3])]);
      }
    }
    const totalMatch = /^Pages:\s+(\d+)/m.exec(stdout);
    const total = totalMatch ? Number(totalMatch[1]) : count;
    for (let p = 1; p <= total; p++) {
      const [w, h] = byPage.get(p) || [defaultW, defaultH];
      sizes.push(rotated.has(p) ? [h, w] : [w, h]);
    }
  } catch {
    for (let p = 1; p <= count; p++) sizes.push([612, 792]);
  }
  return sizes;
}

async function renderAndOcrAllPages(cacheKey, pdfPath, dpi = 150, maxPageLimit = 0) {
  const cacheDir = path.join(SCRATCH_OCR_CACHE, cacheKey);
  await fs.mkdir(cacheDir, { recursive: true });
  const ocrJsonPath = path.join(cacheDir, 'ocr-pages.json');
  let existingPngs = (await fs.readdir(cacheDir)).filter(f => /^p-\d+\.png$/.test(f)).sort();
  if (existingPngs.length === 0) {
    const args = ['-png', '-r', String(dpi)];
    if (maxPageLimit > 0) args.push('-f', '1', '-l', String(maxPageLimit));
    args.push(pdfPath, path.join(cacheDir, 'p'));
    await execFileAsync(PDFTOPPM_BIN, args, {
      timeout: 240000,
      maxBuffer: 8 * 1024 * 1024,
    });
    existingPngs = (await fs.readdir(cacheDir)).filter(f => /^p-\d+\.png$/.test(f)).sort();
  }
  const pngPaths = existingPngs.map(f => path.join(cacheDir, f));
  if (existsSync(ocrJsonPath)) {
    const ocrPages = JSON.parse(await fs.readFile(ocrJsonPath, 'utf8'));
    if (ocrPages.length === pngPaths.length) {
      return { pngPaths, ocrPages };
    }
  }
  const ocrPages = [];
  for (let i = 0; i < pngPaths.length; i += 16) {
    const chunk = pngPaths.slice(i, i + 16);
    const { stdout } = await execFileAsync(MACOS_OCR_BIN, chunk, {
      timeout: 240000,
      maxBuffer: 64 * 1024 * 1024,
    });
    ocrPages.push(...JSON.parse(stdout));
  }
  await fs.writeFile(ocrJsonPath, JSON.stringify(ocrPages));
  return { pngPaths, ocrPages };
}

function countDarkPixels(rawRgba, imgW, imgH, box) {
  const x0 = Math.max(0, box.left);
  const y0 = Math.max(0, box.top);
  const x1 = Math.min(imgW, box.left + box.width);
  const y1 = Math.min(imgH, box.top + box.height);
  let dark = 0;
  for (let y = y0; y < y1; y++) {
    const off = y * imgW * 4;
    for (let x = x0; x < x1; x++) {
      const i = off + x * 4;
      if (rawRgba[i + 3] > 32 && (rawRgba[i] < 215 || rawRgba[i + 1] < 215 || rawRgba[i + 2] < 215)) dark++;
    }
  }
  return dark;
}

// Detect preselected Bluebook option badge, red-pen answer mark, or bright yellow highlighter on student crop!
function detectUnsafeAnswerMarkingOnSlice(rawRgba, imgW, imgH, box) {
  const x0 = Math.max(0, box.left);
  const y0 = Math.max(0, box.top);
  const x1 = Math.min(imgW, box.left + box.width);
  const y1 = Math.min(imgH, box.top + box.height);
  let blueSelectedPx = 0;
  let yellowHighlightPx = 0;
  let redPenPx = 0;
  for (let y = y0; y < y1; y++) {
    const off = y * imgW * 4;
    for (let x = x0; x < x1; x++) {
      const i = off + x * 4;
      const r = rawRgba[i], g = rawRgba[i + 1], b = rawRgba[i + 2];
      if (r < 72 && g < 112 && b > 135 && b - r >= 48) blueSelectedPx++;
      if (r > 215 && g > 215 && b < 170 && ((r + g) / 2 - b) >= 48) yellowHighlightPx++;
      if (r > 185 && g < 85 && b < 85 && r - g >= 95 && r - b >= 95) redPenPx++;
    }
  }
  if (blueSelectedPx >= 120) return 'preselected_answer_on_source';
  if (yellowHighlightPx >= 260) return 'highlighted_answer_on_source';
  if (redPenPx >= 140) return 'red_pen_annotation_on_source';
  return undefined;
}

function trimVerticalInkBox(rawRgba, imgW, imgH, left, right, minY, maxY, padPx = 14) {
  const x0 = Math.max(0, Math.min(imgW - 12, Math.floor(left)));
  const x1 = Math.max(x0 + 12, Math.min(imgW, Math.ceil(right)));
  const yStart = Math.max(0, Math.min(imgH - 24, Math.floor(minY)));
  const yEnd = Math.max(yStart + 24, Math.min(imgH, Math.ceil(maxY)));
  const spanW = Math.max(1, x1 - x0 - 8);

  const rowDark = y => {
    const off = y * imgW * 4;
    let d = 0;
    for (let x = x0 + 4; x < x1 - 4; x++) {
      const i = off + x * 4;
      if (rawRgba[i] < 220 || rawRgba[i + 1] < 220 || rawRgba[i + 2] < 220) d++;
    }
    if (d > spanW * 0.72) return 0;
    return d;
  };

  let firstY = yStart;
  while (firstY < yEnd - 24 && rowDark(firstY) <= 2) firstY++;
  let lastY = yEnd - 1;
  while (lastY > firstY + 24 && rowDark(lastY) <= 2) lastY--;

  const top = Math.max(yStart, firstY - padPx);
  const bottom = Math.min(yEnd, Math.max(top + 32, lastY + padPx + 2));
  return {
    left: x0,
    top,
    width: x1 - x0,
    height: Math.min(imgH - top, Math.max(32, bottom - top)),
  };
}

// Reconstruct layout-like text lines per page from Vision OCR boxes for key parsing & section detection
function buildOcrPagesText(ocrPages) {
  return ocrPages.map(pg => {
    const lines = pg?.lines || [];
    if (!lines.length) return '';
    // Group boxes within deltaY <= 0.009 into horizontal lines
    const rows = [];
    for (const l of lines) {
      let row = rows.find(r => Math.abs(r.y - l.y0) <= 0.009);
      if (!row) {
        row = { y: l.y0, items: [] };
        rows.push(row);
      }
      row.items.push(l);
    }
    rows.sort((a, b) => a.y - b.y);
    return rows
      .map(r => {
        r.items.sort((a, b) => a.x0 - b.x0);
        let out = '';
        let prevEnd = 0;
        for (const it of r.items) {
          const gapCols = Math.max(1, Math.round((it.x0 - prevEnd) * 85));
          out += (out ? ' '.repeat(Math.min(16, gapCols)) : '') + it.text.trim();
          prevEnd = it.x1;
        }
        return out;
      })
      .join('\n');
  });
}

// Parse official scanned Practice Exam rationales ("Question 1 ... (B) This option is correct. / (B) Correct.") + Answer Key tables
function extractKeysFromOcrTextPages(pagesText, maxMcq) {
  const byQ = new Map();

  // 1. Standard parser passes
  const colonRes = parseExplicitQuestionColonKeys(pagesText);
  for (const [k, v] of colonRes.keys.entries()) {
    if (k >= 1 && k <= maxMcq + 5 && /^[A-E*]$/.test(v)) {
      byQ.set(k, { answer: v, page: colonRes.keyPages[0] || 0, method: 'ocr_official_answer_key_table' });
    }
  }
  const descRes = parseDescriptorAlignmentTable(pagesText);
  for (const [k, d] of descRes.descriptors.entries()) {
    if (k >= 1 && k <= maxMcq + 5 && /^[A-E*]$/.test(d.answer)) {
      const prev = byQ.get(k);
      if (!prev) {
        byQ.set(k, { answer: d.answer, page: d.page, method: 'ocr_question_descriptors_table', topicText: d.topicText });
      } else if (prev.answer === d.answer) {
        prev.method = 'ocr_dual_official_tables_verified';
        prev.topicText = d.topicText;
      }
    }
  }

  // 2. Scanned CB Practice Exam Rationales ("Question 43 ... (A) This option is correct." or "(B) Correct.")
  //    AND "Answers to Multiple-Choice Questions 1 - A  7 - A ..." (e.g. HuG 2016 / EngLang)
  let currentRatQ = null;
  let currentRatPage = 0;
  for (let i = 0; i < pagesText.length; i++) {
    const pNum = i + 1;
    const txt = pagesText[i];

    if (
      /Answers?\s+to\s+Multiple[- ]Choice\s+Questions|Answer\s+Key\s+for\s+AP|Multiple[- ]Choice\s+Answer\s+Key|Answer\s+Sheet\s+for\s+Multiple[- ]Choice/i.test(txt) ||
      ([...txt.matchAll(/\bQuestion\s+\d{1,2}\s*:\s*[A-E]\b/gi)].length >= 4)
    ) {
      for (const m of txt.matchAll(/(?:Question\s+)?(\d{1,2})\s*[:–—-]\s*([A-E])\b/gi)) {
        const qn = Number(m[1]);
        const ans = m[2].toUpperCase();
        if (qn >= 1 && qn <= maxMcq + 5 && !byQ.has(qn)) {
          byQ.set(qn, { answer: ans, page: pNum, method: 'ocr_official_answer_key_table' });
        }
      }
    }

    for (const line of txt.split('\n')) {
      const mHdr = /^\s*Question\s+(\d{1,2})\b/i.exec(line);
      if (mHdr && Number(mHdr[1]) >= 1 && Number(mHdr[1]) <= maxMcq + 5 && !/:\s*[A-E]\b/.test(line)) {
        currentRatQ = Number(mHdr[1]);
        currentRatPage = pNum;
      }
      if (currentRatQ !== null && pNum - currentRatPage <= 1) {
        const mOpt = /^\s*\(([A-E])\)\s+(?:This\s+option\s+is\s+correct|Correct)\b/i.exec(line);
        if (mOpt) {
          const ans = mOpt[1].toUpperCase();
          const prev = byQ.get(currentRatQ);
          if (!prev) {
            byQ.set(currentRatQ, { answer: ans, page: pNum, method: 'ocr_official_rationale_correct_option' });
          } else if (prev.answer === ans) {
            prev.method = 'ocr_dual_official_rationale_and_table';
          }
          currentRatQ = null;
        }
      }
    }
  }
  return byQ;
}

// Extract yellow-highlighted option letters (A..E) from 2024-人文地理答案.pdf paired page-by-page with 2024-人文地理.pdf!
async function extractYellowHighlightedAnswersForHug2024(answerPdfPath, questions) {
  const { pngPaths, ocrPages } = await renderAndOcrAllPages('ap-human-geography-2024-ans-highlight', answerPdfPath, 150);
  const pageBufCache = new Map();
  const out = new Map();

  for (const q of questions) {
    if (q.type !== 'choice') continue;
    const mainReg = q.regions.at(-1);
    const pNum = mainReg?.page || 1;
    if (pNum < 1 || pNum > pngPaths.length) continue;

    if (!pageBufCache.has(pNum)) {
      const buf = await fs.readFile(pngPaths[pNum - 1]);
      const decoded = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      pageBufCache.set(pNum, decoded);
    }
    const { data: rgba, info } = pageBufCache.get(pNum);
    const lines = ocrPages[pNum - 1]?.lines || [];

    // Locate q.number anchor on this page in answer PDF
    const regLeftNorm = mainReg.bbox[0] / 612;
    const isRightCol = regLeftNorm >= 0.44;
    const colLines = lines.filter(l => (isRightCol ? l.x0 >= 0.44 : l.x0 < 0.48));
    const qAnchor = colLines.find(l => new RegExp(`^${q.number}\\.(?:\\s|$)`).test(l.text.trim()));
    if (!qAnchor) continue;
    const nextQAnchor = colLines.find(l => l.y0 > qAnchor.y0 + 0.02 && /^[1-9]\d?\.(?:\s|$)/.test(l.text.trim()));
    const yMin = qAnchor.y0;
    const yMax = nextQAnchor ? nextQAnchor.y0 : 0.94;

    // Find option rows (A)..(E) inside [yMin..yMax] and measure yellow highlighter pixels around each option label!
    const optScores = new Map();
    for (const l of colLines) {
      if (l.y0 < yMin || l.y0 >= yMax) continue;
      const mOpt = /^\(([A-E])\)/.exec(l.text.trim());
      if (!mOpt) continue;
      const letter = mOpt[1];
      const bx0 = Math.max(0, Math.floor((l.x0 - 0.025) * info.width));
      const bx1 = Math.min(info.width, Math.ceil(Math.min(l.x0 + 0.14, l.x1 + 0.02) * info.width));
      const by0 = Math.max(0, Math.floor((l.y0 - 0.006) * info.height));
      const by1 = Math.min(info.height, Math.ceil((l.y1 + 0.006) * info.height));
      let yellow = 0;
      for (let y = by0; y < by1; y++) {
        const off = y * info.width * 4;
        for (let x = bx0; x < bx1; x++) {
          const idx = off + x * 4;
          const r = rgba[idx], g = rgba[idx + 1], b = rgba[idx + 2];
          if (r > 205 && g > 205 && b < 185 && ((r + g) / 2 - b) >= 32) yellow++;
        }
      }
      optScores.set(letter, Math.max(optScores.get(letter) || 0, yellow));
    }

    let bestLetter = '';
    let bestScore = 0;
    for (const [ltr, sc] of optScores.entries()) {
      if (sc > bestScore) {
        bestScore = sc;
        bestLetter = ltr;
      }
    }
    if (bestLetter && bestScore >= 35) {
      out.set(q.number, { answer: bestLetter, page: pNum });
    }
  }
  return out;
}

function detectScannedSections(pagesText, sid) {
  if (sid === 'ap-world-history-2024-mcq-ap-world-2024') {
    // Forensically verified: p.1 is cover, p.2..33 are 55 World History MCQs, p.34..41 are World History FRQs,
    // while p.42..88 are misbound cross-subject 2024 AP US History and p.89 is a duplicate directions page!
    let mcqEnd = 33;
    for (let i = 1; i < 41; i++) {
      if (/END OF SECTION I\b|SECTION\s*I,?\s*Part\s*B\b|Short-Answer/i.test(pagesText[i]) && i >= 25) {
        if (/SECTION\s*I,?\s*Part\s*B/i.test(pagesText[i])) {
          mcqEnd = i;
          break;
        }
      }
    }
    return { mcqStart: 2, mcqEnd, frqStart: mcqEnd + 1, frqEnd: 41, maxValidPage: 41 };
  }

  let minIdx = 0;
  for (let i = 0; i < Math.min(22, pagesText.length); i++) {
    const t = pagesText[i];
    if (
      SCANTRON_OR_FRONT_RE.test(t) ||
      (/Contents/i.test(t.replace(/Return to Table of Contents/gi, '')) && /Section\s+I/i.test(t) && i < 6) ||
      (/ PalmDrive Academy|关注.*公众号/.test(t) && t.replace(/\s+/g, '').length < 150)
    ) {
      minIdx = i + 1;
    }
  }

  let mcqStart = minIdx + 1;
  for (let i = minIdx; i < pagesText.length; i++) {
    const t = pagesText[i];
    if (SCANTRON_OR_FRONT_RE.test(t)) continue;
    if (/AP\s+Exam\s+Instructions|Exam\s+Overview|About\s+AP\b|The\s+exam\s+begins\s+on\s+page\s+4|DO\s+NOT\s+OPEN\s+THIS\s+BOOKLET/i.test(t) && !/Questions?\s+1\s*(?:[-–—]|to|through)\s*\d|(?:^|\n)\s*1\.\s+[A-Z"“]/i.test(t)) {
      continue;
    }
    if (
      (/SECTION\s*[I1](?:,|\b)/i.test(t) && /Time\s*[—–-]|Part\s+A|55\s+Questions|60\s+Questions|70\s+Questions|75\s+Questions|45\s+Questions|Directions\s*:/i.test(t)) ||
      /Questions?\s+1\s*(?:[-–—]|to|through)\s*\d{1,2}\b/i.test(t) ||
      /(?:^|\n)\s*1\.\s+[A-Z"“‘]/m.test(t)
    ) {
      mcqStart = i + 1;
      break;
    }
  }

  let mcqEnd = pagesText.length;
  let hasStandaloneApacFrq = false;
  let frqStart = 0;
  let frqEnd = 0;

  for (let i = mcqStart - 1; i < pagesText.length; i++) {
    const t = pagesText[i];
    if (/END\s+OF\s+SECTION\s+I\b/i.test(t) && !/Part\s+B/i.test(t)) {
      mcqEnd = i + 1;
      break;
    }
    if (/END\s+OF\s+PART\s+A\b/i.test(t)) {
      mcqEnd = i + 1;
      break;
    }
    if (i + 1 > mcqStart) {
      const cleaned = t.replace(/DO NOT (?:GO ON|TURN|PROCEED) TO SECTION II[^\n]*/gi, '');
      if (
        /Multiple[- ]Choice\s+Answer\s+Key|Answer\s+Key\s+for\s+AP|Answers?\s+to\s+Multiple[- ]Choice|Course\s+Framework\s+Alignment|Question\s+Descriptors|SECTION\s*I,?\s*Part\s*B\b|Part\s+B\s*:\s*Short-Answer|SECTION\s*(?:II|I1|11)\b|\(This\s+question\s+counts\s+as\s+one-third|Free-Response\s+Questions/i.test(
          cleaned
        )
      ) {
        mcqEnd = i;
        break;
      }
    }
  }

  // For 2024 APAC / NA full scanned exams (which have NO embedded answer key/scoring guidelines after FRQ, just MCQ + FRQ), slice their FRQs too!
  if (/-2024-/.test(sid)) {
    frqStart = mcqEnd + 1;
    frqEnd = pagesText.length;
    hasStandaloneApacFrq = frqEnd >= frqStart;
  }

  return { mcqStart, mcqEnd: Math.max(mcqStart, mcqEnd), frqStart: hasStandaloneApacFrq ? frqStart : 0, frqEnd: hasStandaloneApacFrq ? frqEnd : 0, maxValidPage: pagesText.length };
}

async function sliceRetyped2025ApushApac(job, pngPaths, ocrPages, pageSizes, outDir) {
  // 2025 AP美国历史 选择题+简答题+答案 亚太卷.pdf:
  // p.1..19: printed 2185..2239 -> MCQ 1..55 (4 options A. B. C. D., with shared excerpts/maps/charts above first item of each set!)
  // p.20: printed 3969..3971 -> FRQ 1..3
  // p.21..23: inline Answer key & AI sample answers -> strictly excluded from student slices!
  const sid = job.jobId;
  const courseId = job.courseId;
  const slicesDir = path.join(outDir, 'slices');
  const units = buildCedUnits(courseId, OWNER);
  const files = [];
  const questions = [];
  const expectedOptionLabels = ['A', 'B', 'C', 'D'];
  const keyMap = getPairedThirdPartyKeyMap(sid);
  const validChoiceSkills = (subjectInfo(courseId)?.skills || []).filter(s => s.choice).map(s => s.id);
  const defaultChoiceSkill = String(validChoiceSkills[0] || 1);
  const defaultFrqSkill = String((subjectInfo(courseId)?.skills || []).at(-1)?.id || 5);

  // Every item 2185..2239 in 2025 APUSH APAC embeds its own complete stimulus inside its item block (only wrapping across page breaks via contBox).
  // Use full page width [0..info.width] and minY=2 so x=0.021 left margin and y=0.013 top lines are never shaved!

  for (let pNum = 1; pNum <= 19; pNum++) {
    const pngBuf = await fs.readFile(pngPaths[pNum - 1]);
    const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const [baseW, baseH] = pageSizes[pNum - 1];
    const lines = (ocrPages[pNum - 1]?.lines || []).sort((a, b) => a.y0 - b.y0);

    const anchors = [];
    for (const l of lines) {
      if (l.x0 > 0.18) continue;
      const m = /^(218[5-9]|219\d|22[0-3]\d)\.(?:\s|$)/.exec(l.text.trim());
      if (m) {
        const rawN = Number(m[1]);
        if (!anchors.some(a => a.rawN === rawN)) anchors.push({ rawN, y0: l.y0, y1: l.y1, text: l.text });
      }
    }

    let topConsumedPx = 0;
    const preLines = anchors.length > 0 ? lines.filter(l => l.y0 < anchors[0].y0 - 0.006) : lines;
    const prevQ = questions.at(-1);

    // Attach any cross-page continuation above the first anchor on this page to the previous page's last question!
    if (preLines.length > 0 && prevQ && prevQ.sourcePages.at(-1) === pNum - 1) {
      const maxPreY = anchors.length > 0 ? Math.floor((anchors[0].y0 - 0.008) * info.height) : info.height - 2;
      const contBox = trimVerticalInkBox(rawRgba, info.width, info.height, 0, info.width, 2, maxPreY, 8);
      if (countDarkPixels(rawRgba, info.width, info.height, contBox) >= 60) {
        const cropBytes = await sharp(pngBuf).extract(contBox).png().toBuffer();
        const fid = `${sid}-q${prevQ.number}-cont-p${pNum}`;
        await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
        files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
        prevQ.questionImages.push(fid);
        if (!prevQ.sourcePages.includes(pNum)) prevQ.sourcePages.push(pNum);
        prevQ.regions.push({
          page: pNum,
          bbox: [
            Math.round((contBox.left / info.width) * baseW),
            Math.round((contBox.top / info.height) * baseH),
            Math.round(((contBox.left + contBox.width) / info.width) * baseW),
            Math.round(((contBox.top + contBox.height) / info.height) * baseH),
          ],
          shared: false,
        });
        prevQ.searchText = `${prevQ.searchText} ${preLines.map(l => l.text).join(' ')}`.replace(/\s+/g, ' ').trim().slice(0, 4000);
        topConsumedPx = contBox.top + contBox.height + 4;
      }
    }

    for (let ai = 0; ai < anchors.length; ai++) {
      const cur = anchors[ai];
      const next = anchors[ai + 1] || null;
      const qNum = cur.rawN - 2184;
      if (questions.some(q => q.type === 'choice' && q.number === qNum)) continue;

      const minY = Math.max(topConsumedPx, Math.floor((cur.y0 - 0.01) * info.height), 2);
      const maxY = next ? Math.floor((next.y0 - 0.008) * info.height) : info.height - 2;

      const box = trimVerticalInkBox(rawRgba, info.width, info.height, 0, info.width, minY, maxY, 8);
      const cropBytes = await sharp(pngBuf).extract(box).png().toBuffer();
      const fid = `${sid}-q${qNum}-p${pNum}`;
      await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
      files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });

      const qText = lines
        .filter(l => l.y0 >= box.top / info.height - 0.01 && l.y1 <= (box.top + box.height) / info.height + 0.01)
        .map(l => l.text)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();

      const qImgs = [fid];
      const qRegs = [{
        page: pNum,
        bbox: [
          Math.round((box.left / info.width) * baseW),
          Math.round((box.top / info.height) * baseH),
          Math.round(((box.left + box.width) / info.width) * baseW),
          Math.round(((box.top + box.height) / info.height) * baseH),
        ],
        shared: false,
      }];

      const { unitNumber, topicId } = inferUnitAndTopic(courseId, { topicText: qText });
      const ans = keyMap.get(qNum) || '';
      questions.push({
        id: `${sid}-mcq-${qNum}`,
        number: qNum,
        rawPrintedNumber: cur.rawN,
        type: 'choice',
        course: courseId,
        unitId: `${courseId}-unit-${unitNumber}`,
        sourceId: sid,
        source: job.title,
        collection: 'exam',
        topic: topicId,
        relatedTopics: [],
        skill: defaultChoiceSkill,
        searchText: qText || `${job.title} Question ${qNum} (#${cur.rawN})`,
        questionImages: qImgs,
        sourcePages: [...new Set(qRegs.map(r => r.page))],
        regions: qRegs,
        sharedMaterial: false,
        optionLabels: expectedOptionLabels,
        options: expectedOptionLabels.map(label => ({ label, text: '' })),
        answer: ans,
        answerPages: ans ? [1] : [],
        answerSource: ans ? 'paired-key' : '',
        answerProvenance: 'third_party_key_needs_dual_blind',
        maxPoints: 1,
        status: 'needs_review',
        reviewFlags: ['third_party_key_needs_blind_verification'],
        version: 1,
      });
    }
  }

  // Page 20: FRQs 3969, 3970, 3971 (strictly stopping before p.21 inline answers!)
  {
    const pNum = 20;
    const pngBuf = await fs.readFile(pngPaths[pNum - 1]);
    const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const [baseW, baseH] = pageSizes[pNum - 1];
    const lines = (ocrPages[pNum - 1]?.lines || []).sort((a, b) => a.y0 - b.y0);
    const frqAnchors = [];
    for (const l of lines) {
      const m = /^(3969|3970|3971)\.(?:\s|$)/.exec(l.text.trim());
      if (m) {
        const rawN = Number(m[1]);
        if (!frqAnchors.some(a => a.rawN === rawN)) frqAnchors.push({ rawN, y0: l.y0 });
      }
    }
    for (let fi = 0; fi < frqAnchors.length; fi++) {
      const cur = frqAnchors[fi];
      const next = frqAnchors[fi + 1] || null;
      const frqNum = cur.rawN - 3968;
      const minY = fi === 0 ? 2 : Math.floor((cur.y0 - 0.01) * info.height);
      const maxY = next ? Math.floor((next.y0 - 0.008) * info.height) : info.height - 2;
      const box = trimVerticalInkBox(rawRgba, info.width, info.height, 0, info.width, minY, maxY, 8);
      const cropBytes = await sharp(pngBuf).extract(box).png().toBuffer();
      const fid = `${sid}-frq-${frqNum}-p${pNum}`;
      await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
      files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
      const qText = lines
        .filter(l => l.y0 >= box.top / info.height - 0.01 && l.y1 <= (box.top + box.height) / info.height + 0.01)
        .map(l => l.text)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
      const { unitNumber, topicId } = inferUnitAndTopic(courseId, { topicText: qText });
      questions.push({
        id: `${sid}-frq-${frqNum}`,
        number: frqNum,
        rawPrintedNumber: cur.rawN,
        type: 'short',
        course: courseId,
        unitId: `${courseId}-unit-${unitNumber}`,
        sourceId: sid,
        source: job.title,
        collection: 'exam',
        topic: topicId,
        relatedTopics: [],
        skill: defaultFrqSkill,
        searchText: qText || `${job.title} FRQ ${frqNum} (#${cur.rawN})`,
        questionImages: [fid],
        sourcePages: [pNum],
        regions: [{
          page: pNum,
          bbox: [
            Math.round((box.left / info.width) * baseW),
            Math.round((box.top / info.height) * baseH),
            Math.round(((box.left + box.width) / info.width) * baseW),
            Math.round(((box.top + box.height) / info.height) * baseH),
          ],
          shared: false,
        }],
        sharedMaterial: false,
        manualOnly: true,
        answer: '',
        criteria: '',
        scoringPoints: [],
        answerPages: [],
        answerSource: '',
        maxPoints: frqNum <= 2 ? 3 : 6,
        status: 'needs_review',
        reviewFlags: ['missing_question_rubric'],
        version: 1,
      });
    }
  }

  return { units, files, questions, unlocatedQuestionNumbers: [] };
}

export async function sliceAllPhase3ScannedJobs({ skipVlm = false, onlyJobId = '' } = {}) {
  await fs.mkdir(SCRATCH_OCR_CACHE, { recursive: true });
  const plan = JSON.parse(await fs.readFile(path.join(DATA_ROOT, 'phase3-jobs.json'), 'utf8'));
  const onlyIds = onlyJobId ? new Set(onlyJobId.split(',').map(s => s.trim()).filter(Boolean)) : null;
  const scannedJobs = plan.jobs.filter(j => j.pipeline === 'vlm_scanned_exam' && (!onlyIds || onlyIds.has(j.jobId)));
  const allDualBlindTasks = [];
  const summaryRows = [];

  for (const job of scannedJobs) {
    const sid = job.jobId;
    const courseId = job.courseId;
    const year = job.year;
    const subj = TARGET_SUBJECT_BY_ID.get(courseId);
    const expectedOptionLabels = subj.examContract.optionLabelsByYear(year);
    const expectedMcqCount = subj.examContract.mcqCountByYear
      ? subj.examContract.mcqCountByYear(year)
      : subj.examContract.mcqCount;

    const outDir = path.join(BATCHES_DIR, sid);
    const slicesDir = path.join(outDir, 'slices');
    await fs.rm(outDir, { recursive: true, force: true });
    await fs.mkdir(slicesDir, { recursive: true });

    const maxOcrPages = sid === 'ap-world-history-2024-mcq-ap-world-2024' ? 41 : 0;
    const { pngPaths, ocrPages } = await renderAndOcrAllPages(sid, job.pdfPath, 150, maxOcrPages);
    const pageSizes = await getPdfPageSizes(job.pdfPath, job.pages || pngPaths.length);

    let units;
    let files;
    let questions;
    let unlocatedQuestionNumbers = [];

    if (sid === 'ap-us-history-2025-mcq-2025-ap') {
      const res = await sliceRetyped2025ApushApac(job, pngPaths, ocrPages, pageSizes, outDir);
      units = res.units;
      files = res.files;
      questions = res.questions;
    } else {
      units = buildCedUnits(courseId, OWNER);
      files = [];
      questions = [];

      const pagesText = buildOcrPagesText(ocrPages);
      const { mcqStart, mcqEnd, frqStart, frqEnd } = detectScannedSections(pagesText, sid);
      const validChoiceSkills = (subjectInfo(courseId)?.skills || []).filter(s => s.choice).map(s => s.id);
      const defaultChoiceSkill = String(validChoiceSkills[0] || 1);
      const defaultFrqSkill = String((subjectInfo(courseId)?.skills || []).at(-1)?.id || 4);

      // Extract embedded official answer keys from OCR text + visually verified official CB tables
      const ocrKeyMap = extractKeysFromOcrTextPages(pagesText, expectedMcqCount);
      if (sid === 'ap-world-history-2016-mcq-ap-world-2016') {
        for (let i = 0; i < WH_2016_OFFICIAL_KEY_70.length; i++) {
          ocrKeyMap.set(i + 1, { answer: WH_2016_OFFICIAL_KEY_70[i], page: 54, method: 'ocr_dual_official_tables_verified' });
        }
      } else if (sid === 'ap-world-history-2020-mcq-ap-world-2019') {
        for (let i = 0; i < WH_2020_OFFICIAL_KEY_55.length; i++) {
          ocrKeyMap.set(i + 1, { answer: WH_2020_OFFICIAL_KEY_55[i], page: i + 1 <= 39 ? 129 : 130, method: 'ocr_official_answer_key_table' });
        }
      }
      if (!skipVlm && !job.answerPdfPath && job.blindSolveMode !== 'all_questions' && ocrKeyMap.size < expectedMcqCount) {
        // Locate candidate Answer Key table pages in the back half of the PDF and dual-read with 4B + 8B!
        for (let pNum = mcqEnd + 1; pNum <= pngPaths.length; pNum++) {
          const t = pagesText[pNum - 1] || '';
          if (/Answer\s+Key|Answers?\s+to\s+Multiple|Question\s+Descriptors/i.test(t) && !/Free-Response\s+Scoring/i.test(t)) {
            const pBuf = await fs.readFile(pngPaths[pNum - 1]);
            const m4 = await readAnswerKeyPageWithModel('qwen3-vl:4b-instruct', pBuf, expectedMcqCount);
            const m8 = await readAnswerKeyPageWithModel('qwen3-vl:8b-instruct', pBuf, expectedMcqCount);
            for (const [qn, a4] of m4.entries()) {
              if (m8.get(qn) === a4 && qn >= 1 && qn <= expectedMcqCount && !ocrKeyMap.has(qn)) {
                ocrKeyMap.set(qn, { answer: a4, page: pNum, method: 'key_table_4b_8b_consensus' });
              }
            }
          }
        }
      }

      const pairedJpgMap = getPairedThirdPartyKeyMap(sid);
      const extractedByNum = new Map();
      const activeCrossPageStimuli = [];
      const sharedCache = new Map();
      let lastSeqNum = 0;

      // Forensically verified page order for ap-english-lang-2024-mcq-apac (英语语言与写作.pdf, where pages were photographed out of booklet order -4-..-32-)
      const mcqPageList =
        sid === 'ap-english-lang-2024-mcq-apac'
          ? [3, 4, 5, 8, 7, 6, 10, 9, 12, 11, 15, 14, 13, 16, 19, 18, 17, 21, 20, 24, 23, 22, 27, 26, 25, 30, 29, 28, 39]
          : Array.from({ length: Math.max(0, Math.min(mcqEnd, pngPaths.length) - mcqStart + 1) }, (_, idx) => mcqStart + idx);

      for (const pNum of mcqPageList) {
        const pTxt = pagesText[pNum - 1] || '';
        if (SCANTRON_OR_FRONT_RE.test(pTxt)) continue;
        if (/NO\s+TEST\s+MATERIAL\s+ON\s+THIS\s+PAGE/i.test(pTxt)) continue;
        if (/PalmDrive Academy|关注.*公众号/.test(pTxt) && pTxt.replace(/\s+/g, '').length < 150) continue;
        const isReprintedPage = /The\s+passage\s+is\s+reprinted\s+for\s+your\s+use|answering\s+the\s+r[eo]maining\s+quest/i.test(pTxt);

        const pngBuf = await fs.readFile(pngPaths[pNum - 1]);
        const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
        const [baseW, baseH] = pageSizes[pNum - 1];
        const ocrLines = ocrPages[pNum - 1]?.lines || [];

        const rows = ocrLines
          .map(l => ({
            text: l.text.trim(),
            x: l.x0 * baseW,
            y: l.y1 * baseH,
            w: (l.x1 - l.x0) * baseW,
            h: Math.max(8, (l.y1 - l.y0) * baseH),
          }))
          .filter(r => r.text.length > 0);

        const layout = pageLayout(rows, baseW, baseH);

        // Recover OCR punctuation variants ("8:-", "15,", "18.The", "S." -> "5", "62." -> "52") & clipped left-margin anchors
        // ONLY when genuine printed (A)..(D) option rows exist directly below in the same column!
        const seenNums = new Set(layout.anchors.map(a => a.number));
        const countDistinctOptsBelow = (col, yTop, yStop) => {
          const letters = new Set();
          for (const o of layout.rows) {
            if (o.y <= yTop + 4 || o.y >= yStop) continue;
            if (col === 'right' ? o.x < baseW * 0.45 : o.x >= baseW * 0.48) continue;
            const mOpt = /^\(?([A-E])[.)](?:\s|$)/.exec(o.text);
            if (mOpt) letters.add(mOpt[1]);
          }
          return letters.size;
        };

        for (const r of layout.rows) {
          const inLeft = r.x >= baseW * 0.025 && r.x <= baseW * 0.36;
          const inRight = r.x >= baseW * 0.46 && r.x <= baseW * 0.62;
          if (!inLeft && !inRight) continue;
          const col = inRight ? 'right' : 'left';
          const hasTokLeft = layout.rows.some(
            o => o !== r && Math.abs(o.y - r.y) < 5 && (col === 'right' ? o.x >= baseW * 0.46 : true) && o.x < r.x - 4
          );
          if (hasTokLeft) continue;

          let numStr = null;
          const mPunct = /^([1-9]\d{0,2})(?:\.|,|:-|:)(?:\s*[A-Za-z"“‘(•]|\s*$)/.exec(r.text);
          if (mPunct) {
            let nVal = Number(mPunct[1]);
            // Fix OCR "62." -> "52." when exam has 55 MCQs and 52 is next
            if (nVal === 62 && expectedMcqCount === 55 && !seenNums.has('52') && !extractedByNum.has(52) && lastSeqNum >= 48) {
              nVal = 52;
            }
            // Fix clipped tens digit ("2. Social Darwinism" after 21 -> 22; "5.The passage" after 34 -> 35; "1. The writer" -> 34)
            const prevSameColAnc = layout.anchors
              .filter(a => (col === 'right' ? a.col === 'right' : a.col !== 'right') && a.y < r.y - 8)
              .sort((a, b) => b.y - a.y)[0];
            const prevRefNum = prevSameColAnc ? Number(prevSameColAnc.number) : lastSeqNum;
            if (nVal <= 9 && prevRefNum >= 10 && (extractedByNum.has(nVal) || seenNums.has(String(nVal)) || nVal < prevRefNum - 3)) {
              if ((prevRefNum + 1) % 10 === nVal && prevRefNum + 1 <= expectedMcqCount && !seenNums.has(String(prevRefNum + 1))) {
                nVal = prevRefNum + 1;
              } else if (nVal === 1 && lastSeqNum === 33 && !seenNums.has('34') && !extractedByNum.has(34)) {
                nVal = 34;
              }
            }
            if (nVal >= 1 && nVal <= expectedMcqCount + 2 && !seenNums.has(String(nVal))) {
              numStr = String(nVal);
            }
          } else if (/^S\.\s+[A-Z"“‘]/.test(r.text) && !seenNums.has('5') && !extractedByNum.has(5) && lastSeqNum <= 6) {
            numStr = '5';
          }

          if (numStr) {
            const nextAncY = layout.anchors
              .filter(a => (col === 'right' ? a.col === 'right' : a.col !== 'right') && a.y > r.y + 8)
              .reduce((mn, a) => Math.min(mn, a.y), baseH * 0.96);
            if (countDistinctOptsBelow(col, r.y, nextAncY) >= 2) {
              if (col === 'right') layout.twoColumn = true;
              layout.anchors.push({ ...r, number: numStr, col });
              seenNums.add(numStr);
              // Clamp any stimulus range in the same column so it stops cleanly above this newly recovered anchor!
              const recNum = Number(numStr);
              for (const sr of layout.stimulusRanges || []) {
                if ((sr.col === 'full' || sr.col === col) && recNum >= sr.startNum && recNum <= sr.endNum) {
                  const maxEndNorm = Math.max(sr.region.y + 0.04, (r.y - r.h - 8) / baseH);
                  if (sr.region.y + sr.region.h > maxEndNorm) {
                    sr.region.h = maxEndNorm - sr.region.y;
                  }
                }
              }
            }
          }
        }

        // Second pass: check if top of left column (or sole block on page) has an orphan question block with >= 3 distinct (A)..(D) options
        // whose leading margin number ("4.", "39.", "42.", "49.", "50.") was clipped at the scanner edge!
        {
          const hasRightOpts = layout.rows.some(o => o.x >= baseW * 0.48 && /^\(?[A-E][.)](?:\s|$)/.test(o.text));
          if (hasRightOpts && layout.anchors.some(a => a.col === 'right')) layout.twoColumn = true;
          const leftAncs = layout.anchors.filter(a => a.col !== 'right').sort((a, b) => a.y - b.y);
          const rightAncs = layout.anchors.filter(a => a.col === 'right').sort((a, b) => a.y - b.y);
          const firstLeftAncY = leftAncs.length ? leftAncs[0].y - leftAncs[0].h - 6 : baseH * 0.94;
          const stimStopInLeft = (layout.stimulusRanges || [])
            .filter(sr => sr.col === 'full' || sr.col === 'left')
            .reduce((mx, sr) => Math.max(mx, (sr.region.y + sr.region.h) * baseH + 6), baseH * 0.055);
          if (firstLeftAncY - stimStopInLeft > baseH * 0.22 && countDistinctOptsBelow('left', stimStopInLeft, firstLeftAncY) >= 3) {
            const firstOptInBand = layout.rows
              .filter(o => o.x < baseW * 0.46 && o.y > stimStopInLeft + 10 && o.y < firstLeftAncY && /^\(?A[.)](?:\s|$)/.test(o.text))
              .sort((a, b) => a.y - b.y)[0];
            const stemTopRow = firstOptInBand
              ? layout.rows
                  .filter(o => o.x >= baseW * 0.03 && o.x < baseW * 0.36 && o.y > stimStopInLeft && o.y < firstOptInBand.y - 6 && !BOILERPLATE_HEADER_RE.test(o.text))
                  .sort((a, b) => a.y - b.y)[0]
              : null;
            let inferredNum = null;
            if (leftAncs.length > 0 && Number(leftAncs[0].number) - 1 >= 1) {
              inferredNum = Number(leftAncs[0].number) - 1;
            } else if (leftAncs.length === 0 && rightAncs.length > 0 && Number(rightAncs[0].number) - 1 >= 1) {
              inferredNum = Number(rightAncs[0].number) - 1;
            } else if (leftAncs.length === 0 && rightAncs.length === 0 && lastSeqNum + 1 <= expectedMcqCount) {
              inferredNum = lastSeqNum + 1;
            }
            if (
              stemTopRow &&
              inferredNum !== null &&
              inferredNum >= 1 &&
              inferredNum <= expectedMcqCount &&
              !extractedByNum.has(inferredNum) &&
              !seenNums.has(String(inferredNum))
            ) {
              layout.anchors.push({ ...stemTopRow, number: String(inferredNum), col: 'left' });
              seenNums.add(String(inferredNum));
            }
          }
        }

        layout.anchors.sort((a, b) => {
          if (layout.twoColumn && a.col !== b.col) return a.col === 'left' ? -1 : 1;
          return a.y - b.y;
        });

        if (isReprintedPage && layout.anchors.length === 0) continue;

        // 1. Register any explicit "Questions X-Y refer to..." shared stimulus on this page
        for (const sr of layout.stimulusRanges || []) {
          const firstRef = layout.anchors.find(a => Number(a.number) === sr.startNum && (sr.col === 'full' || a.col === sr.col));
          const maxStimBotPx = firstRef
            ? Math.floor(((firstRef.y - firstRef.h - 4) / baseH) * info.height)
            : Math.floor(info.height * 0.935);
          const sBox = trimVerticalInkBox(
            rawRgba,
            info.width,
            info.height,
            Math.floor(sr.region.x * info.width),
            Math.ceil((sr.region.x + sr.region.w) * info.width),
            Math.floor(sr.region.y * info.height),
            Math.max(Math.ceil((sr.region.y + sr.region.h) * info.height), maxStimBotPx),
            10
          );
          if (countDarkPixels(rawRgba, info.width, info.height, sBox) < 60) continue;
          const ck = `p${pNum}:${sBox.left}:${sBox.top}:${sBox.width}:${sBox.height}`;
          if (!sharedCache.has(ck)) {
            const sBytes = await sharp(pngBuf).extract(sBox).png().toBuffer();
            const sId = `${sid}-shared-p${pNum}-${crypto.createHash('md5').update(ck).digest('hex').slice(0, 6)}`;
            await fs.writeFile(path.join(slicesDir, `${sId}.png`), sBytes);
            files.push({ id: sId, name: `${sId}.png`, mime: 'image/png', size: sBytes.length, purpose: 'question' });
            sharedCache.set(ck, {
              fileId: sId,
              region: {
                page: pNum,
                bbox: [
                  Math.round((sBox.left / info.width) * baseW),
                  Math.round((sBox.top / info.height) * baseH),
                  Math.round(((sBox.left + sBox.width) / info.width) * baseW),
                  Math.round(((sBox.top + sBox.height) / info.height) * baseH),
                ],
                shared: true,
              },
            });
          }
          activeCrossPageStimuli.push({
            startNum: sr.startNum,
            endNum: sr.endNum,
            ...sharedCache.get(ck),
            pageNum: pNum,
          });
        }

        // If whole page has NO anchors and is NOT front-matter, check if it's an unlabelled stimulus page (e.g. passage/map page where OCR missed "Questions X-Y")
        if (layout.anchors.length === 0 && !(layout.stimulusRanges?.length) && !isReprintedPage && lastSeqNum < expectedMcqCount) {
          const bodyBox = trimVerticalInkBox(rawRgba, info.width, info.height, Math.floor(info.width * 0.035), Math.ceil(info.width * 0.965), Math.floor(info.height * 0.06), Math.floor(info.height * 0.93), 10);
          if (
            countDarkPixels(rawRgba, info.width, info.height, bodyBox) >= 400 &&
            !/SECTION\s+[I1][\s\S]{0,240}Directions[\s\S]{0,280}fill\s+in\s+the\s+corresponding/i.test(pTxt)
          ) {
            const sBytes = await sharp(pngBuf).extract(bodyBox).png().toBuffer();
            const sId = `${sid}-shared-p${pNum}-full`;
            await fs.writeFile(path.join(slicesDir, `${sId}.png`), sBytes);
            files.push({ id: sId, name: `${sId}.png`, mime: 'image/png', size: sBytes.length, purpose: 'question' });
            activeCrossPageStimuli.push({
              startNum: lastSeqNum + 1,
              endNum: Math.min(expectedMcqCount, lastSeqNum + 4),
              fileId: sId,
              region: {
                page: pNum,
                bbox: [
                  Math.round((bodyBox.left / info.width) * baseW),
                  Math.round((bodyBox.top / info.height) * baseH),
                  Math.round(((bodyBox.left + bodyBox.width) / info.width) * baseW),
                  Math.round(((bodyBox.top + bodyBox.height) / info.height) * baseH),
                ],
                shared: true,
              },
              pageNum: pNum,
            });
          }
          continue;
        }

        // Filter monotonic valid anchors on this page
        const pageValidAnchors = [];
        for (const a of layout.anchors) {
          const qNum = Number(a.number);
          if (!Number.isInteger(qNum) || qNum < 1 || qNum > expectedMcqCount + 2) continue;
          if (extractedByNum.has(qNum)) continue;
          if (lastSeqNum > 0 && qNum < lastSeqNum - 1) continue;
          if (lastSeqNum > 0 && qNum > lastSeqNum + 7) continue;
          pageValidAnchors.push({ ...a, qNum });
          if (qNum > lastSeqNum) lastSeqNum = qNum;
        }

        // 2. Detect Part-2 overflow of a 2-page shared stimulus (e.g. HuG 2024 p.5 IMAGE 2 above Q7 & Q8 after p.4 IMAGE 1, or EngLang footnotes above first anchor)!
        let extraTopCeilingPt = 0;
        let extraLeftCeilingPt = 0;
        if (pageValidAnchors.length > 0 && !(layout.stimulusRanges?.length)) {
          const minQ = Math.min(...pageValidAnchors.map(a => a.qNum));
          const pendingStim = [...activeCrossPageStimuli]
            .reverse()
            .find(st => minQ === st.startNum && pNum === st.pageNum + 1 && !extractedByNum.has(st.startNum));
          const firstAnc = pageValidAnchors.find(a => a.qNum === minQ);
          if (pendingStim && firstAnc && firstAnc.y > baseH * 0.24) {
            const rightAbove = layout.twoColumn ? pageValidAnchors.filter(a => a.col === 'right' && a.y < firstAnc.y - 20) : [];
            const p2Col = layout.twoColumn && firstAnc.col === 'left' && rightAbove.length > 0 ? 'left' : 'full';
            const sBox = trimVerticalInkBox(
              rawRgba,
              info.width,
              info.height,
              Math.floor(info.width * 0.03),
              p2Col === 'left' ? Math.ceil(info.width * 0.495) : Math.ceil(info.width * 0.97),
              Math.floor(info.height * 0.055),
              Math.floor(((firstAnc.y - firstAnc.h - 6) / baseH) * info.height),
              10
            );
            if (sBox.height >= 40 && countDarkPixels(rawRgba, info.width, info.height, sBox) >= 100) {
              const sBytes = await sharp(pngBuf).extract(sBox).png().toBuffer();
              const sId = `${sid}-shared-p${pNum}-part2`;
              await fs.writeFile(path.join(slicesDir, `${sId}.png`), sBytes);
              files.push({ id: sId, name: `${sId}.png`, mime: 'image/png', size: sBytes.length, purpose: 'question' });
              activeCrossPageStimuli.push({
                startNum: pendingStim.startNum,
                endNum: pendingStim.endNum,
                fileId: sId,
                region: {
                  page: pNum,
                  bbox: [
                    Math.round((sBox.left / info.width) * baseW),
                    Math.round((sBox.top / info.height) * baseH),
                    Math.round(((sBox.left + sBox.width) / info.width) * baseW),
                    Math.round(((sBox.top + sBox.height) / info.height) * baseH),
                  ],
                  shared: true,
                },
                pageNum: pNum,
              });
              const consumedPt = ((sBox.top + sBox.height) / info.height) * baseH + 5;
              if (p2Col === 'left') extraLeftCeilingPt = consumedPt;
              else extraTopCeilingPt = consumedPt;
            }
          }
        }

        // 3. Slice each valid anchor in its column with whitespace-valley precision
        for (let ai = 0; ai < pageValidAnchors.length; ai++) {
          const cur = pageValidAnchors[ai];
          const sameCol = layout.twoColumn ? pageValidAnchors.filter(x => x.col === cur.col) : pageValidAnchors;
          const colIdx = sameCol.findIndex(x => x.qNum === cur.qNum);
          const prevInCol = colIdx > 0 ? sameCol[colIdx - 1] : null;
          const nextInCol = colIdx + 1 < sameCol.length ? sameCol[colIdx + 1] : null;

          const colLeftPx = !layout.twoColumn ? Math.floor(info.width * 0.025) : cur.col === 'right' ? Math.floor(info.width * 0.485) : Math.floor(info.width * 0.025);
          const colRightPx = !layout.twoColumn ? Math.ceil(info.width * 0.975) : cur.col === 'left' ? Math.ceil(info.width * 0.505) : Math.ceil(info.width * 0.975);

          let minTopPt = Math.max(baseH * 0.045, extraTopCeilingPt, cur.col === 'left' ? extraLeftCeilingPt : 0);
          for (const r of layout.rows) {
            if (r.y < cur.y - cur.h - 2 && BOILERPLATE_HEADER_RE.test(r.text)) {
              minTopPt = Math.max(minTopPt, r.y + 6);
            }
          }
          for (const sr of layout.stimulusRanges || []) {
            if (sr.col === 'full' || sr.col === cur.col) {
              const srBotPt = (sr.region.y + sr.region.h) * baseH;
              if (sr.region.y * baseH < cur.y) minTopPt = Math.max(minTopPt, srBotPt + 6);
            }
          }

          let topPt = minTopPt;
          if (prevInCol) {
            const colRows = layout.rows
              .filter(r =>
                (!layout.twoColumn || (cur.col === 'right' ? r.x >= baseW * 0.46 : r.x < baseW * 0.48)) &&
                r.y > prevInCol.y + 6 &&
                r.y < cur.y - cur.h - 2
              )
              .sort((a, b) => a.y - b.y);
            const lastOptRe = expectedOptionLabels.length === 5 ? /^\(?[DE][.)]/ : /^\(?D[.)]/;
            let optIdx = colRows.findLastIndex(r => lastOptRe.test(r.text));
            if (optIdx < 0) optIdx = colRows.findLastIndex(r => /^\(?[A-E][.)]/.test(r.text));
            let scanStartPt = optIdx >= 0 ? colRows[optIdx].y + 2 : prevInCol.y + 22;
            if (optIdx >= 0) {
              for (let k = optIdx + 1; k < colRows.length; k++) {
                if ((colRows[k].y - colRows[k].h) - colRows[k - 1].y <= 13) scanStartPt = colRows[k].y + 2;
                else break;
              }
            }
            const y0Px = Math.max(0, Math.ceil((scanStartPt / baseH) * info.height));
            const y1Px = Math.min(info.height - 1, Math.floor(((cur.y - cur.h - 2) / baseH) * info.height));
            let bestV = null;
            let vS = null;
            for (let y = y0Px; y <= y1Px; y++) {
              const off = y * info.width * 4;
              let d = 0;
              for (let x = colLeftPx + 6; x < colRightPx - 6; x += 2) {
                const idx = off + x * 4;
                if (rawRgba[idx] < 220 || rawRgba[idx + 1] < 220 || rawRgba[idx + 2] < 220) d++;
              }
              if (d <= 1) {
                if (vS === null) vS = y;
              } else if (vS !== null) {
                if (!bestV || (y - 1 - vS) > (bestV[1] - bestV[0])) bestV = [vS, y - 1];
                vS = null;
              }
            }
            if (vS !== null && (!bestV || (y1Px - vS) > (bestV[1] - bestV[0]))) bestV = [vS, y1Px];
            topPt = bestV ? (bestV[1] / info.height) * baseH - 4 : Math.max(minTopPt, cur.y - cur.h - 8);
          }

          let botPt = nextInCol ? nextInCol.y - nextInCol.h - 6 : baseH * 0.945;
          if (nextInCol) {
            const colRows = layout.rows
              .filter(r =>
                (!layout.twoColumn || (cur.col === 'right' ? r.x >= baseW * 0.46 : r.x < baseW * 0.48)) &&
                r.y > cur.y + 6 &&
                r.y < nextInCol.y - nextInCol.h - 2
              )
              .sort((a, b) => a.y - b.y);
            const lastOptRe = expectedOptionLabels.length === 5 ? /^\(?[DE][.)]/ : /^\(?D[.)]/;
            const optIdx = colRows.findLastIndex(r => lastOptRe.test(r.text));
            if (optIdx >= 0) {
              let scanStartPt = colRows[optIdx].y + 2;
              for (let k = optIdx + 1; k < colRows.length; k++) {
                if ((colRows[k].y - colRows[k].h) - colRows[k - 1].y <= 13) scanStartPt = colRows[k].y + 2;
                else break;
              }
              const y0Px = Math.max(0, Math.ceil((scanStartPt / baseH) * info.height));
              const y1Px = Math.min(info.height - 1, Math.floor(((nextInCol.y - nextInCol.h - 2) / baseH) * info.height));
              let bestV = null;
              let vS = null;
              for (let y = y0Px; y <= y1Px; y++) {
                const off = y * info.width * 4;
                let d = 0;
                for (let x = colLeftPx + 6; x < colRightPx - 6; x += 2) {
                  const idx = off + x * 4;
                  if (rawRgba[idx] < 220 || rawRgba[idx + 1] < 220 || rawRgba[idx + 2] < 220) d++;
                }
                if (d <= 1) {
                  if (vS === null) vS = y;
                } else if (vS !== null) {
                  if (!bestV || (y - 1 - vS) > (bestV[1] - bestV[0])) bestV = [vS, y - 1];
                  vS = null;
                }
              }
              if (vS !== null && (!bestV || (y1Px - vS) > (bestV[1] - bestV[0]))) bestV = [vS, y1Px];
              if (bestV && (bestV[1] - bestV[0]) >= 8) {
                botPt = Math.min(botPt, (bestV[0] / info.height) * baseH + 5);
              }
            }
          }
          for (const sr of layout.stimulusRanges || []) {
            if ((sr.col === 'full' || sr.col === cur.col) && sr.startNum > cur.qNum && sr.region.y * baseH > cur.y + 8) {
              botPt = Math.min(botPt, sr.region.y * baseH - 6);
            }
          }
          for (const r of layout.rows) {
            if (r.y > cur.y + 16 && r.y - r.h < botPt && INLINE_ANSWER_STOP_RE.test(r.text)) {
              botPt = Math.min(botPt, r.y - r.h - 6);
            }
          }

          const box = trimVerticalInkBox(
            rawRgba,
            info.width,
            info.height,
            colLeftPx,
            colRightPx,
            (topPt / baseH) * info.height,
            (botPt / baseH) * info.height,
            12
          );
          if (countDarkPixels(rawRgba, info.width, info.height, box) < 60) continue;

          let holdReason = detectUnsafeAnswerMarkingOnSlice(rawRgba, info.width, info.height, box);
          if (!holdReason && sid === 'ap-english-lang-2024-mcq-na-full' && cur.qNum >= 34 && cur.qNum <= 39) {
            holdReason = 'missing_shared_passage_page_24_in_raw_pdf';
          }
          const cropBytes = await sharp(pngBuf).extract(box).png().toBuffer();
          const fid = `${sid}-q${cur.qNum}-p${pNum}`;
          await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
          files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });

          const qImages = [fid];
          const qRegions = [{
            page: pNum,
            bbox: [
              Math.round((box.left / info.width) * baseW),
              Math.round((box.top / info.height) * baseH),
              Math.round(((box.left + box.width) / info.width) * baseW),
              Math.round(((box.top + box.height) / info.height) * baseH),
            ],
            shared: false,
          }];

          // Attach all matching multi-page shared stimuli (independent of shuffled physical PDF page numbers)
          const matchingStims = activeCrossPageStimuli.filter(
            st =>
              cur.qNum >= st.startNum &&
              cur.qNum <= st.endNum &&
              (sid === 'ap-english-lang-2024-mcq-apac' || (pNum - st.pageNum >= 0 && pNum - st.pageNum <= 8))
          );
          if (matchingStims.length > 0) {
            const seenFids = new Set(qImages);
            const preImgs = [];
            const preRegs = [];
            for (const st of matchingStims) {
              if (!seenFids.has(st.fileId)) {
                seenFids.add(st.fileId);
                preImgs.push(st.fileId);
                preRegs.push(st.region);
              }
            }
            qImages.unshift(...preImgs);
            qRegions.unshift(...preRegs);
          }

          const qText = layout.rows
            .filter(r =>
              r.y >= (box.top / info.height) * baseH - 4 &&
              r.y <= ((box.top + box.height) / info.height) * baseH + 4 &&
              r.x >= (box.left / info.width) * baseW - 8 &&
              r.x <= ((box.left + box.width) / info.width) * baseW + 8
            )
            .map(r => r.text)
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();

          const ocrEntry = ocrKeyMap.get(cur.qNum);
          const jpgAns = pairedJpgMap.get(cur.qNum) || '';
          const rawAns = ocrEntry?.answer || jpgAns || '';
          const isVoided = rawAns === '*';
          const cleanAns = !isVoided && expectedOptionLabels.includes(rawAns) ? rawAns : '';

          const { unitNumber, topicId } = inferUnitAndTopic(courseId, { topicText: ocrEntry?.topicText || qText });
          const flags = [];
          if (holdReason) flags.push(holdReason);
          if (isVoided) flags.push('cb_officially_voided_unscored_item');
          if (courseId === 'world-history' && year < 2020) flags.push('pre_2020_world_history_verify_1200ce_modern_ced_scope');
          if (jpgAns) flags.push('third_party_key_needs_blind_verification');
          else if (ocrEntry) flags.push(`scanned_key_extracted:${ocrEntry.method}`);
          else flags.push('no_reliable_key');

          const qRec = {
            id: `${sid}-mcq-${cur.qNum}`,
            number: cur.qNum,
            type: 'choice',
            course: courseId,
            unitId: `${courseId}-unit-${unitNumber}`,
            sourceId: sid,
            source: job.title,
            collection: 'exam',
            topic: topicId,
            relatedTopics: [],
            skill: defaultChoiceSkill,
            searchText: qText || `${job.title} Question ${cur.qNum}`,
            questionImages: qImages,
            sourcePages: [...new Set(qRegions.map(r => r.page))],
            regions: qRegions,
            sharedMaterial: qRegions.some(r => r.shared),
            ...(holdReason ? { publicationHold: holdReason } : {}),
            optionLabels: expectedOptionLabels,
            options: expectedOptionLabels.map(label => ({ label, text: '' })),
            answer: cleanAns,
            answerPages: ocrEntry?.page ? [ocrEntry.page] : (jpgAns ? [1] : []),
            answerSource: ocrEntry?.page ? 'source-page-key' : (jpgAns ? 'paired-key' : ''),
            answerProvenance: ocrEntry?.method || (jpgAns ? 'third_party_key_needs_dual_blind' : 'missing_key_needs_dual_blind'),
            voidedByCb: isVoided,
            maxPoints: 1,
            status: 'needs_review',
            reviewFlags: flags,
            version: 1,
          };
          extractedByNum.set(cur.qNum, qRec);
        }
      }

      const activeMcqs = [...extractedByNum.values()].filter(q => !q.voidedByCb).sort((a, b) => a.number - b.number);
      const voidedNums = [...extractedByNum.values()].filter(q => q.voidedByCb).map(q => q.number);
      for (let n = 1; n <= expectedMcqCount; n++) {
        if (!extractedByNum.has(n)) unlocatedQuestionNumbers.push(n);
      }
      questions.push(...activeMcqs);

      // Forensic finding (Section 四.2): 2024-人文地理答案.pdf is a hand-graded student paper mixing student yellow highlights
      // (including wrong student choices on Q1, Q2, Q7, Q36) with teacher red/magenta circles — NEVER treat student yellow highlights as q.answer!
      if (sid === 'ap-human-geography-2024-mcq-2024') {
        for (const q of activeMcqs) {
          q.answer = '';
          q.answerPages = [];
          q.answerSource = '';
          q.answerProvenance = 'student_annotated_pdf_excluded_needs_dual_blind';
          if (!q.reviewFlags.includes('no_reliable_key')) q.reviewFlags.push('no_reliable_key');
          q.reviewFlags.push('student_highlighted_pdf_contains_wrong_answers_use_dual_blind');
        }
      }

      // Slice FRQs at the back of 2024 APAC / NA full scanned booklets (without interpolating or mixing with MCQs!)
      if (frqStart > 0 && frqEnd >= frqStart) {
        const isHistory = ['world-history', 'us-history', 'euro-history'].includes(courseId);
        if (isHistory) {
          // Group Section I Part B (SAQ 1..4) + Section II (DBQ 5 + LEQ 6..8) across [frqStart..frqEnd]
          const frqMap = new Map();
          let inSecII = false;
          let curCanon = null;
          for (let pNum = frqStart; pNum <= Math.min(frqEnd, pngPaths.length); pNum++) {
            const pTxt = pagesText[pNum - 1] || '';
            if (/^\s*STOP\s+END\s+OF\s+EXAM\s*$/i.test(pTxt.replace(/\s+/g, ' ').trim())) continue;
            if (/END\s+OF\s+SECTION\s+I\b/i.test(pTxt) && pTxt.replace(/\s+/g, '').length < 180) continue;
            if (/SECTION\s*II\b|Document-Based\s+Question/i.test(pTxt)) inSecII = true;

            const ocrLines = (ocrPages[pNum - 1]?.lines || []).sort((a, b) => a.y0 - b.y0);
            if (!inSecII) {
              const saqs = [];
              for (const l of ocrLines) {
                if (l.x0 > 0.25) continue;
                const m = /^([1-4])\.(?:\s|$)/.exec(l.text.trim());
                if (m && !frqMap.has(Number(m[1])) && !saqs.some(s => s.n === Number(m[1]))) {
                  saqs.push({ n: Number(m[1]), y0: l.y0 });
                }
              }
              if (saqs.length >= 2) {
                for (let si = 0; si < saqs.length; si++) {
                  const y0 = si === 0 ? 0.06 : Math.max(0.06, saqs[si].y0 - 0.015);
                  const y1 = si + 1 < saqs.length ? Math.max(y0 + 0.08, saqs[si + 1].y0 - 0.015) : 0.94;
                  frqMap.set(saqs[si].n, [{ pNum, y0, y1, rawPrinted: saqs[si].n, pts: 3, pTxt }]);
                  curCanon = saqs[si].n;
                }
              } else if (saqs.length === 1) {
                frqMap.set(saqs[0].n, [{ pNum, y0: 0.06, y1: 0.94, rawPrinted: saqs[0].n, pts: 3, pTxt }]);
                curCanon = saqs[0].n;
              } else if (curCanon !== null && curCanon <= 4 && !/SECTION\s*I,?\s*Part\s*B[\s\S]{0,120}Directions/i.test(pTxt)) {
                frqMap.get(curCanon).push({ pNum, y0: 0.06, y1: 0.94, rawPrinted: curCanon, pts: 3, pTxt });
              }
            } else {
              const isLeq = /Long\s+Essay|Question\s+2,?\s*3,?\s*or\s*4|Answer\s+Question\s+2\s+or\s+Question\s+3/i.test(pTxt);
              if (!isLeq) {
                if (/SECTION\s*II\b/i.test(pTxt) && !/Document\s+1|\b1\.\s+(?:Evaluate|Analyze)/i.test(pTxt) && pNum < frqEnd) {
                  // Check if it's just the Section II intro cover
                  if (pTxt.replace(/\s+/g, '').length < 650) continue;
                }
                if (!frqMap.has(5)) frqMap.set(5, []);
                frqMap.get(5).push({ pNum, y0: 0.06, y1: 0.94, rawPrinted: 1, pts: 7, pTxt });
                curCanon = 5;
              } else {
                const leqs = [];
                for (const l of ocrLines) {
                  if (l.x0 > 0.25) continue;
                  const m = /^([234])\.(?:\s|$)/.exec(l.text.trim());
                  if (m && !leqs.some(s => s.n === Number(m[1]))) leqs.push({ n: Number(m[1]), y0: l.y0 });
                }
                if (leqs.length >= 1) {
                  const sharedY1 = leqs[0].y0 > 0.22 ? leqs[0].y0 - 0.014 : 0;
                  for (let li = 0; li < leqs.length; li++) {
                    const canon = 4 + leqs[li].n;
                    const y0 = Math.max(0.06, leqs[li].y0 - 0.012);
                    const y1 = li + 1 < leqs.length ? Math.max(y0 + 0.07, leqs[li + 1].y0 - 0.014) : 0.94;
                    const arr = [];
                    if (sharedY1 > 0.14) arr.push({ pNum, y0: 0.06, y1: sharedY1, shared: true, pTxt: '' });
                    arr.push({ pNum, y0, y1, rawPrinted: leqs[li].n, pts: 6, pTxt });
                    frqMap.set(canon, arr);
                  }
                }
              }
            }
          }

          let sharedLeqFid = null;
          let sharedLeqReg = null;
          for (const [fNum, segs] of [...frqMap.entries()].sort((a, b) => a[0] - b[0])) {
            const qImgs = [];
            const qRegs = [];
            const texts = [];
            let rawPr = fNum;
            let pts = 3;
            for (const seg of segs) {
              if (!seg.shared) {
                rawPr = seg.rawPrinted || fNum;
                pts = seg.pts || 3;
                if (seg.pTxt) texts.push(seg.pTxt);
              }
              if (seg.shared && sharedLeqFid) {
                qImgs.push(sharedLeqFid);
                qRegs.push(sharedLeqReg);
                continue;
              }
              const pngBuf = await fs.readFile(pngPaths[seg.pNum - 1]);
              const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
              const [baseW, baseH] = pageSizes[seg.pNum - 1];
              const box = trimVerticalInkBox(rawRgba, info.width, info.height, Math.floor(info.width * 0.035), Math.ceil(info.width * 0.965), seg.y0 * info.height, seg.y1 * info.height, 12);
              if (countDarkPixels(rawRgba, info.width, info.height, box) < 60) continue;
              const cropBytes = await sharp(pngBuf).extract(box).png().toBuffer();
              const fid = seg.shared ? `${sid}-frq-shared-p${seg.pNum}` : `${sid}-frq-${fNum}-p${seg.pNum}`;
              await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
              files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
              const reg = {
                page: seg.pNum,
                bbox: [
                  Math.round((box.left / info.width) * baseW),
                  Math.round((box.top / info.height) * baseH),
                  Math.round(((box.left + box.width) / info.width) * baseW),
                  Math.round(((box.top + box.height) / info.height) * baseH),
                ],
                shared: Boolean(seg.shared),
              };
              if (seg.shared) {
                sharedLeqFid = fid;
                sharedLeqReg = reg;
              }
              qImgs.push(fid);
              qRegs.push(reg);
            }
            if (!qImgs.length) continue;
            const combTxt = texts.join(' ').replace(/\s+/g, ' ').trim();
            const { unitNumber, topicId } = inferUnitAndTopic(courseId, { topicText: combTxt });
            questions.push({
              id: `${sid}-frq-${fNum}`,
              number: fNum,
              ...(rawPr !== fNum ? { rawPrintedNumber: rawPr } : {}),
              type: 'short',
              course: courseId,
              unitId: `${courseId}-unit-${unitNumber}`,
              sourceId: sid,
              source: job.title,
              collection: 'exam',
              topic: topicId,
              relatedTopics: [],
              skill: defaultFrqSkill,
              searchText: combTxt.slice(0, 3800) || `${job.title} FRQ ${fNum}`,
              questionImages: qImgs,
              sourcePages: [...new Set(qRegs.map(r => r.page))],
              regions: qRegs,
              sharedMaterial: qRegs.some(r => r.shared),
              manualOnly: true,
              answer: '',
              criteria: '',
              scoringPoints: [],
              answerPages: [],
              answerSource: '',
              maxPoints: pts,
              status: 'needs_review',
              reviewFlags:
                sid === 'ap-english-lang-2024-mcq-apac' && fNum === 1
                  ? ['missing_question_rubric', 'page_36_scanned_upside_down_in_raw_pdf']
                  : ['missing_question_rubric'],
              version: 1,
            });
          }
        } else {
          // Human Geography (3 FRQs: Question 1..3, 7 pts) or English Language (3 FRQs: Question 1..3, 6 pts)
          const frqMap = new Map();
          if (sid === 'ap-english-lang-2024-mcq-apac') {
            // Forensically verified exact FRQ booklet pages in shuffled 英语语言与写作.pdf (excluding P39 which is MCQ Q45):
            frqMap.set(1, [38, 37, 36, 35, 34, 33, 32, 31, 42, 41].map(p => ({ pNum: p, pTxt: pagesText[p - 1] || '' })));
            frqMap.set(2, [40, 43].map(p => ({ pNum: p, pTxt: pagesText[p - 1] || '' })));
            frqMap.set(3, [44].map(p => ({ pNum: p, pTxt: pagesText[p - 1] || '' })));
          } else {
            let curF = null;
            for (let pNum = frqStart; pNum <= Math.min(frqEnd, pngPaths.length); pNum++) {
              const pTxt = pagesText[pNum - 1] || '';
              if (/Third-party\s+trademarks?|Acknowledgments\b/i.test(pTxt) && pNum >= frqEnd - 1 && !/Question\s+[123]\b/i.test(pTxt)) continue;
              const mQ = /\bQuestion\s+([123])\b/i.exec(pTxt) || /(?:^|\n)\s*([123])\.\s+[A-Z]/m.exec(pTxt);
              if (mQ && !frqMap.has(Number(mQ[1]))) {
                curF = Number(mQ[1]);
                frqMap.set(curF, []);
              }
              if (curF !== null) {
                frqMap.get(curF).push({ pNum, pTxt });
              }
            }
          }
          for (const [fNum, pList] of [...frqMap.entries()].sort((a, b) => a[0] - b[0])) {
            const qImgs = [];
            const qRegs = [];
            const texts = [];
            for (const { pNum, pTxt } of pList) {
              const pngBuf = await fs.readFile(pngPaths[pNum - 1]);
              const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
              const [baseW, baseH] = pageSizes[pNum - 1];
              const box = trimVerticalInkBox(rawRgba, info.width, info.height, Math.floor(info.width * 0.035), Math.ceil(info.width * 0.965), info.height * 0.06, info.height * 0.94, 12);
              if (countDarkPixels(rawRgba, info.width, info.height, box) < 60) continue;
              const cropBytes = await sharp(pngBuf).extract(box).png().toBuffer();
              const fid = `${sid}-frq-${fNum}-p${pNum}`;
              await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
              files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
              qImgs.push(fid);
              qRegs.push({
                page: pNum,
                bbox: [
                  Math.round((box.left / info.width) * baseW),
                  Math.round((box.top / info.height) * baseH),
                  Math.round(((box.left + box.width) / info.width) * baseW),
                  Math.round(((box.top + box.height) / info.height) * baseH),
                ],
                shared: false,
              });
              texts.push(pTxt);
            }
            if (!qImgs.length) continue;
            const combTxt = texts.join(' ').replace(/\s+/g, ' ').trim();
            const { unitNumber, topicId } = inferUnitAndTopic(courseId, { topicText: combTxt });
            questions.push({
              id: `${sid}-frq-${fNum}`,
              number: fNum,
              type: 'short',
              course: courseId,
              unitId: `${courseId}-unit-${unitNumber}`,
              sourceId: sid,
              source: job.title,
              collection: 'exam',
              topic: topicId,
              relatedTopics: [],
              skill: defaultFrqSkill,
              searchText: combTxt.slice(0, 3800) || `${job.title} FRQ ${fNum}`,
              questionImages: qImgs,
              sourcePages: [...new Set(qRegs.map(r => r.page))],
              regions: qRegs,
              sharedMaterial: false,
              manualOnly: true,
              answer: '',
              criteria: '',
              scoringPoints: [],
              answerPages: [],
              answerSource: '',
              maxPoints: courseId === 'human-geography' ? 7 : 6,
              status: 'needs_review',
              reviewFlags:
                sid === 'ap-english-lang-2024-mcq-apac' && fNum === 1
                  ? ['missing_question_rubric', 'page_36_scanned_upside_down_in_raw_pdf']
                  : ['missing_question_rubric'],
              version: 1,
            });
          }
        }
      }
    }

    // Queue MCQs needing dual-blind verification
    const mcqItems = questions.filter(q => q.type === 'choice');
    if (!skipVlm) {
      for (const q of mcqItems) {
        const needsBlind =
          job.blindSolveMode === 'all_questions' ||
          !q.answer ||
          String(q.answerProvenance).includes('third_party') ||
          String(q.answerProvenance).includes('missing');
        if (needsBlind) {
          allDualBlindTasks.push({
            jobId: sid,
            questionRecord: q,
            sliceFilePaths: q.questionImages.map(fid => path.join(slicesDir, `${fid}.png`)),
            optionLabels: expectedOptionLabels,
            courseLabel: subj.full || subj.english || courseId,
            printedKey: q.answer || '',
          });
        }
      }
    }

    const frqItems = questions.filter(q => q.type === 'short');
    const contractCheck = verifyMcqNumberContract(
      courseId,
      year,
      mcqItems.map(q => q.number),
      expectedMcqCount,
      unlocatedQuestionNumbers
    );
    const batch = { units, files, questions };
    const mcqPreflight = checkContent({ units, files, questions: mcqItems });
    if (frqItems.length > 0) checkContent({ units, files, questions: frqItems });
    const curriculumPreflight = { ...mcqPreflight, questions: questions.length };
    const qaReport = {
      sourceId: sid,
      sourceTitle: job.title,
      courseId,
      year,
      pipeline: 'vlm_scanned_exam',
      pdfPath: job.pdfPath,
      answerPdfPath: job.answerPdfPath || null,
      contractCheck,
      unlocatedQuestionNumbers,
      totalQuestions: questions.length,
      mcqCount: mcqItems.length,
      frqCount: questions.filter(q => q.type === 'short').length,
      keyedMcqCount: mcqItems.filter(q => Boolean(q.answer)).length,
      sharedStimulusQuestionCount: mcqItems.filter(q => q.sharedMaterial).length,
      publicationHoldCount: questions.filter(q => Boolean(q.publicationHold)).length,
      autoReadyCount: 0,
      needsReviewCount: questions.length,
      curriculumPreflight,
    };

    await fs.writeFile(path.join(outDir, 'import-batch.json'), JSON.stringify(batch, null, 2), 'utf8');
    await fs.writeFile(path.join(outDir, 'qa-report.json'), JSON.stringify(qaReport, null, 2), 'utf8');
    summaryRows.push({
      jobId: sid,
      mcq: mcqItems.length,
      expectedMcq: expectedMcqCount,
      keyedMcq: qaReport.keyedMcqCount,
      frq: qaReport.frqCount,
      shared: qaReport.sharedStimulusQuestionCount,
      hold: qaReport.publicationHoldCount,
      unlocated: unlocatedQuestionNumbers,
    });
    console.log(
      `[SCAN] ${sid}: mcq=${mcqItems.length}/${expectedMcqCount} keyed=${qaReport.keyedMcqCount} frq=${qaReport.frqCount} shared=${qaReport.sharedStimulusQuestionCount} hold=${qaReport.publicationHoldCount} unlocated=${JSON.stringify(unlocatedQuestionNumbers)}`
    );
  }

  // Stage 3: Execute VRAM-grouped Dual-Blind Verification (all 4B calls contiguously -> all 8B calls contiguously!)
  let dualBlindSummary = null;
  if (!skipVlm && allDualBlindTasks.length > 0) {
    console.log(`\nRunning VRAM-grouped Dual-Blind Verification (4B -> 8B) on ${allDualBlindTasks.length} questions...`);
    dualBlindSummary = await runDualModelBlindVerificationBatch(allDualBlindTasks, {
      concurrency: 3,
      onProgress: (pass, done, total) => {
        if (done % 30 === 0 || done === total) {
          console.log(`  [${pass}] ${done}/${total}`);
        }
      },
    });
    console.log('Dual-Blind Summary:', JSON.stringify(dualBlindSummary));

    // Persist updated batches & qa-reports with dualBlindCompleted: true
    const touchedJobIds = [...new Set(allDualBlindTasks.map(t => t.jobId))];
    for (const jid of touchedJobIds) {
      const outDir = path.join(BATCHES_DIR, jid);
      const batchPath = path.join(outDir, 'import-batch.json');
      const qaPath = path.join(outDir, 'qa-report.json');
      const batch = JSON.parse(await fs.readFile(batchPath, 'utf8'));
      const qa = JSON.parse(await fs.readFile(qaPath, 'utf8'));
      const qById = new Map(allDualBlindTasks.filter(t => t.jobId === jid).map(t => [t.questionRecord.id, t.questionRecord]));
      batch.questions = batch.questions.map(q => qById.get(q.id) || q);
      qa.dualBlindCompleted = true;
      qa.dualBlindTaskCount = qById.size;
      qa.keyedMcqCount = batch.questions.filter(q => q.type === 'choice' && Boolean(q.answer)).length;
      await fs.writeFile(batchPath, JSON.stringify(batch, null, 2), 'utf8');
      await fs.writeFile(qaPath, JSON.stringify(qa, null, 2), 'utf8');
    }
  }

  return { summaryRows, dualBlindSummary };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const skipVlm = process.argv.includes('--skip-vlm');
  const onlyArg = process.argv.find(a => a.startsWith('--only='));
  const onlyJobId = onlyArg ? onlyArg.slice('--only='.length) : '';
  const res = await sliceAllPhase3ScannedJobs({ skipVlm, onlyJobId });
  console.log('\n=== PHASE 3 SCANNED SUMMARY ===');
  console.log(JSON.stringify(res, null, 2));
}
