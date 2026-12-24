import test from 'node:test';
import assert from 'node:assert/strict';
import {apesLessonFocus} from '../homework-server/apes-lesson-focus.mjs';
import {apesExpandedLessonFocus} from '../homework-server/apes-focus-data.mjs';
import {apesLessonExamples} from '../homework-server/apes-mcq-data.mjs';
import {topicLesson} from '../homework-server/lesson-content.mjs';
import {focusMarkup} from '../homework/lesson-panel.js';
import {diagramMarkup, stimulusFigure} from '../homework/lesson-diagrams.js';
import {subjectInfo, unitIdentity, unitCourse} from '../homework/subject-catalog.js';
import {createLibrary} from '../homework-server/library.mjs';

const EXPECTED_TOPICS = [
  '1.1','1.2','1.3','1.4','1.5','1.6','1.7','1.8','1.9','1.10','1.11',
  '2.1','2.2','2.3','2.4','2.5','2.6','2.7',
  '3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8','3.9',
  '4.1','4.2','4.3','4.4','4.5','4.6','4.7','4.8','4.9',
  '5.1','5.2','5.3','5.4','5.5','5.6','5.7','5.8','5.9','5.10','5.11','5.12','5.13','5.14','5.15','5.16','5.17',
  '6.1','6.2','6.3','6.4','6.5','6.6','6.7','6.8','6.9','6.10','6.11','6.12','6.13',
  '7.1','7.2','7.3','7.4','7.5','7.6','7.7','7.8',
  '8.1','8.2','8.3','8.4','8.5','8.6','8.7','8.8','8.9','8.10','8.11','8.12','8.13','8.14','8.15',
  '9.1','9.2','9.3','9.4','9.5','9.6','9.7','9.8','9.9','9.10',
];
const VALID_SKILLS = new Set(['1.A','1.B','1.C','2.A','2.B','2.C','3.A','3.B','3.C','3.D','4.A','4.B','4.C','4.D','4.E','5.A','5.B','5.C','5.D','5.E','6.A','6.B','6.C','7.A','7.B','7.C','7.D','7.E','7.F']);

test('environmental-science 9-unit CED subject registration matches live catalog', () => {
  const info = subjectInfo('environmental-science');
  assert(info);
  assert.equal(info.units, 9);
  assert.equal(info.skills.length, 7);
  assert.deepEqual(unitIdentity('environmental-science-unit-9'), {course: 'environmental-science', number: 9});
  assert.equal(unitCourse('environmental-science-unit-1'), 'environmental-science');
});

test('all 99 AP Environmental Science CED topics compile and render cleanly', () => {
  assert.equal(Object.keys(apesLessonFocus).length, 99);
  assert.equal(Object.keys(apesExpandedLessonFocus).length, 99);
  assert.equal(Object.keys(apesLessonExamples).length, 99);

  for (const id of EXPECTED_TOPICS) {
    const unitNum = id.split('.')[0];
    const lesson = topicLesson(`environmental-science-unit-${unitNum}`, {id, title: `Topic ${id}`});
    assert.equal(lesson.curriculum, 'ap-apes');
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
    assert(html.includes('核心环境科学关键词中英对照'));
    assert(html.includes('AP Environmental Science CED 核心原理'));
    assert(html.includes('AP Environmental Science Exam Practice (4-Option MCQ)'));
    assert(html.includes('<math '));
    assert.equal((html.match(/data-lf-card=/g) || []).length, 3);
  }
});

test('library focus endpoint serves APES study focus cleanly alongside production units', async () => {
  const unit = {
    id: 'environmental-science-unit-9',
    type: 'library-unit',
    owner: 'teacher-test',
    title: 'Unit 9 · 全球变化',
    topics: [{id: '9.1', title: 'Stratospheric Ozone Depletion'}, {id: '9.10', title: 'Human Impacts on Biodiversity'}],
    resources: [],
  };
  const db = {
    activeMockScopes: async () => [],
    get: async id => id === unit.id ? unit : undefined,
    list: async () => [{unitId: unit.id, owner: unit.owner, classIds: ['class-apes']}],
  };
  const library = createLibrary({db});
  let payload;
  const handled = await library.handle({
    req: {url: '/api/homework/library/focus?unit=environmental-science-unit-9&topic=9.1'},
    res: {},
    route: ['library', 'focus'],
    method: 'GET',
    user: {id: 'teacher-test', role: 'teacher'},
    json: (_res, data) => { payload = data; },
  });
  assert.equal(handled, true);
  assert.equal(payload.focus.curriculum, 'ap-apes');
  assert.equal(payload.focus.examples.length, 3);
  assert.equal(payload.focus.diagram.type, 'apes-ozone-depletion');
});
