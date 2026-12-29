import {questionSlices,bindSliceRetries} from './question-slices.js';
import {closePhoneMenu, openPhoneMenu} from './phone-menu.js';

// The phone menu moves the same controls, including the calculator trigger.
export function mountQuestionMenu(tools, {allowMike = true} = {}) {
  // The toolbar is reused across questions, its disclosure nodes are replaced.
  for (const menu of tools.querySelectorAll('details.mcq-study-tools,details.uw-aux-tools')) {
    menu.addEventListener('click', event => {
      if (menu.open && event.target.closest('[aria-haspopup="dialog"]')) {
        menu.open = false;
        menu.querySelector('summary')?.focus({preventScroll:true});
      }
    }, {capture:true});
  }
  if (document.body.dataset.phoneShell !== 'student') return;
  const toolbar = tools.parentElement;
  const scope = toolbar.closest('.mcq-question');
  scope.dataset.phoneOwner = '';
  tools.dataset.phoneTools = '';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'phone-launch question-menu-toggle';
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-expanded','false');
  button.textContent = '题目工具';
  toolbar.append(button);
  button.onclick = () => {
    openPhoneMenu(button,[],[],{scope,title:'题目工具'});
    const sheet = scope.querySelector('.phone-menu:modal');
    sheet?.addEventListener('click',event => {
      if (event.target.closest('.student-calculator-trigger,#mcq-text,#mcq-zoom,.question-pen,[data-open-student-mike],[aria-haspopup="dialog"]')) closePhoneMenu();
    },{capture:true});
  };
  if (allowMike) {
    const mike = document.createElement('button');
    mike.type = 'button';
    mike.className = 'question-menu-mike';
    mike.dataset.openStudentMike = '';
    mike.textContent = '问 Mike';
    tools.append(mike);
  }
}
// Assignment and mock sessions pass the same student-visible question model here.
export function questionView(q, h, {number, zoom = false, textOpen = false, label = ''}) {
  const options = (q.options || q.optionLabels || []).map(o => typeof o === 'string'
    ? {label:o,text:q.optionText?.[o] || ''} : o);
  const images = q.questionImages || [];
  const hasText = Boolean(q.prompt || options.some(o => o.text));
  const stem = `<p class="mcq-question-text">${h(q.prompt || '')}</p>`;
  const optionText = options.filter(o => o.text).map(o => `<p>${h(o.label)}. ${h(o.text)}</p>`).join('');
  const text = stem + optionText;
  // Text is the only source of written choices when there are no facsimile slices.
  const paper = questionSlices(images,'第 '+h(number)+' 题');
  return {
    tools:`<div class="mcq-toolbar question-view-toolbar"><strong id="mcq-question-heading" tabindex="-1">${h(label || '第 '+number+' 题')}</strong><div class="question-tools" role="group" aria-label="题面工具"><button type="button" id="mcq-flag">⚑ 标记</button><button type="button" id="mcq-zoom" ${images.length?'':'hidden'} aria-pressed="${zoom}">${zoom?'适应宽度':'放大题面'}</button><button type="button" id="mcq-text" ${images.length&&hasText?'':'hidden'} aria-expanded="${textOpen}" aria-controls="mcq-accessible">文字版</button></div></div>`,
    paper:`<div class="mcq-paper question-paper ${zoom?'zoom':''}" data-companion-question="${h(q.id)}" data-question-format="${paper?'scan':'text'}">${paper && q.promptSupplement ? stem : ''}${paper || stem+`<div class="question-option-transcript">${optionText}</div>`}</div><section id="mcq-accessible" class="mcq-card" ${textOpen?'':'hidden'}>${text}</section>`,
    choices:q.type === 'short' ? '' : `<div class="mcq-choice-row"><span>我的答案 <small>⊖ 排除</small></span><div class="mcq-letters" role="radiogroup" aria-label="选择答案">${options.map(o=>`<div class="answer-pair"><button type="button" role="radio" aria-label="选项 ${h(o.label)}${o.text?' '+h(o.text):''}" data-choice="${h(o.label)}"><span>${h(o.label)}</span>${o.text ? `<small>${h(o.text)}</small>` : ''}</button><button type="button" class="strike-dot" data-strike="${h(o.label)}" aria-label="排除选项 ${h(o.label)}" title="排除或恢复 ${h(o.label)}"><span aria-hidden="true">⊖</span></button></div>`).join('')}</div></div>`,
  };
}

export function bindQuestionPaper(root, marker, {view = {}, changed = () => {}, firstTextKey = 'text-0'} = {}) {
  const paper = root.querySelector('.question-paper');
  const text = root.querySelector('#mcq-accessible');
  const zoom = root.querySelector('#mcq-zoom');
  const textButton = root.querySelector('#mcq-text');
  marker.attachImages(paper);
  [...paper.querySelectorAll('p'),...text.querySelectorAll('p')].forEach((el,i)=>marker.attachText(el,i===0?firstTextKey:'text-'+i));
  zoom.onclick = () => {
    const active=paper.classList.toggle('zoom');
    zoom.setAttribute('aria-pressed',String(active));
    zoom.textContent=active?'适应宽度':'放大题面';
    changed();
  };
  textButton.onclick = () => {
    text.hidden=!text.hidden;
    textButton.setAttribute('aria-expanded',String(!text.hidden));
    changed();
  };
  paper.ondblclick=()=>{if(!zoom.hidden && root.querySelector('.question-pen').getAttribute('aria-pressed')!=='true')zoom.click();};
  let interacted=false;
  for(const event of ['wheel','touchstart','pointerdown','keydown'])paper.addEventListener(event,()=>{interacted=true;},{passive:true});
  const restore=()=>{
    if(paper.isConnected&&!interacted){paper.scrollLeft=view.x||0;paper.scrollTop=view.y||0;}
  };
  bindSliceRetries(paper,restore);
  restore();
  return paper;
}

export const questionIndexMarkup = `<div class="mcq-toolbar mcq-palette-filters" role="group" aria-label="筛选题号"><button type="button" data-filter="all">全部</button><button type="button" data-filter="missing">未答</button><button type="button" data-filter="flagged">已标记</button></div><div class="mcq-palette"></div>`;

export function bindQuestionIndex(dialog, {questions, index, answered, flags, jump}) {
  function paint(filter) {
    for (const button of dialog.querySelectorAll('[data-filter]')) button.setAttribute('aria-pressed',String(button.dataset.filter===filter));
    dialog.querySelector('.mcq-palette').innerHTML=questions.map((q,i)=>{
      const done=answered(q), marked=flags.has(q.id);
      if((filter==='missing'&&done)||(filter==='flagged'&&!marked))return '';
      return `<button type="button" data-index="${i}" aria-current="${i===index?'step':'false'}" class="${done?'answered':''} ${marked?'flagged':''}" aria-label="第 ${i+1} 题 · ${done?'已答':'未答'}${marked?' · 已标记':''}">${i+1}</button>`;
    }).join('')||'<p>没有符合的题目</p>';
    for (const button of dialog.querySelectorAll('[data-index]')) button.onclick=()=>jump(Number(button.dataset.index));
  }
  for (const button of dialog.querySelectorAll('[data-filter]')) button.onclick=()=>paint(button.dataset.filter);
  paint('all');
  return () => paint(dialog.querySelector('[data-filter][aria-pressed=true]')?.dataset.filter || 'all');
}
