import {restoreSource} from './student-navigation.js';
import {showFeedback} from './teacher-voice.js';
import {studentShell,studentPages} from './student-v2.js?v=flow-1220';
import {bindWeekly,weeklyEnabled} from './weekly-schedule.js';
import {windowClosed,deadlineText} from './late-window.js';
import {mountCalculatorButton} from './calculator-button.js';
import {mockTaskPage} from './mock-tasks.js';
import {scoreBadge} from './score-bands.js';
import {openWorkspaceDialog, confirmAction, afterWorkspaceExit, removeClosedDialog} from './workspace-dialogs.js';
import {openPhoneMenu, closePhoneMenu} from './phone-menu.js';
import {anchorWorkspacePopover} from './workspace-popover.js?v=menus-20261217';
import {watchWorkspaceView} from './workspace-motion.js';
import {correctionBlockReason,correctionDeadlineLabel} from './choice-correction.js';
import {categoryField} from './assessment-category.js';
import {scoreModeField} from './assignment-navigation.js';
import {fitPanels} from './fit-panels.js';
import {isLibraryDraft,shuffledOrder} from './library-draft.js';
import {submissionPollToken,readSubmissionStatus} from './submission-poll.js';
import {paperCheckButton} from './paper-check.js';
import {flaggedBookmarks} from './student-actions.js';
import {mountQuestionSlices,questionSlices,bindSliceRetries} from './question-slices.js';
import {audiencePicker,bindAudiencePicker,audienceLabel} from './audience-picker.js';
import {paperDownload,downloadLabel} from './paper-download.js';
import {receiptEvidence,receiptActions} from './learning-evidence.js';
import {deskPage,onDeskPage,announceDeskTaskChange,affectsDeskTask} from '../assets/notebook/desk-context.js?v=teacher-todos-1';
import {resultBadge} from './result-badge.js';
import {questionMarker} from './question-marker.js';
import {viewMemory} from './view-memory.js';
import {classKey as discussionClassKey, courseLabel} from './course-scope.js';
import {submissionLabel} from './ui-labels.js';
import {readMistakes} from './mistake-data.js';
import {reviewRosterOrigin,loadWorkspaceData,workspaceCollections,teacherAssignmentCards,learningPath,restoreLearningReferences} from './route-data.js';
import {prepareForm,validateForm} from './form-feedback.js';
import {mountPDFReader} from "./pdf-reader.js";
import {createWorkspaceUI} from "./workspace-ui.js?v=flow-1220";
import {arrangeAssignmentFields} from "./assignment-editor.js";
import {offlineAnswers,hasItemScores,bindOfflineOriginals} from "./offline-answers.js";
import {openScoreEntry,scoreMaximum} from './score-entry.js';
import {assignmentRecords,assignmentState,questionTotals,usesTotalOnlyEditor} from "./learning-model.js";
import {handdrawnIcon} from './handdrawn-icons.js';
import {installDeviceMode, setWorkspaceShellRole} from './device-mode.js';
// Keep the floating assistant above the on-screen keyboard on student pages.
if (window.visualViewport) {
  const viewport = window.visualViewport;
  const syncKeyboardInset = () => {
    const inset = Math.max(0, Math.round(window.innerHeight - viewport.height - viewport.offsetTop));
    document.documentElement.style.setProperty("--mike-keyboard-inset", inset > 80 ? `${inset}px` : "0px");
  };
  viewport.addEventListener("resize", syncKeyboardInset);
  viewport.addEventListener("scroll", syncKeyboardInset);
  syncKeyboardInset();
}
const embedded = document.documentElement.dataset.teacherWorkspace === "true";
let embeddedRoute="assignments", embeddedContext={},embeddedGeneration=0;
const $ = (q, root = document) => root.querySelector(q),
  $$ = (q, root = document) => [...root.querySelectorAll(q)],
  main = $(embedded ? "#homework-main" : "#main"),
  dock = $(embedded ? "#homework-dock" : "#dock");
const h = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const icon = (name) => handdrawnIcon(name, "ui-icon");
const state = {
  user: null,
  csrf: "",
  classes: [],
  assignments: [],
  submissions: [],
  files: new Map(),
  routeVersion: 0,
  assignmentFilter: "all",
  assignmentSearch: "",
  assignmentCourse: "",
  viewCleanup:null,
};
let nav, pollTimer, noticeTimer, pdfModule;
const pdfTasks = new Map();
function clearPDFs(root) {
  for (const [el, task] of pdfTasks) {
    if (!root || root.contains(el) || !el.isConnected) {
      Promise.resolve(task.destroy()).catch(() => {});
      pdfTasks.delete(el);
    }
  }
}
const labels = {
  draft: "草稿",
  queued: "排队等待批阅",
  parsing: "正在整理答案",
  answer_review: "待确认评分点",
  ready: "已启用",
  grading: "正在批阅",
  needs_review: "待教师复核",
  published: "已出分",
  returned: "已退回",
};
const date = (value) =>
  value
    ? new Date(value).toLocaleString("zh-CN", {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "不限时间";
const badge = (value) =>
  `<span class="badge ui-flow-status" data-state="${h(value)}">${h(['queued','grading','needs_review','published','returned','failed'].includes(value) ? submissionLabel(value, state.user?.role) : labels[value] || '状态待确认')}</span>`;
const field = (label, name, value = "", type = "text", extra = "") =>
  `<label class="field"><span>${label}</span><input name="${name}" type="${type}" value="${h(value)}" ${extra}></label>`;
const area = (label, name, value = "", extra = "") =>
  `<label class="field"><span>${label}</span><textarea name="${name}" ${extra}>${h(value)}</textarea></label>`;
function fitTitle(input) {
  if (!input?.isConnected) return;
  const top = main.scrollTop;
  input.style.height = "0px";
  input.style.height = (input.scrollHeight + 2) + "px";
  main.scrollTop = top;
}
function sizeTitleFields() {
  const fields = $$('textarea[name="title"]');
  if (!fields.length) return;
  const widths = new WeakMap();
  const observer = new ResizeObserver(entries => {
    for (const {target, contentRect} of entries) {
      if (widths.get(target) === contentRect.width) continue;
      widths.set(target, contentRect.width);
      fitTitle(target);
    }
  });
  const input = event => fitTitle(event.currentTarget);
  fields.forEach(el => { fitTitle(el); el.addEventListener("input", input); observer.observe(el); });
  const previous = state.viewCleanup;
  state.viewCleanup = () => { previous?.(); observer.disconnect(); fields.forEach(el => el.removeEventListener("input", input)); };
}
const head = (eyebrow, title, description = "", actions = "") =>
  `<div class="paper-head"><div><h1>${h(title)}</h1>${/^(ANSWER KEY|SUBMIT) \/ /.test(eyebrow) ? `<p class="context">${eyebrow.split(" / ").slice(1).join(" / ")}</p>` : ""}${description ? `<p>${h(description)}</p>` : ""}</div>${actions ? `<div class="actions">${actions}${embedded && document.body.dataset.workTask==="true" ? '<button type="button" class="secondary" data-open-teacher-mike>Mike</button>' : ""}</div>` : ""}</div>`;
const empty = (title, copy, action = "") =>
  `<div class="empty"><h2>${h(title)}</h2><p>${h(copy)}</p>${action}</div>`;
const link = (route, label, kind = "secondary") =>
  `<a class="${kind}" href="#${embedded?"work/":""}${route}">${label}</a>`;
const originPage=deskPage(new URLSearchParams(location.search));
const deskHome=originPage===null?null:onDeskPage('/',originPage);
const deskReturnLink=deskHome?`<a class="secondary" href="${deskHome}">返回书桌</a>`:'';
if(deskHome)document.querySelectorAll('.back[href="/"]').forEach(a=>a.href=deskHome);
function toast(message) {
  const globalNotice=$("#notice"),notice=main.querySelector(".mobile-correction-frame[open] .mobile-correction-notice")||globalNotice;
  globalNotice.classList.remove("visible");
  notice.textContent = message;
  notice.classList.add("visible");
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(
    () => notice.classList.remove("visible"),
    4500,
  );
}
window.addEventListener('mike:student-unavailable',()=>toast('暂时连不上 Mike，请检查网络后再点一次。'));
window.addEventListener('mike:student-locked',({detail:{scopes,returnTo}})=>{
  if(document.querySelector('dialog[data-mike-locked][open]'))return;
  const dialog=document.createElement('dialog');
  dialog.className='ui-decision';dialog.dataset.mikeLocked='';
  dialog.setAttribute('aria-label','模考进行中');
  const courses=[...new Set(scopes.map(s=>s.course))];
  dialog.innerHTML=`<form method="dialog"><h2>模考进行中</h2>
    <p>你还有 ${scopes.length} 场模考正在进行，Mike 暂时关闭。交卷后会自动恢复。</p>
    <footer><button autofocus>知道了</button></footer></form>`;
  for(const course of courses){
    const button=document.createElement('button');
    button.type='button';button.className='ui-control-primary';
    button.textContent=courses.length===1?'查看进行中的模考':'查看'+courseLabel(course)+'模考';
    button.onclick=()=>{dialog.close();go('self-practice?course='+encodeURIComponent(course)+'&active=1');};
    dialog.querySelector('footer').append(button);
  }
  const dismiss=()=>{if(window.mikeExam?.scopes?.length===0)dialog.close();};
  window.addEventListener('mike:exam-policy',dismiss);
  dialog.onclose=()=>{
    window.removeEventListener('mike:exam-policy',dismiss);
    removeClosedDialog(dialog);
  };
  document.body.append(dialog);openWorkspaceDialog(dialog,returnTo);
});
async function api(path, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const response = await fetch("/api/homework/" + learningPath(path), {
      credentials: "same-origin",
      ...options,
      signal: options.signal || controller.signal,
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": state.csrf,
        ...options.headers,
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
    const value = await response.json();
    if (!response.ok) {
      if (response.status === 401 && state.user) {
        state.user = null;
        showLogin();
      }
      const error=new Error(value.error || "暂时无法完成操作");error.status=response.status;throw error;
    }
    if(affectsDeskTask(path,options)){
      announceDeskTaskChange();
    }
    return restoreLearningReferences(value);
  } catch (error) {
    if (controller.signal.aborted) {const error=new Error("连接超时，请稍后重试。已保存的内容不会丢失。");error.retryable=true;throw error;}
    if(error instanceof TypeError){const networkError=new Error(navigator.onLine?"连接暂时中断，请重试。已上传文件仍保留。":"网络已断开，请联网后继续。当前草稿会暂存。");networkError.retryable=true;throw networkError;}
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
const post = (path, body = {}) => api(path, { method: "POST", body });
const put = (path, body) => api(path, { method: "PUT", body });
const formData = (form) => Object.fromEntries(new FormData(form));
function formHandler(form, fn, {announceSaved=true}={}) {
  prepareForm(form);
  let submitting=false;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if(submitting||!validateForm(form))return;submitting=true;
    const error = $(".form-error", form);
    if (error) error.textContent = "";
    const buttons = [...form.elements].filter(el=>el.type==="submit"),disabledBefore=buttons.map(b=>b.disabled);
    buttons.forEach((b) => (b.disabled = true));
    try {
      await fn(formData(form));
      if(embedded&&announceSaved)document.dispatchEvent(new Event("homework:saved"));
    } catch (e) {
      if (error) {error.textContent=e.message;error.tabIndex=-1;error.scrollIntoView({block:"center"});error.focus({preventScroll:true});}
      else toast(e.message);
    } finally {
      submitting=false;buttons.forEach((b,i) => (b.disabled = disabledBefore[i]));
    }
  });
}
function click(selector, fn) {
  $(selector)?.addEventListener("click", async (e) => {
    const button = e.currentTarget;
    button.disabled = true;
    try {
      await fn(e);
    } catch (e) {
      toast(e.message);
    } finally {
      button.disabled = false;
    }
  });
}
const go = (route) => {
  if(embedded)document.dispatchEvent(new Event("homework:saved"));
  const target=(embedded?"work/":"")+route;
  if (location.hash === "#" + target) {embeddedRoute=route;render();}
  else location.hash = target;
};
let mobileSubjectWatch;
function syncMobileSubject(){
  mobileSubjectWatch?.disconnect();
  const select=document.querySelector('#mobile-subject');
  if(!select)return;
  function source(){
    const groups=main.querySelectorAll('[data-subject-switch]');
    return groups.length===1?groups[0]:null;
  }
  function update(){
    const group=source(), buttons=group?[...group.querySelectorAll('button:not(:disabled)')]:[];
    select.hidden=buttons.length<2||document.body.hasAttribute('data-compact-detail');
    for(const previous of main.querySelectorAll('[data-replaced-on-phone]')){
      if(previous!==group||select.hidden)previous.removeAttribute('data-replaced-on-phone');
    }
    if(!select.hidden)group.setAttribute('data-replaced-on-phone','');
    select.replaceChildren(...buttons.map((b,i)=>new Option(b.textContent,String(i),false,b.matches('[aria-pressed=true],[aria-selected=true]'))));
  }
  update();
  select.onchange=()=>source()?.querySelectorAll('button:not(:disabled)')[select.selectedIndex]?.click();
  if(select.hidden)return;
  mobileSubjectWatch=new MutationObserver(records=>{
    if(records.some(({target,addedNodes,removedNodes})=>target.closest?.('[data-subject-switch]')||
      [...addedNodes,...removedNodes].some(n=>n.nodeType===1&&(n.matches('[data-subject-switch]')||n.querySelector('[data-subject-switch]')))))update();
  });
  mobileSubjectWatch.observe(main,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed','aria-selected','disabled']});
}

function installNavigation(initialHome) {
  if(embedded)return;
  nav?.destroy();
  const teacher = state.user.role === "teacher";
  const items = teacher
    ? [
        { label: "作业", route: "assignments" },
        { label: "待复核", route: "reviews" },
        { label: "学情", route: "gradebook" },
      ]
    : studentPages;
  dock.hidden = false;
  dock.innerHTML = items.map((item,i)=>`<a href="#${item.route}" class="work-nav-item" data-mobile-label="${item.label}" aria-current="${i===0?'page':'false'}"><span>${icon(item.icon)}</span>${item.label}</a>`).join('');
  if(!teacher){const partner=document.createElement('button');partner.type='button';partner.className='work-nav-item student-mike-slot';partner.dataset.openStudentMike='';partner.setAttribute('aria-label','打开 Mike 经济学伙伴');partner.innerHTML='<span>'+icon('chat')+'</span>Mike';dock.append(partner);}
  const assignmentsLink = dock.querySelector('a[href="#assignments"]');
  if (!teacher && assignmentsLink) {
    assignmentsLink.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
          location.hash !== "#assignments") return;
      event.preventDefault();
      if (main.getAttribute("aria-busy") !== "true") void render(false);
    });
  }
  let releaseAccountMenu;
  let studentUI;
  nav={update:(route,id)=>studentUI?.update(route,id),select(index){dock.querySelectorAll('a.work-nav-item').forEach((a,i)=>a.setAttribute('aria-current',i===index?'page':'false'));},destroy(){studentUI?.destroy();releaseAccountMenu?.();dock.replaceChildren();}};
  const account=$("#account"), unified=state.user.unified;
  account.hidden=false;
  account.dataset.initial=Array.from(state.user.name||'我')[0];
  account.setAttribute('aria-label',state.user.name+'的账户');
  account.innerHTML=h(state.user.name)+icon(unified?"chevron":"external");
  account.onclick=unified?null:()=>go("account");
  if(unified){
    $("#student-account-menu")?.remove();
    const panel=document.createElement('div');
    panel.id='student-account-menu';panel.className='ui-anchored-popover student-account-menu';panel.popover='auto';
    panel.setAttribute('aria-label','我的账户');
    panel.innerHTML=`<strong>${h(state.user.name)}</strong><p role="status" data-account-classes></p><a href="/join?choose=1">输入课堂码</a><button type="button" data-open-student-mike>Mike 学习伙伴</button><a href="${h($(".ui-desk-anchor")?.href||"/")}">返回一页通书桌</a><a href="/?account=password&amp;next=%2Fhomework%2F%23account">修改密码</a><button type="button" data-platform-feedback>使用反馈</button><button type="button" id="account-signout">退出登录</button>`;
    account.after(panel);
    account.setAttribute('popovertarget',panel.id);
    releaseAccountMenu=anchorWorkspacePopover(account,panel,{follow:true});
    panel.addEventListener('keydown',event=>{
      if(event.key!=='Escape')return;
      event.preventDefault();
      panel.hidePopover();
      account.focus({preventScroll:true});
    });
    const classes=panel.querySelector('[data-account-classes]');
    panel.addEventListener('toggle',async event=>{
      if(event.newState!=='open')return;
      classes.textContent='正在读取班级…';
      try{
        const result=await api('classes');
        classes.textContent=result.classes.map(c=>c.name).join(' · ')||'尚未加入班级';
      }catch{classes.textContent='暂时无法读取班级，再打开可重试。';}
    });
    click('#account-signout',logout);
    installDeviceMode({role:'student',menuContainer:panel});
  }else{
    account.removeAttribute('popovertarget');
    installDeviceMode({role:'student'});
  }
  setWorkspaceShellRole('student');
  document.body.classList.remove("no-auth");
  if(state.user.role==='student'){
    studentUI=studentShell({main,dock,state,api,post,h,account,initialHome});
    const [initRoute='assignments',initId]=(location.hash.slice(1).split('?')[0]||'assignments').split('/');
    studentUI.update(initRoute,initId);
  }
  const menu=$('.phone-launch');
  menu.onclick=()=>openPhoneMenu(menu,[],[document.body.hasAttribute('data-phone-list') ? dock.querySelector('.student-mike-slot') : dock,account,$('#student-account-menu'),$('.ui-desk-anchor')],{scope:main});
}
async function loginResult(value) {
  state.user = value.user;
  state.csrf = value.csrf;
  if(!embedded && value.user.role === "teacher" && value.teacherWorkspace){location.replace("/teacher/#work/"+(location.hash.slice(1)||"assignments"));return;}
  const firstPage=location.hash.slice(1).split('?')[0];
  const initialHome=['','login','assignments'].includes(firstPage)?value.initialHome:null;
  installNavigation(initialHome);
  if (!location.hash || location.hash === "#login")
    history.replaceState(history.state, "", "#assignments");
  await render(true,initialHome);
}
function showLogin(register = false) {
  if(document.documentElement.dataset.unified==='true'){document.documentElement.style.visibility='hidden';location.replace('/?next='+encodeURIComponent(location.pathname+location.search+location.hash));return;}
  state.routeVersion++;
  clearPDFs();
  state.classes = [];
  state.assignments = [];
  state.submissions = [];
  state.files=new Map();
  state.csrf = "";
  clearTimeout(pollTimer);
  nav?.destroy();
  nav = null;
  dock.hidden = true;
  $("#account").hidden = true;
  $("#student-account-menu")?.remove();
  closePhoneMenu();setWorkspaceShellRole('');
  document.body.removeAttribute("data-student-v2");
  document.body.classList.add("no-auth");
  main.setAttribute("aria-busy", "false");
  main.innerHTML = `<section class="paper login"><div class="login-story"><img class="login-mark" src="/assets/mike-hub-handdrawn.svg" alt=""><h1>每一份思考，<br>都有回应。</h1><p>交作业，看反馈。<br>让经济学的每一步推理，都更清楚。</p></div><form class="login-form stack"><h2>${register ? "加入你的班级" : "打开作业工作台"}</h2>${register ? field("姓名", "name", "", "text", 'required autocomplete="name" maxlength="80"') + field("班级邀请码", "invite", "", "text", 'required autocomplete="off"') : ""}${field("账号", "username", "", "text", 'required autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="40"')}${field("密码", "password", "", "password", `required autocomplete="${register ? "new-password" : "current-password"}" minlength="10" maxlength="200"`)}<p class="form-error" role="alert"></p><button type="submit" class="primary wide">${register ? "加入班级" : "登录"} </button><div class="login-bottom"><button type="button" id="switch-login">${register ? "已有账号，返回登录" : "学生首次使用 · 加入班级"}</button><span class="hint">${register ? "邀请码由教师提供" : "教师与学生使用同一登录入口"}</span></div></form></section>`;
  click("#switch-login", () => showLogin(!register));
  formHandler($(".login-form"), async (b) =>
    loginResult(await post(register ? "register" : "login", b)),
  );
}
async function refresh(route = 'assignments', version = state.routeVersion, opening=null) {
  // A route change can beat the autosave debounce. Read the new view only after the outgoing edit settles.
  const pending=state.studentExitSave;
  if(pending){
    const saved=await pending;
    if(state.studentExitSave===pending)state.studentExitSave=null;
    if(version!==state.routeVersion)return;
    if(!saved)toast('上次修改暂存在本机，联网后请回到作答页同步。');
  }
  const submitRoute=route.split('?')[0].match(/^submit\/([^/]+)$/);
  if(state.user?.role==='student' && submitRoute){
    const {assignment,submissions}=await api('assignments/'+encodeURIComponent(decodeURIComponent(submitRoute[1]))+'?view=submit');
    if(version===state.routeVersion){
      const otherAssignments=(state.assignments||[]).filter(a=>a.id!==assignment.id);
      const otherSubmissions=(state.submissions||[]).filter(s=>s.assignmentId!==assignment.id);
      Object.assign(state,{assignments:[assignment,...otherAssignments],submissions:[...submissions,...otherSubmissions],classes:state.classes?.length?state.classes:[]});
    }
    return;
  }
  if (state.user?.role==='teacher' && (route==='reviews' || (opening && /^review\/[^/]+$/.test(route)) || /^review\/[^/]+\/item-[^/]+$/.test(route))) {
    const inbox=route==='reviews' ? opening || await api('submissions?view=review-inbox') : null;
    if (version===state.routeVersion) Object.assign(state,{assignments:[],classes:[],submissions:inbox?.submissions || []});
    return;
  }
  if(state.user?.role==='teacher' && (!route || route==='assignments')){
    const {assignments,classes}=opening || await teacherAssignmentCards(api);
    if(version===state.routeVersion)Object.assign(state,{assignments,classes,submissions:[]});
    return;
  }
  const receiptRoute=route.split('?')[0].match(/^result\/([^/]+)(?:\/|$)/);
  if(state.user?.role==='student' && receiptRoute){
    const [{classes},receipt]=await Promise.all([state.classes?.length?Promise.resolve({classes:state.classes}):api('classes'),api('submissions/'+receiptRoute[1]+'?receipt=1')]);
    if(version===state.routeVersion)Object.assign(state,{classes});
    return receipt;
  }
  const studentHome = state.user?.role !== 'teacher' && ['','assignments'].includes(route.split(/[/?]/)[0]);
  if(studentHome && opening){
    const first=await opening;
    if(version!==state.routeVersion)return;
    if(first){
      const {assignments,submissions,classes,mistakes,tasks}=first;
      Object.assign(state,{assignments,submissions,classes,learning:{mistakes},nextTasks:tasks});
      return;
    }
    // If the early read failed the normal per-route loader remains authoritative.
  }
  const requestedCollections = workspaceCollections(route);
  const [data, learning, agenda] = await Promise.all([
    loadWorkspaceData(key=>api(studentHome && ['assignments','submissions'].includes(key) ? key+'?view=cards' : key==='submissions' && state.user?.role==='teacher' && ['assignments','reviews','review'].includes(route.split('/')[0])?'submissions?view=worklist':key), route, embedded && !['assignments','reviews','review'].includes(route.split('/')[0]) ? embeddedContext.classId : ''),
    studentHome ? api('learning?view=home').catch(() => null) : Promise.resolve(null),
    studentHome ? api('student-agenda') : null,
  ]);
  if (version === state.routeVersion) {
    if (state.user?.role === 'student') {
      for (const key of requestedCollections) state[key] = data[key];
    } else {
      Object.assign(state, data);
    }
    if (studentHome) {state.learning = learning;state.nextTasks=agenda.tasks;}
  }
}
function chooseAssignmentMode(){
 const back=embedded&&embeddedContext?.returnToGuide
   ? '<a class="secondary" href="#guide" data-teacher-return>返回工作导航</a>'
   : link('assignments','返回作业列表');
 const mode=(glyph,title,note)=>icon(glyph)+'<strong>'+title+'</strong><span>'+note+'</span>';
 const modes=[
   link('assignment-packs',mode('work','从作业包出题','按 Topic、Skill 或单元选用现成题单。'),'assignment-mode'),
   ...(embedded?['<a href="#bank" data-teacher-return class="assignment-mode">'+mode('book','题库组卷','选择已有题目，可混合 MCQ 与 FRQ。')+'</a>']:[]),
   link('mock-task',mode('clock','限时自主模考','为每位学生组卷，或全班使用同一份试卷。'),'assignment-mode'),
   link('mcq-import',mode('practice','在线作答 · PDF 导入','上传题纸后切题，学生在网页逐题作答。'),'assignment-mode'),
   link('new/upload',mode('up','上传作答','学生交回照片、PDF 或文字。'),'assignment-mode')
 ];
 main.innerHTML='<section class="paper assignment-start">'+head('','新建作业','',back)+'<div class="assignment-modes">'+modes.join('')+'</div><p class="hint">已有切题草稿可从「在线作答」继续。</p></section>';
}
async function newAssignment() {
 if(!state.classes.length){go('account');toast('请先在教师端确认班级，作业工作台会自动同步');return;}
 const stamp=state.routeVersion,weekly=await weeklyEnabled(api);if(stamp!==state.routeVersion)return;
 const draftKey='hw-new:'+state.user.id+':'+(state.workspaceClassId||'all');let localDraft;try{localDraft=JSON.parse(sessionStorage.getItem(draftKey)||'null');}catch{}if(localDraft?.files?.length)await metadata(localDraft.files);
 const draftToken=localDraft?.draftToken||crypto.randomUUID();
 const initialAudience=localDraft||{classIds:embeddedContext.classId?['bookself-class:'+embeddedContext.classId]:[]};
 main.innerHTML=`<section class="paper edit-paper">${head('','布置作业','',link('assignments','返回作业列表'))}<nav class="editor-steps" aria-label="发布步骤"><span aria-current="step">1 题纸与信息</span><span>2 核对答案</span><span>3 确认发布</span></nav><form id="new-assignment" class="compact-editor" data-work-editor><div class="work-editor-fields"><section class="editor-basics"><div class="editor-title-date">${area('作业名称','title','','required maxlength="120" rows="1" placeholder="例如：AD–AS 第三次练习"')}${field('作业截止时间（可选）','dueAt','','datetime-local')}${field('订正截止时间（留空不限）','correctionDueAt','','datetime-local')}</div>${audiencePicker(state.classes,initialAudience,h)}<div class="editor-policy">${categoryField()}${scoreModeField()}<label class="check"><input type="checkbox" name="allowLate">允许补交</label><label class="check"><input type="checkbox" name="allowResubmit" checked>允许重交</label><input type="hidden" name="gradingMode" value="manual"></div></section><div class="editor-content"><section class="work-section" data-tone="blue"><header class="work-section-heading"><h2>学生题纸</h2></header><div class="work-section-body"><div id="new-question-upload"></div></div></section><aside class="editor-notes work-section" data-tone="sage"><header class="work-section-heading"><h2>作答要求</h2></header><div class="work-section-body stack">${field('完成范围','readingScope','','text','maxlength="500" placeholder="例如：第 1–10 题"')}${area('提交要求','submissionGuide','','maxlength="1000" rows="3" placeholder="例如：按题号上传，照片保留完整题号。"')}${area('题目或补充说明','instructions','','maxlength="20000" rows="4"')}</div></aside></div></div><div class="editor-footer"><label class="check"><input type="checkbox" name="studentPaperChecked" required>学生题纸与说明不含参考答案</label><p class="form-error" role="alert"></p><p class="hint" id="new-draft-status" role="status">继续后保存为账户草稿</p><button class="primary" type="submit">继续 · 设置参考答案</button></div></form></section>`;
 const form=$('#new-assignment');arrangeAssignmentFields(form);
 const readAudience=bindAudiencePicker(form.querySelector('.audience-picker'),{classes:state.classes,value:initialAudience,escape:h,students:()=>api('students'),change:()=>cacheNew()});
 const cacheNew=()=>{fitTitle(form.elements.title);try{const data=formData(form);Object.assign(data,readAudience(),schedule());data.allowResubmit=form.elements.allowResubmit.checked;data.allowLate=form.elements.allowLate.checked;sessionStorage.setItem(draftKey,JSON.stringify({...data,draftToken,files:[...uploader.ids()]}));$('#new-draft-status').textContent='本机暂存 · 继续后保存到账户';}catch{$('#new-draft-status').textContent='本机无法暂存，请继续保存到账户后再离开。';}};
 const uploader=uploadWidget($('#new-question-upload'),'question',localDraft?.files||[],ids=>{const first=state.files.get(ids[0]);if(first&&!form.elements.title.value)form.elements.title.value=first.name.replace(/\.[^.]+$/,'').slice(0,120);cacheNew();});
 if(localDraft){for(const name of ['title','dueAt','correctionDueAt','readingScope','submissionGuide','instructions','gradingMode','scoreMode','assessmentCategory'])if(typeof localDraft[name]==='string')form.elements[name].value=localDraft[name];form.elements.allowResubmit.checked=localDraft.allowResubmit!==false;form.elements.allowLate.checked=!!localDraft.allowLate;$('#new-draft-status').textContent='已恢复本机暂存，尚未发布。';}
 const schedule=bindWeekly(form,weekly,localDraft||{});
 form.addEventListener('input',cacheNew);
 formHandler(form,async b=>{if(uploader.busy()||uploader.pending())throw Error('请完成题纸上传，或移除未完成的文件后继续。');Object.assign(b,readAudience());b.allowResubmit=form.elements.allowResubmit.checked;b.allowLate=form.elements.allowLate.checked;b.questionFiles=uploader.ids();if(b.dueAt)b.dueAt=new Date(b.dueAt).toISOString();b.correctionDueAt=b.correctionDueAt?new Date(b.correctionDueAt).toISOString():null;const {assignment}=await post('assignments',{...b,...schedule(),draftToken});sessionStorage.removeItem(draftKey);go('answer/'+assignment.id);});
}
async function metadata(ids) {
  if (!Array.isArray(ids) || !ids.length) return;
  const cache=state.files, missing=[...new Set(ids)].filter(id=>!cache.has(id));
  for(let i=0;i<missing.length;i+=20){
    const batch=missing.slice(i,i+20);
    const files=batch.length===1 ? [(await api('files/'+encodeURIComponent(batch[0])+'?meta=1')).file]
      : (await post('files/metadata',{ids:batch})).files;
    for(const file of files)cache.set(file.id,file);
  }
}
let previewGallery=null,previewVersion=0,previewTrigger=null;
function resetPreview(){
  previewVersion++;previewGallery?.destroy();previewGallery=null;
  const dialog=$("#preview");clearPDFs(dialog);dialog.classList.remove('attachment-dialog');
  const content=$('.preview-content',dialog);content.classList.remove('review-studio','attachment-preview');content.replaceChildren();
}
async function preview(id,ids=[id],trigger=null) {
  const files=[...new Set(ids)].map(id=>state.files.get(id)).filter(Boolean);
  if(!files.length)return;
  const dialog=$("#preview");resetPreview();const version=previewVersion;
  previewTrigger=trigger;trigger?.focus({preventScroll:true});dialog.classList.add('attachment-dialog');
  const content=$('.preview-content',dialog);content.classList.add('review-studio','attachment-preview');
  content.innerHTML='<p class="attachment-loading" role="status">正在打开文件预览…</p>';
  if(!dialog.open)dialog.showModal();
  try{
    const {mountReviewGallery}=await import('./review-gallery.js');
    if(version!==previewVersion||!dialog.open)return;
    content.innerHTML='<div class="rv-gallery"></div>';
    previewGallery=mountReviewGallery($('.rv-gallery',content),{files,initialFileId:id,label:'文件预览',fullscreen:false,storageKey:'attachment-preview:'+state.user.id+':'+files.map(f=>f.id).join(',')});
  }catch{if(version===previewVersion&&dialog.open)content.innerHTML='<p class="attachment-loading" role="alert">暂时无法打开预览。请关闭后重试，已上传文件仍保留。</p>';}
}
$("#preview").addEventListener("close", () => {
  const dialog=$("#preview");
  if(dialog.open)return;
  const closedVersion=++previewVersion;
  if(previewTrigger?.isConnected&&!document.querySelector('dialog:modal'))previewTrigger.focus({preventScroll:true});
  previewTrigger=null;
  afterWorkspaceExit(dialog,()=>{if(!dialog.open&&closedVersion===previewVersion)resetPreview();});
});
$("#preview .close").onclick = () => $("#preview").close();
$("#preview").addEventListener("click", (e) => {
  if (e.target === $("#preview")) $("#preview").close();
});
function fileMarkup(ids, editable = false, compact = false) {
  return ids
    .map((id, i) => {
      const f = state.files.get(id);
      if (!f) return "";
      return `<div class="file"><button type="button" class="icon-btn" data-preview="${id}" aria-label="预览 ${h(f.name)}">${f.mime === "application/pdf" ? '<span class="file-thumb">PDF</span>' : `<img class="file-thumb" src="/api/homework/files/${id}" alt="" loading="lazy">`}</button><div><button type="button" class="text-button file-name" data-preview="${id}">${h(f.name)}</button><div class="hint">${f.pages} 页 · ${((f.originalSize||f.size) / 1024 / 1024).toFixed(1)} MB</div>${!editable?`<details class="action-disclosure"><summary>题纸下载</summary><a class="download-link" href="/api/homework/files/${id}?download=1" download>下载原件</a></details>`:""}</div>${editable ? `${compact?'<details class="file-tools-menu"><summary>页面操作</summary>':''}<div class="file-tools">${f.mime.startsWith("image/") ? `<button type="button" class="icon-btn" data-rotate="${i}" aria-label="顺时针旋转 ${h(f.name)}">${icon("rotate")}${compact?"旋转":""}</button>` : ""}<button type="button" class="icon-btn" data-up="${i}" aria-label="上移 ${h(f.name)}" ${i === 0 ? "disabled" : ""}>${icon("up")}${compact?"上移":""}</button><button type="button" class="icon-btn" data-remove="${i}" aria-label="移除 ${h(f.name)}">${icon("close")}${compact?"移除":""}</button></div>${compact?"</details>":""}` : ""}</div>`;
    })
    .join("");
}
function bindPreviews(root = document) {
  $$("[data-preview]", root).forEach(
    (b) => (b.onclick = () => {
      const group=b.closest('.file-list');
      preview(b.dataset.preview,group?$$('[data-preview]',group).map(el=>el.dataset.preview):[b.dataset.preview],b);
    }),
  );
  renderPDFs(root);
}
const uploadQueues = new Map();
window.addEventListener("beforeunload",e=>{if([...uploadQueues.values()].some(q=>q.busy||q.pending.length)){e.preventDefault();e.returnValue="";}});
function uploadWidget(root, purpose, initial = [], onChange = () => {}, context=location.hash) {
  const key=[state.user.id,context,root.id,purpose].join(':');
  const queue=uploadQueues.get(key)||{ids:[...initial],pending:[],busy:false};
  const ids=queue.ids;
  root.dataset.purpose=purpose;
  root.innerHTML = `${purpose==='submission'?`<div class="capture-actions" role="group" aria-label="添加作答照片或文件"><label class="capture-button">${icon('camera')}<span>拍照添加</span><input type="file" class="camera-input" accept="image/*" capture="environment" aria-label="拍照添加作业"></label></div>`:''}<div class="file-list"></div>${['answer','question'].includes(purpose)?'<div class="answer-inline-preview"></div>':''}<label class="upload"><span class="upload-icon" aria-hidden="true">${icon('up')}</span><strong>${purpose==='submission'?'从相册或文件添加':'点击上传，或将文件拖到这里'}</strong><small class="muted">JPG / PNG / WebP / PDF · 单文件 20 MB</small><input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" multiple aria-label="上传${purpose==='answer'?'参考答案':purpose==='question'?'题目':'作业'}"></label><progress value="0" max="100" hidden aria-label="文件上传进度"></progress><p class="hint upload-status" role="status">最多 20 页，合计 50 MB。HEIC 请先转为 JPG。</p><div class="upload-recovery" hidden></div><div class="upload-undo" hidden></div>`;
  const list=$('.file-list',root),status=$('.upload-status',root),progress=$('progress',root),input=$('.upload input',root),camera=$('.camera-input',root),zone=$('.upload',root),recovery=$('.upload-recovery',root),undo=$('.upload-undo',root);
  const notify=()=>queue.notify?.();
  function draw(){
    root.classList.toggle('has-files',ids.length>0);
    list.innerHTML=fileMarkup(ids,true,true);
    if(['answer','question'].includes(purpose)){const f=state.files.get(ids[0]);$('.answer-inline-preview',root).innerHTML=!f?'':f.mime==='application/pdf'?`<div class="pdf-preview" data-pdf="${f.id}"></div>`:`<img class="original-preview" src="/api/homework/files/${f.id}" alt="${purpose==='question'?'学生题纸':'参考答案'}预览">`;}
    const pages=ids.reduce((n,id)=>n+(state.files.get(id)?.pages||0),0);
    status.textContent=queue.message||(pages?`已添加 ${pages} 页 · 最多 20 页`:'最多 20 页，合计 50 MB。HEIC 请先转为 JPG。');
    root.setAttribute('aria-busy',String(queue.busy));
    undo.hidden=!queue.removed;undo.innerHTML=queue.removed?'<span>已从本次作答移除</span><button type="button" class="text-button">撤销</button>':'';
    if(queue.removed){$('button',undo).disabled=queue.busy;$('button',undo).onclick=()=>{if(queue.busy)return;ids.splice(queue.removed.index,0,queue.removed.id);queue.removed=null;queue.message='';draw();notify();};}
    input.disabled=queue.busy;if(camera)camera.disabled=queue.busy;progress.hidden=!queue.busy;
    $$('.file-tools button',list).forEach(b=>{if(queue.busy)b.disabled=true;});
    recovery.hidden=!queue.pending.length||queue.busy;
    recovery.innerHTML=queue.pending.length?`<p>还有 ${queue.pending.length} 个文件未添加。已成功添加的页面会保留。</p>${queue.pending.map((item,i)=>`<div class="pending-upload"><span>${h(item.file.name)}${item.error?`<small>${h(item.error)}</small>`:''}</span><button type="button" class="text-button" data-dismiss="${i}" aria-label="不添加 ${h(item.file.name)}">不添加</button></div>`).join('')}<button type="button" class="secondary retry-upload">重试未完成文件</button><p class="hint">文件暂存在此页面，刷新前请重试或选择不添加。</p>`:'';
    $$('.pending-upload button',recovery).forEach(b=>b.onclick=()=>{if(queue.busy)return;queue.pending.splice(Number(b.dataset.dismiss),1);queue.message='';if(!queue.pending.length)uploadQueues.delete(key);draw();notify();});
    $('.retry-upload',recovery)?.addEventListener('click',()=>upload([]));
    bindPreviews(list);renderPDFs(root);
    $$('[data-rotate]',list).forEach(b=>b.onclick=async()=>{if(queue.busy)return;queue.busy=true;uploadQueues.set(key,queue);draw();notify();try{const i=Number(b.dataset.rotate),{file}=await post('files/'+ids[i]+'/rotate');state.files.set(file.id,file);ids[i]=file.id;}catch(e){toast(e.message);}finally{queue.busy=false;if(!queue.pending.length)uploadQueues.delete(key);queue.draw?.();notify();}});
    $$('[data-remove]',list).forEach(b=>b.onclick=()=>{if(queue.busy)return;const index=Number(b.dataset.remove);queue.removed={id:ids[index],index};ids.splice(index,1);queue.message='';draw();notify();});
    $$('[data-up]',list).forEach(b=>b.onclick=()=>{if(queue.busy)return;const i=Number(b.dataset.up);[ids[i-1],ids[i]]=[ids[i],ids[i-1]];draw();notify();});
  }
  async function upload(selected){
    if(queue.busy)return;
    if(selected.length)queue.removed=null;queue.pending.push(...selected.map(file=>({file})));if(!queue.pending.length)return;
    uploadQueues.set(key,queue);queue.busy=true;queue.draw?.();notify();
    try{
      while(queue.pending.length){
        const item=queue.pending[0],file=item.file;
        try{
          if(!['image/jpeg','image/png','image/webp','application/pdf'].includes(file.type)&&!(!file.type&&/\.(jpe?g|png|webp|pdf)$/i.test(file.name)))throw Error('此格式暂不支持，请选择 JPG、PNG、WebP 或 PDF；HEIC 请先转为 JPG。');
          if(ids.length>=20)throw Error('最多添加 20 个附件，请先移除多余附件。');
          if(file.size>20*1024*1024)throw Error('超过 20 MB，请压缩后重新选择。');
          if(ids.reduce((n,x)=>n+(state.files.get(x)?.originalSize||state.files.get(x)?.size||0),0)+file.size>50*1024*1024)throw Error('附件合计超过 50 MB，请先移除多余附件。');
          queue.message='正在上传 '+file.name;queue.progress=0;queue.draw?.();
          const uploaded=item.uploaded||await new Promise((resolve,reject)=>{
            const xhr=new XMLHttpRequest();xhr.open('POST',`/api/homework/files?purpose=${purpose}&name=${encodeURIComponent(file.name)}`);xhr.setRequestHeader('X-CSRF-Token',state.csrf);
            xhr.upload.onprogress=e=>{if(e.lengthComputable){queue.progress=e.loaded/e.total*100;queue.progressChanged?.();}};
            xhr.onload=()=>{let result;try{result=JSON.parse(xhr.responseText);}catch{return reject(Error('上传响应不完整，请重试。'));}xhr.status>=200&&xhr.status<300?resolve(result.file):reject(Error(result.error||'上传失败，请重试。'));};
            xhr.onerror=()=>reject(Error('网络中断，请联网后重试。'));xhr.timeout=180000;xhr.ontimeout=()=>reject(Error('上传超时，请重试。'));xhr.send(file);
          });
          item.uploaded=uploaded;state.files.set(uploaded.id,uploaded);
          if(ids.reduce((n,x)=>n+(state.files.get(x)?.pages||0),0)+uploaded.pages>20)throw Error('附件合计超过 20 页，请先移除多余页面。');
          ids.push(uploaded.id);queue.pending.shift();queue.draw?.();notify();
        }catch(e){item.error=e.message;throw e;}
      }
      queue.message='';
    }catch(e){queue.message=e.message;}
    finally{queue.busy=false;if(!queue.pending.length)uploadQueues.delete(key);input.value='';if(camera)camera.value='';queue.draw?.();notify();}
  }
  queue.draw=()=>{draw();progress.value=queue.progress||0;};
  queue.progressChanged=()=>{progress.value=queue.progress||0;};queue.notify=()=>onChange(ids);
  input.onchange=()=>upload([...input.files]);if(camera)camera.onchange=()=>upload([...camera.files]);
  zone.ondragover=e=>{e.preventDefault();zone.classList.add('dragging');};zone.ondragleave=()=>zone.classList.remove('dragging');zone.ondrop=e=>{e.preventDefault();zone.classList.remove('dragging');upload([...e.dataTransfer.files]);};
  queue.draw();
  return {refresh:draw,append(file,replaceId){if(queue.busy)throw Error('请等待当前上传完成');const previous=ids.indexOf(replaceId);if(previous<0&&ids.length>=20||ids.reduce((n,id,i)=>n+(i===previous?0:state.files.get(id)?.pages||1),0)+file.pages>20)throw Error('作答附件最多 20 页');state.files.set(file.id,file);if(previous<0)ids.push(file.id);else ids[previous]=file.id;draw();notify();},replaceIds(next){if(queue.busy||queue.pending.length)throw Error("请先处理上传队列");ids.splice(0,ids.length,...next);draw();notify();},ids:()=>ids,busy:()=>queue.busy,pending:()=>queue.pending.length,discardQueue:()=>{if(queue.busy)throw Error('请等待附件处理完成后再切换版本。');queue.pending=[];uploadQueues.delete(key);}};
}
function skillOptions(skill,allowGraph=true){
 return [['','未指定'],['1','原理与模型'],['2','解读'],['3','分析推演'],['4','绘图']].filter(([key])=>key!=='4'||allowGraph)
  .map(([key,label])=>`<option value="${key}" ${key===skill?'selected':''}>${label}</option>`).join('');
}
function pointEditor(points=[]){return points.map(p=>`<div class="scoring-point" data-point><label class="field"><span>得分条件</span><input name="criterion" value="${h(p.criterion)}" maxlength="3000" required></label><label class="field"><span>分值</span><input name="pointMax" type="number" min="0.5" max="100" step="0.5" value="${h(p.maxPoints)}" required></label><label class="field"><span>技能（可选）</span><select name="pointSkill">${skillOptions(p.skill)}</select></label><button type="button" class="icon-btn remove-point" aria-label="移除此评分点">${icon('close')}</button></div>`).join('');}
function paperLocationFields(q={}){const files=(state.paperFileIds||[]).map(id=>state.files.get(id)).filter(f=>f?.mime==='application/pdf');return `<div class="field-row paper-location-fields"><label class="field"><span>学生题纸定位（可选）</span><select name="paperFileId"><option value="">不关联 PDF</option>${files.map(f=>`<option value="${h(f.id)}" ${q.paperFileId===f.id?'selected':''}>${h(f.name)}</option>`).join('')}</select></label>${field('所在页','paperPage',q.paperPage||'','number','min="1" step="1" placeholder="页码"')}</div>`;}
function refreshPaperSelectors(ids){state.paperFileIds=[...ids];const files=ids.map(id=>state.files.get(id)).filter(f=>f?.mime==='application/pdf');$$('[name=paperFileId]').forEach(select=>{const old=select.value;select.innerHTML='<option value="">不关联 PDF</option>'+files.map(f=>`<option value="${h(f.id)}">${h(f.name)}</option>`).join('');select.value=old;});const main=$('[name=mainQuestionFile]');if(main){const old=main.value;main.innerHTML=files.map(f=>`<option value="${h(f.id)}">${h(f.name)}</option>`).join('')||'<option value="">无 PDF 主题纸</option>';if(files.some(f=>f.id===old))main.value=old;}}
function studentPaperSettings(a){return `<section class="student-paper-settings" aria-label="学生题纸与提交说明"><strong>学生题纸与提交说明</strong><div class="stack"><span class="badge">学生可见</span><div id="question-upload"></div><label class="field"><span>主作业 PDF</span><select name="mainQuestionFile">${a.questionFiles.map(id=>state.files.get(id)).filter(f=>f?.mime==='application/pdf').map(f=>`<option value="${f.id}" ${a.mainQuestionFile===f.id?'selected':''}>${h(f.name)}</option>`).join('')}</select></label>${field('本次完成范围','readingScope',a.readingScope||'','text','maxlength="500"')}${area('提交要求','submissionGuide',a.submissionGuide||'','maxlength="1000"')}${area('学生可见的题目要求','instructions',a.instructions)}${a.published?area('本次题纸修改说明','paperChangeNote',a.paperChangeNote||'','maxlength="500" placeholder="说明改动的题号或页面；重新发布后学生可见。"'):''}</div></section>`;}
function rubricEditor(questions){return questions.map((q,i)=>`<details class="rubric-question" data-question ${questions.length===1?"open":""}><summary class="rubric-summary"><strong data-question-label>第 ${h(q.id)} 题</strong><span data-question-score>${q.maxPoints} 分</span><span class="rubric-edit-label">展开编辑</span></summary><div class="question-bar"><h3>第 ${i+1} 题</h3><label>题号<input name="qid" value="${h(q.id)}" required maxlength="30" aria-label="第 ${i+1} 题题号"></label><label>满分<input name="points" type="number" min="0.5" max="100" step="0.5" value="${h(q.maxPoints)}" required aria-label="第 ${i+1} 题满分"></label><button type="button" class="icon-btn remove-question" aria-label="删除第 ${i+1} 题">${icon('close')}</button></div><div class="stack"><label class="field"><span>题型</span><select name="questionType"><option value="short" ${q.type!=='choice'?'selected':''}>简答题</option><option value="choice" ${q.type==='choice'?'selected':''}>选择题</option></select></label>${area('题目（学生可见）','prompt',q.prompt)}${area('参考答案','answer',q.answer,'required')}<div class="choice-settings stack" ${q.type==='choice'?'':'hidden'}><label class="field"><span>技能（可选）</span><select name="choiceSkill">${skillOptions(String(q.skill||'').slice(0,1),false)}</select></label><div class="field-row"><label class="field"><span>选择方式</span><select name="choiceMode"><option value="single" ${q.choiceMode!=='multiple'?'selected':''}>单选</option><option value="multiple" ${q.choiceMode==='multiple'?'selected':''}>多选</option></select></label>${field('正确选项','correctOptions',(Array.isArray(q.correctOptions)?q.correctOptions.join(', '):q.correctOptions||''),'text','placeholder="例如 B 或 A, C"')}</div><p class="hint">选项完全一致得满分，多选漏选或错选不得分。</p></div>${area('评分说明与可接受的表达','criteria',q.criteria,'required')}<div class="short-settings" ${q.type==='choice'?'hidden':''}><h3 class="scoring-heading">逐点评分</h3><div class="point-list">${pointEditor(q.scoringPoints)}</div><button type="button" class="secondary add-point">添加评分点</button><p class="hint">各评分点分值之和须等于本题满分。未确认逐点评分的题目会进入教师复核。</p></div>${field('知识点（可选）','knowledge',q.knowledge||'')}${paperLocationFields(q)}${field('答案出处','sourcePages',q.sourcePages||'文字答案')}</div></details>`).join('');}
function readRubric(root=document){return $$('[data-question]',root).map(el=>({id:$('[name=qid]',el).value,paperFileId:$('[name=paperFileId]',el).value,paperPage:$('[name=paperPage]',el).value,prompt:$('[name=prompt]',el).value,answer:$('[name=answer]',el).value,criteria:$('[name=criteria]',el).value,maxPoints:Number($('[name=points]',el).value),sourcePages:$('[name=sourcePages]',el).value,type:$('[name=questionType]',el).value,choiceMode:$('[name=choiceMode]',el).value,correctOptions:$('[name=correctOptions]',el).value,knowledge:$('[name=knowledge]',el).value,skill:$('[name=choiceSkill]',el).value,scoringPoints:$$('[data-point]',el).map(p=>({criterion:$('[name=criterion]',p).value,maxPoints:Number($('[name=pointMax]',p).value),skill:$('[name=pointSkill]',p).value}))}));}

async function answerPage(id) {
  const renderId = state.routeVersion;
  const { assignment: a } = await api("assignments/" + id);
  if(isLibraryDraft(a)){go("edit/"+id);return;}
  await metadata([...a.answerFiles, ...a.questionFiles]);
  if (renderId !== state.routeVersion) return;
  state.paperFileIds=[...a.questionFiles];
  const questions = a.draftRubric || a.rubric || [];
  main.innerHTML = `<section class="paper answer-editor">${head("ANSWER KEY / " + h(a.course), "参考答案与评分", a.title, `<button class="secondary" type="button" id="save-answer-draft">保存草稿</button>`)}<p id="answer-save-status" class="answer-save-status" role="status">已保存的答案仅教师可见</p><nav class="editor-steps" aria-label="发布步骤"><button id="back-to-paper" class="text-button" type="button">1 题纸与信息</button><span aria-current="step">2 核对答案</span><span>3 确认发布</span></nav><div class="answer-work-area" data-work-editor><div class="split"><details class="answer-source" ${questions.length&&innerWidth<900?"":"open"}><summary><strong>参考答案原件</strong>${badge(a.status)}<span>仅教师可见</span></summary><section><form id="source-form" class="stack"><div id="answer-upload"></div>${area("粘贴或编辑文字答案", "answerText", a.answerText, 'placeholder="可直接粘贴答案、题号与评分说明…"')}${studentPaperSettings(a)}<p class="form-error" role="alert"></p><div class="actions"><button type="submit" class="secondary">保存原始答案</button><button type="button" id="parse-answer" class="primary">AI 整理评分点</button></div><p class="hint">上传的答案保留原件。参考答案仅教师可见。整理后核对评分点，再发布作业。</p></form>${a.answerFiles.length ? `<button class="link" data-preview="${a.answerFiles[0]}">打开原始答案</button>` : ""}${["queued", "parsing"].includes(a.status) ? '<div class="status-line" id="parse-status">正在后台整理答案。你可以离开页面，任务会继续保存。</div>' : ""}${a.error ? `<p class="error">${h(a.error)}</p>` : ""}</section></details><section><div class="section-head"><h2>核对评分点</h2><span class="hint">${a.version ? "当前 v" + a.version : "待确认"}</span></div><div class="rubric-tools"><span id="rubric-summary" role="status"></span>${a.published?'':'<button type="button" class="text-button" id="shuffle-questions">打乱题序</button><button type="button" class="text-button" id="undo-shuffle" hidden>撤销打乱</button>'}<button type="button" class="text-button" id="toggle-questions">展开全部</button></div><form id="rubric-form"><div id="questions">${questions.length ? rubricEditor(questions) : empty("先整理，再确认", "使用左侧答案生成评分点，也可以手动添加。")}</div><button type="button" id="add-question" class="secondary">添加题目</button><hr class="rule"><label class="check"><input type="checkbox" name="confirmed" required>我已核对每题答案、满分和评分点</label><p class="hint">确认后，学生即可提交。参考答案保持私密，发布成绩只展示得分和反馈。修改评分标准会生成新版本。</p><p class="form-error" role="alert"></p><label class="check"><input type="checkbox" name="paperChecked" required>我已检查学生题纸、完成范围和题号定位</label></form></section></div><div class="form-actions"><button type="button" class="secondary" id="preview-student-paper">预览学生题纸</button><button type="submit" form="rubric-form" class="primary wide">继续 · 发布前确认</button></div></div></section>`;
  let sourceDirty=false,sourceEdit=0,sourceSaving=null,sourceTimer;
  const draftStatus=$('#answer-save-status'),sourceForm=$('#source-form'),rubricForm=$('#rubric-form');
  const isCurrent=()=>renderId===state.routeVersion&&sourceForm.isConnected;
  const markDirty=()=>{sourceDirty=true;sourceEdit++;draftStatus.textContent=sourceSaving?'正在保存，包含最新修改…':'有未保存的修改';draftStatus.dataset.state='pending';document.dispatchEvent(new Event('homework:dirty'));clearTimeout(sourceTimer);
    sourceTimer=setTimeout(()=>{if(isCurrent())void saveSource().catch(()=>{if(isCurrent()){draftStatus.dataset.state='error';draftStatus.textContent='草稿待保存';$('#save-answer-draft').hidden=false;}});},650);
  };
  $("#source-form").addEventListener("input", markDirty);
  $("#rubric-form").addEventListener("input", markDirty);
  const au = uploadWidget(
      $("#answer-upload"),
      "answer",
      a.answerFiles,
      markDirty,
    ),
    qu = uploadWidget(
      $("#question-upload"),
      "question",
      a.questionFiles,
      ids=>{markDirty();refreshPaperSelectors(ids);},
    );
  $('#preview-student-paper').onclick=()=>{resetPreview();const ids=qu.ids(),selected=$('[name=mainQuestionFile]').value,first=state.files.get(selected)||ids.map(x=>state.files.get(x)).find(f=>f?.mime==='application/pdf'),form=$('#source-form'),dialog=$('#preview');$('.preview-content',dialog).innerHTML=`<h2>${h(a.title)}</h2><p class="instructions">${h(form.elements.readingScope.value)}</p><p class="instructions">${h(form.elements.submissionGuide.value)}</p><p class="instructions">${h(form.elements.instructions.value)}</p>${first?`<div class="pdf-preview" data-pdf="${first.id}" data-title="${h(a.title)}"></div>`:fileMarkup(ids)}`;dialog.showModal();bindPreviews(dialog);};
  let revision = a.sourceRevision || 0;
  const saveSource = () => {
    if(sourceSaving)return sourceSaving;
    if(au.busy()||qu.busy()||au.pending()||qu.pending())return Promise.reject(Error("请等待文件上传完成"));
    if(!sourceDirty)return Promise.resolve({assignment:a});
    const controls=$$('#back-to-paper,#parse-answer,#save-answer-draft,#source-form button[type=submit],button[form=rubric-form][type=submit]');
    const previous=controls.map(b=>b.disabled);controls.forEach(b=>b.disabled=true);
    draftStatus.textContent='正在保存…';draftStatus.dataset.state='pending';
    sourceSaving=(async()=>{
      let result={assignment:a};
      try{
        // A slow response only acknowledges its own snapshot. Drain newer edits in order.
        while(sourceDirty){
          if(au.busy()||qu.busy()||au.pending()||qu.pending())throw Error('请等待文件上传完成，再保存草稿');
          const edit=sourceEdit,b=formData(sourceForm);
          result=await put(`assignments/${id}/source`,{...b,answerFiles:[...au.ids()],questionFiles:[...qu.ids()],sourceRevision:revision,draftRubric:readRubric(rubricForm)});
          revision=result.assignment.sourceRevision;sourceDirty=sourceEdit!==edit;
        }
        draftStatus.textContent='已自动保存 '+new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'});draftStatus.dataset.state='saved';
        $('#save-answer-draft').hidden=true;
        if(isCurrent())document.dispatchEvent(new Event('homework:saved'));return result;
      }catch(e){draftStatus.textContent='未保存成功 · 修改仍在页面，请重试';draftStatus.dataset.state='error';if(isCurrent())$('#save-answer-draft').hidden=false;throw e;}
      finally{sourceSaving=null;controls.forEach((b,i)=>b.disabled=previous[i]);}
    })();
    return sourceSaving;
  };
  // Parsing/publishing freezes controls only after saving, so its snapshot cannot change mid-request.
  const withLockedEditor=async fn=>{
    const controls=$$('input,textarea,select,button',main),previous=controls.map(b=>b.disabled);
    controls.forEach(b=>b.disabled=true);
    try{return await fn();}finally{controls.forEach((b,i)=>b.disabled=previous[i]);}
  };
  click("#back-to-paper",async()=>{await saveSource();if(isCurrent())go("edit/"+id);});
  $('#save-answer-draft').hidden=true;$('#save-answer-draft').textContent='重试保存';
  click('#save-answer-draft',async()=>{await saveSource();if(isCurrent())toast('答案草稿已保存');});
  formHandler($("#source-form"),async()=>{await saveSource();if(isCurrent())toast('原始答案已保存');},{announceSaved:false});
  click("#parse-answer",async()=>{
    await saveSource();if(!isCurrent())return;
    await withLockedEditor(async()=>{await post(`assignments/${id}/parse`);await render();toast('已加入后台处理队列');});
  });
  let previousOrder;
  function updateRubricSummary(){
    const questions=$$('[data-question]');
    if($('#shuffle-questions')){
      $('#shuffle-questions').disabled=questions.length<2;
      if(previousOrder && (previousOrder.length!==questions.length || previousOrder.some(q=>!q.isConnected)))previousOrder=null;
      $('#undo-shuffle').hidden=!previousOrder;
    }
    for(const [position,q] of questions.entries()){q.querySelector('.question-bar h3').textContent='第 '+(position+1)+' 题';$('[data-question-label]',q).textContent='第 '+$('[name=qid]',q).value+' 题';$('[data-question-score]',q).textContent=($('[name=points]',q).value||0)+' 分';}
    $('#rubric-summary').textContent=questions.length+' 题 · 共 '+questions.reduce((n,q)=>n+Number($('[name=points]',q).value||0),0)+' 分';
    $('#toggle-questions').textContent=questions.length&&questions.every(q=>q.open)?'收起全部':'展开全部';
  }
  if($('#shuffle-questions')){
    $('#shuffle-questions').onclick=()=>{previousOrder=$$('[data-question]');$('#questions').append(...shuffledOrder(previousOrder));markDirty();updateRubricSummary();};
    $('#undo-shuffle').onclick=()=>{if(previousOrder){$('#questions').append(...previousOrder);previousOrder=null;markDirty();updateRubricSummary();}};
  }
  $('#toggle-questions').onclick=()=>{const questions=$$('[data-question]'),open=!questions.every(q=>q.open);questions.forEach(q=>q.open=open);updateRubricSummary();};
  $('#rubric-form').addEventListener('input',updateRubricSummary);
  const bindRemove = () => {
    updateRubricSummary();
    $$('[data-question]').forEach(q=>q.ontoggle=updateRubricSummary);
    $$(".remove-question").forEach(b=>b.onclick=()=>{markDirty();b.closest('[data-question]').remove();updateRubricSummary();});
    $$('[data-question]').forEach(el=>{
      const type=$('[name=questionType]',el);
      const update=()=>{const choice=type.value==='choice';$('.choice-settings',el).hidden=!choice;$('.short-settings',el).hidden=choice;$$('.short-settings input',el).forEach(x=>x.disabled=choice);};
      type.onchange=update;update();
      $('.add-point',el).onclick=()=>{$('.point-list',el).insertAdjacentHTML('beforeend',pointEditor([{criterion:'',maxPoints:1}]));markDirty();bindRemove();};
    });
    $$('.remove-point').forEach(b=>b.onclick=()=>{markDirty();b.closest('[data-point]').remove();});
  };
  bindRemove();
  click("#add-question", () => {
    const q = readRubric();
    q.push({
      id: String(Math.max(0,...q.map(item=>/^\d{1,8}$/.test(item.id)?Number(item.id):0))+1),
      prompt: "",
      answer: "",
      criteria: "",
      maxPoints: 1,
      sourcePages: "文字答案",
    });
    $("#questions").innerHTML = rubricEditor(q);
    markDirty();bindRemove();
    const last=$$("[data-question]").at(-1);last.open=true;$("[name=qid]",last).focus();
  });
  let lastPublication=null;
  formHandler($("#rubric-form"), async () => {
    if (au.busy() || qu.busy() || au.pending() || qu.pending()) throw new Error("请等待上传完成");
    if(!readRubric().length)throw new Error("请至少确认一道题");
    await saveSource();if(!isCurrent())return;
    const questions=readRubric(rubricForm);
    const confirmed=await new Promise(resolve=>{
      const trigger=document.activeElement,d=document.createElement('dialog');d.className='work-dialog publish-check';d.setAttribute('aria-labelledby','publish-check-title');let accepted=false;
      d.innerHTML=`<h2 id="publish-check-title">${h(a.title)}</h2><nav class="editor-steps" aria-label="发布步骤"><button type="button" data-paper-step>1 题纸与信息</button><span>2 核对答案</span><span aria-current="step">3 确认发布</span></nav><dl><div><dt>布置给</dt><dd>${h(audienceLabel(state.classes,a))}</dd></div><div><dt>截止</dt><dd>${a.dueAt?date(a.dueAt):'不限时间'}</dd></div>${a.correctionDueAt?'<div><dt>订正截止</dt><dd>'+h(date(a.correctionDueAt))+'</dd></div>':''}<div><dt>题目</dt><dd>${questions.length} 题 · ${questions.reduce((n,q)=>n+Number(q.maxPoints||0),0)} 分</dd></div><div><dt>学生题纸</dt><dd>${qu.ids().length?qu.ids().length+' 份附件':'文字题面 · 无附件'}</dd></div><div><dt>成绩</dt><dd>${['mcq','mixed'].includes(a.format)&&questions.every(q=>q.type==='choice')?'按答案计分':'后台批改，待核对题可由教师评分'}</dd></div></dl><div class="actions"><button type="button" class="secondary" data-return>返回核对答案</button><button type="button" class="primary" data-confirm>确认并发布作业</button></div>`;
      main.append(d);
      paperCheckButton(d.querySelector('[data-return]'),async()=>({questions,audience:a,classes:state.classes,students:(await api('students')).students,title:a.title,files:qu.ids(),meta:file=>api('files/'+encodeURIComponent(file)+'?meta=1')}));
      d.querySelector('[data-paper-step]').onclick=()=>{d.close();go('edit/'+id);};
      d.querySelector('[data-return]').onclick=()=>d.close();d.querySelector('[data-confirm]').onclick=()=>{accepted=true;d.close()};d.onclose=()=>{removeClosedDialog(d);if(trigger?.isConnected)trigger.focus({preventScroll:true});resolve(accepted)};d.showModal();
    });
    if(!confirmed||!isCurrent())return;
    await withLockedEditor(async()=>{
      const key=JSON.stringify([revision,questions]);
      if(lastPublication?.key!==key)lastPublication={key,token:crypto.randomUUID()};
      await post(`assignments/${id}/confirm`,{questions,sourceRevision:revision,expectedVersion:a.version,publishToken:lastPublication.token});
      toast("评分标准已确认，学生现在可以提交");go("assignments");
    });
  });
  bindPreviews();
  if (["queued", "parsing"].includes(a.status)) {
    const originalForm = $("#source-form");
    async function pollAnswer() {
      try {
        if (!originalForm.isConnected) return;
        const next = (await api("assignments/" + id)).assignment;
        if (!["queued", "parsing"].includes(next.status)) {
          if (!sourceDirty && !au.busy() && !qu.busy()) render(false);
          else {
            const el = $("#parse-status");
            if (el)
              el.textContent =
                "整理已完成。你又修改了答案，请保存后重新整理，或刷新查看已完成结果。";
          }
        } else {
          const el = $("#parse-status");
          if (el)
            el.textContent =
              next.status === "parsing"
                ? "正在核对题号与评分点…"
                : "已排队，批改服务准备好后会开始处理。";
          pollTimer = setTimeout(pollAnswer, 6000);
        }
      } catch {
        pollTimer = setTimeout(pollAnswer, 10000);
      }
    }
    pollTimer = setTimeout(pollAnswer, 6000);
  }
}
async function closedQuestions(a,policy,version){
 const slices=new Set((a.questions||[]).flatMap(q=>q.questionImages||[]));
 // Question slices already have authorized URLs. Only attachments need file metadata.
 await metadata((a.questionFiles||[]).filter(id=>!slices.has(id)));
 if(version!==state.routeVersion)return;
 main.innerHTML=`<section class="paper original-paper" data-closed-questions>${head('',a.title,policy.label,deskReturnLink||link('assignments','返回作业列表'))}${paperSurface(a,null,true)}</section>`;
 bindPreviews();
 bindPaperSurface();
}
function paperSurface(a,location=null,readOnlyQuestions=false){
 const defaultInstructions='阅读原题并作答。简答题可以手写、输入或上传照片。';
 const instructions=readOnlyQuestions
   ? (a.instructions===defaultInstructions?'':a.instructions)
   : (a.instructions||'请按题号完成作答。');
 const choices=q=>readOnlyQuestions?(q.options||[]).filter(o=>o.text).map(o=>`<p>${h(o.label)}. ${h(o.text)}</p>`).join(''):'';
 const slicedFiles=new Set((a.questions||[]).flatMap(q=>q.questionImages||[]));
 const ids=a.questionFiles||a.paper?.questionFiles||[],files=ids.map(x=>state.files.get(x)).filter(Boolean),pdfs=files.filter(f=>f.mime==='application/pdf'),mainFile=pdfs.find(f=>f.id===location?.fileId)||pdfs.find(f=>f.id===a.mainQuestionFile)||pdfs[0];
 return `<div class="paper-reader-surface">${pdfs.length>1?`<label class="paper-file-switch"><span>当前题纸</span><select aria-label="选择题纸文件" data-paper-select>${pdfs.map(f=>`<option value="${h(f.id)}" ${f.id===mainFile.id?'selected':''}>${h(f.name)}</option>`).join('')}</select></label>`:''}<div class="paper-brief-line">${paperDownload(a.originalSubmissionId?'receipt':'assignment',a.originalSubmissionId||a.id,'导出题目 PDF')}${a.readingScope?`<p class="paper-scope"><strong>本次完成</strong> ${h(a.readingScope)}</p>`:''}${a.submissionGuide||a.paper?.changeNote?`<details class="paper-notes"><summary>${a.paper?.changeNote?'题纸已更新 · 查看说明':'作答要求'}</summary>${a.paper?.changeNote?`<p>题纸更新：${h(a.paper.changeNote)}</p>`:''}${a.submissionGuide?`<p>${h(a.submissionGuide)}</p>`:''}</details>`:''}</div>${mainFile?`<div class="pdf-preview" data-pdf="${mainFile.id}" data-title="${h(a.title)}" ${location?.page?`data-page="${location.page}"`:''}></div>`:''}${(a.questions||[]).some(q=>q.paperLocation)?`<nav class="paper-question-nav" aria-label="按题号定位">${a.questions.filter(q=>q.paperLocation).map(q=>`<button type="button" class="secondary" data-paper-file="${q.paperLocation.fileId}" data-paper-page="${q.paperLocation.page}">第 ${h(q.id)} 题 · P${q.paperLocation.page}</button>`).join('')}</nav>`:''}<details class="assignment-brief" ${mainFile?'':'open'}><summary>${mainFile?'补充说明与题目':'查看题目与要求'}</summary>${instructions?`<p class="instructions">${h(instructions)}</p>`:''}${(a.questions||[]).map(q=>`<div class="published-question"><div class="paper-question-heading"><h3>第 ${h(q.id)} 题 <span class="hint">${q.maxPoints} 分</span></h3><div data-paper-lesson="${h(q.id)}"></div></div><p>${h(q.prompt)}</p>${choices(q)}${q.questionImages?.length?`<div class="slice-stack">${questionSlices(q.questionImages,'第 '+h(q.id)+' 题',{lazy:true})}</div>`:''}</div>`).join('')}<div class="file-list">${fileMarkup(files.filter(f=>!slicedFiles.has(f.id)&&f.id!==mainFile?.id&&(pdfs.length<2||f.mime!=='application/pdf')).map(f=>f.id))}</div></details></div>`;
}
function bindPaperSurface(root=main){for(const stack of $$('.paper-reader-surface .slice-stack',root))bindSliceRetries(stack);$$('[data-paper-select]',root).forEach(select=>select.onchange=()=>{const surface=select.closest('.paper-reader-surface'),reader=surface.querySelector('.pdf-preview');pdfTasks.get(reader)?.destroy();pdfTasks.delete(reader);reader.replaceChildren();delete reader.dataset.loading;delete reader.dataset.page;reader.dataset.pdf=select.value;renderPDFs(surface);});$$('[data-paper-file]',root).forEach(button=>button.onclick=()=>{const surface=button.closest('.paper-reader-surface'),reader=surface.querySelector('.pdf-preview'),fileId=button.dataset.paperFile,page=Number(button.dataset.paperPage);const select=surface.querySelector('[data-paper-select]');if(select)select.value=fileId;if(reader?.dataset.pdf===fileId)pdfTasks.get(reader)?.gotoPage(page);else if(reader){const old=pdfTasks.get(reader);old?.destroy();pdfTasks.delete(reader);reader.replaceChildren();delete reader.dataset.loading;reader.dataset.pdf=fileId;reader.dataset.page=page;renderPDFs(surface);}reader?.scrollIntoView({block:'nearest'});});}
async function originalPaperPage(submissionId,questionId){
 const version=state.routeVersion,{submission:s}=await api('submissions/'+submissionId),paper=s.paper||s.assignment.paper,a={...s.assignment,...paper,paper,originalSubmissionId:s.id,questions:(s.questions||[]).map(q=>({...q,paperLocation:paper?.locations?.find(p=>p.id===q.id)}))};
 const selected=a.questions.find(q=>q.id===questionId),images=selected?.questionImages||[];
 if(!images.length)await metadata(a.questionFiles||[]);if(version!==state.routeVersion)return;
 if(images.length){
  const score=s.publishedGrade?.questions?.find(q=>q.id===questionId),wrong=score&&score.score<score.maxPoints;
  main.innerHTML=`<section class="paper original-paper">${head('',`第 ${h(questionId)} 题 · 原题`,a.title,link('result/'+s.id,'返回作业反馈'))}<div class="original-question-actions"><span>本次提交的题面 · ${images.length} 个片段</span>${wrong?link('mistakes/'+s.assignmentId+'/'+encodeURIComponent(questionId),'对照原题订正','primary'):''}</div><div data-original-slices></div><details><summary>题干文字</summary><p class="instructions">${h(selected.prompt)}</p></details></section>`;
  const gallery=mountQuestionSlices($('[data-original-slices]'),images);state.viewCleanup=()=>gallery.destroy();return;
 }
 const location=paper?.locations?.find(q=>q.id===questionId);main.innerHTML=`<section class="paper original-paper">${head('',a.title,`本次提交对应题纸 · v${paper?.version||s.version}`,link('result/'+s.id,'返回作业反馈'))}${paperSurface(a,location)}</section>`;bindPreviews();bindPaperSurface();
}
async function submitPage(id) {
  if(["mcq","mixed"].includes(state.assignments.find(a=>a.id===id)?.format)){history.replaceState(history.state,'','#'+(embedded?'work/':'')+'mcq/'+encodeURIComponent(id));go("mcq/"+id);return;}
 const version=state.routeVersion,loaded=state.assignments.find(a=>a.id===id);
 const a=state.user.role==='student'&&loaded?.questionFiles&&loaded.questions?.every(q=>q.type)?loaded:(await api('assignments/'+id)).assignment;
 const all=state.submissions.filter(s=>s.assignmentId===id),policy=assignmentState(a,all),draft=policy.draft,record=assignmentRecords(all,[a])[0],latest=record?.latest;
 const cacheKey=`hw-work:${state.user.id}:${id}`;let cached;
 try{cached=JSON.parse(localStorage.getItem(cacheKey)||sessionStorage.getItem(cacheKey)||'null');}catch{}
 if(cached&&all.some(s=>s.status!=='draft'&&s.clientId===cached.clientId))cached=null;
 const savedFiles=draft?.files||(policy.zeroRetryOf?[]:latest?.files)||[];
 const savedText=draft?.text??(policy.zeroRetryOf?'':latest?.text)??'';
 const useCache=cached&&(!draft||cached.updatedAt>Date.parse(draft.updatedAt))&&
   (cached.text!==savedText||JSON.stringify(cached.files)!==JSON.stringify(savedFiles));
 const structuredFRQ=!a.offline&&a.questions?.length&&a.questions.every(q=>q.type==='short');
 const cachedDeskId=structuredFRQ&&cached?.paperVersion===(a.paper?.version||a.version)?cached.clientId:null;
 // An ink-only draft can have identical (empty) shared text and file fields.
 // Use the same sheet and receipt key across reloads, even before the first draft POST.
 const clientId=(useCache&&cached.clientId)||draft?.clientId||cachedDeskId||
   (structuredFRQ?'v'+a.version+'-'+(latest?.id||'first'):crypto.randomUUID());
 const initialFiles=useCache?cached.files:savedFiles,initialText=useCache?cached.text:savedText;
 const expired=windowClosed(a)||!policy.zeroRetryOf&&a.dueAt&&Date.parse(a.dueAt)<Date.now()&&!a.allowLate&&latest?.status!=='returned';
 const locked=!policy.canSubmit;
 const writingQuestions=(a.questions||[]).filter(q=>q.type==='short');
 const useDesk=!locked&&!a.offline&&writingQuestions.length>0&&writingQuestions.length===a.questions.length;
 const [{studyControls},{mountLessonLinks},,uploadWritingModule]=await Promise.all([
   import('./study-workflow.js'),
   import('./lesson-panel.js'),
   metadata([...a.questionFiles,...initialFiles]),
   useDesk?import('./upload-writing.js?v=guard-1220'):null
 ]);
 if(version!==state.routeVersion)return;
 const hasPDF=a.questionFiles.some(id=>state.files.get(id)?.mime==='application/pdf');
 const max=scoreMaximum(a);
 main.innerHTML=`<section class="paper submit-paper ${hasPDF?'pdf-submission':''}" ${useDesk?'hidden':''} data-mobile-pane="reading">${head('',a.title,`${deadlineText(a,date)}${max?' · 满分 '+max+' 分':''}`,deskReturnLink||link('assignments','返回作业列表'))}${hasPDF?'<div class="paper-view-switch" role="group" aria-label="看题与作答"><button type="button" data-paper-pane="reading" aria-pressed="true">题目</button><button type="button" data-paper-pane="answer" aria-pressed="false">上传作答</button></div>':''}<div class="submission-layout"><section class="assignment-reading">${paperSurface(a)}${latest?`<div class="previous-submission"><p>上次提交 ${date(latest.submittedAt)}</p>${badge(latest.status)}${link('result/'+latest.id,'查看上次提交')}${record.grade?`<p class="hint">已有成绩 ${record.grade.total}/${record.grade.maxPoints}，新结果出来前会保留。</p>`:''}</div>`:''}</section>${hasPDF?'<div class="reader-divider" role="separator" tabindex="0" aria-label="调整题纸与作答宽度" aria-orientation="vertical" aria-valuemin="45" aria-valuemax="72" aria-valuenow="62"></div>':''}<section class="submission-compose"><div class="section-head"><h2>我的作答</h2></div>${locked?`<p class="status-line" role="status">${expired?'已过截止时间。你可以继续保存草稿，请联系老师开放补交。':'老师已关闭重新提交。原作答和成绩仍可查看。'}</p>`:''}<form id="submit-form" class="stack"><div id="student-upload"></div><details id="typed-answer" ${initialText?'open':''}><summary>文字作答</summary>${area('按题号填写答案','answer',initialText,'maxlength="40000" placeholder="例如：第 1 题… 第 2 题…"')}</details><div class="submit-check"><p id="page-summary" aria-live="polite"></p><label class="check"><input type="checkbox" name="submissionChecked" required>我已确认题号完整、文字清楚、没有漏页</label></div><p class="draft-feedback" id="draft-status" role="status">${useCache?'已恢复这台设备上未完成的草稿。':draft?'已恢复账户草稿。':policy.zeroRetryOf?'重做已开启，新成绩公布后会计入统计。':latest?'已带入上次作答。请保留正确页面，只替换或补充需要修改的部分。':'自动保存草稿；点击提交后老师才会收到。'}</p><p class="form-error" role="alert"></p><div class="actions submit-actions"><button type="button" id="save-draft" class="secondary">保存草稿</button><button type="submit" class="primary desktop-submit" ${locked?'disabled':''}>${latest?'提交新版本':'提交作业'}</button></div></form></section></div><div class="mobile-submit-bar"><div><p id="mobile-page-summary"></p><p id="mobile-save-status" class="hint"></p></div>${hasPDF?'<button type="button" data-open-answer class="primary">上传作答</button>':''}<button type="submit" form="submit-form" class="primary" ${locked?'disabled':''}>${latest?'提交新版本':'提交作业'}</button></div></section>`;
 const lessons=mountLessonLinks(main,api),lessonDispose=state.viewCleanup;
 const calculatorTools=$('.assignment-reading .paper-brief-line');
 const closeCalculator=!useDesk&&state.user.role==='student'&&!locked&&(a.questionFiles.length||a.questions?.length)
   ? mountCalculatorButton(calculatorTools,{scope:['paper', state.user.id, id, a.version],toast})
   : null;
 state.viewCleanup=()=>{closeCalculator?.();lessons.destroy();lessonDispose?.();};
 const paperQuestions=new Map((a.questions||[]).map(q=>[String(q.id),q]));
 $$('[data-paper-lesson]').forEach(host=>lessons.mount(host,paperQuestions.get(host.dataset.paperLesson),{
   number:host.dataset.paperLesson,course:a.course,libraryUnit:a.libraryUnit
 }));
 const brief=$('.assignment-brief');
 if(brief && !hasPDF){
   const tools=document.createElement('div');tools.className='question-tools';brief.querySelector('summary').after(tools);
   const marker=questionMarker(tools,JSON.stringify(['paper',state.user.id,id,a.version]),toast);
   brief.querySelectorAll('.instructions,.published-question p').forEach((el,i)=>marker.attachText(el,'text-'+i));
   const originalImages=a.questionFiles.filter(id=>state.files.get(id)?.mime.startsWith('image/'));
   const slicedFiles=new Set();
   for(const img of brief.querySelectorAll('.slice-stack .slice-image img')){
     const file=decodeURIComponent(new URL(img.src).pathname.split('/').pop()),previous=originalImages.indexOf(file);
     slicedFiles.add(file);marker.attachPage(img.parentElement,previous>=0?'image-'+previous:file+':1');
   }
   const images=originalImages.filter(id=>!slicedFiles.has(id));
   if(images.length){
     const gallery=document.createElement('div');gallery.className='result-original';tools.after(gallery);
     gallery.innerHTML=images.map((id,i)=>`<img loading="lazy" src="/api/homework/files/${encodeURIComponent(id)}" alt="题纸第 ${i+1} 张">`).join('');
     for(const [i,img] of [...gallery.querySelectorAll('img')].entries()){
       const wrap=document.createElement('div');wrap.className='mark-image';img.before(wrap);wrap.append(img);
       marker.attachPage(wrap,'image-'+originalImages.indexOf(images[i]));
     }
   }
 }
 const referenceQuestions=(a.questions||[]).filter(q=>q.prompt?.trim()||q.paperLocation||q.questionImages?.length);
 if(referenceQuestions.length){
   const reading=$('.assignment-reading'), shelf=document.createElement('details');
   const study=studyControls({api,toast,user:state.user,assignmentId:a.id,version:a.version});
   shelf.className='study-paper-refs';shelf.innerHTML='<summary>按题号收藏</summary>';
   for(const q of referenceQuestions){
     const row=document.createElement('div');row.textContent='第 '+q.id+' 题';
     study.mount(row,q,false);shelf.append(row);
   }
   reading.prepend(shelf);
   const old=state.viewCleanup;state.viewCleanup=()=>{study.destroy();old?.();};
 }
 const form=$('#submit-form'),textArea=$('[name=answer]',form),status=$('#draft-status'),pageSummary=$('#page-summary'),mobileSummary=$('#mobile-page-summary'),mobileStatus=$('#mobile-save-status');
 let submitted=false,autosave,dirty=Boolean(useCache),writing=Promise.resolve(),localSaved=true,revision=0;
 const widget=uploadWidget($('#student-upload'),'submission',initialFiles,changed);
 let desk;
 if(!useDesk && !locked && writingQuestions.length){
   const tools=document.createElement('div');tools.className='studio-actions';
   const select=document.createElement('select');select.setAttribute('aria-label','选择手写题号');
   for(const q of writingQuestions)select.add(new Option('第 '+q.id+' 题',q.id));
   if(writingQuestions.length>1)tools.append(select);
   const trigger=document.createElement('button');trigger.type='button';trigger.className='primary';trigger.textContent='进入手写作答';
   tools.append(trigger);const download=$('.assignment-reading a[data-paper-download]');if(download)tools.append(download);
   $('.submit-paper .paper-view-switch,.submit-paper .submission-layout').before(tools);
   const holder=document.createElement('div');holder.hidden=true;tools.after(holder);
   let ink,activeQuestion;const previous=state.viewCleanup;
   state.viewCleanup=()=>{ink?.destroy();previous?.();};
   trigger.onclick=async()=>{
     const q=paperQuestions.get(select.value);
     if(!q)return;
     if(activeQuestion===q.id && ink){ink.open();return;}
     trigger.disabled=true;
     try{
       ink?.destroy();ink=null;const host=document.createElement('div');holder.replaceChildren(host);
       const fileId=q.paperLocation?.fileId||a.mainQuestionFile||a.questionFiles.find(id=>state.files.get(id)?.mime==='application/pdf');
       const reference=()=>{
         const area=document.createElement('div');area.className='question-paper';
         const images=q.questionImages?.length?q.questionImages:!fileId?a.questionFiles.filter(i=>state.files.get(i)?.mime?.startsWith('image/')):[];
         area.innerHTML='<p>'+h(q.prompt||a.instructions||'')+'</p>'+questionSlices(images,'原题');
         return area;
       };
       const {mountInk}=await import('./ink.js');
       const next=await mountInk(host,{api,put,post,userId:state.user.id,scope:{assignmentId:id,questionId:q.id},reference,trigger,
         questionLabel:'第 '+q.id+' 题',questionChoices:writingQuestions.map(q=>({id:q.id,label:'第 '+q.id+' 题 · 手写作答'})),
         changeQuestion:id=>{select.value=id;trigger.click();},mountReference:!q.questionImages?.length && fileId?panel=>{
           const el=document.createElement('div');panel.append(el);return mountPDFReader(el,{fileId,title:a.title,initialPage:q.paperLocation?.page||1});
         }:null,onExport:async file=>{widget.append(file);toast('手写 PDF 已加入本份作答');}});
       if(!holder.isConnected){next.destroy();return;}ink=next;activeQuestion=q.id;ink.open();
     }catch(error){toast(error.message);}finally{trigger.disabled=false;}
   };
 }

 const snapshot=()=>({assignmentId:id,paperVersion:a.paper?.version||a.version,text:textArea.value,files:[...widget.ids()],clientId});
 function cache(){try{localStorage.setItem(cacheKey,JSON.stringify({...snapshot(),updatedAt:Date.now()}));localSaved=true;}catch{localSaved=false;}}
 function setStatus(message){status.textContent=message;mobileStatus.textContent=message;}
 function summary(){const pages=widget.ids().reduce((n,x)=>n+(state.files.get(x)?.pages||0),0);pageSummary.textContent=pages?`已添加 ${pages} 页${textArea.value.trim()?'，另有文字答案':''}`:textArea.value.trim()?'已填写文字答案':'待添加作答';mobileSummary.textContent=pageSummary.textContent+(widget.pending()?` · ${widget.pending()} 个待重试`:'');}
 function changed(){dirty=true;revision++;form.elements.submissionChecked.checked=false;cache();summary();setStatus(widget.busy()?'正在添加附件…':widget.pending()?'部分文件未添加，请重试或选择不添加。':'有更改，正在保存草稿…');clearTimeout(autosave);if(!widget.busy())autosave=setTimeout(()=>{if(!submitted)save(true).catch(e=>{setStatus(e.message+(localSaved?' 当前内容已在此页面暂存。':' 请暂时不要关闭页面。'));if(e.retryable&&form.isConnected)autosave=setTimeout(online,3000);});},1000);}
 function save(isDraft){
  if(widget.busy())return Promise.reject(Error('附件仍在上传，请稍等。已经添加的页面会保留。'));
  if(!isDraft&&widget.pending())return Promise.reject(Error('还有文件未添加。请重试，或选择不添加后再提交。'));
  const body={...snapshot(),draft:isDraft,writingDesk:Boolean(desk)},captured=revision;
  writing=writing.catch(()=>{}).then(()=>post('submissions',body)).then(value=>{if(captured===revision)dirty=false;if(form.isConnected&&isDraft&&captured===revision)setStatus(widget.pending()?'已添加的作答已保存，仍有文件待重试。':'草稿已保存 · 尚未提交 · '+date(new Date()));return value;});return writing;
 }
 function beforeUnload(e){if(dirty&&!submitted)cache();if(widget.busy()||widget.pending()||dirty){e.preventDefault();e.returnValue='';}}
 const online=()=>{clearTimeout(autosave);let attempts=0;const retry=async()=>{if(!form.isConnected||!dirty||submitted)return;try{await save(true);}catch(e){setStatus(e.message+(localSaved?' 当前内容已在此页面暂存。':' 请暂时不要关闭页面。'));if(e.retryable&&form.isConnected)autosave=setTimeout(retry,Math.min(5000,1500*++attempts));}};autosave=setTimeout(retry,300);};
 window.addEventListener('beforeunload',beforeUnload);window.addEventListener('online',online);
 const disposal=state.viewCleanup;state.viewCleanup=()=>{disposal?.();clearTimeout(autosave);window.removeEventListener('beforeunload',beforeUnload);window.removeEventListener('online',online);if(!submitted&&dirty){cache();if(!widget.busy())state.studentExitSave=save(true).then(()=>true,()=>false);}};
 textArea.addEventListener('input',changed);summary();setStatus(status.textContent);if(dirty){cache();online();}
 $$('[data-mode]',form).forEach(b=>b.onclick=()=>{$$('[data-mode]',form).forEach(x=>x.setAttribute('aria-pressed',x===b));if(b.dataset.mode==='text'){$('#typed-answer').open=true;textArea.focus();}else if(b.dataset.mode==='pdf'){const input=$('.upload input',form);input.accept='application/pdf';input.click();input.accept='image/jpeg,image/png,image/webp,application/pdf';}else $('.camera-input',form).click();});
 click('#save-draft',async()=>{clearTimeout(autosave);await save(true);toast('草稿已保存，稍后可以继续');});
 formHandler(form,async()=>{if(locked)throw Error('请联系老师开放提交');clearTimeout(autosave);const controls=$$('input,textarea,button',form).map(el=>({el,disabled:el.disabled}));controls.forEach(({el})=>el.disabled=true);try{await desk?.sync();const {submission}=await save(false);state.justSubmitted=submission.id;submitted=true;localStorage.removeItem(cacheKey);sessionStorage.removeItem(cacheKey);toast('提交成功，原件已保存');if(form.isConnected)go('result/'+submission.id);}finally{controls.forEach(({el,disabled})=>el.disabled=disabled);}});
 if(hasPDF){const paper=$('.submit-paper'),paneScroll={reading:0,answer:0};let readingAnchors=[];const switchPane=value=>{if(value===paper.dataset.mobilePane)return;paneScroll[paper.dataset.mobilePane]=main.scrollTop;if(paper.dataset.mobilePane==='reading')readingAnchors=$$('.assignment-reading .pdf-preview').map(el=>{const reader=pdfTasks.get(el);return {reader,position:reader?.position()};});paper.dataset.mobilePane=value;if(value==='reading')for(const x of readingAnchors)if(x.reader&&x.position)x.reader.setZoom(x.position.zoom,x.position);$$('[data-paper-pane]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.paperPane===value));main.scrollTo({top:paneScroll[value]||0,behavior:'instant'});if(value==='answer'){const heading=paper.querySelector('.submission-compose h2');heading.tabIndex=-1;heading.focus({preventScroll:true});if(heading.getBoundingClientRect().top>main.getBoundingClientRect().bottom-72)heading.scrollIntoView({block:'center',behavior:'instant'});}else paper.querySelector('[data-paper-pane=reading]').focus({preventScroll:true});};$$('[data-paper-pane]').forEach(b=>b.onclick=()=>switchPane(b.dataset.paperPane));$('[data-open-answer]').onclick=()=>switchPane('answer');const divider=$('.reader-divider'),layout=$('.submission-layout');let ratio=62;const resize=value=>{ratio=Math.min(72,Math.max(45,value));layout.style.setProperty('--reading-width',ratio+'%');divider.setAttribute('aria-valuenow',Math.round(ratio));};divider.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();resize(ratio+(e.key==='ArrowRight'?2:-2));}};divider.onpointerdown=e=>{divider.setPointerCapture(e.pointerId);divider.dataset.dragging='true';};divider.onpointermove=e=>{if(divider.dataset.dragging==='true'){const rect=layout.getBoundingClientRect();resize((e.clientX-rect.left)/rect.width*100);}};divider.onpointerup=divider.onpointercancel=()=>delete divider.dataset.dragging;}
 if(useDesk&&uploadWritingModule){
   desk=uploadWritingModule.mountUploadWriting({main,a,qs:writingQuestions,state,api,put,post,go,h,clientId,form,widget,changed,toast});
   const old=state.viewCleanup;state.viewCleanup=()=>{desk.destroy();old?.();};
 }else{bindPreviews();bindPaperSurface();}
}

function submissionRows(rows) {
  return rows
    .map((s) => {
      const a = state.assignments.find((a) => a.id === s.assignmentId) || {title:s.assignmentTitle,course:s.assignmentCourse};
      return `<article class="assignment-row"><div><h2>${h(s.studentName || a?.title || "作业提交")}</h2><div class="meta"><span>${h(a?.course || "作业")}</span><span>${h(s.studentName ? a?.title : "提交于 " + date(s.submittedAt))}</span><span>${s.studentName ? date(s.submittedAt) : "评分标准 v" + s.version}</span></div></div><div class="actions">${badge(s.status)}${link((state.user.role === "teacher" ? "review/" : "result/") + s.id + (embeddedContext.guideClassId?"/class/"+encodeURIComponent(embeddedContext.guideClassId):""), state.user.role === "teacher" ? "复核分数" : "查看成绩", "primary")}</div></article>`;
    })
    .join("");
}
const deskQueueLabels={grading:'待批阅',requests:'待复核'};
async function deskReviews(queue,version){
  const {submissions}=await api('desk-task/'+queue);
  if(version!==state.routeVersion)return;
  const label=deskQueueLabels[queue];
  const rows=submissions.map(s=>`<article class="assignment-row"><div><h2>${h(s.name)}</h2><div class="meta"><span>${h(s.title)}</span><span>${h(date(s.submittedAt))}</span></div></div>${link('review/'+encodeURIComponent(s.id)+'/from-'+queue,queue==='requests'?'复核成绩':'批阅作答','primary')}</article>`).join('');
  main.innerHTML=`<section class="paper">${head('',label+'的提交','',deskReturnLink||link('reviews','全部批阅'))}<div data-work-scroll>${rows||empty('当前没有'+label+'的提交','')}</div></section>`;
}
function reviews(assignmentId) {
  const teacher = state.user.role === "teacher";
  let rows = state.submissions.filter((s) => s.status !== "draft");
  if(teacher && assignmentId==='published'){
    const publishedIds=new Set(rows.filter(s=>s.status==='published'&&s.publishedGrade).map(s=>s.assignmentId));
    const works=state.assignments.filter(a=>publishedIds.has(a.id)).sort((a,b)=>String(b.dueAt||b.createdAt||'').localeCompare(String(a.dueAt||a.createdAt||'')));
    const requested=embedded&&embeddedContext.historyClassId;
    const current=requested&&state.classes.find(c=>discussionClassKey(c.id)===discussionClassKey(requested));
    const classes=state.classes.filter(c=>c===current||works.some(a=>a.classIds.includes(c.id)));
    const scope=viewMemory('review-history:'+state.user.id);
    const options=classes.map(c=>'<option value="'+h(c.id)+'">'+h(c.name)+'</option>').join('');
    main.innerHTML=`<section class="paper">${head('','已出分作业','',embedded?'':link('reviews','待处理'))}${classes.length>1||current?'<label class="roster-class-label">班级 <select id="review-history-class"><option value="">全部班级</option>'+options+'</select></label>':''}<div id="review-history-list" data-work-scroll></div></section>`;
    const select=$('#review-history-class');
    if(select&&current){select.value=current.id;scope.set({class:current.id,listTop:0});}
    else if(select&&classes.some(c=>c.id===scope.get('class','')))select.value=scope.get('class','');
    if(embedded)embeddedContext.placeClassControl?.(select);
    function draw(){
      const classId=select?.value||'';
      const visible=works.filter(a=>!classId||a.classIds.includes(classId));
      $('#review-history-list').innerHTML=visible.length?visible.map(a=>{
        const route='overview/'+encodeURIComponent(a.id)+'/all/'+(classId?encodeURIComponent(classId):'all-classes')+'/published';
        return `<article class="assignment-row"><div><h2>${link(route,h(a.title),'task-name')}</h2><div class="meta">${h(a.course||'')}</div></div>${link(route,'查看学生')}</article>`;
      }).join(''):empty('暂无已出分作业','');
    }
    if(select)select.onchange=()=>{scope.set({class:select.value});draw();};
    draw();
    const list=$('#review-history-list');
    let scrollHost=embedded?list:main;
    while(!embedded && scrollHost!==document.body && !(scrollHost.scrollHeight>scrollHost.clientHeight&&/(auto|scroll)/.test(getComputedStyle(scrollHost).overflowY)))scrollHost=scrollHost.parentElement;
    if(scrollHost===document.body)scrollHost=document.scrollingElement;
    list.addEventListener('click',event=>{if(event.target.closest('a'))scope.set({listTop:scrollHost.scrollTop});});
    if(select)select.addEventListener('change',()=>{scrollHost.scrollTop=0;scope.set({listTop:0});});
    state.restoreView=()=>{scrollHost.scrollTop=scope.get('listTop',0);};
    return;
  }
  if (assignmentId) rows = rows.filter((s) => s.assignmentId === assignmentId);
  if(teacher)rows=rows.filter(s=>s.status==="needs_review"||s.requested||s.reviewRequests?.some(r=>r.status==="open"));
  rows.sort(
    (a, b) =>
      (a.status === "needs_review" ? -1 : 1) -
      (b.status === "needs_review" ? -1 : 1),
  );
  main.innerHTML = `<section class="paper">${head(teacher ? "REVIEW / 教师复核" : "SUBMISSIONS / 我的记录", teacher ? (embeddedContext.guideClassName?h(embeddedContext.guideClassName)+" · 批阅与复核":"作业批阅") : "提交记录", teacher ? "核对初评分，也可以直接改分后发布。" : "每次提交都会保留。成绩发布后，可在这里查看成绩。", teacher?link("reviews/published","已出分作业"):link("assignments","返回作业列表"))}<div ${teacher?"data-work-scroll":""}>${rows.length ? submissionRows(rows) : empty(teacher ? "暂无待复核作业" : "还没有提交记录", teacher ? "需要人工评分的作答会显示在这里。" : "完成一份作业后，你的提交记录会出现在这里。")}</div></section>`;
}
async function resultPage(id,focusId,receipt) {
 const version=state.routeVersion,{submission:s}=receipt || await api('submissions/'+id+'?receipt=1');
 if(s.publishedGrade&&s.publishedGrade.maxPoints==null)s.publishedGrade.maxPoints=(s.publishedGrade.questions||[]).reduce((n,q)=>n+Number(q.maxPoints||0),0);
 s.files||=[];s.reviewRequests||=[];
 const a=state.assignments.find(x=>x.id===s.assignmentId)||s.assignment||{title:'作业提交'};
 await metadata(s.files);if(version!==state.routeVersion)return;
 const g=s.publishedGrade;
 const retryThis=state.user.role==='student' && (s.canRetryZero ?? (assignmentState(a,state.submissions).zeroRetryOf===s.id));
 const retryLink=retryThis?link('submit/'+s.assignmentId,'重新作答','primary'):'';
 if((a.offline||a.format==='score')&&!s.offlineEvidence&&!s.offlineMakeup&&!s.frqFeedback?.length){
  const total=g?.total??null,max=Number(g?.maxPoints??0),rate=total!==null&&max?Math.round(total/max*1000)/10:null;
  main.innerHTML=`<section class="paper result-paper">${head('', a.title, '', link('grades','成绩档案'))}<div class="result-score"><span class="grade-current">当前得分</span><strong>${total??'—'}<small>/${max}</small></strong>${rate!=null?`<span>${rate}%</span>`:''}</div>${receiptEvidence({...s,assignment:a})}<p class="hint">线下成绩，由老师录入。这份作业没有在线作答、附件或错题订正。</p><dl class="score-facts"><div><dt>成绩来源</dt><dd>教师线下录入</dd></div><div><dt>满分</dt><dd>${max}</dd></div><div><dt>公布时间</dt><dd>${g?.publishedAt?date(g.publishedAt):'—'}</dd></div></dl><div class="actions">${retryLink}${link('grades','返回我的成绩')}${link('assignments','返回作业列表','secondary')}</div></section>`;
  showFeedback(main,s);
  return;
 }
 const snapshots=new Map((s.questions||[]).map(q=>[String(q.id),q]));
 const recap=viewMemory('assignment-recap:'+state.user.id+':'+id);
 const first=g?.questions.find(q=>q.score!=null&&q.score<q.maxPoints)||g?.questions[0];
 const opened=new Set(recap.get('opened',first?[String(first.id)]:[]));
 if(focusId)opened.add(String(focusId));
 const hasLoss=q=>q.score!=null&&q.score<q.maxPoints;
 function recapQuestion(row,index){
   const q=snapshots.get(String(row.id)),images=q?.questionImages||[],choice=s.choices?.[row.id],response=s.responses?.[row.id];
   const picked=choice||row.selectedOptions?.join('、');
   const answer=q?.correctOptions?.join('、')||(s.offlineEvidence?'待核对':'');
   const options=(q?.options||[]).filter(o=>o.text);
   const hasOriginal=q?.prompt||images.length||options.length;
   const label=q?.knowledge||(!images.length?q?.prompt?.slice(0,85):'');
   const appeal=(s.reviewRequests||[]).some(r=>r.questionId===row.id&&r.status==='open')?'<p class="status-line">已申请复核，当前成绩会保留到老师处理完成。</p>':`<form data-appeal="${h(row.id)}" class="stack">${area('需要老师核对什么','reason','','required maxlength="1500" placeholder="说明需要核对的步骤…"')}<p class="form-error" role="alert"></p><button class="secondary" type="submit">申请复核</button></form>`;
   return `<details class="result-question recap-question" id="recap-question-${index+1}" data-review-id="${h(row.id)}" data-loss="${hasLoss(row)}" data-correct="${row.score>=row.maxPoints}" ${opened.has(String(row.id))?'open':''}>
    <summary><span class="recap-number">第 ${index+1} 题</span>${label?`<span class="recap-label">${h(label)}</span>`:''}${resultBadge({...row,choice:q?.type==='choice',unanswered:q?.type==='choice'&&!picked})}</summary>
    <div class="question-detail recap-detail">
     ${hasOriginal?`<div class="recap-paper"><div class="recap-paper-head"><strong>原题</strong><div class="recap-toolbar"><div data-recap-mark></div>${images.length?'<button type="button" data-recap-zoom aria-pressed="false">放大</button>':''}</div></div>
      <div class="result-original">${q?.prompt?`<p class="instructions">${h(q.prompt)}</p>`:''}${images.map((file,i)=>`<img loading="lazy" decoding="async" src="/api/homework/files/${encodeURIComponent(file)}" alt="第 ${index+1} 题原题片段 ${i+1}，共 ${images.length} 个">`).join('')}${!images.length?options.map(o=>`<p>${h(o.label)}. ${h(o.text)}</p>`).join(''):''}</div></div>`:''}
     ${q?.type==='choice'?`<div class="recap-answers"><div><span>我的作答</span><strong>${h(picked||'未作答')}</strong></div>${answer?`<div><span>参考答案</span><strong>${h(answer)}</strong></div>`:''}</div>`:''}
     ${response?`<div class="original-response"><strong>我的作答</strong>${response.text?`<p class="instructions">${h(response.text)}</p>`:''}${fileMarkup(response.files||[])}</div>`:''}
     ${s.offlineEvidence&&q?.type==='short'?`<div class="recap-feedback"><strong>参考答案</strong><p class="instructions">${h(q.referenceAnswer||'待核对')}</p>${!response?.text&&!response?.files?.length?'<p class="hint">原表未提供作答原文。</p>':''}</div>`:''}
     ${s.offlineEvidence&&row.pointResults?.length?`<div class="recap-feedback"><strong>原卷分项得分</strong><p>${row.pointResults.map(p=>`(${h(p.id)}) ${h(p.earned)} / ${h(p.maxPoints)}`).join(' · ')}</p></div>`:''}
     ${row.feedback?`<div class="recap-feedback"><strong>教师反馈</strong><p class="instructions">${h(row.feedback)}</p></div>`:''}
     <div class="recap-actions"><div data-recap-lesson></div><div data-recap-study></div>${row.evidence?`<button type="button" class="text-button" data-recap-evidence aria-expanded="false" aria-controls="recap-evidence-${index+1}">历史作答依据</button>`:''}<button type="button" class="text-button" data-recap-appeal>申请复核</button>
     <dialog class="ui-decision recap-appeal-dialog" aria-label="申请评分复核"><div><button type="button" data-close-recap-appeal>关闭</button>${appeal}</div></dialog>
     ${s.historyQuestions?.includes(String(row.id))?link('mistakes/'+s.assignmentId+'/'+encodeURIComponent(row.id)+'/history/'+encodeURIComponent(s.id),'订正记录','text-button'):''}${hasLoss(row)?link('mistakes/'+s.assignmentId+'/'+encodeURIComponent(row.id),'去订正','primary'):''}</div>
     ${row.evidence?`<p class="instructions recap-evidence" id="recap-evidence-${index+1}" hidden>${h(row.evidence)}</p>`:''}
    </div></details>`;
 }
 const types=questionTotals(g,s.questions||[]),uncertain=s.status==='needs_review',interrupted=s.status==='failed';
 const attachedPages=s.files.reduce((n,id)=>n+(state.files.get(id)?.pages||0),0);
 const statusTitle=interrupted?'批阅暂时中断':s.status==='returned'?'需要补充作答':uncertain?'等待老师确认':s.status==='grading'?'正在后台批阅':'作业已提交';
 const steps=`<ol class="grading-steps"><li class="complete"><span></span><div><strong>已保存原件</strong><p>提交编号 ${h(s.id.slice(0,12).toUpperCase())}</p></div></li><li class="${s.status==='grading'?'current':''}"><span></span><div><strong>${interrupted?'批阅暂时中断':s.status==='returned'?'需要补充作答':uncertain?'待教师复核':s.status==='grading'?'正在后台批阅':'排队等待批阅'}</strong><p>${interrupted?'作答已安全保存，等待老师重试或直接复核；无需重复交卷。':s.status==='returned'?h(s.returnedReason):uncertain?'老师核对后，成绩会显示在这里。':'可以关闭页面，任务会继续保留。'}</p></div></li><li><span></span><div><strong>成绩与错题自动归档</strong><p>结果返回后，在“成绩”中随时查看。</p></div></li></ol>`;
 main.innerHTML=`<section class="paper result-paper">${head('',a.title,g?'':statusTitle,deskReturnLink||link('grades','成绩档案'))}<div class="submission-confirmation"><span class="receipt-check${state.justSubmitted===s.id?' freshly-saved':''}" aria-hidden="true">${icon("check")}</span><div><strong>${s.choices?'作答记录已保存':'作业已提交，原件已保存'}</strong><p>${date(s.submittedAt)} · ${attachedPages?attachedPages+" 页附件"+(s.text?" · 含文字作答":""):s.choices?(s.questions?.length||Object.keys(s.choices).length)+" 道题 · 在线作答":"文字作答"}</p></div><span class="receipt-id">编号 ${h(s.id.slice(0,8).toUpperCase())}</span></div><div class="result-layout"><section class="result-main">${g?`<div class="result-score"><span class="grade-current">当前得分</span><strong>${g.total??'—'}<small>/${g.maxPoints}</small></strong><span>${g.total==null?'留空，不计均分':Math.round(g.total/g.maxPoints*1000)/10+'%'}</span>${g.manualTotal?'<p class="hint">总分由教师调整；逐题分数保留原复核结果。</p>':''}</div>${types.choice.max&&types.short.max?`<div class="score-breakdown">${types.choice.max?`<span>选择题 <strong>${types.choice.score}/${types.choice.max}</strong></span>`:''}${types.short.max?`<span>简答题 <strong>${types.short.score}/${types.short.max}</strong></span>`:''}</div>`:''}${s.status!=='published'?'<p class="status-line">此前成绩保留；新一轮批阅或复核完成后会更新。</p>':''}<div class="section-head"><h2>作业回顾</h2><span class="hint">${g.questions.filter(hasLoss).length} 道失分题</span></div><div class="filter-tabs" role="group" aria-label="题目筛选"><button data-question-filter="wrong" aria-pressed="true">失分题</button><button data-question-filter="all" aria-pressed="false">全部题目</button><button type="button" data-review-toggle aria-controls="question-results">全部收起</button></div><nav class="recap-directory" aria-label="题目导航"><div>${g.questions.map((q,index)=>`<button type="button" data-recap-jump="${index+1}" data-tone="${q.score>=q.maxPoints?'good':hasLoss(q)?'loss':'pending'}" aria-label="定位第 ${index+1} 题">${index+1}</button>`).join('')}</div></nav><div data-review-paper></div><div id="question-results" class="recap-list" tabindex="0" aria-label="逐题回顾">${g.questions.map(recapQuestion).join('')}</div><p id="all-correct" class="empty-inline" hidden>这次没有失分题。你可以切换到全部题目查看得分。</p>${g.teacherNote?`<p class="instructions">${h(g.teacherNote)}</p>`:''}<p class="hint">${g.source==='automatic'?'自动批阅':'教师已确认'} · ${date(g.publishedAt)}${g.answerVersion!=null?' · 答案 v'+g.answerVersion:''}</p><div class="task-action-row">${link('mistakes','查看错题集','primary')}<a class="paper-download" href="/api/homework/submissions/${s.id}/pdf?kind=grade" download>${downloadLabel('下载批改 PDF')}</a></div>`:steps+`<div class="actions">${link('assignments','返回作业列表','primary')}${s.status==='returned'?link('submit/'+s.assignmentId,'补充作业'):''}</div>`}</section><aside class="submission-receipt"><h2>题纸与作答</h2><div class="task-action-row receipt-tools">${s.paper?.questionFiles?.length?link('paper/'+s.id,'查看本次作业题纸','document-link'):''}${paperDownload('receipt',s.id)}</div><p class="meta">${date(s.submittedAt)}${s.late?' · 迟交':''}</p><div class="file-list">${fileMarkup(s.files)}</div><section><h3>文字作答</h3><p class="instructions">${h(s.text||'本次作答见附件。')}</p></section><div class="task-action-row receipt-tools"><a class="paper-download" href="/api/homework/submissions/${s.id}/pdf" download>${downloadLabel('导出我的作答 PDF')}</a>${retryLink||((s.status==='returned'||(!a.offline&&a.format!=='score'&&!a.makeupMode&&a.allowResubmit===true&&(!a.dueAt||Date.parse(a.dueAt)>Date.now()||a.allowLate)))?link('submit/'+s.assignmentId,'补充或重新提交','document-link'):'')}</div>${s.gradeHistory?.length?`<details class="grade-revisions"><summary>历次成绩版本</summary>${s.gradeHistory.map(v=>`<p>${date(v.publishedAt)} · ${v.total??'留空'}/${v.maxPoints}${v.answerVersion!=null?' · 答案 v'+v.answerVersion:''}</p>`).join('')}</details>`:''}</aside></div></section>`;
 if(g){
  const wrong=g.questions?.filter(hasLoss)||[];
  const score=main.querySelector('.result-score');
  if(score){
    if(g.total!=null&&g.maxPoints>0)score.insertAdjacentHTML('beforeend',scoreBadge(g.total/g.maxPoints*100,a.course));
    const status=document.createElement('div');status.className='recap-score-actions';
    const summary=document.createElement('span');summary.textContent=wrong.length+' 道失分题';
    status.append(summary);
    if(wrong.length)status.insertAdjacentHTML('beforeend',link('mistakes/'+encodeURIComponent(s.assignmentId)+'/'+encodeURIComponent(wrong[0].id),'去订正','primary'));
    else if(s.frqFeedback?.length){
      const button=document.createElement('button');button.type='button';button.className='primary';button.textContent='查看老师批注';
      button.onclick=()=>{
        const feedback=main.querySelector('.frq-feedback,[data-frq-feedback]');
        feedback?.scrollIntoView({block:'nearest'});
      };
      status.append(button);
    }
    score.after(status);
  }
 }
 if(g&&!s.offlineEvidence){
  const receipt=main.querySelector('.submission-receipt'),confirmation=main.querySelector('.submission-confirmation');
  if(receipt&&confirmation){
    const folded=document.createElement('details');
    folded.className='recap-receipt';
    folded.innerHTML='<summary>提交回执与原件</summary>';
    receipt.before(folded);folded.append(confirmation,receipt);
  }
 }
 if(s.offlineEvidence){
  main.querySelector('.submission-receipt')?.remove();
  main.querySelector('.result-layout').style.gridTemplateColumns='minmax(0,1fr)';
  main.querySelector('.submission-confirmation')?.remove();
  const src=document.createElement('p');src.className='hint';
  src.textContent='线下作答 · 原卷 '+s.offlineEvidence.total+' / '+s.offlineEvidence.maxPoints;
  main.querySelector('.result-score')?.after(src);
 }
 if(s.frqFeedback?.length){
   const qs=s.frqFeedback.map(q=>({...q,number:(s.questions||[]).findIndex(item=>String(item.id)===q.id)+1||q.id}));
   const bind=(host,initial,caption)=>{
     if(!host)return;
     const b=document.createElement('button');b.type='button';b.className='frq-entry';b.textContent=caption;b.dataset.frqReader=initial||'all';
     b.onclick=async()=>{const {openFrqFeedback}=await import('./frq-feedback.js');if(b.isConnected)openFrqFeedback({submissionId:s.id,questions:qs,initial,api,trigger:b});};
     host.after(b);
   };
   bind(main.querySelector('.result-score')||main.querySelector('.submission-confirmation')||main.querySelector('.result-paper header'),null,'查看老师批注 · '+qs.reduce((n,q)=>n+q.count,0)+' 处');
   for(const el of main.querySelectorAll('[data-review-id]')){
     const q=qs.find(v=>v.id===el.dataset.reviewId);
     if(q)bind(el.querySelector('summary'),q.id,'本题评语 · '+q.count+' 处');
   }
 }
 if(g)showFeedback(main,s);
 if(g)main.querySelector('.result-score')?.insertAdjacentHTML('afterend',receiptEvidence({...s,assignment:a})+receiptActions(s.correctionSummary,a.id,link));
 if(g){
  const receipt=main.querySelector('.submission-confirmation');
  const action=main.querySelector('.receipt-next')||main.querySelector('.receipt-evidence')||main.querySelector('.result-score');
  if(receipt && action)action.after(receipt);
 }
 if(g&&state.user.role==='student'&&s.correctionSummary?.open){
  const host=main.querySelector('.receipt-next');
  const blocked=correctionBlockReason(state.user,a.correctionDueAt);
  if(host && (a.correctionDueAt||blocked)){
   const notice=document.createElement('span');notice.className='hint';notice.textContent=[blocked,correctionDeadlineLabel(a.correctionDueAt)].filter(Boolean).join(' · ');host.append(notice);
  }
  if(host&&!blocked){
   const upload=document.createElement('button');upload.type='button';upload.className='secondary';upload.textContent='整份作业订正';host.append(upload);
   upload.onclick=async()=>{
    const {openBooks}=await import('./correction-books.js');
    if(upload.isConnected)openBooks({ctx:{main,h,api,post,state},assignmentId:a.id});
   };
  }
 }
 if(g&&state.user.role==='student')flaggedBookmarks(main.querySelector('.result-score'),{api,source:'assignment',assignmentId:a.id,version:s.version||1,items:s.flaggedCorrect});
 if(focusId){const target=[...main.querySelectorAll('[data-review-id]')].find(row=>row.dataset.reviewId===String(focusId));if(target){target.open=true;requestAnimationFrame(()=>{if(target.isConnected)target.scrollIntoView({block:'nearest'})});}}
 if(state.justSubmitted===s.id)delete state.justSubmitted;
 if(g){
  const [{studyControls},{mountLessonLinks}]=await Promise.all([import('./study-workflow.js'),import('./lesson-panel.js')]);
  if(version!==state.routeVersion)return;
  const classes=(state.classes||[]).filter(c=>(a.classIds||[]).some(id=>discussionClassKey(id)===discussionClassKey(c.id)));
  const study=studyControls({api,toast,user:state.user,assignmentId:a.id,version:s.version||a.version,classes});
  const lessons=mountLessonLinks(main,api);
  $$('.result-question').forEach((row,i)=>{const q=g.questions[i];if(!q)return;
    lessons.mount(row.querySelector('[data-recap-lesson]'),snapshots.get(String(q.id)),{number:i+1,course:a.course,libraryUnit:a.libraryUnit});
    const source=row.querySelector('.result-original'),tools=row.querySelector('[data-recap-mark]');
    if(source){
      const marker=questionMarker(tools,JSON.stringify(['assignment',state.user.id,s.assignmentId,s.version,String(q.id)]),toast);
      marker.attachImages(source);
      source.querySelectorAll('p').forEach((el,i)=>marker.attachText(el,'text-'+i));
      const zoom=row.querySelector('[data-recap-zoom]');
      if(zoom)zoom.onclick=()=>{
        const on=source.classList.toggle('recap-zoomed');
        zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'适应宽度':'放大';
      };
    }
    study.mount(row.querySelector('[data-recap-study]'),q,true);
  });
  $$('[data-recap-evidence]').forEach(button=>button.onclick=()=>{
    const evidence=document.getElementById(button.getAttribute('aria-controls'));
    evidence.hidden=!evidence.hidden;
    button.setAttribute('aria-expanded',String(!evidence.hidden));
  });
  $$('[data-recap-appeal]').forEach(button=>button.onclick=()=>{
    const dialog=button.closest('.recap-actions').querySelector('dialog');
    openWorkspaceDialog(dialog,button);
    dialog.querySelector('[data-close-recap-appeal]').onclick=()=>dialog.close();
  });
  const old=state.viewCleanup;state.viewCleanup=()=>{study.destroy();lessons.destroy();old?.();};

 }
 if(g){
  // Older paper assignments have one shared original instead of per-question slices.
  if(s.paper?.questionFiles?.length && g.questions.some(q=>!snapshots.get(String(q.id))?.questionImages?.length)){
    await metadata(s.paper.questionFiles);if(version!==state.routeVersion)return;
    const host=$('[data-review-paper]'),paper={...s.paper,originalSubmissionId:s.id,title:a.title,questions:[]};
    host.innerHTML=paperSurface(paper);
    const images=paper.questionFiles.filter(id=>state.files.get(id)?.mime.startsWith('image/'));
    if(images.length)host.insertAdjacentHTML('afterbegin','<div class="result-original">'+images.map((f,i)=>`<img loading="lazy" alt="题纸第 ${i+1} 张" src="/api/homework/files/${encodeURIComponent(f)}">`).join('')+'</div>');
    bindPaperSurface(host);
  }
  const toggle=$('[data-review-toggle]'),list=$('#question-results'),rows=$$('.result-question');
  const visible=()=>rows.filter(row=>!row.hidden);
  let lastOpened=JSON.stringify(recap.get('opened',[])),layoutFrame=0,scrollTimer=0,scrollDirty=false;
  function syncToggle(){
    const current=visible();toggle.hidden=!current.length;
    toggle.textContent=current.every(row=>row.open)?'全部收起':'全部展开';
    const opened=rows.filter(row=>row.open).map(row=>row.dataset.reviewId),key=JSON.stringify(opened);
    if(key!==lastOpened){recap.set({opened});lastOpened=key;}
  }
  toggle.onclick=()=>{const current=visible(),open=current.some(row=>!row.open);for(const row of current)row.open=open;syncToggle();};
  function scheduleToggle(){
    if(!layoutFrame)layoutFrame=requestAnimationFrame(()=>{layoutFrame=0;syncToggle();});
  }
  rows.forEach(row=>row.addEventListener('toggle',scheduleToggle));
  const filter=value=>{
    rows.forEach((row,index)=>{
      row.hidden=value==='wrong'&&row.dataset.loss!=='true';
      $('[data-recap-jump="'+(index+1)+'"]').hidden=row.hidden;
    });
    $('#all-correct').hidden=value!=='wrong'||g.questions.some(hasLoss);
    $$('[data-question-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.questionFilter===value)));
    recap.set({filter:value});syncToggle();
  };
  $$('[data-question-filter]').forEach(b=>b.onclick=()=>filter(b.dataset.questionFilter));filter(recap.get('filter','all'));
  $$('[data-recap-jump]').forEach(button=>button.onclick=()=>{
    const row=$('#recap-question-'+button.dataset.recapJump);
    row.open=true;row.querySelector('summary').focus({preventScroll:true});row.scrollIntoView({block:'nearest'});
  });
  list.scrollTop=recap.get('scrollTop',0);
  function flushScroll(){
    clearTimeout(scrollTimer);
    if(scrollDirty){recap.set({scrollTop:list.scrollTop});scrollDirty=false;}
  }
  function flushReview(){
    cancelAnimationFrame(layoutFrame);layoutFrame=0;syncToggle();flushScroll();
  }
  list.addEventListener('scroll',()=>{scrollDirty=true;clearTimeout(scrollTimer);scrollTimer=setTimeout(flushScroll,120);},{passive:true});
  window.addEventListener('pagehide',flushReview);
  const disposeReview=state.viewCleanup;
  state.viewCleanup=()=>{flushReview();window.removeEventListener('pagehide',flushReview);disposeReview?.();};
  $$('a[href^="#mistakes/"]',list).forEach(link=>link.addEventListener('click',()=>{
    recap.set({returnQuestion:link.closest('.result-question').id,documentScroll:window.scrollY});
  }));
  const returning=recap.get('returnQuestion','');
  if(returning){
    recap.set({returnQuestion:''});
    requestAnimationFrame(()=>{if(!list.isConnected)return;window.scrollTo(0,recap.get('documentScroll',0));document.getElementById(returning)?.querySelector('summary')?.focus({preventScroll:true});});
  }
  $$('[data-appeal]').forEach(form=>formHandler(form,async b=>{await post('submissions/'+s.id+'/review-request',{questionId:form.dataset.appeal,reason:b.reason});form.innerHTML='<p class="status-line">复核申请已保存，当前成绩保留。</p>';toast('已提交复核申请');}));
 }
 bindPreviews();
 if(['queued','grading','needs_review','failed'].includes(s.status)){
  const anchor=$('.result-paper'),fingerprint=submissionPollToken(s);
  const poll=async()=>{if(!anchor.isConnected)return;try{if(!document.hidden){const next=await readSubmissionStatus(api,id);if(!anchor.isConnected)return;if(next.revision!==fingerprint){await render(false);return;}}}catch{}if(anchor.isConnected)pollTimer=setTimeout(poll,10000);};pollTimer=setTimeout(poll,6000);
 }
}

async function reviewPage(id,source,opening=null,rosterRoute='') {
  const deskQueue=source?.startsWith('from-')?source.slice(5):null;
  const queueRoute=Object.hasOwn(deskQueueLabels,deskQueue)?'reviews/queue/'+deskQueue:null;
  const renderId = state.routeVersion;
  const focused=source?.startsWith('item-')||Boolean(rosterRoute);
  const [{submission:s,queue:focusedQueue,initialFeedback},pending]=await Promise.all([
    opening || api('submissions/'+encodeURIComponent(id)+(focused?'?view=review-focus':'')),queueRoute?api('desk-task/'+deskQueue):null
  ]);
  if(renderId!==state.routeVersion)return;
  s.files ||= [];
  s.rubricSnapshot ||= s.publishedGrade?.questionsSnapshot || [];
  const a = state.assignments.find((x) => x.id === s.assignmentId)||s.assignment,
    name = pending?.submissions.find(row=>row.id===id)?.name || s.studentName || state.submissions.find((x) => x.id === id)?.studentName || "学生";
  if(usesTotalOnlyEditor(a,s)){
    if(renderId!==state.routeVersion)return;
    const g=s.publishedGrade||{}, max=Number(g.maxPoints||a?.maxPoints||0);
    const personal=embedded && source==='profile' && s.studentId?.startsWith('bookself:');
    const returnLink=personal?'<a class="secondary" data-teacher-return href="#student/'+encodeURIComponent(s.studentId.slice(9))+'">返回学生档案</a>':embedded&&source==='matrix'?'<a class="secondary" data-teacher-return href="#analytics">返回成绩与学情</a>':link(rosterRoute||queueRoute||state.reviewReturn?.route||'overview/'+s.assignmentId,'返回成绩名单');
    const detailed=Boolean(g.questions?.length);
    const valid=Number.isFinite(max)&&max>0;
    main.innerHTML=`<section class="paper result-paper">${head('',a?.title||'线下成绩',name,returnLink)}
      <div class="result-score"><strong>${g.total??'—'}<small> / ${valid?max:'—'}</small></strong></div>
      ${(a?.offline||a?.format==='score')?'<button type="button" class="primary" data-open-question-entry>逐题录分</button>':''}
      ${detailed?'<details class="offline-score-edit"><summary>修改总分</summary>':'<p>原表仅记录总分。</p>'}
      ${valid?`<form id="offline-grade-form" class="stack"><label class="field"><span>线下分数</span><input name="score" type="number" inputmode="decimal" min="0" step="0.1" value="${g.total??''}"></label><p class="hint">留空表示待录分，0 分作为有效成绩。</p><button type="submit" class="primary">保存成绩</button></form>`:'<p class="hint">请先为这份作业设置有效满分。</p>'}${detailed?'</details><div data-work-scroll>'+offlineAnswers(s,h,{editable:true})+'</div>':''}</section>`;
    if(detailed){
      bindOfflineOriginals(main.querySelector('.offline-answers'));
      if(source?.startsWith('item-')){
        const mark=[...main.querySelectorAll('[data-edit-offline-question]')].find(b=>b.dataset.editOfflineQuestion===source.slice(5));
        const row=mark?.closest('details');if(row)row.open=true;
        mark?.closest('.oa-line')?.scrollIntoView({block:'center'});
      }
    }
    const frqs=s.rubricSnapshot.map((q,index)=>({id:String(q.id),number:index+1,type:q.type})).filter(q=>q.type==='short');
    if(frqs.length&&detailed){
      const {mountInlineFeedback}=await import('./frq-inline.js');
      if(renderId!==state.routeVersion)return;
      const strip=document.createElement('div');strip.className='fi-offline-bar';
      const picker=document.createElement('select');picker.setAttribute('aria-label','选择简答题');
      frqs.forEach(q=>picker.add(new Option('第 '+q.number+' 题',q.id)));
      const publish=document.createElement('button');publish.type='button';publish.textContent='发布批注';
      const host=document.createElement('section');host.className='fi-offline';
      main.querySelector('.result-score').after(strip,host);strip.append(picker,publish);
      const editor=mountInlineFeedback(host,{submission:s,userId:state.user.id,api,onChange:()=>{publish.disabled=!editor.hasChanges();}});
      publish.disabled=!editor.hasChanges();picker.onchange=()=>void editor.show(picker.value);
      publish.onclick=async()=>{editor.lock(true);publish.disabled=true;try{
        const feedbackDrafts=await editor.flush();await post('submissions/'+s.id+'/publish-feedback',{feedbackDrafts});toast('批注已发布');await render(false);
      }catch(e){toast(e.message);}finally{editor.lock(false);publish.disabled=!editor.hasChanges();}};
      state.viewCleanup=()=>editor.destroy();void editor.show(picker.value);
    }
    let scoreDialog;
    const entryButton=main.querySelector('[data-open-question-entry]');
    if(entryButton)entryButton.onclick=async()=>{
      entryButton.disabled=true;
      try{const {openOfflineQuestionEntry}=await import('./offline-question-entry.js');scoreDialog=await openOfflineQuestionEntry(main,{api,assignmentId:s.assignmentId,studentId:s.studentId,trigger:entryButton,onSaved:async()=>{toast('逐题成绩已保存');if(renderId===state.routeVersion)await render(false);},onError:e=>toast(e.message)});}catch(e){toast(e.message);}finally{entryButton.disabled=false;}
    };
    main.querySelectorAll('[data-edit-offline-question]').forEach((button,index)=>button.onclick=e=>{
      e.preventDefault();e.stopPropagation();
      const question=g.questions.find(q=>String(q.id)===button.dataset.editOfflineQuestion);
      const scrollRoot=embedded?button.closest('[data-work-scroll]'):document.scrollingElement,top=scrollRoot.scrollTop;
      scoreDialog=openScoreEntry(main,{title:name+' · 第 '+(index+1)+' 题',score:question.score,maxPoints:question.maxPoints,allowExtraCredit:true,trigger:button,
        onSave:({score})=>api('submissions/'+encodeURIComponent(s.id)+'/offline-question-score',{method:'PATCH',body:{questionId:String(question.id),score,revision:g.revision||1}}),
        onSaved:async()=>{toast('本题成绩已保存');await render(false);if(!main.isConnected)return;(embedded?main.querySelector('[data-work-scroll]'):document.scrollingElement).scrollTop=top;[...main.querySelectorAll('[data-edit-offline-question]')].find(b=>b.dataset.editOfflineQuestion===String(question.id))?.focus({preventScroll:true});},
        onError:e=>toast(e.message)});
    });
    const previousCleanup=state.viewCleanup;
    state.viewCleanup=()=>{scoreDialog?.close();previousCleanup?.();};
    const form=$('#offline-grade-form');
    if(form)formHandler(form,async ({score})=>{
      await api('submissions/'+encodeURIComponent(s.id)+'/offline-score',{method:'PATCH',body:{score,absent:score==='',revision:g.revision||1}});
      toast('成绩已保存');await render(false);
    });
    return;
  }
  // Original question slices fetch their images directly. Metadata is only needed for student uploads.
  // Inline FRQ feedback carries its own versioned file manifest; other question types use the gallery.
  const reviewFiles=s.rubricSnapshot.length && s.rubricSnapshot.every(q=>q.type==='short') ? [] :
    [...new Set([...s.files,...Object.values(s.responses||{}).flatMap(r=>r?.files||[])])];
  const [{mountReviewStudio}]=await Promise.all([import('./review-studio.js'),metadata(reviewFiles)]);
  if (renderId !== state.routeVersion) return;
  let queue=pending?.submissions||focusedQueue||state.submissions.filter(q=>q.assignmentId===s.assignmentId&&(q.status==='needs_review'||q.id===s.id));
  if(rosterRoute){
    const rosterId=decodeURIComponent(rosterRoute.split('/')[1]);
    const memory=viewMemory(state.user.id+':roster:'+rosterId);
    const visible=new Set(memory.get('reviewRoute','')===rosterRoute?memory.get('reviewIds',[]):[]);
    queue=queue.filter(row=>row.id===id||visible.has(row.id));
  }
  const guideQueue=embedded&&embeddedContext.guideClassId?'reviews/class/'+encodeURIComponent(embeddedContext.guideClassId):'';
  const reviewGo=route=>{
    if(route.startsWith('review/')){
      if(rosterRoute)route+='/roster/'+rosterRoute.slice('overview/'.length);
      else if(guideQueue)route+='/class/'+encodeURIComponent(embeddedContext.guideClassId);
      else if(queueRoute)route+='/from-'+deskQueue;
    }
    go(route);
  };
  state.viewCleanup=mountReviewStudio(main,{csrf:state.csrf,initialFeedback,initialQuestion:source?.startsWith('item-')?source.slice(5):undefined,returnToQueue:Boolean(guideQueue||rosterRoute||deskHome&&queueRoute),backRoute:guideQueue||rosterRoute||queueRoute|| (state.reviewReturn?.assignmentId===s.assignmentId?state.reviewReturn.route:state.gradeReturn?.submissionId===id?state.gradeReturn.route:'reviews'),submission:s,title:a?.title||'作业复核',name,files:reviewFiles.map(id=>state.files.get(id)).filter(Boolean),userId:state.user.id,queue,api,put,post,go:reviewGo,toast,reload:()=>render(false)});
}

async function devicePage() {
  const { device: d, settings: s } = await api("device");
  const chatSettings = await api("companion/settings");
  const cloud = s.execution === "cloud";
  const selected = cloud ? "deepseek" : s.provider;
  const status = d?.revoked ? "已暂停" : cloud && !s.hasApiKey ? "待填写 API Key" : d?.online ? d.busy ? "正在批改" : d.modelReady ? "已连接 · 可以批改" : "已连接 · 待配置模型" : "未连接 · 作业会继续排队";
  main.innerHTML = `<section class="paper">${head("", "批改设置", "选择批改方式，批改完成后自动发布成绩。")}
    <div class="device-grid"><section>
      <h2 class="device-title">${cloud ? "DeepSeek 云端" : "本机批改"}</h2>
      <p class="device-status" data-device-state="${d?.revoked?"paused":d?.online?"ready":"waiting"}" role="status"><span class="device-dot ${d?.online ? "online" : ""}"></span>${status}</p>
      <dl class="device-detail"><div><dt>当前模型</dt><dd>${h(s.model)}</dd></div><div><dt>运行位置</dt><dd>${cloud ? "Railway · Mac 关机仍可处理" : "你的 Mac · 开机联网时处理"}</dd></div><div><dt>成绩发布</dt><dd>AI 仅给分，批改完成后自动发布</dd></div></dl>
      ${d?.lastError ? `<p class="error" role="alert">${h(d.lastError)}</p>` : ""}
      <hr class="rule"><p class="hint">${cloud ? "图片和 PDF 会与教师答案一起发送给 DeepSeek，按实际调用计费。连接中断时，作业保留在队列中。" : "本机模式由运行批改服务的电脑处理。休眠或断网后作业仍保留，重新连接会继续。"}</p>
      <div class="form-actions"><button id="device-test" class="secondary">测试连接与图片识别</button><button type="button" id="device-pause" class="${d?.revoked?"secondary":"quiet"}" data-device-action="${d?.revoked?"resume":"pause"}">${d?.revoked ? "恢复批改" : "暂停批改"}</button></div>
      <p id="test-status" class="status-line" hidden role="status"></p>
    </section><section><details class="device-connection" ${cloud&&!s.hasApiKey?"open":""}><summary>连接设置</summary>
      <form id="settings-form" class="stack">
      <label class="field"><span>批改方式</span><select name="provider"><option value="deepseek" ${selected === "deepseek" ? "selected" : ""}>DeepSeek 云端</option><option value="ollama" ${selected === "ollama" ? "selected" : ""}>本机备用 · Ollama</option><option value="openai" ${selected === "openai" ? "selected" : ""}>其他兼容 API · 本机调用</option></select></label>
      <p id="provider-note" class="hint"></p>
      <div id="model-fields" class="stack">${field("接口地址", "baseUrl", s.baseUrl, "url", "required")}${field("模型名称", "model", s.model, "text", "required")}</div>
      <div id="cloud-fields" class="stack" ${s.provider === "ollama" ? "hidden" : ""}>
      ${field("API Key", "apiKey", "", "password", `autocomplete="off" spellcheck="false" maxlength="2000" placeholder="${s.hasApiKey ? "已加密保存；留空保持原密钥" : "在此填写密钥"}"`)}
      <label class="check"><input type="checkbox" name="cloudConsent" ${s.cloudConsent ? "checked" : ""}>我同意将作业和参考答案发送到所选服务商</label></div>
      <p class="hint">密钥加密保存，学生无法查看。切回本机时会保留 DeepSeek 配置。</p><p class="hint">批阅只生成分数，不生成判分理由。核对后再发布给学生。</p>
      <p class="form-error" role="alert"></p><button type="submit" class="primary">保存批改设置</button></form></details>
    </section></div><hr class="rule"><details><summary>Mike 伙伴 · 对话额度</summary><p class="hint">与批改共用已保存的 DeepSeek 连接。只提供经济学与平台帮助；测验中只提供操作帮助。</p><form id="chat-settings-form" class="stack"><div class="field-row">${field("学生每日条数", "studentDaily", chatSettings.studentDaily, "number", 'min="1" max="200" required')}${field("教师每日条数", "teacherDaily", chatSettings.teacherDaily, "number", 'min="1" max="1000" required')}</div><p class="form-error" role="alert"></p><button type="submit" class="secondary">保存对话额度</button></form></details></section>`;
  formHandler($("#chat-settings-form"), async b => { await post("companion/settings",b); toast("对话额度已保存"); });
  const form = $("#settings-form"), provider = $("[name=provider]", form);
  function updateProvider(reset) {
    const kind = provider.value, deepseek = kind === "deepseek", local = kind === "ollama";
    $("#cloud-fields").hidden = local;
    $("#model-fields").hidden = deepseek;
    $("#provider-note").textContent = deepseek ? "使用 deepseek-flash，支持文字、图片和 PDF。由 Railway 处理，无需保持 Mac 开机。" : local ? "本机模型保留作备用。需要保持 Mac 开机并联网。" : "由你的 Mac 调用填写的兼容接口。";
    if (reset) {
      $("[name=baseUrl]", form).value = deepseek ? "https://api.deepseek.com" : local ? "http://127.0.0.1:11434" : "";
      $("[name=model]", form).value = deepseek ? "deepseek-flash" : local ? "qwen3-vl:8b-instruct" : "";
      $("[name=apiKey]", form).value = "";
      $("[name=cloudConsent]", form).checked = false;
    }
    $("[name=apiKey]", form).placeholder = (deepseek ? s.hasDeepSeekKey || (cloud && s.hasApiKey) : kind === selected && s.hasApiKey) ? "已加密保存；留空保持原密钥" : "在此填写密钥";
  }
  provider.onchange = () => updateProvider(true);
  updateProvider(false);
  formHandler(form, async b => {
    b.cloudConsent = $("[name=cloudConsent]", form).checked;
    b.autoPublishValidated=false;
    await put("device/settings", b);
    $("[name=apiKey]", form).value = "";
    toast("批改设置已保存");
    await render();
  });
  click("#device-pause", async e => {
    const paused=!d?.revoked, label=paused?"暂停批改":"恢复批改";
    const message=paused?"暂停后，新提交仍会保存并等待批改。":"恢复后，等待中的作业会继续批改。";
    const trigger=e.currentTarget;
    if(await confirmAction(message,{confirmLabel:label})&&trigger.isConnected){
      await post("device/pause", {paused});
      await render();
    }
    if(trigger.isConnected)requestAnimationFrame(()=>trigger.focus({preventScroll:true}));
  });
  click("#device-test", async () => {
    const { jobId } = await post("device/test");
    const el = $("#test-status"); el.hidden = false;
    el.textContent = "测试已排队，等待批改引擎…";
    async function poll() {
      try {
        const { job } = await api("jobs/" + jobId);
        if (!el.isConnected) return;
        el.textContent = job.status === "complete" ? job.result.message : job.status === "failed" ? job.error : job.status === "running" ? "正在测试真实图片识别…" : "等待批改引擎…";
        if (!["complete", "failed"].includes(job.status)) pollTimer = setTimeout(poll, 4000);
      } catch (e) { el.textContent = e.message; }
    }
    pollTimer = setTimeout(poll, 3000);
  });
}
async function logout(){
  await post("logout");
  state.user=null;
  location.hash="login";
  showLogin();
}
function routeTools(route) {
  if (route==='account') return import('./account-page.js');
  if (route==='library'||route==='assignment-packs') return import('./library-ui.js');
  if (route==='self-practice') return import('./self-practice.js?v=guard-1220');
  if (['mcq','mcq-import','mcq-analysis'].includes(route)) return import('./mcq.js?v=guard-1220');
  if (['grades','history','gradebook','mistakes','overview'].includes(route)) return import('./learning-ui.js?v=flow-1220');
  return null;
}
async function render(scroll = true, opening=null) {
  if(!embedded)closePhoneMenu();
  $("#preview").close();document.querySelector("#work-dialog")?.close();
  clearTimeout(noticeTimer);$("#notice").classList.remove("visible");
  state.viewCleanup?.();state.viewCleanup=null;state.restoreView=null;
  clearPDFs();
  if (!state.user) return showLogin();
  clearTimeout(pollTimer);
  const version = ++state.routeVersion;
  let rawRoute = (embedded?embeddedRoute:location.hash.slice(1)) || 'assignments';
  let [route = "assignments", id, questionId, libraryMode, libraryDetail] = rawRoute.split('?')[0].split("/").map(x=>{try{return decodeURIComponent(x)}catch{return x}});
  const teacher = state.user.role === "teacher";
  // Resolve #submit/:id -> #mcq/:id synchronously when format is already known so we never flash old UI, waste an API hop, or trap browser Back.
  // A question-only link must never enter the timed attempt or its deadline auto-submit.
  const viewQuestions = !teacher && route==='submit' && new URLSearchParams(rawRoute.split('?')[1]).get('view')==='questions';
  if (!teacher && route === 'submit' && id && !viewQuestions) {
    const known = state.assignments.find(x => x.id === id);
    const questionRetry = known && (known.offline || known.format === 'score') && assignmentState(known, state.submissions).canSubmit && (known.makeupMode || known.zeroRetryMode) === 'questions';
    if (known && (['mcq', 'mixed'].includes(known.format) || questionRetry)) {
      const query = rawRoute.includes('?') ? '?' + rawRoute.split('?')[1] : '';
      route = 'mcq';
      rawRoute = 'mcq/' + encodeURIComponent(id) + query;
      if (!embedded) history.replaceState(history.state, '', '#' + rawRoute);
      else embeddedRoute = rawRoute;
    }
  }
  const stopViewMotion=watchWorkspaceView(main,rawRoute.split('?')[0]||'assignments');
  main.setAttribute("aria-busy", "true");
  const practiceHistory = route==='self-practice' && id==='history';
  const task=['submit','paper','review','answer','new','edit','mcq-import','mcq'].includes(route);
  if (!embedded) {
    const list = practiceHistory || !id && ['','assignments','grades','history','mistakes','library','self-practice'].includes(route) || route==='library' || route==='mistakes';
    document.body.toggleAttribute('data-compact-detail',!list);
    const back=$('.compact-back');
    if(back)back.href='#'+({result:'assignments','self-practice':'self-practice',account:'assignments',submit:'assignments',paper:'assignments',mcq:'assignments','mock-task':'assignments'}[route]||route);
    const top=$('.brand-title');
    if(top)top.dataset.mobileTitle=({assignments:'我的作业',grades:'我的成绩',history:'我的成绩',mistakes:'错题本',library:'课程教学包','self-practice':'自主模考'}[route]||'作业中心');
    document.body.toggleAttribute('data-phone-list', state.user.role === 'student' && list);
    document.body.dataset.workTask=task?'true':'false';
    document.body.dataset.workRoute=route;
  }
  document.documentElement.dataset.homeworkRoute=route;
  nav?.select(teacher?(['gradebook','device'].includes(route)?2:['reviews','review'].includes(route)?1:0):route==='library'?3:route==='mistakes'?2:(route==='self-practice'||route==='mock-task')?4:['grades','history'].includes(route)?1:0);
  if (!embedded && !teacher) nav?.update(route, practiceHistory ? undefined : id);
  const makeWorkspace=()=>createWorkspaceUI({state,main,h,head,link,date,api,post,put,go,toast,field,area,formHandler,uploadWidget,metadata,placeClassControl:embedded?embeddedContext.placeClassControl:null});
  // Start the two lists together. Never append mocks after the first layout.
  const isAssignmentList=!route||route==='assignments';
  const mockList=isAssignmentList?api('self-practice/tasks').then(r=>r.tasks,()=>null):undefined;
  const canPaintCachedHome = state.mockOwner===state.user.id && Array.isArray(state.mockTasks) && !embedded && !teacher && (!route || route === 'assignments') && state.assignments.length > 0 && !state.justSubmitted && !main.querySelector('[data-student-assignments]');
  if (canPaintCachedHome) {
    makeWorkspace().dashboard(state.mockTasks);
  } else if((!route||route==='assignments')&&(embedded?!main.querySelector('.assignment-card,.assignment-management-row'):!main.querySelector(':scope > :not(.loading)'))){
    main.innerHTML='<div class="ui-loading-skeleton ui-assignment-loading" role="status"><span class="sr-only">正在打开作业列表…</span><i></i><i></i><i></i></div>';
  } else if (!embedded && !teacher && state.lastStudentRoute && state.lastStudentRoute !== route) {
    main.innerHTML='<div class="ui-loading-skeleton ui-assignment-loading v2-route-skeleton" role="status"><span class="sr-only">正在打开页面…</span><i></i><i></i><i></i></div>';
  }
  state.lastStudentRoute = route || 'assignments';
  try {
    // Run the authorized inbox read alongside the lazy route module, never on books or history.
    const inbox=route==='mistakes'&&!teacher&&!id?readMistakes(state.user,api):undefined;
    const [tools,routeData,mocks,initialMistakes]=await Promise.all([
      routeTools(route),refresh(rawRoute,version,opening),mockList,inbox
    ]);
    if (version !== state.routeVersion) return;
    if (
      !teacher &&
      ["new", "assignment-packs", "edit", "trash", "answer", "reviews", "review", "device", "overview", "gradebook"].includes(route)
    ) {
      go("assignments");
      return;
    }
    const workspace=makeWorkspace();
    const learning=tools?.createLearningUI?.({state,main,api,post,put,h,head,link,badge,date,click,formHandler,area,field,bindPreviews,fileMarkup,metadata,uploadWidget,toast,go,paperSurface,bindPaperSurface});
    const mcqUI=tools?.createMCQUI?.({main,state,api,post,put,go,h,toast});
    if(route === 'self-practice'){const spUI=tools.createSelfPracticeUI({main,state,api,post,put,go,h,toast});state.viewCleanup=()=>spUI.destroy();await spUI.render(id || 'create', questionId);}
    else if(route==='mock-task')await mockTaskPage({main,state,api,post,go,h,toast,link,head},id);
    else if(route === 'library'||route==='assignment-packs')await tools.showLibrary({main,state,api,post,put,go,toast,picking:route==='assignment-packs',classCourse:embeddedContext.classCourse},id,questionId,libraryMode,libraryDetail);
    else if(route === "mcq-import")await mcqUI.imports(id);
    else if(route === "mcq")await mcqUI.attempt(id);
    else if(route === "mcq-analysis")await mcqUI.analysis(id);
    else if (route === "new") {if(id==='upload')await newAssignment();else chooseAssignmentMode();}
    else if (route === "edit" && id) await workspace.edit(id);
    else if (route === "trash") await workspace.trash();
    else if (route === "answer" && id) await answerPage(id);
    else if (route === "submit" && id) {
      const offlineAssignment=state.assignments.find(x=>x.id===id);
      if(viewQuestions){
        const policy=assignmentState(offlineAssignment,state.submissions);
        if(policy.key!=='closed'||policy.canSubmit){go('assignments');return;}
        await closedQuestions(offlineAssignment,policy,version);
      }else if(offlineAssignment&&(offlineAssignment.offline||offlineAssignment.format==='score') && assignmentState(offlineAssignment,state.submissions).canSubmit){
        if((offlineAssignment.makeupMode||offlineAssignment.zeroRetryMode)==='questions'){history.replaceState(history.state,'','#mcq/'+encodeURIComponent(id));go('mcq/'+id);return;}
        await submitPage(id);
      }else if(offlineAssignment&&(offlineAssignment.offline||offlineAssignment.format==='score')){
        const sub=assignmentState(offlineAssignment,state.submissions).latest,g=sub?.publishedGrade;
        if(sub?.offlineMakeup){go('result/'+sub.id);return;}
        main.innerHTML=`<section class="paper"><p class="eyebrow">线下成绩</p><h1>${h(offlineAssignment.title)}</h1><p class="muted">这份作业的成绩由老师线下录入，不需要在线作答。</p>${Number.isFinite(g?.total)?`<p class="score-line"><strong>${g.total}</strong> / ${Number(g.maxPoints??0)}</p>`:'<p class="muted">老师尚未录入本次成绩。</p>'}<div class="form-actions">${link('assignments','返回作业列表')}${link('grades','查看我的成绩')}</div></section>`;
      }else await submitPage(id);
    }
    else if(route==="paper"&&id)await originalPaperPage(id,questionId);
    else if (route === "reviews") {state.reviewReturn=null;state.gradeReturn=null;if(id==='queue'&&Object.hasOwn(deskQueueLabels,questionId))await deskReviews(questionId,version);else reviews(id);}
    else if (["grades","history","gradebook"].includes(route)){state.reviewReturn=null;await learning.gradebook(id);}
    else if(route==="mistakes")await learning.mistakes(id,questionId,libraryMode,libraryDetail,initialMistakes);
    else if(route==="overview"&&id)await learning.overview(id,questionId,libraryMode,libraryDetail,opening);
    else if (route === "result" && id) await resultPage(id,questionId,routeData);
    else if (route === "review" && id) await reviewPage(id,questionId,opening,reviewRosterOrigin(embedded?embeddedRoute:location.hash.slice(1)));
    else if (route === "device") await devicePage();
    else if (route === "account") tools.showAccountPage({state, main, head, h, link, field, formHandler, post, render, toast, logout, click});
    else {
      state.mockOwner=state.user.id;
      state.mockTasks=mocks;
      workspace.dashboard(mocks);
    }
    if (embedded && version === state.routeVersion && main.querySelector('[data-work-scroll], [data-work-editor]')) {
      const panels = fitPanels(main, '[data-work-scroll], [data-work-editor]', 48);
      if (route === 'reviews' && id !== 'published') {
        const list = main.querySelector('[data-work-scroll]');
        const memory = viewMemory(['review-queue', state.user.id, state.workspaceClassId, embeddedRoute,embeddedContext.guideClassId||''].join(':'));
        list.addEventListener('click', event => {
          if (!event.target.closest('a')) return;
          memory.set({top:list.scrollTop});
          if (id && id !== 'queue') state.reviewReturn = {assignmentId:id, route:embeddedRoute};
        });
        state.restoreView = () => { list.scrollTop = memory.get('top', 0); };
      }
      const previous = state.viewCleanup;
      state.viewCleanup = () => { panels.destroy(); previous?.(); };
    }
    if(!embedded && version===state.routeVersion && state.user.role==='student'){
      mobileSubjectWatch?.disconnect();nav?.update(route, practiceHistory ? undefined : id);
      if(!document.body.hasAttribute('data-student-v2'))syncMobileSubject();
    }
    sizeTitleFields();
    if (version === state.routeVersion) {
      const heading = main.querySelector('h1')?.textContent?.trim();
      const title = heading || (route === 'review' ? '复核分数' : '作业中心');
      document.title = title + ' · Mike 的经济一页通';
    }
    if (scroll) {main.scrollTo({ top: 0, behavior: "instant" });main.focus({preventScroll:true});state.restoreView?.();}
    if(state.user?.role==='student')restoreSource(state);
  } catch (e) {
    if (!state.user || version !== state.routeVersion) return;
    if (!embedded && route === 'self-practice' && e instanceof ReferenceError) {
      console.error('Self-practice view failed to render', e);
      state.viewCleanup?.();
      state.viewCleanup = null;
      const retryLabel = id === 'attempt' ? '重新打开试卷' : '重新打开页面';
      const back = id ? link('self-practice', '返回自主模考') : link('assignments', '返回作业列表');
      main.innerHTML = `<section class="paper">${head('', '自主模考')}<p role="alert">模考页面加载异常，请重新打开。</p><div class="form-actions"><button id="retry" class="primary">${retryLabel}</button>${back}</div></section>`;
      // A same-document render keeps the failing module in the browser's module map.
      click('#retry', () => location.reload());
      return;
    }
    main.innerHTML = `<section class="paper">${head("WORKSPACE", "暂时无法打开")}<p class="error" role="alert">${h(e.message)}</p><div class="form-actions"><button id="retry" class="primary">重试</button>${link("assignments", "返回作业列表")}</div></section>`;
    click("#retry", () => render());
  } finally {
    stopViewMotion?.();
    if(version===state.routeVersion)main.setAttribute("aria-busy", "false");
  }
}
export async function mountTeacherHomework(route="assignments",context={}) {
  if(!embedded)throw Error("请从教师工作台打开");
  const {opening,...controls}=context;
  embeddedRoute=route;embeddedContext=controls;state.guideClassId=context.guideClassId;state.workspaceClassId=context.classId?"bookself-class:"+context.classId:"";const generation=++embeddedGeneration;
  const pending=context.session || api("me");
  const session=await pending;if(generation!==embeddedGeneration)return;state.user=session.user;state.csrf=session.csrf;
  if(state.user?.role!=="teacher")throw Error("此页面仅供教师使用");
  await render(true,opening);
}
export function unmountTeacherHomework({resetMotion=true}={}){if(resetMotion)watchWorkspaceView(main,null);$("#preview").close();document.querySelector("#work-dialog")?.close();embeddedGeneration++;state.routeVersion++;clearTimeout(pollTimer);state.viewCleanup?.();state.viewCleanup=null;clearPDFs();main.replaceChildren();}
function takeHomeworkIdentity(){
  const el=document.getElementById('homework-identity');
  if(!el)return null;
  el.remove();
  try{
    const value=JSON.parse(el.textContent);
    if(value.user.role==='student' && el.studentHome){
      value.initialHome=el.studentHome.then(home=>{
        if(home?.userId && home.userId!==value.user.id){
          location.reload();
          throw Error('账号已切换，正在重新打开作业');
        }
        return home?.userId && ['assignments','submissions','classes','mistakes','tasks'].every(key=>Array.isArray(home[key]))
          && Number.isInteger(home.pendingCount) ? home : null;
      });
    }
    return value;
  }catch{return null;}
}
if(embedded){
  // Delegate anchors because many reused views render their links dynamically.
  main.addEventListener('click',event=>{const a=event.target.closest('a[href^="#"]');if(!a||!main.contains(a))return;const route=a.getAttribute('href').slice(1);if(a.hasAttribute('data-teacher-return')||route==='classes'||route.startsWith('work/'))return;event.preventDefault();go(route);});
}else{
  window.addEventListener("hashchange", event => {
    const from=new URL(event.oldURL).hash,to=new URL(event.newURL).hash;
    const record=state.gradeReturn;
    if(record?.resume&&record.target===from&&to==='#grades')state.studentGradeResume=record.resume;
    if(record?.resume&&to!==record.target)state.gradeReturn=null;
    render();
  });
  async function openHomework() {
    let session;
    try {
      session = takeHomeworkIdentity() || await api("me");
    } catch (error) {
      if (error?.status === 401) return showLogin();
      // A failed identity request is not proof that the session has ended.
      main.setAttribute("aria-busy","false");
      main.innerHTML = '<section class="paper" role="alert"><h1>暂时无法连接</h1><p>请检查网络后重试。</p><button id="retry" class="primary">重试</button></section>';
      main.querySelector('#retry').onclick = async event => {
        event.currentTarget.disabled = true;
        await openHomework();
      };
      return;
    }
    await loginResult(session);
  }
  await openHomework();
}

function renderPDFs(root = document) {
 for(const [el,task] of pdfTasks)if(!el.isConnected){Promise.resolve(task.destroy()).catch(()=>{});pdfTasks.delete(el);}
 for(const el of $$('.pdf-preview:not([data-loading])',root)){
  el.dataset.loading='true';const fileId=el.dataset.pdf;
  const reader=mountPDFReader(el,{fileId,hasPaperImage:Boolean(state.files.get(fileId)?.paperPreview),title:el.dataset.title||state.files.get(fileId)?.name||'PDF',storageKey:`hw-reading:${state.user?.id}:${fileId}`,initialPage:el.dataset.page?Number(el.dataset.page):null,loadPosition:()=>api('files/'+fileId+'/reading').then(x=>x.position),savePosition:position=>put('files/'+fileId+'/reading',position)});
  pdfTasks.set(el,reader);
 }
}

document.addEventListener('click',async event=>{const b=event.target.closest('[data-platform-feedback]');if(b){const {openFeedback}=await import('/homework/platform-feedback.js');openFeedback(b);}});
