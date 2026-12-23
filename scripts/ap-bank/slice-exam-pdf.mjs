// Zero-Omission, Two-Column & Shared-Stimulus Aware AP Exam Slicer + Visual/Pixel QA Engine.
// Uses portal's built-in pdfjs-dist + @napi-rs/canvas + sharp + checkContent validator.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';
import { createCanvas, DOMMatrix, ImageData, Path2D } from '@napi-rs/canvas';
import { pageLayout, groundQuestion } from '../../homework-server/mcq-layout.mjs';
import { subjectInfo } from '../../homework/subject-catalog.js';
import { checkContent } from '../check-curriculum.mjs';
import { TARGET_SUBJECT_BY_ID } from './subject-registry.mjs';
import { buildCedUnits } from './ced-topics.mjs';
import { extractAndVerifyAnswerKeys, inferUnitAndTopic } from './official-key-parser.mjs';

globalThis.DOMMatrix ??= DOMMatrix;
globalThis.ImageData ??= ImageData;
globalThis.Path2D ??= Path2D;
const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');

const LOCAL_ANCHOR_RE = /^([1-9]\d{0,2})\.(?:\s+(?=[A-Za-z0-9"“‘(\[•∫∑√∆-])|$)/;
const LOCAL_STIM_RE = /\bQuestions?\s+(\d{1,3})\s*(?:[-–—]|to|through|and)\s*(\d{1,3})\b/i;

function mergeHorizontalLineSpans(rawRows, pageWidth) {
  const nonEmpty = rawRows
    .filter(r => r.text && r.text.trim().length > 0)
    .map(r => ({ ...r, text: r.text.trim() }));
  const lineBuckets = [];
  for (const item of nonEmpty) {
    let bucket = lineBuckets.find(b => Math.abs(b.y - item.y) <= 2.4);
    if (!bucket) {
      bucket = { y: item.y, items: [] };
      lineBuckets.push(bucket);
    }
    bucket.items.push(item);
  }

  const merged = [];
  for (const b of lineBuckets) {
    b.items.sort((a, c) => a.x - c.x);
    let cur = null;
    for (const it of b.items) {
      if (!cur) {
        cur = { ...it };
        continue;
      }
      const curEnd = cur.x + (cur.w || 0);
      const gap = it.x - curEnd;
      const crossesColumnGutter = curEnd < pageWidth * 0.465 && it.x >= pageWidth * 0.468;
      if (!crossesColumnGutter && /^[1-9]\d{0,2}\.$/.test(cur.text) && gap >= 0.6 && gap <= 22) {
        cur.text = `${cur.text} ${it.text}`;
        cur.w = Math.max(cur.w || 0, (it.x + (it.w || 0)) - cur.x);
        cur.h = Math.max(cur.h || 10, it.h || 10);
      } else if (!crossesColumnGutter && gap >= -2.5 && gap <= 2.4) {
        cur.text += it.text;
        cur.w = Math.max(cur.w || 0, (it.x + (it.w || 0)) - cur.x);
        cur.h = Math.max(cur.h || 10, it.h || 10);
      } else {
        merged.push(cur);
        cur = { ...it };
      }
    }
    if (cur) merged.push(cur);
  }
  return merged;
}

function enhanceDetectedPageLayout(rows, width, height) {
  const layout = pageLayout(rows, width, height);
  const content = layout.rows;

  // 1. Recover ALL valid right-column anchors (x in [0.47w, 0.59w]) that mcq-layout dropped either because:
  //    (a) left column had only a shared diagram/passage (cleanLeft.length === 0), OR
  //    (b) a left-column word near the center gutter (x in [0.43w, 0.48w], e.g. "of" at x=277) falsely triggered hasRightColTokenToLeft!
  const existingRightNums = new Set(layout.anchors.filter(a => a.col === 'right').map(a => a.number));
  const existingAllNums = new Set(layout.anchors.map(a => a.number));
  const recoveredRight = [];
  for (const r of content) {
    if (!(r.x >= width * 0.47 && r.x < width * 0.59)) continue;
    const trimmed = r.text.trim();
    const isBare = /^[1-9]\d{0,2}\.$/.test(trimmed);
    const m = isBare ? [null, trimmed.slice(0, -1)] : LOCAL_ANCHOR_RE.exec(trimmed);
    if (!m) continue;
    const num = String(Number(m[1]));
    if (existingRightNums.has(num) || existingAllNums.has(num)) continue;
    // True right-column left margin check: only reject if another RIGHT-column token sits to its left (x >= 0.50w)
    const hasTrueRightTokenToLeft = content.some(
      o => o !== r && Math.abs(o.y - r.y) < 4.5 && o.x >= width * 0.50 && o.x < r.x - 3
    );
    if (hasTrueRightTokenToLeft) continue;
    // Must not be the tail of a full-width single-column line spanning past the right-column start (x=0.515w)
    const onSameLineAsSpanningLeft = content.some(
      o => o !== r && Math.abs(o.y - r.y) < 4.5 && o.x < width * 0.42 && o.x + (o.w || 0) > width * 0.515
    );
    if (onSameLineAsSpanningLeft) continue;
    const hasRightOptionBelow = content.some(
      o => o.x >= width * 0.47 && o.y > r.y + 6 && o.y < height * 0.94 && /^\([A-E]\)/.test(o.text.trim())
    );
    if (!hasRightOptionBelow && isBare) continue;
    recoveredRight.push({ ...r, number: num, col: 'right' });
    existingRightNums.add(num);
    existingAllNums.add(num);
  }

  if (recoveredRight.length >= 1) {
    layout.twoColumn = true;
    layout.anchors = [...layout.anchors, ...recoveredRight];
    // Bind left-column "Questions X-Y" shared stimulus if present
    for (const r of content) {
      const sm = LOCAL_STIM_RE.exec(r.text);
      if (!sm || r.x >= width * 0.47) continue;
      const startNum = Number(sm[1]);
      const endNum = Number(sm[2]);
      if (startNum >= 1 && endNum >= startNum && !layout.stimulusRanges.some(sr => sr.startNum === startNum && sr.endNum === endNum)) {
        const leftStimRows = content.filter(cr => cr.x < width * 0.475 && cr.y >= height * 0.08 && cr.y <= height * 0.92);
        if (leftStimRows.length) {
          const topY = Math.max(0, Math.min(...leftStimRows.map(cr => cr.y - cr.h)) - 6);
          const botY = Math.min(height * 0.93, Math.max(...leftStimRows.map(cr => cr.y)) + 12);
          layout.stimulusRanges.push({
            startNum,
            endNum,
            col: 'left',
            region: { x: 0.035, y: topY / height, w: 0.455, h: Math.max(0.05, (botY - topY) / height), shared: true },
          });
        }
      }
    }
  }

  // 2. Recover centered/indented questions (x in [0.155w, 0.37w]) on BOTH pure single-column pages
  //    AND mixed-layout pages (where a full-width centered question sits above/below a two-column section, e.g. Physics 1 2015 P23 Q15, Chem 2015 P27 Q16)!
  for (const r of content) {
    if (!(r.x >= width * 0.155 && r.x < width * 0.37)) continue;
    const trimmed = r.text.trim();
    const m = /^[1-9]\d{0,2}\.$/.test(trimmed) ? [null, trimmed.slice(0, -1)] : LOCAL_ANCHOR_RE.exec(trimmed);
    if (!m) continue;
    const num = String(Number(m[1]));
    if (existingAllNums.has(num)) continue;
    const hasTokenToLeft = content.some(o => o !== r && Math.abs(o.y - r.y) < 4.5 && o.x < r.x - 3);
    if (hasTokenToLeft) continue;
    const optsBelow = content.filter(
      o => o.y > r.y + 6 && o.y < height * 0.94 && o.x >= r.x - 24 && o.x < width * 0.54 && /^\([A-E]\)/.test(o.text.trim())
    );
    if (optsBelow.length >= 2) {
      layout.anchors.push({ ...r, number: num, col: layout.twoColumn ? 'full' : 'left', fullWidthMixed: layout.twoColumn });
      existingAllNums.add(num);
    }
  }
  // Filter spurious indented bare-number graph ticks (e.g. y-axis "70." at x=94 when col margin is x=48, or "10." at x=350 when col margin is x=333)
  for (const colName of ['left', 'right']) {
    const inCol = layout.anchors.filter(a => a.col === colName && !a.fullWidthMixed);
    if (inCol.length >= 2) {
      const minX = Math.min(...inCol.map(a => a.x));
      const medNums = inCol.filter(a => a.x <= minX + 10).map(a => Number(a.number)).filter(Number.isFinite);
      if (medNums.length >= 1) {
        const lo = Math.min(...medNums) - 4;
        const hi = Math.max(...medNums) + 4;
        layout.anchors = layout.anchors.filter(a => {
          if (a.col !== colName || a.fullWidthMixed) return true;
          const isBare = /^[1-9]\d{0,2}[.)]?$/.test(a.text.trim());
          const n = Number(a.number);
          if (isBare && a.x > minX + 11 && (n < lo || n > hi)) return false;
          return true;
        });
      }
    }
  }

  // Preserve true reading order: on two-column pages, left column top-to-bottom BEFORE right column top-to-bottom
  // (while keeping fullWidthMixed items ordered by y relative to the columns above/below them).
  layout.anchors.sort((a, b) => {
    if (layout.twoColumn && !a.fullWidthMixed && !b.fullWidthMixed && a.col !== b.col) {
      return a.col === 'left' ? -1 : 1;
    }
    return a.y - b.y;
  });

  // 3. On mixed two-column pages, mark any bottom/top left-margin anchor whose stem or pre-equation spans across the center gutter
  //    (below all right-column content, e.g. Chem 2021 Q60, Chem 2022 Q36) as fullWidthMixed, and sort anchors in true question sequence!
  if (layout.twoColumn && layout.anchors.length >= 2) {
    const rightRows = content.filter(cr => cr.x >= width * 0.485 && cr.y < height * 0.91);
    const maxRightY = rightRows.length ? Math.max(...rightRows.map(cr => cr.y)) : 0;
    for (const a of layout.anchors) {
      if (a.col === 'left' && ((a.x + (a.w || 0) > width * 0.55) || (maxRightY > 0 && a.y > maxRightY + 18))) {
        a.fullWidthMixed = true;
      }
    }
    const nums = layout.anchors.map(a => Number(a.number));
    const allFinite = nums.every(n => Number.isFinite(n));
    if (allFinite) {
      const minN = Math.min(...nums);
      const maxN = Math.max(...nums);
      // When all anchors on the page belong to a tight question cluster (or 1..N + 131..138), process in true numeric order!
      if (maxN - minN <= 12 || maxN >= 131) {
        layout.anchors.sort((a, b) => Number(a.number) - Number(b.number));
      }
    }
  }

  return layout;
}

async function renderHighDpiPage(pdf, pageNumber, scale = 2.25) {
  const page = await pdf.getPage(pageNumber);
  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale });
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  const textContent = await page.getTextContent();
  const rawRows = textContent.items.map(x => ({
    text: x.str,
    x: x.transform[4],
    y: base.height - x.transform[5],
    w: x.width,
    h: x.height || 10,
  }));
  const rows = mergeHorizontalLineSpans(rawRows, base.width);
  const pngBuffer = canvas.toBuffer('image/png');
  return {
    pngBuffer,
    rows,
    layout: enhanceDetectedPageLayout(rows, base.width, base.height),
    width: canvas.width,
    height: canvas.height,
    baseWidth: base.width,
    baseHeight: base.height,
    scale,
  };
}

// Detect which pages of a full Practice Exam PDF belong to Section I (Multiple-Choice Questions)
export function detectMcqSectionPageRange(pagesText) {
  let minSearchIdx = 0;
  // Skip proctoring scripts and bubble sheets ("Student Answer Sheet" / "COMPLETE THIS AREA" / "Regularly Scheduled Exam Date")
  for (let i = 0; i < Math.min(20, pagesText.length); i++) {
    if (/Student Answer Sheet|COMPLETE THIS AREA|Regularly Scheduled Exam Date|(?:^|\n)\s*Contents\s*(?:\n|$)/.test(pagesText[i])) {
      minSearchIdx = i + 1;
    }
  }

  let startPage = minSearchIdx + 1;
  let endPage = pagesText.length;

  const isFrontMatterPage = t =>
    /(?:^|\n)\s*(?:Table\s+of\s+)?Contents\s*(?:\n|$)|Student Answer Sheet|AP Exam Instructions|Carefully remove the AP Exam label|COMPLETE THIS AREA|This is the multiple-choice section of the|\bAbout AP\b|\bExam Overview\b/i.test(
      t.replace(/Return to Table of Contents/gi, '')
    );

  // Find explicit Section I MCQ start (skipping cover, TOC, bubble sheet instructions & formula sheets)
  for (let i = minSearchIdx; i < pagesText.length; i++) {
    const t = pagesText[i];
    if (isFrontMatterPage(t)) continue;
    if (
      (/SECTION\s*I(?:,|\b)/i.test(t) && /Time\s*[—–-]|Part\s+A|Multiple[- ]Choice|\d+\s+Questions/i.test(t) && !/Section\s+I\s+Total\s+Time|Begin your respons[es]+\s+to\s+QUESTION/i.test(t)) ||
      /\b[12]\.1\s+Multiple\s+Choice\s+Questions/i.test(t)
    ) {
      startPage = /(?:^|\n)\s*(?:1\.\s+\S|Questions?\s+1\s*[-–—]\s*\d+)/i.test(t) ? i + 1 : i + 2;
      break;
    }
  }
  if (startPage <= minSearchIdx + 1) {
    for (let i = minSearchIdx; i < pagesText.length; i++) {
      if (isFrontMatterPage(pagesText[i])) continue;
      if (/(?:^|\n)\s*1\.\s+[A-Za-z0-9"“‘(∫∑√ÛÚ]/.test(pagesText[i])) {
        startPage = i + 1;
        break;
      }
    }
  }

  // Find where MCQ ends (check END OF SECTION I on current page FIRST before checking SECTION II!)
  for (let i = startPage - 1; i < pagesText.length; i++) {
    const t = pagesText[i];
    if (/END OF SECTION I\b/i.test(t)) {
      endPage = i + 1;
      break;
    }
    if (i + 1 > startPage) {
      const cleaned = t.replace(/DO NOT (?:GO ON|TURN|PROCEED) TO SECTION II[^\n]*/gi, '');
      if (
        /Multiple-Choice Answer Key|Answer Key for AP|SECTION\s*II(?:,|\b)|Part\s+B\s*:\s*Short-Answer\s+Questions|SECTION\s*I,\s*Part\s*B\b|Begin your respons[es]+\s+to\s+QUESTION\s+1\b|Free-Response Questions|Scoring Guide\s*\n?\s*20\d{2}|Question Descriptors and Performance Data/i.test(cleaned) &&
        !/END OF PART A/i.test(cleaned)
      ) {
        endPage = i;
        break;
      }
    }
  }

  return { startPage, endPage: Math.max(startPage, endPage) };
}

const BOILERPLATE_HEADER_RE = /^(?:GO ON TO THE NEXT PAGE|STOP|END OF SECTION|END OF PART|DO NOT OPEN|UNAUTHORIZED COPYING|ANY PART OF THIS PAGE IS ILLEGAL|SECTION\s+[I12]+|Time\s*[—–-]|Number of questions|Percent of total score|Directions\s*:|Part\s+[AB]\b|(?:[AB]\s*){6,}$|-\s*\d+\s*-$)/i;

// Pixel-aware Pre-Anchor Figure Inclusion & Post-Last-Option Whitespace Valley Refinement:
// 1) For i === 0 (first question in column/page), scans actual rendered pixels above cur.y (below headers/stimuli/continuations)
//    so tables, EPS diagrams with outlined fonts, and embedded raster graphs above Q1/Q3/Q6/Q8/Q12 are NEVER cut off!
// 2) For i > 0, scans actual pixel-ink horizontal whitespace valleys between prev's last option and cur's anchor so pure drawings,
//    chemical equations, or tables above cur attach to cur rather than prev!
function refineColumnQuestionBounds(anchorsInCol, colRows, pageWidth, pageHeight, optionCount = 4, pixelCtx = null) {
  const lastOptRe = optionCount === 4 ? /^\(D\)|\b\(D\)/ : /^\(E\)|\b\(E\)/;
  const anyOptRe = /^\([A-E]\)|\b\([A-E]\)/;
  const bounds = new Map();

  const rowDarkInCol = pixelCtx
    ? (yPt) => {
        const { rawRgba, imgW, imgH, colX0Norm, colX1Norm } = pixelCtx;
        const yPx = Math.max(0, Math.min(imgH - 1, Math.round((yPt / pageHeight) * imgH)));
        const x0 = Math.max(0, Math.floor(colX0Norm * imgW) + 4);
        const x1 = Math.min(imgW, Math.ceil(colX1Norm * imgW) - 4);
        const spanW = Math.max(1, x1 - x0);
        let dark = 0;
        const off = yPx * imgW * 4;
        for (let x = x0; x < x1; x++) {
          const idx = off + x * 4;
          if (rawRgba[idx] < 222 || rawRgba[idx + 1] < 222 || rawRgba[idx + 2] < 222) dark++;
        }
        // Ignore full-width thin header separator rules (> 65% solid span)
        if (dark > spanW * 0.65) return 0;
        return dark;
      }
    : null;

  for (let i = 0; i < anchorsInCol.length; i++) {
    const cur = anchorsInCol[i];
    const prev = i > 0 ? anchorsInCol[i - 1] : null;
    const next = i + 1 < anchorsInCol.length ? anchorsInCol[i + 1] : null;

    let topY = Math.max(pageHeight * 0.022, cur.y - (cur.h || 10) - 6);

    if (!prev && rowDarkInCol) {
      // First anchor in this column: find the lowest ceiling formed by running header, boilerplate directions,
      // shared stimulus range in this column, or cross-page continuation block at the top of this page.
      let ceilingPt = Math.max(Math.min(pageHeight * 0.056, Math.max(pageHeight * 0.022, cur.y - (cur.h || 10) - 10)), pixelCtx.minCeilingPt || 0);
      for (const r of colRows) {
        if (r.y < cur.y - (cur.h || 10) - 2 && BOILERPLATE_HEADER_RE.test(r.text.trim())) {
          ceilingPt = Math.max(ceilingPt, r.y + 8);
        }
      }
      if (Array.isArray(pixelCtx.stimulusRanges)) {
        for (const sr of pixelCtx.stimulusRanges) {
          if (sr.col === 'full' || sr.col === pixelCtx.col) {
            const srTop = sr.region.y * pageHeight;
            const srBot = (sr.region.y + sr.region.h) * pageHeight;
            if (srTop < cur.y) ceilingPt = Math.max(ceilingPt, srBot + 6);
          }
        }
      }
      const searchEndPt = Math.floor(cur.y - (cur.h || 10) - 3);
      const searchStartPt = Math.ceil(ceilingPt);
      if (searchEndPt > searchStartPt + 10) {
        let firstInkPt = null;
        for (let yPt = searchStartPt; yPt <= searchEndPt; yPt++) {
          if (rowDarkInCol(yPt) >= 3) {
            firstInkPt = yPt;
            break;
          }
        }
        if (firstInkPt !== null) {
          topY = Math.max(pageHeight * 0.022, firstInkPt - 8);
        }
      }
    } else if (prev) {
      const between = colRows
        .filter(r => r.y > prev.y + 4 && r.y < cur.y - (cur.h || 10) - 2)
        .sort((a, b) => a.y - b.y);
      let lastOptIdx = between.findLastIndex(r => lastOptRe.test(r.text.trim()));
      if (lastOptIdx < 0) lastOptIdx = between.findLastIndex(r => anyOptRe.test(r.text.trim()));

      if (rowDarkInCol) {
        // Advance past wrapped continuation lines of prev's last option (consecutive lines within <= 14pt)
        let optEndPt = lastOptIdx >= 0 ? between[lastOptIdx].y + 2 : prev.y + 20;
        if (lastOptIdx >= 0) {
          for (let k = lastOptIdx + 1; k < between.length; k++) {
            const gap = (between[k].y - (between[k].h || 10)) - between[k - 1].y;
            if (gap <= 12.5) optEndPt = Math.max(optEndPt, between[k].y + 2);
            else break;
          }
        }
        // Check if a shared stimulus header sits between prev and cur
        let stimFloorPt = cur.y - (cur.h || 10) - 2;
        if (Array.isArray(pixelCtx.stimulusRanges)) {
          for (const sr of pixelCtx.stimulusRanges) {
            if (sr.col === 'full' || sr.col === pixelCtx.col) {
              const srTop = sr.region.y * pageHeight;
              const srBot = (sr.region.y + sr.region.h) * pageHeight;
              if (srTop > prev.y && srBot < cur.y) {
                optEndPt = Math.max(optEndPt, srBot + 4);
              } else if (srTop > prev.y && srTop < cur.y) {
                stimFloorPt = Math.min(stimFloorPt, srTop - 4);
              }
            }
          }
        }
        const scanStart = Math.max(Math.ceil(prev.y + 14), Math.ceil(optEndPt));
        const scanEnd = Math.floor(stimFloorPt);
        if (scanEnd > scanStart + 10) {
          // Find all contiguous pure-white horizontal valleys (rowDarkInCol <= 1)
          const valleys = [];
          let vStart = null;
          for (let yPt = scanStart; yPt <= scanEnd; yPt++) {
            if (rowDarkInCol(yPt) <= 1) {
              if (vStart === null) vStart = yPt;
            } else if (vStart !== null) {
              valleys.push([vStart, yPt - 1]);
              vStart = null;
            }
          }
          if (vStart !== null) valleys.push([vStart, scanEnd]);

          // Pick the widest whitespace valley (>= 7pt)
          let bestValley = null;
          for (const v of valleys) {
            const h = v[1] - v[0] + 1;
            if (h >= 7 && (!bestValley || h > (bestValley[1] - bestValley[0] + 1))) {
              bestValley = v;
            }
          }
          if (bestValley) {
            const prevB = bounds.get(prev.number);
            if (prevB) prevB.bottomY = Math.min(prevB.bottomY, bestValley[0] + 4);
            // If ink exists below bestValley[1] before cur's anchor, attach that figure/table/equation to cur!
            let figInkPt = null;
            for (let yPt = bestValley[1] + 1; yPt <= scanEnd; yPt++) {
              if (rowDarkInCol(yPt) >= 3) {
                figInkPt = yPt;
                break;
              }
            }
            if (figInkPt !== null) {
              topY = Math.max(pageHeight * 0.045, figInkPt - 6);
            }
          }
        }
      } else if (lastOptIdx >= 0 && lastOptIdx < between.length - 1) {
        let bestGap = 0;
        let splitIdx = -1;
        for (let k = lastOptIdx; k < between.length - 1; k++) {
          const gap = (between[k + 1].y - between[k + 1].h) - between[k].y;
          if (gap > bestGap) {
            bestGap = gap;
            splitIdx = k + 1;
          }
        }
        if (bestGap >= 14 && splitIdx > lastOptIdx) {
          topY = Math.max(pageHeight * 0.045, between[splitIdx].y - between[splitIdx].h - 6);
        }
      }
    }

    let bottomY = next ? next.y - (next.h || 10) - 8 : pageHeight * 0.938;
    // Also stop before any "Questions X-Y refer to..." stimulus header belonging to subsequent questions!
    if (pixelCtx?.stimulusRanges) {
      for (const sr of pixelCtx.stimulusRanges) {
        if ((sr.col === 'full' || sr.col === pixelCtx.col) && sr.startNum > Number(cur.number)) {
          const srTop = sr.region.y * pageHeight;
          if (srTop > cur.y + 8) bottomY = Math.min(bottomY, srTop - 6);
        }
      }
    }
    bounds.set(cur.number, { topY, bottomY });
  }

  // Second pass: ensure prev.bottomY never overlaps next.topY!
  for (let i = 0; i < anchorsInCol.length - 1; i++) {
    const curB = bounds.get(anchorsInCol[i].number);
    const nextB = bounds.get(anchorsInCol[i + 1].number);
    if (curB.bottomY > nextB.topY - 3) {
      curB.bottomY = nextB.topY - 3;
    }
  }
  return bounds;
}

// Snap top/bottom pixel cut lines onto pure-white horizontal pixel valleys & measure 3px border ink collision!
async function cropAndInspectPixels(rawRgba, imgW, imgH, normRegion) {
  let left = Math.max(0, Math.floor(normRegion.x * imgW));
  let right = Math.min(imgW, Math.ceil((normRegion.x + normRegion.w) * imgW));
  let top = Math.max(0, Math.floor(normRegion.y * imgH));
  let bottom = Math.min(imgH, Math.ceil((normRegion.y + normRegion.h) * imgH));

  const rowDarkCount = y => {
    if (y < 0 || y >= imgH) return 0;
    let dark = 0;
    const rowOffset = y * imgW * 4;
    for (let x = left + 4; x < right - 4; x++) {
      const idx = rowOffset + x * 4;
      if (rawRgba[idx] < 225 || rawRgba[idx + 1] < 225 || rawRgba[idx + 2] < 225) dark++;
    }
    return dark;
  };

  const spanW = Math.max(1, right - left - 8);
  const isHorizontalRuleRow = y => rowDarkCount(y) > spanW * 0.62;

  // Trim full-width horizontal separator bars / black section banners near top & bottom edges
  for (let y = top; y < Math.min(bottom - 30, top + 36); y++) {
    if (isHorizontalRuleRow(y)) top = y + 6;
  }
  for (let y = bottom - 1; y >= Math.max(top + 30, bottom - 40); y--) {
    if (isHorizontalRuleRow(y)) bottom = y - 6;
  }

  // Snap top upward/downward within ±14px if top currently slices through dark ink
  if (rowDarkCount(top) > 0) {
    for (let dy = 1; dy <= 18; dy++) {
      if (top - dy >= 0 && rowDarkCount(top - dy) === 0 && !isHorizontalRuleRow(top - dy)) { top -= dy; break; }
      if (top + dy < bottom - 24 && rowDarkCount(top + dy) === 0) { top += dy; break; }
    }
  }
  // Snap bottom downward/upward within ±18px if bottom currently slices through dark ink
  if (rowDarkCount(bottom - 1) > 0) {
    for (let dy = 1; dy <= 22; dy++) {
      if (bottom + dy < imgH && rowDarkCount(bottom + dy) === 0 && !isHorizontalRuleRow(bottom + dy)) { bottom += dy; break; }
      if (bottom - dy > top + 24 && rowDarkCount(bottom - dy) === 0) { bottom -= dy; break; }
    }
  }

  // Trim trailing vast empty whitespace at the bottom (keep clean 16px padding below last non-rule ink row)
  let lastInkY = top + 24;
  for (let y = bottom - 1; y >= top + 24; y--) {
    if (rowDarkCount(y) > 1 && !isHorizontalRuleRow(y)) {
      lastInkY = y;
      break;
    }
  }
  bottom = Math.min(imgH, Math.min(bottom, lastInkY + 18));

  const width = Math.max(24, right - left);
  const height = Math.max(24, bottom - top);

  // Measure Edge-Ink Collision across 3px inner perimeter
  let borderPixels = 0;
  let borderDark = 0;
  const band = 3;
  for (let y = top; y < top + height; y++) {
    const isTopOrBottom = y < top + band || y >= top + height - band;
    for (let x = left; x < left + width; x++) {
      const isLeftOrRight = x < left + band || x >= left + width - band;
      if (!isTopOrBottom && !isLeftOrRight) continue;
      borderPixels++;
      const idx = (y * imgW + x) * 4;
      if (rawRgba[idx] < 210 || rawRgba[idx + 1] < 210 || rawRgba[idx + 2] < 210) borderDark++;
    }
  }
  const edgeInkRatio = borderPixels > 0 ? borderDark / borderPixels : 0;

  return {
    pixelBox: { left, top, width, height },
    normBox: { x: left / imgW, y: top / imgH, w: width / imgW, h: height / imgH },
    edgeInkRatio,
  };
}

// Validate Zero-Omission Question Number Set Contract (supports standard 1..N, pre-2020 Calculus 1..28+76..92 / 1..30+76..90, and Form I subsets matching keyCount)
export function verifyMcqNumberContract(courseId, year, extractedNumbers, expectedCount, voidedNumbers = [], { keyCount = 0, keyNumbers = [], numberRange = null } = {}) {
  const nums = [...new Set([...extractedNumbers.map(Number), ...voidedNumbers.map(Number)])].sort((a, b) => a - b);
  const standardExpected = Array.from({ length: expectedCount }, (_, i) => i + 1);

  const validSchedules = [standardExpected];
  if (numberRange && Array.isArray(numberRange) && numberRange.length === 2) {
    const [lo, hi] = numberRange;
    validSchedules.push(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i));
  }
  if (Array.isArray(keyNumbers) && keyNumbers.length >= 20) {
    validSchedules.push([...new Set(keyNumbers.map(Number))].sort((a, b) => a - b));
  }
  if (keyCount >= 20 && keyCount !== expectedCount) {
    validSchedules.push(Array.from({ length: keyCount }, (_, i) => i + 1));
  }
  if (courseId === 'calculus-ab' || courseId === 'calculus-bc') {
    // 2012-2016: 1..28 (No Calc) + 76..92 (Calc) = 45 questions
    validSchedules.push([...Array.from({ length: 28 }, (_, i) => i + 1), ...Array.from({ length: 17 }, (_, i) => 76 + i)]);
    // 2017-2019: 1..30 (No Calc) + 76..90 (Calc) = 45 questions
    validSchedules.push([...Array.from({ length: 30 }, (_, i) => i + 1), ...Array.from({ length: 15 }, (_, i) => 76 + i)]);
  }
  if (courseId === 'physics-1' || courseId === 'physics-2') {
    // 2015-2016: 1..35 (Single-select) + 131..135 (Multi-select) = 40 questions
    validSchedules.push([...Array.from({ length: 35 }, (_, i) => i + 1), ...Array.from({ length: 5 }, (_, i) => 131 + i)]);
    // 2014, 2017-2024: 1..45 (Single-select) + 131..135 (Multi-select) = 50 questions
    validSchedules.push([...Array.from({ length: 45 }, (_, i) => i + 1), ...Array.from({ length: 5 }, (_, i) => 131 + i)]);
    validSchedules.push(Array.from({ length: 50 }, (_, i) => i + 1));
    validSchedules.push(Array.from({ length: 40 }, (_, i) => i + 1));
  }
  if (courseId === 'csp') {
    // 2016-2020: 1..66 + 131..138 (or 1..74) = 74 questions
    validSchedules.push([...Array.from({ length: 66 }, (_, i) => i + 1), ...Array.from({ length: 8 }, (_, i) => 131 + i)]);
    validSchedules.push(Array.from({ length: 74 }, (_, i) => i + 1));
    // 2021+: 1..62 + 131..138 (or 1..70) = 70 questions
    validSchedules.push([...Array.from({ length: 62 }, (_, i) => i + 1), ...Array.from({ length: 8 }, (_, i) => 131 + i)]);
    validSchedules.push(Array.from({ length: 70 }, (_, i) => i + 1));
  }
  if (courseId === 'biology') {
    // 2013-2019: 1..63 (MCQ) (+6 grid-in 121..126 or omitted from 4-choice) -> allow 60, 63, or 69!
    validSchedules.push(Array.from({ length: 63 }, (_, i) => i + 1));
    validSchedules.push([...Array.from({ length: 63 }, (_, i) => i + 1), ...Array.from({ length: 6 }, (_, i) => 121 + i)]);
    validSchedules.push(Array.from({ length: 60 }, (_, i) => i + 1));
  }

  let bestSchedule = standardExpected;
  let bestMissing = standardExpected.filter(n => !nums.includes(n));
  for (const sched of validSchedules) {
    const missing = sched.filter(n => !nums.includes(n));
    const unexp = nums.filter(n => !sched.includes(n));
    if (missing.length + unexp.length < bestMissing.length + nums.filter(n => !bestSchedule.includes(n)).length) {
      bestMissing = missing;
      bestSchedule = sched;
    }
  }
  const unexpected = nums.filter(n => !bestSchedule.includes(n));
  const allKeyedPlusUnscoredBookletItems =
    bestMissing.length === 0 &&
    unexpected.length > 0 &&
    unexpected.length <= 2 &&
    Array.isArray(keyNumbers) &&
    keyNumbers.length >= 20 &&
    bestSchedule.length === keyNumbers.length;
  return {
    passed:
      (bestMissing.length === 0 && unexpected.length === 0 && nums.length === bestSchedule.length) ||
      allKeyedPlusUnscoredBookletItems,
    expectedTotal: allKeyedPlusUnscoredBookletItems ? nums.length : bestSchedule.length,
    actualTotal: nums.length,
    missingNumbers: bestMissing,
    unexpectedNumbers: allKeyedPlusUnscoredBookletItems ? [] : unexpected,
    scheduleType: allKeyedPlusUnscoredBookletItems
      ? 'all_keyed_plus_unscored_booklet_items'
      : bestSchedule.at(-1) >= 76 && bestSchedule.length === 45
        ? 'cb_scantron_split_numbering'
        : 'sequential_1_to_n',
  };
}

export async function sliceAndVerifyExamPdf({
  pdfPath,
  answerPdfPath = null,
  courseId,
  year,
  sourceId,
  sourceTitle,
  outDir,
  owner = 'system-ap-bank',
  questionNumberRange = null,
}) {
  const subjContract = TARGET_SUBJECT_BY_ID.get(courseId);
  if (!subjContract) throw new Error('未知目标学科：' + courseId);
  const expectedOptionLabels = subjContract.examContract.optionLabelsByYear(year);
  const expectedMcqCount = subjContract.examContract.mcqCountByYear
    ? subjContract.examContract.mcqCountByYear(year)
    : subjContract.examContract.mcqCount;

  await fs.mkdir(path.join(outDir, 'slices'), { recursive: true });

  // 1. Dual-path Answer Key & Descriptors extraction (from main PDF, or paired separate Answer Key / Scoring Guide PDF!)
  const keyAudit = await extractAndVerifyAnswerKeys(pdfPath, { courseId });
  if (answerPdfPath && keyAudit.keys.size === 0) {
    const sepAudit = await extractAndVerifyAnswerKeys(answerPdfPath, { courseId });
    for (const [k, v] of sepAudit.keys.entries()) {
      keyAudit.keys.set(k, { ...v, fromSeparateAnswerFile: true });
    }
    keyAudit.voidedQuestions = [...new Set([...keyAudit.voidedQuestions, ...sepAudit.voidedQuestions])].sort((a, b) => a - b);
    keyAudit.verificationSummary = sepAudit.verificationSummary;
  }
  const { startPage, endPage } = detectMcqSectionPageRange(keyAudit.pagesText);

  // 2. Open PDF with pdfjs-dist and slice pages [startPage .. endPage]
  const pdfBytes = await fs.readFile(pdfPath);
  const pdf = await getDocument({
    data: new Uint8Array(pdfBytes),
    useSystemFonts: true,
    isEvalSupported: false,
    disableFontFace: true,
  }).promise;

  const units = buildCedUnits(courseId, owner);
  const files = [];
  const questionsByNum = new Map();
  const sharedSliceCache = new Map();
  const activeCrossPageStimuli = [];

  try {
    let prevUnfinishedQuestion = null;
    let sectionNumberOffset = 0;
    let lastMonotonicSeqNum = 0;

    for (let pageNum = startPage; pageNum <= Math.min(endPage, pdf.numPages); pageNum++) {
      const pageTxt = keyAudit.pagesText[pageNum - 1] || '';
      const rendered = await renderHighDpiPage(pdf, pageNum, 2.25);
      const { data: rawRgba, info: rawInfo } = await sharp(rendered.pngBuffer)
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });

      const { layout } = rendered;
      let pageContinuationBottomPt = 0;
      let leftColExtraCeilingPt = 0;
      const isReprintedPassagePage = /The passage is reprinted for your use in answering the remaining questions/i.test(pageTxt);
      if (isReprintedPassagePage && layout.anchors.length === 0) {
        continue;
      }

      // Support LaTeX Form I compilations where subsection 1.2 / 2.2 restarts printed numbering at "1."!
      if (
        questionsByNum.size > 0 &&
        /\b[12]\.[2]\s+Multiple\s+Choice\s+Questions/i.test(pageTxt) &&
        layout.anchors.some(a => Number(a.number) === 1)
      ) {
        sectionNumberOffset = Math.max(...questionsByNum.keys());
      }

      // Expand any explicit "Questions X-Y refer to..." shared stimulus on this page with pixel ink (capturing raster/outlined figures)
      // and register it in activeCrossPageStimuli so continuation questions on pageNum+1 / pageNum+2 also receive it!
      for (const sr of layout.stimulusRanges || []) {
        const x0Px = Math.max(0, Math.floor(sr.region.x * rawInfo.width) + 4);
        const x1Px = Math.min(rawInfo.width, Math.ceil((sr.region.x + sr.region.w) * rawInfo.width) - 4);
        const spanW = Math.max(1, x1Px - x0Px);
        const firstRef = layout.anchors.find(a => Number(a.number) === sr.startNum && (sr.col === 'full' || a.col === sr.col));
        const maxBotPt = firstRef ? firstRef.y - (firstRef.h || 10) - 6 : rendered.baseHeight * 0.935;
        let lastStimInkPt = (sr.region.y + sr.region.h) * rendered.baseHeight;
        const scanFromPx = Math.max(0, Math.floor(sr.region.y * rawInfo.height));
        const scanToPx = Math.min(rawInfo.height - 1, Math.ceil((maxBotPt / rendered.baseHeight) * rawInfo.height));
        for (let yPx = scanToPx; yPx >= scanFromPx; yPx--) {
          const off = yPx * rawInfo.width * 4;
          let d = 0;
          for (let x = x0Px; x < x1Px; x++) {
            const idx = off + x * 4;
            if (rawRgba[idx] < 222 || rawRgba[idx + 1] < 222 || rawRgba[idx + 2] < 222) d++;
          }
          if (d >= 3 && d <= spanW * 0.65) {
            lastStimInkPt = Math.max(lastStimInkPt, (yPx / rawInfo.height) * rendered.baseHeight + 8);
            break;
          }
        }
        sr.region.h = Math.max(sr.region.h, Math.min(1 - sr.region.y, (Math.min(maxBotPt, lastStimInkPt) / rendered.baseHeight) - sr.region.y));
        const cacheKey = `p${pageNum}:${sr.region.x.toFixed(3)}:${sr.region.y.toFixed(3)}:${sr.region.w.toFixed(3)}:${sr.region.h.toFixed(3)}`;
        if (!sharedSliceCache.has(cacheKey)) {
          const refined = await cropAndInspectPixels(rawRgba, rawInfo.width, rawInfo.height, sr.region);
          const sliceId = `${sourceId}-shared-p${pageNum}-${crypto.createHash('md5').update(cacheKey).digest('hex').slice(0, 6)}`;
          const sliceFile = `${sliceId}.png`;
          const cropBytes = await sharp(rendered.pngBuffer).extract(refined.pixelBox).png().toBuffer();
          await fs.writeFile(path.join(outDir, 'slices', sliceFile), cropBytes);
          files.push({ id: sliceId, name: sliceFile, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
          const storedReg = {
            page: pageNum,
            bbox: [
              Math.round(refined.normBox.x * rendered.baseWidth),
              Math.round(refined.normBox.y * rendered.baseHeight),
              Math.round((refined.normBox.x + refined.normBox.w) * rendered.baseWidth),
              Math.round((refined.normBox.y + refined.normBox.h) * rendered.baseHeight),
            ],
            shared: true,
          };
          sharedSliceCache.set(cacheKey, { fileId: sliceId, region: storedReg });
        }
        const cachedStim = sharedSliceCache.get(cacheKey);
        activeCrossPageStimuli.push({
          startNum: sr.startNum + sectionNumberOffset,
          endNum: sr.endNum + sectionNumberOffset,
          fileId: cachedStim.fileId,
          region: cachedStim.region,
          pageNum,
        });
      }

      // Detect Part-2 overflow of a multi-page "Questions X-Y" stimulus (e.g. English Language passage footnotes on p23 left col,
      // or Human Geography / History "IMAGE 2" on top of p5 after "Questions 7-9 ... IMAGE 1" on p4 with 0 anchors on p4),
      // as well as reprinted footnote continuations following a "passage is reprinted" left-hand page!
      if (layout.anchors.length > 0 && !(layout.stimulusRanges?.length)) {
        const minPageQNum = Math.min(...layout.anchors.map(a => Number(a.number) + sectionNumberOffset).filter(Number.isFinite));
        const pendingStim = [...activeCrossPageStimuli]
          .reverse()
          .find(st => minPageQNum === st.startNum && pageNum === st.pageNum + 1 && !questionsByNum.has(st.startNum));
        const activeExistingStim = !pendingStim
          ? [...activeCrossPageStimuli].reverse().find(st => minPageQNum > st.startNum && minPageQNum <= st.endNum && pageNum - st.pageNum <= 8)
          : null;

        const startAnchor = layout.anchors.find(a => Number(a.number) + sectionNumberOffset === minPageQNum);
        if (pendingStim && startAnchor && startAnchor.y > rendered.baseHeight * 0.22) {
          const rightAnchorsAbove = layout.twoColumn
            ? layout.anchors.filter(a => a.col === 'right' && a.y < startAnchor.y - 18)
            : [];
          const part2Col = layout.twoColumn && startAnchor.col === 'left' && rightAnchorsAbove.length > 0 ? 'left' : 'full';
          const xNorm = part2Col === 'left' ? 0.035 : 0.045;
          const wNorm = part2Col === 'left' ? 0.455 : 0.91;
          const preRows = layout.rows.filter(r =>
            r.y > rendered.baseHeight * 0.055 &&
            r.y < startAnchor.y - (startAnchor.h || 10) - 8 &&
            !BOILERPLATE_HEADER_RE.test(r.text.trim()) &&
            (part2Col === 'full' || r.x < rendered.baseWidth * 0.48)
          );
          const hasNonOptionStim = preRows.length > 0 && !preRows.some(r => /^\([A-E]\)/.test(r.text.trim()));
          // Also check pixel ink above startAnchor (for pure raster IMAGE 2 without text rows above it)
          let topPt = hasNonOptionStim
            ? Math.max(rendered.baseHeight * 0.052, Math.min(...preRows.map(r => r.y - (r.h || 10))) - 6)
            : rendered.baseHeight * 0.06;
          const botPt = startAnchor.y - (startAnchor.h || 10) - 8;
          if (botPt > topPt + 24) {
            const rawReg = { x: xNorm, y: topPt / rendered.baseHeight, w: wNorm, h: (botPt - topPt) / rendered.baseHeight, shared: true };
            const refined = await cropAndInspectPixels(rawRgba, rawInfo.width, rawInfo.height, rawReg);
            if (refined.pixelBox.height >= 32) {
              const cacheKey = `p${pageNum}:part2:${rawReg.x.toFixed(3)}:${rawReg.y.toFixed(3)}:${rawReg.w.toFixed(3)}:${rawReg.h.toFixed(3)}`;
              const sliceId = `${sourceId}-shared-p${pageNum}-${crypto.createHash('md5').update(cacheKey).digest('hex').slice(0, 6)}`;
              const sliceFile = `${sliceId}.png`;
              const cropBytes = await sharp(rendered.pngBuffer).extract(refined.pixelBox).png().toBuffer();
              await fs.writeFile(path.join(outDir, 'slices', sliceFile), cropBytes);
              files.push({ id: sliceId, name: sliceFile, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
              const storedReg = {
                page: pageNum,
                bbox: [
                  Math.round(refined.normBox.x * rendered.baseWidth),
                  Math.round(refined.normBox.y * rendered.baseHeight),
                  Math.round((refined.normBox.x + refined.normBox.w) * rendered.baseWidth),
                  Math.round((refined.normBox.y + refined.normBox.h) * rendered.baseHeight),
                ],
                shared: true,
              };
              sharedSliceCache.set(cacheKey, { fileId: sliceId, region: storedReg });
              activeCrossPageStimuli.push({
                startNum: pendingStim.startNum,
                endNum: pendingStim.endNum,
                fileId: sliceId,
                region: storedReg,
                pageNum,
              });
              if (part2Col === 'left') leftColExtraCeilingPt = Math.max(leftColExtraCeilingPt, botPt + 4);
              else pageContinuationBottomPt = Math.max(pageContinuationBottomPt, botPt + 4);
            }
          }
        } else if (
          activeExistingStim &&
          startAnchor &&
          startAnchor.y > rendered.baseHeight * 0.24 &&
          !prevUnfinishedQuestion &&
          /The passage is reprinted for your use/i.test(keyAudit.pagesText[pageNum - 2] || '')
        ) {
          // Reprinted passage footnote overflow above the first question on the facing page: exclude from question crop since original passage+notes are already attached!
          const botPt = startAnchor.y - (startAnchor.h || 10) - 6;
          if (layout.twoColumn && startAnchor.col === 'left') leftColExtraCeilingPt = Math.max(leftColExtraCeilingPt, botPt);
          else pageContinuationBottomPt = Math.max(pageContinuationBottomPt, botPt);
        }
      }

      // Check top-of-page continuation if previous page's last question had < expected options!
      if (prevUnfinishedQuestion && layout.anchors.length > 0) {
        const firstAnchor = layout.anchors[0];
        if (firstAnchor.y > rendered.baseHeight * 0.17) {
          const preRows = layout.rows.filter(r => r.y < firstAnchor.y - firstAnchor.h - 10 && !/SECTION\s+I|GO ON TO/i.test(r.text));
          if (preRows.some(r => /\([B-E]\)/.test(r.text))) {
            const contGrounded = groundQuestion(prevUnfinishedQuestion.rawQ, layout, pageNum, { continuation: true });
            const contReg = contGrounded.regions.at(-1);
            if (contReg && contReg.page === pageNum) {
              const refined = await cropAndInspectPixels(rawRgba, rawInfo.width, rawInfo.height, contReg);
              pageContinuationBottomPt = Math.max(pageContinuationBottomPt, (refined.normBox.y + refined.normBox.h) * rendered.baseHeight + 6);
              const sliceId = `${sourceId}-q${prevUnfinishedQuestion.number}-cont-p${pageNum}`;
              const sliceFile = `${sliceId}.png`;
              const cropBytes = await sharp(rendered.pngBuffer).extract(refined.pixelBox).png().toBuffer();
              await fs.writeFile(path.join(outDir, 'slices', sliceFile), cropBytes);
              files.push({ id: sliceId, name: sliceFile, mime: 'image/png', size: cropBytes.length, purpose: 'question' });
              prevUnfinishedQuestion.record.questionImages.push(sliceId);
              prevUnfinishedQuestion.record.sourcePages.push(pageNum);
              prevUnfinishedQuestion.record.regions.push({
                page: pageNum,
                bbox: [
                  Math.round(refined.normBox.x * rendered.baseWidth),
                  Math.round(refined.normBox.y * rendered.baseHeight),
                  Math.round((refined.normBox.x + refined.normBox.w) * rendered.baseWidth),
                  Math.round((refined.normBox.y + refined.normBox.h) * rendered.baseHeight),
                ],
                shared: false,
              });
              for (const m of preRows.map(r => r.text).join(' ').matchAll(/\(([A-E])\)/g)) {
                prevUnfinishedQuestion.visibleOptions.add(m[1]);
              }
              prevUnfinishedQuestion.maxEdgeInk = Math.max(prevUnfinishedQuestion.maxEdgeInk, refined.edgeInkRatio);
            }
          }
        }
        prevUnfinishedQuestion = null;
      }

      // Compute refined column bounds with pixel-ink pre-anchor figure inclusion & post-last-option valley detection
      const colRefinedBounds = new Map();
      if (layout.twoColumn) {
        const topFullStimBotPt = (layout.stimulusRanges || [])
          .filter(sr => sr.col === 'full')
          .reduce((mx, sr) => Math.max(mx, (sr.region.y + sr.region.h) * rendered.baseHeight + 6), 0);
        for (const col of ['left', 'right']) {
          const colAnchors = layout.anchors.filter(a => a.col === col && !a.fullWidthMixed);
          const colRows = col === 'right'
            ? layout.rows.filter(r => r.x >= rendered.baseWidth * 0.47)
            : layout.rows.filter(r => r.x < rendered.baseWidth * 0.48);
          const colX0Norm = col === 'right' ? 0.49 : 0.035;
          const colX1Norm = col === 'right' ? 0.965 : 0.49;
          const minCeilingPt = Math.max(topFullStimBotPt, col === 'left' ? Math.max(pageContinuationBottomPt, leftColExtraCeilingPt) : 0);
          for (const [num, b] of refineColumnQuestionBounds(
            colAnchors,
            colRows,
            rendered.baseWidth,
            rendered.baseHeight,
            expectedOptionLabels.length,
            { rawRgba, imgW: rawInfo.width, imgH: rawInfo.height, col, colX0Norm, colX1Norm, minCeilingPt, stimulusRanges: layout.stimulusRanges }
          )) {
            colRefinedBounds.set(num, b);
          }
        }
      } else {
        for (const [num, b] of refineColumnQuestionBounds(
          layout.anchors,
          layout.rows,
          rendered.baseWidth,
          rendered.baseHeight,
          expectedOptionLabels.length,
          { rawRgba, imgW: rawInfo.width, imgH: rawInfo.height, col: 'full', colX0Norm: 0.045, colX1Norm: 0.955, minCeilingPt: pageContinuationBottomPt, stimulusRanges: layout.stimulusRanges }
        )) {
          colRefinedBounds.set(num, b);
        }
      }

      for (const anchor of layout.anchors) {
        const rawQNum = Number(anchor.number);
        if (!Number.isFinite(rawQNum) || rawQNum < 1) continue;
        const qNum = rawQNum + sectionNumberOffset;

        // Monotonic sequence guard: eliminates wrapped sentence-ending numbers (e.g. "13." or "85." on Page 3)
        // while allowing pre-2020 Calculus Part B jump (28/30 -> 76), Physics/CSP multi-select jump (-> 131), and Bio 2013-2019 grid-in jump (63 -> 121)!
        const isCalcPartBJump =
          (courseId === 'calculus-ab' || courseId === 'calculus-bc') &&
          lastMonotonicSeqNum >= 26 &&
          lastMonotonicSeqNum <= 31 &&
          qNum >= 76 &&
          qNum <= 78;
        const isMultiSelect131Jump =
          (courseId === 'physics-1' || courseId === 'physics-2' || courseId === 'csp') &&
          lastMonotonicSeqNum >= 33 &&
          qNum >= 131 &&
          qNum <= 138;
        const isBioGridInSkip =
          courseId === 'biology' && qNum >= 121 && qNum <= 128;
        if (isBioGridInSkip) continue; // 2013-2019 Bio numeric grid-in items (121..126) are not 4-choice MCQs
        if (qNum <= lastMonotonicSeqNum) continue;
        if (lastMonotonicSeqNum > 0 && qNum > lastMonotonicSeqNum + 1 && !isCalcPartBJump && !isMultiSelect131Jump) {
          if (qNum > lastMonotonicSeqNum + 6) continue;
          // If official answer keys exist for an intermediate skipped number AND that number exists later or hasn't been seen, reject false mid-stem anchor!
          if (keyAudit.keys.size >= 20) {
            let skipsRealKeyedQuestion = false;
            for (let mid = lastMonotonicSeqNum + 1; mid < qNum; mid++) {
              if (keyAudit.keys.has(mid) && !keyAudit.voidedQuestions.includes(mid)) {
                // Only treat as false anchor if mid also appears on this page or a nearby page
                const midRegex = new RegExp(`(?:^|\\n)\\s*${mid}\\.\\s+`);
                if (midRegex.test(pageTxt) || midRegex.test(keyAudit.pagesText[pageNum] || '')) {
                  skipsRealKeyedQuestion = true;
                  break;
                }
              }
            }
            if (skipsRealKeyedQuestion) continue;
          }
        }
        lastMonotonicSeqNum = qNum;

        if (questionNumberRange && (qNum < questionNumberRange[0] || qNum > questionNumberRange[1])) continue;
        if (questionsByNum.has(qNum)) continue;

        let grounded = anchor.fullWidthMixed
          ? groundQuestion({ number: String(rawQNum), regions: [] }, { ...layout, twoColumn: false }, pageNum)
          : groundQuestion({ number: String(rawQNum), regions: [] }, layout, pageNum);
        if (!grounded.regions?.length) continue;
        const valleyBound = anchor.fullWidthMixed ? null : colRefinedBounds.get(String(rawQNum));
        if (valleyBound && grounded.regions.length > 0) {
          // If groundQuestion split a non-shared pre-first-anchor text block into grounded.regions[0] while valleyBound ALREADY includes topY,
          // collapse the non-shared pre-block into the single unified question region so it isn't rendered twice!
          if (grounded.regions.length === 2 && !grounded.regions[0].shared && !grounded.sharedMaterial) {
            const preTopPt = grounded.regions[0].y * rendered.baseHeight;
            valleyBound.topY = Math.min(valleyBound.topY, preTopPt);
            grounded.regions.shift();
          }
          const mainReg = grounded.regions.at(-1);
          mainReg.y = valleyBound.topY / rendered.baseHeight;
          mainReg.h = Math.max(0.03, (valleyBound.bottomY - valleyBound.topY) / rendered.baseHeight);
        } else if (anchor.fullWidthMixed && grounded.regions.length > 0) {
          if (grounded.regions.length === 2 && !grounded.regions[0].shared && !grounded.sharedMaterial) {
            grounded.regions.shift();
          }
          const mainReg = grounded.regions.at(-1);
          mainReg.x = 0.045;
          mainReg.w = 0.91;
          // Also include any centered equation/diagram sitting directly above a top fullWidthMixed anchor
          const aboveAnchors = layout.anchors.filter(a => a !== anchor && a.y < anchor.y - 4);
          if (aboveAnchors.length === 0) {
            let ceilingPt = Math.max(rendered.baseHeight * 0.056, pageContinuationBottomPt);
            for (const r of layout.rows) {
              if (r.y < anchor.y - (anchor.h || 10) - 2 && BOILERPLATE_HEADER_RE.test(r.text.trim())) {
                ceilingPt = Math.max(ceilingPt, r.y + 8);
              }
            }
            const x0Px = Math.floor(0.045 * rawInfo.width) + 4;
            const x1Px = Math.ceil(0.955 * rawInfo.width) - 4;
            const spanW = Math.max(1, x1Px - x0Px);
            const yStartPx = Math.max(0, Math.ceil((ceilingPt / rendered.baseHeight) * rawInfo.height));
            const yEndPx = Math.min(rawInfo.height - 1, Math.floor(((anchor.y - (anchor.h || 10) - 3) / rendered.baseHeight) * rawInfo.height));
            for (let yPx = yStartPx; yPx <= yEndPx; yPx++) {
              const off = yPx * rawInfo.width * 4;
              let d = 0;
              for (let x = x0Px; x < x1Px; x++) {
                const idx = off + x * 4;
                if (rawRgba[idx] < 222 || rawRgba[idx + 1] < 222 || rawRgba[idx + 2] < 222) d++;
              }
              if (d >= 3 && d <= spanW * 0.65) {
                const topPt = Math.max(rendered.baseHeight * 0.045, (yPx / rawInfo.height) * rendered.baseHeight - 8);
                const oldBotNorm = mainReg.y + mainReg.h;
                mainReg.y = topPt / rendered.baseHeight;
                mainReg.h = Math.max(0.05, oldBotNorm - mainReg.y);
                break;
              }
            }
          }
          const nextBelow = layout.anchors.filter(a => a.y > anchor.y + 12).sort((a, b) => a.y - b.y)[0];
          if (nextBelow) {
            const stopNorm = Math.max(mainReg.y + 0.05, (nextBelow.y - (nextBelow.h || 12) - 10) / rendered.baseHeight);
            mainReg.h = Math.min(mainReg.h, stopNorm - mainReg.y);
          }
        }

        // Gather text inside the main question region for searchText & QA checks
        const mainReg = grounded.regions.at(-1);
        const regTop = mainReg.y * rendered.baseHeight;
        const regBottom = (mainReg.y + mainReg.h) * rendered.baseHeight;
        const regLeft = mainReg.x * rendered.baseWidth;
        const regRight = (mainReg.x + mainReg.w) * rendered.baseWidth;

        const qRows = layout.rows.filter(
          r => r.y >= regTop - 2 && r.y <= regBottom + 4 && r.x >= regLeft - 8 && r.x <= regRight + 8
        );
        const searchText = qRows
          .map(r => r.text)
          .join(' ')
          .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        const visibleOptions = new Set([...searchText.matchAll(/\(([A-E])\)/g)].map(m => m[1]));

        const questionImages = [];
        const storedRegions = [];
        let maxEdgeInk = 0;

        for (let ri = 0; ri < grounded.regions.length; ri++) {
          const reg = grounded.regions[ri];
          const isShared = Boolean(reg.shared || (grounded.regions.length > 1 && ri === 0));
          const cacheKey = isShared ? `p${pageNum}:${reg.x.toFixed(3)}:${reg.y.toFixed(3)}:${reg.w.toFixed(3)}:${reg.h.toFixed(3)}` : null;

          if (cacheKey && sharedSliceCache.has(cacheKey)) {
            const cached = sharedSliceCache.get(cacheKey);
            questionImages.push(cached.fileId);
            storedRegions.push(cached.region);
            continue;
          }

          const refined = await cropAndInspectPixels(rawRgba, rawInfo.width, rawInfo.height, reg);
          maxEdgeInk = Math.max(maxEdgeInk, refined.edgeInkRatio);
          const sliceId = isShared
            ? `${sourceId}-shared-p${pageNum}-${crypto.createHash('md5').update(cacheKey).digest('hex').slice(0, 6)}`
            : `${sourceId}-q${qNum}-p${pageNum}`;
          const sliceFile = `${sliceId}.png`;
          const cropBytes = await sharp(rendered.pngBuffer).extract(refined.pixelBox).png().toBuffer();
          await fs.writeFile(path.join(outDir, 'slices', sliceFile), cropBytes);
          files.push({ id: sliceId, name: sliceFile, mime: 'image/png', size: cropBytes.length, purpose: 'question' });

          const storedReg = {
            page: pageNum,
            bbox: [
              Math.round(refined.normBox.x * rendered.baseWidth),
              Math.round(refined.normBox.y * rendered.baseHeight),
              Math.round((refined.normBox.x + refined.normBox.w) * rendered.baseWidth),
              Math.round((refined.normBox.y + refined.normBox.h) * rendered.baseHeight),
            ],
            shared: isShared,
          };
          if (cacheKey) sharedSliceCache.set(cacheKey, { fileId: sliceId, region: storedReg });
          questionImages.push(sliceId);
          storedRegions.push(storedReg);
        }

        // Cross-page shared stimulus attachment ("Questions 16-31 refer to..." including multi-page reading passages & Image 1 + Image 2)!
        const matchingCrossStims = activeCrossPageStimuli.filter(
          st => qNum >= st.startNum && qNum <= st.endNum && pageNum - st.pageNum >= 0 && pageNum - st.pageNum <= 8
        );
        if (matchingCrossStims.length > 0) {
          const existingIds = new Set(questionImages);
          const toPrependImgs = [];
          const toPrependRegs = [];
          for (const st of matchingCrossStims) {
            if (!existingIds.has(st.fileId)) {
              existingIds.add(st.fileId);
              toPrependImgs.push(st.fileId);
              toPrependRegs.push(st.region);
            }
          }
          if (toPrependImgs.length > 0) {
            questionImages.unshift(...toPrependImgs);
            storedRegions.unshift(...toPrependRegs);
          }
        }

        const keyEntry = keyAudit.keys.get(qNum);
        const { unitNumber, topicId, topicConfidence } = inferUnitAndTopic(
          courseId,
          keyEntry?.descriptor || { topicText: searchText }
        );
        const rawSkill = keyEntry?.descriptor?.skill || '1';
        const validChoiceSkills = (subjectInfo(courseId)?.skills || []).filter(s => s.choice).map(s => s.id);
        const parsedSkillInt = Number(String(rawSkill).split('.')[0]);
        const safeSkill = validChoiceSkills.includes(parsedSkillInt) ? rawSkill : String(validChoiceSkills[0] || 1);

        const rawAnswer = keyEntry?.answer || '';
        const isMultiSelectItem =
          rawAnswer.includes(',') ||
          qNum >= 131 ||
          /select\s+two\s+answers|two\s+of\s+the\s+suggested\s+answers/i.test(searchText);
        const singleLetterAnswer = !isMultiSelectItem && expectedOptionLabels.includes(rawAnswer) ? rawAnswer : '';

        const qRecord = {
          id: `${sourceId}-mcq-${qNum}`,
          number: qNum,
          type: 'choice',
          course: courseId,
          unitId: `${courseId}-unit-${unitNumber}`,
          sourceId,
          source: sourceTitle,
          collection: 'exam',
          topic: topicId,
          relatedTopics: [],
          skill: safeSkill,
          searchText: searchText || `${sourceTitle} Question ${qNum}`,
          questionImages,
          sourcePages: [...new Set(storedRegions.map(r => r.page))],
          regions: storedRegions,
          sharedMaterial: storedRegions.some(r => r.shared),
          optionLabels: expectedOptionLabels,
          options: expectedOptionLabels.map(label => ({ label, text: '' })),
          answer: singleLetterAnswer,
          answerPages: keyEntry?.fromSeparateAnswerFile ? [] : (keyEntry?.answerPages || []),
          answerSource: !keyEntry?.fromSeparateAnswerFile && keyEntry?.answerPages?.length ? 'source-page-key' : '',
          answerProvenance: keyEntry?.verifiedBy || 'missing',
          ...(isMultiSelectItem
            ? {
                multiSelect: true,
                ...(rawAnswer
                  ? {
                      answerSuggestion: {
                        answer: rawAnswer.split(',')[0],
                        reason: `[双选题 Select Two Answers · 官方标准双选答案：${rawAnswer}] 当前单选判分引擎需教师确认后使用`,
                        model: 'cb-official-multiselect',
                        at: new Date().toISOString(),
                      },
                    }
                  : {}),
              }
            : {}),
          topicConfidence,
          voidedByCb: Boolean(keyEntry?.voided),
          maxPoints: 1,
          status: 'ready',
          reviewFlags: [],
          version: 1,
        };

        const wrapper = {
          number: qNum,
          anchorTopPt: anchor.y - (anchor.h || 10),
          rawQ: grounded,
          record: qRecord,
          visibleOptions,
          maxEdgeInk,
          sliceFilePaths: questionImages.map(id => path.join(outDir, 'slices', `${id}.png`)),
        };
        questionsByNum.set(qNum, wrapper);

        // If this is the last anchor in its column and is missing final options, watch for continuation on next page
        const isLastInCol = layout.anchors.filter(a => a.col === anchor.col).at(-1) === anchor;
        if (isLastInCol && visibleOptions.size < expectedOptionLabels.length) {
          prevUnfinishedQuestion = wrapper;
        }
      }
    }
  } finally {
    await pdf.destroy();
  }

  // 3. Post-Slice Automated Visual/Pixel & Answer QA Gate
  const orderedWrappers = [...questionsByNum.values()].sort((a, b) => a.number - b.number);
  for (const w of orderedWrappers) {
    const q = w.record;
    const flags = [];

    if (q.voidedByCb) {
      flags.push('cb_officially_voided_unscored_item');
    } else if (q.multiSelect) {
      flags.push(`multi_select_two_answers_item${q.answerSuggestion ? ':' + q.answerSuggestion.reason.slice(0, 48) : ''}`);
    } else if (!q.answer || !expectedOptionLabels.includes(q.answer)) {
      flags.push('missing_or_out_of_range_answer_key');
    }
    if (courseId === 'csa' && q.unitId === 'csa-unit-9') {
      flags.push('legacy_ced_unit9_inheritance_archived');
    }
    if (courseId === 'world-history' && year < 2020) {
      flags.push('pre_2020_world_history_verify_1200ce_modern_ced_scope');
    }
    if (keyAudit.verificationSummary.conflictCount > 0 && keyAudit.conflicts.some(c => c.number === q.number)) {
      flags.push('official_tables_answer_conflict');
    }
    if (keyAudit.verificationSummary.hasErrata) {
      flags.push('source_pdf_contains_errata_patch_verify_key');
    }
    if (q.answerProvenance.includes('needs_dual_solver')) {
      flags.push('single_or_third_party_key_needs_blind_verification');
    }
    if (w.maxEdgeInk > 0.008) {
      flags.push(`edge_ink_collision_${(w.maxEdgeInk * 100).toFixed(2)}pct`);
    }
    const missingOpts = expectedOptionLabels.filter(l => !w.visibleOptions.has(l));
    // Note: pure graphical/equation options in some PDFs omit text layer "(A)" only if image-embedded; flag for quick visual check!
    if (missingOpts.length > 0) {
      flags.push(`check_option_labels_visibility_${missingOpts.join('')}`);
    }
    const mainBox = q.regions.at(-1)?.bbox;
    const boxHeight = mainBox ? mainBox[3] - mainBox[1] : 0;
    const firstNonSharedBox = q.regions.find(r => !r.shared)?.bbox || mainBox;
    const aboveAnchorPt = firstNonSharedBox && Number.isFinite(w.anchorTopPt)
      ? w.anchorTopPt - firstNonSharedBox[1]
      : boxHeight;
    const mentionsAbove = /\b(?:(?:graph|figure|diagram|table|chart|circuit|structure|reaction|equation|data|vessels?|apparatus|spectrum|histogram|scatterplot|system|blocks?|loop|track)\s+above|(?:shown|represented|given|presented|illustrated|pictured)\s+(?:in\s+the\s+[\w-]+\s+)?above)\b/i.test(q.searchText);
    if (mentionsAbove && !q.sharedMaterial && aboveAnchorPt < 22) {
      flags.push('missing_above_figure_or_stimulus');
    }
    const refsExternalVisual = /\b(?:(?:graph|figure|diagram|table|chart|slope field|histogram|scatterplot)\s+(?:above|below|shown)|shown\s+(?:above|below)|in\s+the\s+(?:figure|diagram|table|chart|histogram|scatterplot)\b|refer(?:s)?\s+to\s+the\s+following)\b/i.test(q.searchText);
    if (refsExternalVisual && !q.sharedMaterial && boxHeight < 120) {
      flags.push('references_figure_or_table_verify_shared_crop');
    }

    q.reviewFlags = flags;
    // Only mark 'ready' when zero blocking answer/crop flags AND officially verified answer key!
    const hasBlockingFlag = flags.some(f =>
      f.includes('missing_or_out_of_range') ||
      f.includes('multi_select_two_answers') ||
      f.includes('conflict') ||
      f.includes('voided') ||
      f.includes('errata') ||
      f.includes('needs_blind_verification') ||
      f.includes('edge_ink_collision') ||
      f.includes('check_option_labels_visibility') ||
      f.includes('missing_above_figure_or_stimulus') ||
      f.includes('verify_shared_crop') ||
      f.includes('verify_1200ce_modern_ced_scope')
    );
    q.status = hasBlockingFlag ? 'needs_review' : 'ready';
  }

  // Filter out CB-voided items from active student-assignable batch (keep them logged in QA report!)
  const activeQuestions = orderedWrappers.map(w => w.record).filter(q => !q.voidedByCb);
  const allExtractedNumbers = orderedWrappers.map(w => w.number);
  const activeKeyNumbers =
    courseId === 'biology'
      ? [...keyAudit.keys.keys()].filter(n => n < 121)
      : [...keyAudit.keys.keys()];
  const contractCheck = verifyMcqNumberContract(courseId, year, allExtractedNumbers, expectedMcqCount, keyAudit.voidedQuestions, {
    keyCount: activeKeyNumbers.length,
    keyNumbers: activeKeyNumbers,
    numberRange: questionNumberRange,
  });

  // 4. Validate entire generated batch through portal's official checkContent() preflight!
  const batch = { units, files, questions: activeQuestions };
  const curriculumPreflight = checkContent(batch);

  const qaReport = {
    sourceId,
    sourceTitle,
    courseId,
    year,
    pdfPath,
    mcqSectionPages: [startPage, endPage],
    contractCheck,
    answerVerification: keyAudit.verificationSummary,
    voidedQuestionsExcluded: keyAudit.voidedQuestions,
    totalExtractedQuestions: orderedWrappers.length,
    activeQuestionsInBatch: activeQuestions.length,
    autoReadyCount: activeQuestions.filter(q => q.status === 'ready').length,
    needsReviewCount: activeQuestions.filter(q => q.status === 'needs_review').length,
    sharedStimulusQuestionCount: activeQuestions.filter(q => q.sharedMaterial).length,
    crossPageQuestionCount: activeQuestions.filter(q => q.sourcePages.length > 1).length,
    curriculumPreflight,
    flaggedQuestions: activeQuestions
      .filter(q => q.reviewFlags.length > 0)
      .map(q => ({ id: q.id, number: q.number, status: q.status, answer: q.answer, pages: q.sourcePages, flags: q.reviewFlags })),
  };

  await fs.writeFile(path.join(outDir, 'import-batch.json'), JSON.stringify(batch, null, 2), 'utf8');
  await fs.writeFile(path.join(outDir, 'qa-report.json'), JSON.stringify(qaReport, null, 2), 'utf8');
  return qaReport;
}
