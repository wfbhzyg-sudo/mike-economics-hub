import {escapeHTML as h} from './search-text.js';
import {compareDrafts, openWorkspaceDialog} from './workspace-dialogs.js';
import {enterQuestion} from './workspace-motion.js';
import {validTeacherItemScore} from './score-entry.js';
import {mountInlineFeedback} from './frq-inline.js';
import {readSubmissionStatus} from './submission-poll.js';
import {openCorrectionEvidence} from './correction-evidence.js';
import {mountQuestionSlices} from './question-slices.js';
import {questionResult} from './result-badge.js';
import {bindDisclosureMenus} from './disclosure-menu.js?v=turn-1218';
import {mountReviewGallery} from './review-gallery.js';
import {createReviewSaver,questionReviewEvidence} from './review-save.js';
import {teacherVoice} from './teacher-voice.js';
import {measureSafeViewport} from './phone-layout.js';
export function mountReviewStudio(root,{submission:s,csrf,initialQuestion,initialFeedback,title,name,files,userId,queue=[],loadStudent,api,put,post,go,toast,reload,returnToQueue=false,backRoute='reviews'}={}) {
  const backLabel=backRoute.startsWith('overview/')?'作答名单':backRoute.startsWith('gradebook')?'成绩档案':'作业批阅';
  let grading,draft,initial,rows,requests,firstRequest,requestIndex,index,prev,next,cacheKey,recovered;
  function readStudent(){
    grading=['queued','grading'].includes(s.status);
    draft=s.teacherReviewDraft?.jobId===s.jobId?s.teacherReviewDraft:null;
    initial=(s.status==='needs_review'?s.suggestedGrade:s.publishedGrade)||s.suggestedGrade;
    rows=s.rubricSnapshot.map((q,index)=>{const ai=initial?.questions.find(p=>p.id===q.id),saved=draft?.questions.find(p=>p.id===q.id);return {id:q.id,n:index+1,max:q.maxPoints,initial:s.suggestedGrade?.questions.find(p=>p.id===q.id)?.score??null,value:String(saved?.score??ai?.score??''),saved:String(saved?.score??ai?.score??'')};});
    requests=(s.reviewRequests||[]).filter(r=>r.status==='open');
    firstRequest=requests[0];
    requestIndex=firstRequest?rows.findIndex(row=>row.id===firstRequest.questionId):-1;
    index=queue.findIndex(q=>q.id===s.id);
    prev=queue[index-1];next=index<0?null:queue[index+1];
    cacheKey='hw-review-edits:'+userId+':'+s.id+':'+s.jobId;recovered=false;
    try{const cache=JSON.parse(sessionStorage.getItem(cacheKey));if(cache?.revision===(draft?.revision||0)){for(const edit of cache.rows||[]){const row=rows.find(q=>q.id===edit.id);if(row&&edit.value!==row.value){row.value=edit.value;recovered=true;}}}}catch{}
  }
  readStudent();
  root.innerHTML=`<section class="review-studio" aria-label="作答与分数复核" data-expanded="false"><header class="rv-header"><button type="button" class="rv-back" aria-label="返回${backLabel}">‹ <span>${backLabel}</span></button><div class="rv-heading"><strong></strong><details class="rv-title"><summary>${h(title)}</summary><div>${h(title)}</div></details></div><span class="rv-private"></span><nav class="rv-students" aria-label="切换学生"><button type="button" data-student="prev" ${prev?'':'disabled'} aria-label="上一位学生">‹</button><span></span><button type="button" data-student="next" ${next?'':'disabled'} aria-label="下一位学生">›</button></nav>${s.rubricSnapshot.some(q=>q.type==='short')?'<button type="submit" form="review-form" class="rv-mobile-release" hidden>发布</button>':''}<button type="button" class="rv-toggle-scores" aria-label="收起分数栏" aria-expanded="true">收起分数栏</button><details class="rv-work-menu"><summary aria-label="更多批阅操作">⋯</summary><div>${document.documentElement.dataset.teacherWorkspace?'<button type="button" data-open-teacher-mike>询问 Mike</button>':''}<button type="button" id="regrade" ${initial?.sheetReviewed||s.offlineMakeup?.mode==='upload'?'hidden':''} ${grading?'disabled':''}>重新批改</button><button type="button" data-review-correction hidden>查看本题订正</button><button type="button" id="return-work" ${initial?.sheetReviewed?'hidden':''} ${s.status==='returned'?'disabled':''}>退回重交</button></div></details></header><div class="rv-body"><section class="rv-document"><div class="rv-source-switch" ${s.choices?'':'hidden'} role="group" aria-label="切换复核资料"><button type="button" data-review-source="answer">学生作答</button><button type="button" data-review-source="question">本题原题</button><span class="rv-source-hint"></span></div><section class="rv-gallery" aria-label="学生作答"></section><section data-inline-feedback hidden aria-label="本题批注"></section></section><div class="rv-divider" role="separator" aria-label="调整分数栏宽度" aria-orientation="vertical" aria-valuemin="210" aria-valuemax="360" aria-valuenow="244" tabindex="0"></div><aside class="rv-score-panel" aria-label="待复核分数"><form id="review-form" novalidate><div class="rv-score-heading"><div><h2>待复核分数</h2><strong id="review-total">—</strong></div><button type="button" class="rv-expand" aria-expanded="false">查看分数 <span>⌃</span></button></div><div class="rv-mobile-question-nav"><button type="button" data-question="prev" aria-label="上一题">‹</button><span class="rv-current-question"></span><button type="button" data-question="next" aria-label="下一题">›</button></div><div class="rv-scores">${rows.map((q,i)=>`<div class="rv-score-row" data-grade data-qid="${h(q.id)}" data-active="${i===0}"><button type="button" class="rv-question-id" aria-label="选中第 ${q.n} 题">${q.n}</button><label><span class="sr-only">第 ${q.n} 题得分</span><input type="number" name="score" aria-label="第 ${q.n} 题得分" aria-describedby="rv-score-error-${i}" value="${h(q.value)}" min="0" step="any" inputmode="decimal" enterkeyhint="next" placeholder="待定" ${grading?'disabled':''}></label><span class="rv-max"><span data-score-symbol></span> / ${q.max}</span><button type="button" class="rv-reset" aria-label="恢复第 ${q.n} 题 初评分" title="恢复 初评分" hidden>↶</button><span class="rv-score-error" id="rv-score-error-${i}" hidden></span></div>`).join('')}</div><footer class="rv-score-footer"><div class="rv-save-line"><span id="review-count"></span><span id="review-save-status" role="status"></span><button type="button" class="rv-save-retry" hidden>重试保存</button></div><p class="rv-error" role="alert"></p><button type="submit" class="rv-publish" ${grading?'disabled':''}>${next&&!returnToQueue?'确认并发布，下一位':'确认并发布成绩'}</button><span class="rv-private-note">Enter 下一题 · Shift+Enter 上一题</span></footer></form></aside></div><dialog class="rv-return-dialog" aria-label="退回作业"><form><h2>退回重交</h2><label>退回说明（选填）<textarea name="reason" maxlength="1000" placeholder="告诉学生需要补充或重拍哪里"></textarea></label><p role="alert"></p><div><button type="button" data-close>取消</button><button type="submit">确认退回</button></div></form></dialog></section>`;
  const shell=root.querySelector('.review-studio'),$=q=>shell.querySelector(q),$$=q=>[...shell.querySelectorAll(q)],form=$('#review-form'),inputs=$$('[name=score]'),error=$('.rv-error'),cacheRows=()=>rows.filter(q=>q.value!==q.saved).map(q=>({id:q.id,value:q.value}));
  function paintStudent(){
    for(const player of $$('.rv-answer-audio')){player.pause();player.remove();}
    for(const el of $$('.rv-appeal,.rv-request-dialog,.rv-appeal-dot'))el.remove();
    if(requests.length){
      $('.rv-header').insertAdjacentHTML('afterend',`<div class="rv-appeal"><span>${requestIndex>=0?'学生对第 '+rows[requestIndex].n+' 题申请复核':'学生申请复核'}${requests.length>1?' · 共 '+requests.length+' 项':''}${firstRequest.reason?'：'+h(firstRequest.reason):''}</span><div class="rv-appeal-actions">${requestIndex>=0?'<button type="button" data-locate-request>定位第 '+rows[requestIndex].n+' 题</button>':''}<button type="button" data-review-requests>查看理由</button></div></div>`);
      shell.insertAdjacentHTML('beforeend',`<dialog class="rv-return-dialog rv-request-dialog" aria-label="学生复核申请"><h2>学生复核申请</h2>${requests.map(r=>`<article><strong>第 ${h(r.questionId)} 题</strong><p>${h(r.reason)}</p></article>`).join("")}<button type="button" data-close-requests>关闭</button></dialog>`);
    }
    bindRequests();
    $('.rv-heading strong').textContent=name;
    $('.rv-private').textContent=grading?'AI 批阅中':s.status==='published'?'成绩已发布':s.status==='returned'?'已退回重交':'待复核';
    $('.rv-students span').textContent=(index>=0?index+1:1)+' / '+(queue.length||1);
    $('[data-student=prev]').disabled=!prev;$('[data-student=next]').disabled=!next;
    const caption=s.status==='published'?'已发布成绩':'待复核分数';
    $('.rv-score-panel').setAttribute('aria-label',caption);
    $('.rv-score-heading h2').textContent=caption+(grading?' · 批阅中':'');
    $('[data-review-correction]').hidden=s.status!=='published';
    $('#regrade').hidden=!!initial?.sheetReviewed||s.offlineMakeup?.mode==='upload';
    $('#regrade').disabled=grading;
    $('#return-work').disabled=s.status==='returned';$('#return-work').hidden=!!initial?.sheetReviewed;
    $('.rv-return-dialog textarea').value='';$('.rv-return-dialog [role=alert]').textContent='';
    for(const box of $$('.rv-work-menu,.rv-title'))box.open=false;
    delete shell.dataset.saveProblem;saveErrorMessage='';error.textContent='';
    $('.rv-save-retry').hidden=true;$('#review-save-status').textContent=recovered?'已恢复草稿':'';
    // Keep original student audio with its rubric row, even in inline feedback mode.
    for(const [i,row] of $$('[data-grade]').entries()){
      const q=rows[i];
      inputs[i].value=q.value;
      if(requests.some(r=>String(r.questionId)===String(q.id)))row.querySelector('.rv-question-id').insertAdjacentHTML('afterend','<span class="rv-appeal-dot" aria-label="此题待复核" title="此题待复核">●</span>');
      const max=row.querySelector('.rv-max');
      max.querySelector('small')?.remove();
      if(s.choices&&s.rubricSnapshot[i].type==='choice'){
        const label=document.createElement('small');label.textContent='选 '+(s.choices[q.id]||'—');max.append(label);
      }
      const clips=s.responses?.[rows[i]?.id]?.audioClips||[];
      for(const [n,clip] of clips.entries()){
        const audio=document.createElement('audio');
        audio.controls=true;audio.preload='none';audio.className='rv-answer-audio';
        audio.setAttribute('aria-label','第 '+(i+1)+' 题学生语音 '+(n+1));
        audio.src='/api/homework/files/'+encodeURIComponent(clip.fileId);
        audio.addEventListener('click',e=>e.stopPropagation());
        audio.addEventListener('play',()=>{for(const other of $$('.rv-answer-audio'))if(other!==audio)other.pause()});
        row.append(audio);
      }
    }
  }
  const disposeMenus=bindDisclosureMenus(shell,'.rv-work-menu,.rv-title');
  let active=0,timer,closed=false,publishing=false,stopPoll,resizePointer=false,saveErrorMessage='';
  document.body.classList.add('review-active');
  let voice,saver,switching=false,resolving=false;
  function bindStudent(){
    paintStudent();
    voice=teacherVoice({csrf,key:cacheKey,submission:s,questions:rows,current:()=>active,onChange:update});
    $('.rv-expand').before(voice.button);
    voice.button.disabled=grading||s.status==='returned';
    saver=makeSaver();
  }
  const hasFrq=s.rubricSnapshot.some(q=>q.type==='short');
  const feedback=hasFrq?mountInlineFeedback($('[data-inline-feedback]'),{submission:s,initialFeedback,userId,api,onChange:()=>{if(!closed)update();}}):null;
  let gallery=null,galleryKey='',preferredSource=initialQuestion?'answer':'auto';if(!hasFrq&&!s.choices)gallery=mountReviewGallery($('.rv-gallery'),{files,text:s.text||'',storageKey:'hw-review-gallery:'+userId+':'+s.id});
  const valid=(q,i)=>q.value.trim()!==''&&validTeacherItemScore(Number(q.value))&&!inputs[i].validity.badInput;
  const persist=revision=>{try{const edits=cacheRows();if(edits.length)sessionStorage.setItem(cacheKey,JSON.stringify({revision,rows:edits}));else sessionStorage.removeItem(cacheKey);}catch{}};
  const makeSaver=()=>createReviewSaver({revision:draft?.revision||0,save:async(question,revision)=>{const value=await put('submissions/'+s.id+'/review-draft',{jobId:s.jobId,revision,question});const row=rows.find(q=>q.id===question.id);row.saved=String(question.score);return value.draft;},onChange:state=>{persist(state.revision);if(closed)return;if(!state.saving&&!state.pending.length&&!state.error&&!cacheRows().length)document.dispatchEvent(new Event('homework:saved'));shell.dataset.saveProblem=String(!!state.error);$('#review-save-status').textContent=state.error?'未保存':state.saving?'保存中…':state.pending.length?'待保存':recovered?'已恢复草稿':'已保存';$('.rv-save-retry').hidden=!state.error;if(state.error){saveErrorMessage=state.error.message;error.textContent=saveErrorMessage;$('.rv-save-retry').disabled=false;$('.rv-save-retry').textContent=state.error.status===409?'核对版本':'重试保存';}else if(saveErrorMessage){if(error.textContent===saveErrorMessage)error.textContent='';saveErrorMessage='';}update();}});
  function update(){
    const missing=rows.filter((q,i)=>!valid(q,i)).length,max=rows.reduce((n,q)=>n+q.max,0),total=rows.reduce((n,q)=>n+(Number(q.value)||0),0);
    $('#review-total').textContent=(missing?'—':Number(total.toFixed(4)))+' / '+max;
    $('#review-count').textContent=missing?missing+' 题待定分':rows.length+' 题';
    rows.forEach((q,i)=>{inputs[i].disabled=grading||publishing;const el=inputs[i].closest('[data-grade]'),changed=q.initial!==null&&q.value!==''&&Number(q.value)!==q.initial;el.dataset.changed=String(changed);el.querySelector('.rv-reset').hidden=!changed||q.initial===null;inputs[i].setAttribute('aria-invalid',String(!valid(q,i)));const message=el.querySelector('.rv-score-error'),show=q.value.trim()!==''&&!valid(q,i)||inputs[i].validity.badInput;message.hidden=!show;message.textContent=show?'请输入有效的非负得分':'';
      const status=questionResult({score:q.value.trim()!==''&&valid(q,i)?Number(q.value):null,maxPoints:q.max});
      el.dataset.questionResult=status.key;
      const symbol=el.querySelector('[data-score-symbol]');
      symbol.textContent=status.symbol;symbol.title=status.label;symbol.setAttribute('aria-label',status.label);
});
    const published=s.status==='published';
    const changed=rows.some(q=>Number(q.value)!==s.publishedGrade?.questions?.find(item=>item.id===q.id)?.score);
    const notes=feedback?.hasChanges()||voice.dirty(),canPublish=!published||changed||requests.length||notes;
    const publish=$('.rv-publish');
    publish.hidden=!canPublish;
    const caption=published&&!changed&&!requests.length&&notes?'发布批注':hasFrq?'发布成绩与批注':published?'更新成绩':next&&!returnToQueue?'确认并发布，下一位':'确认并发布成绩';
    if(publish.textContent!==caption)publish.textContent=caption;
    publish.disabled=!canPublish||grading||publishing||missing>0||!!saver.snapshot().error;
    const mobile=$('.rv-mobile-release');
    if(mobile){mobile.hidden=publish.hidden;mobile.disabled=publish.disabled;mobile.setAttribute('aria-label',caption);
      mobile.textContent=caption==='确认并发布，下一位'?'发布并继续':caption.startsWith('更新')?'更新成绩':caption==='发布批注'?'发布批注':'发布成绩';}

  }
  function select(index,focus=false){const previous=active;active=Math.max(0,Math.min(rows.length-1,index));$$('[data-grade]').forEach((el,i)=>{el.dataset.active=String(i===active);el.querySelector('.rv-question-id').setAttribute('aria-pressed',String(i===active));});const q=s.rubricSnapshot[active],inline=q?.type==='short';
    if(previous!==active)enterQuestion($('.rv-document'));
    if(previous!==active||!shell.dataset.evidenceReady){
      shell.dataset.evidenceReady='true';const plain=$('.rv-document>.rv-gallery');plain.hidden=inline;
      $('.rv-source-switch').hidden=inline||!s.choices;
      if(inline){gallery?.destroy();gallery=null;galleryKey='';void feedback.show(q.id);}
      else{void feedback?.show(null);if(s.choices||hasFrq)showEvidence(preferredSource);}
    }$('.rv-current-question').textContent='第 '+rows[active]?.n+' 题';$('[data-question=prev]').disabled=active===0;$('[data-question=next]').disabled=active===rows.length-1;if(focus){inputs[active]?.focus({preventScroll:true});inputs[active]?.closest('[data-grade]')?.scrollIntoView({block:'nearest',behavior:'instant'});}}
  function showEvidence(source){
   const q=s.rubricSnapshot.find(q=>q.id===rows[active]?.id),qn=q?s.rubricSnapshot.indexOf(q)+1:'—',evidence=questionReviewEvidence(s,q?.id,source),kind=evidence.source,key=q?.id+':'+kind;
   $$('[data-review-source]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.reviewSource===kind)));$('[data-review-source=question]').disabled=!q?.questionImages?.length&&!q?.prompt;
   $('.rv-source-hint').textContent='第 '+qn+' 题'+(evidence.fallback==='answer'?' · 本题无作答，暂看原题':evidence.fallback==='question'?' · 本题缺原题，暂看作答':kind==='answer'&&!s.responses?.[q?.id]&&!s.choices?.[q?.id]?' · 完整作答':'');
   if(galleryKey===key)return;galleryKey=key;gallery?.destroy();gallery=kind==='question'&&q.questionImages?.length?mountQuestionSlices($('.rv-gallery'),q.questionImages):mountReviewGallery($('.rv-gallery'),{files:evidence.files.map(id=>files.find(f=>f.id===id)).filter(Boolean),text:evidence.text,label:'第 '+qn+' 题'+(kind==='question'?'原题':'学生作答'),storageKey:'hw-review-gallery:'+userId+':'+s.id+':'+key});
  }
  $$('[data-review-source]').forEach(b=>b.onclick=()=>{preferredSource=b.dataset.reviewSource;showEvidence(preferredSource);});
  function changed(i){rows[i].value=inputs[i].value;select(i);if(valid(rows[i],i))saver.set(rows[i].id,Number(rows[i].value));persist(saver.snapshot().revision);update();clearTimeout(timer);timer=setTimeout(()=>void saver.flush().catch(()=>{}),450);}
  inputs.forEach((input,i)=>{input.addEventListener('input',()=>changed(i));input.addEventListener('focus',()=>select(i));input.addEventListener('blur',()=>{clearTimeout(timer);void saver.flush().catch(()=>{});});input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();select(Math.max(0,Math.min(i+(e.shiftKey?-1:1),rows.length-1)),true);}});});
  $$('.rv-question-id').forEach((b,i)=>b.onclick=()=>select(i,true));$$('.rv-reset').forEach((b,i)=>b.onclick=()=>{inputs[i].value=rows[i].initial;changed(i);});
  for(const b of $$('[data-question]'))b.onclick=()=>select(active+(b.dataset.question==='prev'?-1:1));
  function expand(value){shell.dataset.expanded=String(value);$('.rv-expand').setAttribute('aria-expanded',String(value));$('.rv-expand').innerHTML=value?'收起分数 <span>⌄</span>':'查看分数 <span>⌃</span>';}
  $('.rv-expand').onclick=()=>expand(shell.dataset.expanded!=='true');
  $('.rv-toggle-scores').onclick=()=>{const value=shell.dataset.scoresHidden!=='true';shell.dataset.scoresHidden=String(value);const btn=$('.rv-toggle-scores');btn.setAttribute('aria-expanded',String(!value));btn.setAttribute('aria-label',value?'展开分数栏':'收起分数栏');btn.textContent=value?'展开分数栏':'收起分数栏';};
  const divider=$('.rv-divider');function setWidth(width){const next=Math.max(210,Math.min(360,width));shell.style.setProperty('--score-width',next+'px');divider.setAttribute('aria-valuenow',Math.round(next));}
  divider.onpointerdown=e=>{resizePointer=true;divider.setPointerCapture(e.pointerId);e.preventDefault();};divider.onpointermove=e=>{if(resizePointer)setWidth(shell.getBoundingClientRect().right-e.clientX);};divider.onpointerup=divider.onpointercancel=()=>resizePointer=false;divider.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();setWidth(Number(divider.getAttribute('aria-valuenow'))+(e.key==='ArrowLeft'?16:-16));}};
  // Keep both columns attached during the read. Switch the identity, scores and
  // answer together only after the old draft is saved and the new read succeeds.
  async function advance(target,published=false){
    const route='review/'+encodeURIComponent(target);
    if(!loadStudent||!hasFrq||s.rubricSnapshot[active]?.type!=='short')return go(route);
    const qid=String(rows[active].id);
    let packet;
    try{packet=await loadStudent(target,qid);}
    catch(e){
      if(closed)return;
      if(published)return go(route);
      throw e;
    }
    if(closed)return;
    if(!packet)return go(route);
    const first=packet.initialFeedback;
    if(first?.submissionId!==target||first.question!==qid||!first.data?.documents)return go(route);
    if(!packet.commit())return;
    clearTimeout(stopPoll);
    voice.destroy();voice.button.remove();
    s=packet.submission;queue=packet.queue;name=packet.name;files=packet.files;
    readStudent();bindStudent();
    feedback.replaceStudent(s,first,qid);
    beginStudent();
  }
  async function leave(route,target){
    if(publishing||switching||closed||resolving)return;
    const focus=shell.contains(document.activeElement)?document.activeElement:null;
    switching=true;clearTimeout(timer);
    shell.setAttribute('aria-busy','true');
    try{
      if(cacheRows().some(edit=>{const i=rows.findIndex(q=>q.id===edit.id);return !valid(rows[i],i);}))throw Error('请先填写有效分数，或恢复 初评分');
      shell.inert=true;
      await Promise.all([saver.flush(),feedback?.flush()]);
      if(closed)return;
      if(target)await advance(target);else go(route);
    }catch(e){if(!closed){expand(true);error.textContent=e.message;toast(e.message);}}
    finally{
      switching=false;shell.inert=false;shell.removeAttribute('aria-busy');
      if(!closed&&target&&focus?.matches('[data-student]')&&!focus.disabled)focus.focus({preventScroll:true});
    }
  }
  const correctionButton=$('[data-review-correction]');
  if(correctionButton)correctionButton.onclick=()=>{if(!rows[active])return;Object.assign(correctionButton.dataset,{s:s.studentId,a:s.assignmentId,q:rows[active].id,submission:s.id});correctionButton.closest('details').open=false;openCorrectionEvidence(correctionButton);};
  $('.rv-back').onclick=()=>leave(backRoute);$$('[data-student]').forEach(b=>b.onclick=()=>leave(null,(b.dataset.student==='prev'?prev:next).id));
  $('.rv-save-retry').onclick=async()=>{
    if(switching||publishing||resolving)return;
    resolving=true;error.textContent='';
    try{
      if(saver.snapshot().error?.status===409){
        const {submission:latest}=await api('submissions/'+encodeURIComponent(s.id));
        if(closed)return;
        const remote=latest.teacherReviewDraft,edits=new Set(saver.snapshot().pending.map(q=>q.id));
        if(latest.jobId!==s.jobId||['returned','queued','grading'].includes(latest.status)){error.textContent='作答版本或批阅状态已变，请返回后重新打开。';return;}
        const remoteScore=row=>remote?.questions.find(q=>q.id===row.id)?.score??latest.publishedGrade?.questions?.find(q=>q.id===row.id)?.score??row.initial;
        const local=rows.filter(q=>edits.has(q.id));
        const describe=read=>local.map(q=>'第 '+q.n+' 题　'+(read(q)??'—')+' / '+q.max).join('\n');
        const choice=await compareDrafts({title:'评分草稿版本冲突',local:describe(q=>q.value),remote:(remote?.savedAt?new Date(remote.savedAt).toLocaleString()+'\n':'')+describe(remoteScore)});
        if(!choice||closed)return;
        rows.forEach((q,i)=>{q.saved=String(remoteScore(q)??'');if(choice==='remote'||!edits.has(q.id))inputs[i].value=q.value=q.saved;});
        saver.rebase(remote?.revision||0,{discard:choice==='remote'});
      }
      await saver.flush();
    }catch(e){error.textContent=e.message;}finally{resolving=false;}
  };
  form.onsubmit=async e=>{
    e.preventDefault();if(switching||publishing||resolving||grading||$('.rv-publish').disabled)return;const missing=rows.findIndex((q,i)=>!valid(q,i));if(missing>=0){expand(true);select(missing,true);error.textContent='请填写所有题目的有效分数';return;}
    publishing=true;feedback?.lock(true);update();error.textContent='';
    try{
      clearTimeout(timer);const [,refs]=await Promise.all([saver.flush(),feedback?.flush()]);
      const notesOnly=s.status==='published'&&!requests.length&&rows.every(q=>Number(q.value)===s.publishedGrade?.questions?.find(v=>v.id===q.id)?.score);
      if(notesOnly)await post('submissions/'+s.id+'/publish-feedback',{feedbackDrafts:refs||[],voiceFeedback:voice.payload()});
      else await post('submissions/'+s.id+'/publish',{questions:rows.map(q=>({id:q.id,score:Number(q.value),needsReview:false})),jobId:s.jobId,reviewRevision:saver.snapshot().revision,voiceFeedback:voice.payload(),...(refs?{feedbackDrafts:refs}:{})});
      voice.clear();sessionStorage.removeItem(cacheKey);toast(notesOnly?'批注已发布':refs?.length?'成绩与批注已发布':'成绩已发布');if(closed)return;
      if(next&&!returnToQueue){
        shell.inert=true;shell.setAttribute('aria-busy','true');
        try{await advance(next.id,true);}finally{shell.inert=false;shell.removeAttribute('aria-busy');}
      }else go(backRoute);
    }catch(e){error.textContent=e.message;}finally{publishing=false;feedback?.lock(false);if(!closed)update();}
  };
  $('#regrade').onclick=async()=>{if(publishing||switching||resolving)return;resolving=true;try{await Promise.all([saver.flush(),feedback?.flush()]);$('#regrade').disabled=true;await post('submissions/'+s.id+'/regrade');if(!closed)reload();}catch(e){error.textContent=e.message;$('#regrade').disabled=false;}finally{resolving=false;}};
  const dialog=$('.rv-return-dialog');dialog.addEventListener('close',()=>{if(!closed)$('.rv-work-menu>summary')?.focus({preventScroll:true});});$('#return-work').onclick=()=>{if(publishing)return;dialog.showModal();$('.rv-work-menu').open=false;};$('[data-close]').onclick=()=>dialog.close();dialog.querySelector('form').onsubmit=async e=>{e.preventDefault();const button=dialog.querySelector('[type=submit]');button.disabled=true;try{await Promise.all([saver.flush(),feedback?.flush()]);await post('submissions/'+s.id+'/return',{reason:dialog.querySelector('textarea').value});go(backRoute);}catch(e){dialog.querySelector('[role=alert]').textContent=e.message;}finally{button.disabled=false;}};
  let requestDialog;
  function bindRequests(){
    requestDialog=$('.rv-request-dialog');
    if(requestDialog){
      $('[data-review-requests]').onclick=e=>openWorkspaceDialog(requestDialog,e.currentTarget);
      $('[data-close-requests]').onclick=()=>requestDialog.close();
      const locate=$('[data-locate-request]');
      if(locate)locate.onclick=()=>{
        if(shell.dataset.scoresHidden==='true')$('.rv-toggle-scores').click();
        expand(true);
        select(requestIndex,true);
        if(inputs[requestIndex]?.disabled)$$('.rv-question-id')[requestIndex]?.focus();
      };
    }
  }
  const beforeUnload=e=>{if(cacheRows().length||saver.snapshot().pending.length){e.preventDefault();e.returnValue='';}};
  const online=()=>{if(saver.snapshot().error?.status!==409)void saver.flush().catch(()=>{});};window.addEventListener('beforeunload',beforeUnload);window.addEventListener('online',online);
  const viewport=window.visualViewport;
  const viewportSize=()=>{
    const vp=measureSafeViewport();
    if(vp.virtualKeyboardOpen||vp.inset){shell.style.height=vp.room+'px';shell.style.top=vp.offsetTop+'px';}
    else{shell.style.height='';shell.style.top='';}
  };
  viewport?.addEventListener('resize',viewportSize);viewport?.addEventListener('scroll',viewportSize);window.addEventListener('mike:viewport-change',viewportSize);viewportSize();
  function beginStudent(){
    rows.forEach((q,i)=>{if(q.value!==q.saved&&valid(q,i))saver.set(q.id,Number(q.value));});if(recovered)timer=setTimeout(()=>void saver.flush().catch(()=>{}),450);
    update();if(s.error)error.textContent=s.error;
    if(grading){const watched=s;const poll=async()=>{if(closed||watched!==s)return;try{if(!document.hidden){const result=await readSubmissionStatus(api,s.id);if(closed||watched!==s)return;if(result.status!==s.status){reload();return;}}}catch{}if(!closed&&watched===s)stopPoll=setTimeout(poll,6000);};stopPoll=setTimeout(poll,6000);}
  }
  bindStudent();
  select(Math.max(0,rows.findIndex(q=>String(q.id)===initialQuestion)));
  beginStudent();
  return ()=>{disposeMenus();closed=true;clearTimeout(timer);clearTimeout(stopPoll);persist(saver.snapshot().revision);void saver.flush().catch(()=>{});voice.destroy();feedback?.destroy();gallery?.destroy();dialog.close();requestDialog?.close();window.removeEventListener('beforeunload',beforeUnload);window.removeEventListener('online',online);window.removeEventListener('mike:viewport-change',viewportSize);viewport?.removeEventListener('resize',viewportSize);viewport?.removeEventListener('scroll',viewportSize);document.body.classList.remove('review-active');};
}
