const maxExpression = 120;
const maxEntries = 50;
const format = value => String(Number(value.toPrecision(12)));
const operations = {'+': (a,b)=>a+b, '-': (a,b)=>a-b, '*': (a,b)=>a*b, '/': (a,b)=>a/b};
const symbols = {'-':'−', '*':'×', '/':'÷'};

export function evaluateExpression(input) {
  const expression = input.normalize('NFKC').replace(/\s+/g, '').replaceAll('×', '*').replaceAll('÷', '/').replaceAll('−', '-');
  if (!expression || expression.length > maxExpression || !/^[\d+.*/()%\-]+$/.test(expression)) {
    throw new Error('请输入有效的四则算式');
  }
  const tokens = expression.match(/\d+(?:\.\d*)?|\.\d+|./g);
  let index = 0;
  const steps = [];
  function combine(left, op, right) {
    if (op === '/' && right === 0) throw new Error('不能除以零');
    const value = operations[op](left, right);
    if (!Number.isFinite(value)) throw new Error('结果超出范围');
    const symbol = symbols[op] || op;
    steps.push(format(left) + ' ' + symbol + ' ' + format(right) + ' = ' + format(value));
    return value;
  }
  function operand() {
    const token = tokens[index++];
    if (token === '-' || token === '+') return (token === '-' ? -1 : 1) * operand();
    let value;
    if (token === '(') {
      value = sum();
      if (tokens[index++] !== ')') throw new Error('请补全右括号');
    } else if (token && /^(?:\d|\.\d)/.test(token)) {
      value = Number(token);
    } else {
      throw new Error('请补全算式');
    }
    if (tokens[index] === '%') {
      index++;
      value = combine(value, '/', 100);
    }
    return value;
  }
  function product() {
    let value = operand();
    while (tokens[index] === '*' || tokens[index] === '/') value = combine(value, tokens[index++], operand());
    return value;
  }
  function sum() {
    let value = product();
    while (tokens[index] === '+' || tokens[index] === '-') value = combine(value, tokens[index++], product());
    return value;
  }
  const result = sum();
  if (index < tokens.length) throw new Error('请检查括号和运算符');
  return {value:format(result), steps};
}

// Store only the entered arithmetic, scoped to this account and attempt.
const unsaved = new Map();
function historyStore(scope) {
  const key = 'mike-calculator:' + JSON.stringify(scope);
  function read() {
    if (unsaved.has(key)) return unsaved.get(key);
    try {
      const rows = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(rows)) return rows.slice(0, maxEntries).filter(row =>
        row && typeof row.expression === 'string' && row.expression.length <= maxExpression &&
        typeof row.value === 'string' && Array.isArray(row.steps));
    } catch {}
    return [];
  }
  return {read, add(row) {
    const rows = [row, ...read()].slice(0, maxEntries);
    try {
      localStorage.setItem(key, JSON.stringify(rows));
      unsaved.delete(key);
    } catch {
      unsaved.set(key, rows);
    }
    return rows;
  }};
}

const keypad = [
  ['(', '左括号'], [')', '右括号'], ['%', '百分数'], ['⌫', '退格'], ['AC', '清除当前算式'],
  ['7'], ['8'], ['9'], ['×', '乘'], ['÷', '除'],
  ['4'], ['5'], ['6'], ['+', '加'], ['−', '减'],
  ['1'], ['2'], ['3'], ['0'], ['.', '小数点']
];

export function createCalculator(trigger, {scope}) {
  const store = historyStore(scope);
  const panel = document.createElement('section');
  panel.id = 'student-calculator';
  panel.className = 'student-calculator';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby', 'student-calculator-heading');
  trigger.setAttribute('aria-controls', panel.id);
  panel.innerHTML = `<header><div class="calc-title"><h2 id="student-calculator-heading">计算器</h2><span data-calc-question></span></div><button type="button" data-calc-close aria-label="关闭计算器">×</button></header>
    <div class="calc-display">
      <input type="text" inputmode="none" maxlength="${maxExpression}" autocomplete="off" spellcheck="false" aria-label="输入算式" placeholder="输入算式">
      <button type="button" data-calc-run aria-label="计算结果">=</button>
      <p class="calc-error" role="alert" hidden></p>
    </div>
    <div class="calc-keys" role="group" aria-label="计算器键盘"></div>
    <section class="calc-history" aria-labelledby="student-calculator-history">
      <h3 id="student-calculator-history">计算记录</h3>
      <ol></ol>
      <p class="calc-empty">暂无计算记录</p>
    </section>
    <p class="sr-only" data-calc-status role="status"></p>`;
  const input = panel.querySelector('input'), history = panel.querySelector('ol');
  const error = panel.querySelector('.calc-error'), keys = panel.querySelector('.calc-keys');
  const status = panel.querySelector('[data-calc-status]');
  let number, beforeOpen = [];

  function render(rows) {
    const fragment = document.createDocumentFragment();
    for (const row of rows) {
      const item = document.createElement('li');
      const head = document.createElement('button'), expression = document.createElement('span'), result = document.createElement('strong');
      head.type = 'button';
      head.className = 'calc-reuse';
      head.setAttribute('aria-label', '重用算式 ' + row.expression);
      head.title = '重用算式';
      expression.textContent = row.expression;
      result.textContent = '= ' + row.value;
      head.append(expression, result);
      head.onclick = () => {
        input.value = row.expression;
        clearError();
        input.focus({preventScroll:true});
      };
      item.append(head);
      const steps = document.createElement('div');
      steps.className = 'calc-steps';
      if (Number.isInteger(row.number)) {
        const question = document.createElement('span');
        question.textContent = '第 ' + row.number + ' 题';
        steps.append(question);
      }
      row.steps.forEach(step => {
        const line = document.createElement('span');
        line.textContent = step;
        steps.append(line);
      });
      item.append(steps);
      fragment.append(item);
    }
    history.replaceChildren(fragment);
    history.hidden = !rows.length;
    panel.querySelector('.calc-empty').hidden = Boolean(rows.length);
    history.scrollTop = 0;
  }

  function clearError() {
    error.hidden = true;
    input.removeAttribute('aria-invalid');
  }
  function execute() {
    const expression = input.value.trim();
    if (!expression) return;
    try {
      const result = evaluateExpression(expression);
      render(store.add({expression, number, ...result}));
      status.textContent = '计算结果 ' + result.value;
      input.value = '';
      clearError();
    } catch (problem) {
      error.textContent = problem.message;
      error.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    }
    input.focus({preventScroll:true});
  }
  function press(key) {
    const start = input.selectionStart, end = input.selectionEnd;
    if (key === 'AC') input.value = '';
    else if (key === '⌫') input.setRangeText('', start === end ? Math.max(0, start - 1) : start, end, 'end');
    else if (input.value.length - (end - start) < maxExpression) input.setRangeText(key, start, end, 'end');
    clearError();
    input.focus({preventScroll:true});
  }
  for (const [key, label] of keypad) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = key;
    if (label) button.setAttribute('aria-label', label);
    button.classList.toggle('calc-operation', Boolean(label));
    button.onclick = () => press(key);
    keys.append(button);
  }
  input.oninput = clearError;
  input.onkeydown = event => {
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Enter' || event.key === '=') {
      event.preventDefault();
      execute();
    }
  };
  panel.querySelector('[data-calc-run]').onclick = execute;
  const scrollParent = () => panel.closest('.mcq-answerbar');

  function close() {
    if (panel.hidden) return;
    panel.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    for (const [node, top] of beforeOpen) node.scrollTop = top;
    if (trigger.isConnected) {
      const target = trigger.getClientRects().length ? trigger : trigger.closest('.mcq-question')?.querySelector('.question-menu-toggle');
      target?.focus({preventScroll:true});
    }
  }

  panel.querySelector('[data-calc-close]').onclick = close;
  panel.onkeydown = event => {
    if (event.key === 'Escape' && !event.defaultPrevented) {
      event.preventDefault();
      close();
    }
  };
  return {
    mount({number: questionNumber, place}) {
      number = questionNumber;
      panel.querySelector('[data-calc-question]').textContent = Number.isInteger(number) ? '第 ' + number + ' 题' : '';
      beforeOpen = [];
      place(panel);
    },
    toggle() {
      if (!panel.hidden) {
        close();
        return;
      }
      beforeOpen = [trigger.closest('main'), scrollParent()].filter(Boolean).map(node => [node, node.scrollTop]);
      render(store.read());
      panel.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      const closeButton = panel.querySelector('[data-calc-close]');
      closeButton.focus({preventScroll:true});
      // A short right rail should retain the options already in view.
      const destination = scrollParent() && matchMedia('(min-width:700px)').matches ? closeButton : panel;
      destination.scrollIntoView({block:'nearest', inline:'nearest', behavior:'instant'});
    },
    destroy() {
      panel.remove();
    }
  };
}
