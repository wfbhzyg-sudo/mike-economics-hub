import test from 'node:test';
import assert from 'node:assert/strict';
import { automaticGradeReady } from '../homework/library-grading.js';
import { validateSelection, requirePublishable, phaseOneQuestion } from '../homework-server/library-model.mjs';
import { questionEligible } from '../homework-server/self-practice-model.mjs';
import { phase3Contract } from '../scripts/ap-bank/phase3-review-contract.mjs';

const base4 = {
  id: 'ap-us-history-2017-mcq-ap-ush-2017-mcq-1',
  unitId: 'us-history-unit-1',
  course: 'us-history',
  topic: '1.1',
  apBankPhase: 3,
  answer: 'B',
  status: 'ready',
  type: 'choice',
  surfaceVerified: true,
  reviewFlags: [],
  questionImages: ['img1'],
  optionLabels: ['A', 'B', 'C', 'D'],
};

test('Phase 3 enforces publicationHold, optionLabels validation, and phaseOneQuestion draft guards across all 6 humanities subjects', () => {
  for (const cid of ['world-history', 'us-history', 'euro-history', 'human-geography', 'comp-gov', 'english-lang']) {
    assert.equal(phaseOneQuestion({ id: `ap-${cid}-2024-mcq-1`, sourceId: `ap-${cid}-2024-mcq` }), true);
  }
  for (const more of [
    { publicationHold: 'preselected_answer_on_source' },
    { publicationHold: 'missing_shared_passage_page_24_in_raw_pdf' },
    { answer: 'E' }, // illegal 5th option on 4-option AP History
    { reviewFlags: ['pre_2020_world_history_verify_1200ce_modern_ced_scope'] },
  ]) {
    const bad = { ...base4, ...more };
    if (bad.publicationHold || bad.answer === 'E') {
      assert.equal(automaticGradeReady(bad), false);
    }
    assert.equal(
      questionEligible(bad, { unit: { id: 'us-history-unit-1', topics: [{ id: '1.1' }] }, imageExists: () => true }),
      false
    );
    assert.throws(() => requirePublishable(bad));
    for (const requireReady of [true, false]) {
      if (bad.publicationHold) {
        assert.throws(() => validateSelection([bad.id], [bad], { requireReady }));
      }
    }
  }
  assert.equal(automaticGradeReady(base4), true);
  assert.doesNotThrow(() => requirePublishable(base4));
});

test('Phase 3 contract enforces 89-exam catalogue, 4 vs 5 optionLabels, and blocks misbound World History 2024 pages > 41', () => {
  const sid = 'ap-world-history-2024-mcq-ap-world-2024';
  const mcqs = Array.from({ length: 55 }, (_, i) => ({
    ...base4,
    id: `${sid}-mcq-${i + 1}`,
    number: i + 1,
    course: 'world-history',
    unitId: 'world-history-unit-1',
    sourceId: sid,
    status: 'needs_review',
    surfaceVerified: false,
    publicationHold: [25,49].includes(i+1) ? 'preselected_answer_on_source' : undefined,
    reviewFlags: ['no_reliable_key'],
    answer: '',
    regions: [{ page: 2 + Math.floor(i / 2), bbox: [20, 40 + (i % 2) * 300, 300, 280 + (i % 2) * 300] }],
    questionImages: [`m-${i}`],
    answerPages: [],
  }));
  const frqs = Array.from({ length: 8 }, (_, i) => ({
    id: `${sid}-frq-${i + 1}`,
    number: i + 1,
    type: 'short',
    course: 'world-history',
    unitId: 'world-history-unit-1',
    sourceId: sid,
    status: 'needs_review',
    surfaceVerified: false,
    manualOnly: true,
    rawPrintedNumber: i < 4 ? i + 1 : i - 3,
    maxPoints: i < 4 ? 3 : i === 4 ? 7 : 6,
    reviewFlags: ['missing_question_rubric'],
    regions: [{ page: 34 + i, bbox: [25, 45, 580, 720] }],
    questionImages: [`f-${i}`],
    answerPages: [],
  }));
  for (const question of mcqs) {
    const fix = reviewed[sid].items['m' + question.number];
    if (fix) {
      question.regions = fix.rects.map(([page,...bbox], i) => ({page,bbox,shared:i<fix.shared}));
      question.questionImages = question.regions.map((_,i) => question.id + '-' + i);
    }
  }
  const all = [...mcqs, ...frqs];
  const change = (index, patch) => all.map((q,i) => i === index ? {...q,...patch} : q);
  assert.throws(() => phase3Contract(sid, change(0,{optionLabels:['A','B','B','D']})), /optionLabels/);
  assert.throws(() => phase3Contract(sid, change(24,{publicationHold:undefined})), /hold/);
  assert.throws(() => phase3Contract(sid, change(59,{maxPoints:3})), /scoring/);
  assert.throws(() => phase3Contract(sid, change(55,{answerPages:[4,4]})), /SG/);
  assert.equal(phase3Contract(sid, all).expectedTotal, 63);

  // Reject misbound p.42-88 APUSH page leaking into World History 2024
  assert.throws(() =>
    phase3Contract(sid, [{ ...mcqs[0], regions: [{ page: 42, bbox: [20, 40, 300, 280] }] }, ...all.slice(1)])
  );
  // Reject 5-option label set on 4-option World History
  assert.throws(() =>
    phase3Contract(sid, [{ ...mcqs[0], optionLabels: ['A', 'B', 'C', 'D', 'E'] }, ...all.slice(1)])
  );
  // Reject duplicate crop geometry
  assert.throws(() =>
    phase3Contract(sid, [{ ...mcqs[0], regions: mcqs[1].regions }, ...all.slice(1)])
  );
  // Reject missing items
  assert.throws(() => phase3Contract(sid, all.slice(1)), /Missing/);
});

import reviewed from '../scripts/ap-bank/phase3-reviewed-layout.json' with { type: 'json' };
import { phase3QuestionPage } from '../homework-server/phase3-pages.mjs';
import { parseExplicitQuestionColonKeys, parseDescriptorAlignmentTable } from '../scripts/ap-bank/official-key-parser.mjs';

test('Phase 3 continuation keys, reviewed scan and section limits', () => {
  assert.equal(parseDescriptorAlignmentTable(['Question Topic Sub-Topic Answer % Correct\n 30  Differences  D  68']).descriptors.get(30).answer, 'D');
  assert.equal(parseExplicitQuestionColonKeys(['Answer Key for AP World History\nQuestion26: A']).keys.get(26), 'A');
  assert.equal(phase3QuestionPage('ap-us-history-2025-mcq-2025-ap',21),false);
  assert.equal(phase3QuestionPage('ap-english-lang-2012-mcq-language-2012',68),false);
  const wh = reviewed['ap-world-history-2016-mcq-ap-world-2016'].items;
  assert.equal([18,19,20,21,22,24].map(n=>wh['m'+n].answer[0]).join(''),'CBCACB');
  assert.deepEqual(reviewed['ap-us-history-2018-mcq-ap-ush-2018'].items.m26.rects.map(r=>r[0]),[30,31]);
  assert.deepEqual(reviewed['ap-english-lang-2024-mcq-apac'].items.m13.rects.map(r=>r[0]),[12,11,11]);
});

test('Phase 3 European DBQs end before the essay, stop card and publisher QR pages', () => {
  for (const [year, id, last] of [[2021, 'set-1', 12], [2022, '', 13]]) {
    const source = 'ap-euro-history-' + year + '-frq' + (id ? '-' + id : '');
    const pages = reviewed[source].items.f5.rects.map(r => r[0]);
    assert.deepEqual(pages, Array.from({length:last - 6}, (_,i) => i + 7));
  }
});

test('Phase 3 SG and exclusions are question-specific', () => {
  const wh=reviewed['ap-world-history-2022-frq'].items;
  assert.deepEqual([wh.f2.sg,wh.f3.sg,wh.f4.sg], [[4],[5,6],[7]]);
  const en=reviewed['ap-english-lang-2024-frq-set-1'].items;
  assert.deepEqual([en.f1.sg,en.f2.sg,en.f3.sg], [[1,2,3,4],[5,6,7,8],[9,10,11,12]]);
  assert.match(reviewed['ap-english-lang-2013-mcq-language-2013'].items.m52.hold, /not_used_in_scoring/);
});
