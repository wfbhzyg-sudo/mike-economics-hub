import {assignmentFilters,bindAssignmentFilters} from './assignment-shell.js';
import {categoryTag,managementCardModel,renderAssignmentCard,submissionProgress} from './assignment-card-template.js';
import {openWorkspaceDialog} from './workspace-dialogs.js';
import {bindActionMenu} from './workspace-popover.js?v=menus-20261217';
import {source as studentOrigin} from './student-navigation.js';
import {handdrawnIcon} from './handdrawn-icons.js';
import {openIndividualDeadlines} from './individual-deadlines.js';
import {previewLesson} from '../assets/live/entry.js';
import {createAssignmentEditor, maximumField} from './assignment-editor.js';
export {arrangeAssignmentFields} from './assignment-editor.js';
import {deadlineText} from './late-window.js';
import {openSubmissionPreview} from './submission-preview.js';
import {createStudentAssignmentCards} from './student-assignment-cards.js';
import {mountMockList,mockSubmissionRows} from './mock-tasks.js';
import {mountWorkspaceFilters} from './workspace-filters.js';
import {undoToast} from './workspace-undo.js';
import {compatibleExam,examTargets,hasExamLink} from './exam-groups.js';
import {assessmentCategories,categoryOf,isAssessmentCategory} from './assessment-category.js';
import {assignmentInUnit} from './library-navigation.js';
import {isSubject,unitIdentity} from './subject-catalog.js';
import {audienceLabel} from './audience-picker.js';
import {assignmentCourse,courseLabel,coursesFor,courseTabs,selectedCourse,rememberCourse,classKey,singleClassCourse} from './course-scope.js';
import {studentQueue,assignmentOpensLater,publicationTime,byPublication} from './assignment-navigation.js';
import {studentFocusMarkup} from './student-home.js';
import {highlightText} from './search-text.js';
import { assignmentState, assignmentRecords } from "./learning-model.js";
const publicationDate = new Intl.DateTimeFormat('zh-CN', {year:'numeric', month:'numeric', day:'numeric', hour:'2-digit', minute:'2-digit'});
const classroomDate = new Intl.DateTimeFormat('zh-CN', {year:'numeric', month:'numeric', day:'numeric', timeZone:'Asia/Shanghai'});

const studentPublicationDate = new Intl.DateTimeFormat('zh-CN', {year:'numeric', month:'numeric', day:'numeric', timeZone:'Asia/Shanghai'});

const compactScheduleDate=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function cardTiming(item){
  const opening=assignmentOpensLater(item),stamp=Date.parse(opening?item.opensAt:item.dueAt);
  return Number.isFinite(stamp)?(opening?'开放 ':'截止 ')+compactScheduleDate.format(stamp):'无截止日期';
}

function publicationLabel(a, student = false) {
  if (!a.published) return '';
  const time = publicationTime(a);
  if (time === null) return student ? '' : '<span>布置时间未记录</span>';
  const offline = (a.offline || a.format === 'score') && !a.publishedAt;
  const label = student ? '布置' : offline ? '线下布置' : '发布';
  const display = student ? studentPublicationDate : offline ? classroomDate : publicationDate;
  return `<time datetime="${new Date(time).toISOString()}">${label} ${display.format(time)}</time>`;
}

import {mountRecallAgenda} from './student-actions.js';
export function createWorkspaceUI(ctx) {
  const {
    state,
    main,
    h,
    head,
    link,
    date,
    api,
    post,
    put,
    go,
    toast,
    formHandler,
  } = ctx;
  const $ = (s, r = main) => r.querySelector(s),
    $$ = (s, r = main) => [...r.querySelectorAll(s)];
  const teacher = () => state.user.role === "teacher";
  const section = (title, tone, content, action = "") =>
    `<section class="work-section" data-tone="${tone}"><header class="work-section-heading"><h2>${title}</h2>${action}</header><div class="work-section-body">${content}</div></section>`;
  function menu(a) {
    return `<button type="button" class="secondary row-more" aria-haspopup="dialog" data-more="${h(a.id)}" aria-label="更多操作：${h(a.title)}" title="更多作业操作">⋯</button>`;
  }
  function examBadge(a){
    const targets=examTargets(a),keys=(a.classIds||[]).map(classKey);
    const scope=state.assignmentClass?keys.filter(key=>key===classKey(state.assignmentClass)):keys;
    const linked=scope.filter(key=>targets[key]).length;
    if(!linked&&!hasExamLink(a)&&(!/补考|make[- ]?up/i.test(a.title)||categoryOf(a).id==='homework'))return '';
    const label=!linked?'补考待归并':linked===scope.length?'补考已归并':'补考部分已归并';
    return '<button type="button" class="badge ui-flow-status exam-group-badge" data-exam-badge="'+h(a.id)+'">'+label+'</button>';
  }
  function row(a) {
    const scopeSuffix=state.assignmentClass?'/'+encodeURIComponent(state.assignmentClass):'/all-classes';
    const target=a.published?'overview/'+a.id+'/all'+scopeSuffix:'edit/'+a.id;
    const subject=assignmentCourse(a,state.classes);
    const opensLater=assignmentOpensLater(a);
    const offline=a.offline||a.format==='score';
    const packTopic=a.libraryPackTopic && !(a.title.match(/\d+\.\d+/g)||[]).includes(a.libraryPackTopic)
      ? `<span>Topic ${h(a.libraryPackTopic)}</span>` : '';
    const counts=state.assignmentClass?state.rosterByClass?.[state.assignmentClass]?.[a.id]:state.rosterSummaries?.[a.id];
    const stat=(filter,text,cls)=>link('overview/'+a.id+'/'+filter+scopeSuffix,text,'roster-count ui-flow-status '+cls);
    const total=counts?.missing==null?0:Number(counts.submitted)+Number(counts.missing);
    const rosterProgress=submissionProgress(counts,total);
    return managementRow({
      id:a.id,kind:offline?'offline':a.format||'upload',subject,title:link(target,highlightText(a.title,state.assignmentSearch),'task-name'),
      timing:a.sheetPublication?'纸笔收卷':a.published?cardTiming(a):'未发布',badges:!a.published?'<span class="ui-flow-status">草稿</span>':examBadge(a)||categoryTag(categoryOf(a),h),
      meta:`${packTopic}${publicationLabel(a)}<span>${h(audienceLabel(state.classes,a))}</span><span>${a.sheetPublication?'已发布':a.opensAt&&Date.parse(a.opensAt)>Date.now()?'开放 '+date(a.opensAt)+(a.dueAt?' · 截止 '+date(a.dueAt):''):deadlineText(a,date)}</span>`,
      stats:a.published?(!counts?'<span class="hint">'+(state.rosterError?'班级人数待重试':'正在核对人数…')+'</span>':offline?`${stat('recorded',(counts.recorded??assignmentRecords(state.submissions.filter(s=>s.assignmentId===a.id),[a]).filter(r=>r.grade?.total!=null).length)+(counts.unrecorded!=null?'/'+(Number(counts.recorded||0)+counts.unrecorded):'')+' 已录','is-submitted')}${stat('unrecorded',counts.unrecorded==null?(state.rosterError?'名单待重试':'同步名单…'):counts.unrecorded+' 待录','is-unrecorded')}`:`${stat('submitted',counts.submitted+(total?'/'+total:'')+' 已交'+rosterProgress,'is-submitted')}${stat('missing',counts.missing==null?(state.rosterError?'名单待重试':counts?'—':'同步名单…'):counts.missing+(opensLater?' 待开始':' 未提交'),!opensLater&&counts.missing>0?'is-missing':counts.missing===0?'is-zero':'is-neutral')}${stat('published',counts.published+' 已出分','is-published')}${counts.review?stat('review',counts.review+' 待处理','is-review'):''}`):'<span class="hint">发布后查看名单</span>',
      phoneStats:a.published?phoneWorkStatus([
        ['已出分',offline?counts?.recorded:counts?.published,offline?'recorded':'published'],
        ['未出分',offline?counts?.unrecorded:counts?.ungraded,offline?'unrecorded':'ungraded'],
        [opensLater?'待开始':'未提交',offline?null:counts?.missing,'missing']
      ],filter=>'overview/'+a.id+'/'+filter+scopeSuffix,counts?(offline?'线下作业不统计提交人数':''):(state.rosterError?'名单待重试':'正在核对人数')):'',
      actions:`${a.published&&!opensLater?submissionButton(a.id,'查看名单'):link(target,opensLater?'查看安排':'编辑','primary')}`,more:a.sheetPublication?'':menu(a)
    });
  }
  function bindActions() {
    for(const b of $$('[data-exam-badge]'))b.onclick=()=>examGroupDialog(state.assignments.find(a=>a.id===b.dataset.examBadge),b);
    $$("[data-more]").forEach(
      (b) =>
        (b.onclick = () =>
          actions(state.assignments.find((a) => a.id === b.dataset.more), b)),
    );
  }
  function dialog(title, body, bind, trigger) {
    let d = document.querySelector("#work-dialog");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "work-dialog";
      d.className = "work-dialog";
      (document.querySelector(".homework-surface") || document.body).append(d);
      d.addEventListener("click", (e) => {
        if (e.target !== d || !d.querySelector('.task-action-list')) return;
        const r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
      });
    }
    d.setAttribute("aria-labelledby", "work-dialog-title");
    d.innerHTML = `<div class="work-dialog-head"><h2 id="work-dialog-title">${h(title)}</h2><button type="button" class="secondary" data-close>关闭</button></div>${body}`;
    $("[data-close]", d).onclick = () => d.close();
    bind?.(d);
    openWorkspaceDialog(d,trigger);
    d.scrollTop=0;
    return d;
  }
  function maximumDialog(a,trigger) {
    dialog('调整满分',`<p class="dialog-task-name">${h(a.title)}</p><form class="stack">${maximumField(a,ctx,true)}<p class="hint">已录入的得分保留，得分率按新满分计算。</p><p class="form-error" role="alert"></p><div class="actions"><button class="primary" type="submit">保存满分</button></div></form>`,d=>{
      const form=$('form',d);
      formHandler(form,async()=>{
        form.setAttribute('aria-busy','true');
        const saved=await put('assignments/'+a.id+'/maximum',{maxPoints:form.elements.publishedMaximum.valueAsNumber,editRevision:a.editRevision||0}).finally(()=>form.removeAttribute('aria-busy'));
        const listed=state.assignments.find(item=>item.id===a.id);
        if(listed)Object.assign(listed,saved,{maximumEdited:true});
        d.close();toast('作业满分已更新为 '+saved.maxPoints+' 分');
      });
    },trigger);
  }
  function examGroupDialog(a,trigger) {
    const isOriginal=state.assignments.some(p=>Object.values(examTargets(p)).includes(a.id));
    const scopes=[...new Set((a.classIds||[]).map(classKey))];
    const nameOf=key=>state.classes.find(c=>classKey(c.id)===key)?.name||key;
    let scope=scopes.includes(classKey(state.assignmentClass))?classKey(state.assignmentClass):scopes[0]||'';
    const targetMenu=()=>{
      const value=examTargets(a)[scope]||'';
      const targets=state.assignments.filter(p=>p.id===value||compatibleExam(a,p,state.classes,scope));
      return '<option value="">'+(isOriginal?'本卷为正考':'独立计分')+'</option>'+(isOriginal?[]:targets).map(p=>'<option value="'+h(p.id)+'"'+(p.id===value?' selected':'')+'>'+h(p.title)+' · '+h(audienceLabel(state.classes,p))+'</option>').join('');
    };
    const path='assignments/'+encodeURIComponent(a.id)+'/exam-group';
    dialog('补考成绩归并',`<form><strong>${h(a.title)}</strong>${scopes.length>1?'<label>补考班级<select name="classId">'+scopes.map(key=>'<option value="'+h(key)+'"'+(scope===key?' selected':'')+'>'+h(nameOf(key))+'</option>').join('')+'</select></label>':''}<label>对应正考<select name="target">${targetMenu()}</select></label><div data-preview aria-live="polite"></div><p data-receipt role="status" hidden></p><p class="form-error" role="alert"></p><button type="submit" class="primary" disabled>保存归并设置</button></form>`,d=>{
      const form=$('form',d),select=form.elements.target,preview=$('[data-preview]',d),save=$('[type=submit]',form),error=$('.form-error',d);
      const scopeInput=form.elements.classId,receipt=$('[data-receipt]',d);
      let version='',request=0,view;
      const load=async()=>{
        const seq=++request;version='';save.disabled=true;error.textContent='';preview.textContent='正在核对已出分记录…';
        try{
          const fresh=await api(path+'?'+new URLSearchParams({target:select.value,class:scope}));
          if(seq!==request||!d.open||!form.isConnected)return;
          view=fresh;version=view.version;
          const labels=new Map(view.papers.map(p=>[p.id,p.title]));
          const current=select.value===view.linked;
          const notice=isOriginal?'本卷为正考':!select.value?'本班补考独立计分':(current?'本班成绩已归入《':'保存后本班成绩将归入《')+labels.get(select.value)+'》';
          preview.innerHTML='<p><strong>'+h(notice)+'</strong></p>'+
            (!isOriginal?'<p>'+view.scores.map(s=>h(s.name||s.studentId)+' '+s.score+'/'+s.max).join('、')+'</p>':'')+
            (!isOriginal&&select.options.length===1?'<p>本班暂无科目、类别和题型相符的已发布正考卷。</p>':'')+
            '<p>'+view.papers.map(p=>h(p.title)+' · '+p.count+' 人已出分').join('<br>')+'</p>'+
            (view.conflicts.length?'<p>以下学生有多份成绩。未选定前暂不计入均分。</p>':'')+
            view.conflicts.map(row=>'<label>'+h(row.name||row.studentId)+'<select data-person="'+h(row.studentId)+'"><option value="">待选定</option>'+row.scores.map(s=>'<option value="'+h(s.id)+'"'+(row.selected===s.id?' selected':'')+'>'+h(labels.get(s.id))+' · '+s.score+' / '+s.max+'</option>').join('')+'</select></label>').join('');
          refreshSave();
        }catch(err){if(seq===request){preview.textContent='';error.textContent=err.message;}}
      };
      const refreshSave=()=>{
        const changed=[...form.querySelectorAll('[data-person]')].some(el=>el.value!==(view?.conflicts.find(c=>c.studentId===el.dataset.person)?.selected||''));
        save.disabled=!version||(!changed&&select.value===view?.linked);
      };
      select.onchange=()=>{receipt.hidden=true;load();};
      if(scopeInput)scopeInput.onchange=()=>{scope=scopeInput.value;select.innerHTML=targetMenu();receipt.hidden=true;load();};
      preview.onchange=refreshSave;
      form.onsubmit=async event=>{
        event.preventDefault();if(!version||save.disabled)return;
        const choices=Object.fromEntries([...form.querySelectorAll('[data-person]')].filter(el=>el.value!==view.conflicts.find(c=>c.studentId===el.dataset.person)?.selected).map(el=>[el.dataset.person,el.value]));
        form.setAttribute('aria-busy','true');save.disabled=true;select.disabled=true;preview.inert=true;if(scopeInput)scopeInput.disabled=true;
        try{
          const result=await put(path,{classId:scope,target:select.value,version,choices});
          Object.assign(a,{makeupFor:result.makeupFor,makeupForByClass:result.makeupForByClass});
          $('#task-workspace')?.dispatchEvent(new Event('exam-group-saved'));
          const label=result.target?select.selectedOptions[0].textContent:a.title;
          receipt.hidden=false;receipt.textContent=nameOf(scope)+' · '+(result.target?'已归入 '+label+'（本班补考 '+result.scoreCount+' 人已出分）':isOriginal?'已保存计分选择':'已恢复独立计分')+(result.unresolved?'，'+result.unresolved+' 人待选定':'');
          await load();
        }catch(err){await load();error.textContent=err.message;}finally{form.removeAttribute('aria-busy');select.disabled=false;preview.inert=false;if(scopeInput)scopeInput.disabled=false;}
      };
      // dialog() opens the modal after binding its controls.
      queueMicrotask(load);
    },trigger);
  }
  // Filtering and background refresh may replace the original row.
  function currentTrigger(trigger){
    return trigger?.isConnected ? trigger :
      trigger?.dataset.more ? main.querySelector('button[data-more="'+CSS.escape(trigger.dataset.more)+'"]') : null;
  }
  function anchorActions(d,trigger){
    const list=d.querySelector('.task-action-list');
    const anchor=()=>currentTrigger(trigger);
    const position=()=>{
      if((!list.isConnected&&!d.hasAttribute('data-task-child'))||!d.open)return;
      const r=anchor()?.getBoundingClientRect(),w=d.offsetWidth,h=d.offsetHeight;
      if(!r?.width){
        d.style.setProperty('--task-x',Math.max(0,(innerWidth-w)/2)+'px');
        d.style.setProperty('--task-y',Math.max(0,(innerHeight-h)/2)+'px');
        return;
      }
      const x=Math.max(12,Math.min(innerWidth-w-12,r.right-w));
      const y=r.bottom+h+20<=innerHeight?r.bottom+8:r.top-h-8;
      d.style.setProperty('--task-x',x+'px');
      d.style.setProperty('--task-y',Math.max(12,Math.min(innerHeight-h-12,y))+'px');
    };
    position();
    const observer=new ResizeObserver(position);
    observer.observe(d);
    window.addEventListener('resize',position);
    d.addEventListener('close',()=>{
      observer.disconnect();
      window.removeEventListener('resize',position);
      if(!d.open&&!trigger?.isConnected)anchor()?.focus({preventScroll:true});
    },{once:true});
  }
  function actions(a,trigger) {
    if (!a) return;
    const savedPaper=!a.sheetPublication&&(a.libraryDraft||a.libraryDraftPublished||a.librarySourceUnit||a.libraryUnit);
    const popup=dialog(
      a.title,
      `<div class="task-action-list"><section aria-label="内容编辑">${link("edit/" + a.id, "编辑作业")}${link("answer/" + a.id, "参考答案与评分标准")}${a.published?'<button type="button" class="secondary" data-maximum>调整满分</button>':''}</section><section aria-label="分发与归并">${a.published?'<button type="button" class="secondary" data-deadlines>个人延期</button>':''}${(hasExamLink(a)||categoryOf(a).id!=='homework')?'<button type="button" class="secondary" data-exam-group>补考成绩归并</button>':''}${savedPaper?'<button type="button" class="secondary" data-export="book">下载题纸（无答案）</button><button type="button" class="secondary" data-export="settings">打印设置与答题纸</button><button type="button" class="secondary" data-export="teacher">教师卷（含答案）</button>':(a.hasAnswerPaper ?? (a.rubric?.length || a.draftRubric?.length || a.questionFiles?.length || a.publishedPaper?.questionFiles?.length))?'<button class="secondary" data-answer-pdf>下载含答案 PDF</button>':''}<button class="secondary" data-copy>复用为新作业</button></section><section aria-label="危险操作"><button class="danger" data-delete>${a.published?'移入回收站':'删除草稿'}</button></section></div><p class="form-error" role="alert"></p>`,
      (d) => {
        d.querySelectorAll("a").forEach((a) => (a.onclick = () => d.close()));
        const scopes=[...new Set((a.classIds||[]).map(classKey))];
        const cls=classKey(state.assignmentClass||state.workspaceClassId||'')||(scopes.length===1?scopes[0]:'');
        if(a.published&&!a.closedBook&&scopes.includes(cls)&&!Object.keys(a.individualRecipients||{}).some(k=>classKey(k)===cls)&&!a.offline){
          const b=document.createElement('button');
          b.type='button';b.className='secondary';b.dataset.preview='';b.textContent='课堂预览';
          b.onclick=()=>previewLesson(state,cls,{kind:'work',document:a.id,index:0,version:a.version||1});
          d.querySelector('[aria-label="内容编辑"]')?.append(b);
        }
        const title=$('#work-dialog-title',d);
        title.tabIndex=-1;
        title.autofocus=true;
        const close=$('[data-close]',d);
        close.setAttribute('aria-label','关闭');
        close.innerHTML=handdrawnIcon('close');
        $('[data-copy]',d).title='仅复用作业内容，不带入学生提交和成绩';
        const icons={'a[href*="edit/"]':'pen','a[href*="answer/"]':'check','[data-preview]':'projector',
          '[data-maximum]':'bars','[data-deadlines]':'clock','[data-exam-group]':'layers',
          '[data-answer-pdf]':'pdf','[data-copy]':'rotate','[data-delete]':'trash'};
        for(const [selector,icon] of Object.entries(icons)){
          $(selector,d)?.insertAdjacentHTML('afterbegin',handdrawnIcon(icon));
        }
        // Keep one native modal and restore the original controls and scroll position.
        function child(from,render){
          const menu=[...d.childNodes],scroll=d.scrollTop;
          const titleId=d.getAttribute('aria-labelledby');
          d.dataset.taskChild='';
          render();
          const head=d.querySelector('.work-dialog-head,header');
          const back=document.createElement('button');
          back.type='button';back.dataset.taskBack='';back.innerHTML=handdrawnIcon('left');
          back.setAttribute('aria-label','返回作业操作');
          head.prepend(back);
          const exit=$('[data-close]',d);
          exit.setAttribute('aria-label','关闭全部');exit.innerHTML=handdrawnIcon('close');
          const saving=()=>exit.disabled||d.querySelector('form[aria-busy="true"]');
          function release(){
            d.oncancel=null;delete d.dataset.taskChild;
            d.classList.remove('person-deadlines');
            d.setAttribute('aria-labelledby',titleId);
            d.removeEventListener('close',release);
          }
          function restore(){
            if(saving())return;
            release();d.replaceChildren(...menu);
            d.scrollTop=scroll;from.focus({preventScroll:true});
          }
          d.addEventListener('close',release,{once:true});
          back.onclick=restore;
          const cancel=$('[data-cancel]',d);
          if(cancel)cancel.onclick=()=>{if(!saving())d.close();};
          exit.onclick=()=>{if(!saving())d.close();};
          d.oncancel=e=>{if(saving())e.preventDefault();};
          d.scrollTop=0;back.focus({preventScroll:true});
        }
        const group=$('[data-exam-group]',d);
        if(group)group.onclick=()=>child(group,()=>examGroupDialog(a));
        for(const button of d.querySelectorAll('[data-export]')){
          button.insertAdjacentHTML('afterbegin',handdrawnIcon('pdf'));
          button.onclick=async()=>{
            const error=$('.form-error',d);error.textContent='';
            const controls=d.querySelectorAll('[data-export]');
            controls.forEach(b=>b.disabled=true);
            try{
              const {printSaved}=await import('../teacher/saved-papers.js');
              if(d.open)await printSaved(a,button.dataset.export,button,state);
            }catch(e){error.textContent=e.message;}
            finally{controls.forEach(b=>b.disabled=false);}
          };
        }
        const pdf=$('[data-answer-pdf]',d);
        if(pdf)pdf.onclick=async()=>{
          pdf.disabled=true;
          try{
            const {downloadAnswerPaper}=await import('./answer-paper.js');
            await downloadAnswerPaper('assignments/'+encodeURIComponent(a.id)+'/answer-pdf',a.title);
          }catch(error){$('.form-error',d).textContent=error.message;}
          finally{pdf.disabled=false;}
        };
        $('[data-deadlines]',d)?.addEventListener('click',e=>{
          child(e.currentTarget,()=>openIndividualDeadlines(ctx,a,{classId:cls,panel:d}));
        });
        const maximum=$('[data-maximum]',d);
        if(maximum)maximum.onclick=async()=>{
          maximum.disabled=true;
          try{
            const {assignment}=await api('assignments/'+a.id+'?view=maximum');
            maximum.disabled=false;
            if(d.open && maximum.isConnected)child(maximum,()=>maximumDialog(assignment));
          }catch(err){if(maximum.isConnected)$('.form-error',d).textContent=err.message;maximum.disabled=false;}
        };
        $("[data-copy]", d).onclick = async (e) => {
          const button = e.currentTarget;
          button.disabled = true;
          try {
            const { assignment } = await post(
              "assignments/" + a.id + "/duplicate",
            );
            d.close();
            toast("已建立独立草稿，请确认班级、截止时间与答案");
            go("edit/" + assignment.id);
          } catch (err) {
            $(".form-error", d).textContent = err.message;
            button.disabled = false;
          }
        };
        $("[data-delete]", d).onclick = e => child(e.currentTarget,()=>confirmArchive(a));
      },
      trigger,
    );
    anchorActions(popup,trigger);
  }
  function confirmArchive(a,trigger) {
    dialog(
      "移入回收站",
      `<p class="dialog-task-name">${h(a.title)}</p>${a.published?'<p>学生将不能再提交这份作业。已有提交、附件、成绩和错题记录继续保留。</p><p class="hint">进行中的自动批阅会暂停；恢复后可以继续复核。</p>':'<p>可以从回收站恢复这份草稿。</p>'}<form class="stack"><p class="form-error" role="alert"></p><div class="actions"><button type="button" class="secondary" data-cancel>取消</button><button class="danger" type="submit">移入回收站</button></div></form>`,
      (d) => {
        $("[data-cancel]", d).onclick = () => d.close();
        formHandler($("form", d), async () => {
          const form=$("form",d);
          form.setAttribute('aria-busy','true');
          await post("assignments/" + a.id + "/archive",a.published?{}:{draftOnly:true,editRevision:a.editRevision||0}).finally(()=>form.removeAttribute('aria-busy'));
          d.close();
          go("assignments");
          undoToast('已移入回收站',async()=>{
            await post("assignments/" + a.id + "/restore");
            if(location.hash.endsWith('/assignments')||location.hash==='#assignments')go("assignments");
            toast('已恢复作业');
          });
        });
      },
      trigger,
    );
  }
  const {studentSummaryMarkup, studentCard, mockCard} = createStudentAssignmentCards({
    state, h, date, link, publicationLabel
  });
  function submissionButton(id,label) {
    return `<button type="button" class="primary" data-submission-preview="${h(id)}" aria-haspopup="dialog" aria-expanded="false">${label}</button>`;
  }
  function phoneWorkStatus(items,routeFor,description='') {
    const cells=items.map(([label,count,filter])=>{
      const content='<span>'+label+'</span><b>'+(count==null?'—':h(String(count)))+'</b>';
      return count!=null&&routeFor?link(routeFor(filter),content,count===0?'work-status-cell is-empty':'work-status-cell'):'<span class="work-status-cell">'+content+'</span>';
    });
    return '<div class="phone-work-status" aria-label="作业人数" role="group"'+(description?' title="'+h(description)+'"':'')+'>'+cells.join('')+'</div>';
  }
  function managementRow(options) {
    return renderAssignmentCard(managementCardModel(options,h),h);
  }
  function mockManagementRow(mock) {
    const target='mock-task/'+encodeURIComponent(mock.id);
    const audience=state.classes.find(c=>classKey(c.id)===classKey(mock.classId))?.name;
    const counts=mock.summary, total=counts?counts.submitted+counts.missing:0;
    const scheduled=assignmentOpensLater(mock);
    const count=(value,label,tone)=>`<span class="roster-count ui-flow-status ${tone}">${value} ${label}</span>`;
    const stats=counts?[
      submissionProgress(counts,total),
      count(counts.submitted,'已提交','is-submitted'),
      count(counts.missing,scheduled?'待开始':'未提交',!counts.missing?'is-zero':scheduled?'is-neutral':'is-missing'),
      counts.published!=null?count(counts.published,'已出分','is-published'):''
    ].join(''):'<span class="hint">暂无提交统计</span>';
    return managementRow({id:mock.id,kind:'mock',subject:mock.course,
      title:link(target,highlightText(mock.title,state.assignmentSearch),'task-name'),
      badges:categoryTag({id:'homework',label:'自主模考'},h),
      timing:cardTiming(mock),meta:`${publicationLabel(mock)}${audience?'<span>'+h(audience)+'</span>':''}<span>${mock.questionCount} 题 · ${mock.timeLimitMinutes} 分钟</span><span>${scheduled?'开放 '+date(mock.opensAt)+' · ':''}截止 ${date(mock.dueAt)}</span>`,
      phoneStats:phoneWorkStatus([
        ['已出分',counts?.published],['未出分',counts?.published==null?null:counts.submitted-counts.published],
        [scheduled?'待开始':'未提交',counts?.missing]
      ]),
      stats,actions:scheduled?link(target,'查看安排','primary'):submissionButton(mock.id,'查看名单')});
  }
  function dashboard(initialMocks) {
    const t = teacher(),
      key =
        "hw-filters:" + state.user.id + ":" + (state.workspaceClassId || "all");
    const bySubmission = new Map();
    function indexProgress(){
      bySubmission.clear();
      for(const m of state.learning?.mistakes || []){
        if(!bySubmission.has(m.submissionId))bySubmission.set(m.submissionId,[]);
        bySubmission.get(m.submissionId).push(m);
      }
    }
    if(!t)indexProgress();
    let category = '';
    let publishOrder = 'desc';
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) || "{}");
      Object.assign(state, saved);
      if(isAssessmentCategory(saved.assignmentCategory))category=saved.assignmentCategory;
      if(t && saved.publishOrder==='asc')publishOrder='asc';
      if(!t && ['asc','desc','priority'].includes(saved.studentSort))publishOrder=saved.studentSort;
    } catch {}
    if(t&&state.guideClassId){
      state.assignmentClass=state.classes.find(c=>classKey(c.id)===classKey(state.guideClassId))?.id;
      if(!state.assignmentClass)throw Error('该班级已不可用');
      state.assignmentSearch='';state.assignmentFilter='all';state.assignmentCourse='';category='';
      state.guideClassId='';
    }
    const filters = t
      ? [
          ["all", "全部状态"],
          ["published", "已发布"],
          ["draft", "草稿"],
        ]
      : [
          ["todo", "待我完成"],
          ["submitted", "已提交"],
          ["done", "已出分"],
        ];
    if (!filters.some(([key]) => key === state.assignmentFilter))
      state.assignmentFilter = t ? "all" : "todo";
    const subjects=coursesFor(state.assignments,state.classes);
    let subject=t?'all':selectedCourse(state.user.id,['all',...subjects],'all');
    const subjectOf=a=>{
      const course=assignmentCourse(a,state.classes);
      return course==='unknown' && a.course ? a.course : course;
    };
    const courses=[...new Set(state.assignments.map(subjectOf))];
    if (!courses.includes(state.assignmentCourse)) state.assignmentCourse = "";
    if(!state.classes.some(c=>c.id===state.assignmentClass))state.assignmentClass='';
    const params=new URLSearchParams(location.hash.split('?')[1]||'');
    const linked=unitIdentity(params.get('unit'));
    let unit=!t&&linked&&linked.course===params.get('course')&&subjects.includes(linked.course)?params.get('unit'):null;
    if(unit){subject=linked.course;rememberCourse(state.user.id,subject);}
    if(unit){state.assignmentSearch='';category='';}
    const sortLabel = t ? '发布时间' : '布置时间';
    const sortControl = `<select id="assignment-publish-order" aria-label="按发布时间排序"><option value="desc">发布时间 · 从新到旧</option><option value="asc">发布时间 · 从旧到新</option></select>`;
    const studentOrders={priority:'学习优先',desc:'最新布置',asc:'最早布置'};
    const classField=t?`<label><span class="sr-only">筛选班级</span><select id="assignment-class" aria-label="筛选班级"><option value="">全部班级</option>${state.classes.map(c=>`<option value="${h(c.id)}" ${state.assignmentClass===c.id?"selected":""}>${h(c.name)}</option>`).join("")}</select></label>`:'';
    const courseField=t && courses.length>1?`<label><span class="sr-only">筛选课程</span><select id="assignment-course"><option value="">全部课程</option>${courses.map((c) => `<option value="${h(c)}" ${state.assignmentCourse === c ? "selected" : ""}>${h((isSubject(c)||["mixed","unknown"].includes(c))?courseLabel(c):c)}</option>`).join("")}</select></label>`:'';
    const categoryFilter=`<label class="assignment-category-filter" data-category="${category}"><span class="sr-only">作业类别</span><select id="assignment-category" aria-label="筛选作业类别"><option value="">全部类别</option>${assessmentCategories.map(c=>`<option value="${c.id}" ${category===c.id?'selected':''}>${c.label}</option>`).join('')}</select></label>`;
    const searchField=`<label class="search-field"><span class="sr-only">查找作业</span><input id="assignment-search" type="search" placeholder="查找作业" value="${h(state.assignmentSearch)}"></label>`;
    const statusControl=t?`<label class="assignment-status-filter"><select id="assignment-status" aria-label="作业状态">${filters.map(([v,label])=>`<option value="${v}" data-status-label="${label}" ${state.assignmentFilter===v?"selected":""}>${label}</option>`).join("")}</select></label>`:assignmentFilters(filters,'作业状态',state.assignmentFilter,'filter',true);
    const toolbar=t?`<div class="assignment-toolbar teacher-filters">${statusControl}
      <div class="assignment-search-controls">${classField}${categoryFilter}${searchField}
        <details class="teacher-filter-menu"><summary>筛选与排序</summary><div class="filter-panel">${courseField}<label><span class="sr-only">${sortLabel}</span>${sortControl}</label></div></details>
      </div></div>`:`<div class="v2-toolbar">${statusControl}
      ${searchField}<button type="button" popovertarget="v2-filters">筛选</button>
      <div id="v2-filters" popover="auto">${categoryFilter}
      <select id="student-assignment-order" aria-label="作业排序">${Object.entries(studentOrders).map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select><button type="button" data-reset-category>恢复默认</button></div></div>`;
    // Preserve an expanded group when fresh data replaces the cached list.
    let unbindFilters;
    let optionalOpen=!t && !!main.querySelector('[data-optional-history][open]');
    let otherOpen=!t && !!main.querySelector('.work-other:not([data-optional-history])[open]');
    main.innerHTML = `<section class="paper workspace-home"${t?"":' data-student-assignments'}>${head("", t ? "作业管理" : "我的学习", t ? "" : state.classes.map((c) => c.name).join(" · "), t && !ctx.placeClassControl ? link("new", "新建作业", "primary") + link("trash","回收站","text-button") : "")}${t ? "" : `<div data-student-focus></div>`+courseTabs(subjects,subject,{all:true})+`<div data-course-summary></div>`}${toolbar}<div data-mock-tasks></div><p class="sr-only" id="assignment-count" role="status"></p><div id="task-workspace" ${t?"data-work-scroll":""}></div></section>`;
    if(!t){
      if(unit){
        const clear=document.createElement('button');clear.className='v2-unit';
        clear.textContent='Unit '+unit.split('-').at(-1)+' · 清除范围';
        clear.onclick=()=>{unit=null;scope.remove();history.replaceState(history.state,'','#assignments');draw();};
        const scope=document.createElement('div');
        scope.className='v2-unit-nav';scope.append(clear);
        const origin=studentOrigin();
        if(origin?.from.startsWith('#library/')){
          const back=document.createElement('a');back.href=origin.from;back.dataset.originBack='';back.textContent='返回课件';scope.append(back);
        }
        main.querySelector('.v2-toolbar').after(scope);
      }
      const anchor=main.querySelector('[popovertarget="v2-filters"]');
      const filters=main.querySelector('#v2-filters');
      const wideFilters=matchMedia('(min-width:960px)');
      let lastFilter;
      const rememberFilter=e=>{
        lastFilter=filters.contains(e.target)||e.target===anchor?e.target:null;
      };
      const forgetFilter=()=>{lastFilter=null;};
      document.addEventListener('focusin',rememberFilter);
      document.addEventListener('pointerdown',forgetFilter,true);
      const syncFilters=()=>{
        const inline=wideFilters.matches&&document.documentElement.dataset.uiMode!=='phone';
        if(inline===!filters.hasAttribute('popover'))return;
        const from=lastFilter||(filters.matches(':popover-open')?anchor:null);
        if(filters.matches(':popover-open'))filters.hidePopover();
        if(inline)filters.removeAttribute('popover');
        else filters.setAttribute('popover','auto');
        if(from)(inline?(from===anchor?filters.querySelector('select'):from):anchor)?.focus({preventScroll:true});
      };
      syncFilters();
      wideFilters.addEventListener('change',syncFilters);
      const modeObserver=new MutationObserver(syncFilters);
      modeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-ui-mode']});
      const stopMenu=bindActionMenu(anchor,filters,224);
      unbindFilters=()=>{document.removeEventListener('focusin',rememberFilter);document.removeEventListener('pointerdown',forgetFilter,true);wideFilters.removeEventListener('change',syncFilters);modeObserver.disconnect();stopMenu?.();};
    }
    if(!t)main.querySelector('[data-subject-switch]')?.setAttribute('data-phone-tools','');
    let closePreview, pendingSummary;
    function afterPreview(refresh) {
      if (!closePreview) refresh();
      else if (!pendingSummary || refresh !== draw) pendingSummary = refresh;
    }
    let listedMocks=new Map();
    state.studentQueues=!t;
    const mockList=tasks=>mountMockList(main.querySelector('[data-mock-tasks]'),{api,state,initialMocks:tasks,refresh:()=>afterPreview(draw)});
    let drawMocks=mockList(initialMocks);
    const agenda=t?null:mountRecallAgenda(main.querySelector('#task-workspace'),api);
    const sortPicker = $('#assignment-publish-order');
    if (sortPicker) {
      sortPicker.value = publishOrder;
      sortPicker.onchange = () => { publishOrder = sortPicker.value; draw(); };
    }
    const studentOrder=$('#student-assignment-order');
    if(studentOrder){
      studentOrder.value=publishOrder;
      studentOrder.onchange=()=>{publishOrder=studentOrder.value;draw();};
    }
    const classControl=$('#assignment-class');
    ctx.placeClassControl?.(classControl);
    const categoryPicker=$("#assignment-category");
    if(!t){
      $('[data-reset-category]').onclick=()=>{
        setCategory('');studentOrder.value=publishOrder='desc';
        const v2f=$('#v2-filters');if(v2f?.matches?.(':popover-open'))v2f.hidePopover();
        draw();
        const trig=$('[popovertarget="v2-filters"]');
        (trig?.offsetParent?trig:categoryPicker)?.focus({preventScroll:true});
      };
    }
    const search=$("#assignment-search");
    const coursePicker=$("#assignment-course");
    let sharedFilters;
    if(t){
      const toolbar=$('.assignment-toolbar');
      const status=toolbar.querySelector('#assignment-status');
      status.onchange=()=>{state.assignmentFilter=status.value;draw();};
      const originalMenu=toolbar.querySelector('.teacher-filter-menu');
      const conditions=()=>[
        ...(classControl?.value?[{inHeader:!!ctx.placeClassControl,label:classControl.selectedOptions[0].textContent,clear:()=>{
          classControl.value='';classControl.dispatchEvent(new Event('change'));
        }}]:[]),
        ...(category?[{label:categoryPicker.selectedOptions[0].textContent,clear:()=>{setCategory('');draw();}}]:[]),
        ...(state.assignmentFilter!=='all'?[{label:filters.find(([key])=>key===state.assignmentFilter)[1],clear:()=>{
          state.assignmentFilter='all';draw();
        }}]:[]),
        ...(search.value.trim()?[{search:true,label:'搜索 '+search.value.trim(),clear:()=>{search.value='';draw();}}]:[]),
        ...(coursePicker?.value&&!coursePicker.disabled?[{extra:true,label:coursePicker.selectedOptions[0].textContent,clear:()=>{
          coursePicker.value='';coursePicker.dispatchEvent(new Event('change'));
        }}]:[]),
        ...(publishOrder==='asc'&&state.assignmentFilter!=='draft'?[{extra:true,label:'最早发布',clear:()=>{sortPicker.value='desc';sortPicker.onchange();}}]:[]),
      ];
      const fields=[
        status.parentElement,
        ...(!ctx.placeClassControl&&classControl?[classControl.closest('label')]:[]),
        categoryPicker.closest('label'),
      ];
      const extraFields=[...originalMenu.querySelector('.filter-panel').children];
      const promoteExtra=fields.length+extraFields.length<=3;
      sharedFilters=mountWorkspaceFilters(toolbar,{
        primary:promoteExtra?[...fields,...extraFields]:fields,
        search:search.closest('label'),
        extra:promoteExtra?[]:extraFields,
        conditions,
      });
      toolbar.querySelector('.assignment-search-controls').remove();
    }
    const subjectTabs=main.querySelector('[data-student-assignments] > [data-subject-switch]');
    if(subjectTabs)subjectTabs.dataset.phoneTools='';
    const clearSearch=$('[data-clear-search]');
    if(clearSearch)clearSearch.onclick=()=>{$('#assignment-search').value='';draw();$('#assignment-search').focus();};
    main.querySelector('#task-workspace').addEventListener('click', event => {
      const trigger = event.target.closest('[data-submission-preview]');
      if (!trigger) return;
      closePreview?.(false);
      const id=trigger.dataset.submissionPreview, mock=listedMocks.get(id);
      const assignment = mock || state.assignments.find(a => a.id === id);
      if (!assignment) return;
      const scope = mock?.classId || state.assignmentClass;
      closePreview = openSubmissionPreview({trigger, assignment, scope, link, h, api,
        scopeName: state.classes.find(c => classKey(c.id) === classKey(scope))?.name,
        loadRows:mock?async()=>mockSubmissionRows(await api('self-practice/tasks/'+encodeURIComponent(id))):undefined,
        recordRoute:mock?'mock-task/'+encodeURIComponent(id):undefined,
        recordLabel:mock?.mode==='personal'?'查看完整作答记录':undefined,
        onClose(restore) {
          closePreview = null;
          if (pendingSummary) {
            const refresh = pendingSummary;
            pendingSummary = null;
            refresh();
            if (restore) main.querySelector('[data-submission-preview="' + CSS.escape(assignment.id) + '"]')?.focus({preventScroll:true});
          }
        }
      });
    });
    let visibleLimit=24, listScope='';
    function draw() {
      pendingSummary = null;
      closePreview?.(false);
      const taskScope=(state.nextTasks||[]).filter(x=>(subject==='all'||x.course===subject)&&(!category||x.category===category));
      const fixed=singleClassCourse(state.classes.find(c=>c.id===state.assignmentClass));
      const picker=$("#assignment-course");
      if(picker){
        picker.closest('label').hidden=Boolean(fixed);
        picker.disabled=Boolean(fixed);
      }
      const inCategory=a=>{
        if(category&&categoryOf(a).id!==category)return false;
        if(!unit)return true;
        if(assignmentInUnit(a,unit)||a.librarySourceUnit===unit)return true;
        if(a.libraryUnit||a.librarySourceUnit||a.libraryUnits?.length)return false;
        const titleUnit=/(?:unit\s*|^|\s)(\d{1,3})(?:\.\d+|\b)/i.exec(a.title);
        return Number(titleUnit?.[1])===linked.number;
      };
      if(!t){
        agenda(subject);
        const anchor=$('[popovertarget="v2-filters"]');
        const applied=[category&&categoryPicker.selectedOptions[0]?.textContent,publishOrder!=='desc'&&studentOrders[publishOrder]].filter(Boolean);
        anchor.textContent=applied.join(' · ')||'筛选';
        anchor.toggleAttribute('data-active',!!applied.length);
        anchor.setAttribute('aria-label','筛选与排序 · '+[categoryPicker.selectedOptions[0]?.textContent,studentOrders[publishOrder]].join(' · '));
        const scoped=state.assignments.filter(a=>inCategory(a)&&(subject==='all'||assignmentCourse(a,state.classes)===subject));
        $('[data-course-summary]').innerHTML=studentSummaryMarkup(scoped);
        const focus=$('[data-student-focus]');
        const focusHtml=!unit&&state.assignmentFilter==='todo'&&!search.value?studentFocusMarkup({state:{...state,nextTasks:taskScope},h,link,date}):'';
        if(focus.__html!==focusHtml){focus.__html=focusHtml;focus.innerHTML=focusHtml;}
      }

      state.assignmentSearch = search.value;
      sharedFilters?.update();
      if(clearSearch)clearSearch.hidden=!state.assignmentSearch;
      const term = state.assignmentSearch.trim().toLocaleLowerCase(),
        base = state.assignments.filter(
          (a) =>
            (!t || !state.assignmentClass || a.classIds?.includes(state.assignmentClass) || (!a.published&&!a.classIds?.length)) &&
            (t?(fixed || !state.assignmentCourse || subjectOf(a) === state.assignmentCourse):(subject==='all'||assignmentCourse(a,state.classes)===subject)) &&
            inCategory(a) && a.title.toLocaleLowerCase().includes(term),
        );
      const receipts = new Map(t?[]:assignmentRecords(state.submissions).filter(r=>r.grade?.total!=null).map(r=>[r.assignmentId,r.effective]));
      const studentGroups = new Map(t ? [] : base.map(a => {
        const info=assignmentState(a,state.submissions);
        const group=studentQueue(info,a.opensAt);
        return [a.id,group];
      }));
      const matches = (a, k) =>
        k === "all" ||
        (t
          ? k === "published"
            ? a.published
            : !a.published
          : k==='done'?receipts.has(a.id):studentGroups.get(a.id)===k);
      const priority=!t&&publishOrder==='priority';
      const {counts:mockCounts,rows:mockRows,other:otherMocks=[]}=drawMocks({course:t?fixed||state.assignmentCourse:subject,term,category,unit});
      if(t)listedMocks=new Map(mockRows.map(mock=>[mock.id,mock]));
      const mockCount=mockCounts[state.assignmentFilter]||0;
      if(t){
        const status=$('#assignment-status');
        for(const opt of status.options){
          const count=base.filter(a=>matches(a,opt.value)).length+(mockCounts[opt.value]||0);
          opt.textContent=opt.dataset.statusLabel+' '+count;
        }
        status.value=state.assignmentFilter;
      }else $$("[data-count]").forEach(
        (el) =>
          (el.textContent =
            " " + (base.filter((a) => matches(a, el.dataset.count)).length+(mockCounts[el.dataset.count]||0))),
      );
      const filtered = base.filter((a) => matches(a, state.assignmentFilter));
      if (t && sortPicker) {
        const draft=state.assignmentFilter==='draft';
        sortPicker.closest('label').hidden=draft;
        const menu=main.querySelector('.ui-filter-more');
        if(menu)menu.hidden=draft&&(!picker||picker.disabled);
      }
      const rows = t || state.assignmentFilter === 'draft' ? filtered : byPublication(filtered, publishOrder==='priority'?'desc':publishOrder);
      $("#assignment-count").textContent = `${rows.length+mockCount} 份作业`;
      try {
        sessionStorage.setItem(
          key,
          JSON.stringify({
            assignmentCategory: category,
            assignmentFilter: state.assignmentFilter,
            assignmentSearch: state.assignmentSearch,
            assignmentCourse: state.assignmentCourse,
            assignmentClass:state.assignmentClass,
            ...(t?{publishOrder}:{studentSort:publishOrder}),
          }),
        );
      } catch {}
      const pane = $("#task-workspace");
      pane.className = "";
      // Preserve the closed group when filters or summary counts change.
      optionalOpen=pane.querySelector('[data-optional-history]')?.open ?? optionalOpen;
      const optional=!t&&state.assignmentFilter==='todo'?base.filter(a=>studentGroups.get(a.id)==='optional'):[];
      otherOpen=pane.querySelector('.work-other:not([data-optional-history])')?.open ?? otherOpen;
      const other=!t&&state.assignmentFilter==='todo'?
        [...base.filter(a=>studentGroups.get(a.id)==='other').map(a=>studentCard(a,bySubmission)),...otherMocks.map(m=>mockCard(m))]:[];
      function appendOther(){
        if(optional.length){
          const cards=byPublication(optional).map(a=>studentCard(a,bySubmission)).join('');
          pane.insertAdjacentHTML('beforeend','<details class="work-other" data-optional-history'+(optionalOpen||term?' open':'')+'><summary>入班前作业 · 自愿补做 '+optional.length+'</summary><div class="assignment-grid">'+cards+'</div></details>');
        }
        if(other.length)pane.insertAdjacentHTML('beforeend','<details class="work-other"'+(otherOpen?' open':'')+'><summary>未开放、已截止或待录分 · '+other.length+'</summary><div class="assignment-grid">'+other.join('')+'</div></details>');
      }
      if (!rows.length && !mockCount) {
        if(optional.length){pane.innerHTML='';appendOther();return;}
        if(!t&&!term&&!category&&!unit){
          pane.innerHTML='<div class="empty"><h2>'+({todo:'暂时没有需要你完成的作业',submitted:'暂无等待批阅的作业',done:'暂时没有已出分的作业'})[state.assignmentFilter]+'</h2></div>';
          appendOther();return;
        }
        pane.innerHTML = `<div class="empty"><h2>${state.assignments.length ? "没有符合条件的作业" : t ? "准备第一份作业" : "老师发布后，作业会出现在这里"}</h2>${state.assignments.length ? '<button class="secondary" data-reset>清空筛选</button>' : t ? link("new", "新建作业", "primary") : link("account", "查看我的班级")}</div>`;
        $("[data-reset]")?.addEventListener("click", () => {
          setCategory("");
          state.assignmentFilter = t ? "all" : "todo";
          state.assignmentSearch = "";
          state.assignmentClass = "";
          state.assignmentCourse = "";
          $("#assignment-search").value="";
          if(t)for(const control of [classControl,$("#assignment-course")]){if(control)control.value="";}
          for(const button of $$("[data-filter]"))button.setAttribute("aria-pressed",String(button.dataset.filter===state.assignmentFilter));
          draw();
          $("#assignment-search").focus({preventScroll:true});
        });
        return;
      }
      if (!t) {
        const taskById=new Map(taskScope.filter(x=>x.kind==='assignment').map(x=>[x.id,x]));
        const cards=new Map(rows.map(a=>[a.id,studentCard(a,bySubmission,taskById.get(a.id),receipts.get(a.id))]));
        const remainingMocks=new Map(mockRows.map(mock=>[mock.id,mock]));
        const ordered=[];
        if(priority)for(const task of taskScope){
          if(task.kind==='assignment'&&cards.has(task.id)){ordered.push(cards.get(task.id));cards.delete(task.id);}
          else if(task.kind==='mock' && remainingMocks.has(task.id)){
            ordered.push(mockCard(remainingMocks.get(task.id),task));remainingMocks.delete(task.id);
          }
        }
        const otherMocks=[...remainingMocks.values()].map(mock=>mockCard(mock));
        const studentRows=priority?[...ordered,...cards.values(),...otherMocks]:byPublication([...rows,...mockRows.map(m=>({...m,published:true,publishedAt:m.publishedAt||m.createdAt||m.opensAt}))],publishOrder).map(a=>cards.get(a.id)||mockCard(remainingMocks.get(a.id)));
        const scopeKey=JSON.stringify([state.assignmentFilter,publishOrder,subject,category,term]);
        if(scopeKey!==listScope){listScope=scopeKey;visibleLimit=24;}
        pane.innerHTML='<div class="assignment-grid">'+studentRows.slice(0,visibleLimit).join('')+'</div>';
        if(studentRows.length>visibleLimit){
          const more=document.createElement('button');more.type='button';more.className='secondary';more.textContent='加载更多';pane.append(more);
          more.onclick=()=>{const grid=pane.querySelector('.assignment-grid');grid.insertAdjacentHTML('beforeend',studentRows.slice(visibleLimit,visibleLimit+24).join(''));visibleLimit+=24;if(visibleLimit>=studentRows.length)more.remove();};
        }
        appendOther();bindActions();
        return;
      }
      const mocks=new Set(mockRows.map(mock=>({...mock,published:true})));
      const teacherRows=byPublication([...rows,...mocks],publishOrder);
      const renderTeacherRow=assignment=>mocks.has(assignment)?mockManagementRow(assignment):row(assignment);
      if (state.assignmentFilter !== "all" || term) {
        pane.innerHTML = section(
          "作业 · " + (rows.length+mockCount),
          "blue",
          teacherRows.map(renderTeacherRow).join(""),
        );
        bindActions();
        return;
      }
      const published=teacherRows.filter(a=>a.published),draft=rows.filter(a=>!a.published);
      const sections=[
        published.length && section('已发布 · '+published.length,'blue',published.map(renderTeacherRow).join('')),
        draft.length && section('草稿 · '+draft.length,'lilac',draft.map(row).join(''))
      ];
      pane.className='workspace-single';
      pane.innerHTML='<div class="workspace-primary">'+sections.filter(Boolean).join('')+'</div>';
      bindActions();
    }
    bindAssignmentFilters(main,'filter',value=>{state.assignmentFilter=value;draw();});
    function bindSubjects(){
      $$('button[data-subject]').forEach(b=>b.onclick=()=>{
        if(unit)main.querySelector('.v2-unit')?.click();
        subject=b.dataset.subject;
        rememberCourse(state.user.id,subject);
        $$('button[data-subject]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
        draw();
      });
    }
    bindSubjects();
    classControl?.addEventListener("change",e=>{state.assignmentClass=e.target.value;draw();});
    function setCategory(value){
      category=value;
      categoryPicker.value=value;
      categoryPicker.parentElement.dataset.category=value;
    }
    categoryPicker.onchange=()=>{setCategory(categoryPicker.value);draw();};
    $("#assignment-search").oninput = draw;
    $("#assignment-course")?.addEventListener("change", (e) => {
      state.assignmentCourse = e.target.value;
      draw();
    });
    draw();
    const version=state.routeVersion;
    let request=0;
    const loadSummary=()=>{const seq=++request;return api('assignments/roster-summary').then(data=>{if(version!==state.routeVersion||seq!==request)return;state.rosterSummaries=data.summaries;state.rosterByClass=data.byClass;state.rosterError=false;afterPreview(draw);}).catch(()=>{if(version!==state.routeVersion||seq!==request)return;state.rosterError=true;afterPreview(()=>{draw();const b=document.createElement('button');b.className='text-button roster-retry';b.textContent='班级名单同步失败 · 重试';b.onclick=()=>{b.disabled=true;loadSummary();};$('#task-workspace').prepend(b);});});};
    if(t){
      $('#task-workspace').addEventListener('exam-group-saved',()=>{
        state.rosterSummaries=null;state.rosterByClass=null;state.rosterError=false;
        draw();void loadSummary();
      });
      void loadSummary();
    }
    const view=main.querySelector('[data-student-assignments]');
    let watchTimer;
    const awaiting=()=>state.learning?.mistakes?.filter(m=>['queued','manual'].includes(m.verification?.status)) || [];
    const watch=async()=>{
      if(!view?.isConnected||version!==state.routeVersion)return;
      const pending=awaiting();
      if(!pending.length)return;
      try{
        if(!document.hidden){
          const {updates}=await api('learning/correction-updates');
          const status=new Map(updates.map(r=>[r.id,r]));
          if(pending.some(({verification:v})=>status.get(v.id)?.status!==v.status || status.get(v.id)?.revision!==v.revision)){
            const [fresh,updatedAgenda]=await Promise.all([api('learning?view=home'),api('student-agenda')]);
            if(!view.isConnected||version!==state.routeVersion)return;
            const grades=new Map(fresh.submissions.map(s=>[s.id,s.publishedGrade]));
            for(const s of state.submissions)if(grades.has(s.id))s.publishedGrade=grades.get(s.id);
            state.learning=fresh;window.dispatchEvent(new Event('student:correction'));state.nextTasks=updatedAgenda.tasks;indexProgress();draw();
          }
        }
      }catch{/* Keep the last confirmed counts until the next successful read. */}
      if(view.isConnected&&version===state.routeVersion)schedule();
    };
    function schedule(){
      const pending=awaiting();
      if(pending.length)watchTimer=setTimeout(watch,pending.some(m=>m.verification.status==='queued')?6500:30000);
    }
    if(view)schedule();
    const listScroll=t && main.id==='homework-main' ? $('#task-workspace') : main.id==='homework-main' ? document.scrollingElement : main;
    const saved=state.assignmentListPosition;
    if(saved){requestAnimationFrame(()=>{listScroll.scrollTop=saved.top;const target=main.querySelector('[href="'+CSS.escape(saved.href||'')+'"]');target?.focus({preventScroll:true});});}
    state.viewCleanup=()=>{unbindFilters?.();pendingSummary=null;closePreview?.(false);clearTimeout(watchTimer);sharedFilters?.destroy();state.assignmentListPosition={top:listScroll.scrollTop,href:document.activeElement?.getAttribute('href')};};
    // A cached student dashboard owns its toolbar, agenda and listeners until navigation.
    if(!view)return;
    const {assignments,submissions,classes,learning,nextTasks}=state;
    return mocks=>{
      if(!view.isConnected||version!==state.routeVersion)return;
      const same=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b);
      const nextSubjects=coursesFor(state.assignments,state.classes);
      const changedClasses=!same(classes,state.classes);
      const changedSubjects=!same(subjects,nextSubjects);
      if(!changedClasses&&!changedSubjects&&same(initialMocks,mocks)&&same(assignments,state.assignments)
        &&same(submissions,state.submissions)&&same(learning?.mistakes,state.learning?.mistakes)
        &&same(nextTasks,state.nextTasks))return;
      if(changedClasses){
        view.querySelector('.paper-head').outerHTML=head('', '我的学习',state.classes.map(c=>c.name).join(' · '));
      }
      if(changedSubjects||changedClasses){
        if(subject!=='all'&&!nextSubjects.includes(subject)){
          subject='all';
          if(unit){unit=null;view.querySelector('.v2-unit-nav')?.remove();}
        }
        subjectTabs.outerHTML=courseTabs(nextSubjects,subject,{all:true});
        view.querySelector('[data-subject-switch]').dataset.phoneTools='';
        bindSubjects();
      }
      drawMocks=mockList(mocks);
      indexProgress();
      clearTimeout(watchTimer);
      schedule();
      afterPreview(draw);
    };
  }
  async function trash() {
    const { assignments } = await api("assignments?trash=1");
    const rows = state.workspaceClassId
      ? assignments.filter(a=>a.classIds?.includes(state.workspaceClassId)||(!a.published&&!a.classIds?.length))
      : assignments;
    main.innerHTML = `<section class="paper">${head("", "回收站", "原始提交、成绩和附件仍然保留。", link("assignments", "返回作业列表"))}<div data-work-scroll>${section("已移除 · " + rows.length, "rose", rows.length ? rows.map((a) => `<article class="assignment-row"><div><h2>${h(a.title)}</h2><p class="hint">移入时间 ${date(a.deletedAt)}</p></div><button class="secondary" data-restore="${h(a.id)}">恢复作业</button></article>`).join("") : '<p class="empty-inline">回收站是空的。</p>')}</div></section>`;
    $$("[data-restore]").forEach(
      (b) =>
        (b.onclick = async () => {
          b.disabled = true;
          try {
            await post("assignments/" + b.dataset.restore + "/restore");
            toast("作业已恢复；暂停的批阅可在待复核中继续");
            await trash();
          } catch (e) {
            toast(e.message);
            b.disabled = false;
          }
        }),
    );
  }
  const edit = createAssignmentEditor(ctx);
  return { dashboard, trash, edit, actions };
}
