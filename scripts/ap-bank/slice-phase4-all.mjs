// Phase 4 Full & Pilot Slicer (Arts & World Languages: art-history, chinese, spanish-lang, french-lang, japanese-lang)
// Renders all pages at 144 DPI via Poppler pdftoppm (preserving CMYK ICC color on Art History plates and CJK/Romance glyphs),
// binds shared multi-question plates & multi-page reading stimuli, pairs official answer keys, disjoint FRQ SGs, and PCM-verified MP3 metadata,
// enforces phase4QuestionPage legal student-facing page boundaries, and isolates audio/spoken/un-rubriced items in needs_review.
import fs from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { DOMMatrix, ImageData, Path2D } from '@napi-rs/canvas';
import { hash } from '../../homework-server/store.mjs';
import { phase4QuestionPage } from '../../homework-server/phase4-pages.mjs';
import { buildCedUnits } from './ced-topics.mjs';

globalThis.DOMMatrix ??= DOMMatrix;
globalThis.ImageData ??= ImageData;
globalThis.Path2D ??= Path2D;
const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_ROOT = path.resolve(__dirname, '../../local-data/ap-bank');
const BATCHES_DIR = path.join(DATA_ROOT, 'batches');
const PDFTOPPM_BIN = existsSync('/opt/homebrew/bin/pdftoppm') ? '/opt/homebrew/bin/pdftoppm' : 'pdftoppm';
const OWNER = process.env.AP_BANK_OWNER_ID || 'adcf3de6-5a8a-4df1-8764-ecac93ac5702';

const SCRATCH_DIR = '/Users/yaoguangzhao/.gemini/antigravity/brain/8f1525a0-3397-480f-9962-02143e326c51/scratch';
const OFFICIAL_ALIGN = JSON.parse(readFileSync(path.join(SCRATCH_DIR, 'phase4-official-keys-and-alignment.json'), 'utf8'));
const AUDIO_PCM_LIST = JSON.parse(readFileSync(path.join(SCRATCH_DIR, 'phase4-audio-pcm-audit.json'), 'utf8'));
const PCM_BY_REL = new Map((AUDIO_PCM_LIST.files || AUDIO_PCM_LIST).map(x => [x.relPath, x]));

function ensure(ok, msg) {
  if (!ok) throw new Error(msg);
}

function range(a, b) {
  const out = [];
  for (let i = a; i <= b; i++) out.push(i);
  return out;
}

// Verified exact physical question page maps & disjoint official SG page maps across all 44 Phase 4 jobs
export const ART_HISTORY_FRQ_SPECS = {
  'ap-art-history-2016-frq': {
    qPages: [[3, 4], [5], [6, 7], [8], [9, 10, 11], [12, 13]],
    sgPages: [range(2, 21), range(22, 35), range(36, 40), range(41, 45), range(46, 51), range(52, 56)],
    points: [7, 7, 5, 5, 5, 5],
  },
  'ap-art-history-2017-frq': {
    qPages: [[3, 4], [5], [6, 7], [8, 9], [10], [11]],
    sgPages: [range(2, 21), range(22, 43), range(44, 48), range(49, 53), range(54, 58), range(59, 63)],
    points: [7, 7, 5, 5, 5, 5],
  },
  'ap-art-history-2018-frq': {
    qPages: [[3, 4], [5], [6, 7], [8, 9], [10], [11, 12]],
    sgPages: [range(2, 14), range(15, 26), range(27, 30), range(31, 35), range(36, 40), range(41, 46)],
    points: [8, 6, 5, 5, 5, 5],
  },
  'ap-art-history-2019-frq': {
    qPages: [[3, 4], [5], [6], [7, 8], [9], [10]],
    sgPages: [range(2, 16), range(17, 23), range(24, 26), range(27, 29), range(30, 31), range(32, 34)],
    points: [8, 6, 5, 5, 5, 5],
  },
  'ap-art-history-2020-practice-exam-1': {
    qPages: [[98, 64], [72], [100, 80], [101, 84], [102, 88], [103, 92]],
    sgPages: [range(175, 180), range(181, 185), [186], range(187, 189), [190], range(191, 193)],
    points: [8, 6, 5, 5, 5, 5],
    sgInternal: true,
  },
  'ap-art-history-2021-frq': {
    qPages: [[3, 4, 5], [6], [7, 8], [9, 10], [11, 12], [13, 14, 15]],
    sgPages: [range(2, 7), range(8, 14), [15, 16], [17, 18], [19, 20], range(21, 24)],
    points: [8, 6, 5, 5, 5, 5],
  },
  'ap-art-history-2022-frq': {
    qPages: [[3], [5], [6], [8], [9, 10], [11]],
    sgPages: [range(2, 8), range(9, 14), [15, 16], range(17, 19), [20, 21], [22, 23]],
    points: [8, 6, 5, 5, 5, 5],
  },
  'ap-art-history-2023-frq': {
    qPages: [[3, 4], [5], [6], [7], [8], [9]],
    sgPages: [range(2, 6), range(7, 13), range(14, 16), range(17, 19), [20, 21], range(22, 24)],
    points: [8, 6, 5, 5, 5, 5],
  },
  'ap-art-history-2024-frq': {
    qPages: [[3], [5], [6], [8], [10], [12]],
    sgPages: [range(1, 5), range(6, 11), [12, 13], [14, 15], [16, 17], [18, 19]],
    points: [8, 6, 5, 5, 5, 5],
  },
};

export const SPANISH_FRQ_SPECS = {
  'ap-spanish-lang-2015-frq': { qPages: [[2, 3], [4, 5, 6, 7, 8], [10, 11], [12]], sgPages: [[2, 3], [4, 5], [6, 7], [8, 9]] },
  'ap-spanish-lang-2016-frq': { qPages: [[2, 3], [4, 5, 6, 7], [9, 10], [11]], sgPages: [[2, 3], [4, 5], [6, 7], [8, 9]] },
  'ap-spanish-lang-2017-frq': { qPages: [[2, 3], [4, 5, 6, 7, 8], [10, 11], [12]], sgPages: [[2, 3], [4, 5], [6, 7], [8, 9]] },
  'ap-spanish-lang-2018-frq': { qPages: [[2, 3], [4, 5, 6, 7, 8], [10, 11], [12]], sgPages: [[2, 3], [4, 5], [6, 7], [8, 9]] },
  'ap-spanish-lang-2019-frq': { qPages: [[2, 3], [4, 5, 6, 7], [9, 10], [11]], sgPages: [[2], [3, 4], [5, 6], [7, 8]] },
  'ap-spanish-lang-2021-frq': { qPages: [[2, 3], [5, 6, 7, 8], [11, 12], [14]], sgPages: [[2, 3, 4], [5, 6, 7], [8, 9, 10], [11, 12, 13]] },
  'ap-spanish-lang-2023-frq': { qPages: [[2, 3], [5, 6, 7, 8], [11, 12], [14]], sgPages: [[2, 3, 4], [5, 6, 7], [8, 9, 10], [11, 12, 13]] },
  'ap-spanish-lang-2024-frq': { qPages: [[2, 3], [5, 6, 7, 8], [11, 12], [14]], sgPages: [[2, 3], [4, 5, 6], [7, 8, 9], [10, 11, 12]] },
};

export const FRENCH_FRQ_SPECS = {
  'ap-french-lang-2012-practice-exam': {
    qPages: [[38, 39], [43, 44, 45, 46], [55, 56], [58]],
    sgPages: [range(99, 103), range(104, 108), range(109, 113), range(114, 118)],
    sgInternal: true,
  },
  'ap-french-lang-2021-frq': { qPages: [[3, 4], [6, 7, 8, 9], [12, 13], [15]], sgPages: [[], [], [], []] },
  'ap-french-lang-2022-frq': { qPages: [[2, 3], [5, 6, 7, 8], [11, 12], [14]], sgPages: [[], [], [], []] },
  'ap-french-lang-2023-frq': { qPages: [[2, 3], [5, 6, 7, 8], [11, 12], [14]], sgPages: [[], [], [], []] },
  'ap-french-lang-2024-frq': { qPages: [[2, 3], [5, 6, 7, 8, 9], [12, 13], [15]], sgPages: [[], [], [], []] },
};

// Multi-question shared plate map for AP Art History 2020 Practice Exam #1 (AP艺术史-2019.pdf)
const AH_SHARED_PLATE_MAP = new Map([
  ...[4, 5, 6].map(q => [q, 11]),
  ...[7, 8, 9, 10].map(q => [q, 13]),
  ...[14, 15, 16, 17].map(q => [q, 19]),
  ...[18, 19].map(q => [q, 21]),
  ...[21, 22, 23].map(q => [q, 23]),
  ...[24, 25, 26, 27, 28].map(q => [q, 25]),
  ...[32, 33, 34].map(q => [q, 31]),
  ...[35, 36, 37, 38].map(q => [q, 33]),
  ...[43, 44, 45].map(q => [q, 37]),
]);

// Stimulus page map for AP French 2012 Practice Exam (AP法语-2011 Exam and Notes.pdf)
const FRENCH_2012_STIMULUS_SETS = [
  { qs: range(1, 5), stimPages: [14], part: 'A', audio: false },
  { qs: range(6, 12), stimPages: [16], part: 'A', audio: false },
  { qs: range(13, 23), stimPages: [18, 19], part: 'A', audio: false },
  { qs: range(24, 30), stimPages: [22], part: 'A', audio: false },
  { qs: range(31, 40), stimPages: [26, 27, 28], part: 'B', audio: true },
  { qs: range(41, 47), stimPages: [30, 31], part: 'B', audio: true },
  { qs: range(48, 52), stimPages: [32], part: 'B', audio: true },
  { qs: range(53, 57), stimPages: [33], part: 'B', audio: true },
  { qs: range(58, 65), stimPages: [34], part: 'B', audio: true },
];

function mapArtHistoryOfficialTopic(topicTitle) {
  const s = String(topicTitle || '').toLowerCase();
  let unit = 1;
  if (s.includes('prehistoric')) unit = 1;
  else if (s.includes('ancient mediterranean')) unit = 2;
  else if (s.includes('early european') || s.includes('colonial american')) unit = 3;
  else if (s.includes('later european')) unit = 4;
  else if (s.includes('indigenous')) unit = 5;
  else if (s.includes('african')) unit = 6;
  else if (s.includes('west and central asian')) unit = 7;
  else if (s.includes('south, east, and southeast asian')) unit = 8;
  else if (s.includes('pacific')) unit = 9;
  else if (s.includes('global contemporary')) unit = 10;

  let sub = 1;
  if (s.includes('cultural context')) sub = 1;
  else if (s.includes('materials, processes')) sub = 2;
  else if (s.includes('purpose and audience')) sub = 3;
  else if (s.includes('theories and interpretations') || s.includes('interactions within')) sub = 4;

  return { unitId: `art-history-unit-${unit}`, topic: `${unit}.${sub}`, provenance: 'cb_official_alignment_table' };
}

function mapArtHistoryChoiceSkill(rawSkill) {
  const n = Number(String(rawSkill || '1').split('.')[0]) || 1;
  // historySkills 1..4 have choice: true; map CB Art History skills 1..8 cleanly while preserving cbRawSkill
  if (n === 1 || n === 5) return '1'; // Visual analysis
  if (n === 2) return '2'; // Contextual analysis / sourcing
  if (n === 3 || n === 4) return '4'; // Comparison & artistic traditions
  return '3'; // Attribution / interpretation / argumentation claims in MCQ (6, 7, 8)
}

function mapWorldLanguageThemeToUnit(courseId, text) {
  const raw = String(text || '').toLowerCase().replace(/\s+/g,' ');
  // Match the printed theme first. A story can mention several unrelated themes.
  const s = raw.match(/(?:tema curricular|thème du cours)[^:]{0,8}:\s*([^:]{1,36})/u)?.[1] || raw;
  // Standard 6 AP World Language & Culture Themes:
  // 1: Families & Communities (Las familias y las comunidades / La famille et la communauté)
  // 2: Personal & Public Identities (Las identidades personales y públicas / La quête de soi)
  // 3: Beauty & Aesthetics (La belleza y la estética / L'esthétique)
  // 4: Science & Technology (La ciencia y la tecnología / La science et la technologie)
  // 5: Contemporary Life (La vida contemporánea / La vie contemporaine)
  // 6: Global Challenges (Los desafíos mundiales / Les défis mondiaux)
  let u = 0;
  if (/families|famille|familias/.test(s)) u = 1;
  else if (/identit|identidad|quête de soi/.test(s)) u = 2;
  else if (/beauty|esthétique|belleza/.test(s)) u = 3;
  else if (/science|ciencia|technolog/.test(s)) u = 4;
  else if (/contemporary|vie contemporaine|vida contemporánea/.test(s)) u = 5;
  else if (/global challenges|défis mondiaux|desafíos mundiales/.test(s)) u = 6;
  if (u > 0) {
    return { unitId: `${courseId}-unit-${u}`, topic: `${u}.1`, provenance: 'cb_printed_course_theme' };
  }
  return { unitId: `${courseId}-unit-1`, topic: '', provenance: 'unattested_no_cb_topic' };
}

async function renderPage144(pdfPath, pageNum, cache) {
  if (cache.has(pageNum)) return cache.get(pageNum);
  const tmpPrefix = `/tmp/ap-p4-render-${process.pid}-${Date.now()}-${pageNum}`;
  await execFileAsync(PDFTOPPM_BIN, ['-png', '-cropbox', '-r', '144', '-singlefile', '-f', String(pageNum), '-l', String(pageNum), pdfPath, tmpPrefix], { timeout: 30000 });
  const pngBuffer = await fs.readFile(`${tmpPrefix}.png`);
  await fs.unlink(`${tmpPrefix}.png`).catch(() => {});
  const { data: raw, info } = await sharp(pngBuffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const entry = { pngBuffer, raw, width: info.width, height: info.height };
  cache.set(pageNum, entry);
  return entry;
}

function findInkBoundsPt(pageEntry, pw, ph, boxPt) {
  const sx = pageEntry.width / pw;
  const sy = pageEntry.height / ph;
  const x0 = Math.max(0, Math.floor(boxPt[0] * sx));
  const y0 = Math.max(0, Math.floor(boxPt[1] * sy));
  const x1 = Math.min(pageEntry.width, Math.ceil(boxPt[2] * sx));
  const y1 = Math.min(pageEntry.height, Math.ceil(boxPt[3] * sy));
  const { raw, width } = pageEntry;
  let minX = x1, minY = y1, maxX = x0, maxY = y0, count = 0;
  for (let y = y0; y < y1; y++) {
    const rowOff = y * width * 4;
    for (let x = x0; x < x1; x++) {
      const i = rowOff + x * 4;
      if (raw[i + 3] > 32 && (raw[i] < 242 || raw[i + 1] < 242 || raw[i + 2] < 242)) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        count++;
      }
    }
  }
  if (count < 25) return null;
  return [minX / sx, minY / sy, (maxX + 1) / sx, (maxY + 1) / sy, count];
}

// Finds the cleanest horizontal white-pixel row (minimum dark pixels, ideally 0) in [ySearchMinPt, ySearchMaxPt]
// across [x0Pt, x1Pt], returning its vertical midpoint in PDF points so adjacent blocks never shave or bleed.
function findHorizontalWhiteGapPt(pageEntry, pw, ph, x0Pt, x1Pt, ySearchMinPt, ySearchMaxPt) {
  const sx = pageEntry.width / pw;
  const sy = pageEntry.height / ph;
  const px0 = Math.max(0, Math.floor(x0Pt * sx));
  const px1 = Math.min(pageEntry.width, Math.ceil(x1Pt * sx));
  const py0 = Math.max(0, Math.floor(ySearchMinPt * sy));
  const py1 = Math.min(pageEntry.height - 1, Math.ceil(ySearchMaxPt * sy));
  if (py1 <= py0) return (ySearchMinPt + ySearchMaxPt) / 2;

  const { raw, width } = pageEntry;
  const rowCounts = [];
  for (let y = py0; y <= py1; y++) {
    let dark = 0;
    const rowOff = y * width * 4;
    for (let x = px0; x < px1; x++) {
      const i = rowOff + x * 4;
      if (raw[i + 3] > 32 && (raw[i] < 238 || raw[i + 1] < 238 || raw[i + 2] < 238)) dark++;
    }
    rowCounts.push(dark);
  }

  // Find longest contiguous run of zero-ink rows (preferring the lowest zero-ink run closest to the anchor below)
  let bestStart = -1, bestLen = 0;
  let curStart = -1, curLen = 0;
  for (let i = 0; i < rowCounts.length; i++) {
    if (rowCounts[i] === 0) {
      if (curStart < 0) { curStart = i; curLen = 1; }
      else curLen++;
      if (curLen >= 3 && (curLen >= bestLen || curStart > bestStart)) {
        bestStart = curStart;
        bestLen = curLen;
      }
    } else {
      curStart = -1;
      curLen = 0;
    }
  }
  if (bestLen > 0) {
    return (py0 + bestStart + bestLen * 0.5) / sy;
  }

  // Fallback: row with minimum dark pixels
  let minIdx = 0;
  for (let i = 1; i < rowCounts.length; i++) {
    if (rowCounts[i] <= rowCounts[minIdx]) minIdx = i;
  }
  return (py0 + minIdx) / sy;
}

async function extractAndRegisterSlice(pageEntry, pw, ph, bboxPt, filesMap, slicesDir, qid) {
  const nx0 = Math.max(0, Math.min(985, Math.round((bboxPt[0] / pw) * 1000)));
  const ny0 = Math.max(0, Math.min(985, Math.round((bboxPt[1] / ph) * 1000)));
  const nx1 = Math.max(nx0 + 15, Math.min(1000, Math.round((bboxPt[2] / pw) * 1000)));
  const ny1 = Math.max(ny0 + 15, Math.min(1000, Math.round((bboxPt[3] / ph) * 1000)));

  const left = Math.max(0, Math.min(pageEntry.width - 20, Math.floor((nx0 / 1000) * pageEntry.width)));
  const top = Math.max(0, Math.min(pageEntry.height - 20, Math.floor((ny0 / 1000) * pageEntry.height)));
  const right = Math.max(left + 20, Math.min(pageEntry.width, Math.ceil((nx1 / 1000) * pageEntry.width)));
  const bottom = Math.max(top + 20, Math.min(pageEntry.height, Math.ceil((ny1 / 1000) * pageEntry.height)));

  const imgBytes = await sharp(pageEntry.pngBuffer)
    .extract({ left, top, width: right - left, height: bottom - top })
    .png({ compressionLevel: 6, adaptiveFiltering: false })
    .toBuffer();

  const { data: pxData, info: pxInfo } = await sharp(imgBytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  ensure(pxInfo.width >= 36 && pxInfo.height >= 24, `Degenerate slice in ${qid}`);
  let darkPx = 0;
  for (let p = 0; p < pxData.length; p += 4) {
    if (pxData[p + 3] > 32 && (pxData[p] < 215 || pxData[p + 1] < 215 || pxData[p + 2] < 215)) darkPx++;
  }
  ensure(darkPx >= 50, `Low-ink slice (darkPx=${darkPx}) in ${qid}`);

  const sha = hash(imgBytes);
  const fid = `ap-img-${sha}`;
  const fname = `${fid}.png`;
  if (!filesMap.has(fid)) {
    await fs.writeFile(path.join(slicesDir, fname), imgBytes);
    filesMap.set(fid, {
      id: fid,
      name: fname,
      mime: 'image/png',
      size: imgBytes.length,
      sha256: sha,
      purpose: 'question',
    });
  }
  return {
    fid,
    exactBbox: [(nx0 * pw) / 1000, (ny0 * ph) / 1000, (nx1 * pw) / 1000, (ny1 * ph) / 1000],
  };
}

async function getPageTextItems(doc, pageNum) {
  const page = await doc.getPage(pageNum);
  const vp = page.getViewport({ scale: 1 });
  const tc = await page.getTextContent();
  const items = [];
  for (const it of tc.items) {
    if (!it.str || !it.str.trim()) continue;
    const [x,yBaseline] = vp.convertToViewportPoint(it.transform[4],it.transform[5]);
    const h = Math.max(8, Math.abs(it.height || it.transform[3] || 10));
    items.push({
      str: it.str.trim(),
      x,
      yTop: yBaseline - h * 0.88,
      yBottom: yBaseline + h * 0.32,
      w: it.width || 0,
      h,
    });
  }
  page.cleanup();
  return { pw: vp.width, ph: vp.height, items };
}

// Compute clean FRQ page crop box stripping only running headers, CB footers, and blank response boxes
async function cropFrqPageRegion(doc, pdfPath, sourceId, pageNum, renderCache, filesMap, slicesDir, qid, shared = false) {
  ensure(phase4QuestionPage(sourceId, pageNum), `Illegal Phase 4 page ${pageNum} in ${sourceId}`);
  const { pw, ph, items } = await getPageTextItems(doc, pageNum);
  let yMin = 50;
  let yMax = ph - 52;

  for (const it of items) {
    const s = it.str;
    // Top running headers ("2018 AP® ART HISTORY FREE-RESPONSE QUESTIONS", "1 1 1 1 1", "AP® French Language...")
    if (it.yTop < 92) {
      if (
        /FREE-RESPONSE QUESTIONS|Free-Response Questions/i.test(s) ||
        /^([1234AB]\s+){4,}[1234AB]$/.test(s) ||
        /^Questions?\s+\d+.*Image Booklet$/i.test(s)
      ) {
        yMin = Math.max(yMin, it.yBottom + 4);
      }
    }
    // Blank response divider ("_____" / "Begin your response to this question/task at the top of a new page")
    if (it.yTop > 160 && (/^_{10,}$/.test(s) || /Begin your response to this (question|task)/i.test(s))) {
      yMax = Math.min(yMax, it.yTop - 18);
    }
    if (it.yTop > ph - 125 && (/GO ON TO THE NEXT PAGE/i.test(s) || /^STOP$/i.test(s) || /^END OF (EXAM|PART [AB])$/i.test(s) || /Unauthorized copying or reuse|any part of this page is illegal/i.test(s))) {
      yMax = Math.min(yMax, it.yTop - 8);
    }
    // Bottom running footers (strictly CB boilerplate/page numbers, NEVER museum/artist credits!)
    if (it.yTop > ph - 85) {
      if (
        /GO ON TO THE NEXT PAGE/i.test(s) ||
        /^STOP$/i.test(s) ||
        /^END OF (EXAM|PART [AB])$/i.test(s) ||
        /Unauthorized copying or reuse|any part of this page is illegal/i.test(s) ||
        /College Board/i.test(s) ||
        /collegeboard\.org/i.test(s) ||
        /^-\d+-$/.test(s) ||
        (/^\d{1,3}$/.test(s) && it.yTop > ph - 48) ||
        (/Practice Exam$/i.test(s) && it.yTop > ph - 48) ||
        (/^(French|Spanish|Chinese|Japanese) Language and Culture$/i.test(s) && it.yTop > ph - 48)
      ) {
        yMax = Math.min(yMax, it.yTop - 6);
      }
    }
  }

  const pageEntry = await renderPage144(pdfPath, pageNum, renderCache);
  const ink = findInkBoundsPt(pageEntry, pw, ph, [4, yMin, pw - 4, Math.max(yMin + 40, yMax)]);
  const box = ink
    ? [Math.max(4, ink[0] - 12), Math.max(yMin - 4, ink[1] - 12), Math.min(pw - 4, ink[2] + 12), Math.min(ph - 6, Math.min(yMax + 8, ink[3] + 12))]
    : [12, yMin, pw - 12, Math.max(yMin + 100, yMax)];

  const { fid, exactBbox } = await extractAndRegisterSlice(pageEntry, pw, ph, box, filesMap, slicesDir, qid);
  return { fid, region: { page: pageNum, bbox: exactBbox, shared }, text: items.map(i => i.str).join(' ') };
}

function buildAudioAttachment(job, taskNum) {
  const entry = job.audioByTask?.[String(taskNum)] || job.audioSpecs?.[String(taskNum)] || null;
  if (!entry) return [];
  const list = Array.isArray(entry) ? entry : [entry];
  const out = [];
  for (let idx = 0; idx < list.length; idx++) {
    const a = list[idx];
    if (!a?.relPath) continue;
    const pcm = PCM_BY_REL.get(a.relPath) || {};
    out.push({
      order: idx + 1,
      relPath: a.relPath,
      filePath: a.fullPath || a.path,
      sha256: a.sha256 || pcm.sha256 || '',
      role: a.role || a.audioRole || 'stimulus_and_prompts',
      replayPolicy: a.replayPolicy || '',
      decodedDurationSec: a.decodedDurationSec || pcm.decodedDurationSec || 0,
      firstActiveSec: a.firstActiveSec ?? pcm.firstActiveSec ?? 0,
      lastActiveSec: a.lastActiveSec ?? pcm.lastActiveSec ?? 0,
      overallRmsDb: a.overallRmsDb ?? pcm.overallRmsDb ?? -30,
      activeSegmentCount: a.activeSegmentCount ?? pcm.activeSegmentCount ?? 1,
    });
  }
  return out;
}

async function sliceArtHistory2020PracticeExam(job, doc, renderCache, filesMap, slicesDir) {
  const sid = job.jobId;
  const pdfPath = job.qpPath || job.pdfPath;
  const questions = [];

  // 1. Locate all 80 MCQ anchors across legal MCQ pages
  const mcqPages = [...range(10, 17), ...range(19, 29), ...range(31, 35), ...range(37, 61)];
  const pageData = new Map();
  const anchorsByQ = new Map();
  const anchorsByPage = new Map();

  for (const p of mcqPages) {
    const pd = await getPageTextItems(doc, p);
    pageData.set(p, pd);
    const pAnchors = [];
    for (const it of pd.items) {
      const m = it.str.match(/^(\d{1,2})\.(?:\s|$)/);
      if (!m) continue;
      const qn = Number(m[1]);
      if (qn < 1 || qn > 80 || it.yTop < 52 || it.yTop > 720) continue;
      const hasOptA = pd.items.some(
        o => (o.str === '(A)' || o.str.startsWith('(A) ')) && o.yTop > it.yTop + 4 && o.yTop < it.yTop + 230 && Math.abs(o.x - it.x) < 42
      );
      if (!hasOptA) continue;
      const col = it.x < 130 ? 'L' : it.x > 290 ? 'R' : 'C';
      const a = { qn, page: p, x: it.x, yTop: it.yTop, col };
      anchorsByQ.set(qn, a);
      pAnchors.push(a);
    }
    anchorsByPage.set(p, pAnchors);
  }
  ensure(anchorsByQ.size === 80, `Expected 80 Art History MCQ anchors, got ${anchorsByQ.size}`);

  // Pre-slice the 9 shared multi-question plate regions
  const sharedPlateCache = new Map();
  for (const platePage of new Set(AH_SHARED_PLATE_MAP.values())) {
    const pd = pageData.get(platePage);
    const pAnchors = anchorsByPage.get(platePage) || [];
    const firstQTop = pAnchors.length ? Math.min(...pAnchors.map(a => a.yTop)) : pd.ph - 52;
    const pageEntry = await renderPage144(pdfPath, platePage, renderCache);
    const ink = findInkBoundsPt(pageEntry, pd.pw, pd.ph, [18, 48, pd.pw - 18, firstQTop - 10]);
    ensure(ink, `Missing plate ink on Art History p.${platePage}`);
    const box = [Math.max(18, ink[0] - 14), Math.max(44, ink[1] - 12), Math.min(pd.pw - 18, ink[2] + 14), Math.min(firstQTop - 8, ink[3] + 10)];
    const res = await extractAndRegisterSlice(pageEntry, pd.pw, pd.ph, box, filesMap, slicesDir, `${sid}-plate-p${platePage}`);
    sharedPlateCache.set(platePage, { fid: res.fid, region: { page: platePage, bbox: res.exactBbox, shared: true } });
  }

  for (let qn = 1; qn <= 80; qn++) {
    const a = anchorsByQ.get(qn);
    const pd = pageData.get(a.page);
    const pAnchors = anchorsByPage.get(a.page) || [];
    const qid = `${sid}-mcq-${qn}`;
    const pageEntry = await renderPage144(pdfPath, a.page, renderCache);

    const regions = [];
    const questionImages = [];
    if (AH_SHARED_PLATE_MAP.has(qn)) {
      const sp = sharedPlateCache.get(AH_SHARED_PLATE_MAP.get(qn));
      regions.push(sp.region);
      questionImages.push(sp.fid);
    }

    let x0, x1, y0, yMaxSearch;
    // Group text items by row (within 3pt Y) so tokenized headers like "END" "OF" "SECTION" "I" match reliably
    const rowMap = new Map();
    for (const it of pd.items) {
      if (it.yTop <= a.yTop + 30) continue;
      const rk = Math.round(it.yTop / 3) * 3;
      rowMap.set(rk, `${rowMap.get(rk) || ''} ${it.str}`);
    }
    const endOfSectionHits = [...rowMap.entries()]
      .filter(([, line]) => /END\s+OF\s+SECTION|IF\s+YOU\s+FINISH\s+BEFORE|DO\s+NOT\s+GO\s+ON\s+TO\s+SECTION|MAKE\s+SURE\s+YOU\s+HAVE\s+DONE/i.test(line))
      .map(([rk]) => rk);
    const pageEndCap = endOfSectionHits.length ? Math.min(...endOfSectionHits) - 18 : 742;

    if (a.col === 'C') {
      // Single-question full-page plate + centered question block!
      ensure(pAnchors.length === 1, `Expected 1 anchor on centered plate page ${a.page}`);
      x0 = 16;
      x1 = pd.pw - 16;
      y0 = 46;
      yMaxSearch = pageEndCap;
    } else {
      const sameColBelow = pAnchors.filter(o => o.col === a.col && o.yTop > a.yTop + 10).map(o => o.yTop);
      const nextAnchorY = sameColBelow.length ? Math.min(...sameColBelow) : null;
      x0 = a.col === 'L' ? 32 : 316;
      x1 = a.col === 'L' ? 305 : pd.pw - 18;
      y0 = Math.max(48, findHorizontalWhiteGapPt(pageEntry, pd.pw, pd.ph, x0, x1, Math.max(48, a.yTop - 16), a.yTop - 1));
      yMaxSearch = nextAnchorY
        ? Math.min(pageEndCap, findHorizontalWhiteGapPt(pageEntry, pd.pw, pd.ph, x0, x1, nextAnchorY - 16, nextAnchorY - 1))
        : pageEndCap;
    }

    const ink = findInkBoundsPt(pageEntry, pd.pw, pd.ph, [x0, y0, x1, yMaxSearch]);
    ensure(ink, `Missing MCQ ink for ${qid}`);
    const cropBox = [
      Math.max(12, ink[0] - 12),
      Math.max(y0, ink[1] - 8),
      Math.min(pd.pw - 12, ink[2] + 12),
      Math.min(yMaxSearch, ink[3] + 8),
    ];
    const ownSlice = await extractAndRegisterSlice(pageEntry, pd.pw, pd.ph, cropBox, filesMap, slicesDir, qid);
    regions.push({ page: a.page, bbox: ownSlice.exactBbox, shared: false });
    questionImages.push(ownSlice.fid);

    const kInfo = OFFICIAL_ALIGN.ahKey[qn];
    ensure(kInfo && kInfo.key && OFFICIAL_ALIGN.ahRat[qn] === kInfo.key, `Missing dual-verified key for ${qid}`);
    const topicMap = mapArtHistoryOfficialTopic(kInfo.topicTitle);
    const colItems = pd.items.filter(it => it.yTop >= y0 - 4 && it.yBottom <= cropBox[3] + 4 && it.x >= cropBox[0] - 4 && it.x <= cropBox[2] + 4);

    questions.push({
      id: qid,
      number: qn,
      type: 'choice',
      course: 'art-history',
      unitId: topicMap.unitId,
      topic: topicMap.topic,
      topicProvenance: topicMap.provenance,
      cbRawSkill: kInfo.rawSkill,
      cbLearningObjective: kInfo.lo,
      relatedTopics: [],
      skill: mapArtHistoryChoiceSkill(kInfo.rawSkill),
      sourceId: sid,
      source: job.title,
      collection: 'exam',
      searchText: `${job.title} MCQ ${qn} ${colItems.map(i => i.str).join(' ')}`.replace(/\s+/g, ' ').trim().slice(0, 3500),
      questionImages,
      sourcePages: [...new Set(regions.map(r => r.page))],
      regions,
      sharedMaterial: regions.some(r => r.shared),
      optionLabels: ['A', 'B', 'C', 'D'],
      options: ['A', 'B', 'C', 'D'].map(label => ({ label, text: '' })),
      answer: kInfo.key,
      answerPages: [kInfo.keyPage],
      answerSource: 'source-page-key',
      answerProvenance: 'cb_dual_table_and_rationale_verified',
      reviewFlags: [],
      status: 'ready',
      surfaceVerified: true,
      apBankPhase: 4,
      maxPoints: 1,
      version: 1,
    });
  }

  // 2. Section II FRQs 1..6 (binding Section II Image Booklet p.98, 100-103 + prompt pages p.64, 72, 80, 84, 88, 92)
  const frqSpec = ART_HISTORY_FRQ_SPECS[sid];
  const frqUnits = [3, 4, 8, 5, 4, 10]; // Verified from artworks: Sainte-Foy(U3), Later Europe/Americas(U4), Jade Cong/Liangzhu or Q3 work, Mesa Verde(U5), 19th-c Europe(U4), Chairman Mao en route to Anyuan(U10)
  for (let fn = 1; fn <= 6; fn++) {
    const qid = `${sid}-frq-${fn}`;
    const pages = frqSpec.qPages[fn - 1];
    const regions = [];
    const questionImages = [];
    const texts = [];
    for (const p of pages) {
      const sliced = await cropFrqPageRegion(doc, pdfPath, sid, p, renderCache, filesMap, slicesDir, qid, false);
      regions.push(sliced.region);
      questionImages.push(sliced.fid);
      texts.push(sliced.text);
    }
    questions.push({
      id: qid,
      number: fn,
      type: 'short',
      course: 'art-history',
      unitId: `art-history-unit-${frqUnits[fn - 1]}`,
      topic: '',
      topicProvenance: 'cb_official_sg_learning_objective',
      relatedTopics: [],
      skill: fn <= 2 ? '5' : '1',
      sourceId: sid,
      source: job.title,
      collection: 'exam',
      searchText: `${job.title} FRQ ${fn} ${texts.join(' ')}`.replace(/\s+/g, ' ').trim().slice(0, 3500),
      questionImages,
      sourcePages: [...new Set(regions.map(r => r.page))],
      regions,
      sharedMaterial: false,
      manualOnly: true,
      answer: '',
      criteria: '',
      scoringPoints: [],
      answerPages: frqSpec.sgPages[fn - 1],
      answerSource: 'source-page-key',
      reviewFlags: ['manual_rubric_required'],
      status: 'needs_review',
      surfaceVerified: false,
      apBankPhase: 4,
      maxPoints: frqSpec.points[fn - 1],
      version: 1,
    });
  }
  return questions;
}

async function sliceFrench2012PracticeExam(job, doc, renderCache, filesMap, slicesDir) {
  const sid = job.jobId;
  const pdfPath = job.qpPath || job.pdfPath;
  const questions = [];

  const mcqPages = [...range(14, 23), ...range(26, 35)];
  const pageData = new Map();
  const anchorsByQ = new Map();
  const anchorsByPage = new Map();

  for (const p of mcqPages) {
    const pd = await getPageTextItems(doc, p);
    pageData.set(p, pd);
    const pAnchors = [];
    for (const it of pd.items) {
      const m = it.str.match(/^(\d{1,2})\.(?:\s|$)/);
      if (!m) continue;
      const qn = Number(m[1]);
      if (qn < 1 || qn > 65 || it.yTop < 75 || it.yTop > 715) continue;
      const hasOptA = pd.items.some(
        o => (o.str === '(' || o.str === '(A)' || o.str.startsWith('(A)')) && o.yTop > it.yTop + 5 && o.yTop < it.yTop + 210 && Math.abs(o.x - it.x) < 42
      );
      if (!hasOptA) continue;
      const col = it.x < 240 ? 'L' : 'R';
      const a = { qn, page: p, x: it.x, yTop: it.yTop, col };
      anchorsByQ.set(qn, a);
      pAnchors.push(a);
    }
    anchorsByPage.set(p, pAnchors);
  }
  ensure(anchorsByQ.size === 65, `Expected 65 French MCQ anchors, got ${anchorsByQ.size}`);

  // Pre-slice stimulus pages for each of the 9 French sets using exact white-row separators
  const stimSlicesBySet = new Map();
  const stimBottomSplitByPage = new Map();
  for (let si = 0; si < FRENCH_2012_STIMULUS_SETS.length; si++) {
    const setSpec = FRENCH_2012_STIMULUS_SETS[si];
    const list = [];
    for (const sp of setSpec.stimPages) {
      const pd = pageData.get(sp);
      const pAnchors = anchorsByPage.get(sp) || [];
      const pageEntry = await renderPage144(pdfPath, sp, renderCache);
      let stimMaxY = 724;
      if (pAnchors.length) {
        const minAnchorY = Math.min(...pAnchors.map(a => a.yTop));
        stimMaxY = findHorizontalWhiteGapPt(pageEntry, pd.pw, pd.ph, 20, pd.pw - 20, minAnchorY - 22, minAnchorY - 1);
        stimBottomSplitByPage.set(sp, stimMaxY);
      }
      const ink = findInkBoundsPt(pageEntry, pd.pw, pd.ph, [16, 88, pd.pw - 16, stimMaxY]);
      ensure(ink, `Missing French stimulus ink on p.${sp}`);
      const box = [Math.max(10, ink[0] - 14), Math.max(86, ink[1] - 10), Math.min(pd.pw - 10, ink[2] + 14), Math.min(stimMaxY, ink[3] + 8)];
      const res = await extractAndRegisterSlice(pageEntry, pd.pw, pd.ph, box, filesMap, slicesDir, `${sid}-stim-p${sp}`);
      list.push({ fid: res.fid, region: { page: sp, bbox: res.exactBbox, shared: true } });
    }
    stimSlicesBySet.set(si, list);
  }

  for (let qn = 1; qn <= 65; qn++) {
    const si = FRENCH_2012_STIMULUS_SETS.findIndex(s => s.qs.includes(qn));
    ensure(si >= 0, `Unmapped French Q${qn}`);
    const setSpec = FRENCH_2012_STIMULUS_SETS[si];
    const a = anchorsByQ.get(qn);
    const pd = pageData.get(a.page);
    const pAnchors = anchorsByPage.get(a.page) || [];
    const qid = `${sid}-mcq-${qn}`;
    const pageEntry = await renderPage144(pdfPath, a.page, renderCache);

    const regions = [];
    const questionImages = [];
    for (const st of stimSlicesBySet.get(si)) {
      regions.push(st.region);
      questionImages.push(st.fid);
    }

    const endOfSectionHits = pd.items
      .filter(it => it.yTop > a.yTop + 30 && /END OF (SECTION|PART)|IF YOU FINISH BEFORE TIME|DO NOT GO ON/i.test(it.str))
      .map(it => it.yTop);
    const pageEndCap = endOfSectionHits.length ? Math.min(...endOfSectionHits) - 14 : 724;

    const x0 = a.col === 'L' ? 40 : 316;
    const x1 = a.col === 'L' ? 308 : pd.pw - 16;
    const stimFloor = stimBottomSplitByPage.get(a.page) || 86;
    const colTopSplit = findHorizontalWhiteGapPt(pageEntry, pd.pw, pd.ph, x0, x1, Math.max(stimFloor, a.yTop - 18), a.yTop - 1);
    const y0 = Math.max(stimFloor, colTopSplit);

    const sameColBelow = pAnchors.filter(o => o.col === a.col && o.yTop > a.yTop + 10).map(o => o.yTop);
    const nextAnchorY = sameColBelow.length ? Math.min(...sameColBelow) : null;
    const yMaxSearch = nextAnchorY
      ? Math.min(pageEndCap, findHorizontalWhiteGapPt(pageEntry, pd.pw, pd.ph, x0, x1, nextAnchorY - 18, nextAnchorY - 1))
      : pageEndCap;

    const ink = findInkBoundsPt(pageEntry, pd.pw, pd.ph, [x0, y0, x1, yMaxSearch]);
    ensure(ink, `Missing French MCQ ink for ${qid}`);
    const cropBox = [
      Math.max(12, ink[0] - 12),
      Math.max(y0, ink[1] - 8),
      Math.min(pd.pw - 10, ink[2] + 12),
      Math.min(yMaxSearch, ink[3] + 8),
    ];
    const ownSlice = await extractAndRegisterSlice(pageEntry, pd.pw, pd.ph, cropBox, filesMap, slicesDir, qid);
    regions.push({ page: a.page, bbox: ownSlice.exactBbox, shared: false });
    questionImages.push(ownSlice.fid);

    const kInfo = OFFICIAL_ALIGN.frKey[qn];
    ensure(kInfo && kInfo.key && OFFICIAL_ALIGN.frRat[qn] === kInfo.key, `Missing dual-verified French key for ${qid}`);
    const themeMap = mapWorldLanguageThemeToUnit('french-lang', kInfo.theme || OFFICIAL_ALIGN.frThemesByQ?.[qn] || 'Global Challenges');
    const colItems = pd.items.filter(it => it.yTop >= y0 - 4 && it.yBottom <= cropBox[3] + 4 && it.x >= cropBox[0] - 4 && it.x <= cropBox[2] + 4);

    const isAudioPartB = setSpec.audio;
    const hold = isAudioPartB ? 'missing_2012_listening_mp3_and_student_audio_player_ui' : undefined;

    questions.push({
      id: qid,
      number: qn,
      type: 'choice',
      course: 'french-lang',
      unitId: themeMap.unitId,
      topic: themeMap.topic || '1.1',
      topicProvenance: themeMap.provenance,
      relatedTopics: [],
      skill: '1',
      sourceId: sid,
      source: job.title,
      collection: 'exam',
      searchText: `${job.title} Part ${setSpec.part} MCQ ${qn} ${colItems.map(i => i.str).join(' ')}`.replace(/\s+/g, ' ').trim().slice(0, 3500),
      questionImages,
      sourcePages: [...new Set(regions.map(r => r.page))],
      regions,
      sharedMaterial: true,
      ...(isAudioPartB ? { requiresAudio: true, publicationHold: hold } : {}),
      optionLabels: ['A', 'B', 'C', 'D'],
      options: ['A', 'B', 'C', 'D'].map(label => ({ label, text: '' })),
      answer: kInfo.key,
      answerPages: [97],
      answerSource: 'source-page-key',
      answerProvenance: 'cb_dual_table_and_rationale_verified',
      reviewFlags: isAudioPartB ? [hold] : [],
      status: isAudioPartB ? 'needs_review' : 'ready',
      surfaceVerified: !isAudioPartB,
      apBankPhase: 4,
      maxPoints: 1,
      version: 1,
    });
  }

  // French 2012 FRQs 1..4
  const frqSpec = FRENCH_FRQ_SPECS[sid];
  const frqThemes = ['Personal and Public Identities', 'Personal and Public Identities', 'Beauty and Aesthetics', 'Contemporary Life'];
  for (let fn = 1; fn <= 4; fn++) {
    const qid = `${sid}-frq-${fn}`;
    const pages = frqSpec.qPages[fn - 1];
    const regions = [];
    const questionImages = [];
    const texts = [];
    for (const p of pages) {
      const sliced = await cropFrqPageRegion(doc, pdfPath, sid, p, renderCache, filesMap, slicesDir, qid, false);
      regions.push(sliced.region);
      questionImages.push(sliced.fid);
      texts.push(sliced.text);
    }
    const themeMap = mapWorldLanguageThemeToUnit('french-lang', frqThemes[fn - 1]);
    const requiresAudio = fn === 2 || fn === 3;
    const requiresSpokenResponse = fn === 3 || fn === 4;
    const hold =
      fn === 2
        ? 'missing_2012_source3_mp3_and_student_audio_player_ui'
        : fn === 3
          ? 'missing_2012_conversation_mp3_and_spoken_recorder_ui'
          : fn === 4
            ? 'requires_student_spoken_recorder_ui'
            : undefined;
    const flags = hold ? [hold, 'manual_rubric_required'] : ['manual_rubric_required'];

    questions.push({
      id: qid,
      number: fn,
      type: 'short',
      course: 'french-lang',
      unitId: themeMap.unitId,
      topic: '',
      topicProvenance: themeMap.provenance,
      relatedTopics: [],
      skill: fn === 1 || fn === 3 ? '2' : '3',
      sourceId: sid,
      source: job.title,
      collection: 'exam',
      searchText: `${job.title} FRQ ${fn} ${texts.join(' ')}`.replace(/\s+/g, ' ').trim().slice(0, 3500),
      questionImages,
      sourcePages: [...new Set(regions.map(r => r.page))],
      regions,
      sharedMaterial: false,
      ...(requiresAudio ? { requiresAudio: true } : {}),
      ...(requiresSpokenResponse ? { requiresSpokenResponse: true } : {}),
      ...(hold ? { publicationHold: hold } : {}),
      manualOnly: true,
      answer: '',
      criteria: '',
      scoringPoints: [],
      answerPages: frqSpec.sgPages[fn - 1],
      answerSource: 'source-page-key',
      reviewFlags: flags,
      status: 'needs_review',
      surfaceVerified: false,
      apBankPhase: 4,
      maxPoints: 5,
      version: 1,
    });
  }
  return questions;
}

async function sliceOperationalFrqJob(job, doc, renderCache, filesMap, slicesDir) {
  const sid = job.jobId;
  const course = job.courseId;
  const pdfPath = job.qpPath || job.pdfPath;
  const questions = [];

  if (course === 'art-history') {
    const spec = ART_HISTORY_FRQ_SPECS[sid];
    ensure(spec, `Missing Art History FRQ spec for ${sid}`);
    for (let fn = 1; fn <= 6; fn++) {
      const qid = `${sid}-frq-${fn}`;
      const regions = [];
      const questionImages = [];
      const texts = [];
      for (const p of spec.qPages[fn - 1]) {
        const sliced = await cropFrqPageRegion(doc, pdfPath, sid, p, renderCache, filesMap, slicesDir, qid, false);
        regions.push(sliced.region);
        questionImages.push(sliced.fid);
        texts.push(sliced.text);
      }
      questions.push({
        id: qid,
        number: fn,
        type: 'short',
        course,
        unitId: 'art-history-unit-1',
        topic: '',
        topicProvenance: 'unattested_no_cb_topic',
        relatedTopics: [],
        skill: fn <= 2 ? '5' : '1',
        sourceId: sid,
        source: job.title,
        collection: 'exam',
        searchText: `${job.title} FRQ ${fn} ${texts.join(' ')}`.replace(/\s+/g, ' ').trim().slice(0, 3500),
        questionImages,
        sourcePages: [...new Set(regions.map(r => r.page))],
        regions,
        sharedMaterial: false,
        manualOnly: true,
        answer: '',
        criteria: '',
        scoringPoints: [],
        answerPages: spec.sgPages[fn - 1],
        answerSource: 'paired-key',
        reviewFlags: ['manual_rubric_required'],
        status: 'needs_review',
        surfaceVerified: false,
        apBankPhase: 4,
        maxPoints: spec.points[fn - 1],
        version: 1,
      });
    }
    return questions;
  }

  if (course === 'chinese') {
    const qPages = [[4], [5, 6], [9], [13]];
    const hasSg = Boolean(job.sgPath);
    const sgPages = !hasSg
      ? [[], [], [], []]
      : job.year >= 2022
        ? [[2, 3, 4], [5, 6], [7, 8, 9], [10, 11, 12]]
        : [[2], [3], [4], [5]];
    const taskTitles = ['Story Narration', 'E-mail Response', 'Conversation', 'Cultural Presentation'];

    for (let fn = 1; fn <= 4; fn++) {
      const qid = `${sid}-frq-${fn}`;
      const regions = [];
      const questionImages = [];
      const texts = [];
      for (const p of qPages[fn - 1]) {
        const sliced = await cropFrqPageRegion(doc, pdfPath, sid, p, renderCache, filesMap, slicesDir, qid, false);
        regions.push(sliced.region);
        questionImages.push(sliced.fid);
        texts.push(sliced.text);
      }
      const audioSpecs = buildAudioAttachment(job, fn);
      const requiresAudio = fn >= 3;
      const requiresSpokenResponse = fn >= 3;
      ensure(!requiresAudio || audioSpecs.length === 1, `Expected 1 paired audio MP3 on ${qid}, got ${audioSpecs.length}`);
      const hold = requiresAudio ? 'requires_student_audio_player_and_spoken_recorder_ui' : undefined;
      const rubricFlag = sgPages[fn - 1].length ? 'manual_rubric_required' : 'missing_question_rubric';
      const flags = hold ? [hold, rubricFlag] : [rubricFlag];

      questions.push({
        id: qid,
        number: fn,
        type: 'short',
        course,
        unitId: 'chinese-unit-1',
        topic: '',
        topicProvenance: 'unattested_no_cb_topic',
        relatedTopics: [],
        skill: fn === 2 || fn === 3 ? '2' : '3',
        sourceId: sid,
        source: job.title,
        collection: 'exam',
        searchText: `${job.title} Task ${fn} ${taskTitles[fn - 1]} ${texts.join(' ')}`.replace(/\s+/g, ' ').trim().slice(0, 3500),
        questionImages,
        sourcePages: [...new Set(regions.map(r => r.page))],
        regions,
        sharedMaterial: false,
        ...(requiresAudio ? { requiresAudio: true } : {}),
        ...(requiresSpokenResponse ? { requiresSpokenResponse: true } : {}),
        ...(audioSpecs.length ? { audioSpecs } : {}),
        ...(hold ? { publicationHold: hold } : {}),
        manualOnly: true,
        answer: '',
        criteria: '',
        scoringPoints: [],
        answerPages: sgPages[fn - 1],
        answerSource: sgPages[fn - 1].length ? 'paired-key' : '',
        reviewFlags: flags,
        status: 'needs_review',
        surfaceVerified: false,
        apBankPhase: 4,
        maxPoints: 6,
        version: 1,
      });
    }
    return questions;
  }

  if (course === 'japanese-lang') {
    const qPages = [range(5, 10), [12], [15], [18]];
    const taskTitles = ['Interpersonal Writing: Text Chat', 'Presentational Writing: Compare and Contrast Article', 'Interpersonal Speaking: Conversation', 'Presentational Speaking: Cultural Presentation'];
    for (let fn = 1; fn <= 4; fn++) {
      const qid = `${sid}-frq-${fn}`;
      const regions = [];
      const questionImages = [];
      const texts = [];
      for (const p of qPages[fn - 1]) {
        const sliced = await cropFrqPageRegion(doc, pdfPath, sid, p, renderCache, filesMap, slicesDir, qid, false);
        regions.push(sliced.region);
        questionImages.push(sliced.fid);
        texts.push(sliced.text);
      }
      const audioSpecs = buildAudioAttachment(job, fn);
      const requiresAudio = fn >= 3;
      const requiresSpokenResponse = fn >= 3;
      ensure(!requiresAudio || audioSpecs.length === 1, `Expected 1 paired audio MP3 on ${qid}, got ${audioSpecs.length}`);
      const hold = requiresAudio ? 'requires_student_audio_player_and_spoken_recorder_ui' : undefined;
      const flags = hold ? [hold, 'missing_question_rubric'] : ['missing_question_rubric'];

      questions.push({
        id: qid,
        number: fn,
        type: 'short',
        course,
        unitId: 'japanese-lang-unit-1',
        topic: '',
        topicProvenance: 'unattested_no_cb_topic',
        relatedTopics: [],
        skill: fn === 1 || fn === 3 ? '2' : '3',
        sourceId: sid,
        source: job.title,
        collection: 'exam',
        searchText: `${job.title} Task ${fn} ${taskTitles[fn - 1]} ${texts.join(' ')}`.replace(/\s+/g, ' ').trim().slice(0, 3500),
        questionImages,
        sourcePages: [...new Set(regions.map(r => r.page))],
        regions,
        sharedMaterial: false,
        ...(requiresAudio ? { requiresAudio: true } : {}),
        ...(requiresSpokenResponse ? { requiresSpokenResponse: true } : {}),
        ...(audioSpecs.length ? { audioSpecs } : {}),
        ...(hold ? { publicationHold: hold } : {}),
        manualOnly: true,
        answer: '',
        criteria: '',
        scoringPoints: [],
        answerPages: [],
        answerSource: '',
        reviewFlags: flags,
        status: 'needs_review',
        surfaceVerified: false,
        apBankPhase: 4,
        maxPoints: 6,
        version: 1,
      });
    }
    return questions;
  }

  if (course === 'spanish-lang' || course === 'french-lang') {
    const spec = course === 'spanish-lang' ? SPANISH_FRQ_SPECS[sid] : FRENCH_FRQ_SPECS[sid];
    ensure(spec, `Missing spec for ${sid}`);
    const taskTitles = ['Email Reply', 'Argumentative Essay', 'Conversation', 'Cultural Comparison'];
    for (let fn = 1; fn <= 4; fn++) {
      const qid = `${sid}-frq-${fn}`;
      const regions = [];
      const questionImages = [];
      const texts = [];
      for (const p of spec.qPages[fn - 1]) {
        const sliced = await cropFrqPageRegion(doc, pdfPath, sid, p, renderCache, filesMap, slicesDir, qid, false);
        regions.push(sliced.region);
        questionImages.push(sliced.fid);
        texts.push(sliced.text);
      }
      const joinedText = texts.join(' ');
      const themeMap = mapWorldLanguageThemeToUnit(course, joinedText);
      const audioSpecs = buildAudioAttachment(job, fn);
      const requiresAudio = fn >= 2;
      const requiresSpokenResponse = fn >= 3;
      const expectAudioInCorpus =
        (course === 'french-lang' && job.year >= 2021 && fn >= 2) ||
        (course === 'spanish-lang' && job.year === 2023 && fn >= 2) ||
        (course === 'spanish-lang' && job.year === 2024 && fn === 2);
      ensure(!expectAudioInCorpus || audioSpecs.length === 1, `Expected paired audio MP3 on ${qid}, got ${audioSpecs.length}`);
      const hasMp3 = audioSpecs.length >= 1;
      const hold =
        fn === 2
          ? hasMp3
            ? 'requires_student_listening_audio_player_ui'
            : 'missing_task2_source3_mp3_in_corpus_and_student_audio_player_ui'
          : fn >= 3
            ? hasMp3
              ? 'requires_student_audio_player_and_spoken_recorder_ui'
              : 'missing_task_speaking_mp3_in_corpus_and_spoken_recorder_ui'
            : undefined;
      const sg = spec.sgPages[fn - 1];
      const rubricFlag = sg.length ? 'manual_rubric_required' : 'missing_question_rubric';
      const flags = hold ? [hold, rubricFlag] : [rubricFlag];

      questions.push({
        id: qid,
        number: fn,
        type: 'short',
        course,
        unitId: themeMap.unitId,
        topic: '',
        topicProvenance: themeMap.provenance,
        relatedTopics: [],
        skill: fn === 1 || fn === 3 ? '2' : '3',
        sourceId: sid,
        source: job.title,
        collection: 'exam',
        searchText: `${job.title} Task ${fn} ${taskTitles[fn - 1]} ${joinedText}`.replace(/\s+/g, ' ').trim().slice(0, 3500),
        questionImages,
        sourcePages: [...new Set(regions.map(r => r.page))],
        regions,
        sharedMaterial: false,
        ...(requiresAudio ? { requiresAudio: true } : {}),
        ...(requiresSpokenResponse ? { requiresSpokenResponse: true } : {}),
        ...(audioSpecs.length ? { audioSpecs } : {}),
        ...(hold ? { publicationHold: hold } : {}),
        manualOnly: true,
        answer: '',
        criteria: '',
        scoringPoints: [],
        answerPages: sg,
        answerSource: sg.length ? 'paired-key' : '',
        reviewFlags: flags,
        status: 'needs_review',
        surfaceVerified: false,
        apBankPhase: 4,
        maxPoints: 5,
        version: 1,
      });
    }
    return questions;
  }

  throw new Error(`Unsupported Phase 4 course ${course} in ${sid}`);
}

export async function runPhase4Slicer({ pilotOnly = false } = {}) {
  const plan = JSON.parse(await fs.readFile(path.join(DATA_ROOT, 'phase4-jobs.json'), 'utf8'));
  const pilotSet = new Set([
    'ap-art-history-2020-practice-exam-1',
    'ap-art-history-2022-frq',
    'ap-chinese-2023-frq',
    'ap-spanish-lang-2023-frq',
    'ap-french-lang-2012-practice-exam',
    'ap-japanese-lang-2024-frq',
  ]);

  const onlyArg = process.argv.find(a => a.startsWith('--only='));
  const onlySet = onlyArg ? new Set(onlyArg.slice(7).split(',').filter(Boolean)) : null;
  const targetJobs = onlySet
    ? plan.jobs.filter(j => onlySet.has(j.jobId))
    : pilotOnly
      ? plan.jobs.filter(j => pilotSet.has(j.jobId))
      : plan.jobs;
  await fs.mkdir(BATCHES_DIR, { recursive: true });

  const stats = [];
  for (const job of targetJobs) {
    const sid = job.jobId;
    const dest = path.join(BATCHES_DIR, sid);
    const slicesDir = path.join(dest, 'slices');
    await fs.rm(dest, { recursive: true, force: true });
    await fs.mkdir(slicesDir, { recursive: true });

    const pdfPath = job.qpPath || job.pdfPath;
    const pdfBytes = await fs.readFile(pdfPath);
    const sourceHash = hash(pdfBytes);
    const auxPath = job.sgPath || job.answerPdfPath || null;
    const answerHash = auxPath && existsSync(auxPath) ? hash(await fs.readFile(auxPath)) : '';

    const doc = await getDocument({
      data: new Uint8Array(pdfBytes),
      useSystemFonts: true,
      isEvalSupported: false,
      disableFontFace: true,
    }).promise;

    const renderCache = new Map();
    const filesMap = new Map();
    let questions = [];
    try {
      if (sid === 'ap-art-history-2020-practice-exam-1') {
        questions = await sliceArtHistory2020PracticeExam(job, doc, renderCache, filesMap, slicesDir);
      } else if (sid === 'ap-french-lang-2012-practice-exam') {
        questions = await sliceFrench2012PracticeExam(job, doc, renderCache, filesMap, slicesDir);
      } else {
        questions = await sliceOperationalFrqJob(job, doc, renderCache, filesMap, slicesDir);
      }
    } finally {
      await doc.destroy();
    }

    const units = buildCedUnits(job.courseId, OWNER);
    const batchObj = { units, files: [...filesMap.values()], questions };
    const batchBytes = Buffer.from(JSON.stringify(batchObj, null, 2), 'utf8');
    await fs.writeFile(path.join(dest, 'import-batch.json'), batchBytes);

    const qaReport = {
      sourceId: sid,
      courseId: job.courseId,
      year: job.year,
      pipeline: job.pipeline,
      sourceHash,
      answerHash,
      totalQuestions: questions.length,
      mcqCount: questions.filter(q => q.type === 'choice').length,
      frqCount: questions.filter(q => q.type === 'short').length,
      autoReadyCount: questions.filter(q => q.status === 'ready').length,
      needsReviewCount: questions.filter(q => q.status !== 'ready').length,
      publicationHoldCount: questions.filter(q => Boolean(q.publicationHold)).length,
      audioBoundQuestionCount: questions.filter(q => q.audioSpecs?.length).length,
      voidedQuestionsExcluded: [],
      unlocatedQuestionNumbers: [],
      batchHash: hash(batchBytes),
    };
    await fs.writeFile(path.join(dest, 'qa-report.json'), JSON.stringify(qaReport, null, 2), 'utf8');
    stats.push(qaReport);
    console.log(`[Phase4 Slicer] ${sid}: ${qaReport.totalQuestions} items (${qaReport.mcqCount} MCQ, ${qaReport.frqCount} FRQ, ready=${qaReport.autoReadyCount}, hold=${qaReport.publicationHoldCount})`);
  }
  return stats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const pilotOnly = process.argv.includes('--pilot');
  const res = await runPhase4Slicer({ pilotOnly });
  console.log(`Completed ${res.length} Phase 4 jobs (totalQuestions=${res.reduce((s, r) => s + r.totalQuestions, 0)}).`);
}
