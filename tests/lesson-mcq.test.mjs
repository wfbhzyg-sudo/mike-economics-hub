import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {lessonExamples} from '../homework-server/lesson-mcq-data.mjs';
import {expandedLessonFocus} from '../homework-server/lesson-focus-data.mjs';
import {focusMarkup} from '../homework/lesson-panel.js';
import {lessonFocus} from '../homework-server/lesson-focus.mjs';
import {exampleMarkup} from '../homework/lesson-examples.js';
import {formatEconText, renderLatex} from '../homework/latex-math.js';

test('each of the 78 CED topics has bilingual terms, LaTeX MathML formulas, visual diagram walkthroughs, distinct AP skills and verified practice', () => {
  assert.deepEqual(Object.keys(lessonExamples).sort(), Object.keys(expandedLessonFocus).sort());
  assert.equal(Object.keys(lessonExamples).length, 78);
  const stems = new Set();
  for (const [key, items] of Object.entries(lessonExamples)) {
    assert.equal(items.length, 3, key);
    assert.ok(new Set(items.map(x => x.skill)).size >= 2, key);
    assert.equal(new Set(items.map(x => x.term)).size, items.length, key);

    const base = lessonFocus[key];
    const exp = expandedLessonFocus[key];
    assert.ok(base.terms.length >= 4, key + ' bilingual terms');
    for (const [en, zh, def] of base.terms) {
      assert.ok(en.length > 1 && /\p{Script=Han}/u.test(zh) && def.length >= 15, key + ' ' + en);
    }
    assert.ok(exp.formulas?.length >= 2 && exp.mechanisms?.length >= 3 && exp.applySteps?.length >= 3, key);
    for (const f of exp.formulas) {
      assert.ok(Array.isArray(f.latex) && f.latex.length >= 1, key + ' latex ' + f.label);
      for (const tex of f.latex) {
        const math = renderLatex(tex, {display: true});
        assert.ok(math.startsWith('<math ') && math.endsWith('</math>'), key + ' mathml ' + f.label);
        assert.ok(!/\\frac|\\text|\\Delta|\\Longrightarrow|[_^]\{/.test(math), key + ' unrendered latex ' + f.label);
      }
    }
    assert.ok(exp.diagram?.type && exp.diagram?.steps?.length >= 3, key + ' diagram');

    const page = focusMarkup({...base, ...exp, examples: items}, {canPin: true});
    for (const id of ['goals', 'terms', 'rule', 'diagram', 'apply', 'pitfall', 'practice']) {
      assert.equal(page.split('id="focus-' + id + '"').length, 2, key + ' anchor ' + id);
    }
    assert.ok(page.includes('class="lf-diagram-svg"'), key + ' renders CED SVG diagram');
    assert.ok(page.includes('class="lf-math-stage"') && page.includes('<math '), key + ' renders LaTeX MathML stage');
    assert.ok(!/\\frac|\\text|\\Delta|Longrightarrow|Longleftrightarrow|dfrac|upuparrows|downdownarrows|[_^]\{/.test(page), key + ' no leaked LaTeX commands');
    assert.equal((page.match(/data-pin-example=/g) || []).length, items.length, key);

    for (const item of items) {
      assert.equal(item.stem.split(item.clue).length, 2, key + ' ' + item.term);
      assert.ok(item.coach.length > 35 && item.coach !== item.rule && item.coach !== item.explanation, key);
      assert.ok(!item.coach.includes('Correct answer'), key);
      assert.match(item.skill, /^(1\.[ABCD]|[23]\.[ABC])$/);
      assert.match(item.translation, /\p{Script=Han}/u);
      for (const field of ['rule', 'stem', 'explanation']) assert.ok(item[field].length > 30, key + ' ' + field);
      assert.ok(!stems.has(item.stem), item.stem);
      stems.add(item.stem);
      assert.equal(new Set(item.options).size, 5, key + ' ' + item.term);
      assert.ok(Number.isInteger(item.correct) && item.options[item.correct], key + ' ' + item.term);
      if (item.table) assert.ok(item.table.rows.every(r => r.length === item.table.columns.length));
      const markup = exampleMarkup([item], String);
      const formattedClue = formatEconText(item.clue);
      const formattedCoach = formatEconText(item.coach);
      assert.ok(markup.includes('<mark>' + formattedClue + '</mark>') && markup.indexOf(formattedCoach) >= 0 && markup.indexOf(formattedCoach) < markup.indexOf('data-lf-choice'), key);
      assert.equal((markup.match(/data-lf-choice=/g) || []).length, 5);
      assert.ok(!markup.includes('data-mark=') && !markup.includes(formatEconText(item.explanation)));
    }
  }
});

test('static server allowlists serve lesson-diagrams.js and latex-math.js ESM modules', async () => {
  for (const serverFile of ['../unified-server.mjs', '../legacy-server.mjs']) {
    const src = await readFile(new URL(serverFile, import.meta.url), 'utf8');
    assert.ok(src.includes("'homework/lesson-diagrams.js'"), serverFile + ' lesson-diagrams.js');
    assert.ok(src.includes("'homework/latex-math.js'"), serverFile + ' latex-math.js');
  }
  const fracMath = renderLatex('\\frac{\\%\\Delta Q_d}{\\%\\Delta P}', {display: true});
  assert.ok(fracMath.includes('<mfrac>') && fracMath.includes('<msub>'));
});

test('figure and table answer keys agree with the values in their stimuli', () => {
  const graphical = Object.values(lessonExamples).flat().filter(x => x.figure);
  assert.ok(graphical.length >= 10);
  for (const x of graphical) assert.ok(exampleMarkup([x], String).includes('role="img"'));
  const surplus = graphical.find(x => x.figure === 'market-surplus');
  const gap = graphical.find(x => x.figure === 'output-gap');
  assert.equal(surplus.options[surplus.correct], '$' + (10 - 2) * 8 / 2);
  assert.equal(gap.options[gap.correct], (100 - 80) + ' billion');
  const game = lessonExamples['micro:4.5'].find(x => x.table);
  assert.equal(game.options[game.correct], 'Low, Low');
  assert.deepEqual(game.table.rows[1], ['Low', '(10, 2)', '(4, 4)']);
});

test('the focus endpoint serves the same complete chapter to teachers and released students with legacy records', async () => {
  const {createLibrary} = await import('../homework-server/library.mjs');
  const unit = {id:'micro-unit-2', type:'library-unit', owner:'teacher-test', topics:[{id:'2.3', title:'Elasticity', focus:'需求价格弹性。'}], resources:[]};
  const db = {activeMockScopes:async()=>[],get: async id => id === unit.id ? unit : undefined, list: async () => [{unitId:unit.id, owner:unit.owner, classIds:['class-a']}]};
  const library = createLibrary({db});
  async function read(user) {
    let data;
    await library.handle({method:'GET', user, route:['library','focus'], req:{url:'/library/focus?unit=micro-unit-2&topic=2.3'}, json:(_,value)=>{data=value;}});
    return data;
  }
  const teacher = await read({role:'teacher', id:unit.owner});
  const student = await read({role:'student', classIds:['class-a']});
  assert.deepEqual(student.focus, teacher.focus);
  assert.equal(teacher.focus.rule, expandedLessonFocus['micro:2.3'].rule);
  assert.deepEqual(student.focus.examples, lessonExamples['micro:2.3']);
  await assert.rejects(read({role:'student', classIds:['other-class']}), e => e.status === 403);
});
