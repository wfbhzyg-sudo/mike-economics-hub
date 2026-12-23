import reviewed from './phase3-reviewed-layout.json' with { type: 'json' };
import { phase3QuestionPage } from '../../homework-server/phase3-pages.mjs';

// Independent catalogue from printed section ranges across all 89 Phase 3 exams,
// including officially shortened 2016 released booklets (49 MCQs), 2015-2017 7-FRQ History exams,
// and the single scanner-omitted page -24- (Q33) in ap-english-lang-2024-mcq-na-full.
// Per source: [lastOrdinaryMcq, extension131Count, frqCount, excludedNumbers].
const ranges = {
  "ap-comp-gov-2020-mcq-ap-2019": [55, 0, 0, []],
  "ap-comp-gov-2023-frq-set-1": [0, 0, 4, []],
  "ap-comp-gov-2023-frq-set-2": [0, 0, 4, []],
  "ap-comp-gov-2024-frq-set-1": [0, 0, 4, []],
  "ap-comp-gov-2024-frq-set-2": [0, 0, 4, []],
  "ap-english-lang-2012-mcq-language-2012": [55, 0, 0, []],
  "ap-english-lang-2013-mcq-language-2013": [55, 0, 0, []],
  "ap-english-lang-2014-mcq-language-2014": [55, 0, 0, []],
  "ap-english-lang-2015-frq": [0, 0, 3, []],
  "ap-english-lang-2015-mcq-language-2015": [55, 0, 0, []],
  "ap-english-lang-2016-frq": [0, 0, 3, []],
  "ap-english-lang-2016-mcq-language-2016": [55, 0, 0, []],
  "ap-english-lang-2017-frq": [0, 0, 3, []],
  "ap-english-lang-2017-mcq-2017": [55, 0, 0, []],
  "ap-english-lang-2018-frq": [0, 0, 3, []],
  "ap-english-lang-2018-mcq-2018": [55, 0, 0, []],
  "ap-english-lang-2019-frq": [0, 0, 3, []],
  "ap-english-lang-2021-frq": [0, 0, 3, []],
  "ap-english-lang-2022-frq": [0, 0, 3, []],
  "ap-english-lang-2023-frq-set-1": [0, 0, 3, []],
  "ap-english-lang-2023-frq-set-2": [0, 0, 3, []],
  "ap-english-lang-2024-frq-set-1": [0, 0, 3, []],
  "ap-english-lang-2024-frq-set-2": [0, 0, 3, []],
  "ap-english-lang-2024-mcq-apac": [45, 0, 3, []],
  "ap-english-lang-2024-mcq-na-full": [45, 0, 3, [33]],
  "ap-english-lang-2025-frq-set-1": [0, 0, 3, []],
  "ap-english-lang-2025-frq-set-2": [0, 0, 3, []],
  "ap-euro-history-2016-mcq-ap-2016": [49, 0, 0, []],
  "ap-euro-history-2016-mcq-practice-exam-ap-2015": [55, 0, 0, []],
  "ap-euro-history-2017-mcq-ap-2017": [55, 0, 0, []],
  "ap-euro-history-2019-frq": [0, 0, 8, []],
  "ap-euro-history-2021-frq-set-1": [0, 0, 8, []],
  "ap-euro-history-2022-frq": [0, 0, 8, []],
  "ap-euro-history-2023-frq-set-1": [0, 0, 8, []],
  "ap-euro-history-2023-frq-set-2": [0, 0, 8, []],
  "ap-euro-history-2024-frq-set-1": [0, 0, 8, []],
  "ap-euro-history-2024-frq-set-2": [0, 0, 8, []],
  "ap-euro-history-2024-mcq-apac": [55, 0, 8, []],
  "ap-human-geography-2016-mcq-released-scan": [75, 0, 0, []],
  "ap-human-geography-2017-frq": [0, 0, 3, []],
  "ap-human-geography-2018-frq": [0, 0, 3, []],
  "ap-human-geography-2019-frq-set-1": [0, 0, 3, []],
  "ap-human-geography-2019-frq-set-2": [0, 0, 3, []],
  "ap-human-geography-2019-mcq-2019": [75, 0, 0, []],
  "ap-human-geography-2021-frq-set-1": [0, 0, 3, []],
  "ap-human-geography-2021-frq-set-2": [0, 0, 3, []],
  "ap-human-geography-2022-frq-set-1": [0, 0, 3, []],
  "ap-human-geography-2022-frq-set-2": [0, 0, 3, []],
  "ap-human-geography-2023-frq-set-1": [0, 0, 3, []],
  "ap-human-geography-2023-frq-set-2": [0, 0, 3, []],
  "ap-human-geography-2024-frq-set-1": [0, 0, 3, []],
  "ap-human-geography-2024-frq-set-2": [0, 0, 3, []],
  "ap-human-geography-2024-mcq-2024": [60, 0, 3, []],
  "ap-human-geography-2025-frq-set-1": [0, 0, 3, []],
  "ap-human-geography-2025-frq-set-2": [0, 0, 3, []],
  "ap-us-history-2015-frq": [0, 0, 7, []],
  "ap-us-history-2016-frq": [0, 0, 7, []],
  "ap-us-history-2016-mcq-ap-ush-2016": [49, 0, 0, []],
  "ap-us-history-2017-frq": [0, 0, 7, []],
  "ap-us-history-2017-mcq-ap-ush-2017": [55, 0, 0, []],
  "ap-us-history-2018-frq": [0, 0, 8, []],
  "ap-us-history-2018-mcq-ap-ush-2018": [55, 0, 0, []],
  "ap-us-history-2019-frq": [0, 0, 8, []],
  "ap-us-history-2019-mcq-ap-2019": [55, 0, 0, []],
  "ap-us-history-2021-frq": [0, 0, 8, []],
  "ap-us-history-2022-frq": [0, 0, 8, []],
  "ap-us-history-2023-frq-set-1": [0, 0, 8, []],
  "ap-us-history-2023-frq-set-2": [0, 0, 8, []],
  "ap-us-history-2024-frq-set-1": [0, 0, 8, []],
  "ap-us-history-2024-frq-set-2": [0, 0, 8, []],
  "ap-us-history-2024-mcq-apac": [55, 0, 8, []],
  "ap-us-history-2025-frq-set-1": [0, 0, 8, []],
  "ap-us-history-2025-frq-set-2": [0, 0, 8, []],
  "ap-us-history-2025-mcq-2025-ap": [55, 0, 3, []],
  "ap-world-history-2013-mcq-ap-world-history-2013-practice-exam-and-an": [70, 0, 0, []],
  "ap-world-history-2016-mcq-ap-world-2016": [70, 0, 0, []],
  "ap-world-history-2017-mcq-ap-world-2017": [55, 0, 0, []],
  "ap-world-history-2018-frq": [0, 0, 8, []],
  "ap-world-history-2019-frq": [0, 0, 8, []],
  "ap-world-history-2020-mcq-ap-world-2019": [55, 0, 0, []],
  "ap-world-history-2021-frq": [0, 0, 8, []],
  "ap-world-history-2022-frq": [0, 0, 8, []],
  "ap-world-history-2023-frq-set-1": [0, 0, 8, []],
  "ap-world-history-2023-frq-set-2": [0, 0, 8, []],
  "ap-world-history-2024-frq-set-1": [0, 0, 8, []],
  "ap-world-history-2024-frq-set-2": [0, 0, 8, []],
  "ap-world-history-2024-mcq-ap-world-2024": [55, 0, 8, []],
  "ap-world-history-2025-frq-set-1": [0, 0, 8, []],
  "ap-world-history-2025-frq-set-2": [0, 0, 8, []],
};

export function phase3Contract(sourceId, questions, { preSeal = false } = {}) {
  const spec = Object.hasOwn(ranges, sourceId) && ranges[sourceId];
  if (!spec || !Array.isArray(questions)) throw new Error('Unknown Phase 3 source ' + sourceId);
  const [last, extension, written, excluded] = spec;
  const expectedNumbers = [];
  for (let i = 1; i <= last; i++) if (!excluded.includes(i)) expectedNumbers.push(i);
  for (let i = 0; i < extension; i++) expectedNumbers.push(131 + i);
  for (let i = 1; i <= written; i++) if (!excluded.includes(-i)) expectedNumbers.push(-i);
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
      throw new Error('Unexpected or repeated question ' + q.id);
    }
    if (
      !q.regions?.length ||
      q.regions.length !== q.questionImages?.length ||
      q.regions.some(
        r =>
          !Number.isInteger(r.page) ||
          r.page < 1 || (!preSeal && !phase3QuestionPage(sourceId, r.page)) ||
          (sourceId === 'ap-world-history-2024-mcq-ap-world-2024' && r.page > 41) ||
          r.bbox?.length !== 4 ||
          !r.bbox.every(Number.isFinite) ||
          r.bbox[2] <= r.bbox[0] ||
          r.bbox[3] <= r.bbox[1]
      )
    ) {
      throw new Error('Invalid Phase 3 crop ' + q.id);
    }
    if (!preSeal) {
      const choice = q.type === 'choice';
      const fix = reviewed[sourceId]?.items[(choice ? 'm' : 'f') + q.number];
      if (fix?.rects && (fix.rects.length !== q.regions.length ||
          fix.rects.some(([page], i) => q.regions[i].page !== page || Boolean(q.regions[i].shared) !== (i < fix.shared)))) {
        throw new Error('Reviewed material order or page changed ' + q.id);
      }
      const missingPage = sourceId === 'ap-english-lang-2024-mcq-na-full' && q.number >= 34 && q.number <= 39;
      const marked = sourceId === 'ap-world-history-2024-mcq-ap-world-2024' && [25,49].includes(q.number);
      if ((missingPage || marked || fix?.hold) && !q.publicationHold) throw new Error('Missing publication hold ' + q.id);
      if (fix?.answer && (q.answer !== fix.answer[0] || q.answerPages?.length !== 1 || q.answerPages[0] !== fix.answer[1])) {
        throw new Error('Reviewed key mismatch ' + q.id);
      }
      if (sourceId === 'ap-human-geography-2024-mcq-2024' && q.answer) throw new Error('Student answer ' + q.id);
      if (/^ap-world-history-201/.test(sourceId) && q.status === 'ready') throw new Error('Legacy scope ' + q.id);
      if (fix?.sg && JSON.stringify(q.answerPages) !== JSON.stringify(fix.sg)) throw new Error('Wrong SG binding ' + q.id);
      if (!choice) {
        const history = ['us-history','euro-history','world-history'].includes(q.course) && written >= 7;
        if (!q.manualOnly || q.answer || q.criteria || q.scoringPoints?.length || q.maxPoints !==
            (fix?.points ?? (history ? (q.number <= 4 ? 3 : q.number === 5 ? 7 : 6) : q.maxPoints)) ||
            (history && (q.rawPrintedNumber ?? q.number) !== (q.number <= 4 ? q.number : q.number - 4))) {
          throw new Error('Invalid manual scoring ' + q.id);
        }
        for (const page of q.answerPages) {
          if (!Number.isInteger(page) || page < 1 || rubricPages.has(page)) throw new Error('Invalid SG page ' + q.id);
          rubricPages.add(page);
        }
      }
    }
    const signature = JSON.stringify(q.regions.map(r => [r.page, ...r.bbox.map(Math.round)]));
    if (geometry.has(signature)) throw new Error('Repeated crop ' + q.id);
    geometry.add(signature);
    if (q.type === 'choice') {
      const want5 = q.course === 'english-lang' || q.course === 'human-geography';
      const labels = want5 ? 'ABCDE' : 'ABCD';
      if (!Array.isArray(q.optionLabels) || q.optionLabels.length !== labels.length || q.optionLabels.some((label, i) => label !== labels[i]) || (q.answer && !q.optionLabels.includes(q.answer))) {
        throw new Error('Invalid Phase 3 optionLabels or answer ' + q.id);
      }
    }
    if (
      !preSeal &&
      q.status === 'ready' &&
      (q.multiSelect ||
        q.publicationHold ||
        q.type !== 'choice' ||
        !q.answer ||
        !q.answerPages?.length ||
        !q.surfaceVerified ||
        q.reviewFlags?.length)
    ) {
      throw new Error('Unverified Phase 3 question ' + q.id);
    }
  }
  if (remaining.size) throw new Error('Missing items in ' + sourceId + ' ' + [...remaining].join(','));
  return { passed: remaining.size === 0, expectedTotal: expectedNumbers.length, actualTotal: questions.length, expectedNumbers };
}
