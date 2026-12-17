import {mountVoice} from './voice-correction.js';
import {prepareCorrectionInk} from './ink-export.js';
import {confirmAction, openWorkspaceDialog} from './workspace-dialogs.js';
import {showCorrectionHistory} from './student-correction-history.js';
import {mountRecall} from './student-actions.js';
import {mountFrqParts} from './frq-parts.js';
import {bindDisclosureMenus} from './disclosure-menu.js';
import {mountMistakeDesk} from './mistake-desk.js';
import {publicationTime} from './assignment-navigation.js';
import {unitCourse} from './subject-catalog.js';
import {verificationMarkup} from './learning-evidence.js';
import {renderBookmarks} from './study-workflow.js';
import {assignmentCourse,courseLabel,coursesFor,selectedCourse,rememberCourse} from './course-scope.js';
import {mountInk} from './ink.js';
import {mountLessonLinks} from './lesson-panel.js';
import {mistakeNavigation,bindMistakeNavigation,matchingMistakes,mistakeTopic,needsVerification} from './mistake-navigation.js';
import {needsCorrection} from './correction-status.js';
import {correctionPauseMessage,correctionBlockReason,correctionDeadlineLabel,feedbackMarkup,feedbackTitle,splitChoiceCorrection,joinChoiceCorrection,correctionLetters,validCorrectionChoice} from './choice-correction.js';
import {mountGradeJourney} from './grade-journey.js';
import {mountGradeHeatmap} from './grade-heatmap.js';
import {scoreBadge,scoreLegend} from './score-bands.js';
import {viewMemory} from './view-memory.js';
import {mountCorrectionReference,mountMobileCorrection,mountAssignmentPaper} from './correction-workspace.js';
import {showAssignmentRoster} from './assignment-roster.js';
import {highlightText} from './search-text.js';
import {assignmentRecords,gradeSummary,questionTotals} from './learning-model.js';
export function createLearningUI(ctx){
 const {state,main,api,post,put,h,head,link,badge,date,formHandler,area,field,toast,go,uploadWidget,metadata,fileMarkup,bindPreviews}=ctx;
 const $=(s,r=main)=>r.querySelector(s), $$=(s,r=main)=>[...r.querySelectorAll(s)];
 const pct=g=>g?.maxPoints?Math.round(g.total/g.maxPoints*1000)/10:null;
 const routeLink=(route,text,cls='text-button')=>link(route,text,cls);
 function focusCorrection(host){if(host.closest('.md-reader'))host.parentElement.scrollTop=0;else host.scrollIntoView({block:'start',behavior:'instant'});const heading=host.querySelector('.correction-workspace h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}}
 async function load(path='learning'){const v=state.routeVersion;const data=await api(path);if(v!==state.routeVersion)return null;return data;}
 async function gradebook(studentId){
  const teacher=state.user.role==='teacher';const data=await load(teacher?'learning':'learning?performance=1');if(!data)return;
  if(teacher&&!studentId){const view=mountGradeHeatmap(ctx,data);state.viewCleanup=()=>view.destroy();return;}
  const student=teacher?data.students.find(u=>u.id===studentId):state.user;
  if(!student){main.innerHTML=`<section class="paper">${head('','未找到该学生','',link('gradebook','返回班级成绩'))}</section>`;return;}
  const view=mountGradeJourney(ctx,data,student,{teacher,back:teacher?'gradebook':'',mountPaper:(host,assignmentId,submissionId,onClose)=>mountAssignmentPaper(host,{assignmentId,submissionId,state,api,metadata,h,onClose}),mountCorrection:async(host,assignmentId,questionId,onClose)=>{
   const local={...state,routeVersion:0,viewCleanup:null,restoreView:null,correctionNavigation:null};let closed=false;
   const refreshReceipt=()=>{void view.refreshReceipt().catch(()=>{if(!closed)toast('成绩暂未刷新，可在成绩页重新查看。');});};
   const open=async(route)=>{if(closed)return;local.viewCleanup?.();local.viewCleanup=null;local.correctionNavigation=null;const version=++local.routeVersion;const [,a,q,mode]=route.split('/').map(decodeURIComponent);const child=createLearningUI({...ctx,main:host,state:local,go:r=>void open(r).catch(e=>toast(e.message)),link:(r,t,c)=>r==='mistakes'?'<button type="button" class="secondary" data-inline-close>返回列表</button>':link(r,t,c),onVerificationChange:refreshReceipt,onCorrectionSaved:async(next,mode)=>{refreshReceipt();if(mode==='next'&&next)await open(next);}});await child.mistakes(a,q,mode);if(closed||version!==local.routeVersion)return;if(mode!=='edit')focusCorrection(host);const b=host.querySelector('[data-inline-close]');if(b)b.onclick=async()=>{try{await onClose();}catch(e){toast(e.message);}};};
   try{await open('mistakes/'+encodeURIComponent(assignmentId)+'/'+encodeURIComponent(questionId));}catch(error){closed=true;local.routeVersion++;local.viewCleanup?.();throw error;}return {flush:()=>local.correctionNavigation?.(),destroy(){closed=true;local.routeVersion++;local.viewCleanup?.();local.viewCleanup=null;}};
  }});state.viewCleanup=()=>view.destroy();
 }
 async function overview(id,filter,classId,origin,opening){return showAssignmentRoster(ctx,id,filter,classId,origin,opening);}
 function correctionDraft(form,up,m,initial,remote,cached,endpoint,getNextRoute,onStay,prepareInk,voice){
  const status=$('#correction-draft-status'),conflictBox=$('#correction-conflict');
  const sync=document.createElement('button');
  sync.type='button';sync.className='secondary correction-sync';sync.textContent='立即同步';sync.hidden=true;
  status.after(sync);
  let comparison;
  const key=`hw-correction:${state.user.id}:${m.assignmentId}:${m.questionId}`;
  let revision=remote?.revision||0,dirty=Boolean(cached),change=0,timer,writing=Promise.resolve(),done=false,conflict=false,mutationId=cached?.mutationId||crypto.randomUUID();
  let finalId=crypto.randomUUID(),lastCommitted=null;
  const snapshot=()=>({correction:form.elements.correctionChoice?joinChoiceCorrection(form.elements.correctionChoice.value,form.elements.correction.value):form.elements.correction.value,note:form.elements.note.value,status:form.elements.status.value,files:[...up.ids()],audioClips:voice.snapshot(),mutationId});
  function cache(){try{if(!dirty){sessionStorage.removeItem(key);return true;}sessionStorage.setItem(key,JSON.stringify({...snapshot(),revision,noteRevision:m.revision,updatedAt:Date.now()}));return true;}catch{return false;}}
  function setStatus(message){status.textContent=message;}
  function changed(){done=false;dirty=true;change++;finalId=crypto.randomUUID();mutationId=crypto.randomUUID();cache();clearTimeout(timer);setStatus(up.busy()?'正在添加订正附件…':'有更改，正在保存订正草稿…');if(!up.busy()&&!conflict)timer=setTimeout(()=>save().catch(handleError),900);}
  async function showConflict(){
    conflict=true;clearTimeout(timer);sync.hidden=false;sync.textContent='比较作答';setStatus('另一台设备也修改了这道题。你在这里的作答已保留，请选择要继续的内容。');
    let current,currentNote;try{current=(await api(endpoint+'/draft')).draft;currentNote=(await api('learning?mistakeBook=1')).mistakes.flatMap(m=>[m,...(m.occurrences||[])]).find(row=>row.assignmentId===m.assignmentId&&row.questionId===m.questionId);}catch(e){setStatus(e.message+' 本页内容已保留，请暂时不要关闭页面。');return;}
    if(!form.isConnected)return;
    const local=snapshot();
    const labels=[['这台设备',local.correction,local.note,local.files?.length||0,local.audioClips.length],
      ['另一台设备已保存',current?.cleared?'此前已保存为订正记录。':current?.correction,current?.note,current?.files?.length||0,current?.audioClips?.length||0]];
    comparison?.remove();
    comparison=document.createElement('dialog');
    comparison.className='ui-decision correction-comparison';
    comparison.setAttribute('aria-label','比较第 '+(m.questionNumber||m.questionId)+' 题订正');
    comparison.innerHTML=`<div><h2>第 ${h(m.questionNumber||m.questionId)} 题 · 比较订正</h2>
      ${labels.map(([title,answer,note,files,clips])=>`<section class="sync-difference"><strong>${title}</strong>
        <p>${h(answer||'未填写作答')}</p>${note?`<p>${h(note)}</p>`:''}<small>${files} 个附件 · ${clips} 条语音</small></section>`).join('')}
      ${up.pending()?'<p>如果使用另一台设备的作答，本页尚未上传的文件需要重新选择。</p>':''}
      <footer><button type="button" data-close-compare>稍后处理</button><button type="button" data-load-account>使用另一台设备的作答</button>
      <button type="button" class="ui-control-primary" data-keep-local>保留这台设备的作答</button></footer></div>`;
    conflictBox.hidden=false;
    conflictBox.replaceChildren(comparison);
    comparison.querySelector('[data-close-compare]').onclick=()=>comparison.close();
    openWorkspaceDialog(comparison,sync);
    $('[data-keep-local]',conflictBox).onclick=async()=>{finalId=crypto.randomUUID();revision=current?.revision||0;if(currentNote)m.revision=currentNote.revision;conflict=false;comparison?.close();conflictBox.hidden=true;sync.textContent='立即同步';mutationId=crypto.randomUUID();dirty=true;cache();await save().catch(handleError);};
    $('[data-load-account]',conflictBox).onclick=()=>{if(up.busy()){setStatus('请等待附件处理完成后再切换版本。');return;}up.discardQueue();try{sessionStorage.setItem(key+':previous',JSON.stringify({...snapshot(),updatedAt:Date.now()}));sessionStorage.removeItem(key);}catch{}done=true;comparison?.close();go('mistakes/'+m.assignmentId+'/'+encodeURIComponent(m.questionId));};
  }
  function handleError(e){if(e.status===409){void showConflict();return;}sync.hidden=false;sync.textContent='立即同步';setStatus(cache()?'当前订正已留在这台设备，联网后可立即同步。':e.message+' 请保留这个页面，避免丢失刚刚的修改。');if(e.retryable&&form.isConnected&&!conflict)timer=setTimeout(()=>save().catch(handleError),3000);}
  function save(){
    if(up.busy())return Promise.reject(Error('附件仍在上传，请稍等。'));if(conflict)return Promise.reject(Error('请先选择要继续编辑的草稿版本。'));
    const body=snapshot(),captured=change;
    writing=writing.catch(()=>{}).then(async()=>{if(conflict)throw Error('请先处理草稿版本冲突。');const {draft}=await put(endpoint+'/draft',{...body,revision});revision=draft.revision;if(captured===change)dirty=false;cache();if(form.isConnected&&captured===change){
      sync.hidden=true;
      setStatus(up.pending()?'订正草稿已保存，仍有附件待重试。':'草稿已保存 '+new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'}));
    }return draft;});return writing;
  }
  sync.onclick=()=>conflict?(comparison?openWorkspaceDialog(comparison,sync):void showConflict()):void save().catch(handleError);
  const online=()=>{if(dirty&&!conflict&&!done&&!up.busy()){clearTimeout(timer);timer=setTimeout(()=>save().catch(handleError),300);}};
  const beforeUnload=e=>{if(!done)cache();if(dirty||up.busy()||up.pending()||voice.busy()){e.preventDefault();e.returnValue='';}};
  window.addEventListener('online',online);window.addEventListener('beforeunload',beforeUnload);
  state.viewCleanup=()=>{comparison?.close();clearTimeout(timer);window.removeEventListener('online',online);window.removeEventListener('beforeunload',beforeUnload);if(!done){cache();if(dirty&&!conflict&&!up.busy())void save().catch(()=>{});}};
  form.addEventListener('input',changed);form.elements.status.addEventListener('change',changed);
  formHandler(form,async()=>{
    const blocked=correctionBlockReason(state.user,m.correctionDueAt,m);
    if(blocked)throw Error(blocked);
    if(m.type==='choice'&&!validCorrectionChoice(m,form.elements.correctionChoice?.value))throw Error('请先选择本次订正的答案。');
    if(voice.busy())throw Error('请先结束录音并等待保存完成。');
    if(up.busy())throw Error('请等待附件上传完成');
    if(up.pending())throw Error('还有文件未添加，请重试或选择不添加后再保存订正。');
    if(conflict)throw Error('请先选择要继续编辑的草稿版本。');
    const nextRoute=getNextRoute(),next=form.dataset.afterSave==='next'&&nextRoute;
    const navigate=async()=>{if(ctx.onCorrectionSaved)await ctx.onCorrectionSaved(nextRoute,next?'next':'stay');else if(next)go(nextRoute);};
    if(done){await navigate();return;}
    clearTimeout(timer);
    const controls=[...form.elements].map(el=>({el,disabled:el.disabled}));
    controls.forEach(({el})=>el.disabled=true);
    try{
      try{await prepareInk();}catch(error){
        if(error.status===409)throw Error('手写草稿已在其他设备更新，请在手写纸面选择版本。');
        throw error;
      }
      if(!form.isConnected)return;
      clearTimeout(timer);
      await writing.catch(()=>{});if(dirty)await save();
      const entry=snapshot();
      if(!entry.correction.trim()&&!entry.files.length&&!entry.audioClips.length&&form.elements.status.closest('label').hidden)throw Error('请先填写订正内容，或添加作答附件。');
      // A subsequent note or self-assessment does not add the displayed answer again.
      const signature=JSON.stringify([entry.correction,entry.files,entry.audioClips]);
      if(signature===lastCommitted){entry.correction='';entry.files=[];entry.audioClips=[];}
      const saved=await put(endpoint,{...entry,choice:form.elements.correctionChoice?.value,revision:m.revision,draftRevision:revision,mutationId:finalId});
      window.dispatchEvent(new Event('student:correction'));
      revision++;done=true;lastCommitted=signature;sessionStorage.removeItem(key);
      if(!form.isConnected)return;
      if(next)toast(saved.feedback?feedbackTitle(saved.feedback):'已保存');
      else {
        const note=saved.note;
        m.revision=note.revision;m.note=note.note;m.status=note.status;m.corrections=[...m.corrections.filter(c=>c.id==='mock:'+m.questionId),...note.corrections].sort((a,b)=>String(a.createdAt).localeCompare(String(b.createdAt)));
        if(saved.feedback&&(entry.correction||entry.files.length))m.correctionFeedback=saved.feedback;
        form.elements.status.value=note.status;
        if(saved.verification)m.verification=saved.verification;
        onStay(m.correctionFeedback);
      }
      await navigate();
    }catch(e){if(e.status===409)await showConflict();throw e;}
    finally{controls.forEach(({el,disabled})=>el.disabled=disabled);}
  });
  if(cached&&(cached.noteRevision!==m.revision||(cached.revision!==revision&&cached.mutationId!==remote?.mutationId)))void showConflict();
  else if(dirty)online();
  return {changed,inkChanged(){done=false;finalId=crypto.randomUUID();},async flush(){if(up.busy())throw Error('附件仍在上传，请稍等。');if(up.pending())throw Error('还有附件未添加，请重试或选择不添加后再切换题目。');clearTimeout(timer);await writing.catch(()=>{});if(dirty)await save();}};
 }
 function revisionAction(m,entry,flush){
  const eligible=()=>m?.verification?.status==='revise' && entry.id && m.corrections.at(-1)?.id===entry.id &&
    !correctionBlockReason(state.user,m.correctionDueAt,m);
  if(!eligible())return;
  return async button=>{
    const view=state.routeVersion;
    const isCurrent=()=>button.isConnected && view===state.routeVersion;
    try{
      await flush?.();
      if(!isCurrent())return;
      const path='mistakes/'+[m.assignmentId,m.questionId].map(encodeURIComponent).join('/');
      const key='hw-correction:'+state.user.id+':'+m.assignmentId+':'+m.questionId;
      const [check,{draft}]=await Promise.all([api(path+'/verification'),api(path+'/draft')]);
      if(!isCurrent())return;
      if(!eligible()||check.review?.status!=='revise'||check.review.revision!==m.verification.revision){
        toast('订正状态已更新，请重新打开记录。');return;
      }
      if(sessionStorage.getItem(key)){go(path+'/edit');return;}
      const prior=splitChoiceCorrection(entry.text);
      const correction=m.type==='choice'?joinChoiceCorrection(entry.choice||prior.choice,prior.explanation):entry.text;
      const files=[...entry.files],audioClips=entry.audioClips||[];
      const active=draft&&!draft.cleared;
      const same=active&&draft.correction===correction&&JSON.stringify(draft.files)===JSON.stringify(files)&&JSON.stringify(audioClips)===JSON.stringify(draft.audioClips||[]);
      const hasAnswer=active&&(draft.correction||draft.files?.length||draft.audioClips?.length);
      const replace=!same&&(!hasAnswer||await confirmAction('这道题已有修改。请选择接下来要编辑的内容。',{
        confirmLabel:'使用退回内容',cancelLabel:'继续现有草稿'
      }));
      if(!isCurrent())return;
      if(replace){
        await put(path+'/draft',{correction,files,audioClips,note:active?draft.note:m.note,status:active?draft.status:'todo',
          revision:draft?.revision||0,mutationId:crypto.randomUUID()});
      }
      if(isCurrent())go(path+'/edit');
    }catch(error){toast(error.status===409?'草稿已在另一处更新，请重新打开后继续。':error.message);}
  };
 }
 async function mistakes(assignmentId,questionId,mode,submissionId){
  if(assignmentId==='books'&&!questionId){
    main.innerHTML='<section class="paper"><div class="book-hub-bar"><nav class="book-tabs" aria-label="复习视图">'+link('mistakes','错题本')+'<a href="#mistakes/books" aria-current="page">我的错题册</a>'+link('mistakes/bookmarks','我的书签')+'</nav>'+link('mistakes','选题建册','book-start')+'</div><div data-books-page></div></section>';
    const host=main.querySelector('[data-books-page]');
    const {openBooks}=await import('./correction-books.js');
    if(host.isConnected)state.viewCleanup=openBooks({ctx:{...ctx,main:host},inline:true});
    return;
  }
  if(mode==='history'&&submissionId){
    const endpoint='mistakes/'+encodeURIComponent(assignmentId)+'/'+encodeURIComponent(questionId);
    main.innerHTML=`<section class="paper">${head('','第 '+questionId+' 题 · 订正记录','',link('result/'+encodeURIComponent(submissionId),'返回作业回顾'))}<div data-archived-history></div></section>`;
    await showCorrectionHistory($('[data-archived-history]'),endpoint,{...ctx,submissionId,revisionAction:async entry=>{
      const data=await load('learning?mistakeBook=1');
      const current=data?.mistakes.flatMap(m=>[m,...(m.occurrences||[])]).find(m=>
        m.assignmentId===assignmentId&&m.questionId===questionId&&m.submissionId===submissionId);
      return revisionAction(current,entry);
    }});return;
  }
  if(assignmentId==='bookmarks'&&!questionId)return renderBookmarks(ctx);
  const data=await load('learning?mistakeBook=1');if(!data)return;
  window.dispatchEvent(new CustomEvent('student:mistakes-data',{detail:data.mistakes}));
  const requested=!ctx.onCorrectionSaved&&!mode&&assignmentId&&questionId&&document.documentElement.dataset.uiMode!=='phone'&&matchMedia('(min-width:768px)').matches
    &&data.mistakes.flatMap(m=>[m,...(m.occurrences||[])]).find(m=>m.assignmentId===assignmentId&&m.questionId===questionId);
  if(assignmentId&&questionId&&!requested){
    const m=data.mistakes.flatMap(m=>[m,...(m.occurrences||[])]).find(m=>m.assignmentId===assignmentId&&m.questionId===questionId);
    const endpoint='mistakes/'+encodeURIComponent(assignmentId)+'/'+encodeURIComponent(questionId);
    if(!m){
      main.innerHTML=`<section class="paper">${head('','订正记录','',link('mistakes','返回错题集'))}<div data-archived-history></div></section>`;
      await showCorrectionHistory($('[data-archived-history]'),endpoint,ctx);return;
    }
    const v=state.routeVersion,{draft:remote}=await api(endpoint+'/draft');
    const cacheKey=`hw-correction:${state.user.id}:${assignmentId}:${questionId}`;let cached;try{cached=JSON.parse(sessionStorage.getItem(cacheKey)||'null');}catch{}
    const initial=cached||(!remote?.cleared&&remote)||{correction:'',note:m.note,status:m.status==='verified'?'review':m.status,files:[]};
    const latestCorrection=m.corrections.at(-1);await Promise.allSettled((initial.files||[]).map(id=>metadata([id])));if(v!==state.routeVersion)return;
    const allRows=data.mistakes.flatMap(x=>[x,...(x.occurrences||[])]);
    const paperQueue=allRows.filter(x=>x.assignmentId===m.assignmentId);
    const route=x=>'mistakes/'+x.assignmentId+'/'+encodeURIComponent(x.questionId);
    let queue,index;
    main.innerHTML=`<section class="paper correction-workspace"><h1 class="sr-only" tabindex="-1">第 ${h(m.questionNumber||m.questionId)} 题订正</h1><div class="correction-heading-info"><div class="correction-score-context"><strong>原得分 ${m.score} / ${m.maxPoints}</strong>${m.type==='choice'?`<span>原作答 ${h(m.originalChoice||'未作答')}</span>`:''}</div><div data-correction-lesson></div>${link('mistakes','返回错题集','text-button')}</div><div class="correction-layout"><section class="correction-reference" aria-label="原题与作答参考"></section><section class="correction-editor"><h2>${latestCorrection?'继续补充订正':'写下新的解题思路'}</h2>${m.feedback?`<details><summary>老师反馈</summary><p class="instructions">${h(m.feedback)}</p></details>`:''}<form id="correction-form" class="stack">${m.correctionDueAt?'<p class="hint">'+h(correctionDeadlineLabel(m.correctionDueAt))+'</p>':''}<aside class="lesson-pinned" data-lesson-pinned hidden></aside>${area('我的订正答案','correction',initial.correction,'placeholder="对照原题，按题号写下修改后的答案…" maxlength="10000"')}<div data-correction-ink hidden><div data-ink-host></div></div><details class="correction-attachments" ${(initial.files||[]).length?'open':''}><summary>拍照或添加订正附件</summary><div id="correction-upload"></div></details><details ${initial.note?'open':''}><summary>复习笔记（可选）</summary>${area('下次要记住什么','note',initial.note,'maxlength="5000"')}</details><label class="field"><span>复习状态</span><select name="status">${[['todo','待订正'],['review','待复习'],['mastered','我已掌握（自评）']].map(([v,t])=>`<option value="${v}" ${initial.status===v?'selected':''}>${t}</option>`).join('')}</select></label><p class="draft-feedback" id="correction-draft-status" role="status">${cached?'已恢复此设备的订正草稿。':remote&&!remote.cleared?'已恢复账户订正草稿。':'输入后自动保存草稿。'}</p><div id="correction-conflict" class="draft-conflict" hidden></div><p class="form-error" role="alert"></p><div class="correction-save-actions"><button class="primary" type="submit" data-correction-save="stay">保存订正</button><button class="secondary" type="submit" data-correction-save="next">保存并下一题</button></div><div data-saved-verdict>${feedbackMarkup(m.correctionFeedback,h)}</div></form><nav class="correction-question-nav"><button type="button" class="text-button" data-correction-nav="prev">上一题</button><span></span><button type="button" class="text-button" data-correction-nav="next">下一题</button></nav></section></div></section>`;
    const lessons=mountLessonLinks(main,api);
    lessons.mount($('[data-correction-lesson]'),m,{number:m.questionNumber||m.questionId,
      pinHost:$('[data-lesson-pinned]'),libraryUnit:m.libraryUnit,course:m.course,review:m.review});
    if(m.type==='choice'){
      const editor=$('.correction-editor h2');editor.textContent=latestCorrection?'继续补充订正':'重新选择答案';
      const field=$('#correction-form [name=correction]'),initialChoice=splitChoiceCorrection(initial.correction);field.value=initialChoice.explanation;field.closest('label').querySelector('span').textContent='订正理由';field.placeholder='写出选择这个选项的理由';const selected=document.createElement('input');selected.type='hidden';selected.name='correctionChoice';selected.value=initialChoice.choice;field.after(selected);
      const choices=document.createElement('div');choices.className='mcq-letters';const multi=m.choiceMode==='multiple',options=correctionLetters(m).map(label=>({label}));choices.setAttribute('role',multi?'group':'radiogroup');choices.setAttribute('aria-label','订正选项');
      choices.innerHTML=options.map(o=>`<button type="button" role="${multi?'checkbox':'radio'}" aria-checked="${initialChoice.choice.includes(o.label)}" tabindex="${multi||initialChoice.choice===o.label||(!initialChoice.choice&&o===options[0])?0:-1}" aria-label="订正选项 ${o.label}" data-correct-choice="${o.label}">${o.label}</button>`).join('');field.closest('label')?.before(choices);
      choices.querySelectorAll('button').forEach((b,i,all)=>{b.onclick=()=>{const pick=b.dataset.correctChoice;selected.value=multi?(selected.value.includes(pick)?selected.value.replace(pick,''):[...selected.value,pick].sort().join('')):pick;choices.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-checked',String(selected.value.includes(x.dataset.correctChoice)));x.tabIndex=multi||x===b?0:-1});field.dispatchEvent(new Event('input',{bubbles:true}));};b.onkeydown=e=>{const step=['ArrowRight','ArrowDown'].includes(e.key)?1:['ArrowLeft','ArrowUp'].includes(e.key)?-1:0;if(step&&!multi){e.preventDefault();const next=all[(i+step+all.length)%all.length];next.focus();next.click()}};});
    }

    const form=$('#correction-form');form.addEventListener('submit',e=>{form.dataset.afterSave=e.submitter?.dataset.correctionSave||'stay';},true);
    const receipt=$('[data-saved-verdict]');
    let reviewTimer;
    const recallHost=document.createElement('div');recallHost.hidden=true;form.after(recallHost);
    const checkRecall=mountRecall(recallHost,api,{assignmentId:m.assignmentId,questionId:m.questionId,course:unitCourse(m.libraryUnit)||assignmentCourse(data.assignments.find(a=>a.id===m.assignmentId)||{course:m.course},data.classes||[])});
    let finishQueue=false,deadlineTimer;
    function updateSubmit(){
      const blocked=correctionBlockReason(state.user,m.correctionDueAt,m);
      const missing=m.type==='choice'&&!validCorrectionChoice(m,form.elements.correctionChoice.value);
      const locked=['queued','running','manual','passed'].includes(m.verification?.status);
      form.querySelectorAll('[data-correction-save]').forEach(b=>{
        b.disabled=Boolean(blocked)||missing||locked;
        b.title=blocked||(missing?'请先选择订正选项':'');
      });
      form.querySelector('[data-correction-save=stay]').textContent=blocked||(locked?(m.verification.status==='passed'?'已通过':'待验收'):missing?'先选答案':finishQueue?'提交并查看进度':'提交订正');
      form.querySelector('[data-correction-save=next]').hidden=Boolean(blocked)||locked||index<0||index+1>=queue.length;
    }
    form.addEventListener('input',updateSubmit);
    function paintVerification(){
      updateSubmit();
      if(!receipt || !m.verification)return;
      if(m.verification.status==='passed')void checkRecall();
      receipt.innerHTML=verificationMarkup(m.verification,h)+(m.verification.status==='passed'?feedbackMarkup(m.correctionFeedback,h,true):'');

      if(m.verification.status==='queued'){
        clearTimeout(reviewTimer);
        reviewTimer=setTimeout(async()=>{
          if(!form.isConnected)return;
          try{const {review,feedback}=await api(endpoint+'/verification');if(review){const previous=m.verification?.status;m.verification=review;if(form.isConnected&&previous!==review.status){reference.refreshHistory();ctx.onVerificationChange?.();window.dispatchEvent(new Event('student:correction'));}}if(feedback)m.correctionFeedback=feedback;}
          catch{}
          if(form.isConnected)paintVerification();
        },3500);
      }
    }
    {
      form.querySelectorAll('[data-correction-save]').forEach(b=>b.textContent=b.dataset.correctionSave==='next'?'提交并继续':'提交订正');
      form.elements.status.closest('label').hidden=true;
    }
    function updateQueue(rows,label,finish){
      queue=rows||paperQueue;index=queue.findIndex(x=>x.assignmentId===m.assignmentId&&x.questionId===m.questionId);
      const title=rows?label:'本次作业',hasNext=index>=0&&index+1<queue.length;
      const nav=$('.correction-question-nav');
      nav.dataset.scope=rows&&/^Topic [0-9.]+$/.test(label)?label.slice(6):'';
      nav.dataset.position=index>=0&&queue.length>1?(index+1)+' / '+queue.length:'';
      nav.setAttribute('aria-label',title+'的错题');nav.querySelector('span').textContent=title+' '+(index+1)+' / '+queue.length+' 道失分题';
      nav.querySelector('[data-correction-nav=prev]').disabled=index<=0;
      nav.querySelector('[data-correction-nav=next]').disabled=!hasNext;
      finishQueue=finish;updateSubmit();
    }
    updateQueue(ctx.topicQueue,ctx.topicLabel,ctx.finishTopic);
    ctx.onQueueReady?.(updateQueue);
    function scheduleDeadline(){
      const remaining=Date.parse(m.correctionDueAt)-Date.now();
      if(remaining>0)deadlineTimer=setTimeout(scheduleDeadline,Math.min(remaining,2147483647));
      else updateSubmit();
    }
    if(m.correctionDueAt&&!state.user.correctionSubmissionsPaused)scheduleDeadline();
    let autosave,correctionInk,inkReady,attachedInk,disposedInk=false;const up=uploadWidget($('#correction-upload'),'submission',initial.files||[],()=>autosave?.changed(),endpoint);bindPreviews();
    const modes=document.createElement('div');modes.className='correction-modes';modes.setAttribute('role','group');modes.setAttribute('aria-label','订正方式');
    form.elements.correction.closest('label').before(modes);
    const tools=document.createElement('div');tools.className='vc-tools';
    const letters=form.querySelector('.mcq-letters');
    modes.before(tools);
    if(letters)tools.append(letters);
    tools.append(modes);
    const voice=mountVoice(tools,{initial:initial.audioClips,csrf:state.csrf,api,changed:()=>autosave.changed(),
      blocked:()=>correctionBlockReason(state.user,m.correctionDueAt,m)||['queued','running','manual','passed'].includes(m.verification?.status)});
    autosave=correctionDraft(form,up,m,initial,remote,cached,endpoint,()=>queue[index+1]?route(queue[index+1]):null,feedback=>{
      const status=$('#correction-draft-status'),receipt=$('[data-saved-verdict]');
      status.textContent='订正已保存';receipt.innerHTML=m.verification?'':feedbackMarkup(feedback,h,true);
      setTimeout(paintVerification,0);
      reference.refreshHistory();
      // Return keyboard focus to the original action after formHandler unlocks it.
      requestAnimationFrame(()=>{
        const button=form.querySelector('[data-correction-save=stay]');
        if(!button.isConnected)return;
        if(document.activeElement?.matches('html,body,main')||document.activeElement===button)button.focus({preventScroll:true});
        if(receipt.firstElementChild)receipt.scrollIntoView({block:'nearest',behavior:'instant'});
      });
    },async()=>{
      if(inkReady)await inkReady;
      if(!correctionInk&&form.dataset.inputMode==='ink')throw Error('手写纸面尚未就绪，请重试');
      attachedInk=await prepareCorrectionInk(correctionInk,up,attachedInk);
    },voice);
    const inkPanel=$('[data-correction-ink]'),host=$('[data-ink-host]');
    const photos=form.querySelector('.correction-attachments'),textField=form.elements.correction.closest('label');
    const bubble=document.createElement('div');bubble.className='nb-popover correction-files';bubble.popover='auto';

    const pref='correction-mode:'+state.user.id;
    let preferred;
    try{preferred=localStorage.getItem(pref);}catch{}
    async function mountSheet(){
      const scope={assignmentId:m.assignmentId,questionId:m.questionId,...(m.source==='mock'?{mockCorrection:'1'}:{correctionId:m.submissionId})};
      const sheet=await mountInk(host,{api,post,put,userId:state.user.id,desk:true,scope,
        onContent:()=>{if(correctionInk)autosave.inkChanged();}});
      if(disposedInk||!host.isConnected){sheet.destroy();return;}
      correctionInk=sheet;
      if(up.ids().includes(sheet.previousExport))attachedInk=sheet.previousExport;
      const actions=host.querySelector('.nb-side-actions');
      const attach=document.createElement('button');
      attach.type='button';attach.className='nb-tool-btn';attach.setAttribute('aria-label','订正附件');
      attach.textContent='附件 '+up.ids().length;
      host.append(bubble);
      attach.setAttribute('aria-expanded','false');
      if(bubble.showPopover)attach.popoverTargetElement=bubble;
      bubble.addEventListener('toggle',()=>attach.setAttribute('aria-expanded',String(bubble.matches(':popover-open'))));
      attach.onclick=()=>{
        if(!bubble.showPopover){modes.querySelector('[data-mode=photo]').click();photos.open=true;return;}
        if(bubble.matches(':popover-open'))return;
        bubble.append(photos);photos.hidden=false;photos.open=true;
        const rect=attach.getBoundingClientRect();
        bubble.style.left=Math.max(8,Math.min(rect.right-320,innerWidth-328))+'px';
        const above=rect.bottom>innerHeight/2;
        bubble.style.top=above?'auto':rect.bottom+6+'px';
        bubble.style.bottom=above?innerHeight-rect.top+6+'px':'auto';

      };
      const full=document.createElement('button');full.type='button';full.textContent='全屏';
      full.onclick=()=>{
        sheet.open();
        const dialog=host.closest('dialog.ink-fullscreen');
        if(dialog){
          full.hidden=true;
          dialog.addEventListener('close',()=>{full.hidden=false;full.focus({preventScroll:true});},{once:true});
        }
      };
      actions.append(attach,full);
      const counter=new MutationObserver(()=>{attach.textContent='附件 '+up.ids().length;});
      counter.observe(photos,{childList:true,subtree:true});
      const destroy=sheet.destroy;sheet.destroy=()=>{counter.disconnect();destroy();};
    }
    function switchMode(mode){
      const ink=mode==='ink';
      form.dataset.inputMode=mode;
      for(const b of modes.children)b.setAttribute('aria-pressed',String(mode===b.dataset.mode));
      if(bubble.hidePopover)bubble.hidePopover();
      if(bubble.contains(photos))inkPanel.after(photos);
      photos.hidden=mode!=='photo';photos.open=mode==='photo';inkPanel.hidden=!ink;voice.show(mode==='voice');
      textField.hidden=mode!=='text'||!!form.querySelector('.frq-parts');
      if(ink&&!inkReady)inkReady=mountSheet().catch(e=>{inkReady=null;toast(e.message);});
    }
    for(const [mode,name] of [['ink','手写纸面'],['text','文字输入'],['photo','拍照上传'],['voice','语音订正']]){
      const b=document.createElement('button');b.type='button';b.textContent=name;b.dataset.mode=mode;
      b.onclick=()=>{try{localStorage.setItem(pref,mode);}catch{}switchMode(mode);};modes.append(b);
    }
    const returned=m.verification?.status==='revise'&&latestCorrection?.files?.length;
    if(!['ink','text','photo','voice'].includes(preferred))preferred='';
    switchMode(returned?'ink':preferred||(initial.audioClips?.length?'voice':initial.files?.length?'photo':form.elements.correction.value.trim()?'text':'ink'));
    state.correctionNavigation=async()=>{await voice.flush();await inkReady;await correctionInk?.save();await autosave.flush();};
    const partEditor=mountFrqParts(form.elements.correction,m,cacheKey+':part');
    if(partEditor){
      form.closest('.correction-workspace').classList.add('has-frq-parts');
      if(!latestCorrection)$('.correction-editor h2').classList.add('sr-only');
    }
    const reference=mountCorrectionReference($('.correction-reference'),{mistake:m,state,api,metadata,h,fileMarkup,bindPreviews,date,onOriginal:text=>partEditor?.updateOriginal(text),compact:Boolean(ctx.onCorrectionSaved),revisionAction:entry=>revisionAction(m,entry,autosave.flush),onEdit:()=>{const editor=$('.correction-editor');editor.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});(partEditor||editor.querySelector('[data-correct-choice][tabindex="0"], [name=correction]')).focus({preventScroll:true});}});
    {const heading=$('.correction-editor h2'),back=document.createElement('button');back.type='button';back.className='text-button correction-back-reference';const field=$('#correction-form [name=correction]');
     if(reference.openForWriting && field){
       const row=document.createElement('div'),label=field.closest('label');
       row.className='frq-writing-field';label.before(row);row.append(label,back);
       if(partEditor){const group=partEditor.closest('.frq-parts');group.querySelector('[role=group]').append(back);row.hidden=true;}
       back.textContent='对照原件';back.setAttribute('aria-haspopup','dialog');
       back.onclick=()=>reference.openForWriting(partEditor||field);
     }else{back.textContent='查看原题';heading.append(back);back.onclick=()=>{if($('.correction-reference-body').hidden)$('[data-collapse-reference]').click();$('.correction-reference').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});$('[data-reference=question]').click();$('[data-reference=question]').focus({preventScroll:true});};}}
    const collapse=$('[data-collapse-reference]');
    if(collapse){
      collapse.textContent='隐藏原题';
      collapse.addEventListener('click',()=>{collapse.textContent=collapse.getAttribute('aria-label');});
    }
    if(mode==='history')reference.openHistory();
    const mobile=mountMobileCorrection(form.closest('.correction-workspace'),{number:m.questionNumber||m.questionId,history:mode==='history',editing:mode==='edit',flushDraft:state.correctionNavigation,onError:toast});
    if(mode==='edit'&&!form.closest('.mobile-correction-frame')){
      (partEditor||form.querySelector('[name=correction]')).focus();
    }
    async function syncOnReturn(){if(!form.isConnected||document.hidden||m.verification?.status!=='manual')return;
      try{const {review,feedback}=await api(endpoint+'/verification');if(review&&form.isConnected){if(m.verification?.status!==review.status)window.dispatchEvent(new Event('student:correction'));m.verification=review;if(feedback)m.correctionFeedback=feedback;reference.refreshHistory();paintVerification();}}catch{}
    }
    window.addEventListener('focus',syncOnReturn);document.addEventListener('visibilitychange',syncOnReturn);
    paintVerification();
    const cleanup=state.viewCleanup;state.viewCleanup=()=>{window.removeEventListener('focus',syncOnReturn);document.removeEventListener('visibilitychange',syncOnReturn);clearTimeout(reviewTimer);clearTimeout(deadlineTimer);disposedInk=true;voice.destroy();mobile.destroy();correctionInk?.destroy();reference.destroy();cleanup?.();};
    for(const [direction,step] of [['prev',-1],['next',1]])$('[data-correction-nav='+direction+']').onclick=async e=>{const target=queue[index+step];if(!target)return;const button=e.currentTarget;button.disabled=true;try{await state.correctionNavigation();go(route(target));}catch(error){toast(error.message);button.disabled=false;}};
    const correctionCleanup=state.viewCleanup;state.viewCleanup=()=>{lessons.destroy();correctionCleanup?.();};
    return;
  }
  const memory=viewMemory(state.user.id+':mistakes');const assignmentsById=new Map(data.assignments.map(a=>[a.id,a]));
  const subjectOf=m=>unitCourse(m.lessonReference?.unit) ||
    (m.source==='mock' ? m.course : assignmentCourse(assignmentsById.get(m.assignmentId)||m,data.classes||[]));
  const occurrences=data.mistakes.flatMap(m=>[m,...(m.occurrences||[])]);
  const subjects=[...new Set([...coursesFor(data.assignments,data.classes||[]),...occurrences.map(subjectOf)])];
  const pendingEntry=!assignmentId&&new URLSearchParams(location.hash.split('?')[1]).get('pending')==='1';
  const defaultSubject=subjects[0];
  if(subjects.length>1)subjects.unshift('all');
  if(pendingEntry){
    memory.set({query:'',status:'todo',top:0,selected:'',['topic:'+subjects[0]]:'all',['assignment:'+subjects[0]]:''});
    history.replaceState(history.state,'','#mistakes');
  }
  let subject=requested?subjectOf(requested):pendingEntry?subjects[0]:selectedCourse(state.user.id,subjects,defaultSubject),visibleRows=[];
  main.innerHTML=`<section class="paper mistake-desk" data-phone-owner><div class="md-toolbar"><h1 class="sr-only">我的错题集</h1>${mistakeNavigation(link,h,{current:'mistakes',subjects,subject})}<div class="md-command"><button type="button" class="secondary" data-todo-only aria-pressed="false">只看待订正</button>${state.user.correctionSubmissionsPaused?'<span class="hint">'+correctionPauseMessage+'</span>':'<button type="button" class="primary" data-whole-paper aria-label="整份作业订正">整份订正</button>'}<button type="button" class="primary" data-make-book disabled>加入错题册</button><button type="button" class="md-list-toggle" aria-expanded="true" hidden aria-controls="mistakes-list">‹ 收起列表</button><button type="button" class="secondary md-filter-toggle" aria-expanded="false" hidden>章节筛选</button><div class="md-status-bar"><div class="filter-result-line"><p id="mistake-count" role="status"></p></div><p id="topic-progress" role="status" tabindex="-1" hidden></p></div></div></div><div class="md-strip"><button type="button" class="md-all" data-topic="all">全部</button><button aria-label="向左查看 Topic" data-scroll-topics="-1">‹</button><nav class="md-topics" aria-label="按 Topic 选择"></nav><button aria-label="向右查看 Topic" data-scroll-topics="1">›</button></div><div class="md-context">
    <label class="md-assignment-field"><span class="sr-only">按作业筛选错题</span><select id="mistake-assignment"></select></label>
    <details class="mistake-extra"><summary>搜索与状态</summary><div class="learning-filters mistake-nav-filters">
      <label class="field"><span>关键词</span><input id="mistake-search" type="search" placeholder="作业、知识点或题号"></label>
      <label class="field"><span>复习状态</span><select id="mistake-state"><option value="">全部</option><option value="todo">待订正</option><option value="verified">已订正</option><option value="review">已提交订正</option><option value="mastered">已掌握（自评）</option></select></label>
      <div class="md-filter-actions"><button type="button" class="text-button" id="clear-mistake-filters">清除筛选</button><button type="button" class="secondary" data-filter-close>关闭</button></div>
    </div></details>
    <div class="topic-picker"><button type="button" class="primary" id="topic-start" hidden>开始订正</button></div>
  </div><div data-round-feedback></div><div class="md-panes"><div id="mistakes-list" aria-label="错题列表"></div><section class="md-reader" aria-label="订正工作区"><p class="md-idle">选择一道错题，查看原题与上次作答。</p></section></div></section>`;
  bindMistakeNavigation(main);
  $('#mistake-search').value=memory.get('query','');$('#mistake-state').value=memory.get('status','');
  let selectedTopic='all';
  const startTopic=$('#topic-start'),progress=$('#topic-progress');
  let pendingRows=[],finished=false,needsRefresh=false,lastSaved=null,reviewTimer;
  const filterMenu=$('.mistake-extra'),filterTrigger=filterMenu.querySelector('summary');
  const releaseFilter=bindDisclosureMenus(main,'.mistake-extra');
  $('[data-filter-close]').onclick=()=>{filterMenu.open=false;filterTrigger.focus({preventScroll:true});};
  const strip=$('.md-strip'),context=$('.md-context'),row=document.createElement('div');
  row.className='md-filter-row';row.dataset.phoneTools='';
  strip.before(row);row.append(strip,context);
  const summary=document.createElement('div');summary.className='md-results-line';
  row.after(summary);summary.append($('.md-status-bar'),startTopic);
  const chips=document.createElement('div');
  chips.className='md-applied';summary.before(chips);
  const assignmentControl=$('#mistake-assignment');
  let courseRows=[],sourceRows=[];
  function setSourceRows(){
    const value=assignmentControl.value;
    sourceRows=value?matchingMistakes(courseRows,m=>value===(m.source==='mock'?'mock':'assignment:'+m.assignmentId)):courseRows;
  }
  function setTopicChoices(){
    courseRows=subject==='all'?data.mistakes:matchingMistakes(data.mistakes,m=>subjectOf(m)===subject);
    const papers=new Map();let hasMocks=false;
    for(const group of courseRows)for(const m of [group,...group.occurrences]){
      if(m.source==='mock'){hasMocks=true;continue;}
      if(!papers.has(m.assignmentId)){
        const paper=assignmentsById.get(m.assignmentId);
        papers.set(m.assignmentId,{id:m.assignmentId,title:paper?.title||m.assignmentTitle,time:paper?publicationTime(paper):null});
      }
    }
    const ordered=[...papers.values()].sort((a,b)=>(b.time??0)-(a.time??0)||a.title.localeCompare(b.title,'zh-CN',{numeric:true})||a.id.localeCompare(b.id));
    // Expose duplicate titles as distinct choices even if both papers were distributed on the same day.
    const titles=new Map(),labels=new Map();
    for(const p of ordered)titles.set(p.title,(titles.get(p.title)||0)+1);
    assignmentControl.replaceChildren(new Option('全部作业与模考',''));
    for(const p of ordered){
      const label=titles.get(p.title)>1&&p.time?p.title+' · '+date(p.time):p.title;
      const n=(labels.get(label)||0)+1;labels.set(label,n);
      assignmentControl.add(new Option(n>1?label+' ('+n+')':label,'assignment:'+p.id));
    }
    if(hasMocks)assignmentControl.add(new Option('自主模考','mock'));
    assignmentControl.value=memory.get('assignment:'+subject,'');
    if(assignmentControl.selectedIndex<0)assignmentControl.selectedIndex=0;
    setSourceRows();
    selectedTopic=memory.get('topic:'+subject,'all');
  }
  const desk=mountMistakeDesk(ctx,{
    currentTopic:()=>selectedTopic,
    selectTopic:topic=>{if(busy)return;selectedTopic=topic;void filterDraw();},
    onRefresh:()=>{if(!closed&&!busy)void refreshRows();},
  });
  setTopicChoices();
  if(requested){
    assignmentControl.value=requested.source==='mock'?'mock':'assignment:'+assignmentId;
    setSourceRows();selectedTopic='all';$('#mistake-state').value='';$('#mistake-search').value='';
  }
  function excerpt(m,term){
    if(!term||m.assignmentTitle.toLocaleLowerCase().includes(term.toLocaleLowerCase()))return '';
    const text=[m.knowledge,m.prompt].filter(Boolean).join(' · '),i=text.toLocaleLowerCase().indexOf(term.toLocaleLowerCase());
    return i<0?'':'<p class="search-context">'+highlightText((i>16?'…':'')+text.slice(Math.max(0,i-16),i+term.length+25),term)+'</p>';
  }
  const list=$('#mistakes-list'),deskShell=$('.mistake-desk'),filterPanelToggle=$('.md-filter-toggle');let active=null,busy=false,closed=false;
  const railButton=$('.md-list-toggle'),panes=$('.md-panes');
  const compact=matchMedia('(max-height:500px) and (max-width:950px)');
  const filterName=()=> '筛选 · '+(selectedTopic==='all'?'全部':selectedTopic==='unknown'?'待关联':selectedTopic);
  function setFocusDesk(on){
    railButton.hidden=!on;
    if(!on&&!compact.matches)deskShell.removeAttribute('data-show-filters');
    deskShell.toggleAttribute('data-focus-correction',on);

    if(filterPanelToggle){
      filterPanelToggle.hidden=!on&&!compact.matches;
      const expanded=deskShell.hasAttribute('data-show-filters');
      filterPanelToggle.setAttribute('aria-expanded',String(expanded));
      filterPanelToggle.textContent=expanded?'收起筛选 ⌃':filterName()+' ⌄';
    }
  }
  const adjustFilters=()=>{deskShell.removeAttribute('data-show-filters');setFocusDesk(!!active);};
  compact.addEventListener('change',adjustFilters);setFocusDesk(false);
  if(filterPanelToggle)filterPanelToggle.onclick=()=>{
    const next=!deskShell.hasAttribute('data-show-filters');
    deskShell.toggleAttribute('data-show-filters',next);
    filterPanelToggle.setAttribute('aria-expanded',String(next));
    filterPanelToggle.textContent=next?'收起筛选 ⌃':filterName()+' ⌄';
  };
  function setRail(open){panes.toggleAttribute('data-hide-rail',!open);railButton.setAttribute('aria-expanded',String(open));railButton.textContent=open?'‹ 收起列表':'› 展开列表';
    if(open&&active)active.row.scrollIntoView({block:'nearest',behavior:'instant'});}
  railButton.onclick=()=>setRail(railButton.getAttribute('aria-expanded')!=='true');
  function selectRow(route){
    if(!active)return;
    active.row.removeAttribute('aria-current');active.trigger.setAttribute('aria-expanded','false');
    active.route=route;
    const link=[...list.querySelectorAll('a[href]')].find(a=>a.hash.slice(1)===route);
    if(!link)return;
    active.row=link.closest('.mistake-row');active.trigger=link;
    active.row.setAttribute('aria-current','true');link.setAttribute('aria-expanded','true');
  }
  let shownRecall='';
  const suggested=document.createElement('div');suggested.className='student-recall-offer';suggested.hidden=true;

  const draw=()=>{
    const term=$('#mistake-search').value.trim(),status=$('#mistake-state').value,topic=selectedTopic;
    const scoped=sourceRows;
    const matchesTerm=m=>!term||[m.assignmentTitle,m.prompt,m.knowledge,m.questionId].join(' ').toLocaleLowerCase().includes(term.toLocaleLowerCase());
    const filtered=!term&&!status?scoped:matchingMistakes(scoped,m=>
      (!status||(status==='todo'?needsCorrection(m):(m.progressStatus||m.status)===status))&&matchesTerm(m));
    const rows=topic==='all'?filtered:matchingMistakes(filtered,m=>(mistakeTopic(m)||'unknown')===topic);
    $('[data-todo-only]').setAttribute('aria-pressed',String(status==='todo'));
    if(!deskShell.hasAttribute('data-show-filters'))filterPanelToggle.textContent=filterName()+' ⌄';
    const due=status==='verified'&&rows.flatMap(r=>[r,...(r.occurrences||[])]).find(r=>r.verification?.status==='passed'&&Date.parse(r.verification.finishedAt)<=Date.now()-3*86400000);
    const suggestionKey=due?JSON.stringify([subject,due.assignmentId,due.questionId]):'';
    if(shownRecall!==suggestionKey){
      shownRecall=suggestionKey;suggested.hidden=!due;suggested.replaceChildren();
      if(due){const holder=document.createElement('div');holder.hidden=true;suggested.append(holder);void mountRecall(holder,api,{assignmentId:due.assignmentId,questionId:due.questionId,course:subject})();}
    }
    pendingRows=matchingMistakes(rows,needsCorrection);
    progress.hidden=topic==='all'&&!finished&&!needsRefresh;
    // A submitted question leaves the pending filter but remains in the progress summary.
    const waitingGroups=progress.hidden?[]:matchingMistakes(finished?scoped:rows,m=>needsVerification(m)&&matchesTerm(m)&&
      (topic==='all'||(mistakeTopic(m)||'unknown')===topic));
    progress.textContent=(finished?'本轮结束 · ':'')+'待订正 '+pendingRows.length+' 题 · 待验收 '+waitingGroups.length+' 题';
    const last=finished && lastSaved && scoped.flatMap(m=>[m,...(m.occurrences||[])]).find(m=>m.assignmentId===lastSaved.a&&m.questionId===lastSaved.q);
    $('[data-round-feedback]').innerHTML=last && !needsRefresh ? (last.verification?verificationMarkup(last.verification,h):'')+
      (!last.verification||last.verification.status==='passed'?feedbackMarkup(last.correctionFeedback,h):'') : '';
    if(needsRefresh)progress.textContent='进度暂未同步，请重试。';
    startTopic.hidden=!needsRefresh&&((topic==='all'&&status!=='todo')||!pendingRows.length);
    startTopic.textContent=needsRefresh?'重试同步':'订正 '+pendingRows.length+' 题';
    startTopic.setAttribute('aria-label',needsRefresh?'重试同步':'开始订正 · '+pendingRows.length+' 题');
    clearTimeout(reviewTimer);
    if(finished && !needsRefresh && waitingGroups.length){
      const waiting=waitingGroups.flatMap(m=>[m,...m.occurrences]).map(m=>m.verification);
      const sameView=()=>!closed&&!active&&!busy&&finished&&topic===selectedTopic;
      const check=async()=>{
        if(!sameView())return;
        try{
          if(!document.hidden){
            const {updates}=await api('learning/correction-updates?includeMock=1');
            if(!sameView())return;
            const byId=new Map(updates.map(r=>[r.id,r]));
            if(waiting.some(v=>byId.get(v.id)?.revision!==v.revision||byId.get(v.id)?.status!==v.status)){
              const fresh=await api('learning?mistakeBook=1');
              if(sameView()){data.mistakes=fresh.mistakes;setTopicChoices();draw();}
              return;
            }
          }
        }catch{/* Retry while the summary is visible; the displayed counts are the last confirmed ones. */}
        if(sameView())reviewTimer=setTimeout(check,12000);
      };
      reviewTimer=setTimeout(check,6000);
    }
    visibleRows=rows;
    memory.set({query:term,status,['topic:'+subject]:topic,['assignment:'+subject]:assignmentControl.value});
    const choice=$('#mistake-state').selectedOptions[0];
    filterMenu.toggleAttribute('data-filtered',Boolean(term||status));
    chips.replaceChildren();
    for(const [name,selector] of [[term,'#mistake-search'],[status&&status!=='todo'&&choice.textContent,'#mistake-state']]){
      if(!name)continue;
      const chip=document.createElement('button');
      chip.type='button';chip.textContent=name+' ×';chip.setAttribute('aria-label','移除筛选 '+name);
      chip.onclick=()=>{if(!busy){$(selector).value='';void filterDraw();filterTrigger.focus({preventScroll:true});}};
      chips.append(chip);
    }
    chips.hidden=!chips.childElementCount;
    filterTrigger.setAttribute('aria-label',['搜索与状态',term,status && choice.textContent].filter(Boolean).join(' · '));
    const count=$('#mistake-count');count.textContent='共 '+rows.length+' 题';
    count.title=courseLabel(subject)+' · 显示 '+rows.length+' 道，当前来源共 '+scoped.length+' 道错题';
    $('#clear-mistake-filters').disabled=!term&&!status&&topic==='all'&&!assignmentControl.value;
    $('#mistakes-list').innerHTML=rows.length?rows.map(m=>`<article class="mistake-row" data-inline-assignment="${h(m.assignmentId)}" data-inline-question="${h(m.questionId)}"><div><h2>${routeLink('mistakes/'+m.assignmentId+'/'+encodeURIComponent(m.questionId),'第 '+(m.questionNumber ? highlightText(m.questionNumber,term) : highlightText(m.questionId,term))+' 题')}</h2><p class="meta">${subject==='all'?h(courseLabel(subjectOf(m)))+' · ':''}${highlightText(m.assignmentTitle,term)}${mistakeTopic(m)?' · Topic '+h(mistakeTopic(m)):''}</p>${m.mistakeCount>1?`<details class="mistake-occurrences"><summary>${m.mistakeCount} 次失分 · 查看其他作答</summary>${m.occurrences.map(r=>link('mistakes/'+encodeURIComponent(r.assignmentId)+'/'+encodeURIComponent(r.questionId),h(r.assignmentTitle+' · '+date(r.publishedAt)+' · '+r.score+'/'+r.maxPoints),'text-button')).join('')}</details>`:''}${excerpt(m,term)}${m.feedback?`<p class="mistake-feedback">${h(m.feedback)}</p>`:""}</div><div class="actions"><span class="badge">${({todo:'待订正',verified:'已订正',review:m.verification?'待验收':'已提交订正',mastered:'已掌握（自评）'})[m.progressStatus||m.status]||'待订正'}</span><span class="question-score">${m.score}/${m.maxPoints}</span></div></article>`).join(''):`<div class="empty"><h2>${!data.mistakes.length?'这里收集每次作业的失分题':finished?'本轮订正已提交':status==='todo'&&!term&&!assignmentControl.value&&topic==='all'?'当前范围没有待订正的题目':'没有匹配的错题'}</h2><p>${data.mistakes.length?(finished?'验收结果会在错题列表中更新。':'调整筛选条件，再找一次。'):'成绩返回后，失分题会自动保存。满分作业不会增加错题。'}</p>${data.mistakes.length?'<button class="primary" data-empty-reset>清除筛选</button>':link('assignments','查看作业','primary')}</div>`;
    const reset=list.querySelector('[data-empty-reset]');
    if(reset&&finished)reset.textContent='查看全部错题';
    if(reset){
      const all=deskShell.querySelector('[data-mistake-course="all"]');
      if(!courseRows.length&&all){
        reset.textContent='查看全部学科';
        reset.onclick=()=>all.click();
      }else reset.onclick=()=>$('#clear-mistake-filters').click();
    }
    if(!suggested.hidden)list.prepend(suggested);desk.update(rows,scoped,subject,filtered);if(active)selectRow(active.route);};
  draw();

  const courseControls=$$('[data-mistake-course]');
  const filters=[...courseControls,$('[data-todo-only]'),assignmentControl,startTopic,$('#mistake-search'),$('#mistake-state'),$('#clear-mistake-filters')].filter(Boolean);
  async function refreshRows(){
    try{
      const fresh=await api('learning?mistakeBook=1');if(closed)return;
      data.mistakes=fresh.mistakes;needsRefresh=false;setTopicChoices();draw();
    }catch(e){if(!closed){needsRefresh=true;draw();toast(e.message);}}
  }
  async function closeInline({refresh=false,focus=true}={}){
    const previous=active;if(!previous)return;await previous.local.correctionNavigation?.();if(active!==previous)return;active=null;setFocusDesk(false);setRail(true);
    previous.local.routeVersion++;previous.local.viewCleanup?.();previous.host.remove();previous.row.removeAttribute('aria-current');previous.trigger.setAttribute('aria-expanded','false');
    if(refresh||previous.saved)await refreshRows();
    if(focus){list.scrollTop=previous.listTop;const target=previous.trigger.isConnected?previous.trigger:[...list.querySelectorAll('a[href]')].find(a=>a.getAttribute('href')===previous.trigger.getAttribute('href'));target?.scrollIntoView({block:'nearest',behavior:'instant'});target?.focus({preventScroll:true});}
  }
  const leaveDesk=async e=>{
    const target=e.target.closest('a[href]');
    if(!target||target.hasAttribute('aria-current')||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
    memory.set({top:main.scrollTop});
    if(!active)return;
    e.preventDefault();
    if(busy)return;
    busy=true;
    try{await closeInline({focus:false});location.hash=target.hash;}
    catch(error){toast(error.message);}
    finally{busy=false;}
  };
  $('.mistake-views').onclick=leaveDesk;
  const pendingLink=document.querySelector('.v2-context a[href="#mistakes?pending=1"]');
  pendingLink?.addEventListener('click',leaveDesk);
  let applyingFilters=false,filtersChanged=false;
  const filterDraw=async()=>{
    if(applyingFilters){filtersChanged=true;return;}
    if(busy)return;
    const previous={assignment:memory.get('assignment:'+subject,''),topic:memory.get('topic:'+subject,'all'),term:memory.get('query',''),status:memory.get('status','')};
    busy=true;applyingFilters=true;
    try{
      finished=false;draw();
      if(active&&!active.row.isConnected)await closeInline({focus:false});
      else active?.applyFilters?.();
    }catch(e){
      // A pending attachment or unresolved draft keeps its question and scope on screen.
      assignmentControl.value=previous.assignment;selectedTopic=previous.topic;
      $('#mistake-search').value=previous.term;$('#mistake-state').value=previous.status;
      setSourceRows();draw();toast(e.message);
    }finally{
      busy=false;applyingFilters=false;
      if(filtersChanged&&!closed){filtersChanged=false;void filterDraw();}
    }
  };
  for(const button of courseControls)button.onclick=async()=>{
    if(busy||subject===button.dataset.mistakeCourse)return;
    busy=true;
    try{
      await closeInline({focus:false});
      finished=false;subject=button.dataset.mistakeCourse;rememberCourse(state.user.id,subject);
      courseControls.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      setTopicChoices();draw();
    }catch(e){toast(e.message);}finally{busy=false;}
  };
  $('[data-todo-only]').onclick=()=>{
    if(busy)return;
    const control=$('#mistake-state');control.value=control.value==='todo'?'':'todo';void filterDraw();
  };
  assignmentControl.onchange=()=>{setSourceRows();void filterDraw();};
  $('#mistake-search').oninput=filterDraw;$('#mistake-state').onchange=filterDraw;
  $('#clear-mistake-filters').onclick=async()=>{
    if(busy)return;
    $('#mistake-search').value='';$('#mistake-state').value='';selectedTopic='all';
    assignmentControl.value='';setSourceRows();await filterDraw();
    if(filterMenu.open)$('#mistake-search').focus({preventScroll:true});
  };
  async function openRow(trigger,round=false){
    let row=trigger?.closest('[data-inline-assignment]');
    if(!row||busy)return;finished=false;clearTimeout(reviewTimer);busy=true;filters.forEach(f=>f.disabled=true);
    try{
      if(!round&&active?.route===trigger.hash.slice(1)){await closeInline();return;}
      const href=trigger.getAttribute('href');
      await closeInline({focus:false});if(closed)return;
      if(!row.isConnected){trigger=[...list.querySelectorAll('a[href]')].find(a=>a.getAttribute('href')===href);row=trigger?.closest('[data-inline-assignment]');if(!row)return;}
      const host=document.createElement('div');host.className='mistake-inline';host.setAttribute('aria-label','原题与订正');host.innerHTML='<p role="status">正在打开原题与订正…</p>';$('.md-reader').append(host);setFocusDesk(true);
      const local={...state,routeVersion:0,viewCleanup:null,restoreView:null,correctionNavigation:null};active={host,row,trigger,local,listTop:list.scrollTop};
      // A filter change updates the editor's navigation in place, including the same bank question in another paper.
      let updateQueue;
      const selectedQueue=(a,q)=>{
        if(round)return pendingRows;
        if(selectedTopic==='all'&&!assignmentControl.value&&!$('#mistake-search').value.trim()&&!$('#mistake-state').value)return null;
        return visibleRows.map(item=>[item,...item.occurrences].find(r=>r.assignmentId===a&&r.questionId===q)||item);
      };
      const queueLabel=()=>selectedTopic==='all'?(assignmentControl.value?assignmentControl.selectedOptions[0].textContent:'筛选结果'):selectedTopic==='unknown'?'未标注 Topic':'Topic '+selectedTopic;
      active.applyFilters=()=>{
        round=false;
        const [,a,q]=active.route.split('/').map(decodeURIComponent);
        updateQueue?.(selectedQueue(a,q),queueLabel(),false);
      };
      const open=async(route)=>{if(closed||active?.host!==host)return;local.viewCleanup?.();const version=++local.routeVersion;local.viewCleanup=null;local.correctionNavigation=null;const [,a,q,mode]=route.split('/').map(decodeURIComponent);
        updateQueue=null;host.innerHTML='<p role="status">正在打开原题与订正…</p>';
        selectRow(route.split('/').slice(0,3).join('/'));
        const topicQueue=selectedQueue(a,q),last=round&&topicQueue.at(-1)?.assignmentId===a&&topicQueue.at(-1)?.questionId===q;
        const child=createLearningUI({...ctx,main:host,state:local,topicQueue,topicLabel:queueLabel(),finishTopic:last,onQueueReady:fn=>{updateQueue=fn;if(!round)fn(selectedQueue(a,q),queueLabel(),false);},go:r=>void open(r).catch(e=>toast(e.message)),link:(r,t,c)=>r==='mistakes'?'<button type="button" class="secondary" data-inline-close>返回列表</button>':link(r,t,c),onCorrectionSaved:async(next,mode)=>{if(closed||active?.host!==host||version!==local.routeVersion)return;
          active.saved=true;
          if(round&&last){finished=true;lastSaved={a,q};await closeInline({focus:false,refresh:true});if(!closed){progress.focus();progress.scrollIntoView({block:'nearest'});}}
          else if(mode==='next'&&next)await open(next);}});
        try{await child.mistakes(a,q,mode);}catch(error){
          if(closed||active?.host!==host||version!==local.routeVersion)return;
          host.innerHTML=`<p role="alert">${h(error.message)}</p><button type="button" class="secondary" data-retry>重试</button><button type="button" class="text-button" data-inline-close>返回列表</button>`;
          host.querySelector('[data-retry]').onclick=()=>open(route);
        }
        if(closed||active?.host!==host||version!==local.routeVersion)return;if(mode!=='edit')focusCorrection(host);const close=host.querySelector('[data-inline-close]');if(close)close.onclick=async()=>{try{await closeInline();}catch(e){toast(e.message);}};
      };
      await open(trigger.getAttribute('href').slice(1));
    }catch(e){toast(e.message);if(active&&!active.local.correctionNavigation){active.local.viewCleanup?.();active.host.remove();active.row.removeAttribute('aria-current');active.trigger.setAttribute('aria-expanded','false');active=null;setFocusDesk(false);setRail(true);}}
    finally{busy=false;filters.forEach(f=>f.disabled=false);}
  }
  startTopic.onclick=async()=>{
    if(busy)return;
    if(needsRefresh){busy=true;try{await refreshRows();}finally{busy=false;}return;}
    if(active){busy=true;try{await closeInline({focus:false});}catch(e){toast(e.message);return;}finally{busy=false;}}
    const first=pendingRows[0];if(!first||closed)return;
    const route='#mistakes/'+first.assignmentId+'/'+encodeURIComponent(first.questionId);
    const trigger=[...list.querySelectorAll('a[href]')].find(a=>a.getAttribute('href')===route);
    finished=false;await openRow(trigger,true);
  };
  list.addEventListener('click',e=>{
    const row=e.target.closest('[data-inline-assignment]');
    if(!row||e.target.closest('input,button,details,summary'))return;
    const trigger=e.target.closest('a[href]')||row.querySelector('h2 a[href]');
    if(!trigger)return;
    memory.set({selected:trigger.getAttribute('href'),top:main.scrollTop});
    if(trigger.target==='_blank'||!trigger.hash.startsWith('#mistakes/')||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();void openRow(trigger);
  });
  state.viewCleanup=()=>{closed=true;pendingLink?.removeEventListener('click',leaveDesk);compact.removeEventListener('change',adjustFilters);releaseFilter();desk.destroy();clearTimeout(reviewTimer);if(active){active.local.routeVersion++;active.local.viewCleanup?.();active=null;setFocusDesk(false);setRail(true);}};
  state.restoreView=()=>{main.scrollTo({top:memory.get('top',0),behavior:'instant'});const a=[...list.querySelectorAll('a')].find(a=>a.getAttribute('href')===memory.get('selected',''));a?.focus({preventScroll:true});};
  if(requested){
    const target=[...list.querySelectorAll('a')].find(a=>a.hash==='#mistakes/'+encodeURIComponent(assignmentId)+'/'+encodeURIComponent(questionId));
    if(target)await openRow(target);
    else {state.viewCleanup();return mistakes(assignmentId,questionId,'edit');}
  }
 }
 return {gradebook,overview,mistakes};
}
