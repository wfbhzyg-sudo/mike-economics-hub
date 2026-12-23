import {guardLesson,examFocusMessage} from './closed-book.js';
import {removeClosedDialog} from './workspace-dialogs.js';
import {unitIdentity} from './subject-catalog.js';
import {diagramMarkup} from './lesson-diagrams.js';
import {renderLatex, fallbackExprToLatexList, formatEconText, splitBilingualRule} from './latex-math.js';
import {exampleMarkup,bindExamples} from './lesson-examples.js';
import {questionLessonReference} from './lesson-reference.js';
import {reviewLinksMarkup} from './review-links.js';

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

export function revealFocus(root, id) {
  if (!['focus-goals','focus-terms','focus-rule','focus-diagram','focus-apply','focus-pitfall','focus-practice'].includes(id)) return null;
  const target = root.querySelector('#' + id);
  for (let el = target?.parentElement; el && el !== root; el = el.parentElement) {
    if (el.tagName === 'DETAILS') el.open = true;
  }
  return target;
}

import {rememberVisit} from './student-navigation.js';
export function mountLessonLinks(root, api, beforeOpen) {
  let dialog, request, opener, media, current, notice, noticeTimer;
  function clearNotice(){
    clearTimeout(noticeTimer);
    notice?.remove();notice=null;
  }
  function notify(text){
    clearNotice();
    notice=document.createElement('div');
    notice.className='lesson-access-note';
    notice.setAttribute('role','status');
    (opener.closest('dialog:modal')||document.body).append(notice);
    notice.textContent=text;
    noticeTimer=setTimeout(clearNotice,4500);
  }
  function close(restore = false) {
    clearNotice();
    opener?.removeAttribute('aria-busy');
    request?.abort();
    request = null;
    // A closing drawer stays in the DOM during its exit animation. It must
    // not reload a previous topic if the exam policy changes in that window.
    dialog?.querySelector('[data-lesson-body]')?.removeAttribute('data-exam-focus');
    dialog?.removeEventListener('cancel', cancel);
    if (dialog?.open) dialog.close();
    removeClosedDialog(dialog);
    dialog = null;
    media?.removeEventListener('change', changeMode);
    if (restore && opener?.isConnected) opener.focus({preventScroll:true});
  }
  function cancel(event) { event.preventDefault(); close(true); }
  function changeMode() {
    if (!dialog?.open) return;
    dialog.close();
    if (media.matches || opener?.closest('dialog:modal')) dialog.showModal();
    else dialog.show();
  }
  async function show(reference) {
    if(!dialog?.isConnected)return;
    request?.abort();
    const controller = new AbortController();
    request = controller;
    const body = dialog.querySelector('[data-lesson-body]');
    const guard=(host,unit,topic,onRestore)=>guardLesson(host,unitIdentity(unit)?.course,topic,()=>{
      if(!controller.signal.aborted&&dialog?.contains(host))onRestore();
    });
    if(reference.topic&&!guard(body,reference.unit,reference.topic,()=>show(reference)))return;
    const heading = dialog.querySelector('h2');
    body.innerHTML = '<p role="status">正在打开学习重点…</p>';
    try {
      const params = new URLSearchParams(Object.entries(reference).filter(([,value]) => value));
      const data = await api('library/focus?' + params, {signal: controller.signal});
      if (controller.signal.aborted) return;
      if(data.topic&&!guard(body,data.unit.id,data.topic.id,()=>show(reference)))return;
      const zhSuffix = data.focus?.titleZh ? ` · ${data.focus.titleZh}` : '';
      heading.textContent = data.topic ? `${data.topic.id} ${data.topic.title || ''}${zhSuffix}` : `${data.unit.title} · 学习重点`;
      body.innerHTML = data.topic ? focusMarkup(data.focus, {canPin: Boolean(current.pinHost)}) :
        `<p>选择本单元的主题</p><div class="lesson-directory">${data.topics.map(t =>
          `<button type="button" data-lesson-topic="${escape(t.id)}">${escape(t.id + ' ' + (t.title || ''))}</button>`).join('')}</div>`;
      if (data.topic) {
        bindExamples(body, data.focus?.examples);
        const path = '#library/' + encodeURIComponent(data.unit.id) + '/' + encodeURIComponent(data.topic.id);
        body.insertAdjacentHTML('beforeend', `<div class="lesson-panel-links">
          <a data-full-lesson target="_blank" rel="noopener" href="/homework/${path}">打开教学包完整视图</a>
          ${data.hasTextbook ? `<a target="_blank" rel="noopener" href="/homework/?lessonStart=${encodeURIComponent(data.unit.id+'/'+data.topic.id)}${path}/textbook">查看教材原页 ↗</a>` : ''}
        </div>`);
      }
      const full=body.querySelector('[data-full-lesson]');
      if(full&&beforeOpen){
        full.removeAttribute('target');
        full.onclick=async event=>{
          if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
          event.preventDefault();
          try{
            const from=await beforeOpen();
            if(!full.isConnected)return;
            rememberVisit(full.hash,from);close(false);location.hash=full.hash;
          }catch(error){
            let msg=body.querySelector('[data-leave-error]');
            if(!msg){msg=document.createElement('p');msg.dataset.leaveError='';msg.setAttribute('role','alert');full.after(msg)}
            msg.textContent=error.message;
          }
        };
      }
      if (current.review) body.insertAdjacentHTML('beforeend', reviewLinksMarkup(current.review, escape, {compact:true}));
      body.querySelectorAll('[data-lesson-topic]').forEach(button => {
        button.onclick = () => show({unit:data.unit.id, topic:button.dataset.lessonTopic});
      });
      body.querySelectorAll('[data-pin],[data-pin-example]').forEach(button => {
        button.onclick = () => {
          const host = current.pinHost;
          const item = button.hasAttribute('data-pin-example') ? data.focus.examples[Number(button.dataset.pinExample)] : null;
          const label = item ? `${item.term}（${item.translation}）` : (data.focus?.titleZh || data.topic.title || '');
          const note = item ? `${item.rule} ${item.coach}` : data.focus[button.dataset.pin];
          host.innerHTML = `<strong>已固定 · ${escape(data.topic.id + ' ' + label)}</strong>
            <button type="button" aria-label="移除固定重点">×</button><p>${formatEconText(note)}</p>`;
          guard(host,data.unit.id,data.topic.id,()=>{host.hidden=true;host.replaceChildren();host.removeAttribute('data-exam-focus');});
          host.hidden = false;
          host.querySelector('button').onclick = () => {
            host.hidden = true;
            host.replaceChildren();
            opener?.focus({preventScroll:true});
          };
          close(true);
        };
      });
      const target = revealFocus(body, current.anchor);
      if (target) body.scrollTop = target.offsetTop;
      else body.scrollTop = 0;
    } catch (error) {
      if (controller.signal.aborted) return;
      if(error.status===423){
        body.textContent=examFocusMessage;body.dataset.examBlocked='';
        if(!reference.topic)guard(body,reference.unit,'',()=>show(reference));
        return;
      }
      if (error.status===403&&!current.review){
        close();
        if(opener.isConnected)notify('老师尚未向你的班级开放这份教学包。');
        return;
      }
      body.innerHTML = error.status === 403 ? '<p role="status">老师尚未向你的班级开放这份教学包。</p>' :
        error.status === 404 ? '<p role="status">这道题的对应章节尚未关联，或教学资料仍在准备。</p>' :
        '<p role="alert">学习重点暂时无法加载。</p><button type="button" data-retry-lesson>重试</button>';
      const retry = body.querySelector('[data-retry-lesson]');
      if (retry) retry.onclick = () => show(reference);
      if (current.review) body.insertAdjacentHTML('beforeend', reviewLinksMarkup(current.review, escape, {compact:true}));
    }
  }
  function mount(host, question, context = {}) {
    if (!host || !root.contains(host)) return;
    const reference = questionLessonReference(question || {}, context);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'lesson-link';
    button.setAttribute('aria-haspopup','dialog');
    const topicTitle = String(question?.knowledge || '').match(/^Topic\s+\d+\.\d+\s*·\s*(.+)/i)?.[1];
    const label = context.compact ? '' : reference.topic ? [reference.topic, topicTitle].filter(Boolean).join(' ') : reference.unit ? 'Unit ' + unitIdentity(reference.unit)?.number : '';
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 5h5a4 4 0 0 1 4 4v12a4 4 0 0 0-4-4H3zM21 5h-5a4 4 0 0 0-4 4v12a4 4 0 0 1 4-4h5z"/></svg><span>查看重点' + (label ? ' · ' + escape(label) : '') + '</span>';
    if (context.compact && reference.topic) button.title = '查看重点 · ' + reference.topic;
    button.onclick = () => {
      close();
      current = context;
      opener = button;
      dialog = document.createElement('dialog');
      dialog.className = 'lesson-panel';
      dialog.setAttribute('aria-label','学习重点');
      const isIgRef = /^igcse/.test(reference.unit || '');
      dialog.innerHTML = `<header><div><small>课程教学包 · ${isIgRef ? 'CIE 0455 对齐' : 'AP CED 对齐'}</small><h2>学习重点</h2></div>
        <button type="button" data-lesson-close>${context.number ? '回到第 ' + escape(context.number) + ' 题' : '返回题目'}</button></header>
        <div data-lesson-body></div>`;
      dialog.querySelector('[data-lesson-close]').onclick = () => close(true);
      dialog.addEventListener('cancel', cancel);
      dialog.addEventListener('keydown', event => {
        if(event.key==='Escape'){cancel(event);return;}
        if(event.key!=='Tab'||!dialog?.matches(':modal'))return;
        const controls=[...dialog.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]')].filter(el=>el.getClientRects().length);
        const first=controls[0],last=controls.at(-1);
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
      });
      dialog.addEventListener('click', event => { if (event.target === dialog && event.clientX > dialog.getBoundingClientRect().right) close(true); });
      document.body.append(dialog);
      media = matchMedia('(max-width: 900px)');
      media.addEventListener('change', changeMode);
      const pending=dialog;
      const open=()=>{
        if(dialog!==pending||pending.open)return;
        clearNotice();button.removeAttribute('aria-busy');
        if(!button.isConnected){close();return;}
        if (media.matches || opener?.closest('dialog:modal')) dialog.showModal();
        else dialog.show();
        dialog.querySelector('[data-lesson-close]').focus({preventScroll:true});
        const body=dialog.querySelector('[data-lesson-body]');
        const target=revealFocus(body,current.anchor);
        if(target)body.scrollTop=target.offsetTop;
      };
      if(reference.unit||reference.bank){
        button.setAttribute('aria-busy','true');
        noticeTimer=setTimeout(()=>notify('正在打开学习重点…'),350);
        void show(reference).then(open);
      }else{
        dialog.querySelector('[data-lesson-body]').innerHTML = '<p role="status">这道题尚未关联课程章节。</p>' + reviewLinksMarkup(context.review,escape,{compact:true});
        open();
      }
    };
    host.append(button);
  }
  return {mount, destroy:close};
}
