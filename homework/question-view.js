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
// This surface never renders answer inputs, saved responses or teacher feedback.
export function questionPaperView(q, h, {number, textOpen = false, reference = false}) {
  const options = (q.options || q.optionLabels || []).map(o => typeof o === 'string'
    ? {label:o,text:q.optionText?.[o] || ''} : o);
  const images = q.questionImages || [];
  const hasText = Boolean(q.prompt || options.some(o => o.text));
  const stem = `<p class="${reference?'correction-prompt':'mcq-question-text'}">${h(q.prompt || '')}</p>`;
  const optionText = options.filter(o => o.text).map(o => `<p>${h(o.label)}. ${h(o.text)}</p>`).join('');
  const text = stem + optionText;
  // Text is the only source of written choices when there are no facsimile slices.
  const paper = questionSlices(images,reference?'原题':'第 '+h(number)+' 题');
  const id = reference ? 'correction' : 'mcq';
  const transcript = images.length && hasText;
  return {
    options,
    controls:`<button type="button" data-stem-zoom id="${id}-zoom" aria-pressed="false">放大题面</button><button type="button" data-stem-text id="${id}-text" ${transcript?'':'hidden'} aria-expanded="${textOpen}" aria-controls="${id}-accessible">文字版</button>`,
    paper:`<div class="question-paper ${reference?'correction-paper':'mcq-paper'}" ${reference?'tabindex="0" role="region" aria-label="完整原题"':'data-companion-question="'+h(q.id)+'"'} data-question-format="${paper?'scan':'text'}">${paper && q.promptSupplement ? stem : ''}${paper || stem+`<div class="question-option-transcript">${optionText}</div>`}</div><section data-stem-transcript id="${id}-accessible" class="${reference?'correction-question-text':'mcq-card'}" ${transcript&&textOpen?'':'hidden'}>${text}</section>`,
  };
}

export function questionView(q, h, {number, textOpen = false, label = ''}) {
  const {options,controls,paper} = questionPaperView(q,h,{number,textOpen});
  return {
    tools:`<div class="mcq-toolbar question-view-toolbar"><strong id="mcq-question-heading" tabindex="-1">${h(label || '第 '+number+' 题')}</strong><div class="question-tools" role="group" aria-label="题面工具"><button type="button" id="mcq-flag">⚑ 标记</button>${controls}</div></div>`,
    paper,
    choices:q.type === 'short' ? '' : `<div class="mcq-choice-row"><span>我的答案 <small>⊖ 排除</small></span><div class="mcq-letters" role="radiogroup" aria-label="选择答案">${options.map(o=>`<div class="answer-pair"><button type="button" role="radio" aria-label="选项 ${h(o.label)}${o.text?' '+h(o.text):''}" data-choice="${h(o.label)}"><span>${h(o.label)}</span>${o.text ? `<small>${h(o.text)}</small>` : ''}</button><button type="button" class="strike-dot" data-strike="${h(o.label)}" aria-label="排除选项 ${h(o.label)}" title="排除或恢复 ${h(o.label)}"><span aria-hidden="true">⊖</span></button></div>`).join('')}</div></div>`,
  };
}

export function readPaperView(paper) {
  return {
    stemScale: Number(paper.dataset.stemScale) || 1,
    text: Boolean(paper.parentElement.querySelector('[data-stem-transcript]:not([hidden])')),
    x: paper.scrollLeft,
    y: paper.scrollTop,
  };
}

export function bindQuestionPaper(root, marker, {view = {}, changed = () => {}, firstTextKey = 'text-0', sliceIds} = {}) {
  const paper = root.querySelector('.question-paper');
  const text = root.querySelector('[data-stem-transcript]');
  const zoom = root.querySelector('[data-stem-zoom]');
  const textButton = root.querySelector('[data-stem-text]');
  // Existing correction marks are keyed by file and page. Assignment marks use image index.
  if (sliceIds) paper.querySelectorAll('.slice-image').forEach((el,i)=>marker.attachPage(el,sliceIds[i]+':1'));
  else marker.attachImages(paper);
  [...paper.querySelectorAll('p'),...text.querySelectorAll('p')].forEach((el,i)=>marker.attachText(el,i===0?firstTextKey:'text-'+i));
  const setScale = bindStemZoom(paper,zoom,view,changed,marker);
  textButton.onclick = () => {
    text.hidden=!text.hidden;
    textButton.setAttribute('aria-expanded',String(!text.hidden));
    changed();
  };
  const pen = root.querySelector('.question-pen');
  paper.ondblclick=event=>{
    if(!event.target.closest('button,a') && !zoom.hidden && pen?.getAttribute('aria-pressed')!=='true')zoom.click();
  };
  let interacted=false;
  function stopRestore(){interacted=true;}
  for(const event of ['wheel','touchstart','pointerdown','keydown','gesturestart'])paper.addEventListener(event,stopRestore,{passive:true});
  zoom.addEventListener('click',stopRestore);
  const restore=()=>{
    if(paper.isConnected&&!interacted){paper.scrollLeft=view.x||0;paper.scrollTop=view.y||0;}
  };
  // Restore only after applying the transform. A mobile editor can start with
  // its reading pane hidden, and a slice may finish decoding after it opens.
  bindSliceRetries(paper,restore);
  restore();
  return {paper,setScale,restore,stopRestore};
}

// Keep the image, its highlights and any question text in one coordinate system.
// The paper is the only scroll container. Single-finger scrolling stays native.
function bindStemZoom(paper, button, view, changed, marker) {
  const content = document.createElement('div');
  content.className = 'stem-zoom-content';
  content.style.transformOrigin = '0 0';
  content.append(...paper.childNodes);
  paper.append(content);
  paper.style.touchAction = 'pan-x pan-y';
  let scale = 1, pinch = null, gesture = null, contacts = 0;
  function apply(next) {
    scale = Math.max(1, Math.min(4, next));
    content.style.transform = scale === 1 ? '' : 'scale(' + scale + ')';
    paper.dataset.stemScale = String(scale);
    const label = scale > 1 ? '适应宽度' : '放大题面';
    if (button.textContent !== label) button.textContent = label;
    if (button.title === label && button.dataset.symbol) return;
    button.setAttribute('aria-pressed', String(scale > 1));
    button.dataset.symbol=scale>1?'fit':'in';
    button.title=label;
    button.setAttribute('aria-label',label);
  }
  function anchor(x, y) {
    const r = content.getBoundingClientRect();
    return {x:(x - r.left) / scale, y:(y - r.top) / scale,
      left:r.left + paper.scrollLeft, top:r.top + paper.scrollTop, scale};
  }
  function zoomAt(start, next, x, y) {
    apply(next <= 1.01 ? 1 : next);
    paper.scrollLeft = start.left + start.x * scale - x;
    paper.scrollTop = start.top + start.y * scale - y;
  }
  apply(view.stemScale || 1);
  button.onclick = () => {
    const r = paper.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    zoomAt(anchor(x,y), scale > 1 ? 1 : 1.8, x, y);
    changed();
  };
  function pair(event) {
    if (event.touches.length !== 2) return null;
    const [a, b] = event.touches;
    if ([a,b].some(t=>t.touchType==='stylus'||!paper.contains(t.target))) return null;
    return {x:(a.clientX+b.clientX)/2, y:(a.clientY+b.clientY)/2,
      distance:Math.max(8,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))};
  }
  function finish(event) {
    contacts = event?.touches?.length || 0;
    if (contacts < 2) gesture = null;
    if (!pinch) return;
    pinch = null;
    changed();
  }
  paper.addEventListener('touchstart', event => {
    const p = pair(event);
    if (!p) return finish(event);
    if (event.cancelable) event.preventDefault();
    contacts = 2;
    pinch = {...anchor(p.x,p.y), distance:p.distance};
    // Cancel the transient first-finger highlight before it can become a mark.
    marker.cancelTouch();
  }, {passive:false});
  paper.addEventListener('touchmove', event => {
    if (!pinch) return;
    const p = pair(event);
    if (!p) return finish(event);
    if (event.cancelable) event.preventDefault();
    pinch.moved = true;
    zoomAt(pinch, pinch.scale * p.distance / pinch.distance, p.x, p.y);
  }, {passive:false});
  paper.addEventListener('touchend', finish);
  paper.addEventListener('touchcancel', finish);
  // Safari can send scale changes without delivering the touch moves.
  paper.addEventListener('gesturestart', event => {
    if (event.cancelable) event.preventDefault();
    const r = paper.getBoundingClientRect();
    const x = event.clientX >= r.left && event.clientX <= r.right ? event.clientX : r.left+r.width/2;
    const y = event.clientY >= r.top && event.clientY <= r.bottom ? event.clientY : r.top+r.height/2;
    gesture = {start:anchor(x,y),x,y};
    marker.cancelTouch();
  }, {passive:false});
  paper.addEventListener('gesturechange', event => {
    if (event.cancelable) event.preventDefault();
    if (!gesture || (contacts && !pinch) || pinch?.moved || !Number.isFinite(event.scale) || event.scale <= 0) return;
    zoomAt(gesture.start, gesture.start.scale*event.scale, gesture.x, gesture.y);
  }, {passive:false});
  paper.addEventListener('gestureend', () => {gesture=null;changed();});
  paper.addEventListener('wheel', event => {
    if (!(event.ctrlKey || event.metaKey) || !event.cancelable) return;
    event.preventDefault();
    const {clientX:x, clientY:y} = event;
    zoomAt(anchor(x,y), scale * Math.exp(-event.deltaY * 0.008), x, y);
    changed();
  }, {passive:false});
  return apply;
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
