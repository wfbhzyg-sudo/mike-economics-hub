import test from 'node:test';
import assert from 'node:assert/strict';
import { subjectIds, subjectInfo, namedSubject } from '../homework/subject-catalog.js';
import { pageLayout, groundQuestion } from '../homework-server/mcq-layout.mjs';
import { archiveSection } from '../homework-server/library-sections.mjs';
import { TARGET_AP_SUBJECTS, SKIPPED_SUBJECT_FOLDERS } from '../scripts/ap-bank/subject-registry.mjs';
import { buildCedUnits } from '../scripts/ap-bank/ced-topics.mjs';
import {
  parseExplicitQuestionColonKeys,
  parseDescriptorAlignmentTable,
  detectErrataNotes,
} from '../scripts/ap-bank/official-key-parser.mjs';
import { verifyMcqNumberContract } from '../scripts/ap-bank/slice-exam-pdf.mjs';
import { checkContent } from '../scripts/check-curriculum.mjs';

test('all 23 target AP subjects are registered and Economics, Psychology, Environmental Science folders are skipped', () => {
  assert.equal(TARGET_AP_SUBJECTS.length, 23);
  assert.equal(SKIPPED_SUBJECT_FOLDERS.size, 6);
  for (const s of TARGET_AP_SUBJECTS) {
    assert(subjectIds.includes(s.id), `missing subject ${s.id}`);
    assert.equal(subjectInfo(s.id).apReference, true);
    const units = buildCedUnits(s.id);
    assert.equal(units.length, s.units);
    assert.equal(checkContent({ units }).units, s.units);
  }
  assert.equal(namedSubject('AP 微积分 AB 1班'), 'calculus-ab');
  assert.equal(namedSubject('AP 微积分 BC 2班'), 'calculus-bc');
  assert.equal(namedSubject('AP 预备微积分'), 'precalculus');
  assert.equal(namedSubject('AP 物理 C 电磁学'), 'physics-c-em');
  assert.equal(namedSubject('AP 统计学'), 'statistics');
});

test('two-column MCQ layout grounds left and right columns independently and binds Questions X-Y shared stimuli', () => {
  const rows = [
    { text: '1. Which function is continuous at x = 0?', x: 42, y: 90, w: 220, h: 10 },
    { text: '(A) 1/x  (B) |x|  (C) tan x  (D) ln x', x: 54, y: 150, w: 210, h: 10 },
    { text: 'Questions 2-3 refer to the following table.', x: 42, y: 210, w: 220, h: 10 },
    { text: 'x: 1  2  3 | f(x): 4  5  6', x: 60, y: 245, w: 180, h: 12 },
    { text: '2. What is the value of f(2)?', x: 42, y: 295, w: 200, h: 10 },
    { text: '(A) 3  (B) 4  (C) 5  (D) 6', x: 54, y: 345, w: 200, h: 10 },
    // Right column on 600x800 page (x >= 0.47 * 600 = 282)
    { text: '3. Based on the table, what is f(3) - f(1)?', x: 312, y: 90, w: 220, h: 10 },
    { text: '(A) 1  (B) 2  (C) 3  (D) 4', x: 324, y: 145, w: 200, h: 10 },
    { text: '3.14 is approximately pi', x: 324, y: 165, w: 140, h: 10 }, // decimal must NOT become anchor 3
    { text: '4. Find the derivative of sin(2x).', x: 312, y: 240, w: 220, h: 10 },
    { text: '(A) cos(2x)  (B) 2cos(2x)  (C) -2cos(2x)  (D) 2sin(2x)', x: 324, y: 300, w: 220, h: 10 },
  ];

  const layout = pageLayout(rows, 600, 800);
  assert.equal(layout.twoColumn, true);
  assert.deepEqual(layout.anchors.map(a => `${a.col}:${a.number}`), ['left:1', 'left:2', 'right:3', 'right:4']);

  const q1 = groundQuestion({ number: '1' }, layout, 5);
  assert.equal(q1.regions.length, 1);
  assert(q1.regions[0].x < 0.1 && q1.regions[0].w < 0.48, 'Q1 stays within left column');
  assert(q1.regions[0].y + q1.regions[0].h < 205 / 800, 'Q1 stops before Questions 2-3 stimulus header');

  const q2 = groundQuestion({ number: '2' }, layout, 5);
  assert.equal(q2.regions.length, 2, 'Q2 includes shared table + stem');
  assert.equal(q2.regions[0].shared, true);
  assert.equal(q2.sharedMaterial, true);

  const q3 = groundQuestion({ number: '3' }, layout, 5);
  assert.equal(q3.regions.length, 2, 'Q3 in right column also receives Questions 2-3 shared stimulus');
  assert.equal(q3.regions[0].shared, true);
  assert(q3.regions[1].x >= 0.48 && q3.regions[1].w < 0.49, 'Q3 main body stays within right column');

  const q4 = groundQuestion({ number: '4' }, layout, 5);
  assert.equal(q4.regions.length, 1, 'Q4 does not receive Questions 2-3 stimulus');
});

test('archiveSection accepts newly registered AP subjects (4-option Calc BC and 5-skill Chemistry)', async () => {
  const store = new Map();
  const db = {
    get: async id => store.get(id),
    getMany: async ids => ids.map(id => store.get(id)).filter(Boolean),
    list: async kind => [...store.values()].filter(v => v.kind === kind),
    find: async (kind, filter) => [...store.values()].filter(v => v.kind === kind && v.sourceId === filter.sourceId),
    put: async (kind, val) => { store.set(val.id, { ...val, kind }); return val; },
    audit: async () => {},
    tx: async fn => fn({}),
  };

  const teacher = { id: 't1', role: 'teacher' };
  const unit = { id: 'chemistry-unit-3', owner: 't1', kind: 'library-unit', topics: [{ id: '3.1', title: 'Intermolecular Forces' }] };
  store.set(unit.id, unit);
  store.set('src-chem-2022', { id: 'src-chem-2022', kind: 'library-source', owner: 't1', fileId: 'pdf1', pages: 83, collection: 'exam', course: 'chemistry', unitId: unit.id });
  store.set('slice-img-1', { id: 'slice-img-1', kind: 'file', owner: 't1', purpose: 'question', mime: 'image/png' });

  const res = await archiveSection(db, teacher, 'src-chem-2022', unit, {
    title: 'AP Chemistry 2022 MCQ',
    first: 3,
    last: 30,
    keyPage: 80,
    items: [
      {
        type: 'choice',
        number: 1,
        topic: '3.1',
        skill: '4', // Science Practice 4 (Representing and Describing Data)
        searchText: 'Which substance has the highest boiling point?',
        optionLabels: ['A', 'B', 'C', 'D'],
        answer: 'C',
        answerPage: 81,
        slices: [{ fileId: 'slice-img-1', page: 4, bbox: [24, 60, 290, 240], shared: false }],
      },
    ],
  });
  assert.equal(res.count, 1);
  const savedQ = [...store.values()].find(v => v.kind === 'library-question');
  assert.equal(savedQ.course, 'chemistry');
  assert.deepEqual(savedQ.optionLabels, ['A', 'B', 'C', 'D']);
  assert.equal(savedQ.answer, 'C');
});

test('dual official answer tables, voided * items, errata detection, and split Calculus numbering validate cleanly', () => {
  const samplePages = [
    'Answer Key for AP Statistics\nPractice Exam, Section I\nQuestion 1: C   Question 2: A   Question 21: *',
    '2016 AP Statistics\nQuestion Descriptors and Performance Data\nMultiple-Choice Questions\nQuestion   Topic   Key   % Correct\n  1     Exploring Data     C     78\n  2     Probability        A     64\n  21    Inference          *     —',
    '答案更正：第 12 题原答案有误，现纠正为 B',
  ];
  const p1 = parseExplicitQuestionColonKeys(samplePages);
  const p2 = parseDescriptorAlignmentTable(samplePages);
  const errata = detectErrataNotes(samplePages);

  assert.equal(p1.keys.get(1), 'C');
  assert(p1.voided.has(21));
  assert.equal(p2.descriptors.get(1).answer, 'C');
  assert.equal(p2.descriptors.get(21).answer, '*');
  assert.equal(errata.length, 1);

  // Calculus 2016 split scantron numbering: 1..28 + 76..92 = 45 items
  const calcNums = [...Array.from({ length: 28 }, (_, i) => i + 1), ...Array.from({ length: 17 }, (_, i) => 76 + i)];
  const calcContract = verifyMcqNumberContract('calculus-bc', 2016, calcNums, 45);
  assert.equal(calcContract.passed, true);
  assert.equal(calcContract.scheduleType, 'cb_scantron_split_numbering');

  // Statistics 2016 with voided Q21: 39 active + [21] voided = 40/40 passed
  const statsActive = Array.from({ length: 40 }, (_, i) => i + 1).filter(n => n !== 21);
  const statsContract = verifyMcqNumberContract('statistics', 2016, statsActive, 40, [21]);
  assert.equal(statsContract.passed, true);

  // Phase 2 CB Rationales + Pattern C Alignment Table (including multi-select 131 A,D / B|D)
  const phase2Pages = [
    'Notes on the Practice Exam\nMultiple-Choice Section\nCourse Framework Alignment and Rationales\nQuestion 1\n(A) Incorrect.\n(B) Correct.\nQuestion 131\n(A) Correct.\n(B) Incorrect.\n(C) Incorrect.\n(D) Correct.',
    'Answer Key and Question Alignment to Course Framework\nMultiple-Choice   Answer   Skill   Learning Objective   Topic\n  1     B     1.C     SYI-1.A     Structure of Water\n  131   A|D   2 .B    AAP-2 .F    3 .5: Boolean Expressions',
  ];
  const r1 = parseExplicitQuestionColonKeys(phase2Pages);
  const r2 = parseDescriptorAlignmentTable(phase2Pages);
  assert.equal(r1.keys.get(1), 'B');
  assert.equal(r1.keys.get(131), 'A,D');
  assert.equal(r2.descriptors.get(1).answer, 'B');
  assert.equal(r2.descriptors.get(131).answer, 'A,D');
  assert.equal(r2.descriptors.get(131).topicId, '3.5');
});
