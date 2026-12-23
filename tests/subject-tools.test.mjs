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
    resolveSubjectTools({ course: 'chemistry', mode: 'exam', toolPolicy: { calculator: 'graphing' } }).map(t => t.id),
    ['periodic-table', 'chem-formulas', 'cg50-calc', 'basic-calc']
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'AP Chemistry', mode: 'practice' }).map(t => t.id),
    ['periodic-table', 'chem-formulas', 'cg50-calc', 'basic-calc']
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'physics-1', mode: 'exam', toolPolicy: { calculator: 'graphing' } }).map(t => t.id),
    ['physics-1-formulas', 'cg50-calc', 'basic-calc']
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'physics-2', mode: 'exam', toolPolicy: { calculator: 'graphing' } }).map(t => t.id),
    ['physics-2-formulas', 'cg50-calc', 'basic-calc']
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'physics-c-mech', mode: 'exam', toolPolicy: { calculator: 'graphing' } }).map(t => t.id),
    ['physics-c-mech-formulas', 'cg50-calc', 'basic-calc']
  );
  assert.deepEqual(
    resolveSubjectTools({ course: 'physics-c-em', mode: 'exam', toolPolicy: { calculator: 'graphing' } }).map(t => t.id),
    ['physics-c-em-formulas', 'cg50-calc', 'basic-calc']
  );

  for (const mathSci of ['calculus-ab', 'calculus-bc', 'precalculus', 'environmental-science']) {
    assert.deepEqual(
      resolveSubjectTools({ course: mathSci, mode: 'exam', toolPolicy: { calculator: 'graphing' } }).map(t => t.id),
      ['cg50-calc', 'basic-calc'],
      mathSci
    );
  }

  for (const basicOnly of ['micro', 'macro', 'igcse-0455', 'psychology', 'world-history', 'mixed', 'unknown', '']) {
    assert.deepEqual(
      resolveSubjectTools({ course: basicOnly, mode: 'exam' }).map(t => t.id),
      ['basic-calc'],
      basicOnly || 'empty'
    );
  }

  for (const course of ['chemistry','physics-1','statistics','calculus-bc','biology']) {
    for (const toolPolicy of [null,{calculator:'auto'},{calculator:'basic'}]) {
      assert(!resolveSubjectTools({course,mode:'exam',toolPolicy}).some(t=>t.id==='cg50-calc'));
    }
    assert(resolveSubjectTools({course,mode:'practice'}).some(t=>t.id==='cg50-calc'));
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
  for (const [width,footer,header] of [[1440,834,62],[390,790,68],[844,330,58],[568,260,60]]) {
    const box=clampToolBox({top:0,height:860},width,footer,SUBJECT_TOOL_DEFS['cg50-calc'],header);
    assert(box.top>=header+6 && box.top+box.height<=footer-6);
  }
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

import {normalCdf,criticalValue} from '../homework/tool-distributions.js';

test('AP reference coverage and exam boundaries',()=>{
  for(const [course,ids] of Object.entries({
    statistics:['distributions','statistics','basic-calc'],
    biology:['biology','basic-calc'], csa:['csa','basic-calc'], csp:['csp','basic-calc']
  })) assert.deepEqual(resolveSubjectTools({course,mode:'exam'}).map(t=>t.id),ids);
  for(const course of ['calculus-ab','calculus-bc','micro','macro']){
    const policy={course,toolPolicy:{calculator:'none'}};
    assert.equal(resolveSubjectTools(policy).length,1);
    assert.equal(resolveSubjectTools({...policy,mode:'exam'}).length,0);
  }
  for(const def of Object.values(SUBJECT_TOOL_DEFS)){
    if(def.sheetId)assert.ok(FORMULA_SHEETS[def.sheetId]?.sections.length>=2);
  }
});
test('normal left area and right-tail t and chi-square reference values',()=>{
  for(const [z,p] of [[-3.99,.00003],[-1.96,.025],[0,.5],[1,.84134],[1.96,.975],[3.99,.99997]])
    assert.ok(Math.abs(normalCdf(z)-p)<.00001);
  for(const [k,df,p,value] of [
    ['t',1,.005,63.657],['t',5,.025,2.571],['t',10,.05,1.812],['t',30,.025,2.042],['t',120,.025,1.98],
    ['chi',1,.05,3.841],['chi',2,.05,5.991],['chi',10,.05,18.307],['chi',30,.01,50.892],['chi',100,.05,124.342]
  ])assert.equal(+criticalValue(k,df,p).toFixed(3),value);
  for(let df=1;df<=120;df++){
    for(const kind of ['t','chi']){
      let last=0;
      for(const p of [.10,.05,.025,.01,.005]){
        const x=criticalValue(kind,df,p);
        assert.ok(x>last && x<256);
        if(df>1)assert.equal(x>criticalValue(kind,df-1,p),kind==='chi');
        last=x;
      }
    }
  }
  for(const df of [-1,0,1.25,121,Infinity])assert.throws(()=>criticalValue('t',df,.05));
});
