import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  CG50_PRO_MAX_URL,
  SUBJECT_TOOL_DEFS,
  resolveSubjectTools,
} from '../homework/subject-tools.js';
import { clampToolBox } from '../homework/tool-window.js';
import { ELEMENTS, computeMolarMass } from '../homework/tool-periodic-table.js';
import { FORMULA_SHEETS } from '../homework/tool-formula-sheets.js';
import { evaluateExpression } from '../homework/calculator.js';

test('resolveSubjectTools maps STEM, Economics, and Humanities subjects cleanly and respects toolPolicy', () => {
  assert.deepEqual(
    resolveSubjectTools({ course: 'chemistry', mode: 'exam' }).map(t => t.id),
    ['periodic-table', 'chem-formulas', 'cg50-calc', 'basic-calc']
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'AP Chemistry', mode: 'practice' }).map(t => t.id),
    ['periodic-table', 'chem-formulas', 'cg50-calc', 'basic-calc']
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'physics-1', mode: 'exam' }).map(t => t.id),
    ['physics-1-formulas', 'cg50-calc', 'basic-calc']
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'physics-2', mode: 'exam' }).map(t => t.id),
    ['physics-2-formulas', 'cg50-calc', 'basic-calc']
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'physics-c-mech', mode: 'exam' }).map(t => t.id),
    ['physics-c-mech-formulas', 'cg50-calc', 'basic-calc']
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'physics-c-em', mode: 'exam' }).map(t => t.id),
    ['physics-c-em-formulas', 'cg50-calc', 'basic-calc']
  );

  for (const mathSci of ['calculus-ab', 'calculus-bc', 'precalculus', 'statistics', 'biology', 'environmental-science']) {
    assert.deepEqual(
      resolveSubjectTools({ course: mathSci, mode: 'exam' }).map(t => t.id),
      ['cg50-calc', 'basic-calc'],
      mathSci
    );
  }

  for (const basicOnly of ['micro', 'macro', 'igcse-0455', 'psychology', 'csa', 'world-history', 'mixed', 'unknown', '']) {
    assert.deepEqual(
      resolveSubjectTools({ course: basicOnly, mode: 'exam' }).map(t => t.id),
      ['basic-calc'],
      basicOnly || 'empty'
    );
  }

  // Non-calculator section policy override (e.g., AP Calculus Part A)
  assert.deepEqual(
    resolveSubjectTools({ course: 'calculus-ab', mode: 'exam', toolPolicy: { calculator: 'none' } }),
    []
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'chemistry', mode: 'exam', toolPolicy: { calculator: 'none' } }).map(t => t.id),
    ['periodic-table', 'chem-formulas']
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'physics-1', mode: 'exam', toolPolicy: { calculator: 'basic' } }).map(t => t.id),
    ['physics-1-formulas', 'basic-calc']
  );
});

test('ELEMENTS covers all 118 IUPAC elements without grid collisions and computeMolarMass parses chemical formulas', () => {
  assert.equal(ELEMENTS.length, 118);
  const symbols = new Set();
  const coords = new Set();
  ELEMENTS.forEach((el, idx) => {
    assert.equal(el.z, idx + 1);
    assert.ok(!symbols.has(el.symbol), `Duplicate symbol ${el.symbol}`);
    symbols.add(el.symbol);
    const key = `${el.row}:${el.col}`;
    assert.ok(!coords.has(key), `Duplicate grid position ${key} at ${el.symbol}`);
    coords.add(key);
    assert.ok(el.mass > 0, `Invalid mass for ${el.symbol}`);
    assert.ok(el.zh && el.en, `Missing names for ${el.symbol}`);
  });

  // Verify AP Chemistry canonical values
  const bySym = Object.fromEntries(ELEMENTS.map(e => [e.symbol, e]));
  assert.equal(bySym.H.massText, '1.008');
  assert.equal(bySym.C.massText, '12.01');
  assert.equal(bySym.O.massText, '16.00');
  assert.equal(bySym.Na.massText, '22.99');
  assert.equal(bySym.Cl.massText, '35.45');
  assert.equal(bySym.Fe.massText, '55.85');
  assert.equal(bySym.Cu.massText, '63.55');
  assert.equal(bySym.Ag.massText, '107.87');
  assert.equal(bySym.U.massText, '238.03');

  assert.equal(computeMolarMass('H2O').mass, 18.016);
  assert.equal(computeMolarMass('NaCl').mass, 58.44);
  assert.equal(computeMolarMass('H2SO4').mass, 98.076);
  assert.equal(computeMolarMass('Ca(OH)2').mass, 74.096);
  assert.equal(computeMolarMass('CuSO4·5H2O').mass, 249.69);
  assert.throws(() => computeMolarMass('Xz2O'), /未知元素符号/);
  assert.throws(() => computeMolarMass('Ca(OH'), /右括号/);
});

test('FORMULA_SHEETS provides all 5 Chemistry & Physics sheets with evaluable scientific constants', () => {
  for (const id of ['chemistry', 'physics-1', 'physics-2', 'physics-c-mech', 'physics-c-em']) {
    const sheet = FORMULA_SHEETS[id];
    assert.ok(sheet && sheet.sections.length >= 4, `Missing sections for ${id}`);
    const eqCount = sheet.sections.reduce((n, s) => n + (s.equations?.length || 0), 0);
    const constList = sheet.sections.flatMap(s => s.constants || []);
    assert.ok(eqCount >= 12, `Expected >=12 equations in ${id}, got ${eqCount}`);
    assert.ok(constList.length >= 3, `Expected >=3 constants in ${id}`);
    for (const [, , val] of constList) {
      const evaluated = evaluateExpression(`${val} * 2`);
      assert.ok(Number.isFinite(Number(evaluated.value)), `Constant ${val} in ${id} must evaluate in quick-calc`);
    }
  }
});

test('evaluateExpression supports scientific notation for chemistry and physics constants while rejecting malformed input', () => {
  assert.equal(evaluateExpression('6.022e23 * 0.5').value, '3.011e+23');
  assert.equal(evaluateExpression('1.6e-19 * 5').value, '8e-19');
  assert.equal(evaluateExpression('8.314 * 298').value, '2477.572');
  for (const bad of ['e', '1e', '1e+', 'e23', '6.022ee23']) {
    assert.throws(() => evaluateExpression(bad), `Should reject ${bad}`);
  }
});

test('clampToolBox keeps wide Periodic Table and CG50 dual-screen windows strictly inside every viewport', () => {
  const pt = clampToolBox({ left: -40, top: -20, width: 900, height: 600 }, 1024, 768, SUBJECT_TOOL_DEFS['periodic-table']);
  assert.equal(pt.left, 6);
  assert.equal(pt.top, 6);
  assert.equal(pt.width, 900);

  const phonePt = clampToolBox({ left: 100, top: 900, width: 736, height: 520 }, 390, 844, SUBJECT_TOOL_DEFS['periodic-table']);
  assert.equal(phonePt.width, 390 - 12);
  assert.ok(phonePt.left >= 6 && phonePt.left + phonePt.width <= 384);
  assert.ok(phonePt.top >= 6 && phonePt.top + phonePt.height <= 838);
});

test('unified-server CSP allows embedding CG50 Pro Max iframe', async () => {
  const serverSrc = await readFile(new URL('../unified-server.mjs', import.meta.url), 'utf8');
  const origin = new URL(CG50_PRO_MAX_URL).origin;
  assert.ok(serverSrc.includes(`frame-src 'self' blob: ${origin}`), 'CSP frame-src must allow CG50 Pro Max origin');
});

test('invalid formula groups cannot silently produce a mass, unknown courses use safe defaults',()=>{
  for(const formula of ['Ca(OH]2','Fe[]2','H()','(Na]Cl'])assert.throws(()=>computeMolarMass(formula));
  for(const course of ['constructor','__proto__'])assert.deepEqual(resolveSubjectTools({course}).map(t=>t.id),['basic-calc']);
});

import {assignmentTools} from '../homework-server/validation.mjs';
import {calculatorPolicyField} from '../homework/assessment-category.js';

test('publishing overrides stay partial and reject invalid calculator choices',()=>{
  const previous={toolPolicy:{calculator:'none',disabledTools:['cg50-calc']}};
  assert.deepEqual(assignmentTools({},previous),{});
  assert.deepEqual(assignmentTools({calculatorPolicy:'auto'},previous),{toolPolicy:{disabledTools:['cg50-calc']}});
  assert.equal(JSON.stringify(assignmentTools({calculatorPolicy:'auto'})),'{}');
  for(const value of [false,[],null,{},'constructor','other'])assert.throws(()=>assignmentTools({calculatorPolicy:value}),/计算器/);
  for(const calculator of ['graphing','basic','none']){
    const policy=assignmentTools({calculatorPolicy:calculator});
    assert.deepEqual(policy,{toolPolicy:{calculator}});
    assert.ok(calculatorPolicyField(policy).includes('value="'+calculator+'" selected'));
    const ids=resolveSubjectTools({...policy,course:'micro',mode:'exam'}).map(t=>t.id);
    assert.deepEqual(ids,calculator==='graphing'?['cg50-calc','basic-calc']:calculator==='none'?[]:['basic-calc']);
  }
});
