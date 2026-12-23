import reviewed from './phase4-reviewed-layout.json' with { type: 'json' };
import { phase4QuestionPage } from '../../homework-server/phase4-pages.mjs';

// Independent catalogue from printed section ranges and task tables across all 44 Phase 4 sources.
// Format per sourceId: [mcqCount, frqCount, hasOfficialSg, frqPointsArray]
export const PHASE4_RANGES = {
  'ap-art-history-2020-practice-exam-1': [80, 6, true, [8, 6, 5, 5, 5, 5]],
  'ap-art-history-2016-frq': [0, 6, true, [7, 7, 5, 5, 5, 5]],
  'ap-art-history-2017-frq': [0, 6, true, [7, 7, 5, 5, 5, 5]],
  'ap-art-history-2018-frq': [0, 6, true, [8, 6, 5, 5, 5, 5]],
  'ap-art-history-2019-frq': [0, 6, true, [8, 6, 5, 5, 5, 5]],
  'ap-art-history-2021-frq': [0, 6, true, [8, 6, 5, 5, 5, 5]],
  'ap-art-history-2022-frq': [0, 6, true, [8, 6, 5, 5, 5, 5]],
  'ap-art-history-2023-frq': [0, 6, true, [8, 6, 5, 5, 5, 5]],
  'ap-art-history-2024-frq': [0, 6, true, [8, 6, 5, 5, 5, 5]],

  'ap-chinese-2012-frq': [0, 4, true, [6, 6, 6, 6]],
  'ap-chinese-2013-frq': [0, 4, true, [6, 6, 6, 6]],
  'ap-chinese-2014-frq': [0, 4, true, [6, 6, 6, 6]],
  'ap-chinese-2015-frq': [0, 4, true, [6, 6, 6, 6]],
  'ap-chinese-2016-frq': [0, 4, true, [6, 6, 6, 6]],
  'ap-chinese-2017-frq': [0, 4, true, [6, 6, 6, 6]],
  'ap-chinese-2018-frq': [0, 4, true, [6, 6, 6, 6]],
  'ap-chinese-2019-frq': [0, 4, true, [6, 6, 6, 6]],
  'ap-chinese-2021-frq': [0, 4, false, [6, 6, 6, 6]],
  'ap-chinese-2022-frq': [0, 4, true, [6, 6, 6, 6]],
  'ap-chinese-2023-frq': [0, 4, true, [6, 6, 6, 6]],
  'ap-chinese-2024-frq': [0, 4, false, [6, 6, 6, 6]],

  'ap-spanish-lang-2015-frq': [0, 4, true, [5, 5, 5, 5]],
  'ap-spanish-lang-2016-frq': [0, 4, true, [5, 5, 5, 5]],
  'ap-spanish-lang-2017-frq': [0, 4, true, [5, 5, 5, 5]],
  'ap-spanish-lang-2018-frq': [0, 4, true, [5, 5, 5, 5]],
  'ap-spanish-lang-2019-frq': [0, 4, true, [5, 5, 5, 5]],
  'ap-spanish-lang-2021-frq': [0, 4, true, [5, 5, 5, 5]],
  'ap-spanish-lang-2023-frq': [0, 4, true, [5, 5, 5, 5]],
  'ap-spanish-lang-2024-frq': [0, 4, true, [5, 5, 5, 5]],

  'ap-french-lang-2012-practice-exam': [65, 4, true, [5, 5, 5, 5]],
  'ap-french-lang-2021-frq': [0, 4, false, [5, 5, 5, 5]],
  'ap-french-lang-2022-frq': [0, 4, false, [5, 5, 5, 5]],
  'ap-french-lang-2023-frq': [0, 4, false, [5, 5, 5, 5]],
  'ap-french-lang-2024-frq': [0, 4, false, [5, 5, 5, 5]],

  'ap-japanese-lang-2014-frq': [0, 4, false, [6, 6, 6, 6]],
  'ap-japanese-lang-2015-frq': [0, 4, false, [6, 6, 6, 6]],
  'ap-japanese-lang-2016-frq': [0, 4, false, [6, 6, 6, 6]],
  'ap-japanese-lang-2017-frq': [0, 4, false, [6, 6, 6, 6]],
  'ap-japanese-lang-2018-frq': [0, 4, false, [6, 6, 6, 6]],
  'ap-japanese-lang-2019-frq': [0, 4, false, [6, 6, 6, 6]],
  'ap-japanese-lang-2021-frq': [0, 4, false, [6, 6, 6, 6]],
  'ap-japanese-lang-2022-frq': [0, 4, false, [6, 6, 6, 6]],
  'ap-japanese-lang-2023-frq': [0, 4, false, [6, 6, 6, 6]],
  'ap-japanese-lang-2024-frq': [0, 4, false, [6, 6, 6, 6]],
};

const AH_SHARED_MCQS = new Map([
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

const AH_2020_BOOKLET_PLATED_FRQS = new Map([
  [1, 98],
  [3, 100],
  [4, 101],
  [5, 102],
  [6, 103],
]);

export function phase4Contract(sourceId, questions, { preSeal = false } = {}) {
  const spec = Object.hasOwn(PHASE4_RANGES, sourceId) && PHASE4_RANGES[sourceId];
  if (!spec || !Array.isArray(questions)) throw new Error('Unknown Phase 4 source ' + sourceId);
  const [mcqCount, frqCount, hasOfficialSg, frqPoints] = spec;

  const expectedNumbers = [];
  for (let i = 1; i <= mcqCount; i++) expectedNumbers.push(i);
  for (let i = 1; i <= frqCount; i++) expectedNumbers.push(-i);
  const remaining = new Set(expectedNumbers);
  const geometry = new Set();
  const rubricPages = new Set();

  for (const q of questions) {
    if (
      q.sourceId !== sourceId ||
      !Number.isSafeInteger(q.number) ||
      q.number <= 0 ||
      !remaining.delete(q.type === 'choice' ? q.number : q.type === 'short' ? -q.number : 0)
    ) {
      throw new Error('Unexpected or repeated Phase 4 question ' + q.id);
    }

    if (
      !q.regions?.length ||
      q.regions.length !== q.questionImages?.length ||
      q.regions.some(
        r =>
          !Number.isInteger(r.page) ||
          r.page < 1 ||
          !phase4QuestionPage(sourceId, r.page) ||
          r.bbox?.length !== 4 ||
          !r.bbox.every(Number.isFinite) ||
          r.bbox[2] <= r.bbox[0] ||
          r.bbox[3] <= r.bbox[1]
      )
    ) {
      throw new Error('Invalid Phase 4 crop or illegal page ' + q.id);
    }

    const fix = reviewed[sourceId]?.items[(q.type === 'choice' ? 'm' : 'f') + q.number];
    if (
      !preSeal &&
      fix?.rects &&
      (fix.rects.length !== q.regions.length ||
        fix.rects.some(([page], i) => q.regions[i].page !== page || Boolean(q.regions[i].shared) !== (i < fix.shared)))
    ) {
      throw new Error('Reviewed Phase 4 material order or page changed ' + q.id);
    }

    // Art History plate & Image Booklet binding checks
    if (sourceId === 'ap-art-history-2020-practice-exam-1') {
      if (q.type === 'choice' && AH_SHARED_MCQS.has(q.number)) {
        const wantPlatePage = AH_SHARED_MCQS.get(q.number);
        if (q.regions.length !== 2 || q.regions[0].page !== wantPlatePage || !q.regions[0].shared) {
          throw new Error('Missing shared Art History plate on ' + q.id);
        }
      }
      if (q.type === 'short' && AH_2020_BOOKLET_PLATED_FRQS.has(q.number)) {
        const wantPlatePage = AH_2020_BOOKLET_PLATED_FRQS.get(q.number);
        if (q.regions.length < 2 || q.regions[0].page !== wantPlatePage) {
          throw new Error('Missing Section II Image Booklet plate on ' + q.id);
        }
      }
    }

    // French 2012 stimulus & audio-part checks
    if (sourceId === 'ap-french-lang-2012-practice-exam' && q.type === 'choice') {
      if (q.regions.length < 2 || !q.regions[0].shared) {
        throw new Error('Missing Sélection shared stimulus on ' + q.id);
      }
      if (q.number >= 31 && (!q.requiresAudio || !q.publicationHold || q.status === 'ready')) {
        throw new Error('French 2012 Part B audio MCQ must be held from ready ' + q.id);
      }
    }

    // Multilingual completeness checks
    if (q.course === 'chinese' && q.type === 'short' && q.number === 2) {
      if (q.regions.length !== 2 || q.regions[0].page !== 5 || q.regions[1].page !== 6) {
        throw new Error('Chinese FRQ 2 must preserve both Traditional and Simplified pages [5, 6] on ' + q.id);
      }
    }
    if (q.course === 'japanese-lang' && q.type === 'short' && q.number === 1) {
      if (q.regions.length !== 6 || q.regions[0].page !== 5 || q.regions[5].page !== 10) {
        throw new Error('Japanese FRQ 1 must preserve all 6 Text Chat screens [5..10] on ' + q.id);
      }
    }

    // World Language audio & spoken task safety checks
    if (['chinese', 'japanese-lang'].includes(q.course) && q.type === 'short' && q.number >= 3) {
      if (!q.requiresAudio || !q.requiresSpokenResponse || !q.publicationHold || q.status === 'ready') {
        throw new Error('Spoken/audio Chinese/Japanese task must carry audio+spoken hold ' + q.id);
      }
    }
    if (['spanish-lang', 'french-lang'].includes(q.course) && q.type === 'short') {
      if (q.number === 2 && (!q.requiresAudio || !q.publicationHold || q.status === 'ready')) {
        throw new Error('Task 2 Argumentative Essay requires Source 3 audio hold ' + q.id);
      }
      if (q.number >= 3 && (!q.requiresSpokenResponse || !q.publicationHold || q.status === 'ready')) {
        throw new Error('Task 3/4 Speaking requires spoken recorder hold ' + q.id);
      }
    }

    // Unique crop geometry within source
    const signature = JSON.stringify(q.regions.map(r => [r.page, ...r.bbox.map(Math.round)]));
    if (geometry.has(signature)) throw new Error('Repeated crop geometry ' + q.id);
    geometry.add(signature);

    if (q.type === 'choice') {
      const labels = 'ABCD';
      if (
        !Array.isArray(q.optionLabels) ||
        q.optionLabels.length !== 4 ||
        q.optionLabels.some((label, i) => label !== labels[i]) ||
        !q.answer ||
        !q.optionLabels.includes(q.answer) ||
        q.answerPages?.length !== 1
      ) {
        throw new Error('Invalid Phase 4 MCQ optionLabels or answer key ' + q.id);
      }
    } else {
      const wantPts = frqPoints[q.number - 1];
      if (!q.manualOnly || q.answer || q.criteria || q.scoringPoints?.length || q.maxPoints !== wantPts) {
        throw new Error('Invalid Phase 4 FRQ manual scoring or maxPoints ' + q.id);
      }
      if (hasOfficialSg) {
        if (!q.answerPages?.length) throw new Error('Missing expected official SG pages ' + q.id);
        for (const page of q.answerPages) {
          if (!Number.isInteger(page) || page < 1 || rubricPages.has(page)) {
            throw new Error('Invalid or overlapping SG page ' + page + ' on ' + q.id);
          }
          rubricPages.add(page);
        }
      } else {
        if (q.answerPages?.length || q.status === 'ready') {
          throw new Error('Un-rubriced Phase 4 FRQ cannot have answerPages or ready status ' + q.id);
        }
      }
    }

    if (
      !preSeal &&
      q.status === 'ready' &&
      (q.multiSelect ||
        q.publicationHold ||
        q.requiresAudio ||
        q.requiresSpokenResponse ||
        q.type !== 'choice' ||
        !q.answer ||
        !q.answerPages?.length ||
        !q.surfaceVerified ||
        q.reviewFlags?.length)
    ) {
      throw new Error('Unverified Phase 4 ready question in pre-import batch ' + q.id);
    }
  }

  if (remaining.size) throw new Error('Missing items in ' + sourceId + ': ' + [...remaining].join(','));
  return { passed: true, expectedTotal: expectedNumbers.length, actualTotal: questions.length, expectedNumbers };
}
