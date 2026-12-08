import {test} from 'node:test';
import assert from 'node:assert/strict';
import {evaluateExpression, calculatorLimits, clampCalculatorBox} from '../homework/calculator.js';

test('calculator records operations in evaluation order without premature rounding', () => {
  assert.deepEqual(evaluateExpression('1+2*3'), {value:'7', steps:['2 × 3 = 6','1 + 6 = 7']});
  assert.deepEqual(evaluateExpression('36−6÷2'), {value:'33', steps:['6 ÷ 2 = 3','36 − 3 = 33']});
  assert.equal(evaluateExpression('（−２＋３）×20%').value, '0.2');
  assert.equal(evaluateExpression('1÷3×3').value, '1');
  assert.equal(evaluateExpression('0.1+0.2').value, '0.3');
});

test('calculator rejects unsupported expressions and leaves no bogus result', () => {
  assert.throws(() => evaluateExpression('2÷0'), /不能除以零/);
  assert.throws(() => evaluateExpression('(2+3'), /请补全右括号/);
  for (const expression of ['1; alert(1)', '2.3.4', '6*', '2(5+6)', '9'.repeat(121)]) {
    assert.throws(() => evaluateExpression(expression));
  }
});

test('floating calculator clamps drag position and resize bounds strictly inside every viewport', () => {
  const desktop = clampCalculatorBox({left: -80, top: 1400, width: 120, height: 920}, 1440, 900);
  assert.equal(desktop.width, 236);
  assert.equal(desktop.height, 680);
  assert.equal(desktop.left, 6);
  assert.equal(desktop.top, 900 - 680 - 6);

  const landscape = clampCalculatorBox({left: 900, top: 300, width: 320, height: 420}, 844, 390);
  const lim = calculatorLimits(844, 390);
  assert.equal(landscape.height, lim.maxH);
  assert(landscape.left >= 6 && landscape.left + landscape.width <= 838);
  assert(landscape.top >= 6 && landscape.top + landscape.height <= 384);

  const compactPhone = clampCalculatorBox({left: 40, top: 500, width: 400, height: 300}, 320, 640);
  assert.equal(compactPhone.width, 308);
  assert.equal(compactPhone.left, 6);
  assert.equal(compactPhone.top, 640 - 300 - 6);
});
