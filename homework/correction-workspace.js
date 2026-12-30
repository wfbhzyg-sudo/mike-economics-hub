import {enterQuestion} from './workspace-motion.js';
import {paintPaperToggle} from './answer-controls.js';
import {removeClosedDialog,workspaceDialog} from './workspace-dialogs.js';
import {mobileToolsIcon} from './disclosure-menu.js?v=turn-1218';
import {showCorrectionHistory} from './student-correction-history.js';
import {questionPaperView,bindQuestionPaper,readPaperView} from './question-view.js';
import {questionMarker} from './question-marker.js';
import {correctionAnswerEvidence} from './choice-correction.js';
import {mountPDFReader} from './pdf-reader.js';
import {mountReviewGallery} from './review-gallery.js';
import {measureSafeViewport} from './phone-layout.js';
// Keep both original viewers mounted while the student checks a page.
function writingReference(root, pair, getReader) {
  const dialog=document.createElement('dialog');
  dialog.className='frq-writing-reference';
  dialog.setAttribute('aria-label','对照原件');
  dialog.innerHTML='<header><div role="group" aria-label="选择原件"><button type="button" data-original="0">原题</button><button type="button" data-original="1">我的原作答</button></div><button type="button" data-resume>返回订正</button></header><div class="frq-reading-stage"></div>';
  root.append(dialog);
  const marker=document.createComment('original viewers');
  pair.before(marker);
  const panels=[...pair.children], switches=[...dialog.querySelectorAll('[data-original]')];
  let active=0, edit=null, frame=0;
  function select(index) {
    active=index;
    switches.forEach((button,i)=>{
      button.setAttribute('aria-pressed',String(i===index));
      panels[i].inert=i!==index;
    });
  }
  switches.forEach((button,i)=>button.onclick=()=>select(i));
  function move(parent, before=null) {
    const reader=getReader(), pos=reader?.position();
    parent.insertBefore(pair,before);
    cancelAnimationFrame(frame);
    if(pos)frame=requestAnimationFrame(()=>reader.gotoPage(pos.page,pos.offset));
  }
  function finish(restoreFocus=true) {
    if(!edit)return;
    const saved=edit; edit=null;
    panels.forEach(panel=>panel.inert=false);
    move(marker.parentNode,marker.nextSibling);
    if(dialog.open)dialog.close();
    if(restoreFocus && saved.field.isConnected){
      saved.field.focus({preventScroll:true});
      saved.field.setSelectionRange(saved.start,saved.end,saved.direction);
      saved.field.scrollTop=saved.offset;
      if(saved.container)saved.container.scrollTop=saved.top;
    }
  }
  dialog.querySelector('[data-resume]').onclick=()=>finish();
  dialog.addEventListener('cancel',event=>{if(event.target===dialog){event.preventDefault();finish();}});
  dialog.addEventListener('click',event=>{if(event.target===dialog)finish();});
  return {
    open(field) {
      if(edit||!field)return;
      const container=field.closest('main')||document.scrollingElement;
      edit={field,container,top:container?.scrollTop,start:field.selectionStart,end:field.selectionEnd,direction:field.selectionDirection,offset:field.scrollTop};
      dialog.showModal();
      move(dialog.querySelector('.frq-reading-stage'));
      select(active);switches[active].focus({preventScroll:true});
    },
    destroy(){finish(false);cancelAnimationFrame(frame);removeClosedDialog(dialog);marker.remove();}
  };
}
// Per-question reading positions live only in this tab. Never write gestures to a draft.
const referenceViews = new Map();
function mountReferencePaper(panel,m,h,key){
  const view=referenceViews.get(key)||{};
  const {controls,paper}=questionPaperView(m,h,{reference:true,textOpen:view.text});
  panel.innerHTML=`<div class="question-tools" role="group" aria-label="题面工具">${controls}</div>${paper}`;
  const tools=panel.querySelector('.question-tools');
  const marker=questionMarker(tools,key);
  const viewport=panel.querySelector('.question-paper');
  let expanded=null;
  function remember(){
    if(expanded||!viewport.clientWidth)return;
    referenceViews.set(key,readPaperView(viewport));
    if(referenceViews.size>64)referenceViews.delete(referenceViews.keys().next().value);
  }
  const bound=bindQuestionPaper(panel,marker,{view,changed:remember,firstTextKey:'prompt',sliceIds:m.questionImages||[]});
  viewport.addEventListener('scroll',remember,{passive:true});
  // A phone can open straight into the editor with the reference still hidden.
  const body=panel.closest('.correction-reference-body');
  let stopObserving;
  if((view.x||view.y)&&!viewport.clientWidth&&typeof ResizeObserver!=='undefined'){
    const observer=new ResizeObserver(()=>{
      if(!viewport.clientWidth)return;
      observer.disconnect();
      bound.restore();
    });
    observer.observe(viewport);
    stopObserving=()=>observer.disconnect();
  }
  // Reuse the same nodes: no reloading slices or reinitialising saved marks.
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.className='paper-expand';
  const paint=()=>paintPaperToggle(toggle,Boolean(expanded),'返回订正');
  paint();
  tools.querySelector('[data-stem-zoom]').after(toggle);
  const dialog=workspaceDialog('correction-reading','全屏查看原题');
  toggle.setAttribute('aria-haspopup','dialog');
  const transcript=panel.querySelector('[data-stem-transcript]');
  const close=(focus=true)=>{
    if(!expanded)return;
    const saved=expanded;
    if(dialog.open)dialog.close();
    panel.append(tools,viewport,transcript);
    dialog.remove();
    bound.setScale(saved.stemScale);
    viewport.scrollTo(saved.x,saved.y);
    if(body)body.scrollTop=saved.top;
    expanded=null;
    paint();
    if(focus)toggle.focus({preventScroll:true});
  };
  toggle.onclick=()=>{
    if(expanded)return close();
    if(panel.closest('dialog')||!panel.isConnected)return;
    bound.stopRestore();
    expanded={...readPaperView(viewport),top:body?.scrollTop};
    panel.append(dialog);
    dialog.append(tools,viewport,transcript);
    dialog.showModal();
    bound.setScale(1);
    viewport.scrollTo(0,0);
    paint();
    toggle.focus({preventScroll:true});
  };
  dialog.oncancel=e=>{e.preventDefault();close();};
  dialog.onclose=()=>{if(!dialog.open)close();};
  return {destroy(){stopObserving?.();close(false);}};
}

export function mountCorrectionReference(root,{mistake:m,state,api,metadata,h,fileMarkup,bindPreviews,date,compact=false,onEdit,onOriginal,revisionAction}){
 let destroyed=false,reader=null,gallery=null,questionGallery=null;const tasks=new Map();
 const compare=m.type!=='choice';
 const tabs=[['question',compare?'原题与原作答':'原题'],...(!compare?[['answer','我的原作答']]:[]),['history','订正记录 · '+m.corrections.length]];
 const pair=compare?`<div class="frq-pair"><section aria-label="原题"><h3>原题</h3><div data-frq-question></div></section><section aria-label="我的原作答"><h3>我的原作答</h3><div data-frq-answer></div></section></div>`:'';
 root.closest('.correction-workspace')?.classList.toggle('frq-workspace',compare);
 const tabMarkup=tabs.map(([id,name],i)=>`<button type="button" role="tab" id="correction-tab-${id}" data-reference="${id}" aria-selected="${i===0}" aria-controls="correction-panel-${id}" tabindex="${i===0?0:-1}">${name}</button>`).join('');
 root.innerHTML=`<div class="correction-reference-head"><div class="correction-reference-tabs" role="tablist" aria-label="订正参考资料">${tabMarkup}</div><div class="reference-actions">${onEdit?'<button type="button" class="text-button" data-write-correction>写订正</button>':''}<button type="button" class="text-button" data-collapse-reference aria-expanded="true" aria-controls="correction-reference-body" aria-label="隐藏原题" title="隐藏原题">⌃</button></div></div><div class="correction-reference-body" id="correction-reference-body">${tabs.map(([id],i)=>`<section class="correction-reference-panel" role="tabpanel" id="correction-panel-${id}" aria-labelledby="correction-tab-${id}" tabindex="0" ${i?'hidden':''}>${id==='question'?pair:''}</section>`).join('')}</div>`;

 const historyPanel=root.querySelector('#correction-panel-history');
 const $=s=>s==='#correction-panel-history'?historyPanel:root.querySelector(s);let submission;
 const getSubmission=()=>submission||(submission=api('submissions/'+m.submissionId).then(v=>v.submission).catch(e=>{submission=null;throw e;}));
 async function question(panel){
  const slices=m.questionImages||[];
  const paper=m.paper||(slices.length||m.source==='mock'?null:(await getSubmission()).paper);
  const ids=slices.length?[]:paper?.questionFiles||[];
  await metadata(ids);if(destroyed)return;
  const files=ids.map(id=>state.files.get(id)).filter(Boolean),location=m.paperLocation||paper?.locations?.find(q=>q.id===m.questionId);
  const first=files.find(f=>f.id===location?.fileId)||files.find(f=>f.id===paper?.mainQuestionFile)||files[0];
  const options=(m.options||[]).filter(o=>o.text);
  const key=JSON.stringify(['correction',state.user.id,m.submissionId||m.assignmentId,m.questionId]);
  if(slices.length||(!first&&(m.prompt||options.length))){
    questionGallery=mountReferencePaper(panel,m,h,key);
    return;
  }
  const text=(m.prompt?`<p class="correction-prompt">${h(m.prompt)}</p>`:'')+options.map(o=>`<p>${h(o.label)}. ${h(o.text)}</p>`).join('');
  const written=text&&compact&&first?`<details class="correction-question-text"><summary>题面文字</summary>${text}</details>`:text;
  panel.innerHTML=written+(first?`${files.length>1?`<label class="field"><span>题纸文件</span><select data-correction-file>${files.map(f=>`<option value="${h(f.id)}" ${f===first?'selected':''}>${h(f.name)}</option>`).join('')}</select></label>`:''}<div data-correction-document></div>`:!text?'<p>本题没有题纸或文字题干。</p>':'');
  let marker;
  if(m.prompt||files.some(f=>f.mime.startsWith('image/'))){
    const tools=document.createElement('div');tools.className='question-tools';panel.prepend(tools);
    marker=questionMarker(tools,key);
    const prompt=panel.querySelector('.correction-prompt');if(prompt)marker.attachText(prompt,'prompt');
  }
  function show(file){reader?.destroy();reader=null;questionGallery?.destroy();questionGallery=null;const host=panel.querySelector('[data-correction-document]');host.replaceChildren();host.className='';if(file.mime==='application/pdf'){
    host.className='pdf-preview';reader=mountPDFReader(host,{fileId:file.id,title:'第 '+m.questionId+' 题原件',storageKey:`hw-correction-paper:${state.user.id}:${m.submissionId}:${m.questionId}:${file.id}`,initialPage:file.id===location?.fileId?Number(location.page):null});
   }else{host.className='review-studio correction-gallery';host.innerHTML='<div class="rv-gallery"></div>';questionGallery=mountReviewGallery(host.firstElementChild,{files:[file],label:'题目原件',fullscreen:false,marker,storageKey:'correction-question:'+state.user.id+':'+file.id});}}
  if(first)show(first);const select=panel.querySelector('[data-correction-file]');if(select)select.onchange=()=>show(files.find(f=>f.id===select.value));
 }
 async function answer(panel){
  if(m.source==='mock'){panel.innerHTML='<p>'+h(m.originalChoice?'原选项 '+m.originalChoice:'未作答')+'</p>';return;}

  const s=await getSubmission(),evidence=correctionAnswerEvidence(s,m);await metadata(evidence.files);if(destroyed)return;
  if(s.responses?.[m.questionId]?.text)onOriginal?.(s.responses[m.questionId].text);
  const whole=compare && !s.responses?.[m.questionId] && (evidence.files.length||evidence.text);
  const caption=whole?'<p class="correction-location">整份作业的原作答 · 按题号对照</p>':'';
  const empty=s.offlineEvidence?'线下成绩表没有记录本题的原作答。':'本题没有保存的文字或附件。';
  if(!evidence.files.length){panel.innerHTML=caption+`<p class="correction-prompt correction-answer-text">${h(evidence.text||empty)}</p>`;return;}
  const originalText=compare && evidence.text ? `<p class="correction-prompt correction-answer-text">${h(evidence.text)}</p>` : '';
  panel.innerHTML=caption+originalText+'<div class="review-studio correction-gallery"><div class="rv-gallery"></div></div>';gallery=mountReviewGallery(panel.querySelector('.rv-gallery'),{files:evidence.files.map(id=>state.files.get(id)).filter(Boolean),text:compare?'':evidence.text,label:'我的原作答',fullscreen:false,storageKey:'correction-answer:'+state.user.id+':'+m.submissionId+':'+m.questionId});
 }
 function history(panel){return showCorrectionHistory(panel,'mistakes/'+encodeURIComponent(m.assignmentId)+'/'+encodeURIComponent(m.questionId),{api,metadata,h,fileMarkup,bindPreviews,date,revisionAction});}
 function load(id){const panel=id==='history'?historyPanel:compare ? $('[data-frq-'+id+']') : $('#correction-panel-'+id);if(panel.dataset.ready||tasks.has(id))return;panel.setAttribute('aria-busy','true');panel.innerHTML='<p class="hint" role="status">正在打开参考资料…</p>';const task=({question,answer,history}[id])(panel).then(()=>{if(!destroyed)panel.dataset.ready='true';}).catch(e=>{if(destroyed)return;panel.innerHTML=`<p class="error" role="alert">${h(e.message)}</p><button type="button" class="secondary">重试加载</button>`;panel.querySelector('button').onclick=()=>load(id);}).finally(()=>{tasks.delete(id);if(!destroyed)panel.setAttribute('aria-busy','false');});tasks.set(id,task);}
 const buttons=[...root.querySelectorAll('[role=tab]')];function select(id){if($('.correction-reference-body').hidden)$('[data-collapse-reference]').click();buttons.forEach(b=>{const active=b.dataset.reference===id;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;$('#correction-panel-'+b.dataset.reference).hidden=!active;});load(id);if(compare&&id==='question')load('answer');}
 buttons.forEach((b,i)=>{b.onclick=()=>select(b.dataset.reference);b.onkeydown=e=>{let n;if(e.key==='ArrowRight')n=(i+1)%buttons.length;if(e.key==='ArrowLeft')n=(i+buttons.length-1)%buttons.length;if(e.key==='Home')n=0;if(e.key==='End')n=buttons.length-1;if(n!==undefined){e.preventDefault();buttons[n].focus();select(buttons[n].dataset.reference);}};});
 $('[data-collapse-reference]').onclick=e=>{const body=$('.correction-reference-body'),open=body.hidden;body.hidden=!open;root.toggleAttribute('data-ref-collapsed',!open);root.closest('.correction-layout')?.toggleAttribute('data-ref-collapsed',!open);e.currentTarget.setAttribute('aria-expanded',String(open));const label=open?'隐藏原题':'显示原题';e.currentTarget.setAttribute('aria-label',label);e.currentTarget.title=label;e.currentTarget.textContent=open?'隐藏原题':'显示原题';};
 const peek=compare?writingReference(root,$('.frq-pair'),()=>reader):null;
 if(onEdit)$('[data-write-correction]').onclick=()=>onEdit?.();select('question');return {load,openForWriting:peek?.open,openHistory:()=>select('history'),refreshHistory(){
  const tab=$('[data-reference=history]'),panel=$('#correction-panel-history');
  tab.textContent='订正记录 · '+m.corrections.length;
  delete panel.dataset.ready;if(!panel.hidden){const pending=tasks.get('history');if(pending)pending.finally(()=>{if(!destroyed){delete panel.dataset.ready;load('history');}});else load('history');}
 },destroy(){destroyed=true;peek?.destroy();reader?.destroy();gallery?.destroy();questionGallery?.destroy();}};
}


// Keep the same form, readers and draft handlers when switching panes or rotating the phone.
export function mountMobileCorrection(workspace,{number,history=false,editing=false,flushDraft,onError}){
  const media=matchMedia('(max-width:700px), (max-height:500px) and (max-width:950px) and (pointer:coarse)');
  const find=selector=>workspace.querySelector(selector);
  const closeLink=find('.correction-heading-info > :is(button,a)');
  const nav=find('.correction-question-nav');
  const next=find('[data-correction-nav=next]');
  const note=find('[name=note]').closest('details');
  let ui,pane=history?'history':editing?'edit':'question';
  function enter(){
    const frame=document.createElement('dialog');
    frame.className='mobile-correction-frame';
    frame.setAttribute('aria-label','第 '+number+' 题订正');
    workspace.before(frame);
    frame.append(workspace);
    const bar=document.createElement('header');
    bar.className='mobile-correction-bar';
    bar.innerHTML='<button type="button" data-mobile-back aria-label="返回"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m14 5-7 7 7 7"/></svg><span></span></button><strong></strong><div role="group" aria-label="订正视图"><button type="button" data-pane="question">原题</button><button type="button" data-pane="edit">写订正</button></div>';
    const advance=document.createElement('button');
    advance.type='button';advance.textContent='下一题 ›';advance.dataset.mobileNext='';
    advance.onclick=()=>{if(!next.disabled)next.click();};
    bar.append(advance);
    function syncNav(){
      const title=bar.querySelector('strong');
      title.textContent='第 '+number+' 题';
      const back=bar.querySelector('[data-mobile-back]');
      back.querySelector('span').textContent=nav.dataset.scope||'列表';
      back.setAttribute('aria-label','返回'+(nav.dataset.scope||'')+'列表');
      const position=nav.dataset.position;
      if(position){
        const sub=document.createElement('small');sub.textContent=position;
        title.append(sub);
      }
      advance.hidden=next.disabled;
    }
    const navObserver=new MutationObserver(syncNav);
    navObserver.observe(nav,{subtree:true,attributes:true,attributeFilter:['disabled','data-position','data-scope']});
    syncNav();
    const tools=document.createElement('div');
    tools.className='mobile-correction-tools';
    tools.innerHTML='<div class="mobile-tool-list" role="group" aria-label="订正工具" hidden></div><button type="button" class="mobile-tool-toggle" aria-expanded="false" aria-label="展开订正工具">'+mobileToolsIcon+'</button>';
    const notice=document.createElement('div');notice.className='mobile-correction-notice';notice.setAttribute('role','status');
    workspace.prepend(bar);workspace.append(tools,notice);
    const list=tools.firstElementChild,toggle=tools.lastElementChild;
    list.id='correction-tools-'+(++mobileToolId);toggle.setAttribute('aria-controls',list.id);
    const reference=find('.correction-reference');
    const score=find('.correction-score-context');
    const caption=document.createElement('p');caption.className='mobile-correction-caption';reference.prepend(caption,score);
    function closeMenu(focus=false){
      list.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','展开订正工具');
      if(focus)toggle.focus({preventScroll:true});
    }
    const positions=new Map();
    function show(next){
      const previous=pane;
      if(previous!==next&&previous!=='edit')positions.set(previous,reference.scrollTop);
      pane=next;workspace.dataset.mobilePane=next;
      score.hidden=next!=='question';
      caption.hidden=next!=='answer'&&next!=='history';
      caption.textContent=next==='answer'?'我的原作答 · '+find('.correction-score-context strong').textContent:'订正记录';
      bar.querySelectorAll('[data-pane]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pane===next)));
      if (previous!==next&&next==='edit')enterQuestion(find('.correction-editor'));
      if(next!=='edit'){
        const tab=next==='answer'&&!workspace.classList.contains('frq-workspace')?'answer':next==='history'?'history':'question';
        find('[data-reference='+tab+']').click();
        if(previous!==next)reference.scrollTop=positions.get(next)||0;
      }
    }
    function add(label,run,disabled=false){
      const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=disabled;
      b.onclick=()=>{closeMenu(true);run?.();};list.append(b);return b;
    }
    function reveal(detail){
      show('edit');detail.open=true;
      detail.querySelector('summary')?.focus({preventScroll:true});
      detail.scrollIntoView({block:'start'});
    }
    function openMenu(){
      list.replaceChildren();
      add('我的原作答',()=>show('answer'));add('订正记录',()=>show('history'));
      const lesson=find('[data-correction-lesson] button');if(lesson)add(lesson.textContent,()=>lesson.click());
      const issue=find('[data-question-issue]');if(issue)add(issue.textContent,()=>issue.click());
      if(pane==='question'){
        for(const b of reference.querySelectorAll('.question-tools button:not([hidden])')){
          add(b.getAttribute('aria-pressed')==='true'&&b.classList.contains('question-pen')?'关闭高亮':b.textContent,()=>b.click(),b.disabled);
        }
      }
      add('拍照或添加附件',()=>{show('edit');find('.correction-modes [data-mode=photo]').click();reveal(find('.correction-attachments'));});
      add('手写订正',()=>{show('edit');find('.correction-modes [data-mode=ink]').click();});
      add('复习笔记',()=>reveal(note));
      if(document.querySelector('#mike-companion'))add('问问 Mike').dataset.openStudentMike='';
      const previous=find('[data-correction-nav=prev]');
      if(!previous.disabled)add('上一题',()=>previous.click());
      list.hidden=false;toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','收起订正工具');
      list.scrollTop=0;
      list.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
    }
    toggle.onclick=()=>list.hidden?openMenu():closeMenu(true);
    const dismiss=e=>{if(!list.hidden&&!tools.contains(e.target))closeMenu();};
    frame.addEventListener('pointerdown',dismiss);
    async function leave(){
      if(closeLink.matches('a')){
        try{await flushDraft();}catch(error){onError(error.message);return;}
      }
      closeLink.click();
    }
    frame.addEventListener('cancel',e=>{if(e.target!==frame)return;e.preventDefault();if(!list.hidden)closeMenu(true);else leave();});
    bar.querySelector('[data-mobile-back]').onclick=leave;
    bar.querySelectorAll('[data-pane]').forEach(b=>b.onclick=()=>{closeMenu();show(b.dataset.pane);});
    const viewport=window.visualViewport;
    function fit(){
      const vp=measureSafeViewport();
      frame.style.setProperty('--correction-height',(vp.room)+'px');
      frame.style.top=(vp.virtualKeyboardOpen?vp.offsetTop:0)+'px';
    }
    frame.showModal();show(pane);fit();
    viewport?.addEventListener('resize',fit);viewport?.addEventListener('scroll',fit);
    window.addEventListener('mike:viewport-change',fit);
    ui=()=>{
      viewport?.removeEventListener('resize',fit);viewport?.removeEventListener('scroll',fit);
      window.removeEventListener('mike:viewport-change',fit);
      navObserver.disconnect();
      score.hidden=false;find('.correction-heading-info').prepend(score);
      frame.close();frame.before(workspace);bar.remove();tools.remove();notice.remove();caption.remove();frame.remove();
      delete workspace.dataset.mobilePane;
    };
  }
  const wantMobile=()=>{const mode=document.documentElement.dataset.uiMode;if(mode==='phone')return true;return media.matches;};
  function sync(){if(wantMobile()&&!ui)enter();else if(!wantMobile()&&ui){ui();ui=null;}}
  sync();media.addEventListener('change',sync);document.addEventListener('ui-device-mode-change',sync);
  return {destroy(){media.removeEventListener('change',sync);document.removeEventListener('ui-device-mode-change',sync);ui?.();}};
}
let mobileToolId=0;

// Read-only paper view shared by a grade card's direct original-question entry.
export async function mountAssignmentPaper(root,{assignmentId,submissionId,state,api,metadata,h,onClose}){
 const payload=await api(submissionId?'submissions/'+submissionId:'assignments/'+assignmentId);
 const submission=payload.submission,assignment=submission?.assignment||payload.assignment;
 const paper=submission?.paper||assignment?.paper||assignment||{};
 const ids=paper.questionFiles||[],questions=submission?.questions||assignment?.questions||[];
 // A sliced paper already has a reliable question-to-image mapping.
 if(questions.length && questions.every(q=>q.questionImages?.length || q.prompt) && questions.some(q=>q.questionImages?.length) && ids.every(id=>questions.some(q=>q.questionImages?.includes(id)))){
   root.innerHTML=`<section class="gj-original-paper result-original"><header><h2>作业原题</h2><button type="button" class="secondary" data-close-paper>隐藏原题</button></header>${questions.map((q,i)=>`<article><h3>第 ${i+1} 题</h3>${q.prompt?`<p>${h(q.prompt)}</p>`:''}${(q.questionImages||[]).map((id,j)=>`<img src="/api/homework/files/${encodeURIComponent(id)}" loading="lazy" decoding="async" alt="第 ${i+1} 题片段 ${j+1}">`).join('')}${!q.questionImages?.length?(q.options||[]).filter(o=>o.text).map(o=>`<p>${h(o.label)}. ${h(o.text)}</p>`).join(''):''}</article>`).join('')}</section>`;
   root.querySelector('[data-close-paper]').onclick=onClose;
   return {flush:async()=>{},destroy(){}};
 }
 await metadata(ids);
 const files=ids.map(id=>state.files.get(id)).filter(Boolean),first=files.find(f=>f.id===paper.mainQuestionFile)||files.find(f=>f.mime==='application/pdf')||files[0];
 let reader=null,gallery=null;
 const text=()=>`<p class="instructions">${h(paper.instructions||'')}</p>${questions.map(q=>`<article class="published-question"><h3>第 ${h(q.id)} 题</h3><p class="instructions">${h(q.prompt||'题目见原件')}</p></article>`).join('')}`;
 root.innerHTML=`<section class="gj-original-paper" aria-label="作业原题"><header><h2>作业原题</h2><button type="button" class="secondary" data-close-paper>隐藏原题</button></header><p class="hint">${submission?.paper?'本次提交的原题':'当前作业原题'}${paper.version?' · v'+h(paper.version):''}</p>${files.length>1?`<label class="field"><span>题纸文件</span><select aria-label="选择原题文件">${files.map(f=>`<option value="${h(f.id)}" ${f===first?'selected':''}>${h(f.name)}</option>`).join('')}</select></label>`:''}<div data-original-document></div>${first&&questions.length?`<details class="gj-original-text"><summary>题干文字与要求</summary>${text()}</details>`:!first?questions.length||paper.instructions?text():'<p class="hint">这份作业还没有题纸或文字题干。</p>':''}</section>`;
 const close=root.querySelector('[data-close-paper]');close.onclick=()=>onClose();
 const stop=()=>{reader?.destroy();reader=null;gallery?.destroy();gallery=null;};
 const show=file=>{stop();const host=root.querySelector('[data-original-document]');host.replaceChildren();host.className='';if(file.mime==='application/pdf'){host.className='pdf-preview';reader=mountPDFReader(host,{fileId:file.id,title:'作业原题',storageKey:`hw-grade-paper:${state.user.id}:${submissionId||assignmentId}:${file.id}`});}else{host.className='review-studio gj-original-gallery';host.innerHTML='<div class="rv-gallery"></div>';gallery=mountReviewGallery(host.firstElementChild,{files:[file],label:'作业原题',fullscreen:false,storageKey:`hw-grade-paper:${state.user.id}:${submissionId||assignmentId}:${file.id}`});}};
 if(first)show(first);const select=root.querySelector('select');if(select)select.onchange=()=>show(files.find(f=>f.id===select.value));
 return {flush:async()=>{},destroy:stop};
}
