// Independent catalogue from printed section ranges, including omitted and void numbers.
// Per source: last ordinary MCQ, number starting at 131, FRQ count, exclusions.
const ranges = {
  "ap-biology-2013-mcq-ap-bio-2013": [53, 0, 0, []],
  "ap-biology-2014-mcq-ap-bio-2014": [53, 0, 0, []],
  "ap-biology-2015-frq": [0, 0, 8, []],
  "ap-biology-2015-mcq-ap-bio-2015": [53, 0, 0, [29]],
  "ap-biology-2016-frq": [0, 0, 8, []],
  "ap-biology-2016-mcq-ap-bio-2016": [53, 0, 0, []],
  "ap-biology-2017-frq": [0, 0, 8, []],
  "ap-biology-2017-mcq-ap-bio-2017": [53, 0, 0, []],
  "ap-biology-2018-frq": [0, 0, 8, []],
  "ap-biology-2018-mcq-ap-bio-2018": [53, 0, 0, []],
  "ap-biology-2019-frq": [0, 0, 8, []],
  "ap-biology-2020-mcq-ap-bio-2020-1": [60, 0, 0, []],
  "ap-biology-2021-frq": [0, 0, 6, []],
  "ap-biology-2021-sample-scan": [14, 0, 6, []],
  "ap-biology-2022-frq": [0, 0, 6, []],
  "ap-biology-2022-mcq-ap-bio-2022": [60, 0, 0, []],
  "ap-biology-2023-frq": [0, 0, 6, []],
  "ap-biology-2023-mcq-ap-bio-2023": [60, 0, 0, []],
  "ap-biology-2024-frq": [0, 0, 6, []],
  "ap-biology-2024-mcq-bio24": [60, 0, 0, []],
  "ap-biology-2025-frq": [0, 0, 6, []],
  "ap-chemistry-2013-mcq-ap-chem-2013": [60, 0, 0, []],
  "ap-chemistry-2014-frq": [0, 0, 7, []],
  "ap-chemistry-2014-mcq-ap-chem-2014": [50, 0, 0, []],
  "ap-chemistry-2015-frq": [0, 0, 7, []],
  "ap-chemistry-2015-mcq-ap-chem-2015": [50, 0, 0, []],
  "ap-chemistry-2016-frq": [0, 0, 7, []],
  "ap-chemistry-2016-mcq-ap-chem-2016": [50, 0, 0, []],
  "ap-chemistry-2017-frq": [0, 0, 7, []],
  "ap-chemistry-2017-mcq-ap-chem-2017": [50, 0, 0, []],
  "ap-chemistry-2018-frq": [0, 0, 7, []],
  "ap-chemistry-2018-mcq-vector-ipe": [50, 0, 0, []],
  "ap-chemistry-2019-frq": [0, 0, 7, []],
  "ap-chemistry-2019-mcq-ap-chem-2019": [50, 0, 0, []],
  "ap-chemistry-2021-frq": [0, 0, 7, []],
  "ap-chemistry-2021-mcq-ap-chem-2021": [60, 0, 0, []],
  "ap-chemistry-2021-sample-scan": [15, 0, 3, []],
  "ap-chemistry-2022-frq": [0, 0, 7, []],
  "ap-chemistry-2022-mcq-ap-chem-2022": [57, 0, 0, []],
  "ap-chemistry-2023-frq": [0, 0, 7, []],
  "ap-chemistry-2023-mcq-ap-chem-2023": [60, 0, 0, []],
  "ap-chemistry-2024-frq": [0, 0, 7, []],
  "ap-chemistry-2024-mcq-qp-2024-chemistry": [60, 0, 0, []],
  "ap-chemistry-2025-frq": [0, 0, 7, []],
  "ap-chemistry-2025-mcq-2025-ap": [40, 0, 0, []],
  "ap-csa-2014-mcq-ap-csa-2014": [40, 0, 0, []],
  "ap-csa-2015-frq": [0, 0, 4, []],
  "ap-csa-2015-mcq-ap-csa-2015": [40, 0, 0, []],
  "ap-csa-2016-frq": [0, 0, 4, []],
  "ap-csa-2017-frq": [0, 0, 4, []],
  "ap-csa-2018-frq": [0, 0, 4, []],
  "ap-csa-2019-frq": [0, 0, 4, []],
  "ap-csa-2019-mcq-ap-csa-2019": [40, 0, 0, []],
  "ap-csa-2021-frq": [0, 0, 4, []],
  "ap-csa-2022-frq": [0, 0, 4, []],
  "ap-csa-2023-frq": [0, 0, 4, []],
  "ap-csa-2024-frq": [0, 0, 4, []],
  "ap-csa-2024-mcq-2024-cs": [40, 0, 4, []],
  "ap-csa-2025-frq": [0, 0, 4, []],
  "ap-csa-2025-mcq-ap-csa-a": [40, 0, 2, [9]],
  "ap-csp-2016-mcq-csp-2016": [74, 0, 0, []],
  "ap-csp-2018-mcq-2018-csp": [66, 8, 0, []],
  "ap-csp-2020-mcq-ap-computer-science": [60, 7, 0, []],
  "ap-csp-2021-mcq-ap-computer-science": [62, 8, 0, []],
  "ap-csp-2024-frq-set-1": [0, 0, 2, []],
  "ap-csp-2024-frq-set-2": [0, 0, 2, []],
  "ap-csp-2024-mcq-csp2024": [62, 8, 0, []],
  "ap-physics-1-2014-mcq-ap-physics-1-2014": [50, 0, 0, []],
  "ap-physics-1-2015-frq": [0, 0, 5, []],
  "ap-physics-1-2015-mcq-ap-physics-1-2015": [36, 4, 0, [6]],
  "ap-physics-1-2016-frq": [0, 0, 5, []],
  "ap-physics-1-2016-mcq-ap-physics-1-2016": [36, 4, 0, []],
  "ap-physics-1-2017-frq": [0, 0, 5, []],
  "ap-physics-1-2017-mcq-ap-physics-1-2017": [36, 4, 0, []],
  "ap-physics-1-2018-frq": [0, 0, 5, []],
  "ap-physics-1-2018-mcq-ap-physics-1-2018": [36, 4, 0, []],
  "ap-physics-1-2019-frq": [0, 0, 5, []],
  "ap-physics-1-2019-mcq-ap-physics-1-2019": [36, 4, 0, [9]],
  "ap-physics-1-2021-frq": [0, 0, 5, []],
  "ap-physics-1-2021-mcq-tb-internationalexam": [50, 0, 0, []],
  "ap-physics-1-2021-sample-scan": [12, 0, 2, []],
  "ap-physics-1-2022-frq": [0, 0, 5, []],
  "ap-physics-1-2022-mcq-ap-physics-1-2022": [45, 5, 0, []],
  "ap-physics-1-2023-frq": [0, 0, 5, []],
  "ap-physics-1-2023-mcq-ap-physics-1-2023": [45, 5, 0, []],
  "ap-physics-1-2024-frq": [0, 0, 5, []],
  "ap-physics-1-2024-mcq-qp-2024-physics-1": [45, 5, 0, []],
  "ap-physics-1-2025-frq": [0, 0, 4, []],
  "ap-physics-2-2014-mcq-ap-physics-2-2014": [50, 0, 0, []],
  "ap-physics-2-2015-frq": [0, 0, 4, []],
  "ap-physics-2-2015-mcq-ap-physics-2-2015": [36, 4, 0, []],
  "ap-physics-2-2016-frq": [0, 0, 4, []],
  "ap-physics-2-2016-mcq-ap-physics-2-2016": [36, 4, 0, [3]],
  "ap-physics-2-2017-frq": [0, 0, 4, []],
  "ap-physics-2-2017-mcq-ap-physics-2-2017": [36, 4, 0, []],
  "ap-physics-2-2018-frq": [0, 0, 4, []],
  "ap-physics-2-2018-mcq-2018": [36, 4, 0, []],
  "ap-physics-2-2019-frq": [0, 0, 4, []],
  "ap-physics-2-2019-mcq-2019": [36, 4, 0, []],
  "ap-physics-2-2021-frq": [0, 0, 4, []],
  "ap-physics-2-2021-mcq-ap-2-2021-1": [12, 0, 2, []],
  "ap-physics-2-2022-frq": [0, 0, 4, []],
  "ap-physics-2-2023-frq": [0, 0, 4, []],
  "ap-physics-2-2024-frq": [0, 0, 4, []],
  "ap-physics-2-2024-mcq-2-2024": [45, 5, 0, []],
  "ap-physics-c-em-2012-mcq-ap-em-2012": [35, 0, 0, []],
  "ap-physics-c-em-2013-mcq-ap-em-2013": [35, 0, 0, []],
  "ap-physics-c-em-2014-mcq-ap-em-2014": [35, 0, 0, []],
  "ap-physics-c-em-2015-mcq-ap-em-2015": [35, 0, 0, []],
  "ap-physics-c-em-2016-mcq-ap-em-2016": [35, 0, 0, []],
  "ap-physics-c-em-2017-mcq-ap-em-2017": [35, 0, 0, []],
  "ap-physics-c-em-2018-mcq-ap-em-2018": [35, 0, 0, []],
  "ap-physics-c-em-2019-mcq-ap-em-2019": [35, 0, 0, []],
  "ap-physics-c-em-2021-mcq-2021-form-i": [35, 0, 0, []],
  "ap-physics-c-em-2022-mcq-2022-form-i": [35, 0, 0, []],
  "ap-physics-c-em-2023-mcq-2023-form-i": [35, 0, 0, []],
  "ap-physics-c-em-2024-mcq-ap-physics-c-electri": [35, 0, 3, []],
  "ap-physics-c-em-2025-mcq-apac-synth": [40, 0, 4, []],
  "ap-physics-c-mech-2012-mcq-ap-mechanics-2012": [35, 0, 0, []],
  "ap-physics-c-mech-2013-mcq-ap-mechanics-2013": [35, 0, 0, []],
  "ap-physics-c-mech-2014-mcq-ap-mechanics-2014": [35, 0, 0, []],
  "ap-physics-c-mech-2015-frq": [0, 0, 3, []],
  "ap-physics-c-mech-2015-mcq-ap-mechanics-2015": [35, 0, 0, []],
  "ap-physics-c-mech-2016-frq": [0, 0, 3, []],
  "ap-physics-c-mech-2016-mcq-ap-mechanics-2016": [35, 0, 0, []],
  "ap-physics-c-mech-2017-frq": [0, 0, 3, []],
  "ap-physics-c-mech-2017-mcq-ap-mechanics-2017": [35, 0, 0, []],
  "ap-physics-c-mech-2018-frq": [0, 0, 3, []],
  "ap-physics-c-mech-2018-mcq-ap-mechanics-2018": [35, 0, 0, []],
  "ap-physics-c-mech-2019-frq-set-1": [0, 0, 3, []],
  "ap-physics-c-mech-2019-frq-set-2": [0, 0, 3, []],
  "ap-physics-c-mech-2019-mcq-c-2019": [35, 0, 0, []],
  "ap-physics-c-mech-2021-frq-set-1": [0, 0, 3, []],
  "ap-physics-c-mech-2021-frq-set-2": [0, 0, 3, []],
  "ap-physics-c-mech-2021-sample-scan": [9, 0, 0, []],
  "ap-physics-c-mech-2022-frq-set-1": [0, 0, 3, []],
  "ap-physics-c-mech-2022-frq-set-2": [0, 0, 3, []],
  "ap-physics-c-mech-2023-frq-set-1": [0, 0, 3, []],
  "ap-physics-c-mech-2023-frq-set-2": [0, 0, 3, []],
  "ap-physics-c-mech-2024-frq-set-1": [0, 0, 3, []],
  "ap-physics-c-mech-2024-frq-set-2": [0, 0, 3, []],
  "ap-physics-c-mech-2024-mcq-ap-c": [35, 0, 3, []],
  "ap-physics-c-mech-2025-frq": [0, 0, 4, []],
};

export function phase2Contract(sourceId, questions) {
  const spec = Object.hasOwn(ranges, sourceId) && ranges[sourceId];
  if (!spec || !Array.isArray(questions)) throw new Error('Unknown Phase 2 source ' + sourceId);
  const [last, extension, written, excluded] = spec;
  const expectedNumbers = [];
  for (let i = 1; i <= last; i++) if (!excluded.includes(i)) expectedNumbers.push(i);
  for (let i = 0; i < extension; i++) expectedNumbers.push(131 + i);
  for (let i = 1; i <= written; i++) expectedNumbers.push(-i);
  const remaining = new Set(expectedNumbers);
  const geometry = new Set();
  for (const q of questions) {
    if (q.sourceId !== sourceId || !Number.isSafeInteger(q.number) || q.number <= 0 ||
        !remaining.delete(q.type === 'choice' ? q.number : q.type === 'short' ? -q.number : 0)) {
      throw new Error('Unexpected or repeated question ' + q.id);
    }
    if (!q.regions?.length || q.regions.length !== q.questionImages?.length ||
        q.regions.some(r => !Number.isInteger(r.page) || r.page < 1 || r.bbox?.length !== 4 ||
          !r.bbox.every(Number.isFinite) || r.bbox[2] <= r.bbox[0] || r.bbox[3] <= r.bbox[1])) {
      throw new Error('Invalid Phase 2 crop ' + q.id);
    }
    const signature = JSON.stringify(q.regions.map(r => [r.page,...r.bbox.map(Math.round)]));
    if (geometry.has(signature)) throw new Error('Repeated crop ' + q.id);
    geometry.add(signature);
    if (q.multiSelect && (q.answer || q.correctAnswers?.length !== 2 ||
        new Set(q.correctAnswers).size !== 2 || !q.correctAnswers.every(c => q.optionLabels.includes(c)))) {
      throw new Error('Incomplete multiple response ' + q.id);
    }
    if (q.status === 'ready' && (q.multiSelect || q.publicationHold || q.type !== 'choice' ||
        !q.answerPages?.length || !q.surfaceVerified || q.reviewFlags?.length)) {
      throw new Error('Unverified Phase 2 question ' + q.id);
    }
  }
  if (remaining.size) throw new Error('Missing items in ' + sourceId + ' ' + [...remaining].join(','));
  return { passed: remaining.size === 0, expectedTotal: expectedNumbers.length, actualTotal: questions.length, expectedNumbers };
}
