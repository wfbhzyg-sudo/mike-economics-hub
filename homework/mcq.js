import {submissionReceived} from './mistake-data.js';
import {choiceControls,draftTimer} from './answer-controls.js';
import {windowClosed,deadlineText} from './late-window.js';
import {requestExamFullscreen,exitExamFullscreen} from './closed-book.js';
import {createAnswerWorkspace,MAX_PROCTOR_SWITCHES,getQuestionRenderer,registerQuestionRenderer} from './answer-workspace.js?v=guard-1220';
import {workspaceDialog,removeClosedDialog} from './workspace-dialogs.js';
import {mergeDraft,compareDraft,attachments,attemptDrafts} from './attempt-sync.js';
import {paperDownload} from './paper-download.js';
import {readingPositions} from './reading-positions.js';
import {returnToSource} from './student-navigation.js';
import {mountLessonLinks} from './lesson-links.js';
import {studyControls} from './study-workflow.js';
import {classKey,assignmentCourse} from './course-scope.js';
import {attemptClock} from './mcq-session.js';
import {flushDeskNotes} from './ink.js';
import {createImportUI} from './mcq-import.js';
const choiceRenderer=getQuestionRenderer({type:'choice'});
registerQuestionRenderer('choice',{...choiceRenderer,mount(context){
 const view=choiceRenderer.mount(context);
 if(context.question.choiceCount!==2)return view;
 context.answerPane.querySelector('.uw-choice-head span').textContent='双选 · 两项全对得分';
 return {...view,handleKey(event){
   const label=event.key.toUpperCase();
   if(context.isLocked()||!/^[A-J]$/.test(label))return false;
   const button=context.answerPane.querySelector('[data-choice="'+label+'"]');
   if(!button)return false;
   event.preventDefault();
   if(!event.repeat)button.click();
   return true;
 }};
}});
function answerOptions(q){
 if(q.choiceCount!==2)return q.options;
 return q.options.flatMap((a,i)=>q.options.slice(i+1).map(b=>({label:[a.label,b.label].sort().join('')})));
}
export function createMCQUI(ctx){
 const {main,state,api,post,put,go,h,toast}=ctx,$=s=>main.querySelector(s);let disposed=false,timer,uploading=0,ink=null,study=null,workspace=null;let leaveLesson;const lessons=mountLessonLinks(main,api,()=>leaveLesson());state.viewCleanup=()=>{workspace?.destroy();workspace=null;lessons.destroy();study?.destroy();ink?.destroy();disposed=true;clearTimeout(timer);delete document.body.dataset.mcqActive;delete document.body.dataset.mcqQuestionType};
 const fail=e=>{if(!disposed&&$('.mcq-error'))$('.mcq-error').textContent=e.message};
 function base(title,body){main.innerHTML=`<section class="mcq-work"><header class="mcq-toolbar mcq-top"><button id="mcq-back">← 作业</button><h1>${h(title)}</h1><div class="mcq-session-status"><button type="button" class="mcq-save" aria-label="查看同步详情"></button><button id="mcq-retry-save" hidden>重试保存</button><span id="mcq-timer"></span></div></header>${body}<p class="mcq-error" role="alert"></p></section>`;$('#mcq-back').onclick=()=>go('assignments')}
 async function analysis(id){const d=await api('mcq/analysis/'+id);if(disposed)return;base(d.assignment.title,`<section class="mcq-card"><div class="mcq-toolbar"><h2>逐题分析 · v${d.assignment.version}</h2><span>本版本 ${d.currentCount} 份提交</span><button id="mcq-roster">查看提交名单</button></div><div class="mcq-analysis">${d.questions.filter(q=>q.type==='choice').map(q=>`<details><summary>第 ${h(q.id)} 题 · 答对 ${q.correctCount??q.distribution[q.correctOptions[0]]??0} / ${d.currentCount} · 未答 ${q.unanswered}</summary><div class="mcq-toolbar"><button data-analysis-zoom aria-pressed="false">放大题面</button></div><div class="mcq-import-grid"><div class="mcq-paper">${q.questionImages.map(f=>`<img src="/api/homework/files/${encodeURIComponent(f)}" alt="第 ${h(q.id)} 题">`).join('')}</div><div><strong>已确认答案 ${h(q.correctOptions.join(''))}</strong><p>${h(q.sourcePages||'')}</p>${d.assignment.sheetPublication?'':`<button data-change-key="${h(q.id)}">修改答案与预览重算</button>`}${q.options.map(o=>`<div class="mcq-distribution"><b>${o.label}</b><meter min="0" max="${Math.max(1,d.currentCount)}" value="${q.distribution[o.label]}"></meter><span>${q.distribution[o.label]} 人</span></div>`).join('')}</div></div></details>`).join('')}</div><p>修改已发布题目会产生新版本；已发布的历史成绩保留，重新评分需先复核。</p></section>`);$('#mcq-roster').onclick=()=>go('overview/'+id);main.querySelectorAll('[data-analysis-zoom]').forEach(b=>b.onclick=()=>{const zoom=b.closest('details').querySelector('.mcq-paper').classList.toggle('zoom');b.setAttribute('aria-pressed',String(zoom));b.textContent=zoom?'适应宽度':'放大题面'});
 main.querySelectorAll('[data-change-key]').forEach(button=>button.onclick=()=>{const q=d.questions.find(q=>q.id===button.dataset.changeKey),dialog=document.createElement('dialog');dialog.className='mcq-modal';dialog.innerHTML=`<div class="mcq-toolbar"><h2>第 ${h(q.id)} 题 · 修改答案</h2><button data-close>关闭</button></div><p>当前答案 ${h(q.correctOptions.join(''))}。预览后确认会创建新版本，旧成绩保留，新分数仍需复核发布。</p><label>新答案<select id="key-answer"><option value="">请选择</option>${answerOptions(q).filter(o=>o.label!==q.correctOptions.join('')).map(o=>`<option>${o.label}</option>`).join('')}</select></label><button data-preview>预览成绩变化</button><div data-impact></div><p role="alert"></p><button data-confirm class="primary" hidden>确认更正答案并重算</button>`;main.append(dialog);dialog.showModal();dialog.querySelector('[data-close]').onclick=()=>dialog.close();dialog.onclose=()=>removeClosedDialog(dialog);let preview=null;
 const payload=()=>({version:d.assignment.version,questionId:q.id,answer:dialog.querySelector('select').value});dialog.querySelector('select').onchange=()=>{preview=null;dialog.querySelector('[data-confirm]').hidden=true;dialog.querySelector('[data-impact]').replaceChildren()};
 dialog.querySelector('[data-preview]').onclick=async e=>{e.target.disabled=true;try{const requested=payload(),result=await post('mcq/analysis/'+id+'/preview',requested);if(disposed||!dialog.isConnected||requested.answer!==payload().answer)return;preview=result;dialog.querySelector('[data-impact]').innerHTML=`<p>${preview.rows.length} 份当前版本提交 · 有效分数将自动更新</p><div class="mcq-impact">${preview.rows.map(r=>`<div><span>${h(r.name)}</span><b>${r.before??'待定'} → ${r.after??'待批阅'}</b></div>`).join('')}</div>`;dialog.querySelector('[data-confirm]').hidden=false;dialog.querySelector('[role=alert]').textContent=''}catch(err){dialog.querySelector('[role=alert]').textContent=err.message}finally{e.target.disabled=false}};
 dialog.querySelector('[data-confirm]').onclick=async e=>{if(!preview)return;e.target.disabled=true;try{const result=await post('mcq/analysis/'+id+'/regrade',{...payload(),token:preview.token});dialog.close();toast('答案已更新，'+result.count+' 份成绩等待复核');await analysis(id)}catch(err){dialog.querySelector('[role=alert]').textContent=err.message;e.target.disabled=false}};
 });}

 async function attempt(id){const {assignment:a,attempt:initial}=await api('mcq/attempt/'+id);if(disposed)return;let t=initial;
 const assigned=state.assignments?.find(x=>x.id===id)?.classIds||a.classIds||[];
 const known=state.classes?.length?state.classes:assigned.length?(await api('classes').catch(()=>({classes:[]}))).classes:[];
 if(disposed)return;
 const classes=known.filter(c=>assigned.some(id=>classKey(c.id)===classKey(id)));
 if(state.user?.role==='student')study=studyControls({api,toast,user:state.user,assignmentId:id,version:a.version,classes});
 const draftScope=()=> 'mcq:'+state.user.id+':'+id+':'+a.version+(t?.sequence?':'+t.sequence:'');
 function showRemainingDrafts() {
   if(!state.user?.id)return;
   const pending=attemptDrafts(draftScope()).pending();
   for(const {draft} of pending){
     const details=document.createElement('details'), title=document.createElement('summary');
     title.textContent='查看这台设备上未确认同步的作答';
     details.append(title);
     a.questions.forEach((q,i)=>{
       const value=[draft.answers?.[q.id],draft.responses?.[q.id]?.text].filter(Boolean).join(' ');
       const files=draft.responses?.[q.id]?.files||[];
       if(!value&&!files.length)return;
       const row=document.createElement('p');
       row.textContent='第 '+(i+1)+' 题　'+value;
       for(const [n,file] of files.entries()){
         const link=document.createElement('a');link.href='/api/homework/files/'+encodeURIComponent(file);
         link.textContent=' 附件 '+(n+1);row.append(link);
       }
       details.append(row);
     });
     if(draft.freeText){const text=document.createElement('p');text.textContent=draft.freeText;details.append(text);}
     main.querySelector('.mcq-card')?.append(details);
   }
 }
 if(windowClosed(a)&&(!t||!t.startedAt&&!t.submittedId)){
   base(a.title,'<section class="mcq-card"><h2>补交已截止</h2></section>');showRemainingDrafts();return;
 }
 const isExamMode=()=>a.assessmentMode==='exam'||Boolean(a.timeLimitMinutes);
 if(t?.submittedId){if(windowClosed(a)){a.allowResubmit=false;a.zeroRetry=false;}base(a.title,`<section class="mcq-card"><h2>${a.zeroRetry?'零分可重做':'已提交'}</h2><p>${a.zeroRetry?'重新交卷并出分后，按新成绩统计。':'回执已保存 · 批改完成后可查看成绩'}</p><div class="task-action-row"><button id="mcq-result" class="${a.zeroRetry?'secondary':'primary'}">查看提交与成绩</button>${paperDownload('receipt',t.submittedId)}${a.allowResubmit?`<button id="mcq-restart" class="${a.zeroRetry?'primary':'secondary'}">重新作答</button>`:''}</div></section>`);showRemainingDrafts();$('#mcq-result').onclick=()=>go('result/'+t.submittedId);if($('#mcq-restart'))$('#mcq-restart').onclick=async event=>{const button=event.currentTarget;button.disabled=true;if(isExamMode())void requestExamFullscreen();try{t=(await post('mcq/attempt/'+id+'/restart',{receiptId:t.submittedId,revision:0,answers:{}})).attempt;if(!disposed)start()}catch(e){if(isExamMode())void exitExamFullscreen();fail(e);button.disabled=false}};return;}
 if(!t||t.returnedFrom&&!t.startedAt){base(a.title,`<section class="mcq-card mcq-preflight"><h2>${a.questions.length} 道题 · ${a.timeLimitMinutes?a.timeLimitMinutes+' 分钟':'不限时'}</h2><p>${a.lateUntil?h(deadlineText(a,v=>new Date(v).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})))+'。':''}选择答案后自动保存，刷新页面可继续。${a.timeLimitMinutes?'开始后持续计时，离开页面不暂停。':''}</p><p>${isExamMode()?'本场作业开启考试模式：全程锁屏监考，关闭 AI 助手与学习重点，累计切屏 3 次将触发强制交卷。':'非考试模式：Mike 可解释一般概念（不代答当前作业），并可查看学习重点或随时返回保存草稿。'}</p><div class="task-action-row"><button id="mcq-start" class="primary">开始作答</button>${!isExamMode()?paperDownload('assignment',id):''}</div></section>`);$('#mcq-start').onclick=async event=>{const button=event.currentTarget;button.disabled=true;if(isExamMode())void requestExamFullscreen();try{t=(await post('mcq/attempt/'+id,t ? {...t,revision:t.revision} : {revision:0,answers:{},flags:[],index:0})).attempt;if(!disposed)start()}catch(e){if(isExamMode())void exitExamFullscreen();fail(e);button.disabled=false}};return;}start();
 function start(selectedDraft){
 const examMode=isExamMode();
 leaveLesson=async()=>{
   if(examMode||deadlineActive||uploading||submitting||conflict)throw Error('请先完成当前作答或同步草稿。');
   await workspace?.syncActiveQuestion();ink?.checkpoint?.();await ink?.save?.();
   await flushFiles();await save();
   if(dirty||pendingCount||conflict||uploading)throw Error('作答还没同步，请稍后再试。');
   return '#mcq/'+encodeURIComponent(id)+'?question='+encodeURIComponent(a.questions[index].id);
 };
 const drafts=attemptDrafts(draftScope()),copies=selectedDraft?[selectedDraft]:drafts.pending();
 if(copies.length>1 && !attemptClock(a,t).expired){
   base(a.title,'<section class="mcq-card"><h2>选择要继续的本机草稿</h2><p>其他草稿仍会保留。</p><div class="task-action-row" data-copies></div></section>');
   for(const entry of copies){
     const button=document.createElement('button');
     const when=entry.draft.savedAt?new Date(entry.draft.savedAt).toLocaleString():'较早保存';
     const answers=a.questions.flatMap((q,i)=>{const value=entry.draft.answers[q.id]||entry.draft.responses?.[q.id]?.text;return value?['第 '+(i+1)+' 题 '+String(value).slice(0,16)]:[];});
     button.textContent=when+' · '+(answers.slice(0,2).join('，')||'查看草稿');
     button.onclick=()=>{if(examMode)void requestExamFullscreen();start(entry);};$('[data-copies]').append(button);
   }
   return;
 }
 document.body.dataset.mcqActive='true';let index=Math.max(0,Math.min(t.index||0,a.questions.length-1)),answers={...t.answers},flags=new Set(t.flags),excluded={...t.excluded},freeText=t.freeText||'',files=t.files||[],responses=structuredClone(t.responses||{}),revision=t.revision,saving=Promise.resolve(),dirty=false,saveError=false,conflict=false,generation=0,submitting=false,lastSave='已保存';const saveTimer=draftTimer(()=>void save().catch(()=>{}),250);const initialViews={...t.views},storage=draftScope();
 const proctorStorageKey='uw-proctor:'+storage;
 const readProctorEpisodes=()=>{try{return JSON.parse(localStorage.getItem(proctorStorageKey)||'[]')||[];}catch{return [];}};
 const writeProctorEpisodes=list=>{try{if(list?.length)localStorage.setItem(proctorStorageKey,JSON.stringify(list));else localStorage.removeItem(proctorStorageKey);}catch{}};
 let comparisonDraft=null,queueChecked=false,baseDraft=structuredClone(t),pendingCount=0,flushing=null,comparing=false,lastConfirmed=t.updatedAt||t.startedAt;
 function useDraft(d){answers={...d.answers};flags=new Set(d.flags);excluded={...d.excluded};index=d.index||0;freeText=d.freeText||'';files=d.files||[];responses=structuredClone(d.responses||{});}
 {const cached=copies.length===1?copies[0].draft:null;if(cached){drafts.restore(copies[0]);comparisonDraft=cached.comparisonDraft||null;Object.assign(initialViews,cached.views);useDraft(cached);dirty=true;if(cached.needsCompare||cached.revision!==revision){baseDraft=cached.baseDraft||null;conflict=saveError=true;lastSave='两台设备有更新 · 查看同步';}}}
 const inkScopes=q=>({assignmentId:id,questionId:q.id,deskRun:'attempt-'+(t.sequence||0),paperVersion:a.version});
 const drawn=new Set();
 const views=readingPositions(storage+':reading',initialViews);
 function clearLocalAttempt(){views.clear();drafts.clear();writeProctorEpisodes([]);}
 const requested=new URLSearchParams(location.hash.split('?')[1]||'').get('question');
 if(requested){const qIndex=a.questions.findIndex(q=>String(q.id)===requested);if(qIndex>=0)index=qIndex;}
 index=Math.max(0,Math.min(Number.isInteger(index)?index:0,a.questions.length-1));
 const snapshot=()=>({writingDesk:a.questions.some(q=>q.type==='short'),views:views.snapshot(),sequence:t.sequence||0,revision,answers:{...answers},flags:[...flags],excluded:structuredClone(excluded),index,freeText,files:[...files],responses:structuredClone(responses)});
 function persist(){return drafts.write({...snapshot(),baseDraft,needsCompare:conflict,comparisonDraft});}
 let deadlineActive=false,checkingDeadline=false,receiptId='',blockedRevision,automaticRetries=0;
 function inkPending(){try{return a.questions.filter(q=>q.type==='short'&&localStorage.getItem('mike-ink:'+state.user.id+':'+JSON.stringify({assignmentId:id,questionId:q.id}))).length;}catch{return null;}}
 let refreshSyncDetails,inkStatus='';
 function showStatus(text){lastSave=text;if(disposed)return;
   const shown=inkStatus||(pendingCount&&!saveError&&!deadlineActive?'附件待同步 '+pendingCount+' 份':text);
   workspace?.setSaveStatus(shown,{ariaLabel:shown+'，查看同步详情'});
   refreshSyncDetails?.();
   const retry=workspace?.retrySaveBtn||$('#mcq-retry-save');
   if(retry){retry.hidden=!saveError&&!pendingCount&&!deadlineActive;retry.textContent=receiptId?'查看回执':deadlineActive?'核对交卷状态':conflict?'查看不同作答':'立即同步';retry.onclick=()=>{if(receiptId)go('result/'+receiptId);else if(deadlineActive){automaticRetries=0;void finishDeadline();}else void reconcile().catch(fail);};}
 }
 async function reconcile(){
   if(disposed||comparing)return;
   if(conflict){
     comparing=true;try{const latest=await api('mcq/attempt/'+id);if(disposed)return;const remote=latest.attempt;
       if(!remote||remote.submittedId||remote.version!==t.version||(remote.sequence||0)!==(t.sequence||0))throw Error('这次作答已结束，或老师更新了题纸。这里的草稿仍保留。');
       const mine=snapshot(),{merged,conflicts}=mergeDraft(baseDraft,mine,remote);
       comparisonDraft={local:mine,account:remote};persist();
       if(conflicts.length&&!(await compareDraft(main,conflicts)))return;
       if(disposed)return;useDraft(merged);revision=remote.revision;baseDraft=structuredClone(remote);conflict=saveError=false;dirty=true;generation++;persist();
       workspace?.goTo(index);workspace?.repaintQuestion();showStatus(lastSave);
     }finally{comparing=false;}
   }
   await save();await flushFiles();
 }
 function syncDetails(){
   const d=workspaceDialog('mcq-modal sync-compare','同步详情');
   d.innerHTML='<header><h2>同步详情</h2><button type="button" data-close>关闭</button></header><dl></dl><div data-queue></div><p role="status"></p>';
   main.append(d);const rows=d.querySelector('dl'),queue=d.querySelector('[data-queue]'),message=d.querySelector('[role=status]');
   let shownCount=-1,request=0;
   function refresh(){
     const ink=inkPending(),ready=!dirty&&!saveError&&!conflict&&queueChecked&&!pendingCount&&ink===0;
     const items=[['答案与文字',conflict?'等待比较':dirty||saveError?'待同步':'已保存'],['手写草稿',ink===null?'请查看题内状态':ink?ink+' 题待同步':'无待传'],['照片与 PDF',pendingCount?pendingCount+' 份待传':queueChecked?'无待传':'正在检查']];
     if(lastConfirmed)items.push(['最近同步',new Date(lastConfirmed).toLocaleTimeString()]);
     rows.replaceChildren();
     for(const [label,value] of items){const term=document.createElement('dt'),detail=document.createElement('dd');term.textContent=label;detail.textContent=value;rows.append(term,detail);}
     message.textContent=ready?'可换设备继续':'';
     if(shownCount===pendingCount)return;shownCount=pendingCount;const version=++request;queue.replaceChildren();
     if(pendingCount)attachments.list(storage).then(files=>{
       if(!d.open||request!==version)return;
       for(const file of files){
         const line=document.createElement('div'),name=document.createElement('span'),remove=document.createElement('button');
         name.textContent='第 '+file.q+' 题 · '+(file.name||file.file?.name||'附件');
         remove.type='button';remove.textContent='取消待传';remove.onclick=async()=>{
           if(flushing){message.textContent='正在同步，请稍后再试';return;}
           remove.disabled=true;
           try{await attachments.remove(file.id);pendingCount=(await attachments.list(storage)).length;shownCount=-1;showStatus(lastSave);}
           catch(err){message.textContent=err.message;remove.disabled=false;}
         };
         line.append(name,remove);queue.append(line);
       }
     }).catch(err=>{if(request===version){shownCount=-1;message.textContent=err.message;}});
   }
   d.querySelector('[data-close]').onclick=()=>d.close();d.onclose=()=>{refreshSyncDetails=null;request++;removeClosedDialog(d);};
   refreshSyncDetails=refresh;d.showModal();refresh();
 }
 async function transmit(row){
   const resp=await fetch('/api/homework/files?'+new URLSearchParams({purpose:'submission',name:row.name||row.file?.name,uploadId:row.id}),{method:'POST',headers:{'X-CSRF-Token':state.csrf},body:row.bytes||row.file});
   const out=await resp.json();if(!resp.ok)throw Error(out.error||'附件上传失败');return out;
 }
 async function flushFiles(){
   if(flushing)return flushing;
   flushing=(async()=>{const queued=await attachments.list(storage);queueChecked=true;pendingCount=queued.length;showStatus(lastSave);
     if(!queued.length||conflict||disposed||attemptClock(a,t).expired)return;
     uploading++;
     try{for(const row of queued){
       if(disposed||conflict||attemptClock(a,t).expired)return;
       const out=await transmit(row);
       if(disposed)return;
       const answer=responses[row.q]||={text:'',files:[]};
       if(!answer.files.includes(out.file.id)){answer.files.push(out.file.id);changed();workspace?.refreshAnswer(row.q);workspace?.paintAttachments();}
       await save();
       if(conflict||!baseDraft?.responses?.[row.q]?.files?.includes(out.file.id))return;
       await attachments.remove(row.id);pendingCount--;workspace?.paintAttachments();
     }}finally{uploading--;showStatus(lastSave);}
   })().finally(()=>{flushing=null;});return flushing;
 }
 function changed(){dirty=true;generation++;persist();showStatus('保存中…');saveTimer.schedule()}
 function save(){saveTimer.cancel();saving=saving.catch(()=>{}).then(async()=>{if(!dirty||receiptId)return;if(conflict)throw Error('请先比较两台设备的作答');const gen=generation,sent=snapshot();try{const r=await post('mcq/attempt/'+id,sent);if(r.submittedId){
   receiptId=r.submittedId;deadlineActive=true;submissionReceived();
   const local=persist();
   showStatus(local?'已有交卷回执 · 本机修改另存为草稿':'已有交卷回执 · 作答仅在此页，请保持页面打开');
   throw Object.assign(Error('这份作业已有回执，请核对本机作答。'),{receipt:receiptId});
 }baseDraft=structuredClone(r.attempt);comparisonDraft=null;lastConfirmed=r.attempt.updatedAt||new Date().toISOString();revision=r.attempt.revision;saveError=false;conflict=false;if(!disposed&&$('.mcq-error'))$('.mcq-error').textContent='';dirty=gen!==generation;if(dirty)persist();else drafts.clear();showStatus(dirty?'保存中…':'已保存 '+new Date(lastConfirmed).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'}))}catch(e){if(e.receipt)throw e;saveError=true;conflict=e.status===409;const local=persist();showStatus(!local?'作答还在这个页面 · 请保持页面打开':conflict?'另一台设备也有修改 · 本机作答已保留':'作答已留在本机 · 联网后可同步');fail(conflict?Error('请核对两处作答，再选择要保留的内容。'):e);throw e}});return saving;}
 const answered=q=>q.choiceCount===2?answers[q.id]?.length===2:q.type==='short'?Boolean(drawn.has(q.id)||responses[q.id]?.audioClips?.length||responses[q.id]?.text?.trim()||responses[q.id]?.files?.length):Boolean(answers[q.id]||responses[q.id]?.text?.trim());
 let submitPromise=null;
 function submit(){if(submitPromise)return submitPromise;if(deadlineActive||attemptClock(a,t).expired)return Promise.reject(Error('时间已到，请在顶栏核对交卷状态'));if(uploading||pendingCount)return Promise.reject(Error('还有本机附件未同步，请先重试同步'));submitting=true;saveTimer.cancel();workspace?.setSubmitting(true);showStatus('正在交卷…');
 submitPromise=(async()=>{try{await workspace?.syncActiveQuestion();ink?.checkpoint?.();await ink?.save?.();await flushDeskNotes({userId:state.user.id,scopes:a.questions.filter(q=>q.type==='short').map(inkScopes),put});await save();await saving;if(receiptId)throw Error('请在顶栏查看现有回执');const r=await post('mcq/attempt/'+id+'/submit',snapshot());state.justSubmitted=r.submittedId;submissionReceived();clearLocalAttempt();if(!disposed)go('result/'+r.submittedId);return r;}catch(e){persist();if(!disposed)showStatus(saveError?lastSave:'交卷未完成 · 请重试');throw e;}finally{submitting=false;submitPromise=null;workspace?.setSubmitting(false);}})();return submitPromise;
 }
 function paintClock(){const clock=attemptClock(a,t);workspace?.setTimer({text:clock.label||'',hidden:!clock.label,urgent:Boolean(clock.urgent)});return clock;}
 async function finishDeadline(){
   if(disposed||checkingDeadline||receiptId)return;
   deadlineActive=checkingDeadline=true;
   clearTimeout(timer);saveTimer.cancel();
   workspace?.setLocked(true);workspace?.closeDialogs();
   const retained=!dirty||persist();
   const suffix=retained?'':' · 作答仅在此页，请保持页面打开';
   try{
     if(!navigator.onLine){showStatus('时间已到 · 联网后核对回执'+suffix);return;}
     showStatus('正在核对交卷状态'+suffix);
     if(submitPromise){await submitPromise;return;}
     await saving.catch(()=>{});
     if(disposed)return;
     const latest=await api('mcq/attempt/'+id);
     if(disposed)return;
     const remote=latest.attempt;
     if(!remote||remote.version!==t.version||(remote.sequence||0)!==(t.sequence||0)){
       showStatus('作答记录已变更，请重新打开核对'+suffix);return;
     }
     let receipt=remote.submittedId;
     if(!receipt){
       if(remote.revision===blockedRevision){showStatus('交卷状态待核对，请联系老师'+suffix);return;}
       if(!attemptClock(latest.assignment,remote).expired){
         showStatus('作答时间已调整，请重新打开作业'+suffix);return;
       }
       // The server enforces the deadline. Use its saved answers if another tab has advanced.
       const payload=remote.revision===revision&&!conflict?snapshot():remote;
       try{receipt=(await post('mcq/attempt/'+id+'/submit',payload)).submittedId;}
       catch(error){
         if(error.status===409)blockedRevision=remote.revision;
         throw error;
       }
     }
     if(!receipt)throw Error('暂未取得交卷回执');
     submissionReceived();
     if(disposed)return;
     receiptId=state.justSubmitted=receipt;
     if(dirty||pendingCount||uploading){showStatus('已取得回执 · 请核对未同步的作答'+suffix);return;}
     clearLocalAttempt();go('result/'+receipt);
   }catch(error){
     if(disposed)return;
     const temporary=!error.status||error.status===408||error.status===429||error.status>=500;
     showStatus((temporary?'交卷状态暂未确认':'请核对交卷状态')+suffix);
     fail(Error(temporary?'连接恢复后会再次查询回执。':'请点击核对交卷状态，查看最新回执。'));
     if(navigator.onLine&&(temporary||error.status===409)&&automaticRetries<4){
       timer=setTimeout(finishDeadline,5000*2**automaticRetries++);
     }
   }finally{checkingDeadline=false;}
 }
 workspace=createAnswerWorkspace({
   host:main,
   mode:examMode?'exam':'practice',
   course:assignmentCourse(a,known),
   toolPolicy:a.toolPolicy||null,
   title:a.title,
   exitLabel:'← 作业',
   user:state.user,
   scopeId:`mcq:${id}:${a.version}:${t.sequence||0}`,
   calculatorScope:['assignment',state.user.id,id,a.version],
   markerScopeForQuestion:q=>JSON.stringify(['assignment',state.user.id,id,a.version,String(q.id)]),
   questions:a.questions,
   initialIndex:index,
   h,
   toast,
   views,
   lessons:!examMode?lessons:null,
   study,
   lectureRequest:{assignment:a,classes,api,post},
   allowDiscussion:!examMode,
   interactiveSaveStatus:true,
   onOpenSyncDetails:syncDetails,
   paperDownloadMarkup:!examMode?paperDownload('assignment',id):'',
   ...choiceControls(()=>({answers,excluded,flags}),changed,()=>true,(q,v)=>{
     if(q.choiceCount!==2||v.length<=2)return true;
     toast('最多选两项，请先取消一项');return false;
   }),
   isAnswered:answered,
   getCustomValue:q=>responses[q.id]?.text??answers[q.id]??'',
   onCustomValue:(q,val)=>{
     answers[q.id]=val;
     (responses[q.id]||={text:'',files:[]}).text=val;
     changed();
     workspace?.updateControls();
   },
   onIndexChange:nextIdx=>{index=nextIdx;inkStatus='';changed();},
   onExit:async()=>{
     try{await leaveLesson();if(!disposed&&!returnToSource())go('assignments')}
     catch(error){toast(error.message)}
   },
   onRequestSubmit:()=>submit(),
   frqAdapter:{
     allowFiles:true,csrf:state.csrf,
     getClips:q=>responses[q.id]?.audioClips,
     setClips:(q,clips)=>{
       const answer=responses[q.id]||={text:'',files:[]};
       if(clips.length)answer.audioClips=clips;else delete answer.audioClips;
       changed();workspace?.updateControls();
     },
     legacyMarkup:()=>freeText||files.length?`<details class="mcq-legacy"><summary>之前保存的共同作答（已保留）</summary><p class="mcq-question-text">${h(freeText)}</p><p>旧版本内容会一并提交；本题答案请填写在上方，旧内容不会自动算作每题已答。</p>${files.map((f,i)=>`<a href="/api/homework/files/${encodeURIComponent(f)}" target="_blank" rel="noopener">原附件 ${i+1}</a>`).join(' · ')}</details>`:'',
     getFiles:q=>responses[q.id]?.files||[],
     onRemoveFile:(q,idx)=>{const list=responses[q.id]?.files;if(list){list.splice(idx,1);changed();workspace?.refreshAnswer(q.id);}},
     onSelectFiles:async(q,picker,paintAttachments)=>{
       uploading++;
       try{
         for(const file of [...picker.files]){
           if(file.size>20*1024*1024||!file.size)throw Error('请选择 20 MB 以内的非空附件');
           const row={id:crypto.randomUUID(),scope:storage,q:q.id,name:file.name,bytes:await file.arrayBuffer()};
           try{await attachments.put(row);}catch{
             if(!navigator.onLine)throw Error('本机暂存空间不可用，请保持本页并在联网后重新添加附件。');
             const out=await transmit(row);
             const answer=responses[q.id]||={text:'',files:[]};
             if(!answer.files.includes(out.file.id))answer.files.push(out.file.id);
             changed();workspace?.refreshAnswer(q.id);paintAttachments();
           }
         }
         picker.value='';
         if(flushing)await flushing;
         await flushFiles();
       }catch(err){fail(err);showStatus('附件尚未同步');}finally{uploading--;}
     },
     inkConfig:q=>({
       api,put,post,userId:state.user.id,scope:inkScopes(q),
       existingText:(responses[q.id]||{}).text||'',
       onAnswerText:value=>{if((responses[q.id]?.text||'')!==value){(responses[q.id]||={text:'',files:[]}).text=value;changed();}},
       onContent:has=>{if(has)drawn.add(q.id);else drawn.delete(q.id);workspace?.refreshAnswer(q.id);},
       onStatus:value=>{inkStatus=value==='已保存'?'':value;showStatus(lastSave);},
     }),
     onInkMounted:mounted=>{ink=mounted;},
     onError:fail,
   },
   proctorConfig:examMode?{
     maxSwitches:MAX_PROCTOR_SWITCHES,
     initialProctor:t.proctor,
     initialPendingEpisodes:readProctorEpisodes(),
     onPersistEpisodes:writeProctorEpisodes,
     beforeForceSubmit:async()=>{
       ink?.checkpoint?.();
       await ink?.save?.();
       await flushDeskNotes({userId:state.user.id,scopes:a.questions.filter(q=>q.type==='short').map(inkScopes),put});
       await save().catch(()=>{});
     },
     sendStrike:({episodeId,reason,awayMs})=>post('mcq/attempt/'+id+'/proctor',{episodeId,reason,awayMs,...snapshot()}),
     checkAlreadySubmitted:async()=>{
       const latest=await api('mcq/attempt/'+id);
       return latest?.attempt?.submittedId?{submittedId:latest.attempt.submittedId}:null;
     },
     onForcedSubmitted:out=>{
       const subId=out?.submittedId;
       clearLocalAttempt();
       if(subId){submissionReceived();receiptId=state.justSubmitted=subId;if(!disposed)go('result/'+subId);}
     },
   }:null,
 });
 showStatus(lastSave);paintClock();
 const tick=()=>{if(disposed||receiptId)return;if(paintClock().expired){void finishDeadline();return;}timer=setTimeout(tick,1000)};
 const online=()=>{if(deadlineActive){automaticRetries=0;void finishDeadline();return;}if(!conflict)void reconcile().catch(fail);},unload=e=>{if(dirty||uploading||submitting){persist();e.preventDefault();e.returnValue=''}};window.addEventListener('online',online);window.addEventListener('beforeunload',unload);window.addEventListener('pagehide',views.flush);const old=state.viewCleanup;state.viewCleanup=()=>{views.flush();window.removeEventListener('pagehide',views.flush);saveTimer.cancel();if(dirty){persist();if(!deadlineActive)state.studentExitSave=save().then(()=>true,()=>false);}window.removeEventListener('online',online);window.removeEventListener('beforeunload',unload);old()};tick();if(deadlineActive){void flushFiles().catch(fail);return;}if(conflict)void reconcile().catch(fail);else{if(dirty)void save().catch(()=>{});void flushFiles().catch(fail);}
 }
 }
 return {imports:id=>createImportUI(ctx).imports(id),attempt,analysis};
}
