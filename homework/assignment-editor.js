import {bindWeekly,weeklyEnabled} from './weekly-schedule.js';
import {calculatorPolicyField,categoryField,categoryOf} from './assessment-category.js';
import {scoreModeField} from './assignment-navigation.js';
import {isLibraryDraft} from './library-draft.js';
import {paperCheckButton} from './paper-check.js';
import {singleClassCourse} from './course-scope.js';
import {audiencePicker,bindAudiencePicker,audienceLabel} from './audience-picker.js';
import {scoreMaximum} from './score-entry.js';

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

export function maximumField(a, {state, field}, required=false) {
  if(!a.published)return '';
  const full=scoreMaximum(a)??scoreMaximum(a,state.submissions.filter(s=>s.assignmentId===a.id).map(s=>s.publishedGrade));
  return field('作业满分','publishedMaximum',full??'','number','min="0.000001" max="1000000" step="any" inputmode="decimal"'+(required||full?' required':''));
}
function readMaximum(form, payload) {
  const input=form.elements.publishedMaximum;
  if(input && input.value!=='' && (input.defaultValue==='' || Number(input.value)!==Number(input.defaultValue)))payload.publishedMaximum=Number(input.value);
  else delete payload.publishedMaximum;
}

export function createAssignmentEditor({state, main, api, post, put, metadata, h, head, field, area, link, go, toast, uploadWidget, formHandler}) {
  const $ = selector => main.querySelector(selector);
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
    const weekly=!a.published&&!a.offline&&a.format!=='score'&&!a.makeupFor&&await weeklyEnabled(api);
    if(!isLibraryDraft(a))await metadata(a.questionFiles);
    if (stamp !== state.routeVersion) return;
    const local=value=>value?new Date(Date.parse(value)-new Date(value).getTimezoneOffset()*60000).toISOString().slice(0,16):'';
    const due=local(a.dueAt);
    if(isLibraryDraft(a)){
      const recipients=a.aiPaper?state.classes.filter(c=>singleClassCourse(c)===a.aiPaper.course):state.classes;
      const privateOnly=a.aiPaper&&(a.aiCanPublish!==true||!recipients.length);
      const {mountDraftQuestions}=await import('./draft-question-editor.js');if(stamp!==state.routeVersion)return;
      main.innerHTML=`<section class="paper edit-paper">${head('','题库草稿','',link('assignments','返回作业列表'))}
        <form id="library-draft" class="compact-editor" data-work-editor><div class="work-editor-fields"><section class="editor-basics">
          <div class="editor-title-date">${field('作业名称','title',a.title,'text','required maxlength="120"')}${field('开放时间（可选）','opensAt',local(a.opensAt),'datetime-local')}${field('作业截止时间（可选）','dueAt',due,'datetime-local')}${field('订正截止时间（留空不限）','correctionDueAt',local(a.correctionDueAt),'datetime-local')}</div>
          ${audiencePicker(recipients,a,h)}
          <div class="editor-policy">${categoryField(categoryOf(a).id)}${scoreModeField(a.scoreMode)}${calculatorPolicyField(a)}<label class="check"><input name="allowLate" type="checkbox" ${a.allowLate?'checked':''}>允许补交</label><label class="check"><input name="allowResubmit" type="checkbox" ${a.allowResubmit?'checked':''}>允许重交</label>${field('时长（分钟，选填）','durationMinutes',a.timeLimitMinutes||'','number','min="1" max="180"')}</div>
        </section><section class="draft-question-editor" aria-label="草稿题单"></section>
        </div><div class="editor-footer"><p class="form-error" role="alert"></p><span id="library-draft-status" role="status"></span><button type="submit" name="save" class="secondary">保存草稿</button>${privateOnly?'<span>仅可保存 AI 草稿</span>':'<button type="submit" name="publish" class="primary">发布作业</button>'}</div></form></section>`;
      const form=$('#library-draft'),status=form.querySelector('#library-draft-status');arrangeAssignmentFields(form);
      const schedule=bindWeekly(form,weekly,a);
      const tools=document.createElement('span');tools.className='saved-controls';
      tools.innerHTML='<button type="button" class="secondary" data-print-book>下载题纸</button><button class="secondary" type="button" aria-label="更多草稿操作" aria-haspopup="dialog" data-print-more>⋯</button>';
      $('.edit-paper .paper-head h1').after(tools);
      let modified=false;
      const dirty=()=>{modified=true;status.textContent='有未保存的修改';document.dispatchEvent(new Event('homework:dirty'));};
      const editor=mountDraftQuestions(form.querySelector('.draft-question-editor'),{assignment:a,api,h,changed:dirty});
      form.addEventListener('input',e=>{if(!e.target.closest('.draft-question-editor'))dirty();});
      const readAudience=bindAudiencePicker(form.querySelector('.audience-picker'),{classes:recipients,value:a,escape:h,students:()=>api('students')});
      paperCheckButton(form.querySelector('[name=save]'),async()=>({questions:editor.questions(),audience:{...a,...readAudience(),dueAt:form.elements.dueAt.value,timeLimitMinutes:form.elements.durationMinutes.value},classes:recipients,students:(await api('students')).students,title:form.elements.title.value,files:[...new Set(editor.questions().flatMap(q=>q.questionImages||[]))],meta:id=>api('files/'+encodeURIComponent(id)+'?meta=1')}));
      let revision=a.editRevision||0;
      form.onsubmit=e=>{
        e.preventDefault();
        if(!processing)saveDraft(!privateOnly&&e.submitter?.name==='publish');
      };
      let processing=false;
      async function saveDraft(publishing){
        const out=form.querySelector('[role=alert]'),buttons=[...form.querySelectorAll('[type=submit]')];out.textContent='';
        if(form.inert)return false;
        try{
        const payload={...readAudience(),items:editor.items(),calculatorPolicy:form.elements.calculatorPolicy.value,assessmentCategory:form.elements.assessmentCategory.value,scoreMode:form.elements.scoreMode.value,title:form.elements.title.value,opensAt:form.elements.opensAt.value?new Date(form.elements.opensAt.value).toISOString():null,dueAt:form.elements.dueAt.value?new Date(form.elements.dueAt.value).toISOString():null,correctionDueAt:form.elements.correctionDueAt.value?new Date(form.elements.correctionDueAt.value).toISOString():null,timeLimitMinutes:Number(form.elements.durationMinutes.value)||null,allowLate:form.elements.allowLate.checked,allowResubmit:form.elements.allowResubmit.checked,editRevision:revision,gradingMode:a.gradingMode,...schedule()};
        form.inert=true;buttons.forEach(b=>b.disabled=true);
          if(publishing&&a.aiPaper){
            if(!payload.classIds.length)throw Error('请选择接收班级或学生');
            const {confirmPaper}=await import('../teacher/saved-papers.js');
            const due=payload.dueAt?new Date(payload.dueAt).toLocaleString('zh-CN'):payload.weeklySchedule?.autoDue?'按周作业规则':'不限';
            const summary=[payload.title+' · '+payload.items.length+' 题',audienceLabel(recipients,payload),
              payload.opensAt?new Date(payload.opensAt).toLocaleString('zh-CN')+' 开放':'立即开放','截止 '+due,'学生卷不含教师答案'].join(' ｜ ');
            if(!form.isConnected||!await confirmPaper(form.elements.publish,summary,'确认发布')||!form.isConnected)return false;
          }
          if(publishing){await post('library/drafts/'+id+'/publish',payload);document.dispatchEvent(new Event('homework:saved'));toast('作业已发布');go('overview/'+id);}
          else{const saved=await put('library/drafts/'+id,payload);revision=saved.assignment.editRevision;Object.assign(a,saved.assignment);editor.saved(a);modified=false;status.textContent='草稿已保存';document.dispatchEvent(new Event('homework:saved'));}
          return true;
        }catch(error){out.textContent=error.message;return false;}
        finally{form.inert=false;buttons.forEach(b=>b.disabled=false);}
      }
      tools.onclick=async e=>{
        const trigger=e.target.closest('button');if(!trigger||processing||form.inert)return;
        const err=form.querySelector('.form-error');
        try{
          const {printSaved,paperMenu,confirmPaper,archiveDraft}=await import('../teacher/saved-papers.js');
          if(!tools.isConnected)return;
          const run=async work=>{
            if(processing||form.inert)return;
            err.textContent='';processing=true;tools.setAttribute('aria-busy','true');
            try{await work();}catch(error){err.textContent=error.message;}
            finally{processing=false;tools.removeAttribute('aria-busy');}
          };
          const print=kind=>run(async()=>{
            if(modified){
              if(!await confirmPaper(trigger,'草稿有未保存的修改','保存并继续')||!form.isConnected||!form.reportValidity())return;
              if(!await saveDraft(false)||!form.isConnected)return;
            }
            form.inert=true;
            try{await printSaved(a,kind,trigger,state);}finally{form.inert=false;}
          });
          if(trigger.hasAttribute('data-print-book'))return print('book');
          paperMenu(trigger,a,{print,archive:()=>run(()=>archiveDraft({trigger,a,post,dirty:modified,refresh:removed=>{
            if(removed&&tools.isConnected)go('assignments');
            else if(location.hash.endsWith('/assignments')||location.hash==='#assignments')go('assignments');
          }}))});
        }catch(error){err.textContent=error.message;}
      };
      return;
    }
    if ((['mcq','mixed'].includes(a.format)||a.makeupMode) && a.published) {
      main.innerHTML=`<section class="paper edit-paper">${head('','编辑作业','',link('assignments','返回作业列表'))}<form id="edit-assignment" class="compact-editor" data-work-editor><div class="work-editor-fields"><section class="editor-basics"><div class="editor-title-date">${area('作业名称','title',a.title,'required maxlength="120" rows="1"')}${field('作业截止时间（可选）','dueAt',due,'datetime-local')}${field('订正截止时间（留空不限）','correctionDueAt',local(a.correctionDueAt),'datetime-local')}</div>${audiencePicker(state.classes,a,h)}<div class="editor-policy">${categoryField(categoryOf(a).id)}${scoreModeField(a.scoreMode)}${maximumField(a, {state, field})}<label class="check"><input name="allowLate" type="checkbox" ${a.allowLate?'checked':''}>允许补交</label><label class="check" ${a.makeupMode?'hidden':''}><input name="allowResubmit" type="checkbox" ${a.allowResubmit!==false?'checked':''}>允许重交</label><span>${a.makeupMode==='upload'?'支持照片、PDF 或文字补交':a.format==='mcq'?'选择题自动计分 · 批改完成后自动发布':'选择题交卷出分 · 简答题批改后出分'}</span></div></section><div class="work-section" data-tone="sage" ${a.makeupMode?'hidden':''}><div class="work-section-body"><p>本次已发布 ${(a.rubric||[]).length} 道题。这里修改布置安排，学生已交作答与历史成绩保留。</p>${link('mcq-analysis/'+id,'查看题目与更正选择题答案')}</div></div></div><div class="editor-footer"><p class="form-error" role="alert"></p><p id="edit-save-status" role="status"></p><button type="submit" class="primary">保存修改</button></div></form></section>`;
      const form=$('#edit-assignment');arrangeAssignmentFields(form);correctionSettings(form,a);const readAudience=bindAudiencePicker(form.querySelector('.audience-picker'),{classes:state.classes,value:a,escape:h,students:()=>api('students')});let revision=a.editRevision||0;
      formHandler(form,async b=>{readMaximum(form,b);Object.assign(b,readAudience());b.allowLate=form.elements.allowLate.checked;b.allowResubmit=form.elements.allowResubmit.checked;b.editRevision=revision;b.gradingMode=a.makeupMode?a.gradingMode:'manual';if(b.dueAt)b.dueAt=new Date(b.dueAt).toISOString();b.correctionDueAt=b.correctionDueAt?new Date(b.correctionDueAt).toISOString():null;const result=await put('assignments/'+id+'/metadata',b);revision=result.assignment.editRevision;if(form.elements.publishedMaximum)form.elements.publishedMaximum.defaultValue=form.elements.publishedMaximum.value;$('#edit-save-status').textContent='布置安排已保存；题目和历史成绩保留。';toast('修改已保存');});return;
    }
    main.innerHTML = `<section class="paper edit-paper">${head('',a.published?'编辑作业':'题纸与信息','',link('assignments','返回作业列表'))}<nav class="editor-steps" aria-label="发布步骤"><span aria-current="step">1 题纸与信息</span><button type="button" class="text-button" id="step-answer">2 编辑题目与答案 →</button><span>3 确认发布</span></nav><form id="edit-assignment" class="compact-editor" data-work-editor><div class="work-editor-fields"><section class="editor-basics"><div class="editor-title-date">${area('作业名称','title',a.title,'required maxlength="120" rows="1"')}${field('作业截止时间（可选）','dueAt',due,'datetime-local')}${field('订正截止时间（留空不限）','correctionDueAt',local(a.correctionDueAt),'datetime-local')}</div>${audiencePicker(state.classes,a,h)}<div class="editor-policy">${categoryField(categoryOf(a).id)}${scoreModeField(a.scoreMode)}${a.published?"":calculatorPolicyField(a)}${maximumField(a, {state, field})}<label class="check"><input name="allowLate" type="checkbox" ${a.allowLate?'checked':''}>允许补交</label><label class="check"><input name="allowResubmit" type="checkbox" ${a.allowResubmit!==false?'checked':''}>允许重交</label><input type="hidden" name="gradingMode" value="manual"><span>批改完成后自动出分</span></div></section><div class="editor-content"><section class="work-section" data-tone="blue"><header class="work-section-heading"><h2>学生题纸</h2><span>学生可见</span></header><div class="work-section-body"><div id="edit-question-upload"></div></div></section><aside class="editor-notes work-section" data-tone="sage"><header class="work-section-heading"><h2>作答要求</h2></header><div class="work-section-body stack">${field('完成范围','readingScope',a.readingScope||'','text','maxlength="500" placeholder="例如：第 1–10 题"')}${area('提交要求','submissionGuide',a.submissionGuide||'','maxlength="1000" rows="3"')}${area('题目或补充说明','instructions',a.instructions||'','maxlength="20000" rows="4"')}${a.published?field('题纸修改说明','paperChangeNote','','text','maxlength="500" placeholder="替换题纸时填写"'):''}<p class="answer-privacy">参考答案 · 仅教师可见<br><span>${a.answerFiles?.length||a.answerText?'已保存原始答案':'下一步上传参考答案'}</span></p></div></aside></div></div><div class="editor-footer"><p class="form-error" role="alert"></p><p class="hint" id="edit-save-status" role="status"></p><div class="actions"><button type="submit" class="secondary">保存修改</button><button type="submit" name="next" value="answer" class="primary">保存并设置答案</button></div></div></form></section>`;
    const form = $("#edit-assignment");
    arrangeAssignmentFields(form);correctionSettings(form,a);
    const schedule=bindWeekly(form,weekly,a);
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
      const result = await put("assignments/" + id + "/metadata", {...b,...schedule()});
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
  return edit;
}
