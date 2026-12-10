import {stimulusFigure} from './lesson-diagrams.js';
import {formatEconText} from './latex-math.js';

const categories = {
  1: 'Principles and Models · 原理与模型',
  2: 'Interpretation · 解读与计算',
  3: 'Manipulation · 推演与预测',
  AO1: 'AO1 Knowledge and understanding · 知识与理解',
  AO2: 'AO2 Analysis · 分析与解读',
  AO3: 'AO3 Evaluation · 评价与权衡',
};
const skillActions = {
  '1.A': '概念界定 · Describe a concept',
  '1.B': '情境辨识 · Recognize in context',
  '1.C': '数据识别 · Identify from data',
  '1.D': '模型对比 · Compare models',
  '2.A': '结果解释 · Explain an outcome',
  '2.B': '复合归因 · Interacting causes',
  '2.C': '数值计算 · Numerical evidence',
  '3.A': '结果预测 · Predict an outcome',
  '3.B': '跨市场传导 · Trace across markets',
  '3.C': '效应计算 · Calculate effect',
  'AO1': '知识与理解 · Knowledge & Understanding',
  'AO2': '分析与解读 · Analysis & Data/Diagrams',
  'AO3': '评价与权衡 · Evaluation',
};
const letter = index => 'ABCDE'[index];

function stimulus(item, escape) {
  let out = '';
  if (item.figure) out += stimulusFigure(item.figure);
  if (item.table) {
    const {columns, rows} = item.table;
    out += '<div class="lf-table-wrap"><table class="lf-table"><thead><tr>' +
      columns.map(c => '<th scope="col">' + escape(c) + '</th>').join('') +
      '</tr></thead><tbody>' +
      rows.map(row => '<tr>' + row.map((v, i) => i === 0
        ? '<th scope="row">' + escape(v) + '</th>'
        : '<td>' + escape(v) + '</td>').join('') + '</tr>').join('') +
      '</tbody></table></div>';
  }
  return out;
}

function questionText(item) {
  const at = item.clue ? item.stem.indexOf(item.clue) : -1;
  if (at < 0) return formatEconText(item.stem);
  return formatEconText(item.stem.slice(0, at)) + '<mark>' + formatEconText(item.clue) + '</mark>' +
    formatEconText(item.stem.slice(at + item.clue.length));
}

export function exampleMarkup(items, escape, {focus = null, canPin = false} = {}) {
  if (!items?.length) return '';
  const escAttr = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const isIgcse = focus?.curriculum === 'cie-0455';
  const practiceBadge = isIgcse ? 'Part II · 自测精练 · CIE Paper 1 Practice (4-Option MCQ)' : 'Part II · 自测精练 · AP Exam Practice';
  const cards = items.map((item, index) => {
    const skill = item.skill + ' · ' + (skillActions[item.skill] || '');
    return `<details class="lf-card" data-lf-card="${index}"${index === 0 ? ' open' : ''}>
      <summary>
        <span class="lf-term"><span class="lf-qnum">Q${index + 1}</span><strong><u>${escAttr(item.term)}</u></strong> <span class="lf-term-zh" lang="zh-CN">${escAttr(item.translation)}</span></span>
        <span class="lf-skill" title="${escAttr(categories[item.skill] || categories[item.skill?.[0]] || '')}">${escAttr(skill)}</span>
        <span class="lf-rule">${formatEconText(item.rule)}</span>
      </summary>
      <div class="lf-example">
        <fieldset>
          <legend lang="en">${questionText(item)}</legend>
          ${stimulus(item, escAttr)}
          ${item.coach ? `<p class="lf-reading">${formatEconText(item.coach)}</p>` : ''}
          <div class="lf-options" lang="en">${item.options.map((text, i) =>
            `<button type="button" data-lf-choice="${i}" aria-pressed="false"><b>${letter(i)}</b><span>${formatEconText(text)}</span></button>`
          ).join('')}</div>
        </fieldset>
        <div class="lf-feedback" role="status" aria-live="polite"></div>
        ${canPin ? `<button type="button" class="lesson-pin lf-pin" lang="zh-CN" data-pin-example="${index}">固定这个知识点</button>` : ''}
      </div>
    </details>`;
  });
  return `<section id="focus-practice" class="lf-practice-section" aria-label="自测精练 · Self-Check Practice">
    <header class="lf-practice-head">
      <div>
        <span class="lf-section-badge">${practiceBadge}</span>
        <h2>考纲对齐自测题（共 ${items.length} 题 · 即选即评）</h2>
        <p class="lf-practice-sub">先结合题干高亮线索与「审题抓手」独立作答，点击选项后即可查看完整中英推导与干扰项排错。</p>
      </div>
      ${items.length > 1 ? `<button type="button" class="lf-expand-all" data-lf-expand-all aria-pressed="false">展开全部题目</button>` : ''}
    </header>
    <div class="lf-practice">${cards.join('')}</div>
  </section>`;
}

export function bindExamples(host, items) {
  for (const jump of host.querySelectorAll('[data-lf-jump]')) {
    jump.onclick = () => {
      const target = host.querySelector('#' + jump.dataset.lfJump);
      target?.scrollIntoView({behavior: 'smooth', block: 'start'});
      target?.focus?.({preventScroll: true});
    };
  }
  const toggleAll = host.querySelector('[data-lf-expand-all]');
  if (toggleAll) {
    toggleAll.onclick = () => {
      const cards = [...host.querySelectorAll('.lf-card')];
      const shouldOpen = cards.some(c => !c.open);
      cards.forEach((c, i) => { c.open = shouldOpen || i === 0; });
      toggleAll.setAttribute('aria-pressed', String(shouldOpen));
      toggleAll.textContent = shouldOpen ? '仅展开第 1 题' : '展开全部题目';
    };
  }
  const section = host.querySelector('.lf-practice');
  if (!section || !items?.length) return;
  section.addEventListener('click', event => {
    const button = event.target.closest('button[data-lf-choice]');
    if (!button || !section.contains(button)) return;
    const card = button.closest('[data-lf-card]');
    const item = items[Number(card.dataset.lfCard)];
    const chosen = Number(button.dataset.lfChoice);
    for (const option of card.querySelectorAll('button[data-lf-choice]')) {
      const index = Number(option.dataset.lfChoice);
      option.setAttribute('aria-pressed', String(index === chosen));
      option.dataset.mark = index === item.correct ? 'correct' : index === chosen ? 'incorrect' : '';
    }
    const feedback = card.querySelector('.lf-feedback');
    const right = chosen === item.correct;
    feedback.dataset.state = right ? 'correct' : 'incorrect';
    feedback.replaceChildren();
    const badge = document.createElement('strong');
    badge.textContent = right
      ? `✓ 回答正确 (Correct: ${letter(item.correct)})`
      : `✕ 你选择了 ${letter(chosen)} · 正确答案是 ${letter(item.correct)} (Correct answer: ${letter(item.correct)})`;
    const detail = document.createElement('p');
    detail.innerHTML = formatEconText(item.explanation);
    feedback.append(badge, detail);
  });
}
