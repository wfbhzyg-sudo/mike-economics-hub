import {openSubmissionPreview} from './submission-preview.js';
import {progressLabel} from './student-agenda.js';
import {mountMockList,mockStatus,mockSubmissionRows} from './mock-tasks.js';
import {mountWorkspaceFilters, undoToast} from './workspace-controls.js';
import {compatibleExam,examTargets,hasExamLink} from './exam-groups.js';
import {scoreMaximum} from './score-entry.js';
import {assessmentCategories,categoryField,categoryOf,isAssessmentCategory} from './assessment-category.js';
import {scoreModeField} from './assignment-navigation.js';
import {isLibraryDraft} from './library-draft.js';
import {paperCheckButton} from './paper-check.js';
import {isSubject,subjectInfo} from './subject-catalog.js';
import {audiencePicker,bindAudiencePicker,audienceLabel} from './audience-picker.js';
import {assignmentCourse,courseLabel,coursesFor,courseTabs,selectedCourse,rememberCourse,classKey,namedCourse,singleClassCourse} from './course-scope.js';
import {studentAssignmentAction,assignmentOpensLater,publicationTime,byPublication} from './assignment-navigation.js';
import {studentFocusMarkup} from './student-home.js';
import {highlightText} from './search-text.js';
import { assignmentState, assignmentRecords, correctionCounts } from "./learning-model.js";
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
  if (time === null) return '<span>布置时间未记录</span>';
  const offline = (a.offline || a.format === 'score') && !a.publishedAt;
  const label = student ? '布置' : offline ? '线下布置' : '发布';
  const display = student ? studentPublicationDate : offline ? classroomDate : publicationDate;
  return `<time datetime="${new Date(time).toISOString()}">${label} ${display.format(time)}</time>`;
}

import {mountRecallAgenda} from './student-actions.js';
export function arrangeAssignmentFields(form){
  const fields=form.querySelector('.work-editor-fields'),basics=fields.querySelector('.editor-basics');
  const policy=basics.querySelector('.editor-policy'),audience=basics.querySelector('.audience-picker');
  if(audience)basics.prepend(audience);
  const schedule=document.createElement('div');schedule.className='assignment-schedule';
  for(const name of ['opensAt','dueAt','correctionDueAt','assessmentCategory','publishedMaximum']){
    const label=form.elements.namedItem(name)?.closest('label');if(label)schedule.append(label);
  }
  fields.append(schedule);
  const settings=document.createElement('details');settings.className='assignment-settings';
  settings.innerHTML='<summary>评分与提交设置</summary>';settings.append(policy);fields.append(settings);
  const notes=fields.querySelector('.editor-notes .work-section-body');
  if(notes){
    const aside=notes.closest('aside'),fold=document.createElement('details');
    fold.className='assignment-notes';fold.innerHTML='<summary>输入题目或补充作答要求</summary>';
    fold.append(notes);aside.replaceWith(fold);
    if([...notes.querySelectorAll('input,textarea')].some(el=>el.value.trim()))fold.open=true;
  }
  form.addEventListener('invalid',event=>{
    for(let el=event.target.parentElement;el&&el!==form;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;
  },true);
}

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
    field,
    area,
    formHandler,
    uploadWidget,
    metadata,
  } = ctx;
  const $ = (s, r = main) => r.querySelector(s),
    $$ = (s, r = main) => [...r.querySelectorAll(s)];
  const teacher = () => state.user.role === "teacher";
  const section = (title, tone, content, action = "") =>
    `<section class="work-section" data-tone="${tone}"><header class="work-section-heading"><h2>${title}</h2>${action}</header><div class="work-section-body">${content}</div></section>`;
  const busy = (s) =>
    ["needs_review"].includes(s.status) ||
    s.reviewRequests?.some((r) => r.status === "open");
  const submitted = (a) =>
    assignmentRecords(
      state.submissions.filter((s) => s.assignmentId === a.id),
      [a],
    );
  function studentSubject(a) {
    const subject=assignmentCourse(a,state.classes);
    return `<span class="subject-tag" data-subject="${subject}" data-subject-tone="${subjectInfo(subject)?.tone||'slate'}">${courseLabel(subject)}</span>`;
  }
  function menu(a) {
    return `<button type="button" class="secondary row-more" data-more="${h(a.id)}" aria-label="更多操作：${h(a.title)}" title="更多作业操作">⋯</button>`;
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
    const t = teacher(),
      info = assignmentState(a, state.submissions),
      records = t ? submitted(a) : [],
      review = records.filter((r) => busy(r.latest)),
      done = records.filter((r) => r.grade),
      questions = (t ? a.rubric : a.questions) || [],
      score = scoreMaximum(a);
    const studentAction=studentAssignmentAction(a,state.submissions);
    const scopeSuffix=state.assignmentClass?'/'+encodeURIComponent(state.assignmentClass):'/all-classes';
    const target=t?(a.published?'overview/'+a.id+'/all'+scopeSuffix:'edit/'+a.id):studentAction.target;
    const action=t?(a.published?(a.offline||a.format==='score'?'查看成绩':'查看提交'):'继续草稿'):studentAction.action;
    const tone = t
      ? review.length
        ? "sand"
        : a.published
          ? "blue"
          : "lilac"
      : { todo: "blue", processing: "lilac", done: "sage", closed: "sand" }[
          info.key
        ];
    if(t){
      const subject=assignmentCourse(a,state.classes);
      const opensLater=assignmentOpensLater(a);
      const offline=a.offline||a.format==='score';
      const packTopic=a.libraryPackTopic && !(a.title.match(/\d+\.\d+/g)||[]).includes(a.libraryPackTopic)
        ? `<span>Topic ${h(a.libraryPackTopic)}</span>` : '';
      const counts=state.assignmentClass?state.rosterByClass?.[state.assignmentClass]?.[a.id]:state.rosterSummaries?.[a.id], summary=counts||{submitted:records.length,review:review.length,published:done.length};
      const stat=(filter,text,cls)=>link('overview/'+a.id+'/'+filter+scopeSuffix,text,'roster-count ui-flow-status '+cls);
      const total=counts?.missing==null?0:Number(counts.submitted)+Number(counts.missing);
      const rosterProgress=total>0
        ? `<progress max="${total}" value="${counts.submitted}" aria-label="已交作业进度"></progress>`
        : '';
      return managementRow({
        subject,title:link(target,highlightText(a.title,state.assignmentSearch),'task-name'),
        timing:a.published?cardTiming(a):'未发布',badges:!a.published?'<span class="ui-flow-status">草稿</span>':examBadge(a)||categoryBadge(a),
        meta:`${packTopic}${publicationLabel(a)}<span>${h(audienceLabel(state.classes,a))}</span><span>${a.opensAt&&Date.parse(a.opensAt)>Date.now()?'开放 '+date(a.opensAt)+(a.dueAt?' · 截止 '+date(a.dueAt):''):a.dueAt?'截止 '+date(a.dueAt):'不限截止时间'}</span>`,
        stats:a.published?(!counts?'<span class="hint">'+(state.rosterError?'班级人数待重试':'正在核对人数…')+'</span>':offline?`${stat('recorded',(summary.recorded??done.filter(r=>r.grade?.total!=null).length)+(summary.unrecorded!=null?'/'+(Number(summary.recorded||0)+summary.unrecorded):'')+' 已录','is-submitted')}${stat('unrecorded',summary.unrecorded==null?(state.rosterError?'名单待重试':'同步名单…'):summary.unrecorded+' 待录','is-unrecorded')}`:`${stat('submitted',summary.submitted+(total?'/'+total:'')+' 已交'+rosterProgress,'is-submitted')}${stat('missing',summary.missing==null?(state.rosterError?'名单待重试':counts?'—':'同步名单…'):summary.missing+(opensLater?' 待开始':' 未提交'),!opensLater&&summary.missing>0?'is-missing':summary.missing===0?'is-zero':'is-neutral')}${stat('published',summary.published+' 已出分','is-published')}${summary.review?stat('review',summary.review+' 待处理','is-review'):''}`):'<span class="hint">发布后查看名单</span>',
        phoneStats:a.published?phoneWorkStatus([
          ['已出分',offline?counts?.recorded:counts?.published,offline?'recorded':'published'],
          ['未出分',offline?counts?.unrecorded:counts?.ungraded,offline?'unrecorded':'ungraded'],
          [opensLater?'待开始':'未提交',offline?null:counts?.missing,'missing']
        ],filter=>'overview/'+a.id+'/'+filter+scopeSuffix,counts?(offline?'线下作业不统计提交人数':''):(state.rosterError?'名单待重试':'正在核对人数')):'',
        actions:`${a.published&&!opensLater?submissionButton(a.id,'名单'):link(target,opensLater?'查看安排':'编辑','primary')}`,more:menu(a)
      });
    }
    return `<article class="assignment-row compact-task" data-tone="${tone}"><div class="task-copy"><div class="task-title">${target?link(target, highlightText(a.title,state.assignmentSearch), "task-name"):`<strong class="task-name">${highlightText(a.title,state.assignmentSearch)}</strong>`}<span class="badge" data-tone="${tone}">${t ? (a.published ? "已发布" : "草稿") : h(studentAction.label)}</span></div><div class="meta">${categoryBadge(a)}${studentSubject(a)}${t ? `<span>${a.classIds.map((id) => h(state.classes.find((c) => c.id === id)?.name || "班级")).join(" · ")}</span>` : ""}<span>${!t&&studentAction.opensLater?"开放 "+date(a.opensAt):a.dueAt ? "截止 " + date(a.dueAt) : "不限截止时间"}</span></div>${score ? `<p class="assignment-types">${questions.length} 题 · ${score} 分${a.paper?.files?.length ? " · 题纸 " + a.paper.files.reduce((n, f) => n + f.pages, 0) + " 页" : ""}</p>` : ""}${t && a.published ? `<div class="task-stats">${link("overview/" + a.id, records.length + " 人已提交", "text-button")}${review.length ? link("reviews/" + a.id, review.length + " 份待复核", "text-button attention") : ""}<span>${done.length} 人已出分</span></div>` : ""}</div><div class="actions task-actions">${target?link(target, action, "primary"):`<button class="secondary" disabled>${h(action)}</button>`}${t ? link("edit/" + a.id, "编辑") : ""}${t ? menu(a) : ""}</div></article>`;
  }
  function bindActions() {
    for(const b of $$('[data-exam-badge]'))b.onclick=()=>examGroupDialog(state.assignments.find(a=>a.id===b.dataset.examBadge));
    $$("[data-more]").forEach(
      (b) =>
        (b.onclick = () =>
          actions(state.assignments.find((a) => a.id === b.dataset.more))),
    );
  }
  function dialog(title, body, bind) {
    let d = document.querySelector("#work-dialog");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "work-dialog";
      d.className = "work-dialog";
      (document.querySelector(".homework-surface") || document.body).append(d);
      d.addEventListener("click", (e) => {
        if (e.target === d) d.close();
      });
    }
    const focus = document.activeElement;
    d.onclose = () => {
      focus?.isConnected && focus.focus({ preventScroll: true });
    };
    d.setAttribute("aria-labelledby", "work-dialog-title");
    d.innerHTML = `<div class="work-dialog-head"><h2 id="work-dialog-title">${h(title)}</h2><button type="button" class="secondary" data-close>关闭</button></div>${body}`;
    $("[data-close]", d).onclick = () => d.close();
    bind?.(d);
    d.showModal();
    return d;
  }
  function maximumField(a, required=false) {
    if(!a.published)return '';
    const full=scoreMaximum(a)??scoreMaximum(a,state.submissions.filter(s=>s.assignmentId===a.id).map(s=>s.publishedGrade));
    return field('作业满分','publishedMaximum',full??'','number','min="0.000001" max="1000000" step="any" inputmode="decimal"'+(required||full?' required':''));
  }
  function readMaximum(form, payload) {
    const input=form.elements.publishedMaximum;
    if(input && input.value!=='' && (input.defaultValue==='' || Number(input.value)!==Number(input.defaultValue)))payload.publishedMaximum=Number(input.value);
    else delete payload.publishedMaximum;
  }
  function maximumDialog(a) {
    dialog('调整满分',`<p class="dialog-task-name">${h(a.title)}</p><form class="stack">${maximumField(a,true)}<p class="hint">已录入的得分保留，得分率按新满分计算。</p><p class="form-error" role="alert"></p><div class="actions"><button class="primary" type="submit">保存满分</button></div></form>`,d=>{
      const form=$('form',d);
      formHandler(form,async()=>{
        const saved=await put('assignments/'+a.id+'/maximum',{maxPoints:form.elements.publishedMaximum.valueAsNumber,editRevision:a.editRevision||0});
        const listed=state.assignments.find(item=>item.id===a.id);
        if(listed)Object.assign(listed,saved,{maximumEdited:true});
        d.close();toast('作业满分已更新为 '+saved.maxPoints+' 分');
      });
    });
  }
  function examGroupDialog(a) {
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
          if(seq!==request||!d.open)return;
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
        save.disabled=true;select.disabled=true;preview.inert=true;if(scopeInput)scopeInput.disabled=true;
        try{
          const result=await put(path,{classId:scope,target:select.value,version,choices});
          Object.assign(a,{makeupFor:result.makeupFor,makeupForByClass:result.makeupForByClass});
          $('#task-workspace')?.dispatchEvent(new Event('exam-group-saved'));
          const label=result.target?select.selectedOptions[0].textContent:a.title;
          receipt.hidden=false;receipt.textContent=nameOf(scope)+' · '+(result.target?'已归入 '+label+'（本班补考 '+result.scoreCount+' 人已出分）':isOriginal?'已保存计分选择':'已恢复独立计分')+(result.unresolved?'，'+result.unresolved+' 人待选定':'');
          await load();
        }catch(err){await load();error.textContent=err.message;}finally{select.disabled=false;preview.inert=false;if(scopeInput)scopeInput.disabled=false;}
      };
      // dialog() opens the modal after binding its controls.
      queueMicrotask(load);
    });
  }
  function actions(a) {
    if (!a) return;
    dialog(
      a.title,
      `<div class="dialog-options ui-action-groups"><section aria-label="内容编辑">${link("edit/" + a.id, "编辑作业")}${link("answer/" + a.id, "参考答案与评分标准")}${a.published?'<button type="button" class="secondary" data-maximum>调整满分</button>':''}</section><section aria-label="分发与归并">${(hasExamLink(a)||categoryOf(a).id!=='homework')?'<button type="button" class="secondary" data-exam-group>补考成绩归并</button>':''}${(a.hasAnswerPaper ?? (a.rubric?.length || a.draftRubric?.length || a.questionFiles?.length || a.publishedPaper?.questionFiles?.length))?'<button class="secondary" data-answer-pdf>下载含答案 PDF</button>':''}<button class="secondary" data-copy>复用为新作业</button></section><section aria-label="危险操作"><button class="danger" data-delete>移入回收站</button></section></div><p class="hint">复用不带入学生提交和成绩。移入回收站后可恢复。</p><p class="form-error" role="alert"></p>`,
      (d) => {
        d.querySelectorAll("a").forEach((a) => (a.onclick = () => d.close()));
        const group=$('[data-exam-group]',d);
        if(group)group.onclick=()=>{d.close();examGroupDialog(a);};
        const pdf=$('[data-answer-pdf]',d);
        if(pdf)pdf.onclick=async()=>{
          pdf.disabled=true;
          try{
            const {downloadAnswerPaper}=await import('./answer-paper.js');
            await downloadAnswerPaper('assignments/'+encodeURIComponent(a.id)+'/answer-pdf',a.title);
          }catch(error){$('.form-error',d).textContent=error.message;}
          finally{pdf.disabled=false;}
        };
        const maximum=$('[data-maximum]',d);
        if(maximum)maximum.onclick=async()=>{
          maximum.disabled=true;
          try{
            const {assignment}=await api('assignments/'+a.id+'?view=maximum');
            if(d.open && maximum.isConnected){d.close();maximumDialog(assignment);}
          }catch(err){$('.form-error',d).textContent=err.message;maximum.disabled=false;}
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
        $("[data-delete]", d).onclick = () => {
          d.close();
          confirmArchive(a);
        };
      },
    );
  }
  function confirmArchive(a) {
    dialog(
      "移入回收站",
      `<p class="dialog-task-name">${h(a.title)}</p><p>学生将不能再提交这份作业。已有提交、附件、成绩和错题记录继续保留。</p><p class="hint">进行中的自动批阅会暂停；恢复后可以继续复核。你可以随时从回收站恢复作业。</p><form class="stack"><label class="check"><input type="checkbox" required>我确认将这份作业移入回收站</label><p class="form-error" role="alert"></p><div class="actions"><button type="button" class="secondary" data-cancel>取消</button><button class="danger" type="submit">确认移入回收站</button></div></form>`,
      (d) => {
        $("[data-cancel]", d).onclick = () => d.close();
        formHandler($("form", d), async () => {
          await post("assignments/" + a.id + "/archive");
          d.close();
          go("assignments");
          undoToast('已移入回收站',async()=>{
            await post("assignments/" + a.id + "/restore");
            if(location.hash.endsWith('/assignments')||location.hash==='#assignments')go("assignments");
            toast('已恢复作业');
          });
        });
      },
    );
  }
  function studentSummaryMarkup(assignments=state.assignments) {
    const now = Date.now();
    const week = assignments.filter((a) => {
      const due = Date.parse(a.dueAt || "");
      return Number.isFinite(due) && due > now && due - now <= 7 * 86400000 && assignmentState(a, state.submissions, now).key !== "done";
    }).length;
    return week ? `<p class="hint">近 7 天截止 · ${week} 份</p>` : "";
  }
  const DAY_MS = 86400000;
  function cardTint(a, now = Date.now()) {
    const due = Date.parse(a.dueAt || "");
    if (!Number.isFinite(due) || due <= now) return null;
    const days = Math.min(14, (due - now) / DAY_MS);
    const t = 1 - days / 14;
    const hue = Math.round(118 - 112 * t);
    const sat = Math.round(31 + 13 * t);
    const light = Math.round(95 - 4 * t);
    return {
      base: `hsl(${hue} ${sat}% ${light}%)`,
      border: `hsl(${hue} ${sat + 6}% ${light - 7}%)`,
      hover: `hsl(${hue} ${sat + 6}% ${light - 2}%)`,
    };
  }
  function studentCard(a, bySubmission, task) {
    const info = assignmentState(a, state.submissions),
      action = studentAssignmentAction(a, state.submissions),
      offline = Boolean(a.offline || a.format === "score"),
      questions = a.questions || [],
      grade = info.latest?.publishedGrade,
      gradeMax = Number.isFinite(Number(grade?.maxPoints)) && Number(grade.maxPoints) > 0 ? Number(grade.maxPoints) : (grade?.questions || []).reduce((n, q) => n + Number(q.maxPoints || 0), 0),
      max = gradeMax || scoreMaximum(a),
      tone = { todo: "blue", processing: "lilac", done: "sage", closed: "sand", offline: "sand" }[info.key] || "blue";
    const due = action.opensLater ? `开放 ${date(a.opensAt)}` : a.dueAt ? `截止 ${date(a.dueAt)}` : "不限截止时间";
    let detail = "";
    if (info.key === "done" && grade && grade.total != null) {
      const total = Number(grade.total ?? 0),
        progress = correctionCounts(bySubmission.get(info.latest.id)),
        remaining = progress.open,
        rate = max ? Math.round((total / max) * 10000)/100 : null;
      detail = `<p class="card-score"><strong>${total}</strong><span>/ ${max || "?"}</span>${rate != null ? `<em>${rate}%</em>` : ""}${remaining ? `<span class="card-correct">需订正 ${remaining} 题</span>` : ""}${progress?.review ? `<span>已提交订正 ${progress.review} 题</span>` : ""}${progress?.verified ? `<span>已验收 ${progress.verified} 题</span>` : ""}</p>`;
    } else if ((!offline && info.key === "todo") || action.resume) {
      const total = task?.total ?? (action.resume || ["mcq","mixed"].includes(a.format) ? questions.length : 0),
        answered = task?.answered ?? Math.max(Number(a.attemptProgress?.answered || 0), info.draft ? Object.values(info.draft.choices || {}).filter(Boolean).length : 0);
      detail = total
        ? `<p class="card-progress">${'已答 '+answered+'/'+total+' 题'}</p>`
        : (info.draft ? '<p class="card-progress">草稿已保存</p>' : "");
    }
    if(state.assignmentFilter==='correct'){
      const mistakes=bySubmission.get(info.latest?.id)||[];
      const first=mistakes.find(m=>!['review','verified','mastered'].includes(m.progressStatus||m.status));
      if(first?.questionId){action.target='mistakes/'+encodeURIComponent(a.id)+'/'+encodeURIComponent(first.questionId);action.action='去订正';}
      else action.action='查看进度';
    }
    const title = action.target ? link(action.target, highlightText(a.title, state.assignmentSearch), "card-title") : `<span class="card-title">${highlightText(a.title, state.assignmentSearch)}</span>`;
    return assignmentCard({key:info.key, dueAt:a.dueAt, title, label:action.label,
      meta:categoryBadge(a)+studentSubject(a)+publicationLabel(a,true)+'<span>'+due+'</span>',detail,
      target:action.target, action:action.action});
  }
  function assignmentCard({key,dueAt,title,label,meta,detail,target,action}) {
    const tint=key==='todo' && cardTint({dueAt});
    const tintAttrs=tint?` data-urgency="1" style="--card-tint:${tint.base};--card-tint-border:${tint.border};--card-tint-hover:${tint.hover}"`:'';
    return `<article class="assignment-card"${tintAttrs} data-state="${key}"><header><h3>${title}</h3><span class="ui-flow-status">${h(label)}</span></header><p class="card-meta">${meta}</p>${detail}<footer>${target?link(target,action,'primary'):''}</footer></article>`;
  }
  function mockCard(mock,agendaTask) {
    const graded=state.assignmentFilter==='done'&&mock.gradedAttemptId;
    const target=graded?'self-practice/result/'+encodeURIComponent(graded):agendaTask?.target || 'mock-task/'+encodeURIComponent(mock.id);
    const phase=mockStatus(mock,mock.progress);
    const label=graded?'已出分':mock.retake?'个人补考 · '+phase:phase;
    const key=graded||mock.progress?.status==='submitted'?'done':phase==='未开考已截止'?'closed':'todo';
    const action=agendaTask?.action || (key==='done'?'查看结果':phase==='进行中'?'继续作答':'查看模考');
    const subject=subjectInfo(mock.course);
    const meta=`<span class="assessment-badge" data-category="homework">自主模考</span><span class="subject-tag" data-subject-tone="${h(subject?.tone||'slate')}">${h(subject?.label||mock.course)}</span><span>截止 ${date(mock.dueAt)}</span>`;
    const details=[mock.questionCount?mock.questionCount+' 题':'',mock.timeLimitMinutes?mock.timeLimitMinutes+' 分钟':'',agendaTask?progressLabel(agendaTask):''].filter(Boolean);
    return assignmentCard({key,dueAt:mock.dueAt,title:link(target,highlightText(mock.title,state.assignmentSearch),'card-title'),label,meta,
      detail:'<p class="card-progress">'+h(details.join(' · '))+'</p>',target,action});
  }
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
  function managementRow({subject,title,badges,meta,timing,stats,phoneStats='',actions,more='',kind=''}) {
    return `<article class="assignment-row assignment-management-row${kind}"><div class="task-meta-line"><div class="task-tags"><span class="subject-tag" data-subject="${subject}" data-subject-tone="${subjectInfo(subject)?.tone||'slate'}">${courseLabel(subject)}</span>${badges}</div><div class="meta">${meta}</div><span class="task-timing">${h(timing||'')}</span>${more}</div><div class="task-copy"><div class="task-title">${title}</div></div><div class="task-bottom"><div class="task-stats">${stats}</div>${phoneStats}<div class="actions task-actions">${actions}</div></div></article>`;
  }
  function mockManagementRow(mock) {
    const target='mock-task/'+encodeURIComponent(mock.id);
    const audience=state.classes.find(c=>classKey(c.id)===classKey(mock.classId))?.name;
    const counts=mock.summary, total=counts?counts.submitted+counts.missing:0;
    const scheduled=assignmentOpensLater(mock);
    const count=(value,label,tone)=>`<span class="roster-count ui-flow-status ${tone}">${value} ${label}</span>`;
    const stats=counts?[
      total?`<progress max="${total}" value="${counts.submitted}" aria-label="已交作业进度"></progress>`:'',
      count(counts.submitted,'已提交','is-submitted'),
      count(counts.missing,scheduled?'待开始':'未提交',!counts.missing?'is-zero':scheduled?'is-neutral':'is-missing'),
      counts.published!=null?count(counts.published,'已出分','is-published'):''
    ].join(''):'<span class="hint">暂无提交统计</span>';
    return managementRow({kind:' mock-management-row',subject:mock.course,
      title:link(target,highlightText(mock.title,state.assignmentSearch),'task-name'),
      badges:'<span class="assessment-badge" data-category="homework">自主模考</span>',
      timing:cardTiming(mock),meta:`${publicationLabel(mock)}${audience?'<span>'+h(audience)+'</span>':''}<span>${mock.questionCount} 题 · ${mock.timeLimitMinutes} 分钟</span><span>${scheduled?'开放 '+date(mock.opensAt)+' · ':''}截止 ${date(mock.dueAt)}</span>`,
      phoneStats:phoneWorkStatus([
        ['已出分',counts?.published],['未出分',counts?.published==null?null:counts.submitted-counts.published],
        [scheduled?'待开始':'未提交',counts?.missing]
      ]),
      stats,actions:scheduled?link(target,'查看安排','primary'):submissionButton(mock.id,'进度')});
  }
  function categoryBadge(assignment){
    const {id,label}=categoryOf(assignment);
    return '<span class="assessment-badge" data-category="'+id+'">'+label+'</span>';
  }
  function dashboard() {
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
    const filters = t
      ? [
          ["all", "全部"],
          ["published", "已发布"],
          ["draft", "草稿"],
        ]
      : [
          ["todo", "未完成"],
          ["correct", "待订正"],
          ["done", "已完成"],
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
    const sortLabel = t ? '发布时间' : '布置时间';
    const sortControl = `<select id="assignment-publish-order" aria-label="按发布时间排序"><option value="desc">发布时间 · 从新到旧</option><option value="asc">发布时间 · 从旧到新</option></select>`;
    const studentOrders={priority:'学习优先',desc:'最新布置',asc:'最早布置'};
    const classField=t?`<label><span class="sr-only">筛选班级</span><select id="assignment-class" aria-label="筛选班级"><option value="">全部班级</option>${state.classes.map(c=>`<option value="${h(c.id)}" ${state.assignmentClass===c.id?"selected":""}>${h(c.name)}</option>`).join("")}</select></label>`:'';
    const courseField=t && courses.length>1?`<label><span class="sr-only">筛选课程</span><select id="assignment-course"><option value="">全部课程</option>${courses.map((c) => `<option value="${h(c)}" ${state.assignmentCourse === c ? "selected" : ""}>${h((isSubject(c)||["mixed","unknown"].includes(c))?courseLabel(c):c)}</option>`).join("")}</select></label>`:'';
    const categoryFilter=`<label class="assignment-category-filter" data-category="${category}"><span class="sr-only">作业类别</span><select id="assignment-category" aria-label="筛选作业类别"><option value="">全部类别</option>${assessmentCategories.map(c=>`<option value="${c.id}" ${category===c.id?'selected':''}>${c.label}</option>`).join('')}</select></label>`;
    const searchField=`<label class="search-field"><span class="sr-only">查找作业</span><input id="assignment-search" type="search" placeholder="查找作业" value="${h(state.assignmentSearch)}"></label>`;
    const filterTabs=`<div class="filter-tabs" role="group" aria-label="作业状态">${filters.map(([v, t]) => `<button type="button" data-filter="${v}" aria-pressed="${state.assignmentFilter === v}">${t}<span data-count="${v}"></span></button>`).join("")}</div>`;
    const toolbar=t?`<div class="assignment-toolbar teacher-filters">${filterTabs}
      <div class="assignment-search-controls">${classField}${categoryFilter}${searchField}
        <details class="teacher-filter-menu"><summary>筛选与排序</summary><div class="filter-panel">${courseField}<label><span>${sortLabel}</span>${sortControl}</label></div></details>
      </div></div>`:`<div class="studio-list-tabs">${filterTabs}</div><div class="assignment-toolbar student-assignment-toolbar" data-phone-tools>
      <div class="student-assignment-search">${searchField}<button type="button" data-clear-search hidden>清除</button></div>${categoryFilter}
      <select id="student-assignment-order" aria-label="作业排序">${Object.entries(studentOrders).map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select></div>`;
    main.innerHTML = `<section class="paper workspace-home"${t?"":' data-student-assignments'}>${head("", t ? "作业管理" : "我的学习", t ? "" : state.classes.map((c) => c.name).join(" · "), t && !ctx.placeClassControl ? link("new", "新建作业", "primary") + link("trash","回收站","text-button") : "")}${t ? "" : `<div data-student-focus></div>`+courseTabs(subjects,subject,{all:true})+`<div data-course-summary></div>`}${toolbar}<div data-mock-tasks></div><p class="sr-only" id="assignment-count" role="status"></p><div id="task-workspace" ${t?"data-work-scroll":""}></div></section>`;
    if(!t)main.querySelector('[data-subject-switch]')?.setAttribute('data-phone-tools','');
    let closePreview, pendingSummary;
    function afterPreview(refresh) {
      if (!closePreview) refresh();
      else if (!pendingSummary || refresh !== draw) pendingSummary = refresh;
    }
    let listedMocks=new Map();
    state.studentThreeLists=!t;
    const drawMocks=mountMockList(main.querySelector('[data-mock-tasks]'),{api,link,h,state,refresh:()=>afterPreview(draw)});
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
    const search=$("#assignment-search");
    const coursePicker=$("#assignment-course");
    let sharedFilters;
    if(t){
      const toolbar=$('.assignment-toolbar');
      const originalMenu=toolbar.querySelector('.teacher-filter-menu');
      const conditions=()=>[
        ...(classControl?.value?[{inHeader:!!ctx.placeClassControl,label:classControl.selectedOptions[0].textContent,clear:()=>{
          classControl.value='';classControl.dispatchEvent(new Event('change'));
        }}]:[]),
        ...(category?[{label:categoryPicker.selectedOptions[0].textContent,clear:()=>{setCategory('');draw();}}]:[]),
        ...(state.assignmentFilter!=='all'?[{label:filters.find(([key])=>key===state.assignmentFilter)[1],clear:()=>{
          toolbar.querySelector('[data-filter="all"]').click();
        }}]:[]),
        ...(search.value.trim()?[{search:true,label:'搜索 '+search.value.trim(),clear:()=>{search.value='';draw();}}]:[]),
        ...(coursePicker?.value&&!coursePicker.disabled?[{extra:true,label:coursePicker.selectedOptions[0].textContent,clear:()=>{
          coursePicker.value='';coursePicker.dispatchEvent(new Event('change'));
        }}]:[]),
        ...(publishOrder==='asc'&&state.assignmentFilter!=='draft'?[{extra:true,label:'最早发布',clear:()=>{sortPicker.value='desc';sortPicker.onchange();}}]:[]),
      ];
      const fields=[
        toolbar.querySelector('.filter-tabs'),
        ...(!ctx.placeClassControl&&classControl?[classControl.closest('label')]:[]),
        categoryPicker.closest('label'),
      ];
      sharedFilters=mountWorkspaceFilters(toolbar,{
        primary:fields,search:search.closest('label'),
        extra:[...originalMenu.querySelector('.filter-panel').children],conditions,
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
      const inCategory=a=>!category||categoryOf(a).id===category;
      if(!t){
        agenda(subject);
        const scoped=state.assignments.filter(a=>inCategory(a)&&(subject==='all'||assignmentCourse(a,state.classes)===subject));
        $('[data-course-summary]').innerHTML=studentSummaryMarkup(scoped);
        const insights=(state.learning?.insights||[]).filter(r=>subject==='all'||singleClassCourse(state.classes.find(c=>classKey(c.id)===classKey(r.scope?.classId)))===subject);
        const focus=$('[data-student-focus]');
        const scopedIds=new Set(scoped.map(a=>a.id));
        const focusHtml=studentFocusMarkup({state:{...state,nextTasks:taskScope,assignments:scoped,submissions:state.submissions.filter(s=>scopedIds.has(s.assignmentId)),
          learning:{...state.learning,insights,mistakes:(state.learning?.mistakes||[]).filter(row=>subject==='all'||scoped.some(a=>a.id===row.assignmentId))}},h,link,date});
        if(focus.__html!==focusHtml){focus.__html=focusHtml;focus.innerHTML=focusHtml;}
      }

      state.assignmentSearch = search.value;
      sharedFilters?.update();
      if(clearSearch)clearSearch.hidden=!state.assignmentSearch;
      const term = state.assignmentSearch.trim().toLocaleLowerCase(),
        base = state.assignments.filter(
          (a) =>
            (!t || !state.assignmentClass || a.classIds?.includes(state.assignmentClass)) &&
            (t?(fixed || !state.assignmentCourse || subjectOf(a) === state.assignmentCourse):(subject==='all'||assignmentCourse(a,state.classes)===subject)) &&
            inCategory(a) && a.title.toLocaleLowerCase().includes(term),
        );
      const studentGroups = new Map(t ? [] : base.map(a => {
        const info=assignmentState(a,state.submissions);
        const progress=correctionCounts(bySubmission.get(info.latest?.id));
        const group=['todo','closed'].includes(info.key) ? 'todo' : info.key==='done' && (progress.open || progress.review) ? 'correct' : 'done';
        return [a.id,group];
      }));
      const matches = (a, k) =>
        k === "all" ||
        (t
          ? k === "published"
            ? a.published
            : !a.published
          : studentGroups.get(a.id) === k);
      const priority=!t&&publishOrder==='priority';
      const {counts:mockCounts,rows:mockRows}=drawMocks({course:t?fixed||state.assignmentCourse:subject,term,category});
      if(t)listedMocks=new Map(mockRows.map(mock=>[mock.id,mock]));
      const mockCount=mockCounts[state.assignmentFilter]||0;
      $$("[data-count]").forEach(
        (el) =>
          (el.textContent =
            " " + (base.filter((a) => matches(a, el.dataset.count)).length+(mockCounts[el.dataset.count]||0))),
      );
      const filtered = base.filter((a) => matches(a, state.assignmentFilter));
      if (t && sortPicker) {
        const draft=state.assignmentFilter==='draft';
        sortPicker.closest('label').hidden=draft;
        const menu=main.querySelector('.ui-filter-more');
        menu.hidden=draft&&(!picker||picker.disabled);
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
      if (!rows.length && !mockCount) {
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
        const cards=new Map(rows.map(a=>[a.id,studentCard(a,bySubmission,taskById.get(a.id))]));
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
        bindActions();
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
      let primary = "",
        secondary = "";
      if (t) {
        const published=teacherRows.filter(a=>a.published),draft=rows.filter(a=>!a.published);
        if(published.length)primary+=section('已发布 · '+published.length,'blue',published.map(renderTeacherRow).join(''));
        if(draft.length)primary+=section('草稿 · '+draft.length,'lilac',draft.map(row).join(''));
      } else {
        const todo = rows
          .filter((a) => assignmentState(a, state.submissions).key === "todo")
          .sort(
            (a, b) =>
              Number(Boolean(assignmentState(b,state.submissions).draft||b.attemptProgress)) - Number(Boolean(assignmentState(a,state.submissions).draft||a.attemptProgress)) || (Date.parse(a.dueAt) || Infinity) - (Date.parse(b.dueAt) || Infinity),
          );
        const processing = rows.filter(
            (a) => assignmentState(a, state.submissions).key === "processing",
          ),
          done = rows.filter(
            (a) => assignmentState(a, state.submissions).key === "done",
          ),
          closed = rows.filter(
            (a) => assignmentState(a, state.submissions).key === "closed",
          );
        if (todo.length)
          primary += section(
            "待完成 · " + todo.length,
            "blue",
            todo.map(row).join(""),
          );
        if (processing.length)
          primary += section(
            "批阅中 · " + processing.length,
            "lilac",
            processing.map(row).join(""),
          );
        if (done.length)
          secondary += section(
            "最近成绩",
            "sage",
            done.slice(0, 5).map(row).join(""),
            link("grades", "全部成绩", "text-button"),
          );
        const records = assignmentRecords(state.submissions, rows).filter(
            (r) => r.grade,
          ),
          wrong = records.reduce(
            (n, r) =>
              n +
              r.grade.questions.filter(
                (q) => q.score !== null && q.score < q.maxPoints,
              ).length,
            0,
          );
        if (wrong)
          secondary += section(
            "回看失分题",
            "sand",
            `<div class="compact-feedback"><div><strong>${wrong} 道失分题</strong><p>查看成绩，保留自己的订正思路。</p></div>${link("mistakes", "去订正")}</div>`,
          );
        if (closed.length)
          primary += section(
            "已截止 · " + closed.length,
            "sand",
            closed.map(row).join(""),
          );
      }
      if (!primary) {
        primary = secondary;
        secondary = "";
      }
      pane.className = secondary ? "workspace-columns" : "workspace-single";
      pane.innerHTML = `<div class="workspace-primary">${primary}</div>${secondary ? `<aside class="workspace-secondary">${secondary}</aside>` : ""}`;
      bindActions();
    }
    $$("[data-filter]").forEach(
      (b) =>
        (b.onclick = () => {

          state.assignmentFilter = b.dataset.filter;
          $$("[data-filter]").forEach((x) =>
            x.setAttribute("aria-pressed", x === b),
          );
          draw();
        }),
    );
    $$('button[data-subject]').forEach(b=>b.onclick=()=>{subject=b.dataset.subject;rememberCourse(state.user.id,subject);$$('button[data-subject]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw();});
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
            state.learning=fresh;state.nextTasks=updatedAgenda.tasks;indexProgress();draw();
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
    state.viewCleanup=()=>{pendingSummary=null;closePreview?.(false);clearTimeout(watchTimer);sharedFilters?.destroy();state.assignmentListPosition={top:listScroll.scrollTop,href:document.activeElement?.getAttribute('href')};};
  }
  async function trash() {
    const { assignments } = await api("assignments?trash=1");
    const rows = state.workspaceClassId
      ? assignments.filter((a) => a.classIds.includes(state.workspaceClassId))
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
  function correctionSettings(form,a){
    if(!a.published||((a.offline||a.format==='score')&&!a.offlineEdition))return;
    const panel=document.createElement('details');panel.className='cd-settings';
    panel.innerHTML='<summary>订正设置</summary><label><input type="checkbox" data-credit>通过后按本题失分补回整分</label><label><input type="checkbox" data-transfer>作为订正后独立迁移练习</label><output aria-live="polite"></output>';
    form.before(panel);
    const [credit,transfer]=panel.querySelectorAll('input'),out=panel.querySelector('output');
    credit.checked=a.correctionCredit===true;transfer.checked=a.performanceTransfer===true;
    panel.onchange=async()=>{credit.disabled=transfer.disabled=true;out.textContent='保存中…';
      try{await put('correction-reviews/'+encodeURIComponent(a.id)+'/settings',{enabled:credit.checked,transfer:transfer.checked});a.correctionCredit=credit.checked;a.performanceTransfer=transfer.checked;out.textContent='已保存';}
      catch(e){credit.checked=a.correctionCredit===true;transfer.checked=a.performanceTransfer===true;out.textContent=e.message;}
      finally{credit.disabled=transfer.disabled=false;}
    };
  }
  async function edit(id) {
    const stamp = state.routeVersion,
      { assignment: a } = await api("assignments/" + id);
    if(!isLibraryDraft(a))await metadata(a.questionFiles);
    if (stamp !== state.routeVersion) return;
    const local=value=>value?new Date(Date.parse(value)-new Date(value).getTimezoneOffset()*60000).toISOString().slice(0,16):'';
    const due=local(a.dueAt);
    if(isLibraryDraft(a)){
      const {mountDraftQuestions}=await import('./draft-question-editor.js');if(stamp!==state.routeVersion)return;
      main.innerHTML=`<section class="paper edit-paper">${head('','题库草稿','',link('assignments','返回作业列表'))}
        <form id="library-draft" class="compact-editor" data-work-editor><div class="work-editor-fields"><section class="editor-basics">
          <div class="editor-title-date">${field('作业名称','title',a.title,'text','required maxlength="120"')}${field('开放时间（可选）','opensAt',local(a.opensAt),'datetime-local')}${field('作业截止时间（可选）','dueAt',due,'datetime-local')}${field('订正截止时间（留空不限）','correctionDueAt',local(a.correctionDueAt),'datetime-local')}</div>
          ${audiencePicker(state.classes,a,h)}
          <div class="editor-policy">${categoryField(categoryOf(a).id)}${scoreModeField(a.scoreMode)}<label class="check"><input name="allowLate" type="checkbox" ${a.allowLate?'checked':''}>允许补交</label><label class="check"><input name="allowResubmit" type="checkbox" ${a.allowResubmit?'checked':''}>允许重交</label>${field('时长（分钟，选填）','durationMinutes',a.timeLimitMinutes||'','number','min="1" max="180"')}</div>
        </section><section class="draft-question-editor" aria-label="草稿题单"></section>
        </div><div class="editor-footer"><p class="form-error" role="alert"></p><span id="library-draft-status" role="status"></span><button type="submit" name="save" class="secondary">保存草稿</button><button type="submit" name="publish" class="primary">发布作业</button></div></form></section>`;
      const form=$('#library-draft'),status=form.querySelector('#library-draft-status');arrangeAssignmentFields(form);
      const dirty=()=>{status.textContent='有未保存的修改';document.dispatchEvent(new Event('homework:dirty'));};
      const editor=mountDraftQuestions(form.querySelector('.draft-question-editor'),{assignment:a,api,h,changed:dirty});
      form.addEventListener('input',e=>{if(!e.target.closest('.draft-question-editor'))dirty();});
      const readAudience=bindAudiencePicker(form.querySelector('.audience-picker'),{classes:state.classes,value:a,escape:h,students:()=>api('students')});
      paperCheckButton(form.querySelector('[name=save]'),async()=>({questions:editor.questions(),audience:{...a,...readAudience(),dueAt:form.elements.dueAt.value,timeLimitMinutes:form.elements.durationMinutes.value},classes:state.classes,students:(await api('students')).students,title:form.elements.title.value,files:[...new Set(editor.questions().flatMap(q=>q.questionImages||[]))],meta:id=>api('files/'+encodeURIComponent(id)+'?meta=1')}));
      let revision=a.editRevision||0;
      form.onsubmit=async e=>{
        e.preventDefault();
        const publishing=e.submitter?.name==='publish',out=form.querySelector('[role=alert]'),buttons=[...form.querySelectorAll('[type=submit]')];out.textContent='';
        const payload={...readAudience(),items:editor.items(),assessmentCategory:form.elements.assessmentCategory.value,scoreMode:form.elements.scoreMode.value,title:form.elements.title.value,opensAt:form.elements.opensAt.value?new Date(form.elements.opensAt.value).toISOString():null,dueAt:form.elements.dueAt.value?new Date(form.elements.dueAt.value).toISOString():null,correctionDueAt:form.elements.correctionDueAt.value?new Date(form.elements.correctionDueAt.value).toISOString():null,timeLimitMinutes:Number(form.elements.durationMinutes.value)||null,allowLate:form.elements.allowLate.checked,allowResubmit:form.elements.allowResubmit.checked,editRevision:revision,gradingMode:a.gradingMode};
        if(form.inert)return;form.inert=true;buttons.forEach(b=>b.disabled=true);
        try{
          if(publishing){await post('library/drafts/'+id+'/publish',payload);document.dispatchEvent(new Event('homework:saved'));toast('作业已发布');go('overview/'+id);}
          else{const saved=await put('library/drafts/'+id,payload);revision=saved.assignment.editRevision;editor.saved(saved.assignment);status.textContent='草稿已保存';document.dispatchEvent(new Event('homework:saved'));}
        }catch(error){out.textContent=error.message;}
        finally{form.inert=false;buttons.forEach(b=>b.disabled=false);}
      };
      return;
    }
    if ((['mcq','mixed'].includes(a.format)||a.makeupMode) && a.published) {
      main.innerHTML=`<section class="paper edit-paper">${head('','编辑作业','',link('assignments','返回作业列表'))}<form id="edit-assignment" class="compact-editor" data-work-editor><div class="work-editor-fields"><section class="editor-basics"><div class="editor-title-date">${area('作业名称','title',a.title,'required maxlength="120" rows="1"')}${field('作业截止时间（可选）','dueAt',due,'datetime-local')}${field('订正截止时间（留空不限）','correctionDueAt',local(a.correctionDueAt),'datetime-local')}</div>${audiencePicker(state.classes,a,h)}<div class="editor-policy">${categoryField(categoryOf(a).id)}${scoreModeField(a.scoreMode)}${maximumField(a)}<label class="check"><input name="allowLate" type="checkbox" ${a.allowLate?'checked':''}>允许补交</label><label class="check" ${a.makeupMode?'hidden':''}><input name="allowResubmit" type="checkbox" ${a.allowResubmit!==false?'checked':''}>允许重交</label><span>${a.makeupMode==='upload'?'支持照片、PDF 或文字补交':a.format==='mcq'?'选择题自动计分 · 批改完成后自动发布':'选择题交卷出分 · 简答题批改后出分'}</span></div></section><div class="work-section" data-tone="sage" ${a.makeupMode?'hidden':''}><div class="work-section-body"><p>本次已发布 ${(a.rubric||[]).length} 道题。这里修改布置安排，学生已交作答与历史成绩保留。</p>${link('mcq-analysis/'+id,'查看题目与更正选择题答案')}</div></div></div><div class="editor-footer"><p class="form-error" role="alert"></p><p id="edit-save-status" role="status"></p><button type="submit" class="primary">保存修改</button></div></form></section>`;
      const form=$('#edit-assignment');arrangeAssignmentFields(form);correctionSettings(form,a);const readAudience=bindAudiencePicker(form.querySelector('.audience-picker'),{classes:state.classes,value:a,escape:h,students:()=>api('students')});let revision=a.editRevision||0;
      formHandler(form,async b=>{readMaximum(form,b);Object.assign(b,readAudience());b.allowLate=form.elements.allowLate.checked;b.allowResubmit=form.elements.allowResubmit.checked;b.editRevision=revision;b.gradingMode=a.makeupMode?a.gradingMode:'manual';if(b.dueAt)b.dueAt=new Date(b.dueAt).toISOString();b.correctionDueAt=b.correctionDueAt?new Date(b.correctionDueAt).toISOString():null;const result=await put('assignments/'+id+'/metadata',b);revision=result.assignment.editRevision;if(form.elements.publishedMaximum)form.elements.publishedMaximum.defaultValue=form.elements.publishedMaximum.value;$('#edit-save-status').textContent='布置安排已保存；题目和历史成绩保留。';toast('修改已保存');});return;
    }
    main.innerHTML = `<section class="paper edit-paper">${head('',a.published?'编辑作业':'题纸与信息','',link('assignments','返回作业列表'))}<nav class="editor-steps" aria-label="发布步骤"><span aria-current="step">1 题纸与信息</span><button type="button" class="text-button" id="step-answer">2 编辑题目与答案 →</button><span>3 确认发布</span></nav><form id="edit-assignment" class="compact-editor" data-work-editor><div class="work-editor-fields"><section class="editor-basics"><div class="editor-title-date">${area('作业名称','title',a.title,'required maxlength="120" rows="1"')}${field('作业截止时间（可选）','dueAt',due,'datetime-local')}${field('订正截止时间（留空不限）','correctionDueAt',local(a.correctionDueAt),'datetime-local')}</div>${audiencePicker(state.classes,a,h)}<div class="editor-policy">${categoryField(categoryOf(a).id)}${scoreModeField(a.scoreMode)}${maximumField(a)}<label class="check"><input name="allowLate" type="checkbox" ${a.allowLate?'checked':''}>允许补交</label><label class="check"><input name="allowResubmit" type="checkbox" ${a.allowResubmit!==false?'checked':''}>允许重交</label><input type="hidden" name="gradingMode" value="manual"><span>批改完成后自动出分</span></div></section><div class="editor-content"><section class="work-section" data-tone="blue"><header class="work-section-heading"><h2>学生题纸</h2><span>学生可见</span></header><div class="work-section-body"><div id="edit-question-upload"></div></div></section><aside class="editor-notes work-section" data-tone="sage"><header class="work-section-heading"><h2>作答要求</h2></header><div class="work-section-body stack">${field('完成范围','readingScope',a.readingScope||'','text','maxlength="500" placeholder="例如：第 1–10 题"')}${area('提交要求','submissionGuide',a.submissionGuide||'','maxlength="1000" rows="3"')}${area('题目或补充说明','instructions',a.instructions||'','maxlength="20000" rows="4"')}${a.published?field('题纸修改说明','paperChangeNote','','text','maxlength="500" placeholder="替换题纸时填写"'):''}<p class="answer-privacy">参考答案 · 仅教师可见<br><span>${a.answerFiles?.length||a.answerText?'已保存原始答案':'下一步上传参考答案'}</span></p></div></aside></div></div><div class="editor-footer"><p class="form-error" role="alert"></p><p class="hint" id="edit-save-status" role="status"></p><div class="actions"><button type="submit" class="secondary">保存修改</button><button type="submit" name="next" value="answer" class="primary">保存并设置答案</button></div></div></form></section>`;
    const form = $("#edit-assignment");
    arrangeAssignmentFields(form);correctionSettings(form,a);
    const readAudience=bindAudiencePicker(form.querySelector(".audience-picker"),{classes:state.classes,value:a,escape:h,students:()=>api("students")});
    let sourceChanged = false,
      revision = a.editRevision || 0,
      sourceRevision = a.sourceRevision || 0,
      next = false;
    const up = uploadWidget(
      $("#edit-question-upload"),
      "question",
      a.questionFiles,
      () => (sourceChanged = true),
    );
    [
      "readingScope",
      "submissionGuide",
      "instructions",
      "paperChangeNote",
    ].forEach((n) =>
      form.elements[n]?.addEventListener("input", () => (sourceChanged = true)),
    );
    form.addEventListener(
      "submit",
      (e) => {
        next = e.submitter?.name === "next";
      },
      { capture: true },
    );
    $("#step-answer").onclick = () => form.requestSubmit(form.elements.next);
    formHandler(form, async (b) => {
      if (up.busy() || up.pending())
        throw Error("请完成上传或移除未完成的文件");
      readMaximum(form,b);
      Object.assign(b,readAudience());
      b.allowLate = form.elements.allowLate.checked;
      b.allowResubmit = form.elements.allowResubmit.checked;
      b.editRevision = revision;
      if (b.dueAt) b.dueAt = new Date(b.dueAt).toISOString();
      b.correctionDueAt=b.correctionDueAt?new Date(b.correctionDueAt).toISOString():null;
      const result = await put("assignments/" + id + "/metadata", b);
      revision = result.assignment.editRevision;
      if(form.elements.publishedMaximum)form.elements.publishedMaximum.defaultValue=form.elements.publishedMaximum.value;
      if (sourceChanged) {
        const result = await put("assignments/" + id + "/source", {
          ...b,
          answerText: a.answerText,
          answerFiles: a.answerFiles,
          questionFiles: up.ids(),
          mainQuestionFile: up.ids().includes(a.mainQuestionFile)
            ? a.mainQuestionFile
            : up.ids()[0],
          sourceRevision,
          draftRubric: a.draftRubric || a.rubric || [],
        });
        sourceRevision = result.assignment.sourceRevision;
        sourceChanged = false;
      }
      $("#edit-save-status").textContent =
        "修改已保存到账户" +
        (a.published ? "；题纸更改请继续确认后发布。" : "。");
      toast("修改已保存");
      if (next) go("answer/" + id);
    });
  }
  return { dashboard, trash, edit, actions };
}
