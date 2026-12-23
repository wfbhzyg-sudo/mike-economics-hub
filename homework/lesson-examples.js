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

const CURRICULUM_SKILLS = {
  'ap-psych': {
    categories: {
      1: 'Concept Application · 概念与应用',
      2: 'Research Methods and Design · 研究方法与设计',
      3: 'Data Interpretation · 数据与统计解读',
      4: 'Argumentation · 循证论证',
    },
    actions: {
      '1.A': '概念应用 · Apply psychological concepts',
      '1.B': '视角阐释 · Explain perspectives & context',
      '2.A': '研究方法 · Determine research design',
      '2.B': '变量伦理 · Evaluate study design & ethics',
      '2.C': '结论评估 · Evaluate generalizability & flaws',
      '2.D': '研究整合 · Synthesize research evidence',
      '3.A': '数据识别 · Identify quantitative patterns',
      '3.B': '统计计算 · Calculate & interpret statistics',
      '3.C': '图表阐释 · Interpret graphs & significance',
      '4.A': '循证主张 · Propose & support claim',
      '4.B': '论证限定 · Apply reasoning to evidence',
    },
    badge: 'Part II · 自测精练 · AP Psychology Exam Practice (4-Option MCQ)',
  },
  'ap-chem': {
    categories: {
      1: 'Models and Representations · 模型与表征',
      2: 'Question and Method · 实验设计与方法',
      3: 'Representing Data and Phenomena · 化学表征与作图',
      4: 'Model Analysis · 微观模型与性质分析',
      5: 'Mathematical Routines · 化学定量计算',
      6: 'Argumentation · 科学论证',
    },
    actions: {
      '1.A': '微观描述 · Describe particulate model',
      '1.B': '微宏关联 · Connect particulate & macroscopic',
      '2.A': '实验假设 · Identify testable hypothesis',
      '2.B': '实验设计 · Formulate lab procedure',
      '2.C': '实验变量 · Identify controls & measurements',
      '2.D': '误差分析 · Predict experimental error effect',
      '2.E': '实验优化 · Identify/refine lab method',
      '2.F': '证据推理 · Explain data supporting hypothesis',
      '3.A': '化学表征 · Represent equations/structures',
      '3.B': '微粒绘图 · Represent particulate relationships',
      '3.C': '数据图表 · Represent data graphically',
      '4.A': '结构解释 · Explain via atomic/molecular structure',
      '4.B': '作用力分析 · Explain via intermolecular/particulate forces',
      '4.C': '模型连结 · Connect particulate & symbolic models',
      '4.D': '理想偏差 · Explain deviation from ideal model',
      '5.A': '定量识别 · Identify quantities for calculation',
      '5.B': '数学关系 · Identify mathematical relationship',
      '5.C': '变量机理 · Explain variable relationship',
      '5.D': '图谱识读 · Identify from spectra/graphs/tables',
      '5.E': '化学计量 · Determine stoichiometric ratio',
      '5.F': '定量计算 · Calculate or predict quantitatively',
      '6.A': '科学主张 · Make a scientific claim',
      '6.B': '实验举证 · Support claim with evidence',
      '6.C': '原理论证 · Support claim with chem principles',
      '6.D': '推理衔接 · Link evidence to chemical claim',
      '6.E': '偏差论证 · Connect model to experimental data',
      '6.F': '平衡热力学 · Argue via thermo/kinetics/equilibrium',
      '6.G': '微宏论证 · Argue linking particulate & macroscopic',
    },
    badge: 'Part II · 自测精练 · AP Chemistry Exam Practice (4-Option MCQ)',
  },
  'ap-apes': {
    categories: {
      1: 'Concept Explanation · 环境概念阐释',
      2: 'Visual Representations · 图表与系统模型',
      3: 'Text Analysis · 文本与观点分析',
      4: 'Scientific Experiments · 环境实验设计',
      5: 'Data Analysis · 环境数据分析',
      6: 'Mathematical Routines · 定量与换算计算',
      7: 'Environmental Solutions · 环境问题解决方案',
    },
    actions: {
      '1.A': '概念描述 · Describe environmental concept',
      '1.B': '过程阐释 · Explain environmental process',
      '1.C': '情境应用 · Apply concept to scenario',
      '2.A': '模型识别 · Describe visual model',
      '2.B': '关系阐释 · Explain model relationships',
      '2.C': '系统推演 · Predict system change',
      '3.A': '观点识别 · Identify author claim',
      '3.B': '假设分析 · Describe perspective/assumptions',
      '3.C': '证据分析 · Analyze reasoning & evidence',
      '3.D': '局限评估 · Evaluate source credibility',
      '4.A': '研究假设 · Identify testable hypothesis',
      '4.B': '实验变量 · Identify IV/DV & control',
      '4.C': '误差分析 · Describe experimental error',
      '4.D': '实验结论 · Draw conclusion from design',
      '4.E': '改进实验 · Modify experimental procedure',
      '5.A': '数据描述 · Describe data trends',
      '5.B': '变量关系 · Describe data relationships',
      '5.C': '数据推论 · Explain trends & conclusions',
      '5.D': '数据局限 · Interpret uncertainty',
      '5.E': '趋势预测 · Predict environmental implications',
      '6.A': '公式选择 · Determine calculation setup',
      '6.B': '关系应用 · Apply mathematical relationship',
      '6.C': '定量计算 · Calculate value with units',
      '7.A': '问题界定 · Describe environmental problem',
      '7.B': '应对措施 · Describe potential response',
      '7.C': '利弊权衡 · Compare trade-offs of solution',
      '7.D': '证据支持 · Support solution with data',
      '7.E': '方案主张 · Propose environmental solution',
      '7.F': '方案论证 · Justify solution with evidence',
    },
    badge: 'Part II · 自测精练 · AP Environmental Science Exam Practice (4-Option MCQ)',
  },
};

export function exampleMarkup(items, escape, {focus = null, canPin = false} = {}) {
  if (!items?.length) return '';
  const escAttr = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const curr = CURRICULUM_SKILLS[focus?.curriculum];
  const isIgcse = focus?.curriculum === 'cie-0455';
  const practiceBadge = curr?.badge || (isIgcse ? 'Part II · 自测精练 · CIE Paper 1 Practice (4-Option MCQ)' : 'Part II · 自测精练 · AP Exam Practice');
  const activeCategories = curr?.categories || categories;
  const activeActions = curr?.actions || skillActions;
  const cards = items.map((item, index) => {
    const actionLabel = activeActions[item.skill] || skillActions[item.skill] || '';
    const skill = actionLabel ? item.skill + ' · ' + actionLabel : item.skill;
    return `<details class="lf-card" data-lf-card="${index}"${index === 0 ? ' open' : ''}>
      <summary>
        <span class="lf-term"><span class="lf-qnum">Q${index + 1}</span><strong><u>${escAttr(item.term)}</u></strong> <span class="lf-term-zh" lang="zh-CN">${escAttr(item.translation)}</span></span>
        <span class="lf-skill" title="${escAttr(activeCategories[item.skill] || activeCategories[item.skill?.[0]] || '')}">${escAttr(skill)}</span>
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
