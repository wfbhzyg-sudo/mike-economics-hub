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
import {accuracyOptions, belowAccuracy, compareAccuracy} from '../homework/accuracy-filter.js';
import {subjectInfo,unitCourse} from '../homework/subject-catalog.js';
import {audiencePicker, bindAudiencePicker} from '/homework/audience-picker.js';
import {libraryCourses,teacherSubjectMenu} from '../homework/course-scope.js';
import {bindDisclosureMenus} from '../homework/disclosure-menu.js?v=turn-1218';
import {gradingFields, readGradingPoints} from '../homework/library-grading.js';
import {cedLabel, canonicalQuestions, questionHasTopic, lastAssessedTopic} from '../homework/library-packs.js';
import {mountCropEditor} from './crop-editor.js';
import {bankAdditions,bankCanPick,bankSkills,matchesBankSkill,bankMatch, bankStem, draftKey, openBankPreview, readBankDraft, writeBankDraft} from './question-bank.js';
import {highlightText, escapeHTML as h} from '../homework/search-text.js';

export function createBankWorkspace({$, $$, badge, empty, hw, main, state, table, toast}) {
  const bankState={course:'all',unit:'',topic:'',skill:'',type:'',status:'all',usage:'',q:'',page:1,selected:new Map(),catalog:null,activeUnitIds:new Set()};
  let bankOwner='',undoSelection=null,cartPage=0;
  const cartPageSize=60;
  const bulkOrigin=new WeakMap();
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
  function bankFiltered(all){
   const {course,unit,topic,type,status}=bankState;
   const term=bankState.q.trim().toLowerCase();
   const separator=topic.indexOf('|');
   const topicUnit=separator<0?'':topic.slice(0,separator),topicId=separator<0?'':topic.slice(separator+1);
   const range=new Set([topicId]);
   if(bankState.topicEnd&&topicUnit){
    const topics=bankUnits().find(u=>u.id===topicUnit)?.topics||[];
    const start=topics.findIndex(t=>t.id===topicId),end=topics.findIndex(t=>t.id===bankState.topicEnd);
    if(start>=0&&end>=start)for(const t of topics.slice(start,end+1))range.add(t.id);
   }
   const filtered=all.filter(q=>bankState.activeUnitIds.has(q.unitId)&&(course==='all'||q.course===course)&&(!unit||q.unitId===unit||(topic&&topic!=='unmapped'&&unit===topicUnit)||(!topic&&[q.topic,...(q.relatedTopics||[])].some(t=>q.course+'-unit-'+String(t).split('.')[0]===unit)))&&
    (!topic||(topic==='unmapped'?!(q.topic||q.relatedTopics?.length):(q.course===unitCourse(topicUnit)&&[...range].some(id=>questionHasTopic(q,id)))))&&
    (!type||q.type===type)&&matchesBankSkill(q,bankState.skill,bankState.skills)&&(status==='all'||(status==='ready')===(q.status==='ready'))&&
    (!bankState.usage||(bankState.usage==='used')===Boolean(q.assignmentHistory?.length))&&
    belowAccuracy(bankRate(q),bankState.maxAccuracy)&&(!term||bankMatch(q,term)));
   return bankState.accuracySort ? filtered.sort((a,b)=>compareAccuracy(bankRate(a),bankRate(b),bankState.accuracySort)) : filtered;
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
   return `<article class="bank-row ${selected?'is-selected':''}" data-bank-q="${h(q.id)}"><button type="button" class="bank-pick" data-bank-pick="${h(q.id)}" ${selected||bankCanPick(q)?'':'disabled'} aria-pressed="${selected}" aria-label="${selected?'移出':'加入'}：${h(stem.slice(0,40))}">${selected?'✓':'+'}</button><button type="button" class="bank-row-preview${text?'':' bank-visual'}" data-bank-preview="${h(q.id)}" aria-label="查看第 ${h(q.number||'')} 题原题 · ${h(title)}"><span class="bank-thumb">${img?`<img loading="lazy" src="/api/homework/files/${encodeURIComponent(img)}" alt="">`:'无图'}</span><span class="bank-copy"><strong>${highlightText(q.number||'',term)}. ${highlightText(title,term)}</strong><small>${extra||detail}${rateText}${q.status!=='ready'?' · '+badge('待核对','warn'):''}</small></span></button><div class="bank-use-meta">${usageLabel(q)}<span class="bank-answer">${q.type==='choice'?'答案 '+h(q.answer||'—'):'FRQ'}</span>${q.canEdit!==false&&q.status!=='ready'?`<button type="button" class="bank-crop-btn" data-bank-crop="${h(q.id)}" title="手动框选图表">补图</button>`:''}</div></article>`;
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
  function drawBankList(){
   const all=bankState.questions||[],list=bankFiltered(all),pageSize=40,pages=Math.max(1,Math.ceil(list.length/pageSize));bankState.page=Math.min(bankState.page,pages);
   const waiting=bankUsesRates()&&!bankState.rates;
   const selectAll=$('#bank-select-all');
   const additions=waiting?[]:bankAdditions(list,bankState.selected);
   selectAll.disabled=!additions.length;
   selectAll.title=waiting?'等待读取正确率':('跨页加入当前结果中尚未选择的 '+additions.length+' 道可用题目');
   const bulk=$('[data-bank-bulk]');
   bulk.hidden=!bankUsesRates();
   bulk.disabled=waiting||!additions.some(q=>bankRate(q));
   const page=list.slice((bankState.page-1)*pageSize,bankState.page*pageSize);
   const count=$('#bank-count');
   count.textContent='共 '+list.length+' 道';
   if(additions.length!==list.length)count.append(document.createElement('br'),'可加 '+additions.length+' 道');
   $('[data-bank-reset]').disabled=!(bankState.unit||bankState.topic||bankState.skill||bankState.type||bankState.q||bankState.status!=='all'||bankState.usage||bankUsesRates());
   bankState.filterView?.update();
   const box=$('#bank-list');
   if(waiting){
     $('#bank-count').textContent=bankState.rateError?'正确率暂不可用':'正在读取首答统计…';
     box.innerHTML=bankState.rateError?'<button type="button" class="tw-button" data-bank-retry-rates>重试</button>':'';
     $('#bank-pager').replaceChildren();return;
   }
   box.innerHTML=page.length?page.map(bankQuestionRow).join(''):(bankState.maxAccuracy?empty('没有符合这组条件的题目','仅统计至少 5 人首答的选择题。可放宽正确率门槛，或扩大 Topic 范围。'):empty('没有匹配的题目','调整课程、单元、题型或关键词后再试。'));
   $('#bank-pager').innerHTML=`<button class="tw-button tw-small" data-bank-page="prev" ${bankState.page<=1?'disabled':''}>上一页</button><span>第 ${bankState.page} / ${pages} 页</span><button class="tw-button tw-small" data-bank-page="next" ${bankState.page>=pages?'disabled':''}>下一页</button>`;
  }
  function toggleBank(id,focus=true){
   if(bankState.selected.has(id))bankState.selected.delete(id);
   else{
    const q=bankState.questions.find(x=>x.id===id);
    if(!bankCanPick(q))return toast('请先补全原题或完成核对');
    if(!bankAdditions([q],bankState.selected).length)return toast('已选择相同题面');
    bulkOrigin.delete(q);bankState.selected.set(id,q);
   }
   undoSelection=null;persistBank();
   const scroll=$('#bank-list').scrollTop;
   drawBankList();$('#bank-list').scrollTop=scroll;drawBankCart();
   if(focus)[...$$('[data-bank-pick]')].find(x=>x.dataset.bankPick===id)?.focus({preventScroll:true});
  }
  async function openAssembledPapers(){
   const dlg=document.createElement('dialog');dlg.className='tw-dialog bank-papers-dialog';
   dlg.setAttribute('aria-labelledby','bank-papers-title');
   const opener=document.querySelector('[data-bank-papers]');
   dlg.innerHTML='<header class="form-sheet-head"><h2 id="bank-papers-title">已组作业</h2><button type="button" aria-label="关闭" autofocus data-close>×</button></header><div data-papers aria-live="polite">正在读取…</div><p class="tw-form-error" role="alert"></p>';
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
    const {papers}=await hw('library/assembled-papers');
    if(!dlg.open)return;
    dlg.querySelector('[data-papers]').innerHTML=papers.length?table(['作业','状态',''],papers.map(a=>`<tr><td>${h(a.title)}</td><td>${a.published?'已发布':'草稿'}</td><td><button class="tw-button tw-small" data-paper="${h(a.id)}">下载含答案 PDF</button></td></tr>`),false):'还没有已保存的组卷';
    dlg.querySelector('[data-papers]').onclick=async e=>{
     const b=e.target.closest('[data-paper]');if(!b)return;
     b.disabled=true;
     try{
      const {downloadAnswerPaper}=await import('../homework/answer-paper.js');
      await downloadAnswerPaper('assignments/'+encodeURIComponent(b.dataset.paper)+'/answer-pdf',papers.find(a=>a.id===b.dataset.paper).title);
     }catch(error){dlg.querySelector('.tw-form-error').textContent=error.message;}
     finally{b.disabled=false;}
    };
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
   dlg.innerHTML=`<form class="tw-dialog-form"><h2>题库组卷</h2><div class="bank-paper-tools-bar"><span>已选 ${items.length} 题</span><button type="button" class="tw-button tw-small" data-bank-pdf>下载含答案 PDF</button></div>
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
     const {downloadAnswerPaper}=await import('../homework/answer-paper.js');
     const title=f.elements.title.value.trim()||'题库组卷';
     await downloadAnswerPaper('library/answer-pdf',title,{title,questionIds:items.map(q=>q.id),versions:items.map(q=>q.version||1),maxPointsByQuestion:readGradingPoints(f)},state.csrf);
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
     const {assignment}=await hw('library/publish',{method:'POST',body:{clientId,draft,...audience,assessmentCategory:f.elements.assessmentCategory.value,scoreMode:f.elements.scoreMode.value,calculatorPolicy:f.elements.calculatorPolicy.value,maxPointsByQuestion:readGradingPoints(f),title:f.elements.title.value.trim(),dueAt:f.elements.dueAt.value?new Date(f.elements.dueAt.value).toISOString():null,correctionDueAt:f.elements.correctionDueAt.value?new Date(f.elements.correctionDueAt.value).toISOString():null,allowLate:f.elements.allowLate.checked,...schedule(),questionIds:items.map(q=>q.id)}});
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
    const codes=bankState.skills.courses.get(id);
    if(!codes?.size)continue;
    const labels=subjectInfo(id)?.skills||[];
    const options=[...codes].sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).map(code=>{
     const family=labels.find(s=>s.id===Number(code));
     const title='Skill '+code+(family?' · '+family.name:'')+(course==='all'?' · '+name:'');
     return `<option value="${h(id+'|'+code)}">${h(title)}</option>`;
    });
    groups.push(`<optgroup label="${h(name)}">${options.join('')}</optgroup>`);
   }
   control.innerHTML='<option value="">全部 Skill</option>'+groups.join('')+'<option value="unmapped">未标注 Skill</option>';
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
  async function bank([catalog,data]){
   const version=state.version;
   bankState.catalog=catalog;
   bankCourses=libraryCourses(catalog.units);
   if(!bankCourses.size){
    main.innerHTML=empty('暂无可用题库','','<a class="tw-button" href="#work/new/upload">上传作业</a>');
    return;
   }
   const choices=[...bankCourses.keys()];
   if(choices.length>1)choices.unshift('all');
   bankState.activeUnitIds=new Set(catalog.units.filter(u=>!u.archived).map(u=>u.id));
   if(!data.unchanged){bankState.questions=canonicalQuestions(data.questions||[]);bankState.revision=data.revision;}
   bankState.skills=bankSkills(bankState.questions.filter(q=>bankState.activeUnitIds.has(q.unitId)));
   if(bankOwner!==state.user.id){
    cartPage=0;
    bankOwner=state.user.id;undoSelection=null;
    let storage;try{storage=localStorage;}catch{}
    Object.assign(bankState,readBankDraft(storage,bankOwner,bankState.questions,bankCourses),{page:1,q:''});
   }else{
    const latest=new Map(bankState.questions.map(q=>[q.id,q]));
    bankState.selected=new Map([...bankState.selected.keys()].filter(id=>latest.has(id)).map(id=>[id,latest.get(id)]));
   }
   if(!choices.includes(bankState.course))bankState.course=choices[0];
   bankState.rates=null;bankState.rateError=false;
   let pendingRates=false;
   async function ensureRates(){
     if(!bankUsesRates()||bankState.rates||pendingRates)return;
     pendingRates=true;bankState.rateError=false;drawBankList();
     try{const data=await hw('library/question-accuracy');if(version===state.version)bankState.rates=data.rates;}
     catch{if(version===state.version)bankState.rateError=true;}
     finally{pendingRates=false;if(version===state.version&&$('#bank-list'))drawBankList();}
   }
   const hasAudit=bankState.questions.some(q=>q.canEdit!==false);
   const switcher=choices.length===1
    ? `<span class="bank-subject" data-bank-subject="${h(choices[0])}">${h(bankSubjectName(choices[0]))}</span>`
    : teacherSubjectMenu(choices.map(id=>({id,label:bankSubjectName(id)})),bankState.course,{attribute:'bank-course',className:'bank-subject'});
   main.innerHTML=`<div class="bank-head">${switcher}
    <div class="bank-head-actions"><button type="button" id="bank-build" class="tw-button" aria-haspopup="dialog">一键组卷</button><button class="tw-button tw-primary" id="bank-publish" disabled>用已选题组卷</button><button type="button" class="tw-button" data-bank-papers>已组作业</button>${hasAudit?'<details class="work-tools bank-more"><summary>题库维护</summary><div class="work-tools-menu"><a href="#bank/crop">图表待补</a><a href="#bank/issues">学生题面反馈</a></div></details>':'<a class="tw-button" href="#bank/issues">学生题面反馈</a>'}</div></div>
    <div id="bank-filter-anchor"><div class="bank-workspace-filters" role="group" aria-label="筛选题目">
    <select id="bank-unit" aria-label="单元"></select><select id="bank-topic" aria-label="Topic"></select><select id="bank-topicEnd" aria-label="结束 Topic"></select>
    <select id="bank-type" aria-label="题型"><option value="">全部题型</option><option value="choice">MCQ</option><option value="short">FRQ</option></select>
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
   drawBankFacets();drawBankList();drawBankCart();ensureRates();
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
   const update=({save=true}={})=>{bankState.page=1;$('#bank-list').scrollTop=0;if(save)persistBank();drawBankList();};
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
    select.onchange=()=>{bankState[key]=select.value;if(key==='topic'){bankState.topicEnd='';drawBankFacets();}update();ensureRates();};
   }
   const selectAll=$('#bank-select-all');
   selectAll.onclick=()=>{
    if(selectAll.disabled||bankUsesRates()&&!bankState.rates)return;
    const additions=bankAdditions(bankFiltered(bankState.questions),bankState.selected);
    if(!additions.length)return;
    // Removing and manually re-adding a question must survive this specific undo.
    const token={};
    for(const q of additions){
     bankState.selected.set(q.id,q);
     bulkOrigin.set(q,token);
    }
    undoSelection=null;
    const refresh=()=>{
     const scroll=$('#bank-list').scrollTop;
     persistBank();drawBankList();drawBankCart();
     $('#bank-list').scrollTop=scroll;
    };
    refresh();
    undoToast('已选入 '+additions.length+' 道题',()=>{
     if(!selectAll.isConnected)return;
     for(const q of additions){
      if(bulkOrigin.get(q)!==token)continue;
      bankState.selected.delete(q.id);
      undoSelection?.delete(q.id);
      bulkOrigin.delete(q);
     }
     refresh();
     selectAll.focus({preventScroll:true});
    });
   };
   $('[data-bank-bulk]').onclick=()=>{
    const pool=bankAdditions(bankFiltered(bankState.questions).filter(q=>bankRate(q)),bankState.selected);
    if(!pool.length)return;
    const dialog=document.createElement('dialog');dialog.className='tw-dialog';
    dialog.setAttribute('aria-label','按顺序选题');
    dialog.innerHTML=`<form class="tw-dialog-form"><h2>按顺序选题</h2><label class="tw-field">从当前结果中取前几题<input name="count" type="number" inputmode="numeric" min="1" max="${pool.length}" step="1" value="${Math.min(10,pool.length)}" required></label><p class="tw-note">可再选 ${pool.length} 题，已选题目会保留。</p><div class="tw-dialog-actions"><button type="button" class="tw-button" data-cancel>取消</button><button type="submit" class="tw-button tw-primary">加入组卷</button></div></form>`;
    document.body.append(dialog);dialog.onclose=()=>removeClosedDialog(dialog);
    dialog.querySelector('[data-cancel]').onclick=()=>dialog.close();
    dialog.querySelector('form').onsubmit=e=>{
     e.preventDefault();const count=e.currentTarget.elements.count.valueAsNumber;
     if(!Number.isInteger(count)||count<1||count>pool.length)return;
     for(const q of pool.slice(0,count)){bulkOrigin.delete(q);bankState.selected.set(q.id,q);}
     undoSelection=null;persistBank();drawBankList();drawBankCart();dialog.close();
     toast('已加入 '+count+' 题');
    };
    dialog.showModal();dialog.querySelector('input').select();
   };
   $('#bank-search').oninput=e=>{bankState.q=e.target.value;update({save:false});};
   $('[data-bank-reset]').onclick=()=>{
    Object.assign(bankState,{unit:'',topic:'',topicEnd:'',skill:'',type:'',status:'all',usage:'',accuracySort:'',maxAccuracy:'',q:''});
    $('#bank-type').value='';$('#bank-status').value='all';$('#bank-usage').value='';$('#bank-accuracySort').value='';$('#bank-maxAccuracy').value='';$('#bank-search').value='';drawBankFacets();update();
   };
   let preview;
   $('#bank-list').onclick=e=>{
    if(e.target.closest('[data-bank-retry-rates]')){ensureRates();return;}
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
   $('#bank-pager').onclick=e=>{const b=e.target.closest('[data-bank-page]');if(!b)return;bankState.page+=b.dataset.bankPage==='next'?1:-1;drawBankList();$('#bank-list').scrollTop=0;$('#bank-list').focus({preventScroll:true});revealFirstQuestion();};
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
       if(dialog.isConnected){drawBankList();drawBankCart();}
     });
    }
    else if(e.target.closest('[data-bank-undo]')&&undoSelection){bankState.selected=undoSelection;undoSelection=null;}
    else return;
    const host=e.currentTarget;persistBank();
    drawBankList();drawBankCart();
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
       if(build.isConnected)openPaperBuilder({catalog,questions:bankState.questions,initial:bankState,trigger:build,
         arrange:(items,title)=>openBankPublish({items,title,keepCart:true})});
     }catch{toast('无法打开组卷，请重试');}finally{build.disabled=false;}
   };
   $('#bank-publish').onclick=()=>openBankPublish();
   $('[data-bank-publish-quick]').onclick=()=>openBankPublish();
   const cleanup=bindDisclosureMenus(main,'.bank-more, #bank-filter-anchor details');
   const panels=fitPanels(main,'.bank-workspace-layout',260);
   panels.schedule();
   state.viewCleanup=()=>{dragCleanups.forEach(stop=>stop());panels.destroy();cleanup();bankState.filterView?.destroy();bankState.filterView=null;if(preview?.open)preview.close();if(dialog.open)dialog.close();};
   $('.bank-more')?.addEventListener('click',e=>{if(e.target.closest('a'))$('.bank-more').open=false;});
  }

  const cropVisual=/(figure|graph|table|diagram|chart|shown|curve|axis|slope|shift)/i;
  function cropCandidate(q){
   if(q.status!=='ready'||q.type!=='choice'||!cropVisual.test(String(q.prompt||q.searchText||'')))return false;
   if(!(q.questionImages||[]).length)return true;
   const b=q.regions?.[0]?.bbox;return Array.isArray(b)&&b.length===4&&b[3]-b[1]>0&&b[3]-b[1]<130;
  }
  async function bankCrop(focusId=''){
   const version=state.version,data=await hw('library/questions?unit=all');if(version!==state.version)return;
   let queue=data.questions.filter(q=>q.canEdit!==false&&cropCandidate(q));
   const focus=data.questions.find(q=>q.id===focusId&&q.canEdit!==false);if(focus)queue=[focus,...queue.filter(q=>q.id!==focusId)];
   const view=mountCropEditor({main,queue,hw,h,toast,dirty:value=>state.dirty=value});state.viewCleanup=()=>view.destroy();
  }

  return {bank, bankCrop, knownRevision};
}
