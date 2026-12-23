// Use actual PDF geometry for selectable-text papers (both single-column and
// two-column AP exams, plus explicit "Questions X-Y refer to..." shared stimuli).
// Model coordinates remain a reviewable fallback for scans without numbered anchors.

const ANCHOR_RE = /^([1-9]\d{0,2})\.(?:\s+(?=[A-Za-z0-9"“‘(\[•∫∑√∆-])|$)/;
const BOILERPLATE_RE = /^(?:GO ON TO THE NEXT PAGE|STOP|END OF SECTION|END OF PART|DO NOT OPEN|UNAUTHORIZED COPYING|ANY PART OF THIS PAGE IS ILLEGAL|SECTION\s+[I12]+|Time\s*[—–-]|Number of questions|Percent of total score|Directions\s*:|(?:[AB]\s*){6,}$|-\s*\d+\s*-$)/i;
const STIMULUS_RANGE_RE = /\b[QZ]u[ec]stions?\s+(\d{1,3})\s*(?:[-–—]|to|through|and)\s*(\d{1,3})\b/i;

function parseAnchorNumber(txt) {
  const trimmed = txt.trim();
  if (/^[1-9]\d{0,2}\.$/.test(trimmed)) return trimmed.slice(0, -1);
  const m = ANCHOR_RE.exec(trimmed);
  if (!m) return null;
  const n = Number(m[1]);
  return n >= 1 && n <= 200 ? String(n) : null;
}

export function pageLayout(rows, width, height) {
  const content = rows.filter(r => r.text && r.text.trim() && r.y > height * 0.03 && r.y < height * 0.955 && !/^(?:[AB]\s*){6,}$/.test(r.text.trim()));
  const leftAnchors = [];
  const rightAnchors = [];

  for (const r of content) {
    const num = parseAnchorNumber(r.text);
    if (!num) continue;
    const isBareNumberDot = /^[1-9]\d{0,2}[.)]$/.test(r.text.trim());
    if (r.x < width * 0.16) {
      if (isBareNumberDot) {
        // Bare "2." (like "at x = 2.") must be the leftmost token on its horizontal line!
        const hasTokenToLeft = content.some(o => o !== r && Math.abs(o.y - r.y) < 4.5 && o.x < r.x - 3);
        if (hasTokenToLeft) continue;
      }
      leftAnchors.push({ ...r, number: num, col: 'left' });
    } else if (r.x >= width * 0.47 && r.x < width * 0.58) {
      const hasRightColTokenToLeft = content.some(
        o => o !== r && Math.abs(o.y - r.y) < 4.5 && o.x >= width * 0.43 && o.x < r.x - 3
      );
      if (hasRightColTokenToLeft) continue;
      if (isBareNumberDot) {
        // Bare "30." (like "(E) ... because n > 30.") must not sit on the same y-line as a full-width left sentence
        // and must have stem/body content to its right or below in the right column.
        const onSameLineAsLeftText = content.some(
          o => o !== r && Math.abs(o.y - r.y) < 4.5 && o.x < width * 0.45 && o.x + (o.w || 0) > width * 0.35
        );
        const hasRightContent = content.some(
          o => o !== r && o.x >= width * 0.47 && ((Math.abs(o.y - r.y) < 6 && o.x > r.x + 2) || (o.y > r.y + 6 && o.y < r.y + 320))
        );
        if (onSameLineAsLeftText || !hasRightContent) continue;
      }
      rightAnchors.push({ ...r, number: num, col: 'right' });
    }
  }

  const dedupeColAnchors = list => {
    const byNum = new Map();
    for (const a of list) {
      const prev = byNum.get(a.number);
      if (!prev) {
        byNum.set(a.number, a);
        continue;
      }
      // Prefer the anchor closer to the column's left margin (real question number vs y-axis graph tick),
      // breaking ties by longer stem text.
      const keepNew = Math.abs(a.x - prev.x) > 4 ? a.x < prev.x : a.text.trim().length > prev.text.trim().length;
      if (keepNew) byNum.set(a.number, a);
    }
    return [...byNum.values()].sort((a, b) => a.y - b.y);
  };

  const cleanLeft = dedupeColAnchors(leftAnchors);
  const cleanRight = dedupeColAnchors(rightAnchors);

  // A page is two-column when it has valid right-column question anchors alongside either left-column anchors
  // or a left-column reading passage / stimulus block (with right-column options below the right-column anchor).
  const hasLeftPassageBody =
    cleanLeft.length === 0 &&
    cleanRight.length >= 1 &&
    content.filter(r => r.x < width * 0.38 && !BOILERPLATE_RE.test(r.text.trim())).length >= 5 &&
    cleanRight.some(a =>
      content.some(o => o.x >= width * 0.47 && o.y > a.y + 4 && /^\(?[A-E][.)](?:\s|$)/.test(o.text.trim()))
    );
  const twoColumn = cleanRight.length >= 1 && (cleanLeft.length >= 1 || hasLeftPassageBody);
  const rawCombined = twoColumn
    ? [...cleanLeft, ...cleanRight].sort((a, b) => (a.col === b.col ? a.y - b.y : a.col === 'left' ? -1 : 1))
    : cleanLeft;
  // Also ensure a number doesn't appear in both left and right columns on the same page
  const seenPageNums = new Set();
  const anchors = rawCombined.filter(a => {
    if (seenPageNums.has(a.number)) return false;
    seenPageNums.add(a.number);
    return true;
  });

  // Detect explicit "Questions X-Y refer to the following..." shared stimulus blocks
  const stimulusRanges = [];
  for (const r of content) {
    const m = STIMULUS_RANGE_RE.exec(r.text);
    if (!m) continue;
    const startNum = Number(m[1]);
    const endNum = Number(m[2]);
    if (!(startNum >= 1 && endNum >= startNum && endNum - startNum <= 25)) continue;
    const col = twoColumn ? (r.x >= width * 0.47 ? 'right' : 'left') : 'full';
    const firstReferred = anchors.find(a => Number(a.number) === startNum);
    const hasLeftAnchors = anchors.some(a => a.col === 'left');
    const leftContinuesBelowFirstRef =
      twoColumn &&
      col === 'left' &&
      !hasLeftAnchors &&
      firstReferred?.col === 'right' &&
      content.filter(cr => cr.x < width * 0.46 && cr.y > firstReferred.y + 20 && !BOILERPLATE_RE.test(cr.text.trim())).length >= 3;
    // Check if the header + stimulus spans full width above both columns:
    // ONLY true when NO anchor in either column sits above firstReferred!
    const minAnchorY = anchors.length ? Math.min(...anchors.map(a => a.y - a.h)) : height;
    const isFullWidthTop =
      !leftContinuesBelowFirstRef &&
      twoColumn &&
      firstReferred &&
      minAnchorY >= firstReferred.y - firstReferred.h - 10 &&
      firstReferred.y > r.y + 12;
    const effCol = isFullWidthTop ? 'full' : col;
    const colRows = content.filter(cr => {
      if (BOILERPLATE_RE.test(cr.text.trim())) return false;
      if (effCol === 'left') return cr.x < width * 0.48;
      if (effCol === 'right') return cr.x >= width * 0.47;
      return true;
    });
    const firstGroupAnchorInCol = anchors
      .filter(a => Number(a.number) >= startNum && Number(a.number) <= endNum && (effCol === 'full' || a.col === effCol) && a.y > r.y + 6)
      .sort((a, b) => a.y - b.y)[0];
    const stopY = firstGroupAnchorInCol
      ? firstGroupAnchorInCol.y - firstGroupAnchorInCol.h - 8
      : height * 0.93;
    // Also include any table/graph rows just above "Questions X-Y" if preceded by previous question's options
    const prevAnchor = anchors
      .filter(a => (effCol === 'full' || a.col === effCol) && a.y < r.y - 4)
      .sort((a, b) => b.y - a.y)[0];
    let topY = r.y - r.h - 6;
    if (!prevAnchor) {
      const preRows = colRows.filter(cr => cr.y <= r.y && cr.y > height * 0.085);
      if (preRows.length) topY = Math.min(topY, Math.min(...preRows.map(cr => cr.y - cr.h)) - 6);
    }
    const stimRows = colRows.filter(cr => cr.y >= topY && cr.y <= stopY);
    if (stimRows.length && stopY > topY + 12) {
      const bottomY = Math.min(stopY, Math.max(...stimRows.map(cr => cr.y)) + 10);
      const xBox = effCol === 'left' ? 0.035 : effCol === 'right' ? 0.49 : 0.045;
      const wBox = effCol === 'left' ? 0.455 : effCol === 'right' ? 0.475 : 0.91;
      stimulusRanges.push({
        startNum,
        endNum,
        col: effCol,
        region: { x: xBox, y: Math.max(0, topY / height), w: wBox, h: Math.min(1 - Math.max(0, topY / height), (bottomY - topY) / height), shared: true },
      });
      // When a reading passage fills the entire left column and wraps to the top of the right column above firstReferred,
      // emit the right-column continuation region so zero passage lines are truncated!
      if (leftContinuesBelowFirstRef && firstReferred.y > height * 0.14) {
        const rightStopY = firstReferred.y - firstReferred.h - 8;
        const rightRows = content.filter(
          cr => cr.x >= width * 0.47 && cr.y > height * 0.04 && cr.y <= rightStopY && !BOILERPLATE_RE.test(cr.text.trim())
        );
        if (rightRows.length >= 2) {
          const rTopY = Math.max(height * 0.035, Math.min(...rightRows.map(cr => cr.y - cr.h)) - 6);
          const rBotY = Math.min(rightStopY, Math.max(...rightRows.map(cr => cr.y)) + 10);
          if (rBotY > rTopY + 12) {
            stimulusRanges.push({
              startNum,
              endNum,
              col: 'right',
              region: { x: 0.49, y: Math.max(0, rTopY / height), w: 0.475, h: Math.min(1 - Math.max(0, rTopY / height), (rBotY - rTopY) / height), shared: true },
            });
          }
        }
      }
    }
  }

  return { rows: content, anchors, twoColumn, stimulusRanges, width, height };
}

function columnBounds(twoColumn, col) {
  if (!twoColumn || col === 'full') return { x: 0.045, w: 0.91 };
  return col === 'right' ? { x: 0.49, w: 0.475 } : { x: 0.035, w: 0.455 };
}

function rowsInColumn(rows, twoColumn, col, width) {
  if (!twoColumn || col === 'full') return rows;
  return col === 'right'
    ? rows.filter(r => r.x >= width * 0.47)
    : rows.filter(r => r.x < width * 0.48 && r.x + (r.w || 0) < width * 0.56);
}

export function groundQuestion(q, layout, page, { continuation = false } = {}) {
  const { rows, anchors, twoColumn = false, stimulusRanges = [], width, height } = layout;
  const matches = anchors.filter(a => a.number === String(q.number));
  if (!continuation && matches.length !== 1) return q;

  const anchor = continuation ? null : matches[0];
  const col = continuation
    ? (twoColumn && q.regions?.at(-1)?.x >= 0.45 ? 'right' : 'left')
    : anchor.col || 'left';
  const colAnchors = twoColumn ? anchors.filter(a => a.col === col) : anchors;
  const colRows = rowsInColumn(rows, twoColumn, col, width);

  const next = continuation
    ? colAnchors[0]
    : colAnchors.find(a => a.y > anchor.y + 2);

  // Also stop before any "Questions X-Y refer to..." header belonging to a subsequent question group!
  const qNum = Number(q.number);
  const nextStimHeader = colRows.find(r => {
    if (!anchor || r.y <= anchor.y + 6) return false;
    const m = STIMULUS_RANGE_RE.exec(r.text);
    return m && Number(m[1]) > qNum;
  });

  const top = continuation ? height * 0.085 : Math.max(0, anchor.y - anchor.h - 6);
  let bottom = next ? next.y - next.h - 10 : height * 0.945;
  if (nextStimHeader) bottom = Math.min(bottom, nextStimHeader.y - nextStimHeader.h - 10);

  // Never incorporate an explicit answer or its explanation into a student crop.
  const key = colRows.find(r => r.y > top && r.y < bottom && /^Answer\s*[:：]?\s*[A-E]\s*$/i.test(r.text.trim()));
  if (key) bottom = key.y - key.h - 7;

  const inside = colRows.filter(r => r.y >= top && r.y <= bottom && !BOILERPLATE_RE.test(r.text.trim()));
  if (!inside.length || bottom <= top) return q;
  if (!next && !nextStimHeader && !key) {
    bottom = Math.min(bottom, Math.max(...inside.map(r => r.y)) + 10);
  }

  const { x, w } = columnBounds(twoColumn, col);
  const region = { page, x, y: top / height, w, h: (bottom - top) / height };
  if (continuation) {
    return { ...q, regions: [...(q.regions || []).filter(r => r.page !== page), region] };
  }

  const regions = [];
  // 1. Explicit "Questions X-Y refer to..." shared stimulus binding
  const matchedStim = stimulusRanges.find(sr => Number.isFinite(qNum) && qNum >= sr.startNum && qNum <= sr.endNum);
  if (matchedStim) {
    regions.push({ page, ...matchedStim.region });
  } else {
    // 2. Pre-first-anchor top-of-page shared stimulus fallback
    const first = colAnchors[0];
    const minAllAnchorsY = anchors.length ? Math.min(...anchors.map(a => a.y)) : Infinity;
    if (first && first.y > height * 0.2 && (anchor === first || q.sharedMaterial === true)) {
      const prePool = twoColumn && first.y === minAllAnchorsY ? rows : colRows;
      const pre = prePool.filter(r => r.y < first.y - first.h - 15 && !BOILERPLATE_RE.test(r.text.trim()));
      if (pre.length && !pre.some(r => /^\([A-E]\)/.test(r.text.trim()))) {
        const y = Math.max(0, Math.min(...pre.map(r => r.y - r.h)) - 5);
        const preBounds = twoColumn && pre.some(r => r.x < width * 0.45) && pre.some(r => r.x + (r.w || 0) > width * 0.55)
          ? { x: 0.045, w: 0.91 }
          : { x, w };
        regions.push({ page, ...preBounds, y: y / height, h: (first.y - first.h - 12 - y) / height, ...(q.sharedMaterial ? { shared: true } : {}) });
      }
    }
  }

  regions.push(region);
  return {
    ...q,
    regions,
    layoutGrounded: true,
    sharedMaterial: Boolean(q.sharedMaterial || matchedStim),
    inlineAnswer: q.inlineAnswer || Boolean(key),
  };
}

export function assembleImport(t) {
  const keys = t.results.flatMap(r => r.keys || []), map = new Map();
  const section = q => String(q.section || '').trim().toLowerCase();
  for (const r of t.results) {
    for (const q of r.questions || []) {
      const k = section(q) + ':' + String(q.number);
      if (!map.has(k)) map.set(k, { ...q, id: String(map.size + 1), sourceNumber: k });
    }
  }
  const questions = [...map.values()];
  return questions.map(q => {
    const numbered = keys.filter(k => String(k.number) === String(q.number));
    const exact = numbered.filter(k => section(k) === section(q));
    const uniqueQuestion = questions.filter(x => String(x.number) === String(q.number)).length === 1;
    const matches = uniqueQuestion ? numbered : exact;
    const values = [...new Set(matches.map(k => String(k.answer).trim().toUpperCase()))];
    return {
      ...q,
      answer: values.length === 1 && /^[A-E]$/.test(values[0]) ? values[0] : '',
      sourcePages: matches.map(k => (k.sourceFile || '题目原件') + '第 ' + k.page + ' 页 · ' + q.sourceNumber).join('; '),
      checked: false,
    };
  });
}

export function mergeContinuationOptions(previous = [], continued = []) {
  const byLabel = new Map();
  for (const o of [...previous, ...continued]) {
    if (!/^[A-E]$/.test(o.label) || !o.text) continue;
    const old = byLabel.get(o.label);
    if (!old) { byLabel.set(o.label, o); continue; }
    const before = old.text.trim(), after = o.text.trim();
    byLabel.set(o.label, { ...old, text: after.includes(before) ? after : before.includes(after) ? before : before + ' ' + after });
  }
  return [...byLabel.values()].sort((a, b) => a.label.localeCompare(b.label));
}
