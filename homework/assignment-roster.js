import {bindDisclosureMenus} from './disclosure-menu.js?v=turn-1218';
import {rosterStatus} from './assignment-card-template.js';
import {detailShell,bindDetailTabs,assignmentFilters,bindAssignmentFilters} from './assignment-shell.js';
import {assignmentCourse,courseLabel} from './course-scope.js';
import {openIndividualDeadlines} from './individual-deadlines.js';
import {hasPublishedScore,isUngradedSubmission} from './roster-status.js';
import {scoreGrid} from './score-grid.js';
import {mountReviewPanel} from './learning-evidence.js';
import {openDiscussion} from './study-workflow.js';
import {classKey} from './course-scope.js';
import {assignmentOpensLater} from './assignment-navigation.js';
import {viewMemory} from './view-memory.js';
import {mountReviewLinkEditor} from './review-links.js';
import {highlightText} from './search-text.js';
import {openScoreEntry,scoreMaximum} from './score-entry.js';
export async function showAssignmentRoster(ctx,id,initialFilter=null,initialClass,origin,opening){
 const {state,main,api,h,head,link,date,toast,metadata,paperSurface,bindPaperSurface,bindPreviews}=ctx;
 const fromHistory=origin==='published';
 const backLink=link(fromHistory?'reviews/published':'assignments',fromHistory?'返回已出分作业':'返回作业','roster-back');
 const version=state.routeVersion;
 const assignmentPath='assignments/'+encodeURIComponent(id);
 let a,fullAssignment,data;
 try{
   data=opening||await api(assignmentPath+'/roster?questionScores=1&view=overview');
   if(version!==state.routeVersion)return;
   a=data.assignment;
   if(!a){fullAssignment=(await api(assignmentPath)).assignment;a=fullAssignment;}
 }catch(e){
   if(version!==state.routeVersion)return;
   main.innerHTML=`<section class="paper">${head('','作答名单','',backLink)}<p role="alert">${h(e.message||'班级名单暂未同步。')}</p><button class="secondary" id="roster-retry">重试</button></section>`;
   main.querySelector('#roster-retry').onclick=()=>showAssignmentRoster(ctx,id,initialFilter,initialClass,origin);return;
 }
 if(version!==state.routeVersion)return;
 const memory=viewMemory(state.user.id+':roster:'+id);let filter=initialFilter||memory.get('filter','all'),term=origin==='scores'?'':memory.get('term',''),classId=initialClass??memory.get('classId',''),tab='submissions';
 const returnRoute=()=>'overview/'+encodeURIComponent(id)+'/'+filter+'/'+encodeURIComponent(classId||'all-classes')+(fromHistory?'/published':'');
 const reviewLink=(route,label,kind)=>link(route+'/roster/'+returnRoute().slice('overview/'.length),label,kind);
 const offline=Boolean(a.offline||a.format==='score');
 const opensLater=assignmentOpensLater(a),missingLabel=opensLater?'待开始':'未提交';
 const filters=offline?[['all','全部'],['recorded','已录分'],['unrecorded','待录分']]:[['all','全部'],['submitted','已提交'],['ungraded','未出分'],['missing',missingLabel],['review','待处理'],['published','已出分']];
 if(!filters.some(([v])=>v===filter))filter='all';
 const classes=data.classes||a.classIds.map(id=>({id,name:state.classes.find(c=>classKey(c.id)===classKey(id))?.name||'历史班级'}));if(classId)classId=classes.find(c=>classKey(c.id)===classKey(classId))?.id||'';
 const canReview=a.published&&(!offline||a.offlineEdition||a.supportsCorrectionReview);
 const embedded=document.documentElement.dataset.teacherWorkspace==='true';
 const entry=!a.sheetPublication&&a.published&&((a.hasRubric??a.rubric?.length)||data.rows.some(r=>r.sheet?.questions?.length));
 const students=`${classes.length>1?`<label class="roster-class-label">查看班级 <select id="roster-class" aria-label="筛选班级"><option value="">全部班级</option>${classes.map(c=>`<option value="${h(c.id)}">${h(c.name)}</option>`).join('')}</select></label>`:''}<div class="roster-toolbar">${assignmentFilters(filters,offline?'录分状态':'提交状态',filter,'roster-filter')}<div class="roster-search"><input id="roster-search" type="search" placeholder="搜索姓名或账号" aria-label="搜索姓名或账号"></div></div><p class="sr-only" id="roster-count" role="status"></p><div id="roster-rows" ${offline?"":"data-work-scroll"}></div><div id="paper-entry-rows" hidden></div>`;
 const tabs=[
   {key:'submissions',label:offline?'学生成绩':'学生提交',panel:'students',content:students},
   ...(entry?[{key:'entry',label:'纸笔录入',panel:'students'}]:[]),
   {key:'paper',label:'题纸与要求'},
   {key:'chapters',label:'复习章节'},
   ...(canReview&&embedded?[{key:'corrections',label:'订正验收'}]:[])
 ];
 const meta=[courseLabel(assignmentCourse(a,classes)),a.sheetPublication?'纸笔收卷':offline?'线下录分':['mcq','mixed'].includes(a.format)?'在线题纸':'附件上传',
   classes.map(c=>c.name).join(' · '),opensLater?'尚未开放，'+date(a.opensAt)+' 开始':'',a.dueAt?(a.sheetPublication?'首次发布 ':'截止 ')+date(a.dueAt):''];
 const actions=(a.sheetPublication?(embedded?'<button type="button" class="secondary" data-scans data-batch="'+h(a.sheetBatchKey)+'">查看收卷</button>':''):link('edit/'+id,'编辑作业','secondary'))+(['mcq','mixed'].includes(a.format)?link('mcq-analysis/'+id,'逐题分析','secondary'):'' )+(a.published&&classes.length&&(a.hasQuestions??a.questions?.length)?'<button type="button" class="secondary" data-discussion-admin>同伴思路记录</button>':'');
 main.innerHTML='<section class="paper roster-paper assignment-detail">'+detailShell({
   h,head,title:a.title,meta,back:backLink,actions,tabs
 })+'</section>';
 const $=s=>main.querySelector(s),scrollRoot=!offline && main.id==='homework-main' ? $('#roster-rows') : main.closest('#teacher-content')||main;
 const paper=$('.roster-paper');
 const toolbar=$('.roster-toolbar');
 // Move the actual actions, including Back, so listeners and IDs survive rotation.
 const compact=matchMedia('(max-width:780px)');
 const tools=$('.paper-head .actions');
 let releaseTools;
 function layoutTools(){
   if(!embedded||!tools)return;
   releaseTools?.();
   if(!compact.matches)return;
   const refocus=tools.contains(document.activeElement);
   const menu=document.createElement('details');
   menu.className='roster-more';
   menu.innerHTML='<summary aria-label="作业工具">•••</summary>';
   tools.before(menu);
   menu.append(tools);
   const unbind=bindDisclosureMenus(paper,'.roster-more');
   if(refocus)menu.firstElementChild.focus({preventScroll:true});
   menu.addEventListener('click',e=>{
     if(e.target.closest('button,a')){
       menu.open=false;
       if(menu.contains(document.activeElement))menu.firstElementChild.focus({preventScroll:true});
     }
   });
   releaseTools=()=>{
     const current=document.activeElement;
     const restore=menu.open||menu.contains(current);
     unbind();
     menu.replaceWith(tools);
     if(restore&&tools.isConnected){
       // The embedded roster hides its first Back link. Keep the focused
       // action when possible, otherwise use the first visible control.
       const actions=[...tools.querySelectorAll('a[href],button:enabled')].filter(x=>x.getClientRects().length&&getComputedStyle(x).visibility==='visible');
       (actions.includes(current)?current:actions[0])?.focus({preventScroll:true});
     }
     releaseTools=null;
   };
 }
 layoutTools();
 compact.addEventListener('change',layoutTools);
 const resizeFilters=new ResizeObserver(showFilter);
 resizeFilters.observe(toolbar.querySelector('.filter-tabs'));
 function showFilter(){
   const selected=toolbar.querySelector('[aria-pressed="true"]');
   if(!selected||!compact.matches)return;
   const rail=selected.parentElement,rect=selected.getBoundingClientRect(),bounds=rail.getBoundingClientRect();
   if(rect.left<bounds.left||rect.right>bounds.right)rail.scrollLeft+=rect.left-bounds.left-8;
 }
 const totals=document.createElement('label');totals.className='entry-totals';
 totals.innerHTML='<input type="checkbox"> 显示总分列';const totalsBox=totals.firstElementChild;
 totalsBox.checked=memory.get('showTotals',false);
 paper.toggleAttribute('data-show-totals',totalsBox.checked);
 totalsBox.onchange=()=>{paper.toggleAttribute('data-show-totals',totalsBox.checked);memory.set({showTotals:totalsBox.checked});};
 toolbar.append(totals);
 let entryGrid,entryData,loadingEntry=false;
 async function loadEntries(){
   if(loadingEntry)return;
   loadingEntry=true;
   try{
     const fresh=await api('assignments/'+encodeURIComponent(id)+'/roster?paperEntries=1');
     if(version!==state.routeVersion)return;
     entryData=fresh.rows;
     if(!entryGrid){const {paperEntryGrid}=await import('./paper-entry-grid.js');if(version!==state.routeVersion)return;entryGrid=paperEntryGrid({api,userId:state.user.id,assignmentId:id,h,toast,reload:async()=>{data=await api('assignments/'+encodeURIComponent(id)+'/roster?questionScores=1');await loadEntries();}});}
     draw();
   }catch(e){if(tab==='entry')$('#paper-entry-rows').textContent=e.message;}finally{loadingEntry=false;}
 }
 let closeReview;
 if(canReview&&!embedded){
     const host=document.createElement('section');
     host.className='evidence-review';
     host.innerHTML='<button type="button" class="secondary" aria-expanded="false" aria-controls="roster-correction-review">订正验收</button><div id="roster-correction-review" hidden></div>';
     $('#assignment-students').prepend(host);
     const toggle=host.querySelector('button'), panel=host.querySelector('div');
     toggle.onclick=()=>{
       panel.hidden=!panel.hidden;
       toggle.setAttribute('aria-expanded',String(!panel.hidden));
       closeReview?.();
       closeReview=panel.hidden?null:mountReviewPanel(panel,ctx,a,data.rows);
       if(panel.hidden)panel.replaceChildren();
     };
 }
 const admin=$('[data-discussion-admin]');let notesDialog;
 if(admin)admin.onclick=()=>notesDialog=openDiscussion({api,user:state.user,assignmentId:id,version:a.version,classes:[...classes].sort((x,y)=>Number(y.id===classId)-Number(x.id===classId)),trigger:admin,teacher:true});
 $('#roster-search').value=term;if($('#roster-class'))$('#roster-class').value=classId;
 $('#roster-rows').addEventListener('click',e=>{
   const button=e.target.closest('[data-extend-for]');
   if(!button)return;
   const studentId=button.dataset.extendFor;
   openIndividualDeadlines(ctx,a,{studentId,classId,onSaved:({extended})=>{
     const row=data.rows.find(r=>r.id===studentId);
     if(row)row.extended=extended;
     button.dataset.extended=String(extended);
     button.textContent=extended?'已延期':'延期';
   }});
 });
 const save=()=>memory.set({filter,term,classId,top:scrollRoot.scrollTop});
 let scoreDialog;
 const grid=offline?scoreGrid({api,userId:state.user.id,assignmentId:id,h,link:reviewLink,toast,reload:async()=>{data=await api('assignments/'+encodeURIComponent(id)+'/roster?questionScores=1');draw();}}):null;
 let visibleReviewIds=[];
 const onClick=async e=>{
  const itemButton=e.target.closest('[data-roster-questions]');
  if(itemButton){
   if(itemButton.disabled)return;itemButton.disabled=true;
   try{const {openOfflineQuestionEntry}=await import('./offline-question-entry.js');
    scoreDialog=await openOfflineQuestionEntry(main,{api,assignmentId:id,studentId:itemButton.dataset.rosterQuestions,trigger:itemButton,
      onSaved:async()=>{toast('逐题成绩已保存');const fresh=await api('assignments/'+encodeURIComponent(id)+'/roster?questionScores=1');if(version!==state.routeVersion)return;data=fresh;draw();},onError:e=>toast(e.message)});
   }catch(error){toast(error.message);}finally{itemButton.disabled=false;}
   return;
  }
  const button=e.target.closest('[data-roster-score]');
  if(button){
   const row=data.rows.find(r=>r.id===button.dataset.rosterScore);if(!row||button.disabled)return;
   button.disabled=true;
   try{
    const submission=row.submissionId?(await api('submissions/'+encodeURIComponent(row.submissionId))).submission:null;
    if(version!==state.routeVersion)return;
    const grade=submission?.publishedGrade;
    scoreDialog=openScoreEntry(main,{title:row.name+' · 录分',score:grade?.total,maxPoints:grade?.maxPoints||scoreMaximum(a,data.rows.map(r=>r.grade)),editMax:!a.maximumEdited,allowExtraCredit:true,allowBlank:true,trigger:button,
      onSave:values=>api('assignments/'+encodeURIComponent(id)+'/students/'+encodeURIComponent(row.id)+'/score',{method:'PATCH',body:{...values,submissionId:submission?.id||null,revision:grade?grade.revision||1:0}}),
      onSaved:async()=>{toast('成绩已保存');const fresh=await api('assignments/'+encodeURIComponent(id)+'/roster?questionScores=1');if(version!==state.routeVersion)return;data=fresh;draw();},onError:e=>toast(e.message)});
   }catch(error){toast(error.message);}finally{button.disabled=false;}
   return;
  }
  const anchor=e.target.closest('.roster-action a,.sg-detail');if(anchor){
    save();memory.set({selected:anchor.getAttribute('href'),reviewRoute:returnRoute(),reviewIds:visibleReviewIds});
    state.gradeReturn=null;
  }
 };
 main.addEventListener('click',onClick);
 state.viewCleanup=()=>{compact.removeEventListener('change',layoutTools);resizeFilters.disconnect();releaseTools?.();grid?.destroy();entryGrid?.destroy();closeReview?.();notesDialog?.close();scoreDialog?.close();save();main.removeEventListener('click',onClick);};
 state.restoreView=()=>{scrollRoot.scrollTo({top:memory.get('top',0),behavior:'instant'});const selected=[...main.querySelectorAll('.roster-action a')].find(a=>a.getAttribute('href')===memory.get('selected',''));selected?.focus({preventScroll:true});};
 const label=r=>({queued:'排队中',grading:'批阅中',needs_review:r.scoreReady?'待复核':'分数待确认',published:'已出分',returned:'已退回补充'})[r.status]||'—';
 const matches=r=>filter==='all'||filter==='review'&&r.needsReview||filter==='published'&&hasPublishedScore(r)||filter==='ungraded'&&isUngradedSubmission(r)||r.state===filter;
 function draw(){
  const editor=main.querySelector(".score-entry-inline"),editingStudent=editor?.closest("[data-student]")?.dataset.student||editor?.dataset.student; if(editor){editor.dataset.student=editingStudent||"";editor.remove();}

  const rosterRows=tab==='entry'&&entryData?entryData:data.rows;
  const scoped=classId?rosterRows.filter(r=>r.classIds.some(id=>classKey(id)===classKey(classId))):rosterRows;
  const submitted=scoped.filter(r=>r.state==='submitted').length,missing=scoped.filter(r=>r.state==='missing').length;
  const published=scoped.filter(hasPublishedScore).length,review=scoped.filter(r=>r.needsReview).length;
  const counts={all:scoped.length,ungraded:scoped.filter(isUngradedSubmission).length,submitted,missing,review,published,recorded:scoped.filter(r=>r.state==='recorded').length,unrecorded:scoped.filter(r=>r.state==='unrecorded').length};
  for(const [v,label] of filters){const button=main.querySelector('[data-roster-filter="'+v+'"]');button.textContent=label+' '+counts[v];}
  showFilter();
  const rows=scoped.filter(r=>matches(r)&&(!term||[r.name,r.username].some(v=>String(v||'').toLocaleLowerCase().includes(term.toLocaleLowerCase()))));
  visibleReviewIds=rows.map(r=>r.examResult?.submission||r.submissionId).filter(Boolean);
  $('#roster-count').textContent=rows.length+' 名学生';
  $('#roster-rows').hidden=tab==='entry';$('#paper-entry-rows').hidden=tab!=='entry';
  if(tab==='entry'){if(entryGrid)entryGrid.render($('#paper-entry-rows'),rows,rosterRows);else $('#paper-entry-rows').textContent='正在读取作答…';return;}
  if(grid){grid.render($('#roster-rows'),rows,data.rows);return;}
  const showDeadlines=a.published&&!offline&&!a.sheetPublication;
  $('#roster-rows').classList.toggle('has-deadlines',showDeadlines);
  function submissionTag({state,optionalHistory}){
    if(optionalHistory&&state==='unassigned')return rosterStatus('自愿补做','neutral',h);
    if(offline){
      if(state==='recorded')return rosterStatus('已录分','submitted',h);
      if(state==='unrecorded')return rosterStatus('待录分','pending',h);
    }else{
      if(state==='madeup')return rosterStatus('已补考','submitted',h);
      if(state==='submitted')return rosterStatus('已提交','submitted',h);
      if(state==='missing')return rosterStatus(missingLabel,opensLater?'neutral':'missing',h);
    }
    return rosterStatus('—','neutral',h);
  }
  const deadlineButton=r=>!showDeadlines||r.historical?'':`
    <button class="roster-extend" type="button" data-extend-for="${h(r.id)}" data-extended="${Boolean(r.extended)}"
      aria-haspopup="dialog" aria-label="为${h(r.name)}设置个人延期">${r.extended?'已延期':'延期'}</button>`;
  $('#roster-rows').innerHTML=rows.length?`<div class="roster-table-head"><span>学生 / 班级</span><span>${offline?"录分":"提交"}</span><span>${offline?"成绩状态":"批阅进度"}</span><span>成绩</span><span>操作</span>${showDeadlines?'<span>个人延期</span>':''}</div><div class="roster-rows">${rows.map(r=>`<article class="student-submission-row" data-student="${h(r.id)}"><div class="roster-person"><strong>${highlightText(r.name,term)}</strong><small>${r.username?highlightText(r.username,term)+' · ':''}${r.classIds.map(c=>h(classes.find(x=>classKey(x.id)===classKey(c))?.name||'历史班级')).join(' · ')}${r.historical?' · 历史记录':''}</small></div>${submissionTag(r)}<span class="roster-progress">${r.zeroRetry?'零分待重做':offline&&!r.offlineMakeup?(r.grade?'已公布':'—'):h(label(r))}${r.submittedAt&&!offline?`<small>${date(r.submittedAt)}</small>`:''}</span><span class="roster-score">${r.examResult?(r.examResult.conflict?'待选定成绩':r.examResult.score+' / '+r.examResult.max+'<small>补考</small>'):r.grade?r.grade.total+' / '+r.grade.maxPoints+(r.pendingUpdate?'<small>原成绩 · 待更新</small>':''):'—'}</span><div class="roster-action">${r.examResult?.submission?reviewLink('review/'+r.examResult.submission,'查看补考卷','secondary'):offline&&!r.offlineMakeup?`<button type="button" class="roster-edit" data-roster-questions="${h(r.id)}">逐题</button>${r.hasItemScores?reviewLink('review/'+r.submissionId,'详情','roster-detail'):`<button type="button" class="roster-edit" data-roster-score="${h(r.id)}">总分</button>`}`:r.submissionId?reviewLink('review/'+r.submissionId,offline?(r.offlineMakeup?'查看补交':r.hasItemScores?'逐题改分':'查看成绩'):r.needsReview&&r.scoreReady?'核对分数':'查看作答',r.needsReview&&r.scoreReady?'primary':'secondary'):'<span class="hint">'+(offline?'等待录分':opensLater?'尚未开放':'等待提交')+'</span>'}</div>${deadlineButton(r)}</article>`).join('')}</div>`:'<div class="empty-inline"><p>没有符合条件的学生。</p><button type="button" class="secondary" id="roster-clear">清除筛选</button></div>';
  if(editor){const host=[...main.querySelectorAll('[data-student]')].find(el=>el.dataset.student===editingStudent);if(host)host.append(editor);else $('#roster-rows').prepend(editor);}
  $('#roster-clear')?.addEventListener('click',()=>{filter='all';term='';classId='';$('#roster-search').value='';if($('#roster-class'))$('#roster-class').value='';main.querySelectorAll('[data-roster-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rosterFilter==='all')));draw();save();$('#roster-search').focus();});
 }
 bindAssignmentFilters(main,'roster-filter',value=>{filter=value;draw();save();});
 $('#roster-search').oninput=e=>{term=e.target.value.trim();draw();save();};$('#roster-class')?.addEventListener('change',e=>{classId=e.target.value;draw();save();});
 let correctionVersion=0;
 async function showCorrections(){
   const requested=++correctionVersion;
   const panel=$('#assignment-corrections');
   panel.innerHTML='<p role="status">正在读取订正记录…</p>';
   try{
     const [{mountCorrectionDesk},{createCorrectionMedia}]=await Promise.all([import('../teacher/correction-desk.js?v=turn-1218'),import('../teacher/correction-media.js'),
       import('../teacher/startup.js?v=review-1220').then(({loadTeacherStyles})=>loadTeacherStyles('corrections'))]);
     if(requested!==correctionVersion||tab!=='corrections'||version!==state.routeVersion||!panel.isConnected)return;
     const owner={user:state.user};
     closeReview=()=>owner.viewCleanup?.();
     await mountCorrectionDesk({main:panel,hw:api,state:owner,createCorrectionMedia,scopeKind:'work',scopeId:id,initialClass:classId,showBack:false,toast});
   }catch(error){if(tab==='corrections'&&panel.isConnected)panel.textContent=error.message;}
 }
 let paperReady=false,chaptersReady=false;
 bindDetailTabs(paper,async next=>{
   if(tab==='entry')entryGrid?.remember();
   if(tab==='corrections'){correctionVersion++;closeReview?.();closeReview=null;}
   tab=next;
   memory.set({lastTab:tab});
   if(tab==='entry'){draw();if(!entryData)await loadEntries();}else if(tab==='submissions')draw();if(tab==='corrections')await showCorrections();if(tab==='chapters'&&!chaptersReady){chaptersReady=true;await mountReviewLinkEditor($('#assignment-chapters'),ctx,id);}if(tab==='paper'&&!paperReady){$('#assignment-paper').textContent='正在打开题纸…';try{fullAssignment??=(await api(assignmentPath)).assignment;if(version!==state.routeVersion)return;const sheet=fullAssignment.publishedPaper||fullAssignment;
 const rows=fullAssignment.published?fullAssignment.rubric:fullAssignment.draftRubric||fullAssignment.rubric;
 const questions=(rows||[]).map(q=>({
   id:q.id,maxPoints:q.maxPoints,questionImages:q.questionImages||[],
   prompt:q.questionImages?.length&&q.sliceOnly&&!q.promptSupplement?'':q.prompt,
   paperLocation:sheet.locations?.find(v=>String(v.id)===String(q.id))
 }));
 const slices=new Set(questions.flatMap(q=>q.questionImages));
 // Only standalone files need metadata. Per-question images load on demand.
 const questionFiles=(sheet.questionFiles||[]).filter(id=>!slices.has(id));
 await metadata(questionFiles);
 if(version!==state.routeVersion)return;
 const panel=$('#assignment-paper');
 panel.innerHTML=paperSurface({...fullAssignment,...sheet,questions,questionFiles});
 // Keep PDF anchors and all slices of an image question in their reading column.
 if(questions.length>1 && !slices.size && !questionFiles.length){
   const items=panel.querySelectorAll('.assignment-brief > .published-question');
   if(items.length){
     const grid=document.createElement('div');
     grid.className='paper-text-questions';
     items[0].before(grid);
     grid.append(...items);
   }
 }
 bindPreviews(panel);bindPaperSurface(panel);paperReady=true;
 }catch(e){$('#assignment-paper').textContent=e.message;}}});
 draw();
 if((origin==='scores'&&!offline)||(!initialFilter&&memory.get('lastTab','')==='entry'))main.querySelector('[data-detail="entry"][role="tab"]')?.click();
}
