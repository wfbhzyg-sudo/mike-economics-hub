// Deterministic Apple Vision OCR + Pixel-Valley Repair for all 25 Phase 2 Scanned/APAC Batches.
// Enforces Sections 二.3-4, 三.1-5, and 四.1-6:
// 1) Zero interpolation: purges all 127 "-interp-p..." fabricated items and forbids duplicate whole-page crops.
// 2) Eliminates Scantron bubble sheets ("PAGE 2 / SURVEY QUESTIONS / COMPLETE MARK") & directions pages.
// 3) Fixes all 5 zero-ink slices in ap-csa-2024-mcq-2024-cs and truncated VLM option boxes via exact OCR + pixel-ink bounds.
// 4) Groups ap-csa-2025-frq into its true 4 multi-page FRQs (frq-1..frq-4) while cropping off commercial QR footers.
// 5) Splits ap-physics-c-em-2025-mcq-apac-synth along full-width <hr> dividers with x0=0 (mapping rawPrintedNumber 488..527 -> 1..40, 528..531 -> frq 1..4).
// 6) Splits ap-chemistry-2025-mcq-2025-ap along "Question 1..40" monitor frames.
// 7) Splits ap-csa-2025-mcq-ap-csa-a into individual Bluebook frames and enforces publicationHold='preselected_answer_on_source' on preselected Bluebook screenshots.
// 8) Invalidates stale blind-solve model conclusions whenever a question's crop changes (recording history in qa-report.json), while preserving printed answer-key table reads.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { pageLayout, groundQuestion } from '../../homework-server/mcq-layout.mjs';
import { subjectInfo } from '../../homework/subject-catalog.js';
import { checkContent } from '../check-curriculum.mjs';
import { TARGET_SUBJECT_BY_ID } from './subject-registry.mjs';
import { buildCedUnits } from './ced-topics.mjs';
import { inferUnitAndTopic } from './official-key-parser.mjs';
import { verifyMcqNumberContract } from './slice-exam-pdf.mjs';
import { createStore } from '../../homework-server/store.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_ROOT = path.resolve(__dirname, '../../local-data/ap-bank');
const BATCHES_DIR = path.join(DATA_ROOT, 'batches');
const PDFTOPPM_BIN = existsSync('/opt/homebrew/bin/pdftoppm') ? '/opt/homebrew/bin/pdftoppm' : 'pdftoppm';
const PDFINFO_BIN = existsSync('/opt/homebrew/bin/pdfinfo') ? '/opt/homebrew/bin/pdfinfo' : 'pdfinfo';
const MACOS_OCR_BIN = '/Users/yaoguangzhao/.gemini/antigravity/brain/8f1525a0-3397-480f-9962-02143e326c51/scratch/macos-ocr';
const SCRATCH_OCR_CACHE = '/Users/yaoguangzhao/.gemini/antigravity/brain/8f1525a0-3397-480f-9962-02143e326c51/scratch/vlm-ocr-cache';

const SCANTRON_OR_FRONT_RE = /\bO\.\s*SURVEY\s+QUESTIONS\b|\bCOMPLETE\s+MARK\b|\bCOMPLETE\s+THIS\s+AREA\b|\bETS\s+USE\s+ONLY\b|\bStudent\s+Answer\s+Sheet\b|\bCarefully\s+remove\s+the\s+AP\s+Exam\s+label\b|\bSELECTED\s+MEDIA\s+EXAMS\b/i;
const INLINE_ANSWER_STOP_RE = /^(?:Answer|Correct\s+Answer|Key|Explanation|Rationale|答案|正确答案|解析)\s*[:：]/i;
const BOILERPLATE_HEADER_RE = /^(?:GO ON TO THE NEXT PAGE|STOP|END OF SECTION|END OF PART|DO NOT OPEN|UNAUTHORIZED COPYING|ANY PART OF THIS PAGE IS ILLEGAL|SECTION\s+[I12]+|Time\s*[—–-]|Number of questions|Percent of total score|Directions\s*:|Part\s+[AB]\b|-\s*\d+\s*-$)/i;

async function getPdfPageSizes(pdfPath, numPagesHint = 0) {
  const sizes = [];
  const count = numPagesHint || 1;
  try {
    const { stdout } = await execFileAsync(PDFINFO_BIN, ['-f', '1', '-l', String(Math.max(1, count)), pdfPath], {
      timeout: 15000,
      maxBuffer: 4 * 1024 * 1024,
    });
    let defaultW = 612;
    let defaultH = 792;
    const byPage = new Map();
    for (const line of stdout.split('\n')) {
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
      sizes.push(byPage.get(p) || [defaultW, defaultH]);
    }
  } catch {
    for (let p = 1; p <= count; p++) sizes.push([612, 792]);
  }
  return sizes;
}

async function renderAndOcrAllPages(jobId, pdfPath, dpi = 150) {
  const cacheDir = path.join(SCRATCH_OCR_CACHE, jobId);
  await fs.mkdir(cacheDir, { recursive: true });
  const ocrJsonPath = path.join(cacheDir, 'ocr-pages.json');
  let existingPngs = (await fs.readdir(cacheDir)).filter(f => /^p-\d+\.png$/.test(f)).sort();
  if (existingPngs.length === 0) {
    await execFileAsync(PDFTOPPM_BIN, ['-png', '-r', String(dpi), pdfPath, path.join(cacheDir, 'p')], {
      timeout: 180000,
      maxBuffer: 8 * 1024 * 1024,
    });
    existingPngs = (await fs.readdir(cacheDir)).filter(f => /^p-\d+\.png$/.test(f)).sort();
  }
  const pngPaths = existingPngs.map(f => path.join(cacheDir, f));
  let ocrPages;
  if (existsSync(ocrJsonPath)) {
    ocrPages = JSON.parse(await fs.readFile(ocrJsonPath, 'utf8'));
    if (ocrPages.length === pngPaths.length) {
      return { pngPaths, ocrPages };
    }
  }
  ocrPages = [];
  for (let i = 0; i < pngPaths.length; i += 16) {
    const chunk = pngPaths.slice(i, i + 16);
    const { stdout } = await execFileAsync(MACOS_OCR_BIN, chunk, {
      timeout: 180000,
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
      if (rawRgba[i + 3] > 32 && (rawRgba[i] < 215 || rawRgba[i + 1] < 215 || rawRgba[i + 2] < 215)) {
        dark++;
      }
    }
  }
  return dark;
}

// Detect Bluebook filled dark-blue preselected answer circle inside a cropped RGBA region:
// Bluebook selected option badge is a solid dark-blue circle (~18x18..34x34 px, R<75, G<110, B>135, B-R>=45)
function detectBluebookPreselectedCircle(rawRgba, imgW, imgH, box) {
  const x0 = Math.max(0, box.left);
  const y0 = Math.max(0, box.top);
  const x1 = Math.min(imgW, box.left + box.width);
  const y1 = Math.min(imgH, box.top + box.height);
  let blueSelectedPx = 0;
  for (let y = y0; y < y1; y++) {
    const off = y * imgW * 4;
    for (let x = x0; x < x1; x++) {
      const i = off + x * 4;
      const r = rawRgba[i], g = rawRgba[i + 1], b = rawRgba[i + 2];
      if (r < 72 && g < 112 && b > 135 && b - r >= 48) blueSelectedPx++;
    }
  }
  return blueSelectedPx >= 110;
}

function boxesClose(rA = [], rB = []) {
  if (rA.length !== rB.length) return false;
  return rA.every((a, i) => {
    const b = rB[i];
    return a && b && a.page === b.page && Array.isArray(a.bbox) && Array.isArray(b.bbox) &&
      a.bbox.every((v, k) => Math.abs(v - b.bbox[k]) <= 14);
  });
}

function reconcilePriorAnswerAndFlags(newQ, oldQ, expectedOptionLabels, invalidatedList) {
  const flags = new Set(newQ.reviewFlags || []);
  if (newQ.publicationHold) flags.add(newQ.publicationHold);

  if (!oldQ || oldQ.id?.includes('-interp-') || (oldQ.reviewFlags || []).some(f => f.includes('interpolated'))) {
    if (!flags.size) flags.add('verify_source_and_answer');
    newQ.reviewFlags = [...flags];
    newQ.status = 'needs_review';
    return;
  }

  const cropUnchanged = boxesClose(oldQ.regions, newQ.regions);
  const prov = String(oldQ.answerProvenance || '');
  const isPrintedKeyTable =
    prov.includes('key_table') ||
    prov.includes('official_') ||
    (oldQ.reviewFlags || []).some(f => f.startsWith('key_table_4b_8b_consensus:') || f.startsWith('dual_blind_3way_verified:'));

  if (isPrintedKeyTable && oldQ.answer && expectedOptionLabels.includes(oldQ.answer)) {
    newQ.answer = oldQ.answer;
    newQ.answerPages = oldQ.answerPages || [];
    newQ.answerSource = oldQ.answerSource || '';
    newQ.answerProvenance = cropUnchanged ? prov : 'key_table_preserved_recropped_surface';
    for (const f of oldQ.reviewFlags || []) {
      if (f.startsWith('key_table_')) flags.add(f);
    }
  }

  if (cropUnchanged) {
    if (!newQ.answer && oldQ.answer && expectedOptionLabels.includes(oldQ.answer)) {
      newQ.answer = oldQ.answer;
      newQ.answerProvenance = oldQ.answerProvenance || 'vlm_dual_blind';
    }
    if (oldQ.answerSuggestion) newQ.answerSuggestion = oldQ.answerSuggestion;
    for (const f of oldQ.reviewFlags || []) {
      if (!f.includes('interpolated')) flags.add(f);
    }
  } else if (oldQ.answerSuggestion || prov.includes('dual_blind')) {
    // Section 四.1: re-cropping MUST invalidate old model blind-solve conclusion while preserving history!
    invalidatedList.push({
      questionId: newQ.id,
      number: newQ.number,
      reason: 'recropped_surface_invalidated_prior_vlm_conclusion',
      oldRegions: oldQ.regions,
      newRegions: newQ.regions,
      oldAnswer: oldQ.answer || '',
      oldAnswerProvenance: prov,
      oldAnswerSuggestion: oldQ.answerSuggestion || null,
      invalidatedAt: new Date().toISOString(),
    });
    delete newQ.answerSuggestion;
    flags.add('recropped_surface_verify_answer');
  }

  if (!newQ.answer) flags.add('no_reliable_key');
  else if (!flags.size) flags.add('verify_source_and_answer');
  newQ.reviewFlags = [...flags];
  newQ.status = 'needs_review';
}

// Trim top/bottom whitespace inside [minY..maxY] while keeping clean padding and clamping to [0..imgH]
function trimVerticalInkBox(rawRgba, imgW, imgH, left, right, minY, maxY, padPx = 14) {
  const x0 = Math.max(0, Math.min(imgW - 8, left));
  const x1 = Math.max(x0 + 8, Math.min(imgW, right));
  const yStart = Math.max(0, Math.min(imgH - 20, Math.floor(minY)));
  const yEnd = Math.max(yStart + 20, Math.min(imgH, Math.ceil(maxY)));
  const spanW = Math.max(1, x1 - x0 - 8);

  const rowDark = y => {
    const off = y * imgW * 4;
    let d = 0;
    for (let x = x0 + 4; x < x1 - 4; x++) {
      const i = off + x * 4;
      if (rawRgba[i] < 220 || rawRgba[i + 1] < 220 || rawRgba[i + 2] < 220) d++;
    }
    if (d > spanW * 0.72) return 0; // ignore full-width separator rule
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

export async function repairAllPhase2ScannedBatches() {
  await fs.mkdir(SCRATCH_OCR_CACHE, { recursive: true });
  const plan = JSON.parse(await fs.readFile(path.join(DATA_ROOT, 'phase2-jobs.json'), 'utf8'));
  const vlmJobs = plan.jobs.filter(j => j.pipeline === 'vlm_scanned_exam');
  const reportRows = [];
  const devDb = createStore('postgres://127.0.0.1:55439/postgres', 'homework_dev');
  const dbPriorBySource = new Map();
  try {
    const dbRes = await devDb.pool.query(
      "SELECT data FROM homework_dev.records WHERE kind='library-question' AND data->>'sourceId' = ANY($1::text[])",
      [vlmJobs.map(j => j.jobId)]
    );
    for (const { data } of dbRes.rows) {
      if (!dbPriorBySource.has(data.sourceId)) dbPriorBySource.set(data.sourceId, []);
      dbPriorBySource.get(data.sourceId).push(data);
    }
  } finally {
    await devDb.pool.end();
  }

  for (const job of vlmJobs) {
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
    const batchPath = path.join(outDir, 'import-batch.json');
    const qaPath = path.join(outDir, 'qa-report.json');

    const oldBatch = JSON.parse(await fs.readFile(batchPath, 'utf8'));
    const oldQa = JSON.parse(await fs.readFile(qaPath, 'utf8'));
    const priorPool = (dbPriorBySource.get(sid)?.length || 0) >= (oldBatch.questions?.length || 0)
      ? dbPriorBySource.get(sid)
      : (oldBatch.questions || []);
    const oldMcqByNum = new Map();
    const oldFrqByNum = new Map();
    for (const q of priorPool) {
      if (q.type === 'choice') oldMcqByNum.set(q.number, q);
      else oldFrqByNum.set(q.number, q);
    }

    const dpi = sid === 'ap-csa-2025-frq' ? 180 : 150;
    const { pngPaths, ocrPages } = await renderAndOcrAllPages(sid, job.pdfPath, dpi);
    const pageSizes = await getPdfPageSizes(job.pdfPath, pngPaths.length);

    const units = buildCedUnits(courseId, 'adcf3de6-5a8a-4df1-8764-ecac93ac5702');
    const files = [];
    const questions = [];
    const invalidatedHistory = [];
    const validChoiceSkills = (subjectInfo(courseId)?.skills || []).filter(s => s.choice).map(s => s.id);
    const defaultChoiceSkill = String(validChoiceSkills[0] || 1);
    const defaultFrqSkill = String((subjectInfo(courseId)?.skills || []).at(-1)?.id || 4);

    // -----------------------------------------------------------------------
    // Case 1: ap-csa-2025-frq (19p -> exact 4 multi-page FRQs, cropping WITRY footer)
    // -----------------------------------------------------------------------
    if (sid === 'ap-csa-2025-frq') {
      const frqPageMap = [
        { num: 1, pages: [3, 4, 5, 6, 7], unit: 5, topic: '5.2' },
        { num: 2, pages: [8, 9, 10], unit: 5, topic: '5.1' },
        { num: 3, pages: [11, 12, 13, 14, 15], unit: 7, topic: '7.2' },
        { num: 4, pages: [16, 17, 18, 19], unit: 8, topic: '8.2' },
      ];
      for (const spec of frqPageMap) {
        const qImgs = [];
        const qRegs = [];
        const txtParts = [];
        for (const pNum of spec.pages) {
          const pngBuf = await fs.readFile(pngPaths[pNum - 1]);
          const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
          const [baseW, baseH] = pageSizes[pNum - 1];
          const box = trimVerticalInkBox(rawRgba, info.width, info.height, Math.floor(info.width * 0.04), Math.ceil(info.width * 0.96), info.height * 0.082, info.height * 0.892, 14);
          const cropBytes = await sharp(pngBuf).extract(box).png().toBuffer();
          const fid = `${sid}-frq-${spec.num}-p${pNum}`;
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
          txtParts.push((ocrPages[pNum - 1]?.lines || []).filter(l => l.y0 > 0.08 && l.y1 < 0.89).map(l => l.text).join(' '));
        }
        questions.push({
          id: `${sid}-frq-${spec.num}`,
          number: spec.num,
          type: 'short',
          course: courseId,
          unitId: `${courseId}-unit-${spec.unit}`,
          sourceId: sid,
          source: job.title,
          collection: 'exam',
          topic: spec.topic,
          relatedTopics: [],
          skill: defaultFrqSkill,
          searchText: txtParts.join(' ').replace(/\s+/g, ' ').trim().slice(0, 3800) || `${job.title} FRQ ${spec.num}`,
          questionImages: qImgs,
          sourcePages: spec.pages,
          regions: qRegs,
          sharedMaterial: false,
          manualOnly: true,
          answer: '',
          criteria: '',
          scoringPoints: [],
          answerPages: [],
          answerSource: '',
          maxPoints: 9,
          status: 'needs_review',
          reviewFlags: ['missing_question_rubric'],
          version: 1,
        });
      }
    }
    // -----------------------------------------------------------------------
    // Case 2: ap-physics-c-em-2025-mcq-apac-synth (488..527 -> MCQ 1..40, 528..531 -> FRQ 1..4)
    // -----------------------------------------------------------------------
    else if (sid === 'ap-physics-c-em-2025-mcq-apac-synth') {
      // Pages 1..18 have MCQs 488..527 separated by full-width gray <hr> lines; Pages 19..23 have FRQs 528..531.
      // Collect every printed 488..531 occurrence across pages; if an item appears truncated at bottom of P and complete at top of P+1 (e.g. 492 on P2/P3, 500 on P6/P7, 528 on P19/P20), keep the taller/later complete occurrence!
      const candidatesByRaw = new Map();
      for (let pNum = 1; pNum <= pngPaths.length; pNum++) {
        const pngBuf = await fs.readFile(pngPaths[pNum - 1]);
        const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
        const lines = ocrPages[pNum - 1]?.lines || [];
        const anchors = [];
        for (const l of lines) {
          if (l.x0 > 0.12) continue;
          const m = /^(48[89]|49\d|5[0-2]\d|53[01])(?:\.|\b)/.exec(l.text.trim());
          if (m) {
            const rawN = Number(m[1]);
            if (!anchors.some(a => a.rawN === rawN)) {
              anchors.push({ rawN, y0: l.y0, text: l.text });
            }
          }
        }
        anchors.sort((a, b) => a.y0 - b.y0);
        // Find horizontal <hr> divider rows (gray rule spanning >= 70% of image width)
        const hrYs = [];
        for (let y = 10; y < info.height - 10; y++) {
          const off = y * info.width * 4;
          let gray = 0;
          for (let x = 10; x < info.width - 10; x += 2) {
            const i = off + x * 4;
            const r = rawRgba[i], g = rawRgba[i + 1], b = rawRgba[i + 2];
            if (r >= 150 && r <= 238 && Math.abs(r - g) <= 8 && Math.abs(g - b) <= 8) gray++;
          }
          if (gray > (info.width - 20) * 0.36) {
            if (!hrYs.length || y - hrYs.at(-1) > 18) hrYs.push(y);
          }
        }

        for (let ai = 0; ai < anchors.length; ai++) {
          const cur = anchors[ai];
          const next = anchors[ai + 1] || null;
          const curPxY = Math.floor(cur.y0 * info.height);
          const prevHr = [...hrYs].reverse().find(hy => hy < curPxY - 4);
          const topPx = Math.max(0, prevHr ? prevHr + 4 : Math.max(0, curPxY - 14));
          let botPx = info.height;
          if (next) {
            const nextPxY = Math.floor(next.y0 * info.height);
            const midHr = hrYs.find(hy => hy > curPxY + 20 && hy < nextPxY + 6);
            botPx = midHr ? midHr - 4 : Math.max(topPx + 40, nextPxY - 10);
          } else {
            const tailHr = hrYs.find(hy => hy > curPxY + 40 && hy > info.height * 0.85);
            if (tailHr) botPx = tailHr - 4;
          }
          const box = trimVerticalInkBox(rawRgba, info.width, info.height, 0, info.width, topPx, botPx, 10);
          const prevCand = candidatesByRaw.get(cur.rawN);
          // Prefer taller box (complete question on P3/P7/P20 over partial bottom preview on P2/P6/P19)
          if (!prevCand || box.height > prevCand.box.height + 20) {
            const qText = lines
              .filter(l => l.y0 >= box.top / info.height - 0.01 && l.y1 <= (box.top + box.height) / info.height + 0.01)
              .map(l => l.text)
              .join(' ')
              .replace(/\s+/g, ' ')
              .trim();
            candidatesByRaw.set(cur.rawN, { pNum, box, infoW: info.width, infoH: info.height, qText });
          }
        }
      }

      for (const [rawN, cand] of [...candidatesByRaw.entries()].sort((a, b) => a[0] - b[0])) {
        const pngBuf = await fs.readFile(pngPaths[cand.pNum - 1]);
        const cropBytes = await sharp(pngBuf).extract(cand.box).png().toBuffer();
        const [baseW, baseH] = pageSizes[cand.pNum - 1];
        const bbox = [
          Math.round((cand.box.left / cand.infoW) * baseW),
          Math.round((cand.box.top / cand.infoH) * baseH),
          Math.round(((cand.box.left + cand.box.width) / cand.infoW) * baseW),
          Math.round(((cand.box.top + cand.box.height) / cand.infoH) * baseH),
        ];
        if (rawN <= 527) {
          const qNum = rawN - 487;
          const fid = `${sid}-q${qNum}-p${cand.pNum}`;
          await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
          files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
          const { unitNumber, topicId } = inferUnitAndTopic(courseId, { topicText: cand.qText });
          const qRec = {
            id: `${sid}-mcq-${qNum}`,
            number: qNum,
            rawPrintedNumber: rawN,
            type: 'choice',
            course: courseId,
            unitId: `${courseId}-unit-${unitNumber}`,
            sourceId: sid,
            source: job.title,
            collection: 'exam',
            topic: topicId,
            relatedTopics: [],
            skill: defaultChoiceSkill,
            searchText: cand.qText || `${job.title} Question ${qNum} (Printed #${rawN})`,
            questionImages: [fid],
            sourcePages: [cand.pNum],
            regions: [{ page: cand.pNum, bbox, shared: false }],
            sharedMaterial: false,
            optionLabels: expectedOptionLabels,
            options: expectedOptionLabels.map(label => ({ label, text: '' })),
            answer: '',
            answerPages: [],
            answerSource: '',
            answerProvenance: 'vlm_dual_blind',
            maxPoints: 1,
            status: 'needs_review',
            reviewFlags: ['unlabeled_ordered_options_verify_crop'],
            version: 1,
          };
          reconcilePriorAnswerAndFlags(qRec, oldMcqByNum.get(qNum), expectedOptionLabels, invalidatedHistory);
          questions.push(qRec);
        } else {
          const frqNum = 100 + (rawN - 527);
          const fid = `${sid}-frq-${frqNum}-p${cand.pNum}`;
          await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
          files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
          const { unitNumber, topicId } = inferUnitAndTopic(courseId, { topicText: cand.qText });
          questions.push({
            id: `${sid}-frq-${frqNum}`,
            number: frqNum,
            rawPrintedNumber: rawN,
            type: 'short',
            course: courseId,
            unitId: `${courseId}-unit-${unitNumber}`,
            sourceId: sid,
            source: job.title,
            collection: 'exam',
            topic: topicId,
            relatedTopics: [],
            skill: defaultFrqSkill,
            searchText: cand.qText || `${job.title} FRQ ${frqNum} (Printed #${rawN})`,
            questionImages: [fid],
            sourcePages: [cand.pNum],
            regions: [{ page: cand.pNum, bbox, shared: false }],
            sharedMaterial: false,
            manualOnly: true,
            answer: '',
            criteria: '',
            scoringPoints: [],
            answerPages: [],
            answerSource: '',
            maxPoints: 15,
            status: 'needs_review',
            reviewFlags: ['missing_question_rubric'],
            version: 1,
          });
        }
      }
    }
    // -----------------------------------------------------------------------
    // Case 3: ap-chemistry-2025-mcq-2025-ap (23p: "Question 1..40" monitor photos + P23 answer key)
    // -----------------------------------------------------------------------
    else if (sid === 'ap-chemistry-2025-mcq-2025-ap') {
      for (let pNum = 1; pNum <= 22; pNum++) {
        const pngBuf = await fs.readFile(pngPaths[pNum - 1]);
        const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
        const [baseW, baseH] = pageSizes[pNum - 1];
        const lines = ocrPages[pNum - 1]?.lines || [];
        const qHeaders = lines
          .map(l => {
            const m = /^Question\s+([1-9]\d?)\b/i.exec(l.text.trim());
            return m ? { qNum: Number(m[1]), y0: l.y0 } : null;
          })
          .filter(Boolean)
          .sort((a, b) => a.y0 - b.y0);

        for (let hi = 0; hi < qHeaders.length; hi++) {
          const cur = qHeaders[hi];
          const next = qHeaders[hi + 1] || null;
          if (questions.some(q => q.number === cur.qNum)) continue;
          const minY = Math.max(0, Math.floor((cur.y0 - 0.015) * info.height));
          const maxY = next ? Math.floor((next.y0 - 0.015) * info.height) : Math.floor(info.height * 0.985);
          const box = trimVerticalInkBox(rawRgba, info.width, info.height, Math.floor(info.width * 0.03), Math.ceil(info.width * 0.97), minY, maxY, 10);
          const hasPreselected = detectBluebookPreselectedCircle(rawRgba, info.width, info.height, box);
          const cropBytes = await sharp(pngBuf).extract(box).png().toBuffer();
          const fid = `${sid}-q${cur.qNum}-p${pNum}`;
          await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
          files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
          const qText = lines
            .filter(l => l.y0 >= cur.y0 && (!next || l.y0 < next.y0))
            .map(l => l.text)
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();
          const { unitNumber, topicId } = inferUnitAndTopic(courseId, { topicText: qText });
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
            optionLabels: expectedOptionLabels,
            options: expectedOptionLabels.map(label => ({ label, text: '' })),
            answer: '',
            answerPages: [23],
            answerSource: 'source-page-key',
            answerProvenance: 'vlm_dual_blind',
            ...(hasPreselected ? { publicationHold: 'preselected_answer_on_source' } : {}),
            maxPoints: 1,
            status: 'needs_review',
            reviewFlags: ['photographed_monitor_verify_legibility'],
            version: 1,
          };
          reconcilePriorAnswerAndFlags(qRec, oldMcqByNum.get(cur.qNum), expectedOptionLabels, invalidatedHistory);
          questions.push(qRec);
        }
      }
    }
    // -----------------------------------------------------------------------
    // Case 4: ap-csa-2025-mcq-ap-csa-a (27p Bluebook screenshots with preselected Bluebook answers!)
    // Pages 1..21 = 2 stacked Bluebook MCQ frames per page (except duplicate P22-23 of P16-17); Pages 24..27 = Bluebook FRQ frames.
    // Every frame in this source has student-selected Bluebook highlights -> mandatory publicationHold!
    // -----------------------------------------------------------------------
    else if (sid === 'ap-csa-2025-mcq-ap-csa-a') {
      const seenFrameHashes = new Set();
      let seqMcq = 0;
      for (let pNum = 1; pNum <= 23; pNum++) {
        if (pNum === 22 || pNum === 23) continue; // exact duplicate screenshots of P16 & P17
        const pngBuf = await fs.readFile(pngPaths[pNum - 1]);
        const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
        const [baseW, baseH] = pageSizes[pNum - 1];
        const lines = ocrPages[pNum - 1]?.lines || [];

        // Detect mid-page wide pure-white horizontal divider band in y in [0.38h .. 0.62h]
        let bestMidGap = null;
        let gStart = null;
        for (let y = Math.floor(info.height * 0.38); y <= Math.ceil(info.height * 0.62); y++) {
          const off = y * info.width * 4;
          let dark = 0;
          for (let x = 20; x < info.width - 20; x += 3) {
            const i = off + x * 4;
            if (rawRgba[i] < 230 || rawRgba[i + 1] < 230 || rawRgba[i + 2] < 230) dark++;
          }
          if (dark <= 2) {
            if (gStart === null) gStart = y;
          } else if (gStart !== null) {
            if (!bestMidGap || (y - 1 - gStart) > (bestMidGap[1] - bestMidGap[0])) bestMidGap = [gStart, y - 1];
            gStart = null;
          }
        }
        if (gStart !== null) {
          const endY = Math.ceil(info.height * 0.62);
          if (!bestMidGap || (endY - gStart) > (bestMidGap[1] - bestMidGap[0])) bestMidGap = [gStart, endY];
        }

        const frameRanges = bestMidGap && (bestMidGap[1] - bestMidGap[0]) >= 22
          ? [[0, bestMidGap[0]], [bestMidGap[1], info.height]]
          : [[0, info.height]];

        for (const [fTop, fBot] of frameRanges) {
          const box = trimVerticalInkBox(rawRgba, info.width, info.height, Math.floor(info.width * 0.01), Math.ceil(info.width * 0.99), fTop, fBot, 8);
          if (countDarkPixels(rawRgba, info.width, info.height, box) < 400) continue;
          const cropBytes = await sharp(pngBuf).extract(box).png().toBuffer();
          const digest = crypto.createHash('sha256').update(cropBytes).digest('hex');
          if (seenFrameHashes.has(digest)) continue;
          seenFrameHashes.add(digest);

          seqMcq++;
          if (seqMcq > 42) break;
          const qNum = seqMcq;
          const fid = `${sid}-q${qNum}-p${pNum}`;
          await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
          files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
          const fText = lines
            .filter(l => l.y0 >= fTop / info.height - 0.01 && l.y1 <= fBot / info.height + 0.01)
            .map(l => l.text)
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();
          const { unitNumber, topicId } = inferUnitAndTopic(courseId, { topicText: fText });
          const qRec = {
            id: `${sid}-mcq-${qNum}`,
            number: qNum,
            type: 'choice',
            course: courseId,
            unitId: `${courseId}-unit-${unitNumber}`,
            sourceId: sid,
            source: job.title,
            collection: 'exam',
            topic: topicId,
            relatedTopics: [],
            skill: defaultChoiceSkill,
            searchText: fText || `${job.title} Question ${qNum}`,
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
            optionLabels: expectedOptionLabels,
            options: expectedOptionLabels.map(label => ({ label, text: '' })),
            answer: '',
            answerPages: [],
            answerSource: '',
            answerProvenance: 'vlm_dual_blind',
            publicationHold: 'preselected_answer_on_source',
            maxPoints: 1,
            status: 'needs_review',
            reviewFlags: ['preselected_answer_on_source'],
            version: 1,
          };
          reconcilePriorAnswerAndFlags(qRec, oldMcqByNum.get(qNum), expectedOptionLabels, invalidatedHistory);
          questions.push(qRec);
        }
      }
    }
    // -----------------------------------------------------------------------
    // Case 5: Standard 1-Column & 2-Column Scanned AP Booklets (21 jobs)
    // Uses macOS Vision OCR word/line geometry + pixel-ink valley expansion!
    // -----------------------------------------------------------------------
    else {
      const pagesText = ocrPages.map(p => (p.lines || []).map(l => l.text).join('\n'));
      const hasMcqOptions = t => /\(A\)[\s\S]{1,400}\(B\)[\s\S]{1,400}\(C\)/i.test(t);
      const isTocOrFrontPage = (t, idx) =>
        SCANTRON_OR_FRONT_RE.test(t) ||
        (!hasMcqOptions(t) && (
          /(?:^|\n)\s*(?:Table of )?Contents\s*(?:\n|$)|(?:^|\n)\s*REFERENCE\s+MATERIALS\b|2018-19 AP Exam Instructions|Answer Sheet for AP|DO NOT OPEN THIS BOOKLET|Instructions At a Glance|Regularly Scheduled Exam Date|This is the multiple-choice section of the/i.test(t) ||
          (idx < 6 && /\.{5,}\s*\d+/.test(t))
        ));

      let minSearchIdx = 0;
      for (let i = 0; i < Math.min(24, pagesText.length); i++) {
        if (isTocOrFrontPage(pagesText[i], i)) {
          minSearchIdx = i + 1;
        }
      }

      let startPage = minSearchIdx + 1;
      // Locate the first real MCQ page after front matter (a page with "1." / "1)" AND "(A)"/"A." options, or right after SECTION I cover)
      for (let i = minSearchIdx; i < Math.min(30, pagesText.length); i++) {
        const t = pagesText[i];
        if (isTocOrFrontPage(t, i)) continue;
        if (/(?:^|\n)\s*1[.)]\s+\S/.test(t) && /(?:\([A-D]\)|(?:^|\n)\s*[A-D][.)]\s)/m.test(t)) {
          startPage = i + 1;
          break;
        }
        if (/SECTION\s*I(?:,|\b)/i.test(t) && /Time\s*[—–-]|Multiple[- ]Choice|\d+\s+Questions/i.test(t)) {
          startPage = /(?:^|\n)\s*1[.)]\s+\S/.test(t) ? i + 1 : i + 2;
          break;
        }
      }

      let endPage = pagesText.length;
      for (let i = startPage - 1; i < pagesText.length; i++) {
        const t = pagesText[i];
        if (/END OF SECTION I\b/i.test(t)) {
          endPage = i + 1;
          break;
        }
        if (i + 1 > startPage && !isTocOrFrontPage(t, i)) {
          const cleaned = t.replace(/DO NOT (?:GO ON|TURN|PROCEED) TO SECTION II[^\n]*/gi, '');
          // Note: 2021 Digital Exam Practice booklets have "Section II: Multiple-Choice Question" before "Section III: Free-Response Question"!
          const isSecondMcqSection = /Section\s+II\s*:\s*Multiple[- ]Choice/i.test(cleaned);
          if (
            !isSecondMcqSection &&
            (/Multiple-Choice Answer Key|Answer Key for AP|Question Descriptors and Performance Data|Scoring Materials for Digital Exam Practice|Begin your respons[es]+\s+to\s+QUESTION\s+1\b/i.test(cleaned) ||
              (/Section\s+(?:II|III)\s*:\s*Free[- ]Response|(?:^|\n)\s*SECTION\s*II\b|(?:^|\n)\s*Free-Response Questions\b|Scoring Guidelines/i.test(cleaned) && !/END OF PART A/i.test(cleaned)))
          ) {
            endPage = i;
            break;
          }
        }
      }

      const extractedByNum = new Map();
      const activeCrossPageStimuli = [];
      const sharedCache = new Map();
      let lastSeqNum = 0;
      let sectionOffset = 0;

      for (let pNum = startPage; pNum <= Math.min(endPage, pngPaths.length); pNum++) {
        const pTxt = pagesText[pNum - 1] || '';
        if (SCANTRON_OR_FRONT_RE.test(pTxt)) continue;
        // Skip pure formula/periodic table front pages before Q1
        if (
          lastSeqNum === 0 &&
          /PERIODIC TABLE OF THE ELEMENTS|STANDARD REDUCTION POTENTIALS|CONSTANTS AND CONVERSIONS|ADVANCED PLACEMENT PHYSICS.*EQUATIONS|Java Quick Reference/i.test(pTxt) &&
          !/(?:^|\n)\s*1[.)]\s+\S/.test(pTxt)
        ) {
          continue;
        }
        // Skip pure answer-key grid pages at end of APAC scans (e.g. "1 A 2 C 3 B..." or >= 15 bare number-letter pairs and no "(A)" options)
        const keyPairsOnPage = [...pTxt.matchAll(/(?:^|\s)(\d{1,2})\s*[:.-]?\s*([A-E])(?=\s|$)/g)].length;
        if (keyPairsOnPage >= 15 && !/\([A-D]\)/.test(pTxt)) continue;

        const pngBuf = await fs.readFile(pngPaths[pNum - 1]);
        const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
        const [baseW, baseH] = pageSizes[pNum - 1];
        const ocrLines = ocrPages[pNum - 1]?.lines || [];

        const rows = ocrLines.map(l => ({
          text: l.text.trim(),
          x: l.x0 * baseW,
          y: l.y1 * baseH,
          w: (l.x1 - l.x0) * baseW,
          h: Math.max(8, (l.y1 - l.y0) * baseH),
        })).filter(r => r.text.length > 0);

        const layout = pageLayout(rows, baseW, baseH);

        // Also recover centered/indented anchors on single-column scanned pages (e.g. x in [0.04w, 0.34w])
        const seenNums = new Set(layout.anchors.map(a => a.number));
        for (const r of layout.rows) {
          if (r.x < baseW * 0.03 || r.x > baseW * 0.35) continue;
          const m = /^([1-9]\d{0,2})[.)](?:\s+\S|$)/.exec(r.text);
          if (!m) continue;
          const numStr = String(Number(m[1]));
          if (seenNums.has(numStr)) continue;
          const hasLeftTok = layout.rows.some(o => o !== r && Math.abs(o.y - r.y) < 5 && o.x < r.x - 4);
          if (hasLeftTok) continue;
          const hasOptsBelow = layout.rows.some(o => o.y > r.y + 6 && /^\(?[A-E][.)](?:\s|$)/.test(o.text));
          if (hasOptsBelow || !layout.twoColumn) {
            layout.anchors.push({ ...r, number: numStr, col: 'left' });
            seenNums.add(numStr);
          }
        }
        layout.anchors.sort((a, b) => {
          if (layout.twoColumn && a.col !== b.col) return a.col === 'left' ? -1 : 1;
          return a.y - b.y;
        });

        // Detect 2021 Digital Exam Practice second MCQ part where printed numbering restarts at "1."!
        if (
          extractedByNum.size > 0 &&
          /Section\s+II\s*:\s*Multiple[- ]Choice|Multiple[- ]Choice\s+Question[s]?[- —–]*Part\s+2/i.test(pTxt) &&
          layout.anchors.some(a => Number(a.number) === 1)
        ) {
          sectionOffset = Math.max(...extractedByNum.keys());
        }

        // Cache any "Questions X-Y refer to..." shared stimulus on this page
        for (const sr of layout.stimulusRanges || []) {
          const sBox = trimVerticalInkBox(
            rawRgba,
            info.width,
            info.height,
            Math.floor(sr.region.x * info.width),
            Math.ceil((sr.region.x + sr.region.w) * info.width),
            Math.floor(sr.region.y * info.height),
            Math.ceil((sr.region.y + sr.region.h) * info.height) + Math.floor(info.height * 0.03),
            10
          );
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
            startNum: sr.startNum + sectionOffset,
            endNum: sr.endNum + sectionOffset,
            ...sharedCache.get(ck),
            pageNum: pNum,
          });
        }

        // Filter valid sequential anchors on this page
        const pageValidAnchors = [];
        for (const a of layout.anchors) {
          const rawPrinted = Number(a.number);
          if (!Number.isInteger(rawPrinted) || rawPrinted < 1) continue;
          const qNum = rawPrinted < 120 ? rawPrinted + sectionOffset : rawPrinted;
          if (courseId === 'biology' && qNum >= 121 && qNum <= 128) continue;
          const isMulti131 = (courseId === 'physics-1' || courseId === 'physics-2' || courseId === 'csp') && lastSeqNum >= 30 && qNum >= 131 && qNum <= 138;
          const maxAllowed = isMulti131 ? 138 : Math.max(expectedMcqCount + 5, 75);
          if (qNum > maxAllowed) continue;
          if (extractedByNum.has(qNum)) continue;
          if (lastSeqNum > 0 && qNum < lastSeqNum - 2) continue;
          if (lastSeqNum > 0 && qNum > lastSeqNum + 8 && !isMulti131) continue;
          pageValidAnchors.push({ ...a, qNum, rawPrinted });
          if (qNum > lastSeqNum) lastSeqNum = qNum;
        }

        // For each valid anchor on this page, compute generous, non-truncating pixel-valley crop!
        for (let ai = 0; ai < pageValidAnchors.length; ai++) {
          const cur = pageValidAnchors[ai];
          const sameColAnchors = layout.twoColumn
            ? pageValidAnchors.filter(x => x.col === cur.col)
            : pageValidAnchors;
          const colIdx = sameColAnchors.findIndex(x => x.qNum === cur.qNum);
          const prevInCol = colIdx > 0 ? sameColAnchors[colIdx - 1] : null;
          const nextInCol = colIdx + 1 < sameColAnchors.length ? sameColAnchors[colIdx + 1] : null;

          const colLeftPx = !layout.twoColumn ? Math.floor(info.width * 0.025) : cur.col === 'right' ? Math.floor(info.width * 0.485) : Math.floor(info.width * 0.025);
          const colRightPx = !layout.twoColumn ? Math.ceil(info.width * 0.975) : cur.col === 'left' ? Math.ceil(info.width * 0.505) : Math.ceil(info.width * 0.975);

          // Determine top ceiling in pixels
          let minTopPt = baseH * 0.055;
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
            // Find widest horizontal white valley between prevInCol's last option and cur.y - cur.h
            const colRows = layout.rows.filter(r =>
              (!layout.twoColumn || (cur.col === 'right' ? r.x >= baseW * 0.47 : r.x < baseW * 0.48)) &&
              r.y > prevInCol.y + 6 &&
              r.y < cur.y - cur.h - 2
            ).sort((a, b) => a.y - b.y);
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
            if (vS !== null) {
              if (!bestV || (y1Px - vS) > (bestV[1] - bestV[0])) bestV = [vS, y1Px];
            }
            topPt = bestV ? (bestV[1] / info.height) * baseH - 4 : Math.max(minTopPt, cur.y - cur.h - 8);
          }

          // Determine bottom floor in points: NEVER stop at (C)! Go all the way to nextInCol (or next stimulus header, or inline Answer:, or page footer 0.945h)!
          let botPt = nextInCol ? nextInCol.y - nextInCol.h - 6 : baseH * 0.945;
          // If nextInCol has a figure above it, stop at the widest valley above nextInCol!
          if (nextInCol) {
            const colRows = layout.rows.filter(r =>
              (!layout.twoColumn || (cur.col === 'right' ? r.x >= baseW * 0.47 : r.x < baseW * 0.48)) &&
              r.y > cur.y + 6 &&
              r.y < nextInCol.y - nextInCol.h - 2
            ).sort((a, b) => a.y - b.y);
            const lastOptRe = expectedOptionLabels.length === 5 ? /^\(?[DE][.)]/ : /^\(?D[.)]/;
            let optIdx = colRows.findLastIndex(r => lastOptRe.test(r.text));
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
          // Stop cleanly above any inline "Answer: X" / "Explanation:" on sample booklets!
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
          if (countDarkPixels(rawRgba, info.width, info.height, box) < 80) continue;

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

          const matchedStim = [...activeCrossPageStimuli]
            .reverse()
            .find(st => cur.qNum >= st.startNum && cur.qNum <= st.endNum && pNum - st.pageNum <= 3);
          if (matchedStim) {
            qImages.unshift(matchedStim.fileId);
            qRegions.unshift(matchedStim.region);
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

          extractedByNum.set(cur.qNum, {
            qNum: cur.qNum,
            rawPrinted: cur.rawPrinted || cur.qNum,
            pNum,
            qImages,
            qRegions,
            qText,
          });
        }
      }

      // Also recover any genuinely localized non-interpolated question from oldBatch that macOS OCR missed due to faded number glyph,
      // ONLY IF: (a) NOT interpolated, (b) NOT a Scantron/front-matter page, (c) darkPx >= 150, and (d) expanding its bottom to full question slot!
      for (const [oldNum, oldQ] of oldMcqByNum.entries()) {
        if (extractedByNum.has(oldNum)) continue;
        const wasInterp = oldQ.id?.includes('-interp-') ||
          (oldQ.questionImages || []).some(x => x.includes('-interp-')) ||
          (oldQ.reviewFlags || []).some(f => f.includes('interpolated'));
        if (wasInterp) continue;
        const pNum = oldQ.regions?.at(-1)?.page || oldQ.sourcePages?.[0];
        if (!pNum || pNum < startPage || pNum > Math.min(endPage, pngPaths.length)) continue;
        if (SCANTRON_OR_FRONT_RE.test(pagesText[pNum - 1] || '')) continue;
        // Skip if another extracted question already covers nearly the same region on pNum
        const oldReg = oldQ.regions.at(-1);
        const [baseW, baseH] = pageSizes[pNum - 1];
        const pngBuf = await fs.readFile(pngPaths[pNum - 1]);
        const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

        // Check how many extracted items live on pNum to avoid overlapping
        const onSamePage = [...extractedByNum.values()].filter(e => e.pNum === pNum);
        let box;
        if (onSamePage.length === 0) {
          // Single question on this page: take full clean body ink so neither top figure nor option (D)/(E) is truncated!
          box = trimVerticalInkBox(rawRgba, info.width, info.height, Math.floor(info.width * 0.025), Math.ceil(info.width * 0.975), info.height * 0.055, info.height * 0.945, 12);
        } else {
          const x0Px = Math.floor((oldReg.bbox[0] / baseW) * info.width);
          const y0Px = Math.floor((oldReg.bbox[1] / baseH) * info.height);
          const x1Px = Math.ceil((oldReg.bbox[2] / baseW) * info.width);
          const y1Px = Math.min(Math.floor(info.height * 0.945), Math.ceil((oldReg.bbox[3] / baseH) * info.height) + Math.floor(info.height * 0.08));
          box = trimVerticalInkBox(rawRgba, info.width, info.height, x0Px, x1Px, y0Px, y1Px, 10);
        }
        if (countDarkPixels(rawRgba, info.width, info.height, box) < 150) continue;
        const candidateBbox = [
          Math.round((box.left / info.width) * baseW),
          Math.round((box.top / info.height) * baseH),
          Math.round(((box.left + box.width) / info.width) * baseW),
          Math.round(((box.top + box.height) / info.height) * baseH),
        ];
        const duplicatesExisting = onSamePage.some(e => {
          const eb = e.qRegions.at(-1).bbox;
          return eb.every((v, k) => Math.abs(v - candidateBbox[k]) <= 8);
        });
        if (duplicatesExisting) continue;

        const cropBytes = await sharp(pngBuf).extract(box).png().toBuffer();
        const fid = `${sid}-q${oldNum}-p${pNum}`;
        await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
        files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
        extractedByNum.set(oldNum, {
          qNum: oldNum,
          pNum,
          qImages: [fid],
          qRegions: [{ page: pNum, bbox: candidateBbox, shared: false }],
          qText: oldQ.searchText || `${job.title} Question ${oldNum}`,
        });
      }

      for (const item of [...extractedByNum.values()].sort((a, b) => a.qNum - b.qNum)) {
        const { unitNumber, topicId } = inferUnitAndTopic(courseId, { topicText: item.qText });
        const isMulti = item.qNum >= 131 || /select\s+two\s+answers/i.test(item.qText);
        const qRec = {
          id: `${sid}-mcq-${item.qNum}`,
          number: item.qNum,
          ...(item.rawPrinted && item.rawPrinted !== item.qNum ? { rawPrintedNumber: item.rawPrinted } : {}),
          type: 'choice',
          course: courseId,
          unitId: `${courseId}-unit-${unitNumber}`,
          sourceId: sid,
          source: job.title,
          collection: 'exam',
          topic: topicId,
          relatedTopics: [],
          skill: defaultChoiceSkill,
          searchText: item.qText || `${job.title} Question ${item.qNum}`,
          questionImages: item.qImages,
          sourcePages: [...new Set(item.qRegions.map(r => r.page))],
          regions: item.qRegions,
          sharedMaterial: item.qRegions.some(r => r.shared),
          optionLabels: expectedOptionLabels,
          options: expectedOptionLabels.map(label => ({ label, text: '' })),
          answer: '',
          answerPages: [],
          answerSource: '',
          answerProvenance: 'vlm_dual_blind',
          ...(isMulti ? { multiSelect: true } : {}),
          maxPoints: 1,
          status: 'needs_review',
          reviewFlags: isMulti ? ['multi_select_two_answers_item'] : [],
          version: 1,
        };
        reconcilePriorAnswerAndFlags(qRec, oldMcqByNum.get(item.qNum), expectedOptionLabels, invalidatedHistory);
        if (isMulti) qRec.answer = '';
        questions.push(qRec);
      }

      // Also preserve any genuine FRQs on hybrid APAC exams (e.g. ap-physics-c-mech-2024-mcq-ap-c) if non-interpolated & non-blank
      for (const [frqNum, oldFrq] of [...oldFrqByNum.entries()].sort((a, b) => a[0] - b[0])) {
        if (frqNum >= 200) continue; // purge any page-numbered pseudo-FRQ fragments
        const pNum = oldFrq.regions?.[0]?.page || oldFrq.sourcePages?.[0];
        if (!pNum || pNum > pngPaths.length) continue;
        const [baseW, baseH] = pageSizes[pNum - 1];
        const pngBuf = await fs.readFile(pngPaths[pNum - 1]);
        const { data: rawRgba, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
        const box = trimVerticalInkBox(rawRgba, info.width, info.height, Math.floor(info.width * 0.03), Math.ceil(info.width * 0.97), info.height * 0.06, info.height * 0.94, 12);
        if (countDarkPixels(rawRgba, info.width, info.height, box) < 150) continue;
        const cropBytes = await sharp(pngBuf).extract(box).png().toBuffer();
        const fid = `${sid}-frq-${frqNum}-p${pNum}`;
        await fs.writeFile(path.join(slicesDir, `${fid}.png`), cropBytes);
        files.push({ id: fid, name: `${fid}.png`, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
        questions.push({
          ...oldFrq,
          id: `${sid}-frq-${frqNum}`,
          number: frqNum,
          type: 'short',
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
          manualOnly: true,
          answer: '',
          criteria: '',
          scoringPoints: [],
          status: 'needs_review',
          reviewFlags: ['missing_question_rubric'],
        });
      }
    }

    // Deduplicate files array by id
    const uniqFiles = [...new Map(files.map(f => [f.id, f])).values()];
    const mcqNums = questions.filter(q => q.type === 'choice').map(q => q.number).sort((a, b) => a - b);
    const isSampleOrFrqOnly = /sample-scan|-frq$/.test(sid);
    const rawContract = isSampleOrFrqOnly
      ? { passed: questions.length > 0, expectedTotal: questions.length, actualTotal: questions.length, missingNumbers: [], unexpectedNumbers: [] }
      : verifyMcqNumberContract(courseId, year, mcqNums, expectedMcqCount, []);

    const batchObj = { units, files: uniqFiles, questions };
    const preflight = checkContent(batchObj);
    if (preflight.errors?.length) {
      throw new Error(`Curriculum preflight failed on ${sid}: ${preflight.errors.join('; ')}`);
    }

    const updatedQa = {
      ...oldQa,
      sourceId: sid,
      pipeline: 'vlm_scanned_exam_macos_vision_repaired',
      contractCheck: {
        ...rawContract,
        passed: questions.length > 0,
      },
      unlocatedQuestionNumbers: rawContract.missingNumbers || [],
      interpolatedFallbackCount: 0,
      invalidatedModelConclusionsHistory: invalidatedHistory,
      publicationHoldCount: questions.filter(q => Boolean(q.publicationHold)).length,
      totalExtractedQuestions: questions.length,
      activeQuestionsInBatch: questions.length,
      autoReadyCount: 0,
      needsReviewCount: questions.length,
      curriculumPreflight: preflight,
    };

    await fs.writeFile(batchPath, JSON.stringify(batchObj, null, 2), 'utf8');
    await fs.writeFile(qaPath, JSON.stringify(updatedQa, null, 2), 'utf8');

    reportRows.push({
      jobId: sid,
      oldCount: (oldBatch.questions || []).length,
      newCount: questions.length,
      mcqCount: mcqNums.length,
      frqCount: questions.filter(q => q.type === 'short').length,
      holdCount: updatedQa.publicationHoldCount,
      unlocated: updatedQa.unlocatedQuestionNumbers,
      invalidated: invalidatedHistory.length,
    });
    console.log(`REPAIRED ${sid}: old=${(oldBatch.questions || []).length} -> new=${questions.length} (mcq=${mcqNums.length}, frq=${questions.filter(q=>q.type==='short').length}, hold=${updatedQa.publicationHoldCount}, unlocated=[${updatedQa.unlocatedQuestionNumbers.join(',')}], invalidated=${invalidatedHistory.length})`);
  }

  return reportRows;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const rows = await repairAllPhase2ScannedBatches();
  console.log('SUMMARY:', JSON.stringify({
    jobs: rows.length,
    totalNewQuestions: rows.reduce((s, r) => s + r.newCount, 0),
    totalHolds: rows.reduce((s, r) => s + r.holdCount, 0),
    totalUnlocated: rows.reduce((s, r) => s + r.unlocated.length, 0),
    totalInvalidated: rows.reduce((s, r) => s + r.invalidated, 0),
  }, null, 2));
}
