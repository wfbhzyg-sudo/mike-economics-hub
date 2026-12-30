import {showSheetStatus} from './answer-controls.js';
import {mountStudio} from './mistake-studio.js';
import {source as origin,returnToSource} from './student-navigation.js';
import {showTeacherClips} from './teacher-voice.js';
import {mountDeferredVoice as mountVoice} from './voice-correction.js?v=flow-1220';
import {prepareCorrectionInk} from './ink-export.js';
import {confirmAction, openWorkspaceDialog} from './workspace-dialogs.js';
import {showCorrectionHistory} from './student-correction-history.js';
import {mountRecall,questionIssue} from './student-actions.js';
import {mountFrqParts} from './frq-parts.js';
import {unitCourse} from './subject-catalog.js';
import {verificationMarkup} from './learning-evidence.js';
import {assignmentCourse} from './course-scope.js';
import {readMistakes} from './mistake-data.js';
import {mountLessonLinks} from './lesson-panel.js';
import {correctionBlockReason,correctionDeadlineLabel,feedbackMarkup,feedbackTitle,splitChoiceCorrection,joinChoiceCorrection,correctionLetters,validCorrectionChoice} from './choice-correction.js';
import {mountCorrectionReference,mountMobileCorrection} from './correction-workspace.js';

export function createCorrectionEditor(ctx){
 const {state,main,api,post,put,h,head,link,date,formHandler,area,toast,go,uploadWidget,metadata,fileMarkup,bindPreviews}=ctx;
 const $=(s,r=main)=>r.querySelector(s);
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
    let current,currentNote;try{current=(await api(endpoint+'/draft')).draft;currentNote=(await readMistakes(state.user,api,{fresh:true})).mistakes.flatMap(m=>[m,...(m.occurrences||[])]).find(row=>row.assignmentId===m.assignmentId&&row.questionId===m.questionId);}catch(e){setStatus(e.message+' 本页内容已保留，请暂时不要关闭页面。');return;}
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
    const navigate=async()=>{if(origin()?.from.startsWith('#mistakes/books?')&&returnToSource())return;if(ctx.onCorrectionSaved)await ctx.onCorrectionSaved(nextRoute,form.dataset.afterSave==='next'?'next':'stay');else if(next)go(nextRoute);else if(form.dataset.afterSave==='next')go('mistakes');};
    if(done){await navigate();return;}
    clearTimeout(timer);
    form.setAttribute('aria-busy','true');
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
      if(next)toast(saved.feedback?feedbackTitle(saved.feedback):'订正已提交，正在打开下一题…');
      else {
        const note=saved.note;
        m.revision=note.revision;m.note=note.note;m.status=note.status;m.corrections=[...m.corrections.filter(c=>c.id==='mock:'+m.questionId),...note.corrections].sort((a,b)=>String(a.createdAt).localeCompare(String(b.createdAt)));
        if(saved.feedback&&(entry.correction||entry.files.length))m.correctionFeedback=saved.feedback;
        form.elements.status.value=note.status;
        if(saved.verification)m.verification=saved.verification;
        onStay(m.correctionFeedback);
      }
      form.dataset.submitted='true';
      await navigate();
    }catch(e){if(e.status===409)await showConflict();throw e;}
    finally{delete form.dataset.submitted;form.removeAttribute('aria-busy');controls.forEach(({el,disabled})=>el.disabled=disabled);}
  });
  if(cached&&(cached.noteRevision!==m.revision||(cached.revision!==revision&&cached.mutationId!==remote?.mutationId)))void showConflict();
  else if(dirty)online();
  return {changed,inkStatus(message){
    if(!dirty&&!conflict&&sync.hidden&&message)setStatus('手写'+message);
  },inkChanged(){done=false;finalId=crypto.randomUUID();},async flush(){if(conflict)throw Error('请先比较两份草稿。');if(up.busy())throw Error('附件仍在上传，请稍等。');if(up.pending())throw Error('还有附件未添加，请重试或选择不添加后再切换题目。');clearTimeout(timer);await writing.catch(()=>{});if(dirty)try{await save();}catch(error){handleError(error);throw error;}}};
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
 async function mount({data,assignmentId,questionId,mode,draft,m}){
    const endpoint='mistakes/'+encodeURIComponent(assignmentId)+'/'+encodeURIComponent(questionId);
    if(!m){
      main.innerHTML=`<section class="paper">${head('','订正记录','',link('mistakes','返回错题集'))}<div data-archived-history></div></section>`;
      await showCorrectionHistory($('[data-archived-history]'),endpoint,ctx);return;
    }
    const v=state.routeVersion;
    const {draft:remote}=draft;
    if(v!==state.routeVersion||!main.isConnected)return;
    const cacheKey=`hw-correction:${state.user.id}:${assignmentId}:${questionId}`;let cached;try{cached=JSON.parse(sessionStorage.getItem(cacheKey)||'null');}catch{}
    const initial=cached||(!remote?.cleared&&remote)||{correction:'',note:m.note,status:m.status==='verified'?'review':m.status,files:[]};
    const latestCorrection=m.corrections.at(-1);
    const allRows=data.mistakes.flatMap(x=>[x,...(x.occurrences||[])]);
    const paperQueue=allRows.filter(x=>x.assignmentId===m.assignmentId);
    const route=x=>'mistakes/'+encodeURIComponent(x.assignmentId)+'/'+encodeURIComponent(x.questionId);
    let queue,index,studioView;
    main.innerHTML=`<section class="paper correction-workspace"><h1 class="sr-only" tabindex="-1">第 ${h(m.questionNumber||m.questionId)} 题订正</h1><div class="correction-heading-info"><div class="correction-score-context"><strong>原得分 ${m.score} / ${m.maxPoints}</strong>${m.type==='choice'?`<span>原作答 ${h(m.originalChoice||'未作答')}</span>`:''}</div><div data-correction-lesson></div>${link('mistakes','返回错题集','text-button')}</div><div class="correction-layout"><section class="correction-reference" aria-label="原题与作答参考"></section><section class="correction-editor"><h2>${latestCorrection?'继续补充订正':'写下新的解题思路'}</h2>${m.feedback?`<details><summary>老师反馈</summary><p class="instructions">${h(m.feedback)}</p></details>`:''}<form id="correction-form" class="stack">${m.correctionDueAt?'<p class="hint">'+h(correctionDeadlineLabel(m.correctionDueAt))+'</p>':''}<aside class="lesson-pinned" data-lesson-pinned hidden></aside>${area('我的订正答案','correction',initial.correction,'placeholder="对照原题，按题号写下修改后的答案…" maxlength="10000"')}<div data-correction-ink hidden><div data-ink-host></div></div><details class="correction-attachments" ${(initial.files||[]).length?'open':''}><summary>拍照或添加订正附件</summary><div id="correction-upload"></div></details><details ${initial.note?'open':''}><summary>复习笔记（可选）</summary>${area('下次要记住什么','note',initial.note,'maxlength="5000"')}</details><label class="field"><span>复习状态</span><select name="status">${[['todo','待订正'],['review','待复习'],['mastered','我已掌握（自评）']].map(([v,t])=>`<option value="${v}" ${initial.status===v?'selected':''}>${t}</option>`).join('')}</select></label><p class="draft-feedback" id="correction-draft-status" role="status">${cached?'已恢复此设备的订正草稿。':remote&&!remote.cleared?'已恢复账户订正草稿。':'输入后自动保存草稿。'}</p><div id="correction-conflict" class="draft-conflict" hidden></div><p class="form-error" role="alert"></p><div class="correction-save-actions"><button class="primary" type="submit" data-correction-save="stay">保存订正</button><button class="secondary" type="submit" data-correction-save="next">保存并下一题</button></div><div data-saved-verdict>${feedbackMarkup(m.correctionFeedback,h)}</div></form><nav class="correction-question-nav"><button type="button" class="text-button" data-correction-nav="prev">上一题</button><span></span><button type="button" class="text-button" data-correction-nav="next">下一题</button></nav></section></div></section>`;
    const studio=ctx.studio||!ctx.onCorrectionSaved;
    const lessons=mountLessonLinks(main,api,async()=>{await state.correctionNavigation?.();return location.hash;});
    lessons.mount($('[data-correction-lesson]'),m,{compact:studio,number:m.questionNumber||m.questionId,
      pinHost:$('[data-lesson-pinned]'),libraryUnit:m.libraryUnit,course:m.course,review:m.review});
    if(m.type==='choice'){
      const editor=$('.correction-editor h2');editor.textContent=latestCorrection?'继续补充订正':'重新选择答案';
      const field=$('#correction-form [name=correction]'),initialChoice=splitChoiceCorrection(initial.correction);field.value=initialChoice.explanation;field.closest('label').querySelector('span').textContent='订正理由';field.placeholder='写出选择这个选项的理由';const selected=document.createElement('input');selected.type='hidden';selected.name='correctionChoice';selected.value=initialChoice.choice;field.after(selected);
      const choices=document.createElement('div');choices.className='mcq-letters';const multi=m.choiceMode==='multiple',options=correctionLetters(m).map(label=>({label}));choices.setAttribute('role',multi?'group':'radiogroup');choices.setAttribute('aria-label','订正选项');
      choices.innerHTML=options.map(o=>`<button type="button" role="${multi?'checkbox':'radio'}" aria-checked="${initialChoice.choice.includes(o.label)}" tabindex="${multi||initialChoice.choice===o.label||(!initialChoice.choice&&o===options[0])?0:-1}" aria-label="订正选项 ${o.label}" data-correct-choice="${o.label}">${o.label}</button>`).join('');field.closest('label')?.before(choices);
      choices.querySelectorAll('button').forEach((b,i,all)=>{b.onclick=()=>{const pick=b.dataset.correctChoice;if(m.choiceCount===2&&selected.value.length>=2&&!selected.value.includes(pick))return toast('最多选两项，请先取消一项');selected.value=multi?(selected.value.includes(pick)?selected.value.replace(pick,''):[...selected.value,pick].sort().join('')):pick;choices.querySelectorAll('button').forEach(x=>{x.setAttribute('aria-checked',String(selected.value.includes(x.dataset.correctChoice)));x.tabIndex=multi||x===b?0:-1});field.dispatchEvent(new Event('input',{bubbles:true}));};b.onkeydown=e=>{const step=['ArrowRight','ArrowDown'].includes(e.key)?1:['ArrowLeft','ArrowUp'].includes(e.key)?-1:0;if(step&&!multi){e.preventDefault();const next=all[(i+step+all.length)%all.length];next.focus();next.click()}};});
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
        b.disabled=Boolean(blocked)||(!studio&&missing)||locked;
        b.toggleAttribute("data-needs-choice",missing);
        b.title=blocked||(missing?'请先选择订正选项':'');
      });
      form.querySelector('[data-correction-save=stay]').textContent=blocked||(locked?(m.verification.status==='passed'?'已通过':'待验收'):finishQueue?'提交并查看进度':'提交订正');
      const submit=form.querySelector('[data-correction-save=next]');
      const end=index<0||index+1>=queue.length;
      if(studio){
        const stay=form.querySelector('[data-correction-save=stay]');
        stay.hidden=true;stay.disabled=true;
        submit.textContent=blocked||locked?stay.textContent:end?'提交并完成本轮':'提交并下一题 →';
      }else submit.hidden=Boolean(blocked)||locked||end;
    }
    form.addEventListener('input',updateSubmit);
    function paintVerification(){
      updateSubmit();
      studioView?.refresh();
      if(!receipt || !m.verification)return;
      if(m.verification.status==='passed')void checkRecall();
      receipt.innerHTML=verificationMarkup(m.verification,h)+(m.verification.status==='passed'?feedbackMarkup(m.correctionFeedback,h,true):'');
      showTeacherClips(receipt,m.verification.teacherAudio);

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
      $('[data-correction-nav=prev]').disabled=index<=0;
      $('[data-correction-nav=next]').disabled=!hasNext;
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
    if(initial.files?.length){
      const upload=$('#correction-upload');
      upload.classList.add('loading-files');
      // Keep all attachment IDs in the widget and autosave while previews arrive.
      void metadata(initial.files).catch(()=>Promise.allSettled(initial.files.map(id=>metadata([id])))).then(()=>{
        if(v!==state.routeVersion||!upload.isConnected)return;
        upload.classList.remove('loading-files');up.refresh();bindPreviews();
      });
    }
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
    const currentSheet=()=>!disposedInk&&host.isConnected;
    function loadSheet(){
      if(inkReady||!currentSheet())return;
      showSheetStatus(host);
      inkReady=mountSheet().catch(e=>{
        inkReady=null;
        if(currentSheet())showSheetStatus(host,loadSheet,e);
      });
    }
    async function mountSheet(){
      const {mountInk}=await import('./ink.js');
      if(!currentSheet())return;
      const scope={assignmentId:m.assignmentId,questionId:m.questionId,...(m.source==='mock'?{mockCorrection:'1'}:{correctionId:m.submissionId})};
      const sheet=await mountInk(host,{api,post,put,userId:state.user.id,desk:true,scope,isCurrent:currentSheet,
        onStatus:message=>{if(studio)autosave.inkStatus(message);},
        onContent:()=>{if(correctionInk){autosave.inkChanged();form.dispatchEvent(new Event('ink-content'));}}});
      if(!currentSheet()){sheet?.destroy();return;}
      correctionInk=sheet;form.dispatchEvent(new Event('ink-content'));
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
      if(ink)loadSheet();
    }
    for(const [mode,name] of [['ink','手写纸面'],['text','文字输入'],['photo','拍照上传'],['voice','语音订正']]){
      const b=document.createElement('button');b.type='button';b.textContent=name;b.dataset.mode=mode;
      b.onclick=()=>{if(voice.busy()){toast('请先结束录音并等待保存。');return;}try{localStorage.setItem(pref,mode);}catch{}switchMode(mode);};modes.append(b);
    }
    const returned=m.verification?.status==='revise'&&latestCorrection?.files?.length;
    if(!['ink','text','photo','voice'].includes(preferred))preferred='';
    switchMode(studio&&['queued','running','manual','passed'].includes(m.verification?.status)?'text':returned?'ink':preferred||(initial.audioClips?.length?'voice':initial.files?.length?'photo':form.elements.correction.value.trim()?'text':'ink'));
    state.correctionNavigation=async()=>{if(form.getAttribute('aria-busy')==='true'&&!form.dataset.submitted)throw Error('正在提交，请稍候。');if(voice.busy())throw Error('请先结束录音并等待保存。');await voice.flush();await inkReady;await correctionInk?.save();await autosave.flush();};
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
    if(mode==='history'&&!studio)reference.openHistory();
    const mobile=studio?mountStudio({root:form.closest('.correction-workspace'),m,h,form,state,queue,index,route,go,toast,reference,mode,ink:()=>correctionInk,up,voice,partEditor,attached:()=>attachedInk}):mountMobileCorrection(form.closest('.correction-workspace'),{number:m.questionNumber||m.questionId,history:mode==='history',editing:mode==='edit',flushDraft:state.correctionNavigation,onError:toast});
    if(studio)studioView=mobile;
    if(state.user.role==='student'){
      const marks=draft.frq;
      if(marks?.count&&m.source!=='mock'&&marks.submissionId===m.submissionId&&String(marks.id)===String(m.questionId)){
        const box=$('.v3-comment')||$('.correction-reference');
        const open=document.createElement('button');
        open.type='button';open.className='frq-entry';open.dataset.correctionFrq='';
        open.textContent='查看老师批注 · '+marks.count+' 处';
        open.onclick=async()=>{
          const {openFrqFeedback}=await import('./frq-feedback.js');
          if(open.isConnected&&v===state.routeVersion)openFrqFeedback({
            submissionId:m.submissionId,questions:[{...marks,number:m.questionNumber}],api,trigger:open,
            grades:[{id:m.questionId,score:m.score,maxPoints:m.maxPoints,feedback:m.feedback}]
          });
        };
        box.prepend(open);
        const recap=box.querySelector('a[href^="#result/"]');
        if(recap)recap.textContent='完整作业回顾 ↗';
      }
      const tools=studio?$('#v3-extra'):$('.correction-heading-info');
      const source=m.source==='mock'?'mock':'assignment';
      // The selected occurrence is authoritative. The same bank question can
      // appear in several papers or a mock with a different version.
      const version=source==='mock'?m.bankVersion:m.assignmentVersion;
      questionIssue(tools,api,{source,assignmentId:m.assignmentId,questionId:m.questionId,version:version||1},{
        label:'题目反馈',
        returnFocus:()=>{
          if(tools.hasAttribute('popover')){
            tools.hidePopover?.();
            return $('[popovertarget="v3-extra"]');
          }
          if(!studio)return $('.mobile-tool-toggle');
        },
      });
      const feedback=tools.querySelector('[data-question-issue]');
      const anchor=tools.querySelector('[data-open-student-mike],[data-inline-close]');
      if(anchor)anchor.before(feedback);
    }
    if(mode==='edit'&&!studio&&!form.closest('.mobile-correction-frame')){
      (partEditor||form.querySelector('[name=correction]')).focus();
    }
    async function syncOnReturn(){if(!form.isConnected||document.hidden||m.verification?.status!=='manual')return;
      try{const {review,feedback}=await api(endpoint+'/verification');if(review&&form.isConnected){if(m.verification?.status!==review.status)window.dispatchEvent(new Event('student:correction'));m.verification=review;if(feedback)m.correctionFeedback=feedback;reference.refreshHistory();paintVerification();}}catch{}
    }
    window.addEventListener('focus',syncOnReturn);document.addEventListener('visibilitychange',syncOnReturn);
    paintVerification();
    const cleanup=state.viewCleanup;state.viewCleanup=()=>{window.removeEventListener('focus',syncOnReturn);document.removeEventListener('visibilitychange',syncOnReturn);clearTimeout(reviewTimer);clearTimeout(deadlineTimer);disposedInk=true;voice.destroy();mobile.destroy();correctionInk?.destroy();reference.destroy();cleanup?.();};
    for(const [direction,step] of [['prev',-1],['next',1]])$('[data-correction-nav='+direction+']').onclick=async e=>{const button=e.currentTarget,target=queue[button.dataset.pendingIndex??(index+step)];if(!target)return;button.disabled=true;try{await state.correctionNavigation();go(route(target));}catch(error){toast(error.message);button.disabled=false;}};
    const correctionCleanup=state.viewCleanup;state.viewCleanup=()=>{lessons.destroy();correctionCleanup?.();};
    return;
 }
 return {mount,revisionAction};
}
