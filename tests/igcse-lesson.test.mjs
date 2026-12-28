import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {igcseLessonFocus} from '../homework-server/igcse-lesson-focus.mjs';
import {igcseExpandedLessonFocus} from '../homework-server/igcse-focus-data.mjs';
import {igcseLessonExamples} from '../homework-server/igcse-mcq-data.mjs';
import {topicLesson} from '../homework-server/lesson-content.mjs';
import {focusMarkup} from '../homework/lesson-panel.js';
import {diagramMarkup, stimulusFigure} from '../homework/lesson-diagrams.js';
import {subjectInfo, unitIdentity, unitCourse, namedSubject} from '../homework/subject-catalog.js';
import {createLibrary} from '../homework-server/library.mjs';

const EXPECTED_TOPICS = [
  '1.1','1.2','1.3','1.4',
  '2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8','2.9','2.10',
  '3.1','3.2','3.3','3.4','3.5','3.6','3.7',
  '4.1','4.2','4.3','4.4','4.5','4.6','4.7',
  '5.1','5.2','5.3','5.4',
  '6.1','6.2','6.3','6.4',
];

test('igcse-0455 subject is registered cleanly alongside micro, macro, and psychology', () => {
  const info = subjectInfo('igcse-0455');
  assert(info, 'igcse-0455 subject must be registered');
  assert.equal(info.english, 'IG 0455');
  assert.equal(info.units, 6);
  assert.equal(info.skills.length, 3);
  assert.equal(info.apReference, false);
  assert.deepEqual(unitIdentity('igcse-0455-unit-2'), {course: 'igcse-0455', number: 2});
  assert.equal(unitCourse('igcse-0455-unit-6'), 'igcse-0455');
  assert.equal(namedSubject('CIE IGCSE 0455'), 'igcse-0455');
  assert.equal(namedSubject('Cambridge IGCSE Economics (0455)'), 'igcse-0455');
});

test('all 36 CIE IGCSE 0455 (2027-2029) topics compile cleanly for both igcse-0455 and igcse unit IDs even when DB topic.reading exists', () => {
  const keys = Object.keys(igcseLessonFocus);
  assert.equal(keys.length, 36);
  assert.equal(Object.keys(igcseExpandedLessonFocus).length, 36);
  assert.equal(Object.keys(igcseLessonExamples).length, 36);

  for (const id of EXPECTED_TOPICS) {
    const sec = id.split('.')[0];
    const prodTopic = {
      id,
      title: `Topic ${id}`,
      reading: [{title: `${id}.1 · Syllabus outline`, lead: 'Outline lead', steps: ['step 1']}],
    };
    const lesson = topicLesson(`igcse-0455-unit-${sec}`, prodTopic);
    const aliasLesson = topicLesson(`igcse-unit-${sec}`, {id});
    assert.deepEqual(lesson, aliasLesson, `igcse-0455 and igcse alias mismatch on ${id}`);
    assert.equal(lesson.curriculum, 'cie-0455');
    assert(lesson.titleEn && lesson.titleZh, `missing bilingual title on ${id}`);
    assert(lesson.concept && lesson.conceptZh, `missing bilingual concept on ${id}`);
    assert(lesson.goals?.length >= 3, `goals too short on ${id}`);
    assert(lesson.terms?.length >= 5, `terms too short on ${id}`);
    assert(lesson.rule, `missing rule on ${id}`);
    assert(lesson.formulas?.length >= 1, `missing formulas on ${id}`);
    for (const f of lesson.formulas) {
      assert(Array.isArray(f.latex) && f.latex.length >= 1, `missing latex array on ${id}`);
      for (const tex of f.latex) {
        assert(!tex.includes('\\text{∞}'), `use \\infty instead of \\text{∞} on ${id}`);
        assert(!/\\text\{\s+\}/.test(tex), `use \\quad instead of \\text{   } on ${id}`);
      }
    }
    assert(lesson.mechanisms?.length >= 2, `missing mechanisms on ${id}`);
    assert(lesson.diagram?.type, `missing diagram type on ${id}`);
    const diagHtml = diagramMarkup(lesson.diagram);
    assert(diagHtml.includes('<svg'), `diagram SVG missing for ${id} (${lesson.diagram.type})`);
    assert(!diagHtml.includes('CED 标准图解'), `IGCSE diagram should use CIE 0455 badge on ${id}`);
    assert(lesson.applySteps?.length >= 4, `applySteps too short on ${id}`);
    assert(lesson.pitfalls?.length >= 3, `pitfalls too short on ${id}`);

    assert.equal(lesson.examples.length, 3, `must have 3 Paper 1 MCQs on ${id}`);
    for (const [idx, ex] of lesson.examples.entries()) {
      assert.equal(ex.options.length, 4, `${id} Q${idx + 1} must be 4-option CIE Paper 1 MCQ`);
      assert(['AO1', 'AO2', 'AO3'].includes(ex.skill), `${id} Q${idx + 1} invalid AO skill ${ex.skill}`);
      assert(Number.isInteger(ex.correct) && ex.correct >= 0 && ex.correct < 4, `${id} Q${idx + 1} invalid correct index`);
      assert(typeof ex.explanation === 'string' && ex.explanation.length > 20, `${id} Q${idx + 1} missing explanation`);
      assert(ex.stem.includes(ex.clue), `${id} Q${idx + 1} clue not in stem`);
      if (ex.figure) {
        const figSvg = stimulusFigure(ex.figure);
        assert(figSvg.includes('<svg'), `missing figure SVG ${ex.figure} on ${id} Q${idx + 1}`);
      }
    }

    const html = focusMarkup(lesson, {canPin: true});
    assert(html.includes('id="focus-goals"'));
    assert(html.includes('id="focus-terms"'));
    assert(html.includes('id="focus-rule"'));
    assert(html.includes('id="focus-diagram"'));
    assert(html.includes('id="focus-apply"'));
    assert(html.includes('id="focus-pitfall"'));
    assert(html.includes('id="focus-practice"'));
    assert(html.includes('CIE 0455 核心原理'));
    assert(html.includes('CIE Paper 1 Practice (4-Option MCQ)'));
    assert(html.includes('<math '));
    assert.equal((html.match(/data-lf-card=/g) || []).length, 3);
  }
});

test('library focus endpoint serves full CIE 0455 study focus for production igcse-0455 draft units', async () => {
  const unit = {
    id: 'igcse-0455-unit-2',
    type: 'library-unit',
    owner: 'teacher-test',
    draft: true,
    courseName: 'Cambridge IGCSE Economics (0455)',
    title: 'Section 2 · The allocation of resources',
    topics: [{
      id: '2.6',
      title: 'Price elasticity of demand (PED)',
      reading: [{title: '2.6.1 · Definition of PED', lead: 'Definition of PED', steps: ['formula']}],
    }],
    resources: [{kind: 'textbook', topicId: '2.6', fileId: 'file-2-6', pages: 14}],
  };
  const db = {
    activeMockScopes: async () => [],
    get: async id => id === unit.id ? unit : undefined,
    list: async () => [{unitId: unit.id, owner: unit.owner, classIds: ['class-ig']}],
  };
  const library = createLibrary({db});
  let payload;
  const handled = await library.handle({
    req: {url: '/api/homework/library/focus?unit=igcse-0455-unit-2&topic=2.6'},
    res: {},
    route: ['library', 'focus'],
    method: 'GET',
    user: {id: 'teacher-test', role: 'teacher'},
    json: (_res, data) => { payload = data; },
  });
  assert.equal(handled, true);
  assert.equal(payload.focus.curriculum, 'cie-0455');
  assert.equal(payload.focus.formulas.length, 3);
  assert.equal(payload.focus.examples.length, 3);
  assert.equal(payload.focus.diagram.type, 'igcse-ped-five-cases');
  assert.equal(payload.hasTextbook, true);
});

test('library-ui uses the unified AP-identical shell, integrates CIE assessment-packs, and removes the old draft chapter-pack page', async () => {
  const src = await readFile(new URL('../homework/library-ui.js', import.meta.url), 'utf8');
  assert(!src.includes('chapter-pack.js'), 'library-ui must not route courses to legacy draft chapter-pack page');
  assert(src.includes('library/assessment-packs'), 'library-ui must load CIE 0455 assessment-packs inside the unified packs tab');
  await assert.rejects(() => readFile(new URL('../homework/chapter-pack.js', import.meta.url), 'utf8'));
});

test('library assessment-packs endpoint serves CIE 0455 bank packs without conflict alongside study focus', async () => {
  const unit = {
    id: 'igcse-0455-unit-1',
    type: 'library-unit',
    owner: 'teacher-test',
    draft: true,
    courseName: 'Cambridge IGCSE Economics (0455)',
    title: 'Section 1 · The basic economic problem',
    topics: [{id: '1.1', title: 'The nature of the basic economic problem'}],
    resources: [],
  };
  const packRecord = {
    id: 'cie-templates:igcse-0455-unit-1',
    owner: 'teacher-test',
    packs: [
      {id: 'igcse-0455-unit-1-p1', title: '0455 · Section 1 单元小测', topic: '', ao: '', questionIds: ['q1', 'q2'], maxPoints: 14},
      {id: 'igcse-0455-unit-1-p2', title: '0455 · Topic 1.1 · AO1 · 选择题', topic: '1.1', ao: '1', questionIds: ['q1'], maxPoints: 1},
    ],
  };
  const db = {
    activeMockScopes: async () => [],
    get: async id => id === unit.id ? unit : id === packRecord.id ? packRecord : undefined,
    list: async () => [],
  };
  const library = createLibrary({db});
  let payload;
  const handled = await library.handle({
    req: {url: '/api/homework/library/assessment-packs?unit=igcse-0455-unit-1'},
    res: {},
    route: ['library', 'assessment-packs'],
    method: 'GET',
    user: {id: 'teacher-test', role: 'teacher'},
    json: (_res, data) => { payload = data; },
  });
  assert.equal(handled, true);
  assert.equal(payload.packs.length, 2);
  assert.equal(payload.packs[0].title, '0455 · Section 1 单元小测');
  assert.equal(payload.packs[1].topic, '1.1');
});

test('the expanded catalog retains independent bilingual records for every topic', () => {
  for (const [key, lesson] of Object.entries(igcseLessonFocus)) {
    const expanded = igcseExpandedLessonFocus[key];
    for (const field of ['curriculum', 'unitBadge', 'titleEn', 'titleZh', 'concept', 'conceptZh', 'pitfalls']) {
      assert.deepEqual(expanded[field], lesson[field]);
    }
    assert.notEqual(expanded.pitfalls, lesson.pitfalls);
  }
});
