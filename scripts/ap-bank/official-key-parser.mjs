// Dual-path official AP Answer Key, Question Descriptors, AP Classroom Green Highlight, Grid Key, and Errata parser.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { createCanvas, DOMMatrix, ImageData, Path2D } from '@napi-rs/canvas';
import { subjectInfo } from '../../homework/subject-catalog.js';

globalThis.DOMMatrix ??= DOMMatrix;
globalThis.ImageData ??= ImageData;
globalThis.Path2D ??= Path2D;
const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');

const execFileAsync = promisify(execFile);
const PDFTOTEXT_BIN = existsSync('/opt/homebrew/bin/pdftotext') ? '/opt/homebrew/bin/pdftotext' : 'pdftotext';

export async function extractPdfPagesLayoutText(pdfPath) {
  const { stdout } = await execFileAsync(PDFTOTEXT_BIN, ['-layout', pdfPath, '-'], {
    timeout: 30000,
    maxBuffer: 32 * 1024 * 1024,
  });
  const rawPages = stdout.split('\x0c');
  if (rawPages.length > 1 && !rawPages.at(-1).trim()) rawPages.pop();
  return rawPages;
}

function normalizeAnswerToken(raw) {
  const s = String(raw || '').trim().toUpperCase();
  if (s === '*' || s === '—' || s === '-') return '*';
  const letters = [...new Set([...s.matchAll(/[A-E]/g)].map(m => m[0]))].sort();
  if (letters.length === 1) return letters[0];
  if (letters.length === 2) return `${letters[0]},${letters[1]}`;
  return '';
}

// Path 1: Parse "Answer Key for AP ... Question 1: B / Question 131: A, D", two-column "Question # / No.  Key / Answer",
// OR Official CB "Course Framework Alignment and Rationales" ("Question 1 ... (B) Correct.")
export function parseExplicitQuestionColonKeys(pagesText) {
  const keys = new Map();
  const voided = new Set();
  const keyPages = new Set();

  let inRationalesSection = false;
  let hasRationalesKeys = false;
  let currentRationaleQ = null;
  let currentRationalePage = null;

  for (let i = 0; i < pagesText.length; i++) {
    const pageNum = i + 1;
    const txt = pagesText[i];

    // Path 1B: Official CB Practice Exam "Course Framework Alignment and Rationales"
    if (/Course Framework Alignment and Rationales/i.test(txt)) {
      inRationalesSection = true;
    }
    if (
      inRationalesSection &&
      /Answer Key and Question Alignment|Free-Response Section|Scoring Guidelines for Free-Response/i.test(txt) &&
      !/Course Framework Alignment and Rationales/i.test(txt)
    ) {
      inRationalesSection = false;
      currentRationaleQ = null;
    }
    if (inRationalesSection) {
      for (const line of txt.split('\n')) {
        const qHdr = /^\s*Question\s+(\d{1,3})\s*$/.exec(line);
        if (qHdr) {
          currentRationaleQ = Number(qHdr[1]);
          currentRationalePage = pageNum;
          continue;
        }
        const optCorr = /^\s*\(([A-E])\)\s+Correct\b/.exec(line);
        if (optCorr && currentRationaleQ !== null) {
          const prev = currentRationalePage === pageNum || keys.has(currentRationaleQ) ? (keys.get(currentRationaleQ) || '') : '';
          const merged = prev ? normalizeAnswerToken(`${prev},${optCorr[1]}`) : optCorr[1];
          if (merged) {
            keys.set(currentRationaleQ, merged);
            keyPages.add(pageNum);
            hasRationalesKeys = true;
          }
        }
      }
    }

    if (!/Answer Key for AP|Multiple-Choice Answer Key|(?:^|\n)\s*Answer\s+Key\s*\n[\s\S]{0,140}\bAP\b/i.test(txt)) continue;

    let matchedColon = 0;
    for (const m of txt.matchAll(/\bQuestion\s*(\d{1,3})\s*:\s*([A-E](?:\s*[,/&|]\s*[A-E])?|[*—-])/gi)) {
      matchedColon++;
      const qNum = Number(m[1]);
      const val = normalizeAnswerToken(m[2]);
      if (!val) continue;
      keyPages.add(pageNum);
      if (val === '*') {
        voided.add(qNum);
        keys.set(qNum, '*');
      } else {
        keys.set(qNum, val);
      }
    }

    // Two-column CB Official Practice Exam format: "Question #  Key" or "No.  Answer" ("1  B   23  A", "14*  —", "131  A, D")
    if (matchedColon === 0 && /(?:Answer Key for AP|Multiple-Choice Answer Key)[\s\S]{0,220}(?:Question\s*#|No\.\s+Answer)/i.test(txt)) {
      for (const line of txt.split('\n')) {
        if (/Answer Key for AP|Practice Exam|Multiple-Choice Answer Key/i.test(line)) continue;
        for (const pm of line.matchAll(/(?:^|\s)(\d{1,3})(\*)?\s{1,}([A-E](?:\s*[,/&|]\s*[A-E])?|[*—-])(?=\s|$)/g)) {
          const qNum = Number(pm[1]);
          const norm = pm[2] ? '*' : normalizeAnswerToken(pm[3]);
          if (qNum >= 1 && qNum <= 145 && norm) {
            keyPages.add(pageNum);
            if (norm === '*') {
              voided.add(qNum);
              keys.set(qNum, '*');
            } else {
              keys.set(qNum, norm);
            }
          }
        }
      }
    }
  }
  return { keys, voided, keyPages: [...keyPages].sort((a, b) => a - b), fromRationales: hasRationalesKeys };
}

// Path 2: Parse "Question Descriptors and Performance Data" or "Answer Key and Question Alignment to Course Framework" table
// Format examples:
//   Pattern A: "  39   Basic Economic Concepts   D   73"
//   Pattern B: "  1   Unit 1   1.2   2.A   B"
//   Pattern C: "  1   B   1.C   SYI-1.A   Structure of Water..." or "134   B|D   4.2   4.2.4   P4 ..."
export function parseDescriptorAlignmentTable(pagesText) {
  const descriptors = new Map();
  const pagesUsed = new Set();

  for (let i = 0; i < pagesText.length; i++) {
    const pageNum = i + 1;
    const txt = pagesText[i];
    if (/Answer Key for AP/i.test(txt)) continue;
    if (
      !/Question\s+Topic\s+Sub-Topic\s+Answer\s+%\s*Correct|Question Descriptors|Question Alignment|Course Framework Alignment|Multiple-Choice\s+Answer\s+Skill|Multiple-\s+Answer\s+Enduring/i.test(txt)
    ) {
      continue;
    }
    if (/Course Framework Alignment and Rationales/i.test(txt)) continue;
    // Skip FRQ descriptor sections
    const lines = txt.split('\n');
    let inFrqSection = false;
    let lastPatternCQ = null;
    for (const line of lines) {
      if (/Free-Response Questions|Free-Response Section/i.test(line)) inFrqSection = true;
      if (/Multiple-Choice Questions|Multiple-Choice\s+Answer/i.test(line)) inFrqSection = false;
      if (inFrqSection) continue;

      // Pattern C: Answer in column 2 ("   1    B    1.C   SYI-1.A  Topic..." or "  1   C   Causation   CUL-1.0   2.2.I.B")
      const mCol2 = /^\s*(\d{1,3})\s{2,}([A-E](?:\s*[,/&|]\s*[A-E])?|\*)\s{2,}([1-9]\s*\.\s*[A-Z0-9]|(?:Causation|Contextualization|Comparison|Continuity\s+and\s+Change(?:\s+over\s+Time)?|Analyzing\s+(?:Historical\s+)?Evidence|Argumentation|Interpretation|Synthesis)\b)(.*)$/i.exec(line);
      if (mCol2) {
        const qNum = Number(mCol2[1]);
        const ans = normalizeAnswerToken(mCol2[2]);
        const col3 = mCol2[3].replace(/\s+/g, '');
        const rest = (mCol2[4] || '').replace(/(\d)\s+\.(\d)/g, '$1.$2').trim();
        if (ans) {
          const topicColonMatch = /\b([1-9]\d?\.\d{1,2})\s*:/.exec(rest);
          const skillMatch = /^[1-6]\.[A-Z]$/.test(col3) ? col3 : (/\bP([1-6])\b/.exec(rest)?.[1] || '');
          descriptors.set(qNum, {
            answer: ans,
            topicText: `${col3} ${rest}`.trim(),
            topicId: topicColonMatch ? topicColonMatch[1] : '',
            skill: skillMatch,
            page: pageNum,
          });
          pagesUsed.add(pageNum);
          lastPatternCQ = qNum;
        }
        continue;
      }

      // Continuation line of wrapped Topic / Learning Objective under Pattern C
      if (lastPatternCQ !== null && /^\s{16,}(\S.+)$/.test(line) && !/Multiple-Choice|Question|AP\s+.*\s+Practice\s+Exam/i.test(line)) {
        const prevDesc = descriptors.get(lastPatternCQ);
        if (prevDesc) {
          prevDesc.topicText = `${prevDesc.topicText} ${line.trim()}`.trim();
        }
        continue;
      }
      lastPatternCQ = null;

      // Pattern A: "   12     Topic text ...      C      64" or " 131  LO ...  A, D  57" or "  21   Topic text ...   *   —"
      const mPerf = /^\s*(\d{1,3})\s{2,}(.+?)\s{2,}([A-E](?:\s*[,/&|]\s*[A-E])?|\*)\s+(?:\d{1,3}%?|[-—*]+)\s*$/.exec(line);
      if (mPerf) {
        const qNum = Number(mPerf[1]);
        const topicDesc = mPerf[2].trim();
        const ans = normalizeAnswerToken(mPerf[3]);
        if (ans) {
          descriptors.set(qNum, { answer: ans, topicText: topicDesc, page: pageNum });
          pagesUsed.add(pageNum);
        }
        continue;
      }

      // Pattern B: Course Framework Alignment table (e.g., "  1   1.A   1.2 / FUN-1.A   B" or "131 ... A, D")
      const mAlign = /^\s*(\d{1,3})\s{2,}(.+?)\s{2,}([A-E](?:\s*[,/&|]\s*[A-E])?|\*)\s*$/.exec(line);
      if (mAlign && !/^Question\b/i.test(line)) {
        const qNum = Number(mAlign[1]);
        const mid = mAlign[2].trim();
        const ans = normalizeAnswerToken(mAlign[3]);
        if (!ans) continue;
        const topicMatch = /\b([1-9]\d?\.\d{1,2})\b/.exec(mid);
        const skillMatch = /\b([1-6](?:\.[A-D])?)\b/.exec(mid);
        descriptors.set(qNum, {
          answer: ans,
          topicText: mid,
          topicId: topicMatch ? topicMatch[1] : '',
          skill: skillMatch ? skillMatch[1] : '',
          page: pageNum,
        });
        pagesUsed.add(pageNum);
      }
    }
  }
  return { descriptors, descriptorPages: [...pagesUsed].sort((a, b) => a - b) };
}

// Path 2B: Official College Board AP Classroom Scoring Guide green highlight (#e2fce2) detector
export async function extractApClassroomGreenKeys(pdfPath, pagesText) {
  const sgPages = [];
  for (let i = 0; i < pagesText.length; i++) {
    const t = pagesText[i];
    if (/Scoring Guide/i.test(t) && !/Form I FRQ|Section II|Select a point value to view scoring criteria/i.test(t)) {
      sgPages.push(i + 1);
    }
  }
  if (!sgPages.length) return { keys: new Map(), keyPages: [] };

  const pdfBytes = await fs.readFile(pdfPath);
  const pdf = await getDocument({
    data: new Uint8Array(pdfBytes),
    useSystemFonts: true,
    isEvalSupported: false,
    disableFontFace: true,
  }).promise;

  const keys = new Map();
  const keyPages = new Set();
  let currentQ = null;
  let currentQPage = null;

  try {
    for (const pNum of sgPages) {
      const page = await pdf.getPage(pNum);
      const scale = 1.5;
      const base = page.getViewport({ scale: 1 });
      const vp = page.getViewport({ scale });
      const canvas = createCanvas(Math.ceil(vp.width), Math.ceil(vp.height));
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      const { data, info } = await sharp(canvas.toBuffer('image/png')).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const tc = await page.getTextContent();
      const items = tc.items
        .map(it => ({ str: it.str.trim(), x: it.transform[4], y: base.height - it.transform[5] }))
        .filter(it => it.str.length > 0)
        .sort((a, b) => (Math.abs(a.y - b.y) > 4 ? a.y - b.y : a.x - b.x));

      for (const it of items) {
        const mQ = /^(\d{1,3})\.(?:\s|$)/.exec(it.str);
        if (mQ && it.x < base.width * 0.18) {
          currentQ = Number(mQ[1]);
          currentQPage = pNum;
        }
        const mOpt = /^\(([A-E])\)(?:\s|$)/.exec(it.str);
        if (mOpt && currentQ !== null && it.x < base.width * 0.28) {
          const px = Math.round(it.x * scale);
          const py = Math.round(it.y * scale);
          let greenHits = 0;
          for (let dy = -12; dy <= 6; dy += 6) {
            for (let dx = -16; dx <= 200; dx += 8) {
              const sx = Math.max(0, Math.min(info.width - 1, px + dx));
              const sy = Math.max(0, Math.min(info.height - 1, py + dy));
              const off = (sy * info.width + sx) * 4;
              const r = data[off];
              const g = data[off + 1];
              const b = data[off + 2];
              if (g > 170 && g - r >= 14 && g - b >= 14) greenHits++;
            }
          }
          if (greenHits >= 8) {
            const prev = currentQPage === pNum ? keys.get(currentQ) : '';
            const merged = prev ? normalizeAnswerToken(`${prev},${mOpt[1]}`) : mOpt[1];
            if (merged) keys.set(currentQ, merged);
            keyPages.add(pNum);
          }
        }
      }
    }
  } finally {
    await pdf.destroy();
  }
  return { keys, keyPages: [...keyPages].sort((a, b) => a - b) };
}

// Path 3: Parse multi-column "Question Answer" tables, restarted subsection tables (3.1/3.2, 3.3/3.4), or 5-column grids
export function parseCompactGridKeys(pagesText, startSearchPage = 1, { courseId = '' } = {}) {
  const keys = new Map();
  const keyPages = new Set();
  const firstPageText = pagesText[0] || '';
  const startsWithBcOnly = /^\s*2\s+BC\s+ONLY/im.test(firstPageText);

  let prevPageWasKeyPage = false;
  for (let i = Math.max(0, startSearchPage - 1); i < pagesText.length; i++) {
    const pageNum = i + 1;
    const txt = pagesText[i];
    if (/(?:^|\n)\s*Contents\s*(?:\n|$)/.test(txt)) continue;
    const hasExplicitColonKeyList = (txt.match(/(?:^|\n)\s*\d{1,3}\s*[:：–-]\s*[A-E](?:\s*[,/&]\s*[A-E])?\s*(?:\n|$)/g) || []).length >= 5;
    const hasGrouped5KeyChunk = (txt.match(/\b\d{1,2}\s*[-–~]\s*\d{1,2}\s+[A-E]{4,6}\b/g) || []).length >= 3;
    const hasKeyHeader =
      hasExplicitColonKeyList ||
      hasGrouped5KeyChunk ||
      prevPageWasKeyPage && /^\s*\d{1,3}\s*[:：.\s–-]\s*[A-E](?:\s*[,/&]?\s*[A-E])?\s*$/m.test(txt) ||
      /Question\s+Answer|No\.\s+Answer|Answers?\s+(?:Key|to\s+Multiple|for\s+Multiple)|SECTION\s+I\s+ANSWER|(?:^|\n)\s*Answers?\s*(?:\n|$)|参考答案|选择题答案|真题答案/i.test(txt);
    if (!hasKeyHeader && pagesText.length > 5) {
      prevPageWasKeyPage = false;
      continue;
    }

    // Only harvest from pages that do NOT contain full MCQ stems "(A) ... (B) ..."
    if (/\([A-D]\)\s+\S+/.test(txt) && !hasKeyHeader) {
      prevPageWasKeyPage = false;
      continue;
    }
    prevPageWasKeyPage = true;

    // Check for single-line space-separated 40/45-letter sequence under "真题答案" (e.g. "2013年BC全套真题答案 C A C C ...")
    const seqMatch = /真题答案\s+([A-E](?:\s+[A-E]){34,54})\b/.exec(txt.replace(/\s+/g, ' '));
    if (seqMatch) {
      const letters = seqMatch[1].trim().split(/\s+/);
      letters.forEach((ltr, idx) => {
        keys.set(idx + 1, ltr);
        // For 45-question pre-2017 Calculus (1..28 + 76..92), also populate 76..92 if not colliding
        if ((courseId === 'calculus-ab' || courseId === 'calculus-bc') && letters.length === 45 && idx >= 28) {
          keys.set(76 + (idx - 28), ltr);
        }
      });
      keyPages.add(pageNum);
      continue;
    }

    const lines = txt.split('\n');
    let skipSubsection = false;
    let sectionOffset = 0;
    let localSectionKeys = new Map();

    const flushLocalSection = () => {
      if (!localSectionKeys.size) return;
      for (const [n, val] of [...localSectionKeys.entries()].sort((a, b) => a[0] - b[0])) {
        const eff = n + sectionOffset;
        if (!keys.has(eff)) {
          keys.set(eff, val);
          keyPages.add(pageNum);
        }
      }
      sectionOffset = Math.max(sectionOffset, ...keys.keys());
      localSectionKeys = new Map();
    };

    for (let li = 0; li < lines.length; li++) {
      const line = lines[li];
      const subHdr = /^\s*3\.([1-4])\s+(AB|BC)\s*:/i.exec(line);
      if (subHdr) {
        flushLocalSection();
        const subCourse = subHdr[2].toUpperCase();
        if (courseId === 'calculus-ab' && subCourse === 'BC') {
          skipSubsection = true;
        } else if (courseId === 'calculus-bc' && startsWithBcOnly && subCourse === 'AB') {
          skipSubsection = true;
        } else {
          skipSubsection = false;
        }
        continue;
      }
      if (skipSubsection) continue;

      // Grouped 5-letter chunks: "1-5 DBBAB 6-10 DBDAB ... 131.AC"
      for (const gm of line.matchAll(/\b(\d{1,3})\s*[-–—~]\s*(\d{1,3})\s+([A-E]{3,10})\b/g)) {
        const startN = Number(gm[1]);
        const endN = Number(gm[2]);
        const letters = gm[3];
        if (endN - startN + 1 === letters.length) {
          for (let k = 0; k < letters.length; k++) {
            localSectionKeys.set(startN + k, letters[k]);
          }
        }
      }
      // Multi-select compact pairs like "131.AC" or "132: B,D"
      for (const mm of line.matchAll(/\b(13[1-9])\s*[:：.．–-]?\s*([A-E])\s*[,/&]?\s*([A-E])\b/g)) {
        const norm = normalizeAnswerToken(`${mm[2]},${mm[3]}`);
        if (norm) localSectionKeys.set(Number(mm[1]), norm);
      }

      // Pairs on same line: "1   A    11   D", "1. E   2. E", "1–B   20 – A", "131 – A, C", or "589:C"
      const pairs = [...line.matchAll(/(?:^|\s)(\d{1,3})\s*(?:[:：.．–-]\s*|\s+)([A-E](?:\s*[,/&]\s*[A-E])?)(?=\s|$)/g)];
      if (pairs.length >= 2 || (hasKeyHeader && pairs.length === 1 && /^\s*\d{1,3}\s*(?:[:：.．–-]\s*|\s+)[A-E](?:\s*[,/&]\s*[A-E])?\s*$/.test(line))) {
        for (const pm of pairs) {
          const n = Number(pm[1]);
          const norm = normalizeAnswerToken(pm[2]);
          if (n >= 1 && n <= 999 && norm && !localSectionKeys.has(n)) {
            localSectionKeys.set(n, norm);
          }
        }
      }
      // Alternating row grid: line of numbers "6  7  8  9  10" followed by line of letters "C  A  E  C  B"
      const numsRow = line.trim().split(/\s+/);
      if (numsRow.length >= 4 && numsRow.every(tok => /^\d{1,3}$/.test(tok)) && li + 1 < lines.length) {
        const letsRow = lines[li + 1].trim().split(/\s+/);
        if (letsRow.length === numsRow.length && letsRow.every(tok => /^[A-E*]$/.test(tok))) {
          numsRow.forEach((nt, idx) => {
            localSectionKeys.set(Number(nt), letsRow[idx]);
          });
        }
      }
    }
    flushLocalSection();
  }
  return { keys, keyPages: [...keyPages].sort((a, b) => a - b) };
}

// Detect Errata / 答案更正 notes on tail pages
export function detectErrataNotes(pagesText) {
  const notes = [];
  for (let i = Math.max(0, pagesText.length - 5); i < pagesText.length; i++) {
    const txt = pagesText[i];
    if (/答案更正|纠正|这道题的答案|errata/i.test(txt)) {
      notes.push({ page: i + 1, excerpt: txt.replace(/\s+/g, ' ').trim().slice(0, 240) });
    }
  }
  return notes;
}

// Heuristic mapping from legacy CB Topic descriptor phrase -> modern Unit number (1..units)
const KEYWORD_TO_UNIT = {
  'calculus-ab': [
    [/limit|continuity|asymptote|intermediate value/i, 1],
    [/derivative.*definition|differentiability|power rule|product rule|quotient rule|tangent line/i, 2],
    [/chain rule|implicit|inverse/i, 3],
    [/related rates|motion|velocity|acceleration|linearization|l'hospital|indeterminate/i, 4],
    [/mean value|extrema|increasing|decreasing|concavity|inflection|optimization/i, 5],
    [/riemann|definite integral|fundamental theorem|antiderivative|substitution/i, 6],
    [/differential equation|slope field|separation of variables|exponential growth/i, 7],
    [/average value|area|volume|cross section|disc|washer|accumulation/i, 8],
  ],
  'calculus-bc': [
    [/parametric|polar|vector/i, 9],
    [/series|taylor|maclaurin|power series|convergence|lagrange|geometric|alternating|ratio test/i, 10],
    [/limit|continuity|asymptote|intermediate value/i, 1],
    [/derivative.*definition|differentiability|product rule|quotient rule|tangent/i, 2],
    [/chain rule|implicit|inverse/i, 3],
    [/related rates|motion|velocity|acceleration|linearization|l'hospital|indeterminate/i, 4],
    [/mean value|extrema|increasing|decreasing|concavity|inflection|optimization/i, 5],
    [/riemann|definite integral|fundamental theorem|antiderivative|substitution|by parts|partial fraction|improper/i, 6],
    [/differential equation|slope field|euler|logistic|separation of variables/i, 7],
    [/average value|area|volume|arc length|accumulation/i, 8],
  ],
  'statistics': [
    [/univariate|histogram|boxplot|stemplot|normal distribution|z-score|mean|median|iqr|standard deviation|exploring data/i, 1],
    [/bivariate|scatterplot|correlation|least-squares|regression|residual/i, 2],
    [/sampling|survey|experiment|observational|bias|random assignment|blocking|producing data/i, 3],
    [/probability|random variable|binomial|geometric|independent|expected value/i, 4],
    [/sampling distribution|central limit/i, 5],
    [/proportion|z-interval|z-test/i, 6],
    [/t-interval|t-test|mean|paired/i, 7],
    [/chi-square|goodness of fit|homogeneity|independence/i, 8],
    [/slope.*inference|regression.*inference/i, 9],
  ],
  'precalculus': [
    [/polynomial|rational|rate of change|end behavior|zeros/i, 1],
    [/exponential|logarithm|geometric sequence|semi-log/i, 2],
    [/trigonometric|sinusoidal|polar|radian|periodic|inverse trig/i, 3],
    [/parametric|vector|matrix|conic/i, 4],
  ],
  'chemistry': [
    [/photoelectron|pes|electron configuration|ionization energy|periodic trend|atomic|mass spec|moles?\b/i, 1],
    [/lewis|vsepr|hybridization|formal charge|ionic solid|alloy|bond energy|resonance/i, 2],
    [/intermolecular|hydrogen bond|london dispersion|dipole|ideal gas|vapor pressure|chromatography|beer/i, 3],
    [/net ionic|stoichiometr|titration.*redox|oxidation state|precipitat/i, 4],
    [/rate law|activation energy|reaction mechanism|half-life|catalyst|collision|kinetics/i, 5],
    [/enthalpy|calorimetr|hess|bond enthalp|endothermic|exothermic/i, 6],
    [/equilibrium|le chatelier|reaction quotient|\bk_?[cp]\b|\bk_?sp\b|solubility/i, 7],
    [/\bph\b|\bpka\b|buffer|acid|base|henderson|equivalence point/i, 8],
    [/entropy|gibbs|\bdg\b|free energy|galvanic|electrolytic|cell potential|faraday|nernst/i, 9],
  ],
  'biology': [
    [/water|hydrogen bond|macromolecule|protein|amino acid|nucleic acid|carbohydrate|lipid/i, 1],
    [/organelle|membrane|osmosis|water potential|diffusion|active transport|mitochondr|chloroplast/i, 2],
    [/enzyme|atp|photosynthesis|calvin|cellular respiration|glycolysis|fermentation|electron transport/i, 3],
    [/signal transduction|ligand|receptor|feedback|cell cycle|mitosis|checkpoint/i, 4],
    [/meiosis|mendel|pedigree|linked gene|punnett|chi-square.*genetic|allele/i, 5],
    [/dna replication|transcription|translation|operon|mutation|pcr|gel electrophoresis|plasmid|gene expression/i, 6],
    [/natural selection|hardy-weinberg|genetic drift|speciation|phylogen|cladogram|evolution/i, 7],
    [/ecosystem|trophic|food web|carrying capacity|logistic|population density|biodiversity|symbiosis/i, 8],
  ],
  'physics-1': [
    [/fluid|buoyan|archimedes|bernoulli|continuity equation|density.*pressure|hydrostatic/i, 8],
    [/simple harmonic|pendulum|spring.*period|oscillat/i, 7],
    [/angular momentum|rotational kinetic/i, 6],
    [/torque|rotational inertia|angular acceleration|equilibrium.*pivot/i, 5],
    [/momentum|impulse|collision|center of mass/i, 4],
    [/work|kinetic energy|potential energy|conservation of energy|power/i, 3],
    [/free-body|newton|friction|tension|centripetal|gravitation|normal force/i, 2],
    [/kinematic|velocity|acceleration|projectile|displacement/i, 1],
  ],
  'physics-2': [
    [/photoelectric|de broglie|nuclear|radioactive|half-life|photon|energy level|modern/i, 7],
    [/interference|diffraction|standing wave|doppler|sound|electromagnetic wave/i, 6],
    [/snell|refraction|reflection|lens|mirror|focal|ray diagram/i, 5],
    [/magnetic|flux|faraday|lenz|induced emf|solenoid/i, 4],
    [/resistor|circuit|kirchhoff|ohm|ammeter|voltmeter|rc circuit|capacitor.*circuit/i, 3],
    [/coulomb|electric field|electric potential|equipotential|point charge/i, 2],
    [/thermodynamic|ideal gas|pv diagram|entropy|heat|thermal|kinetic theory/i, 1],
  ],
  'physics-c-mech': [
    [/simple harmonic|gravitation|orbit|kepler|pendulum|oscillat/i, 7],
    [/angular momentum|rotational kinetic/i, 6],
    [/torque|moment of inertia|rotational|rolling/i, 5],
    [/momentum|impulse|collision|center of mass/i, 4],
    [/work|potential energy|kinetic energy|conservative force|power/i, 3],
    [/newton|friction|drag|terminal|circular motion|free-body/i, 2],
    [/kinematic|projectile|velocity|acceleration|position.*time/i, 1],
  ],
  'physics-c-em': [
    [/faraday|lenz|induct|\brl\b|induced emf|maxwell|magnetic flux/i, 5],
    [/biot-savart|ampere|magnetic field|lorentz|solenoid|force.*wire/i, 4],
    [/circuit|kirchhoff|resistor|\brc\b|power.*resistor|emf/i, 3],
    [/capacitor|dielectric|conductor/i, 2],
    [/gauss|coulomb|electric field|electric potential|dipole|charge distribution/i, 1],
  ],
  'csa': [
    [/\bextends\b|\bsuper\b|polymorph|subclass|superclass|inheritance/i, 9],
    [/recurs/i, 10],
    [/\[\]\[\]|2d array|two-dimensional/i, 8],
    [/arraylist/i, 7],
    [/\[\]|array\b/i, 6],
    [/constructor|private|accessor|mutator|\bclass\s+[A-Z]/i, 5],
    [/\bwhile\b|\bfor\s*\(/i, 4],
    [/\bif\s*\(|boolean|de morgan/i, 3],
    [/\.substring|\.indexOf|\.length\(|Math\.|String\b/i, 2],
    [/int\b|double\b|casting|arithmetic|mod\b|%/i, 1],
  ],
  'csp': [
    [/copyright|crowdsourc|digital divide|bias|privacy|phishing|encryption|cybersecurity/i, 5],
    [/internet|protocol|\bip\b|tcp|http|routing|fault-tolerant|parallel|distributed/i, 4],
    [/DISPLAY|PROCEDURE|REPEAT|list\[|binary search|heuristic|undecidable|efficiency|simulation/i, 3],
    [/binary|overflow|round-off|lossless|lossy|metadata|cleaning data|filtering/i, 2],
    [/collaboration|program specification|syntax error|logic error|testing/i, 1],
  ],
};

export function inferUnitAndTopic(courseId, descriptorInfo) {
  const info = subjectInfo(courseId);
  const maxUnits = info?.units || 1;
  if (descriptorInfo?.topicId) {
    const u = Number(descriptorInfo.topicId.split('.')[0]);
    if (u >= 1 && u <= maxUnits) {
      return { unitNumber: u, topicId: descriptorInfo.topicId, topicConfidence: 'official_ced_code' };
    }
  }
  const text = descriptorInfo?.topicText || '';
  if (text && KEYWORD_TO_UNIT[courseId]) {
    for (const [re, u] of KEYWORD_TO_UNIT[courseId]) {
      if (re.test(text) && u <= maxUnits) {
        return { unitNumber: u, topicId: `${u}.1`, topicConfidence: 'mapped_from_cb_descriptor' };
      }
    }
  }
  return { unitNumber: 1, topicId: '1.1', topicConfidence: 'default_unmapped_needs_classification' };
}

export async function extractAndVerifyAnswerKeys(pdfPath, { courseId } = {}) {
  const pagesText = await extractPdfPagesLayoutText(pdfPath);
  const path1 = parseExplicitQuestionColonKeys(pagesText);
  const path2 = parseDescriptorAlignmentTable(pagesText);
  const errata = detectErrataNotes(pagesText);

  const mergedKeys = new Map();
  const conflicts = [];
  const voidedQuestions = new Set(path1.voided);

  // Detect off-by-one row-shift in CB Practice Exam back summary table when per-question Official Rationales exist (e.g. CSP 2020 Practice Exam 1)
  let rawConflictCheck = 0;
  for (const [qNum, k1] of path1.keys.entries()) {
    const k2 = path2.descriptors.get(qNum)?.answer;
    if (k1 && k2 && k1 !== k2) rawConflictCheck++;
  }
  const summaryTableHasRowShiftBug =
    Boolean(path1.fromRationales) &&
    rawConflictCheck > 5 &&
    path2.descriptors.size !== path1.keys.size;

  // Cross-verify Path 1 vs Path 2 when both are present!
  const allNums = new Set([
    ...path1.keys.keys(),
    ...(summaryTableHasRowShiftBug ? [] : path2.descriptors.keys()),
  ]);
  for (const qNum of [...allNums].sort((a, b) => a - b)) {
    const k1 = path1.keys.get(qNum);
    const d2 = path2.descriptors.get(qNum);
    const k2 = d2?.answer;
    if (k1 && k2) {
      if (k1 !== k2) {
        if (summaryTableHasRowShiftBug) {
          // Trust verbatim per-question Official CB Rationale over shifted summary row!
          mergedKeys.set(qNum, {
            answer: k1 === '*' ? '' : k1,
            voided: k1 === '*',
            verifiedBy: 'cb_official_rationale',
            answerPages: path1.keyPages,
            descriptor: null,
          });
        } else {
          // Isolated genuine typo between CB Rationale and CB Summary Table (e.g. Bio 2020 Q39, CSP 2021 Q60):
          // Record conflict and hold single item for review while letting the remaining 59/69 dual-verified items pass!
          conflicts.push({ number: qNum, keyTableAnswer: k1, descriptorTableAnswer: k2 });
          mergedKeys.set(qNum, {
            answer: '',
            voided: false,
            verifiedBy: `conflict_between_cb_tables_${k1}_vs_${k2}`,
            answerPages: [...new Set([...path1.keyPages, d2.page])],
            descriptor: d2,
          });
        }
      } else {
        if (k1 === '*') voidedQuestions.add(qNum);
        mergedKeys.set(qNum, {
          answer: k1 === '*' ? '' : k1,
          voided: k1 === '*',
          verifiedBy: 'dual_cb_tables',
          answerPages: [...new Set([...path1.keyPages, d2.page])],
          descriptor: d2,
        });
      }
    } else if (k1) {
      if (k1 === '*') voidedQuestions.add(qNum);
      mergedKeys.set(qNum, {
        answer: k1 === '*' ? '' : k1,
        voided: k1 === '*',
        verifiedBy: 'cb_answer_key_table',
        answerPages: path1.keyPages,
        descriptor: null,
      });
    } else if (k2) {
      if (k2 === '*') voidedQuestions.add(qNum);
      mergedKeys.set(qNum, {
        answer: k2 === '*' ? '' : k2,
        voided: k2 === '*',
        verifiedBy: 'cb_descriptor_table',
        answerPages: [d2.page],
        descriptor: d2,
      });
    }
  }

  // Fallback Path 2B: AP Classroom Official Scoring Guide Green-Highlight extraction (#e2fce2)
  let apClassroomGreenCount = 0;
  if (mergedKeys.size === 0) {
    const green = await extractApClassroomGreenKeys(pdfPath, pagesText).catch(() => ({ keys: new Map(), keyPages: [] }));
    for (const [qNum, ans] of green.keys.entries()) {
      apClassroomGreenCount++;
      mergedKeys.set(qNum, {
        answer: ans,
        voided: false,
        verifiedBy: 'ap_classroom_official_green_highlight',
        answerPages: green.keyPages,
        descriptor: null,
      });
    }
  }

  // Fallback Path 3: Compact grid key table anywhere in the PDF
  let cbOfficialAnswersTableCount = 0;
  if (mergedKeys.size === 0) {
    const path3 = parseCompactGridKeys(pagesText, 1, { courseId });
    const fullTextJoin = pagesText.join('\n');
    const isOfficialCbAnswersTable =
      !errata.length &&
      /The College Board/i.test(fullTextJoin) &&
      /Answers to Multiple-Choice Questions/i.test(fullTextJoin);
    for (const [qNum, ans] of path3.keys.entries()) {
      if (isOfficialCbAnswersTable) cbOfficialAnswersTableCount++;
      mergedKeys.set(qNum, {
        answer: ans === '*' ? '' : ans,
        voided: ans === '*',
        verifiedBy: errata.length
          ? 'grid_key_with_errata_warning'
          : isOfficialCbAnswersTable
            ? 'cb_answer_key_table'
            : 'single_grid_key_needs_dual_solver',
        answerPages: path3.keyPages,
        descriptor: null,
      });
    }
  }

  const dualVerifiedCount = [...mergedKeys.values()].filter(v => v.verifiedBy === 'dual_cb_tables').length;
  return {
    totalPages: pagesText.length,
    pagesText,
    keys: mergedKeys,
    voidedQuestions: [...voidedQuestions].sort((a, b) => a - b),
    conflicts,
    errata,
    verificationSummary: {
      totalKeysFound: mergedKeys.size,
      dualTableVerifiedCount: dualVerifiedCount,
      apClassroomGreenVerifiedCount: apClassroomGreenCount,
      voidedCount: voidedQuestions.size,
      conflictCount: conflicts.length,
      hasErrata: errata.length > 0,
      provenanceLevel:
        conflicts.length > 0 && dualVerifiedCount === 0
          ? 'conflict_blocked'
          : dualVerifiedCount > 0 && !errata.length
            ? conflicts.length > 0
              ? 'level_a_dual_official_verified_with_isolated_conflict'
              : 'level_a_dual_official_verified'
            : (path1.keys.size > 0 || path2.descriptors.size > 0 || apClassroomGreenCount > 0 || cbOfficialAnswersTableCount > 0) && !errata.length
              ? 'level_a_single_official_table'
              : mergedKeys.size > 0
                ? 'level_b_grid_key_needs_blind_check'
                : 'level_c_no_embedded_key',
    },
  };
}
