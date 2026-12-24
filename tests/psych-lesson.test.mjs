import test from 'node:test';
import assert from 'node:assert/strict';
import {psychLessonFocus} from '../homework-server/psych-lesson-focus.mjs';
import {psychExpandedLessonFocus} from '../homework-server/psych-focus-data.mjs';
import {psychLessonExamples} from '../homework-server/psych-mcq-data.mjs';
import {topicLesson} from '../homework-server/lesson-content.mjs';
import {focusMarkup} from '../homework/lesson-panel.js';
import {diagramMarkup, stimulusFigure} from '../homework/lesson-diagrams.js';
import {subjectInfo, unitIdentity, unitCourse} from '../homework/subject-catalog.js';
import {createLibrary} from '../homework-server/library.mjs';

const EXPECTED_TOPICS = [
  '0.1','1.1','1.2','1.3','1.4','1.5','1.6',
  '2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8',
  '3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8','3.9',
  '4.1','4.2','4.3','4.4','4.5','4.6','4.7',
  '5.1','5.2','5.3','5.4','5.5',
];
const VALID_SKILLS = new Set(['1.A','1.B','2.A','2.B','2.C','2.D','3.A','3.B','3.C','4.A','4.B']);

test('psychology 2024+ 5-unit CED subject registration matches live catalog', () => {
  const info = subjectInfo('psychology');
  assert(info);
  assert.equal(info.units, 5);
  assert.equal(info.skills.length, 4);
  assert.deepEqual(unitIdentity('psychology-unit-5'), {course: 'psychology', number: 5});
  assert.equal(unitCourse('psychology-unit-1'), 'psychology');
});

test('all 36 AP Psychology (2024-2025+ redesigned CED) topics compile and render cleanly', () => {
  assert.equal(Object.keys(psychLessonFocus).length, 36);
  assert.equal(Object.keys(psychExpandedLessonFocus).length, 36);
  assert.equal(Object.keys(psychLessonExamples).length, 36);

  for (const id of EXPECTED_TOPICS) {
    const unitNum = id.startsWith('0.') ? '1' : id.split('.')[0];
    const lesson = topicLesson(`psychology-unit-${unitNum}`, {id, title: `Topic ${id}`});
    assert.equal(lesson.curriculum, 'ap-psych');
    assert(lesson.titleEn && lesson.titleZh, `missing title on ${id}`);
    assert(lesson.concept && lesson.conceptZh, `missing concept on ${id}`);
    assert(lesson.goals?.length >= 3, `goals < 3 on ${id}`);
    assert(lesson.terms?.length >= 5, `terms < 5 on ${id}`);
    assert(lesson.formulas?.length >= 1, `formulas < 1 on ${id}`);
    assert(lesson.mechanisms?.length >= 2, `mechanisms < 2 on ${id}`);
    assert(lesson.applySteps?.length >= 4, `applySteps < 4 on ${id}`);
    assert(lesson.pitfalls?.length >= 3, `pitfalls < 3 on ${id}`);

    const diagHtml = diagramMarkup(lesson.diagram);
    assert(diagHtml.includes('<svg'), `missing diagram SVG on ${id}`);
    assert.equal(lesson.examples.length, 3, `expected 3 MCQs on ${id}`);
    for (const [qi, ex] of lesson.examples.entries()) {
      assert.equal(ex.options.length, 4, `${id} Q${qi + 1} must be 4-option MCQ`);
      assert(VALID_SKILLS.has(ex.skill), `${id} Q${qi + 1} invalid skill ${ex.skill}`);
      assert(Number.isInteger(ex.correct) && ex.correct >= 0 && ex.correct < 4);
      assert(ex.stem.includes(ex.clue), `${id} Q${qi + 1} clue not in stem`);
      if (ex.figure) assert(stimulusFigure(ex.figure).includes('<svg'), `missing figure ${ex.figure}`);
    }

    const html = focusMarkup(lesson, {canPin: true});
    assert(html.includes('核心心理学关键词中英对照'));
    assert(html.includes('AP Psychology CED 核心原理'));
    assert(html.includes('AP Psychology Exam Practice (4-Option MCQ)'));
    assert(html.includes('<math '));
    assert.equal((html.match(/data-lf-card=/g) || []).length, 3);
  }
});

test('library focus endpoint serves AP Psychology study focus cleanly alongside production units', async () => {
  const unit = {
    id: 'psychology-unit-1',
    type: 'library-unit',
    owner: 'teacher-test',
    title: 'Unit 1 · 行为的生物基础',
    topics: [{id: '0.1', title: 'Unit 0 · 研究方法'}, {id: '1.3', title: 'The Neuron and Neural Firing'}],
    resources: [],
  };
  const db = {
    activeMockScopes: async () => [],
    get: async id => id === unit.id ? unit : undefined,
    list: async () => [{unitId: unit.id, owner: unit.owner, classIds: ['class-psych']}],
  };
  const library = createLibrary({db});
  let payload;
  const handled = await library.handle({
    req: {url: '/api/homework/library/focus?unit=psychology-unit-1&topic=0.1'},
    res: {},
    route: ['library', 'focus'],
    method: 'GET',
    user: {id: 'teacher-test', role: 'teacher'},
    json: (_res, data) => { payload = data; },
  });
  assert.equal(handled, true);
  assert.equal(payload.focus.curriculum, 'ap-psych');
  assert.equal(payload.focus.examples.length, 3);
  assert.equal(payload.focus.diagram.type, 'psych-research-methods');
});
