import test from 'node:test';
import assert from 'node:assert/strict';
import {Readable} from 'node:stream';
import {assignmentPacks, isSkillTopicPackCourse, hasPackSkill, mcqPackSkill} from '../homework/library-packs.js';
import {subjects} from '../homework/subject-definitions.js';
import {packReference} from '../homework/library-navigation.js';
import {createLibrary} from '../homework-server/library.mjs';

const TARGET_18_COURSES = [
  'biology', 'calculus-ab', 'calculus-bc', 'csa', 'csp',
  'english-lit', 'human-geography', 'physics-1', 'physics-2',
  'physics-c-em', 'physics-c-mech', 'precalculus', 'statistics',
  'us-history', 'world-history',
  'chemistry', 'psychology', 'environmental-science',
];

function makeQuestion(course, unitNum, topic, idx, skill, extra = {}) {
  return {
    id: `${course}-u${unitNum}-${topic}-q${idx}`,
    course,
    unitId: `${course}-unit-${unitNum}`,
    topic,
    relatedTopics: [],
    skill,
    type: 'choice',
    collection: 'unit',
    source: `${course} bank`,
    sourceId: `${course}-src`,
    number: idx,
    status: 'ready',
    options: ['A', 'B', 'C', 'D'],
    optionLabels: ['A', 'B', 'C', 'D'],
    answer: 'B',
    questionImages: [`img-${idx}`],
    ...extra,
  };
}

test('all 18 newly added/expanded AP courses activate skill-based 15-25 topic packs while micro/macro/igcse stay separate', () => {
  const ced15 = subjects.filter(s => s.cedEdition).map(s => s.id);
  assert.equal(ced15.length, 15);
  for (const id of TARGET_18_COURSES) {
    assert.equal(isSkillTopicPackCourse(id), true, id);
  }
  for (const id of ['micro', 'macro', 'igcse-0455', 'english-lang']) {
    assert.equal(isSkillTopicPackCourse(id), false, id);
  }
  assert.equal(hasPackSkill({unitId: 'environmental-science-unit-9', type: 'choice', skill: '7.F'}), true);
  assert.equal(mcqPackSkill({unitId: 'environmental-science-unit-9', type: 'choice', skill: '7.F'}), '7');
  assert.equal(hasPackSkill({unitId: 'chemistry-unit-5', type: 'choice', skill: '4'}), true);
  assert.equal(hasPackSkill({unitId: 'chemistry-unit-5', type: 'choice', skill: '5'}), false);
  assert.equal(hasPackSkill({unitId: 'chemistry-unit-5', type: 'short', skill: '5'}), true);
});

test('every topic total N in [15..25] and [30..110] splits 100% into [15, 25] MCQ packs without losing or duplicating questions', () => {
  const skillCycle = ['1.C', '1.D', '1.E', '2.B', '2.C', '2.D', '3.D', '3.E'];
  for (let n = 1; n <= 110; n++) {
    const rows = Array.from({length: n}, (_, i) =>
      makeQuestion('calculus-ab', 6, '6.2', i + 1, skillCycle[i % skillCycle.length]));
    const packs = assignmentPacks(rows, {course: 'calculus-ab', topic: '6.2', collection: 'topic'});
    const reversed = assignmentPacks([...rows].reverse(), {course: 'calculus-ab', topic: '6.2', collection: 'topic'});
    assert.deepEqual(packs, reversed, `Order-invariance failed at N=${n}`);

    const ids = packs.flatMap(p => p.questionIds);
    assert.equal(ids.length, n);
    assert.deepEqual([...ids].sort(), rows.map(r => r.id).sort(), `Bijection failed at N=${n}`);

    for (const p of packs) {
      assert.equal(p.skillTopic, '6.2');
      assert.ok(p.count <= 25, `Exceeded 25 ceiling at N=${n}: ${p.count}`);
      assert.deepEqual(packReference('topic:' + p.id), {collection: 'topic', id: p.id});
      if (n < 15) {
        assert.equal(packs.length, 1);
        assert.equal(p.count, n);
      } else if (n >= 26 && n <= 29) {
        assert.equal(packs.length, 2);
        assert.ok(p.count >= 13 && p.count <= 15);
      } else {
        assert.ok(p.count >= 15 && p.count <= 25, `Out of [15, 25] at N=${n}: got ${p.count}`);
      }
    }
  }
});

test('pure skill groups stay unmixed while small <15 residuals merge cleanly and FRQs stay separate <=5 per pack', () => {
  // Skill 1: 10, Skill 2: 21 (pure [15..25]), Skill 3: 8 -> Skill 2 stays pure (21), Skill 1+3 merges (18)
  const rows = [
    ...Array.from({length: 10}, (_, i) => makeQuestion('calculus-ab', 6, '6.2', i + 1, '1.E')),
    ...Array.from({length: 21}, (_, i) => makeQuestion('calculus-ab', 6, '6.2', i + 11, '2.B')),
    ...Array.from({length: 8}, (_, i) => makeQuestion('calculus-ab', 6, '6.2', i + 32, '3.E')),
    ...Array.from({length: 7}, (_, i) => makeQuestion('calculus-ab', 6, '6.2', i + 101, '4.A', {type: 'short'})),
  ];
  // Chemistry-style named assignmentPack metadata on individual questions must not prevent skill splitting
  for (const q of rows) q.assignmentPack = {id: 'old-pack', title: 'Old Pack', topic: '6.2'};

  const packs = assignmentPacks(rows, {course: 'calculus-ab', topic: '6.2', collection: 'topic'});
  const mcq = packs.filter(p => p.id.startsWith('mcq-'));
  const frq = packs.filter(p => p.id.startsWith('frq-'));

  assert.equal(mcq.length, 2);
  assert.equal(mcq[0].title, 'Topic 6.2 · Skill 2.B · MCQ');
  assert.equal(mcq[0].count, 21);
  assert.equal(mcq[1].title, 'Topic 6.2 · Skill 1.E+3.E · MCQ');
  assert.equal(mcq[1].count, 18);

  assert.equal(frq.length, 2);
  assert.deepEqual(frq.map(p => p.count), [4, 3]);
  assert.ok(frq.every(p => p.skillTopic === undefined));
});

test('server library/publish accepts both split MCQ skill packs and separated FRQ packs across new AP courses', async () => {
  const unit = {
    id: 'chemistry-unit-4',
    type: 'library-unit',
    owner: 'teacher-1',
    title: 'Unit 4',
    courseName: 'AP 化学',
    version: 1,
    topics: [{id: '4.5', title: 'Stoichiometry'}],
  };
  const mcqs = [
    ...Array.from({length: 20}, (_, i) => makeQuestion('chemistry', 4, '4.5', i + 1, '1')),
    ...Array.from({length: 17}, (_, i) => makeQuestion('chemistry', 4, '4.5', i + 21, '2')),
    ...Array.from({length: 4}, (_, i) => makeQuestion('chemistry', 4, '4.5', i + 38, '3')),
  ];
  const frqs = Array.from({length: 6}, (_, i) =>
    makeQuestion('chemistry', 4, '4.5', i + 101, '5', {type: 'short', maxPoints: 4, answer: undefined}));
  const allQuestions = [...mcqs, ...frqs];
  const packs = assignmentPacks(allQuestions, {course: 'chemistry', topic: '4.5', collection: 'topic'});
  assert.deepEqual(packs.map(p => p.count), [20, 21, 3, 3]);

  const records = new Map([
    [unit.id, {kind: 'library-unit', data: unit}],
    ...allQuestions.map(q => [q.id, {kind: 'library-question', data: {...q, owner: 'teacher-1'}}]),
    ['img-1', {kind: 'file', data: {id: 'img-1', owner: 'teacher-1'}}],
  ]);
  for (const q of allQuestions) {
    records.set(q.questionImages[0], {kind: 'file', data: {id: q.questionImages[0], owner: 'teacher-1'}});
  }
  const savedAssignments = [];
  const db = {
    get: async id => records.get(id)?.data || null,
    getMany: async ids => ids.map(id => records.get(id)?.data).filter(Boolean),
    list: async kind => [...records.values()].filter(r => r.kind === kind).map(r => r.data),
    find: async (kind, filter) => [...records.values()]
      .filter(r => r.kind === kind && (!filter?.unitId || [].concat(filter.unitId).includes(r.data.unitId)))
      .map(r => r.data),
    put: async (kind, data) => {
      records.set(data.id, {kind, data});
      if (kind === 'assignment') savedAssignments.push(data);
    },
    audit: async () => {},
    tx: async fn => fn({}),
  };
  const teacher = {id: 'teacher-1', name: 'Mike', role: 'teacher', managedCourseIds: ['chemistry']};
  const lib = createLibrary({db});

  for (const [idx, pack] of packs.entries()) {
    let status = 200, payload = null;
    const req = Object.assign(
      Readable.from([Buffer.from(JSON.stringify({
        clientId: `pack-publish-verify-000${idx}`,
        title: pack.title,
        questionIds: pack.questionIds,
        skillTopic: pack.skillTopic,
        classIds: ['cls-chem'],
      }))]),
      {url: '/api/homework/library/publish'},
    );
    const handled = await lib.handle({
      req,
      res: {},
      route: ['library', 'publish'],
      method: 'POST',
      user: teacher,
      availableClasses: async () => [{id: 'cls-chem', name: 'AP Chem 1', course: 'chemistry', teacherId: 'teacher-1', managed: true}],
      availableStudents: async () => [],
      json: (_res, body, code = 200) => { status = code; payload = body; },
    });
    assert.equal(handled, true);
    assert.equal(status, 201, JSON.stringify(payload));
    assert.equal(payload?.assignment?.title, pack.title);
  }
  assert.equal(savedAssignments.length, 4);
  assert.equal(savedAssignments[0].libraryPackTopic, '4.5');
  assert.equal(savedAssignments[1].libraryPackTopic, '4.5');
  assert.equal(savedAssignments[2].libraryPackTopic, undefined);
});
