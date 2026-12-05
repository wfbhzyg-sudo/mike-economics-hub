import {test} from 'node:test';
import assert from 'node:assert/strict';
import {evaluateExpression} from '../homework/calculator.js';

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
