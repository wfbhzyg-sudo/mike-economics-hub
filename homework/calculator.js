const maxExpression = 120;
const maxEntries = 50;
const format = value => String(Number(value.toPrecision(12)));
const operations = {'+': (a,b)=>a+b, '-': (a,b)=>a-b, '*': (a,b)=>a*b, '/': (a,b)=>a/b};
const symbols = {'-':'−', '*':'×', '/':'÷'};

export function evaluateExpression(input) {
  const expression = input.normalize('NFKC').replace(/\s+/g, '').replaceAll('×', '*').replaceAll('÷', '/').replaceAll('−', '-');
  if (!expression || expression.length > maxExpression || !/^[\d+.*/()%\-eE]+$/.test(expression)) {
    throw new Error('请输入有效的四则算式');
  }
  const tokens = expression.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|[a-zA-Z]+|./g);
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
    } else if (token && /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(token)) {
      value = Number(token);
      if (!Number.isFinite(value)) throw new Error('结果超出范围');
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
const unsavedBoxes = new Map();
const EDGE = 6;

export function calculatorLimits(vw, vh) {
  const availW = Math.max(180, vw - EDGE * 2);
  const availH = Math.max(200, vh - EDGE * 2);
  return {
    vw,
    vh,
    edge: EDGE,
    minW: Math.min(236, availW),
    maxW: Math.min(540, availW),
    minH: Math.min(266, availH),
    maxH: Math.min(680, availH)
  };
}

export function clampCalculatorBox(raw, vw, vh) {
  const lim = calculatorLimits(vw, vh);
  const width = Math.round(Math.min(lim.maxW, Math.max(lim.minW, Number(raw?.width) || 292)));
  const height = Math.round(Math.min(lim.maxH, Math.max(lim.minH, Number(raw?.height) || 356)));
  const maxLeft = Math.max(EDGE, vw - width - EDGE);
  const maxTop = Math.max(EDGE, vh - height - EDGE);
  const left = Math.round(Math.min(maxLeft, Math.max(EDGE, Number.isFinite(raw?.left) ? raw.left : maxLeft)));
  const top = Math.round(Math.min(maxTop, Math.max(EDGE, Number.isFinite(raw?.top) ? raw.top : maxTop)));
  return {left, top, width, height};
}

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

function boxStore(scope) {
  const key = 'mike-calculator-box:' + JSON.stringify(scope);
  return {
    read() {
      if (unsavedBoxes.has(key)) return unsavedBoxes.get(key);
      try {
        const raw = JSON.parse(sessionStorage.getItem(key));
        if (raw && [raw.left, raw.top, raw.width, raw.height].every(Number.isFinite)) return raw;
      } catch {}
      return null;
    },
    write(box) {
      try {
        sessionStorage.setItem(key, JSON.stringify(box));
        unsavedBoxes.delete(key);
      } catch {
        unsavedBoxes.set(key, box);
      }
    },
    clear() {
      unsavedBoxes.delete(key);
      try { sessionStorage.removeItem(key); } catch {}
    }
  };
}

const keypad = [
  ['(', '左括号'], [')', '右括号'], ['%', '百分数'], ['⌫', '退格'], ['AC', '清除当前算式'],
  ['7'], ['8'], ['9'], ['×', '乘'], ['÷', '除'],
  ['4'], ['5'], ['6'], ['+', '加'], ['−', '减'],
  ['1'], ['2'], ['3'], ['0'], ['.', '小数点']
];

export function mountBasicCalculatorPane(container, {scope, getQuestionNumber = () => undefined}) {
  const store = historyStore(scope);
  container.innerHTML = `<div class="calc-display">
      <input type="text" inputmode="none" maxlength="${maxExpression}" autocomplete="off" spellcheck="false" aria-label="输入算式" placeholder="输入算式（支持如 6.022e23）">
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
  const input = container.querySelector('input');
  const history = container.querySelector('ol');
  const error = container.querySelector('.calc-error');
  const keys = container.querySelector('.calc-keys');
  const status = container.querySelector('[data-calc-status]');

  function clearError() {
    error.hidden = true;
    input.removeAttribute('aria-invalid');
  }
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
        input.focus({preventScroll: true});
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
    container.querySelector('.calc-empty').hidden = Boolean(rows.length);
    history.scrollTop = 0;
  }
  function execute() {
    const expression = input.value.trim();
    if (!expression) return;
    try {
      const result = evaluateExpression(expression);
      const number = getQuestionNumber();
      render(store.add({expression, number, ...result}));
      status.textContent = '计算结果 ' + result.value;
      input.value = '';
      clearError();
    } catch (problem) {
      error.textContent = problem.message;
      error.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    }
    input.focus({preventScroll: true});
  }
  function press(key) {
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    if (key === 'AC') input.value = '';
    else if (key === '⌫') input.setRangeText('', start === end ? Math.max(0, start - 1) : start, end, 'end');
    else if (input.value.length - (end - start) + key.length <= maxExpression) input.setRangeText(key, start, end, 'end');
    clearError();
    input.focus({preventScroll: true});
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
  container.querySelector('[data-calc-run]').onclick = execute;
  render(store.read());

  return {
    refreshHistory() {
      render(store.read());
    },
    insertValue(val) {
      const clean = String(val ?? '').trim();
      if (!clean) return;
      const cur = input.value;
      const pos = input.selectionStart ?? cur.length;
      const before = cur.slice(0, pos);
      const needsOp = before && /[\d)%]$/i.test(before);
      const insert = (needsOp ? '×' : '') + clean;
      press(insert);
    },
    focusInput() {
      input.focus({preventScroll: true});
    }
  };
}

export function createCalculator(trigger, {scope}) {
  const store = historyStore(scope);
  const geometry = boxStore(scope);
  const panel = document.createElement('section');
  panel.id = 'student-calculator';
  panel.className = 'student-calculator';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby', 'student-calculator-heading');
  trigger.setAttribute('aria-controls', panel.id);
  panel.innerHTML = `<header data-calc-drag title="拖动移动计算器，双击恢复默认位置"><div class="calc-title"><svg class="calc-drag-grip" width="10" height="14" viewBox="0 0 10 14" fill="currentColor" aria-hidden="true"><circle cx="2.5" cy="2.5" r="1.15"/><circle cx="7.5" cy="2.5" r="1.15"/><circle cx="2.5" cy="7" r="1.15"/><circle cx="7.5" cy="7" r="1.15"/><circle cx="2.5" cy="11.5" r="1.15"/><circle cx="7.5" cy="11.5" r="1.15"/></svg><h2 id="student-calculator-heading">计算器</h2><span data-calc-question></span></div><button type="button" data-calc-close aria-label="关闭计算器">×</button></header>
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
    <p class="sr-only" data-calc-status role="status"></p>
    <div class="calc-resize calc-resize-e" data-calc-resize="e" aria-hidden="true"></div>
    <div class="calc-resize calc-resize-w" data-calc-resize="w" aria-hidden="true"></div>
    <div class="calc-resize calc-resize-s" data-calc-resize="s" aria-hidden="true"></div>
    <div class="calc-resize calc-resize-sw" data-calc-resize="sw" aria-hidden="true"></div>
    <div class="calc-resize calc-resize-se" data-calc-resize="se" role="separator" tabindex="0" aria-label="调整计算器大小"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M10.5 4.2L4.2 10.5M10.5 7.8L7.8 10.5"/></svg></div>`;
  const header = panel.querySelector('header');
  const input = panel.querySelector('input'), history = panel.querySelector('ol');
  const error = panel.querySelector('.calc-error'), keys = panel.querySelector('.calc-keys');
  const status = panel.querySelector('[data-calc-status]');
  const watchedAnimations = new WeakSet();
  let number, box = null, userPlaced = false;

  function defaultBox() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const width = Math.min(vh < 500 ? 280 : 292, vw - EDGE * 2);
    const height = vh < 500 ? Math.min(306, vh - 16)
      : vw < 700 ? Math.min(268, vh - 16)
      : Math.min(362, vh - 24);
    const answerPane = document.querySelector('[data-uw-answer-pane]');
    const desk = document.querySelector('.mcq-question.writing-desk');
    const bar = document.querySelector('.mcq-answerbar');
    const topBar = document.querySelector('.mcq-top');
    const answerRect = answerPane?.getClientRects().length ? answerPane.getBoundingClientRect() : null;
    const deskRect = desk?.getClientRects().length ? desk.getBoundingClientRect() : null;
    const barRect = bar?.getClientRects().length ? bar.getBoundingClientRect() : null;
    const topRect = topBar?.getClientRects().length ? topBar.getBoundingClientRect() : null;
    const minTop = Math.max(EDGE, Math.ceil((topRect ? topRect.bottom : 52) + 8));

    if (answerRect && vw >= 700 && answerRect.left > vw * 0.35) {
      return clampCalculatorBox({
        left: Math.max(Math.min(108, Math.floor(answerRect.left - width - 6)), answerRect.left - width - 14),
        top: minTop + 6,
        width,
        height
      }, vw, vh);
    }
    if (deskRect && vw >= 700) {
      const bottomLimit = barRect && barRect.top > vh * 0.6 ? barRect.top - 12 : vh - 16;
      return clampCalculatorBox({
        left: Math.max(16, deskRect.left + 12),
        top: Math.max(minTop, bottomLimit - height),
        width,
        height
      }, vw, vh);
    }
    if (barRect && vw >= 700 && barRect.left > vw * 0.42) {
      return clampCalculatorBox({
        left: barRect.left - width - 14,
        top: minTop,
        width,
        height
      }, vw, vh);
    }
    return clampCalculatorBox({
      left: vw - width - (vw < 700 ? 12 : 20),
      top: vw < 700 && vh >= 700
        ? (barRect ? barRect.top - height - 8 : vh - height - 64)
        : vh - height - (vw < 700 ? 12 : 20),
      width,
      height
    }, vw, vh);
  }

  function containingOffset() {
    let node = panel.parentElement;
    while (node && node !== document.documentElement) {
      const cs = getComputedStyle(node);
      const trapsFixed = cs.transform !== 'none' ||
        (cs.translate && cs.translate !== 'none') ||
        (cs.scale && cs.scale !== 'none') ||
        (cs.rotate && cs.rotate !== 'none') ||
        cs.filter !== 'none' ||
        (cs.backdropFilter && cs.backdropFilter !== 'none') ||
        (cs.webkitBackdropFilter && cs.webkitBackdropFilter !== 'none') ||
        cs.perspective !== 'none' ||
        /\b(paint|layout|strict|content)\b/.test(cs.contain) ||
        /\b(transform|translate|scale|rotate|filter|perspective|backdrop-filter)\b/.test(cs.willChange);
      if (trapsFixed) {
        for (const anim of node.getAnimations?.() || []) {
          if (!watchedAnimations.has(anim)) {
            watchedAnimations.add(anim);
            anim.finished.then(() => { if (!panel.hidden && box) applyBox(box); }, () => {});
          }
        }
        const rect = node.getBoundingClientRect();
        return {x: rect.left, y: rect.top};
      }
      node = node.parentElement;
    }
    return {x: 0, y: 0};
  }

  // The workspace can change shape without a viewport resize (splitter,
  // question change, late figure). Clamp saved boxes and gestures as well.
  function usableArea() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const shell = panel.closest('.uw-shell');
    if (!shell) return {vw, vh};
    const pane = shell.querySelector('[data-uw-answer-pane]');
    const bottom = Math.floor(Math.min(vh, panel.parentElement.getBoundingClientRect().top));
    const rect = pane?.getBoundingClientRect();
    if (rect?.width && rect.left >= 180 + EDGE * 2) {
      return {vw: Math.floor(rect.left), vh: bottom};
    }
    if (rect?.height && pane.querySelector('.uw-choice-desk')) {
      return {vw, vh: Math.min(bottom, Math.floor(rect.top))};
    }
    return {vw, vh: bottom};
  }

  function applyBox(next) {
    const {vw, vh} = usableArea();
    box = clampCalculatorBox(next, vw, vh);
    const origin = panel.isConnected ? containingOffset() : {x: 0, y: 0};
    panel.style.width = box.width + 'px';
    panel.style.height = box.height + 'px';
    panel.style.left = (box.left - origin.x) + 'px';
    panel.style.top = (box.top - origin.y) + 'px';
  }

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

  header.addEventListener('pointerdown', event => {
    if (event.button > 0 || event.target.closest('button, input, a, [data-calc-resize]')) return;
    event.preventDefault();
    if (!box) applyBox(defaultBox());
    const pointerId = event.pointerId;
    const startX = event.clientX, startY = event.clientY;
    const startLeft = box.left, startTop = box.top;
    let moved = false;
    panel.dataset.dragging = 'true';
    try { header.setPointerCapture?.(pointerId); } catch {}

    const onMove = e => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) < 2) return;
      moved = true;
      userPlaced = true;
      applyBox({...box, left: startLeft + dx, top: startTop + dy});
    };
    const onEnd = e => {
      if (e.pointerId !== pointerId) return;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onEnd);
      window.removeEventListener('pointercancel', onEnd);
      delete panel.dataset.dragging;
      if (moved) geometry.write(box);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);
  });

  header.addEventListener('dblclick', event => {
    if (event.target.closest('button, input, a')) return;
    userPlaced = false;
    geometry.clear();
    applyBox(defaultBox());
  });

  for (const handle of panel.querySelectorAll('[data-calc-resize]')) {
    const dir = handle.dataset.calcResize;
    handle.addEventListener('pointerdown', event => {
      if (event.button > 0) return;
      event.preventDefault();
      event.stopPropagation();
      if (!box) applyBox(defaultBox());
      const pointerId = event.pointerId;
      const startX = event.clientX, startY = event.clientY;
      const start = {...box};
      let resized = false;
      panel.dataset.resizing = 'true';
      try { handle.setPointerCapture?.(pointerId); } catch {}

      const onMove = e => {
        if (e.pointerId !== pointerId) return;
        const dx = e.clientX - startX, dy = e.clientY - startY;
        const {vw, vh} = usableArea();
        const lim = calculatorLimits(vw, vh);
        let {left, top, width, height} = start;
        if (dir.includes('e')) {
          width = Math.min(lim.maxW, Math.max(lim.minW, start.width + dx), lim.vw - start.left - EDGE);
        }
        if (dir.includes('w')) {
          const right = start.left + start.width;
          width = Math.min(lim.maxW, Math.max(lim.minW, start.width - dx), right - EDGE);
          left = right - width;
        }
        if (dir.includes('s')) {
          height = Math.min(lim.maxH, Math.max(lim.minH, start.height + dy), lim.vh - start.top - EDGE);
        }
        resized = true;
        userPlaced = true;
        applyBox({left, top, width, height});
      };
      const onEnd = e => {
        if (e.pointerId !== pointerId) return;
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onEnd);
        window.removeEventListener('pointercancel', onEnd);
        delete panel.dataset.resizing;
        if (resized) geometry.write(box);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onEnd);
      window.addEventListener('pointercancel', onEnd);
    });
  }

  panel.querySelector('[data-calc-resize="se"]').addEventListener('keydown', event => {
    const step = event.shiftKey ? 32 : 16;
    const delta = {
      ArrowRight: [step, 0],
      ArrowLeft: [-step, 0],
      ArrowDown: [0, step],
      ArrowUp: [0, -step]
    }[event.key];
    if (!delta) return;
    event.preventDefault();
    if (!box) applyBox(defaultBox());
    userPlaced = true;
    applyBox({...box, width: box.width + delta[0], height: box.height + delta[1]});
    geometry.write(box);
  });

  function onViewportResize() {
    if (panel.hidden || !panel.isConnected) return;
    applyBox(userPlaced ? geometry.read() || box : defaultBox());
  }
  const observer = new ResizeObserver(onViewportResize);
  function watchWorkspace() {
    observer.disconnect();
    const shell = panel.closest('.uw-shell');
    if (shell) {
      for (const el of shell.querySelectorAll('.uw-stage, [data-uw-answer-pane], .uw-footer')) observer.observe(el);
    }
    onViewportResize();
  }
  window.addEventListener('resize', onViewportResize);

  function close() {
    if (panel.hidden) return;
    observer.disconnect();
    panel.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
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
      place(panel);
      if (!panel.hidden) watchWorkspace();
    },
    toggle() {
      if (!panel.hidden) {
        close();
        return;
      }
      render(store.read());
      if (!box) userPlaced = Boolean(geometry.read());
      panel.hidden = false;
      watchWorkspace();
      trigger.setAttribute('aria-expanded', 'true');
      panel.querySelector('[data-calc-close]').focus({preventScroll:true});
    },
    destroy() {
      observer.disconnect();
      window.removeEventListener('resize', onViewportResize);
      panel.remove();
    }
  };
}
