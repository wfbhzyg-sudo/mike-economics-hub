import {moveQuestion,shuffleQuestions,bindBankDrag} from './bank-order.js';
import {fitPanels} from '../homework/fit-panels.js';
import {bindWeekly,weeklyEnabled} from '../homework/weekly-schedule.js';
import {previewLesson} from '../assets/live/entry.js';
import {usageLabel,openUsage,renderAudienceUsage} from '../homework/question-usage.js';
import {removeClosedDialog} from '../homework/workspace-dialogs.js';
import {mountWorkspaceFilters} from '../homework/workspace-filters.js';
import {undoToast} from '../homework/workspace-undo.js';
import {categoryField,calculatorPolicyField} from '../homework/assessment-category.js';
import {scoreModeField} from '../homework/assignment-navigation.js';
import {paperCheckButton} from '../homework/paper-check.js';
import {accuracyOptions} from '../homework/accuracy-filter.js';
import {subjectInfo,unitCourse} from '../homework/subject-catalog.js';
import {audiencePicker, bindAudiencePicker} from '/homework/audience-picker.js';
import {libraryCourses,teacherSubjectMenu} from '../homework/course-scope.js';
import {bindDisclosureMenus} from '../homework/disclosure-menu.js?v=turn-1218';
import {gradingFields, readGradingPoints} from '../homework/library-grading.js';
import {cedLabel, lastAssessedTopic} from '../homework/library-packs.js';
import {mountCropEditor} from './crop-editor.js';
import {bankAdditions,bankCanPick,savedBankDraft,bankMatch, bankStem, draftKey, openBankPreview, readBankDraft, writeBankDraft} from './question-bank.js';
import {highlightText, escapeHTML as h} from '../homework/search-text.js';

export function createBankWorkspace({$, $$, badge, empty, hw, main, state, table, toast}) {
  const bankState={course:'all',unit:'',topic:'',skill:'',type:'',status:'all',usage:'',q:'',page:1,selected:new Map(),catalog:null};
  let bankOwner='',undoSelection=null,cartPage=0;
  const cartPageSize=60;
  const bulkOrigin=new Map();
  function bankRate(q){
   const stat=bankState.rates?.[q.id];
   return stat && String(q.version||1)===stat.version ? stat : null;
  }
  function bankUsesRates(){return Boolean(bankState.accuracySort || bankState.maxAccuracy);}

  function persistBank() {
   try { writeBankDraft(localStorage,bankOwner,bankState); }
   catch { toast('浏览器无法保存选题，离开前请完成组卷。'); }
  }
  let bankCourses;
  function bankUnits(){
   return (bankState.catalog?.units||[]).filter(u=>!u.archived&&(bankState.course==='all'||unitCourse(u)===bankState.course));
  }
  // Only retain a few pages in this workspace. Check the server revision on
  // every reuse, including after a role change, edit or return from publishing.
  const pages=new Map();
  const endpoint='library/questions?unit=all&view=bank';
  function parameters(filters){
   const p=new URLSearchParams();
   for(const key of ['course','unit','topic','topicEnd','skill','type','status','usage','accuracySort','maxAccuracy','q']){
    if(filters[key])p.set(key==='unit'?'scopeUnit':key,String(filters[key]).trim());
   }
   return p;
  }
  async function pageData(filters,signal){
   const params=parameters(filters);
   if(filters===bankState&&bankCourses?.size===1&&bankCourses.has(filters.course))params.set('course','all');
   params.set('page',filters.page||1);
   const key=state.user.id+'|'+params.toString(),cached=pages.get(key);
   if(cached?.revision)params.set('knownRevision',cached.revision);
   const data=await hw(endpoint+'&'+params,signal?{signal}:undefined);
   if(signal?.aborted)return;
   const result=data.unchanged&&cached?.revision===data.revision?cached:data;
   if(!Array.isArray(result?.questions)||!Number.isInteger(result.total))throw Error('题库版本已更新，请刷新页面');
   pages.delete(key);pages.set(key,result);
   if(pages.size>6)pages.delete(pages.keys().next().value);
   return result;
  }
  async function loadQuestions(ids,signal){
   const chunks=[];
   for(let i=0;i<ids.length;i+=40)chunks.push(ids.slice(i,i+40));
   const rows=[];
   // Bound concurrency even when restoring a large selection.
   for(let i=0;i<chunks.length;i+=3){
    const batch=await Promise.all(chunks.slice(i,i+3).map(group=>{
     const query=new URLSearchParams(group.map(id=>['id',id]));
     return hw(endpoint+'&op=ids&'+query,{signal});
    }));
    for(const data of batch)rows.push(...data.questions);
   }
   return rows;
  }
  function acceptPage(data){
   Object.assign(bankState,{allPicked:null,questions:data.questions,total:data.total,page:data.page,
    hasEligible:data.hasEligible,rates:data.rates,loading:false,error:false});
   for(const q of data.questions)if(bankState.selected.has(q.id))bankState.selected.set(q.id,q);
  }
  function bankUnitLabel(t){return String(t||'').match(/Unit\s*\d+/i)?.[0]||t||'';}
  function bankQuestionRow(q){
   const selected=bankState.selected.has(q.id),img=q.questionImages?.[0];
   const text=bankStem(q),stem=text||('题目 '+(q.number||'')),term=bankState.q.trim(),match=bankMatch(q,term);
   const title=match?.field==='题面'?match.snippet:stem.slice(0,108)+(stem.length>108?'…':'');
   const rate=bankRate(q);
   const rateText=bankUsesRates()&&q.type==='choice' ? (rate?' · 首答 '+Number((100*rate.correct/rate.total).toFixed(1))+'%（'+rate.correct+'/'+rate.total+'）':' · 样本不足') : '';
   const extra=match&&match.field!=='题面'?match.field+' · '+highlightText(match.snippet,term):'';
   const last=lastAssessedTopic(q);
   const topic=q.topic?'Topic '+q.topic:bankUnitLabel(q.unitTitle||q.unitId);
   const detail=[bankState.course==='all'?bankCourses.get(q.course):'',q.cedPaper?cedLabel(q):topic,
    q.cedPaper?'':cedLabel(q)||q.topicTitle||'',last&&q.unitId!==q.course+'-unit-'+last.split('.')[0]?'归包 Topic '+last:''].filter(Boolean).map(h).join(' · ');
   return `<article class="bank-row ${selected?'is-selected':''}" data-bank-q="${h(q.id)}"><button type="button" class="bank-pick" data-bank-pick="${h(q.id)}" ${selected||bankCanPick(q)?'':'disabled'} aria-pressed="${selected}" aria-label="${selected?'移出':'加入'}：${h(stem.slice(0,40))}">${selected?'✓':'+'}</button><button type="button" class="bank-row-preview${text?'':' bank-visual'}" data-bank-preview="${h(q.id)}" aria-label="查看第 ${h(q.number||'')} 题原题 · ${h(title)}"><span class="bank-thumb">${img?`<img decoding="async" fetchpriority="low" data-thumb="/api/homework/files/${encodeURIComponent(img)}" alt="">`:'无图'}</span><span class="bank-copy"><strong>${highlightText(q.number||'',term)}. ${highlightText(title,term)}</strong><small>${extra||detail}${rateText}${q.status!=='ready'?' · '+badge('待核对','warn'):''}</small></span></button><div class="bank-use-meta">${usageLabel(q)}<span class="bank-answer">${q.type==='choice'?'答案 '+h(q.answer||'—'):'FRQ'}</span>${q.canEdit!==false&&q.status!=='ready'?`<button type="button" class="bank-crop-btn" data-bank-crop="${h(q.id)}" title="手动框选图表">补图</button>`:''}</div></article>`;
  }
  function bankSelectedMarkup(){
   const items=[...bankState.selected.values()],unset=items.filter(q=>q.type==='short'&&!(q.maxPoints>0)).length,points=items.reduce((sum,q)=>sum+(Number(q.maxPoints)||(q.type==='choice'?1:0)),0);
   // Keep both cart views bounded even if all results span thousands of questions.
   const pages=Math.ceil(items.length/cartPageSize);
   cartPage=Math.max(0,Math.min(cartPage,pages-1));
   const offset=cartPage*cartPageSize;
   const pager=pages>1?`<div class="bank-cart-pages"><button type="button" class="tw-button tw-small" data-cart-page="-1" ${!cartPage?'disabled':''}>上一页</button><span>${cartPage+1} / ${pages}</span><button type="button" class="tw-button tw-small" data-cart-page="1" ${cartPage+1>=pages?'disabled':''}>下一页</button></div>`:'';
   const heading=`<div class="bank-cart-head">
    <div><strong>已选 ${items.length} 题</strong><p>${unset?'已知 '+points+' 分 · '+unset+' 题待设满分':'共 '+points+' 分'}</p></div>
    ${items.length?`<button type="button" class="tw-button tw-small" data-bank-shuffle ${items.length<2?'disabled':''}>打乱顺序</button>
     <button type="button" class="tw-text" data-bank-clear>清空</button>`:undoSelection?'<button type="button" class="tw-text" data-bank-undo>撤销清空</button>':''}
   </div>`;
   const rows=items.slice(offset,offset+cartPageSize).map((q,i)=>{
    const index=offset+i,number=index+1;
    const source=[bankCourses.get(q.course),q.number?'原题 '+q.number:''].filter(Boolean).join(' · ');
    const name=bankStem(q)||source||'题目 '+number;
    return `<li data-position="${index}">
     <button type="button" class="bank-grip" data-bank-grip draggable="false" ${items.length<2?'disabled':''} aria-label="拖动第 ${number} 题调整顺序" title="拖动或按 ↑ ↓ 调整顺序">
      <span>${number}</span><svg viewBox="0 0 16 10" width="16" height="10" fill="currentColor" aria-hidden="true"><path d="M1 1h3v3H1zm5.5 0h3v3h-3zM12 1h3v3h-3zM1 6h3v3H1zm5.5 0h3v3h-3zM12 6h3v3h-3z"/></svg>
     </button>
     <p title="${h(name)}">${h(name.slice(0,160))}</p>
     <small title="${h(source)}">${h(source)}</small>
     <div class="bank-cart-move">
      <button type="button" data-bank-move="-1" data-bank-id="${h(q.id)}" aria-label="上移第 ${number} 题" ${index===0?'disabled':''}>↑</button>
      <button type="button" data-bank-move="1" data-bank-id="${h(q.id)}" aria-label="下移第 ${number} 题" ${number===items.length?'disabled':''}>↓</button>
      <button type="button" data-bank-remove="${h(q.id)}" aria-label="移出第 ${number} 题">×</button>
     </div></li>`;
   }).join('');
   const body=items.length?`<ol class="bank-cart-list" start="${offset+1}">${rows}</ol>${pager}`:'<div class="bank-cart-empty"><strong>还没有选题</strong></div>';
   return {html:heading+body,count:items.length,points,unset};
  }
  function drawBankCart(){
   const root=$('#bank-cart');if(!root)return;
   const cart=bankSelectedMarkup();
   for(const host of [root,$('#bank-cart-dialog [data-bank-cart-body]')].filter(Boolean)){
    const scroll=host.querySelector('.bank-cart-list')?.scrollTop||0;
    host.innerHTML=cart.html;
    const list=host.querySelector('.bank-cart-list');if(list)list.scrollTop=scroll;
   }
   const bar=$('#bank-mobile-cart');if(bar){bar.hidden=cart.count===0&&!undoSelection;bar.querySelector('[data-bank-count]').textContent=cart.count;bar.querySelector('[data-bank-points]').textContent=cart.unset?'满分待确认':cart.points+' 分';}
   const layout=$('.bank-workspace-layout');if(layout)layout.dataset.cartEmpty=String(cart.count===0&&!undoSelection);
   $('#bank-build')?.classList.toggle('tw-primary',cart.count===0);
   const pub=$('#bank-publish');if(pub){pub.disabled=cart.count===0;pub.classList.toggle('tw-primary',cart.count>0);pub.textContent=cart.count?'已选组卷 · '+cart.count:'用已选题组卷';}
   $('[data-bank-publish-quick]')?.toggleAttribute('disabled',cart.count===0);
  }
  // Native lazy loading can start 25 full-resolution originals together.
  // Keep connections free for paging, preview and live filters.
  let stopThumbnails;
  function observeThumbnails(box){
   const waiting=new Set(),active=new Set();
   let stopped=false;
   function pump(){
    if(stopped)return;
    for(const img of waiting){
     if(active.size>=2)break;
     waiting.delete(img);
     active.add(img);
     observer.unobserve(img);
     const done=()=>{active.delete(img);pump();};
     img.addEventListener('load',done,{once:true});
     img.addEventListener('error',done,{once:true});
     img.src=img.dataset.thumb;
    }
   }
   const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
     if(isIntersecting&&!target.hasAttribute('src'))waiting.add(target);
     else waiting.delete(target);
    }
    pump();
   });
   for(const img of box.querySelectorAll('img[data-thumb]'))observer.observe(img);
   return ()=>{
    stopped=true;observer.disconnect();waiting.clear();
    for(const img of active)img.removeAttribute('src');
    active.clear();
   };
  }
  function drawSelectAll(){
   const {questions:page,total,loading,error}=bankState;
   const all=$('#bank-select-all');
   const completed=bankState.allPicked;
   const exhausted=completed&&completed.filter===parameters(bankState).toString()&&completed.total===total&&completed.ids.every(id=>bankState.selected.has(id));
   all.disabled=loading||error||bankState.picking||!total||Boolean(exhausted)||
    (total===page.length&&!bankAdditions(page,bankState.selected).length);
   all.textContent=bankState.picking?'选取中…':'全选题目';
   all.title='跨页加入当前筛选结果，跳过已选、重复及不可用的题目';
  }
  function drawBankPicks(){
   drawSelectAll();
   for(const button of $$('#bank-list [data-bank-pick]')){
    const selected=bankState.selected.has(button.dataset.bankPick);
    if(button.getAttribute('aria-pressed')===String(selected))continue;
    button.closest('.bank-row').classList.toggle('is-selected',selected);
    button.setAttribute('aria-pressed',String(selected));
    button.setAttribute('aria-label',button.getAttribute('aria-label').replace(/^(移出|加入)/,selected?'移出':'加入'));
    button.textContent=selected?'✓':'+';
   }
  }
  function drawBankList(){
   stopThumbnails?.();stopThumbnails=null;
   const {questions:page,total,loading,error}=bankState;
   const pages=Math.max(1,Math.ceil(total/40));
   drawSelectAll();
   $('[data-bank-reset]').disabled=!(bankState.unit||bankState.topic||bankState.skill||bankState.type||bankState.q||bankState.status!=='all'||bankState.usage||bankUsesRates());
   const bulk=$('[data-bank-bulk]');
   bulk.hidden=!bankUsesRates();
   bulk.disabled=loading||error||!bankState.hasEligible;
   bankState.filterView?.update();
   const box=$('#bank-list');
   box.setAttribute('aria-busy',String(loading));
   $('#bank-count').textContent=loading?'正在读取题目…':error?'读取失败':'共 '+total+' 道';
   box.inert=loading;
   $('#bank-pager').inert=loading;
   if(loading)return;
   if(error){
     box.innerHTML='<button type="button" class="tw-button" data-bank-retry>重试</button>';
     $('#bank-pager').replaceChildren();return;
   }
   box.innerHTML=page.length?page.map(bankQuestionRow).join(''):(bankState.maxAccuracy?empty('没有符合这组条件的题目','仅统计至少 5 人首答的选择题。可放宽正确率门槛，或扩大 Topic 范围。'):empty('没有匹配的题目','调整课程、单元、题型或关键词后再试。'));
   stopThumbnails=observeThumbnails(box);
   $('#bank-pager').innerHTML=`<button class="tw-button tw-small" data-bank-page="prev" ${bankState.page<=1?'disabled':''}>上一页</button><span>第 ${bankState.page} / ${pages} 页</span><button class="tw-button tw-small" data-bank-page="next" ${bankState.page>=pages?'disabled':''}>下一页</button>`;
  }
  function toggleBank(id,focus=true){
   if(bankState.selected.has(id))bankState.selected.delete(id);
   else{
    const q=bankState.questions.find(x=>x.id===id);
    if(!bankCanPick(q))return toast('请先补全原题或完成核对');
    if(!bankAdditions([q],bankState.selected).length)return toast('已选择相同题面');
    bulkOrigin.delete(q.id);bankState.selected.set(id,q);
   }
   undoSelection=null;persistBank();
   drawBankPicks();drawBankCart();
   if(focus)[...$$('[data-bank-pick]')].find(x=>x.dataset.bankPick===id)?.focus({preventScroll:true});
  }
  async function openAssembledPapers(){
   const dlg=document.createElement('dialog');dlg.className='tw-dialog bank-papers-dialog';
   dlg.setAttribute('aria-labelledby','bank-papers-title');
   const opener=document.querySelector('[data-bank-papers]');
   dlg.innerHTML='<header class="form-sheet-head"><h2 id="bank-papers-title">已组作业</h2><a href="#work/trash" class="paper-trash">回收站</a><button type="button" aria-label="关闭" autofocus data-close>×</button></header><div data-papers aria-live="polite">正在读取…</div><p class="tw-form-error" role="alert"></p>';
   dlg.onclick=e=>{
    if(e.target!==dlg)return;
    const r=dlg.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();
   };
   document.body.append(dlg);dlg.showModal();
   const close=()=>dlg.close();dlg.querySelector('[data-close]').onclick=close;
   window.addEventListener('hashchange',close,{once:true});
   dlg.onclose=()=>{window.removeEventListener('hashchange',close);removeClosedDialog(dlg);opener?.focus({preventScroll:true});};
   try{
    const box=dlg.querySelector('[data-papers]'),out=dlg.querySelector('.tw-form-error');
    let list=[];
    async function reload(){
     if(!dlg.open)return;
     const {papers}=await hw('library/assembled-papers');
     if(!dlg.open)return;
     list=papers;
     const scroll=box.scrollTop;
     box.innerHTML=papers.length?table(['作业','状态',''],papers.map((a,i)=>`<tr><td>${a.published?h(a.title):`<a class="saved-edit" href="#work/edit/${encodeURIComponent(a.id)}" aria-label="编辑草稿：${h(a.title)}">${h(a.title)}</a>`}</td><td>${a.published?'已发布':'草稿'}</td><td><div class="saved-controls" data-index="${i}">${a.published?'':`<a class="tw-button tw-small saved-edit-link" href="#work/edit/${encodeURIComponent(a.id)}">编辑</a>`}<button class="tw-button tw-small" data-paper="${h(a.id)}">下载题纸</button><button class="tw-button tw-small" data-paper-more aria-label="更多操作：${h(a.title)}" aria-haspopup="dialog">⋯</button></div></td></tr>`),false):'还没有已保存的组卷';
     box.scrollTop=scroll;
    }
    box.onclick=async e=>{
     const b=e.target.closest('button');if(!b||b.disabled)return;
     const a=list[b.closest('[data-index]').dataset.index];
     const {paperMenu,printSaved,archiveDraft}=await import('./saved-papers.js');
     if(!b.isConnected)return;
     const run=async task=>{
      out.textContent='';b.disabled=true;b.setAttribute('aria-busy','true');
      try{await task();}catch(error){if(dlg.open)out.textContent=error.message;}
      finally{b.disabled=false;b.removeAttribute('aria-busy');}
     };
     const print=kind=>run(()=>printSaved(a,kind,b,state));
     if(b.hasAttribute('data-paper'))return print('book');
     const post=(path,body)=>hw(path,{method:'POST',body});
     paperMenu(b,a,{print,...(!a.published?{
      edit:()=>location.hash='work/edit/'+encodeURIComponent(a.id),
      archive:()=>run(()=>archiveDraft({trigger:b,a,post,refresh:reload}))
     }:{})});
    };
    await reload();
   }catch(error){dlg.querySelector('[data-papers]').textContent=error.message;}
  }
  async function openBankPublish({items=[...bankState.selected.values()],title='',keepCart=false}={}){
   if(!items.length)return toast('先从题库选择题目');
   const start=location.hash;
   let weekly;
   try{weekly=await weeklyEnabled(hw);}catch(e){return toast(e.message);}
   if(start!==location.hash)return;
   const classes=state.meta.classes.filter(c=>!c.archived);
   const clientId=crypto.randomUUID(),dlg=document.createElement('dialog');dlg.className='tw-dialog bank-publish-dialog';
   const leave=()=>dlg.close();window.addEventListener('hashchange',leave,{once:true});
   dlg.addEventListener('close',()=>{window.removeEventListener('hashchange',leave);removeClosedDialog(dlg);},{once:true});
   dlg.innerHTML=`<form class="tw-dialog-form"><h2>题库组卷</h2><div class="bank-paper-tools-bar"><span>已选 ${items.length} 题</span><button type="button" class="tw-button tw-small" data-bank-pdf>打印导出</button></div>
   ${audiencePicker(classes,{},h)}<details data-audience-history hidden></details>
   <label class="tw-field"><span>作业名称</span><input name="title" required maxlength="120" value="${h(title||(items.length>1?'题库组卷 · '+new Date().toISOString().slice(0,10):'题库练习'))}"></label>
   ${gradingFields(items,h)}
   <div class="assignment-schedule">${categoryField()}<label class="tw-field"><span>作业截止时间（可选）</span><input name="dueAt" type="datetime-local"></label><label class="tw-field"><span>订正截止时间（留空不限）</span><input name="correctionDueAt" type="datetime-local"></label></div>
   <details class="assignment-settings"><summary>评分与提交设置</summary>${scoreModeField()}${calculatorPolicyField()}<label class="tw-check"><input type="checkbox" name="allowLate" checked><span>允许补交</span></label></details><p class="tw-form-error" role="alert"></p>
   <div class="tw-dialog-actions"><button type="button" class="tw-button" data-bank-cancel>取消</button><button type="submit" name="draft" class="tw-button">保存草稿</button><button class="tw-button tw-primary" type="submit">发布作业</button></div></form>`;
   document.body.append(dlg);dlg.showModal();dlg.querySelector('[data-bank-cancel]').onclick=()=>dlg.close();
   const schedule=bindWeekly(dlg,weekly);
   const pdf=dlg.querySelector('[data-bank-pdf]');
   pdf.onclick=async()=>{
    const f=pdf.form,err=f.querySelector('.tw-form-error');err.textContent='';
    for(const el of f.querySelectorAll('[data-library-points]'))if(!el.reportValidity())return;
    pdf.disabled=true;
    try{
     const {showPrintKit}=await import('./print-kit.js');
     if(dlg.open)showPrintKit({items,title:f.elements.title.value.trim()||'题库组卷',
       points:readGradingPoints(f),calculator:f.elements.calculatorPolicy.value,csrf:state.csrf,trigger:pdf});
    }catch(error){err.textContent=error.message;}
    finally{pdf.disabled=false;}
   };
   const readAudience=bindAudiencePicker(dlg.querySelector('.audience-picker'),{classes,value:{},escape:h,students:()=>hw('students'),change:v=>renderAudienceUsage(dlg.querySelector('[data-audience-history]'),items,v.classIds)});
   paperCheckButton(dlg.querySelector('[data-bank-pdf]'),async()=>({questions:items,audience:{...readAudience(),dueAt:dlg.querySelector('[name=dueAt]').value},classes,students:(await hw('students')).students,title:dlg.querySelector('[name=title]').value}));
   dlg.querySelector('form').onsubmit=async e=>{
    e.preventDefault();const f=e.currentTarget,err=f.querySelector('.tw-form-error'),draft=e.submitter?.name==='draft';
    const audience=readAudience();err.textContent='';
    if(!draft&&(!audience.classIds.length||Object.values(audience.individualRecipients).some(ids=>!ids.length))){err.textContent='请选择班级或学生';return;}
    const buttons=[...f.querySelectorAll('button[type=submit]')];buttons.forEach(b=>b.disabled=true);
    try{
     const {assignment}=await hw('library/publish',{method:'POST',body:{clientId,draft,...audience,assessmentCategory:f.elements.assessmentCategory.value,scoreMode:f.elements.scoreMode.value,calculatorPolicy:f.elements.calculatorPolicy.value,maxPointsByQuestion:readGradingPoints(f),title:f.elements.title.value.trim(),dueAt:f.elements.dueAt.value?new Date(f.elements.dueAt.value).toISOString():null,correctionDueAt:f.elements.correctionDueAt.value?new Date(f.elements.correctionDueAt.value).toISOString():null,allowLate:f.elements.allowLate.checked,...schedule(),questionIds:items.map(q=>q.id),versions:items.map(q=>q.version||1)}});
     dlg.close();if(!keepCart){bankState.selected.clear();undoSelection=null;try{localStorage.removeItem(draftKey(bankOwner));}catch{}}
     toast(draft?'草稿已保存':'作业已发布');
     location.hash=draft?'work/edit/'+assignment.id:'work/assignments';
    }catch(error){err.textContent=error.message;buttons.forEach(b=>b.disabled=false);}
   };
  }
  const bankSubjectName=id=>id==='all'?'全部学科':bankCourses.get(id);
  function drawBankSkills(){
   const control=$('#bank-skill');
   const course=bankState.course==='all'
    ?unitCourse(bankState.unit||bankState.topic.split('|')[0])||'all':bankState.course;
   const groups=[];
   for(const [id,name] of bankCourses){
    if(course!=='all'&&id!==course)continue;
    const codes=bankState.skillOptions[id];
    if(!codes?.length)continue;
    const labels=subjectInfo(id)?.skills||[];
    const options=[...codes].sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).map(code=>{
     const family=labels.find(s=>s.id===Number(code));
     const title='Skill '+code+(family?' · '+family.name:'')+(course==='all'?' · '+name:'');
     return `<option value="${h(id+'|'+code)}">${h(title)}</option>`;
    });
    groups.push(`<optgroup label="${h(name)}">${options.join('')}</optgroup>`);
   }
   control.innerHTML='<option value="">技能</option>'+groups.join('')+'<option value="unmapped">未标注 Skill</option>';
   control.value=bankState.skill;
   if(control.selectedIndex<0)control.value=bankState.skill='';
  }
  function drawBankFacets(){
   const units=bankUnits();
   const active=units.find(u=>u.id===bankState.unit);
   if(!active)bankState.unit='';
   const options=active?[active]:units;
   const groups=options.map(u=>`<optgroup label="${h(u.title)}">${u.topics.map(t=>`<option value="${h(u.id+'|'+t.id)}">${h(t.id+' '+(t.name||t.title||''))}</option>`).join('')}</optgroup>`).join('');
   const unit=$('#bank-unit'),topic=$('#bank-topic');
   unit.innerHTML='<option value="">全部单元</option>'+units.map(u=>`<option value="${h(u.id)}">${h(bankState.course==='all'?(bankCourses.get(unitCourse(u))||'')+' · '+bankUnitLabel(u.title):bankUnitLabel(u.title))}</option>`).join('');
   unit.value=bankState.unit;
   topic.innerHTML='<option value="">全部 Topic</option>'+groups+'<option value="unmapped">未归类</option>';
   topic.value=bankState.topic;
   if(topic.selectedIndex<0)topic.value=bankState.topic='';
   const rangeEnd=$('#bank-topicEnd');
   const [unitId,startId]=bankState.topic.split('|');
   const choices=(options.find(u=>u.id===unitId)?.topics||[]);
   const start=choices.findIndex(t=>t.id===startId);
   const later=start<0?[]:choices.slice(start+1);
   if(!later.some(t=>t.id===bankState.topicEnd))bankState.topicEnd='';
   rangeEnd.innerHTML='<option value="">仅此 Topic</option>'+later.map(t=>`<option value="${h(t.id)}">至 ${h(t.id)}</option>`).join('');
   rangeEnd.value=bankState.topicEnd;rangeEnd.hidden=!later.length;
   drawBankSkills();
   const current=$('.bank-subject summary span');
   if(current)current.textContent=bankSubjectName(bankState.course);
   for(const button of $$('[data-bank-course]')){
    const selected=button.dataset.bankCourse===bankState.course;
    button.setAttribute('aria-pressed',String(selected));
   }
  }
  function knownRevision(){return bankOwner===state.user.id && bankState.questions ? bankState.revision || '' : '';}
  async function bank(catalogRequest){
   const version=state.version,owner=state.user.id;
   const fresh=owner!==bankOwner;
   let storage;try{storage=localStorage;}catch{}
   if(fresh){pages.clear();bankCourses=null;}
   const saved=savedBankDraft(storage,owner);
   const ids=fresh?saved.ids:[...bankState.selected.keys()];
   const filters=fresh?{...readBankDraft(storage,owner,[]),page:1,q:''}:{...bankState};
   const initialKey=parameters(filters).toString();
   const restore=async()=>{
    if(ids.length<=120)return loadQuestions(ids);
    const items=[];
    for(let start=0;start<ids.length;start+=4000){
     const data=await hw(endpoint+'&op=cart',{method:'POST',body:{ids:ids.slice(start,start+4000)}});
     if(version!==state.version||owner!==state.user.id)return [];
     items.push(...data.questions);
    }
    return items;
   };
   const [catalog,initial,selected]=await Promise.all([catalogRequest||hw('library/catalog'),pageData(filters),restore()]);
   if(version!==state.version||owner!==state.user.id)return;
   bankState.catalog=catalog;
   bankCourses=libraryCourses(catalog.units);
   if(!bankCourses.size){
    pages.clear();bankOwner='';bankState.selected.clear();undoSelection=null;
    main.innerHTML=empty('暂无可用题库','','<a class="tw-button" href="#work/new/upload">上传作业</a>');
    return;
   }
   const choices=[...bankCourses.keys()];
   if(choices.length>1)choices.unshift('all');
   if(fresh)Object.assign(bankState,readBankDraft(storage,owner,selected,bankCourses),{page:1,q:''});
   bankOwner=owner;undoSelection=null;
   bankState.selected=new Map(selected.map(q=>[q.id,q]));
   if(!choices.includes(bankState.course))bankState.course=choices[0];
   bankState.skillOptions=initial.skillOptions||{};
   bankState.allPicked=null;bankState.picking=false;
   bulkOrigin.clear();if(fresh)cartPage=0;
   const hasAudit=initial.canAudit;
   const current=()=>version===state.version&&state.user.id===owner;
   let pending,timer,selectionRequest;
   function refresh(delay=0){
    clearTimeout(timer);pending?.abort();selectionRequest?.abort();bankState.picking=false;
    const controller=pending=new AbortController();
    const signal=AbortSignal.any([controller.signal,AbortSignal.timeout(25000),...(state.controller?[state.controller.signal]:[])]);
    bankState.loading=true;bankState.error=false;drawBankList();
    const read=async()=>{
     try{
      const data=await pageData(bankState,signal);
      if(!current()||controller.signal.aborted)return;
      if(!data)throw Error('读取超时');
      acceptPage(data);drawBankCart();
      if(JSON.stringify(data.skillOptions)!==JSON.stringify(bankState.skillOptions)){
       const old=bankState.skill;
       bankState.skillOptions=data.skillOptions||{};drawBankSkills();
       if(old!==bankState.skill){persistBank();refresh();return;}
      }
     }catch(error){
      if(!current()||controller.signal.aborted)return;
      bankState.loading=false;bankState.error=true;
     }
     drawBankList();
    };
    if(delay)timer=setTimeout(read,delay);else void read();
   }
   const switcher=choices.length===1
    ? `<span class="bank-subject" data-bank-subject="${h(choices[0])}">${h(bankSubjectName(choices[0]))}</span>`
    : teacherSubjectMenu(choices.map(id=>({id,label:bankSubjectName(id)})),bankState.course,{attribute:'bank-course',className:'bank-subject'});
   main.innerHTML=`<div class="bank-head">${switcher}
    <div class="bank-head-actions"><button type="button" id="bank-build" class="tw-button" aria-haspopup="dialog">一键组卷</button><button class="tw-button tw-primary" id="bank-publish" disabled>用已选题组卷</button><button type="button" class="tw-button" data-bank-papers>已组作业</button>${hasAudit?'<details class="work-tools bank-more"><summary>题库维护</summary><div class="work-tools-menu"><a href="#bank/crop">图表待补</a><a href="#bank/issues">学生题面反馈</a></div></details>':'<a class="tw-button" href="#bank/issues">学生题面反馈</a>'}</div></div>
    <div id="bank-filter-anchor"><div class="bank-workspace-filters" role="group" aria-label="筛选题目">
    <select id="bank-unit" aria-label="单元"></select><select id="bank-topic" aria-label="Topic"></select><select id="bank-topicEnd" aria-label="结束 Topic"></select>
    <select id="bank-type" aria-label="题型"><option value="">题型</option><option value="choice">MCQ</option><option value="short">FRQ</option></select>
    <select id="bank-status" aria-label="核对状态"><option value="all">全部状态</option><option value="ready">已复核</option><option value="needs_review">待核对</option></select>
    <select id="bank-usage" aria-label="布置记录"><option value="">全部布置状态</option><option value="unused">仅未布置</option><option value="used">仅已布置</option></select>
    <select id="bank-accuracySort" aria-label="题目排序"><option value="">默认顺序</option><option value="asc">正确率从低到高</option><option value="desc">正确率从高到低</option></select>
    <select id="bank-maxAccuracy" aria-label="全站首答正确率">${accuracyOptions()}</select>
    <button type="button" class="tw-button tw-small" data-bank-bulk hidden>按顺序选题</button><button type="button" class="tw-button tw-small" data-bank-reset title="清除筛选" aria-label="清除筛选"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4v5h5M3 9a7 7 0 1 1 1.5 5"/></svg></button></div></div>
    <div class="bank-layout bank-workspace-layout"><section class="bank-results" aria-labelledby="bank-result-title">
    <div class="bank-search"><strong id="bank-result-title">匹配题目</strong><input type="search" id="bank-search" aria-label="搜索题库" placeholder="搜索题干、知识点或题号" value="${h(bankState.q)}"><select id="bank-skill" aria-label="Skill"></select><span id="bank-count" role="status"></span><button type="button" class="tw-button tw-small" id="bank-select-all">全选题目</button></div>
    <div id="bank-list" class="bank-list" tabindex="0" aria-label="题目列表"></div><div id="bank-pager" class="bank-pager"></div></section><aside class="bank-cart" id="bank-cart" aria-label="作业选题"></aside></div>
    <div class="bank-mobile-cart" id="bank-mobile-cart" hidden><button type="button" class="tw-button" data-bank-show-cart>已选 <strong data-bank-count>0</strong> 道 ›</button><span data-bank-points>0 分</span><button type="button" class="tw-button tw-primary" data-bank-publish-quick>用已选题组卷</button></div>
    <dialog id="bank-cart-dialog" class="tw-dialog bank-cart-dialog" aria-label="作业选题"><header><strong>作业选题</strong><button type="button" class="tw-button" data-bank-close-cart>关闭</button></header><div data-bank-cart-body></div></dialog>`;
   $('#bank-type').value=bankState.type;$('#bank-status').value=bankState.status;
   drawBankFacets();acceptPage(initial);drawBankCart();
   const applied=parameters(bankState);
   if(choices.length===1&&filters.course==='all')applied.set('course','all');
   if(initialKey!==applied.toString())refresh();else drawBankList();
   const filterHost=$('#bank-filter-anchor'), oldFields=filterHost.firstElementChild;
   const topicGroup=document.createElement('div');
   topicGroup.className='bank-topic-scope';
   topicGroup.setAttribute('role','group');
   topicGroup.setAttribute('aria-label','单元和 Topic');
   topicGroup.append($('#bank-unit'),$('#bank-topic'));
   const advanced=['topicEnd','status','usage','accuracySort','maxAccuracy'];
   const clearCondition=key=>{
     const control=$('#bank-'+key);
     control.selectedIndex=0;
     control.dispatchEvent(new Event('change'));
   };
   bankState.filterView=mountWorkspaceFilters(filterHost,{
     primary:[$('.bank-subject'),topicGroup,$('#bank-type')],search:$('#bank-search'),
     extra:advanced.map(key=>$('#bank-'+key)),
     conditions:()=>advanced.flatMap(key=>{
       const select=$('#bank-'+key);
       return select.selectedIndex>0?[{label:select.selectedOptions[0].textContent,extra:true,clear:()=>clearCondition(key)}]:[];
     }),
   });
   // Wrap the two existing controls together so the disclosure never sits on a line alone.
   const searchTools=document.createElement('div');
   searchTools.className='bank-search-tools';
   const searchInput=$('#bank-search');
   searchInput.before(searchTools);
   searchTools.append(searchInput,filterHost.querySelector('.ui-filter-more'));
   filterHost.append($('[data-bank-bulk]'));
   $('#bank-count').before($('[data-bank-reset]'));
   oldFields.remove();
   function revealFirstQuestion() {
     const results=$('.bank-results');
     if(matchMedia('(max-width:900px)').matches&&results?.getBoundingClientRect().top<0)results.scrollIntoView({block:'start',behavior:'instant'});
   }
   const update=({save=true,delay=0}={})=>{bankState.page=1;$('#bank-list').scrollTop=0;if(save)persistBank();refresh(delay);};
   $$('[data-bank-course]').forEach(b=>b.onclick=()=>{
    if(bankState.course===b.dataset.bankCourse)return;
    bankState.course=b.dataset.bankCourse;bankState.skill='';
    if(bankState.unit&&!bankUnits().some(u=>u.id===bankState.unit))bankState.unit='';
    if(bankState.topic==='unmapped')bankState.topic='';
    drawBankFacets();update();
   });
   $('#bank-unit').onchange=e=>{bankState.unit=e.target.value;drawBankFacets();update();};
   for(const key of ['topic','skill','type','status','topicEnd','usage','accuracySort','maxAccuracy']){
    const select=$('#bank-'+key);select.value=bankState[key];
    select.onchange=()=>{bankState[key]=select.value;if(key==='topic'){bankState.topicEnd='';drawBankFacets();}update();};
   }
   const selectAll=$('#bank-select-all');
   selectAll.onclick=async()=>{
    if(selectAll.disabled)return;
    const filter=parameters(bankState).toString(),controller=selectionRequest=new AbortController();
    bankState.picking=true;drawSelectAll();
    try{
     const data=await hw(endpoint+'&op=select&'+filter,{signal:AbortSignal.any([controller.signal,AbortSignal.timeout(60000)])});
     if(!current()||controller.signal.aborted||filter!==parameters(bankState).toString())return;
     const additions=bankAdditions(data.questions,bankState.selected);
     const token={};
     for(const q of additions){
      bankState.selected.set(q.id,q);
      bulkOrigin.set(q.id,token);
     }
     const ids=data.questions.filter(q=>bankState.selected.has(q.id)).map(q=>q.id);
     bankState.allPicked={filter,total:bankState.total,ids};
     if(!additions.length)return toast('当前没有更多可选题目');
     undoSelection=null;persistBank();drawBankCart();
     undoToast('已选入 '+additions.length+' 道题',()=>{
      if(!current()||!selectAll.isConnected)return;
      for(const q of additions){
       if(bulkOrigin.get(q.id)!==token)continue;
       bankState.selected.delete(q.id);undoSelection?.delete(q.id);bulkOrigin.delete(q.id);
      }
      bankState.allPicked=null;persistBank();drawBankPicks();drawBankCart();
      selectAll.focus({preventScroll:true});
     });
    }catch{
     if(current()&&!controller.signal.aborted)toast('未能读取全部匹配题目，请重试');
    }finally{
     if(current()&&selectionRequest===controller){bankState.picking=false;drawBankPicks();}
    }
   };
   $('[data-bank-bulk]').onclick=async e=>{
    const trigger=e.currentTarget,filter=parameters(bankState).toString();
    trigger.disabled=true;
    let pool;
    try{
     const {ids}=await hw(endpoint+'&op=eligible&'+filter);
     if(!current()||filter!==parameters(bankState).toString())return;
     pool=ids.filter(id=>!bankState.selected.has(id));
    }catch{if(current())toast('未能读取可选题目，请重试');return;}
    finally{if(current())trigger.disabled=bankState.loading||bankState.error||!bankState.hasEligible;}
    if(!pool.length)return toast('当前没有更多可选题目');
    const dialog=document.createElement('dialog');dialog.className='tw-dialog';
    dialog.setAttribute('aria-label','按顺序选题');
    dialog.innerHTML=`<form class="tw-dialog-form"><h2>按顺序选题</h2><label class="tw-field">从当前结果中取前几题<input name="count" type="number" inputmode="numeric" min="1" max="${pool.length}" step="1" value="${Math.min(10,pool.length)}" required></label><p class="tw-note">可再选 ${pool.length} 题，已选题目会保留。</p><div class="tw-dialog-actions"><button type="button" class="tw-button" data-cancel>取消</button><button type="submit" class="tw-button tw-primary">加入组卷</button></div></form>`;
    document.body.append(dialog);dialog.onclose=()=>removeClosedDialog(dialog);
    dialog.querySelector('[data-cancel]').onclick=()=>dialog.close();
    dialog.querySelector('form').onsubmit=async e=>{
     e.preventDefault();const count=e.currentTarget.elements.count.valueAsNumber;
     if(!Number.isInteger(count)||count<1||count>pool.length)return;
     const submit=e.currentTarget.querySelector('[type=submit]');submit.disabled=true;
     try{
      const items=await loadQuestions(pool.slice(0,count));
      if(!dialog.open||!current())return;
      if(items.length!==count)throw Error('题库已更新');
      const additions=bankAdditions(items,bankState.selected);
      if(additions.length!==count)throw Error('部分题目已选或不可用');
      for(const q of additions){bulkOrigin.delete(q.id);bankState.selected.set(q.id,q);}
     }catch{if(current())toast('读取失败，请重新选择');return;}
     finally{submit.disabled=false;}
     undoSelection=null;persistBank();drawBankPicks();drawBankCart();dialog.close();
     toast('已加入 '+count+' 题');
    };
    dialog.showModal();dialog.querySelector('input').select();
   };
   $('#bank-search').oninput=e=>{bankState.q=e.target.value;update({save:false,delay:e.target.value?200:0});};
   $('[data-bank-reset]').onclick=()=>{
    Object.assign(bankState,{unit:'',topic:'',topicEnd:'',skill:'',type:'',status:'all',usage:'',accuracySort:'',maxAccuracy:'',q:''});
    $('#bank-type').value='';$('#bank-status').value='all';$('#bank-usage').value='';$('#bank-accuracySort').value='';$('#bank-maxAccuracy').value='';$('#bank-search').value='';drawBankFacets();update();
   };
   let preview;
   $('#bank-list').onclick=e=>{
    if(e.target.closest('[data-bank-retry]')){refresh();return;}
    const use=e.target.closest('[data-question-use]');if(use){openUsage(bankState.questions.find(q=>q.id===use.dataset.questionUse),use);return;}
    const from=e.target.closest('[data-bank-preview]');
    if(from){
     const id=from.dataset.bankPreview,question=bankState.questions.find(q=>q.id===id);
     if(question)preview=openBankPreview({question,from,live:()=>previewLesson(state,state.classId,{kind:'bank',question:id,document:question.unitId}),query:bankState.q,isSelected:()=>bankState.selected.has(id),
      toggle:()=>toggleBank(id,false),restore:()=>[...$$('[data-bank-preview]')].find(b=>b.dataset.bankPreview===id),
      sourcePage:page=>hw('library/questions/'+encodeURIComponent(id)+'/source-page?page='+page)});
     return;
    }
    const crop=e.target.closest('[data-bank-crop]');if(crop){location.hash='bank/crop/'+encodeURIComponent(crop.dataset.bankCrop);return;}const pick=e.target.closest('[data-bank-pick]');if(pick)toggleBank(pick.dataset.bankPick);};
   $('#bank-pager').onclick=e=>{const b=e.target.closest('[data-bank-page]');if(!b)return;bankState.page+=b.dataset.bankPage==='next'?1:-1;refresh();$('#bank-list').scrollTop=0;$('#bank-list').focus({preventScroll:true});revealFirstQuestion();};
   const dialog=$('#bank-cart-dialog');
   const cartHosts=[$('#bank-cart'),dialog];
   function showCartPage(host,page,scroll=0){
    cartPage=page;drawBankCart();
    const list=host.querySelector('.bank-cart-list');
    if(list)list.scrollTop=scroll;
    return list;
   }
   function setOrder(ids){
    const current=bankState.selected;
    bankState.selected=new Map(ids.map(id=>[id,current.get(id)]));
    persistBank();
   }
   function moveCart(host,from,to,control='[data-bank-grip]'){
    const keys=[...bankState.selected.keys()];
    const ordered=moveQuestion(keys,from,to);
    if(ordered===keys)return;
    setOrder(ordered);
    cartPage=Math.floor(to/cartPageSize);
    drawBankCart();
    const row=host.querySelector('[data-position="'+to+'"]');
    if(!row)return;
    const list=row.closest('ol');
    const bounds=list.getBoundingClientRect(),rect=row.getBoundingClientRect();
    if(rect.top<bounds.top)list.scrollTop+=rect.top-bounds.top;
    else if(rect.bottom>bounds.bottom)list.scrollTop+=rect.bottom-bounds.bottom;
    (row.querySelector(control+':enabled')||row.querySelector('[data-bank-grip]')).focus({preventScroll:true});
   }
   const dragCleanups=cartHosts.map(host=>{
    host.onkeydown=e=>{
     if(!e.target.closest('[data-bank-grip]'))return;
     const from=Number(e.target.closest('li').dataset.position);
     const to={ArrowUp:from-1,ArrowDown:from+1,Home:0,End:bankState.selected.size-1}[e.key];
     if(to===undefined)return;
     e.preventDefault();moveCart(host,from,to);
    };
    return bindBankDrag(host,{
     move:(from,to)=>moveCart(host,from,to),
     turn:(dir,from,scroll)=>{
      const page=dir?cartPage+dir:Math.floor(from/cartPageSize);
      if(page<0||page*cartPageSize>=bankState.selected.size)return;
      return showCartPage(host,page,dir<0?Number.MAX_SAFE_INTEGER:scroll);
     },
    });
   });
   function shuffleCart(host){
    const before=[...bankState.selected.keys()];
    if(before.length<2)return;
    const page=cartPage,scroll=host.querySelector('.bank-cart-list').scrollTop;
    setOrder(shuffleQuestions(before));
    const shuffled=bankState.selected;
    showCartPage(host,0);
    host.querySelector('[data-bank-shuffle]').focus({preventScroll:true});
    undoToast('已打乱全部 '+before.length+' 题',()=>{
     if(!host.isConnected||bankState.selected!==shuffled)return;
     const current=bankState.selected;
     const remaining=before.filter(id=>current.has(id));
     const original=new Set(before);
     setOrder([...remaining,...[...current.keys()].filter(id=>!original.has(id))]);
     showCartPage(host,page,scroll);
     host.querySelector('[data-bank-shuffle]')?.focus({preventScroll:true});
    });
   }
   const updateCart=e=>{
    if(e.target.closest('[data-bank-shuffle]'))return shuffleCart(e.currentTarget);
    const pager=e.target.closest('[data-cart-page]');
    if(pager){
     const host=e.currentTarget,direction=pager.dataset.cartPage;
     cartPage+=Number(direction);drawBankCart();
     for(const list of $$('.bank-cart-list'))list.scrollTop=0;
     (host.querySelector('[data-cart-page="'+direction+'"]:enabled')||host.querySelector('[data-cart-page]:enabled'))?.focus({preventScroll:true});
     return;
    }
    const rm=e.target.closest('[data-bank-remove]');
    const move=e.target.closest('[data-bank-move]');
    if(move){
      const index=Number(move.closest('li').dataset.position);
      return moveCart(e.currentTarget,index,index+Number(move.dataset.bankMove),'[data-bank-move="'+move.dataset.bankMove+'"]');
    }else if(rm){bankState.selected.delete(rm.dataset.bankRemove);undoSelection=null;}
    else if(e.target.closest('[data-bank-clear]')){
     const snapshot=undoSelection=new Map(bankState.selected);
     bankState.selected.clear();
     undoToast('已清空选题',()=>{
       if(undoSelection!==snapshot)return;
       bankState.selected=snapshot;undoSelection=null;persistBank();
       if(dialog.isConnected){drawBankPicks();drawBankCart();}
     });
    }
    else if(e.target.closest('[data-bank-undo]')&&undoSelection){bankState.selected=undoSelection;undoSelection=null;}
    else return;
    const host=e.currentTarget;persistBank();
    drawBankPicks();drawBankCart();
    (host.querySelector('[data-bank-undo]')||host.querySelector('[data-bank-remove]')||host.querySelector('[data-bank-close-cart]')||$('#bank-search')).focus({preventScroll:true});
   };
   $('#bank-cart').onclick=updateCart;dialog.onclick=updateCart;
   $('[data-bank-show-cart]').onclick=()=>dialog.showModal();
   $('[data-bank-close-cart]').onclick=()=>dialog.close();
   $('[data-bank-papers]').onclick=openAssembledPapers;
   const build=$('#bank-build');
   build.onclick=async()=>{
     build.disabled=true;
     try{
       const {openPaperBuilder}=await import('./paper-builder.js');
       if(build.isConnected)openPaperBuilder({catalog,hw,owner:state.user.id,csrf:state.csrf,initial:bankState,trigger:build,loadQuestions,
         loadPool:async({course,topics,includePending,unitFrq})=>{
          const query=new URLSearchParams({course,pending:includePending?'1':'0',fallback:unitFrq?'1':'0'});
          for(const topic of topics)query.append('topic',topic);
          return (await hw(endpoint+'&op=pool&'+query)).pool;
         },
         arrange:(items,title)=>openBankPublish({items,title,keepCart:true})});
     }catch{toast('无法打开组卷，请重试');}finally{build.disabled=false;}
   };
   if(location.hash==='#bank/ai'){
     history.replaceState(history.state,'','#bank');build.dataset.assistant='1';build.click();
   }
   let preparing=false;
   async function publishSelected(){
    if(preparing||bankState.picking)return;
    const order=[...bankState.selected.keys()];
    if(!order.length)return;
    preparing=true;
    const actions=[$('#bank-publish'),$('[data-bank-publish-quick]')];
    for(const b of actions){b.disabled=true;b.setAttribute('aria-busy','true');}
    try{
     // Full grading and preview records are needed only when assembling the paper.
     const items=await loadQuestions(order);
     if(!current())return;
     const now=[...bankState.selected.keys()];
     if(now.length!==order.length||items.length!==order.length||order.some((id,i)=>now[i]!==id||items[i]?.id!==id||!bankCanPick(items[i])))return toast('选题有变化，请核对后重新组卷');
     await openBankPublish({items});
    }catch{if(current())toast('读取组卷题目失败，请重试');}
    finally{
     preparing=false;
     for(const b of actions){b.disabled=!bankState.selected.size;b.removeAttribute('aria-busy');}
    }
   }
   $('#bank-publish').onclick=publishSelected;
   $('[data-bank-publish-quick]').onclick=publishSelected;
   const cleanup=bindDisclosureMenus(main,'.bank-more, #bank-filter-anchor details');
   const panels=fitPanels(main,'.bank-workspace-layout',260);
   panels.schedule();
   state.viewCleanup=()=>{clearTimeout(timer);pending?.abort();selectionRequest?.abort();dragCleanups.forEach(stop=>stop());stopThumbnails?.();stopThumbnails=null;panels.destroy();cleanup();bankState.filterView?.destroy();bankState.filterView=null;if(preview?.open)preview.close();if(dialog.open)dialog.close();};
   $('.bank-more')?.addEventListener('click',e=>{if(e.target.closest('a'))$('.bank-more').open=false;});
  }

  async function bankCrop(focusId=''){
   const version=state.version,{ids}=await hw(endpoint+'&op=crop&focus='+encodeURIComponent(focusId));
   if(version!==state.version)return;
   const loadQuestion=async id=>(await hw(endpoint+'&op=crop-item&id='+encodeURIComponent(id))).questions[0];
   const view=mountCropEditor({main,queue:ids.map(id=>({id})),loadQuestion,hw,h,toast,dirty:value=>state.dirty=value});
   state.viewCleanup=()=>view.destroy();
  }

  return {bank, bankCrop};
}
