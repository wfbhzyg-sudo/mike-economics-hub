import {diagramMarkup} from './lesson-diagrams.js';
import {renderLatex, fallbackExprToLatexList, formatEconText, splitBilingualRule} from './latex-math.js';
import {exampleMarkup,bindExamples} from './lesson-examples.js';
export {mountLessonLinks, revealFocus} from './lesson-links.js';
export {formatEconText, bindExamples};

const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

export function focusMarkup(focus, {canPin = false} = {}) {
  if (typeof focus === 'string') focus = focus.trim() ? {goal:focus.trim()} : null;
  if (!focus) return '<p class="lesson-panel-status">本节学习重点正在整理中（This topic’s study notes are being prepared）。</p>';
  const primaryTerm = focus.terms?.[0]?.[0];
  const source = focus.source || {};
  const citation = source.filePage
    ? [source.book, 'PDF p. ' + source.filePage, source.printedPage && 'printed p. ' + source.printedPage].filter(Boolean).join(' · ')
    : [source.book, ...(source.path || [])].filter(Boolean).join(' › ');

  const goals = [...new Set([...(focus.goals || []), ...(!focus.goals?.length ? [focus.goal || focus.concept] : [])].filter(Boolean))];
  const pitfalls = [...new Set([...(focus.pitfalls || []), ...(!focus.pitfalls?.length && focus.pitfall ? [focus.pitfall] : [])].filter(Boolean))];
  const terms = Array.isArray(focus.terms) ? focus.terms : [];
  const formulas = Array.isArray(focus.formulas) ? focus.formulas : [];
  const mechanisms = Array.isArray(focus.mechanisms) ? focus.mechanisms : [];
  const applySteps = Array.isArray(focus.applySteps) ? focus.applySteps : [];

  const highlightPrimary = (value = '') => formatEconText(value, {primaryTerm});
  const fmt = (value = '') => formatEconText(value);
  const ruleSplit = focus.rule ? splitBilingualRule(focus.rule) : null;
  const CURRICULUM_LABELS = {
    'cie-0455': {
      termsHeading: '核心经济关键词中英对照 · Key Terms',
      principleEyebrow: 'CIE 0455 核心原理 · Core Principle',
      applyHeading: 'Paper 1 &amp; Paper 2 解题步骤与评价框架 · Exam Technique',
      pitfallHeading: 'CIE 0455 高频易错点与失分陷阱 · Common Pitfalls',
    },
    'ap-psych': {
      termsHeading: '核心心理学关键词中英对照 · Key Terms',
      principleEyebrow: 'AP Psychology CED 核心原理 · Core Principle',
      applyHeading: 'AAQ / EBQ 与选择题解题步骤 · Exam Technique',
      pitfallHeading: 'AP Psychology 高频易错点与概念辨析 · Common Pitfalls',
    },
    'ap-chem': {
      termsHeading: '核心化学关键词中英对照 · Key Terms',
      principleEyebrow: 'AP Chemistry CED 核心原理 · Core Principle',
      applyHeading: 'AP Chemistry FRQ 与定量解题步骤 · Exam Technique',
      pitfallHeading: 'AP Chemistry 高频易错点与概念辨析 · Common Pitfalls',
    },
    'ap-apes': {
      termsHeading: '核心环境科学关键词中英对照 · Key Terms',
      principleEyebrow: 'AP Environmental Science CED 核心原理 · Core Principle',
      applyHeading: 'APES FRQ 与环境问题解题步骤 · Exam Technique',
      pitfallHeading: 'APES 高频易错点与概念辨析 · Common Pitfalls',
    },
  };
  const labels = CURRICULUM_LABELS[focus.curriculum] || {
    termsHeading: '核心经济关键词中英对照 · Key Terms',
    principleEyebrow: 'CED 核心定律 · Core Principle',
    applyHeading: '标准化解题步骤与实战应用 · How to Apply It',
    pitfallHeading: 'AP 高频易错点与概念辨析 · Common Pitfalls',
  };
  const {termsHeading, principleEyebrow, applyHeading, pitfallHeading} = labels;

  const hasRichGuide = Boolean(focus.titleZh || formulas.length || mechanisms.length || focus.diagram);
  const jumpItems = [
    goals.length && ['focus-goals', '考纲目标'],
    terms.length && ['focus-terms', '中英词汇'],
    (focus.rule || formulas.length || mechanisms.length) && ['focus-rule', '原理与公式'],
    focus.diagram && ['focus-diagram', '标准图解'],
    (focus.apply || applySteps.length) && ['focus-apply', '解题步骤'],
    pitfalls.length && ['focus-pitfall', '易错辨析'],
    focus.examples?.length && ['focus-practice', `自测练习 (${focus.examples.length})`],
  ].filter(Boolean);

  return `<article class="lesson-focus-content">
    <header class="lf-hero">
      ${focus.unitBadge ? `<div class="lf-hero-meta"><span class="lf-unit-badge">${escape(focus.unitBadge)}</span><span class="lf-part-tag">Part I · 自学重点精讲</span></div>` : ''}
      ${(focus.titleEn || focus.titleZh) ? `<h2 class="lf-topic-title"><span lang="en">${escape(focus.titleEn || '')}</span>${focus.titleZh ? ` <span class="lf-topic-title-zh" lang="zh-CN">· ${escape(focus.titleZh)}</span>` : ''}</h2>` : ''}
      ${(focus.concept || focus.goal) ? `<p class="lf-intro" lang="en">${highlightPrimary(focus.concept || focus.goal)}</p>` : ''}
      ${focus.conceptZh ? `<p class="lf-intro-zh" lang="zh-CN">${fmt(focus.conceptZh)}</p>` : ''}
      ${hasRichGuide && jumpItems.length > 2 ? `<nav class="lf-jump-nav" aria-label="本节重点快速定位">${jumpItems.map(([id, label]) =>
        `<button type="button" data-lf-jump="${id}">${escape(label)}</button>`).join('')}</nav>` : ''}
    </header>

    ${goals.length ? `<section id="focus-goals" data-focus="goals" class="lf-section lf-goals-section" tabindex="-1">
      <div class="lf-section-head"><span class="lf-section-num">01</span><h2>考纲学习目标 · Learning Goals</h2></div>
      ${focus.goal && focus.goals?.length ? `<p class="lf-section-lead">${fmt(focus.goal)}</p>` : ''}
      <ul class="lf-goal-list">${goals.map(item => `<li>${highlightPrimary(item)}</li>`).join('')}</ul>
    </section>` : ''}

    ${terms.length ? `<section id="focus-terms" class="lf-section lf-terms-section" tabindex="-1">
      <div class="lf-section-head"><span class="lf-section-num">02</span><h2>${termsHeading}</h2></div>
      ${terms.some(t => t[2]) ? `<div class="lf-glossary-grid">${terms.map(([term, zh, def]) =>
        `<div class="lf-glossary-item">
          <div class="lf-glossary-term"><strong lang="en"><u>${escape(term)}</u></strong><span class="lf-glossary-zh" lang="zh-CN">${escape(zh)}</span></div>
          ${def ? `<p class="lf-glossary-def" lang="zh-CN">${fmt(def)}</p>` : ''}
        </div>`).join('')}</div>`
      : `<div class="lesson-focus-terms">${terms.map(([term, zh]) =>
        `<span><strong lang="en"><u>${escape(term)}</u></strong> <span lang="zh-CN">${escape(zh)}</span></span>`).join('')}</div>`}
    </section>` : ''}

    ${(focus.rule || formulas.length || mechanisms.length) ? `<section id="focus-rule" data-focus="rule" class="lf-section lf-rule-section" tabindex="-1">
      <div class="lf-section-head">
        <span class="lf-section-num">03</span>
        <h2>核心原理、公式与因果机制 · Core Principles &amp; Formulas</h2>
        ${canPin && focus.rule ? `<button type="button" class="lesson-pin" data-pin="rule" lang="zh-CN">固定这条重点</button>` : ''}
      </div>
      ${ruleSplit ? `<div class="lf-principle-card">
        <div class="lf-principle-eyebrow">${principleEyebrow}</div>
        <p class="lf-principle-en"${ruleSplit.zh ? ' lang="en"' : ''}>${highlightPrimary(ruleSplit.en)}</p>
        ${ruleSplit.zh ? `<p class="lf-principle-zh" lang="zh-CN">${fmt(ruleSplit.zh)}</p>` : ''}
      </div>` : ''}
      ${formulas.length ? `<div class="lf-subblock lf-formulas-block">
        <div class="lf-subhead"><span class="lf-subhead-bar" aria-hidden="true"></span><h3>核心公式与判别式 · Key Formulas</h3></div>
        <div class="lf-formula-stack">${formulas.map((f, idx) => {
          const latexList = Array.isArray(f.latex) && f.latex.length ? f.latex : fallbackExprToLatexList(f.expr);
          return `<div class="lf-formula-card">
            <div class="lf-formula-head">
              <span class="lf-formula-badge">公式 ${idx + 1}</span>
              <strong class="lf-formula-label">${fmt(f.label)}</strong>
            </div>
            <div class="lf-math-stage" role="group" aria-label="${escape(f.label)}">
              ${latexList.map(tex => `<div class="lf-math-row">${renderLatex(tex, {display: true})}</div>`).join('')}
            </div>
            ${f.note ? `<p class="lf-formula-note">${fmt(f.note)}</p>` : ''}
          </div>`;
        }).join('')}</div>
      </div>` : ''}
      ${mechanisms.length ? `<div class="lf-subblock lf-mechanisms-block">
        <div class="lf-subhead"><span class="lf-subhead-bar" aria-hidden="true"></span><h3>因果传导与底层机制 · Causal Mechanisms</h3></div>
        <div class="lf-mechanism-list">${mechanisms.map((m, idx) =>
          `<div class="lf-mechanism-item">
            <span class="lf-mech-num" aria-hidden="true">${String(idx + 1).padStart(2, '0')}</span>
            <div class="lf-mech-body">
              <h4>${fmt(m.title)}</h4>
              <p>${fmt(m.detail)}</p>
            </div>
          </div>`).join('')}</div>
      </div>` : ''}
    </section>` : ''}

    ${focus.diagram ? `<div id="focus-diagram" tabindex="-1">${diagramMarkup(focus.diagram)}</div>` : ''}

    ${(focus.apply || applySteps.length) ? `<section id="focus-apply" data-focus="apply" class="lf-section lf-apply-section" tabindex="-1">
      <div class="lf-section-head">
        <span class="lf-section-num">04</span>
        <h2>${applyHeading}</h2>
        ${canPin && focus.apply ? `<button type="button" class="lesson-pin" data-pin="apply" lang="zh-CN">固定解题步骤</button>` : ''}
      </div>
      ${focus.apply ? `<p class="lf-section-lead">${highlightPrimary(focus.apply)}</p>` : ''}
      ${applySteps.length ? `<ol class="lf-apply-steps">${applySteps.map(step => `<li>${fmt(step)}</li>`).join('')}</ol>` : ''}
    </section>` : ''}

    ${pitfalls.length ? `<section id="focus-pitfall" data-focus="pitfall" class="lf-section lf-pitfall-section" tabindex="-1">
      <div class="lf-section-head"><span class="lf-section-num">05</span><h2>${pitfallHeading}</h2></div>
      <ul class="lf-pitfall-list">${pitfalls.map(item => `<li>${fmt(item)}</li>`).join('')}</ul>
    </section>` : ''}

    ${exampleMarkup(focus.examples, escape, {focus, canPin})}
    ${citation ? `<p class="lesson-focus-source">参考来源 · ${escape(citation)}</p>` : ''}
  </article>`;
}
