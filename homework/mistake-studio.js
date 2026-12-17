import {highlightText} from './search-text.js';
import {needsCorrection,needsVerification,mistakeTopic} from './mistake-navigation.js';

export function bucket(m){
  if(needsCorrection(m))return 'todo';
  if(needsVerification(m)||m.pendingUpdate)return 'review';
  // An old submission, a self-rating or a closed exam is not a passed review.
  if(m.verification?.status==='passed'||m.progressStatus==='verified'||m.status==='verified'||m.correctionFeedback?.state==='correct')return 'verified';
  return 'archive';
}
const returned=m=>m.verification?.status==='revise';
function status(m){
  if(returned(m))return '退回待改';
  if(m.verification?.status==='passed')return '已过关';
  if(m.pendingUpdate)return '待更新';
  if(bucket(m)==='verified')return '已过关';
  if(bucket(m)==='archive'){
    const progress=m.progressStatus||m.status;
    if(progress==='mastered')return '自评掌握';
    return progress==='review'||m.lastCorrectionAt?'已提交订正':'已关闭';
  }
  return bucket(m)==='todo'?'待订正':'待验收';
}
const tone=m=>m.roundSubmitted?'verified':returned(m)?'revise':bucket(m);
function priority(a,b){
  const due=m=>Date.parse(m.correctionDueAt)||Infinity;
  return Number(returned(b))-Number(returned(a))||due(a)-due(b);
}
export function rankPending(groups){
  return groups.map(m=>[m,...(m.occurrences||[])].sort(priority)[0]).sort(priority);
}
const topic=m=>mistakeTopic(m)?'Topic '+mistakeTopic(m):'';
const title=m=>(m.assignmentTitle||'自主模考')+(m.questionNumber?' · 第 '+m.questionNumber+' 题':'');
const href=m=>'#mistakes/'+encodeURIComponent(m.assignmentId)+'/'+encodeURIComponent(m.questionId);
const score=m=>m.score==null||m.maxPoints==null?'':m.score+' / '+m.maxPoints;
export function mistakeCard(m,h,date,course,term){
  const more=m.occurrences||[],feedback=m.verification?.feedback||m.feedback;
  const diagram=m.questionImages?.length>0;
  const summary=m.prompt?.trim()||m.knowledge||title(m);
  const knowledge=m.knowledge?.replace(/^Topic [\d.]+\s*·?\s*/,'');
  return `<article class="mistake-row" data-tone="${tone(m)}" data-inline-assignment="${h(m.assignmentId)}" data-inline-question="${h(m.questionId)}">
    <div class="v3-copy">
      <div class="v3-meta"><span class="v3-state">${status(m)}</span>
        ${[course,[topic(m),knowledge!==summary?knowledge:''].filter(Boolean).join(' '),title(m),m.type==='choice'?'选择题':'简答题'].filter(Boolean).map(s=>'<span>'+highlightText(s,term)+'</span>').join('')}
        ${diagram?'<span>▧ 含题图</span>':''}</div>
      <h2><a href="${h(href(m))}">${highlightText(summary,term)}</a></h2>
      ${feedback?`<p class="v3-feedback">${returned(m)?'退回意见':'老师批注'} · ${h(feedback)}</p>`:''}
      ${more.length?`<details><summary>共出现 ${more.length+1} 次</summary>${more.map(r=>`<a href="${h(href(r))}">${h(title(r))} · ${status(r)} · ${h(score(r))} ${r.publishedAt?h(date(r.publishedAt)):''}</a>`).join('')}</details>`:''}
    </div>
    <div class="v3-action"><span>${h(score(m))} 分</span><b>${bucket(m)==='todo'?'去订正':'查看'} →</b></div>
  </article>`;
}

function splitter(layout,bar){
  let width=36;
  function resize(value){
    width=Math.min(52,Math.max(26,value));
    bar.setAttribute('aria-valuenow',String(width));
    layout.style.setProperty('--split',width+'%');
  }
  bar.onpointerdown=e=>{bar.setPointerCapture(e.pointerId);e.preventDefault();};
  bar.onpointermove=e=>{
    if(!bar.hasPointerCapture(e.pointerId))return;
    const rect=layout.getBoundingClientRect();
    resize(Math.round((e.clientX-rect.left)*100/rect.width));
  };
  bar.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();resize(width+(e.key==='ArrowRight'?2:-2));}
  };
  bar.ondblclick=()=>resize(36);
}

function buildReference(root,m,h,reference,mode){
  const $=s=>root.querySelector(s),body=$('.correction-reference-body');
  $('.correction-reference-head').hidden=true;
  const history=$('#correction-panel-history');
  const log=document.createElement('details');
  log.className='v3-history';
  log.innerHTML=`<summary>查看历次订正记录（${m.corrections.length}）</summary>`;
  log.append(history);
  log.ontoggle=()=>{history.hidden=!log.open;if(log.open)reference.load('history');};
  const answer=$('#correction-panel-answer')||$('[data-frq-answer]').parentElement;
  answer.hidden=false;
  answer.classList.add('v3-diagnosis');
  if(m.type==='choice'){
    if(m.originalChoice)answer.hidden=true;
    else reference.load('answer');
  }
  const feedback=document.createElement('section');
  feedback.className='v3-comment';
  feedback.innerHTML=`<strong>我的原作答与错因${m.originalChoice?' · '+h(m.originalChoice):''}</strong>
    ${m.partScores?.length?'<p>'+m.partScores.map(p=>h(p.id)+' '+p.earned+' / '+p.max).join('　')+'</p>':''}
    ${m.feedback?'<p>老师批注 · '+h(m.feedback)+'</p>':''}
    ${m.submissionId&&m.source!=='mock'?`<a href="#result/${encodeURIComponent(m.submissionId)}">查看作业回顾与批注 ↗</a>`:''}`;
  const diagnosis=document.createElement('div');
  diagnosis.className='v3-diagnosis-group';
  answer.before(diagnosis);
  diagnosis.append(answer,feedback,$('[data-saved-verdict]'));
  body.append(log,$('[data-lesson-pinned]'));
  const paper=$('[data-frq-question]')||$('#correction-panel-question');
  paper.dataset.companionQuestion=m.questionId;
  root.dataset.course=m.course||'';
  root.dataset.review=m.source==='mock'?'mock:'+m.assignmentId:m.submissionId?'review:'+m.submissionId:'';
  window.dispatchEvent(new Event('mike:course-change'));
  const hint=$('#correction-form > .hint');
  if(hint)body.append(hint);
  if(mode==='history'){log.open=true;requestAnimationFrame(()=>log.scrollIntoView({block:'nearest'}));}
  const collapse=$('[data-collapse-reference]');
  collapse.addEventListener('click',()=>{
    root.toggleAttribute('data-folded',body.hidden);
    collapse.textContent=body.hidden?'展开原题':'收起原题';
  });
  collapse.textContent='收起原题';
  return collapse;
}

export function mountStudio({root,m,h,form,state,queue,index,route,go,toast,reference,mode,ink,up,voice}){
  const $=s=>root.querySelector(s);
  root.classList.remove('paper','correction-workspace');
  root.classList.add('v3-studio');
  document.body.dataset.correctionActive='true';
  const layout=$('.correction-layout'),heading=$('.correction-heading-info');
  const back=heading.querySelector('a,[data-inline-close]'),lessons=$('[data-correction-lesson]');
  back.textContent='← 错题本';
  const count=`${index+1}/${queue.length}`;
  const collapse=buildReference(root,m,h,reference,mode);
  heading.innerHTML=`<strong title="${h(title(m))}">${h(title(m))}</strong>
    <span>${h(topic(m))}</span><span class="v3-state" data-tone="${tone(m)}">原得分 ${h(score(m))} · ${status(m)}</span>
    <div class="v3-mobile"><span>第 ${count} 题</span><button type="button" data-pane="question">原题错因</button><button type="button" data-pane="edit">写订正</button></div>
    <button type="button" popovertarget="v3-extra" aria-label="订正工具">⋯</button>
    <div id="v3-extra"><button type="button" data-open-student-mike>问 Mike</button></div>`;
  heading.prepend(back);
  const tools=$('#v3-extra'),sync=$('.correction-sync'),draft=$('#correction-draft-status');
  const lesson=lessons.querySelector('.lesson-link span');
  if(lesson)lesson.textContent='学习重点';
  tools.prepend(lessons);
  tools.append(draft,sync);
  const statusHint=document.createElement('span');
  statusHint.className='v3-mobile-status';
  statusHint.textContent=title(m)+' · '+status(m)+' · '+score(m)+' 分';
  $('.correction-reference-body').prepend(statusHint);
  heading.append(collapse);
  const bar=document.createElement('div');
  bar.innerHTML='<div class="v3-split" role="separator" aria-label="调整原题宽度" aria-orientation="vertical" aria-valuenow="36" aria-valuemin="26" aria-valuemax="52" tabindex="0"></div>';
  layout.querySelector('.correction-editor').before(bar.firstElementChild);
  splitter(layout,$('.v3-split'));

  const preview=document.createElement('button');
  preview.type='button';preview.className='v3-peek';
  preview.textContent=`原题速览　${m.originalChoice?'原选 '+m.originalChoice+' · ':''}${m.prompt||title(m)}`;
  layout.prepend(preview);
  function pane(value){
    root.dataset.page=value;
    if($('.correction-reference-body').hidden)collapse.click();
    root.removeAttribute('data-peek');
    preview.setAttribute('aria-expanded','false');
    heading.querySelectorAll('[data-pane]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pane===value)));
  }
  heading.querySelectorAll('[data-pane]').forEach(b=>b.onclick=()=>pane(b.dataset.pane));
  preview.onclick=()=>root.hasAttribute('data-folded')?collapse.click():preview.setAttribute('aria-expanded',String(root.toggleAttribute('data-peek')));
  pane(mode==='edit'?'edit':'question');
  const phone=matchMedia('(max-width:767px)');
  const actions=$('.correction-save-actions'),prev=$('[data-correction-nav=prev]');
  const save=document.createElement('button');
  save.type='button';save.textContent='仅保存草稿';save.dataset.saveDraft='';
  save.onclick=async()=>{
    save.disabled=true;
    try{await state.correctionNavigation();toast('草稿已保存，尚未提交验收');}
    catch(e){toast(e.message);}finally{save.disabled=false;}
  };
  actions.prepend(prev);
  const picker=document.createElement('div');
  picker.className='v3-queue';
  picker.innerHTML=`<button type="button" popovertarget="v3-jump" aria-label="切换题目">${count} ▴</button>
    <div id="v3-jump">${queue.map((r,i)=>`<button type="button" data-idx="${i}" data-tone="${tone(r)}" aria-label="${h(title(r))} · ${status(r)}" ${i===index?'aria-current="step"':''}>${i+1} ${i===index?'当前':r.roundSubmitted||bucket(r)==='verified'?'✓':needsVerification(r)?'◷':'•'}</button>`).join('')}</div>`;
  prev.after(picker);
  picker.onclick=async e=>{
    const button=e.target.closest('[data-idx]');
    if(!button||button.hasAttribute('aria-current')||picker.inert)return;
    picker.inert=true;
    try{await state.correctionNavigation();if(form.isConnected)go(route(queue[Number(button.dataset.idx)]));}
    catch(error){toast(error.message);}finally{picker.inert=false;}
  };
  const openEditor=document.createElement('button');
  openEditor.type='button';openEditor.className='v3-edit';openEditor.textContent='写订正 →';openEditor.onclick=()=>pane('edit');
  actions.append(openEditor);
  const note=form.elements.note.closest('details');
  note.id='v3-note';note.popover='auto';note.open=true;
  const noteButton=document.createElement('button');
  noteButton.type='button';noteButton.setAttribute('popovertarget',note.id);noteButton.textContent='笔记';
  const modes=$('.correction-modes');
  const letters=$('.mcq-letters');
  if(letters){
    $('.vc-tools').before(letters);
    letters.dataset.label=m.choiceMode==='multiple'?'重选答案（多选）':'重选答案';
  }
  modes.after(noteButton);
  const field=form.elements.correction;
  const counter=document.createElement('small');
  counter.className='v3-count';(form.querySelector('.frq-parts [role=group]')||field.parentElement).append(counter);
  for(const button of modes.children)button.textContent=({ink:'手写',text:'文字',photo:'拍照',voice:'语音'})[button.dataset.mode];
  const indicators=()=>{
    counter.textContent=field.value.length+' / 10000';
    const content={ink:ink()?.hasContent(),text:field.value.trim(),photo:up.ids().length,voice:voice.snapshot().length};
    for(const b of modes.children)b.toggleAttribute('data-filled',!!content[b.dataset.mode]);
    noteButton.toggleAttribute('data-filled',!!form.elements.note.value.trim());
  };
  const observer=new MutationObserver(indicators);
  for(const target of [$('.vc-clips'),$('#correction-upload')])observer.observe(target,{childList:true,subtree:true});
  form.addEventListener('input',indicators);
  form.addEventListener('ink-content',indicators);
  indicators();
  const help=document.createElement('small');
  help.textContent='单条最长 120 秒 · 请勿录入个人隐私';
  $('.vc-editor').append(help);
  function shortcut(e){
    if(e.code!=='Space'||e.repeat||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||form.dataset.inputMode!=='voice'||e.target.closest('input,textarea,button,select,[contenteditable],a,dialog')||document.querySelector('dialog[open]'))return;
    e.preventDefault();$('.vc-toggle').click();
  }
  document.addEventListener('keydown',shortcut);

  function adapt(){
    if(phone.matches){
      tools.popover='auto';tools.append(save,noteButton);back.textContent='←';back.setAttribute('aria-label','返回错题本');
    }else{
      tools.removeAttribute('popover');picker.after(save);modes.after(noteButton);back.textContent='← 错题本';
    }
    if(phone.matches||queue.length>8)$('#v3-jump').popover='auto';
    else $('#v3-jump').removeAttribute('popover');
  }
  phone.addEventListener('change',adapt);adapt();
  const result=$('.v3-comment a');
  if(result)result.onclick=async e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    try{await state.correctionNavigation();if(form.isConnected)location.hash=result.hash;}
    catch(error){toast(error.message);}
  };
  return {refresh(){
    const badge=heading.querySelector('.v3-state');
    badge.dataset.tone=tone(m);
    badge.textContent='原得分 '+score(m)+' · '+status(m);
    statusHint.textContent=title(m)+' · '+status(m)+' · '+score(m)+' 分';
  },destroy(){
    observer.disconnect();phone.removeEventListener('change',adapt);
    document.removeEventListener('keydown',shortcut);delete document.body.dataset.correctionActive;
  }};
}
