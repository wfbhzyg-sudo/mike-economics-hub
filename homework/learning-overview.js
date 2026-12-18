import {previewLesson} from '../assets/live/entry.js';
import {startLectureScreen,attachLectureScreen} from './lecture-screen.js';
import {confirmAction, openWorkspaceDialog, removeClosedDialog} from './workspace-dialogs.js';
import {bindWideTable} from './workspace-table.js';
import {mountWorkspaceFilters} from './workspace-filters.js';
import {classLearningReport,renderClassReport,reportStyles,topicMatrix,bindTopicMatrix} from './class-learning-report.js';
import {originalQuestion as renderOriginalPaper,mountOriginalReaders,enableLectureZoom} from './lecture-paper.js';
import {openCorrectionEvidence} from './correction-evidence.js';
import {correctionsBySubmission,questionCorrection,correctionProgress,correctionLog} from './correction-progress.js';
import {anchorWorkspacePopover,bindActionMenu} from './workspace-popover.js?v=turn-1218';
import {phoneMenuQuery} from './phone-layout.js';
import {unitIdentity,subjectInfo} from './subject-catalog.js';
import {studentReportUrl} from './student-report-link.js';
import {scoreSources,showTeacherEvidence} from './learning-evidence.js';
import {courseLabel,singleClassCourse} from './course-scope.js';
import {studyReportMarkup} from './study-report-markup.js';
import {scoreMaximum} from './score-entry.js';
// Teacher-facing learning overview: class matrix, student profiles and
// assignment-level detail. Data comes from the existing /learning payload so
// this page can never invent a second source of truth for grades.
import {scoreBand,accuracyBadge} from './score-bands.js';
import {viewMemory} from './view-memory.js';
import {highlightText} from './search-text.js';
import {gradeCSV, cellsFor} from './grade-journey-model.js';
import {
  PERIODS, STATUS_FILTERS, scopedAssignments, scopedStudents, assignmentLabel,
  buildRows, overviewStats, questionStats, studentProfile, rowStatus,
  formatPercent, trendLabel, unitsOf, scopeCaption, workDate,
  typeBreakdown, correctionSummary, assignmentCourseBadge, studentHomeworkSummary, studentObservations,
  classObservations, reportText, assignmentDiagnostics, orderedDiagnosisQuestions, newestAssignmentFirst,
} from './learning-analytics-model.js';

function unitLabel(value) {
  const unit=unitIdentity(value);
  return unit?courseLabel(unit.course)+' · Unit '+unit.number:value;
}
const SORTS = [['name', '学生姓名'], ['ap', '预估 AP 分'], ['average', '平均分'], ['attention', '待处理'], ['trend', '近期变化']];
const TYPES = {mcq: 'MCQ', choice: '选择题', frq: 'FRQ', short: '简答题'};
const TYPE_ORDER = ['graded', 'attention', 'pending', 'todo', 'missing', 'unconfirmed', 'unassigned'];
const round = value => Math.round(value * 10) / 10;
const monthDay = value => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? new Intl.DateTimeFormat('zh-CN', {month: 'numeric', day: 'numeric'}).format(date) : '';
};
const longDate = value => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? new Intl.DateTimeFormat('zh-CN', {year: 'numeric', month: 'numeric', day: 'numeric'}).format(date) : '';
};
const trim = (text, length) => {
  const value = String(text || '').replace(/\s+/g, ' ').trim();
  return value.length > length ? value.slice(0, length - 1) + '…' : value;
};
const initial = name => String(name || '?').trim().slice(0, 1).toUpperCase();

export function mountLearningOverview(ctx, initialData) {
  const {state, main, h, toast} = ctx;
  const link = ctx.link;
  const ai = ctx.ai || null;
  const reportTabs=['matrix','diagnosis','students','reports'];
  let data = initialData;
  let destroyed = false;
  const classes = state.meta?.classes || [];
  const memory = viewMemory(`${state.user.id}:learning-overview:${state.classId || 'all'}`);
  const storedSelection = memory.get('selection', null);
  const storedFilter = memory.get('filter', {}) || {};
  const rememberedClass = ctx.initialTab&&state.classId?state.classId:(storedFilter.classId ?? state.classId ?? '');
  const filter = {
    classId: rememberedClass===''||classes.some(item => item.id === rememberedClass) ? rememberedClass : (classes[0]?.id || ''),
    homeroom: storedFilter.homeroom || '',
    unit: typeof storedFilter.unit==='string'?storedFilter.unit:'', period: PERIODS.some(([id]) => id === storedFilter.period) ? storedFilter.period : '4w',
    assignmentId: typeof storedFilter.assignmentId==='string'?storedFilter.assignmentId:'', query: typeof storedFilter.query==='string'?storedFilter.query:'', status: STATUS_FILTERS.some(([id])=>id===storedFilter.status)?storedFilter.status:'all',
    sort: SORTS.some(([id]) => id === storedFilter.sort) ? storedFilter.sort : 'name',
    direction: storedFilter.direction === 'desc' ? 'desc' : 'asc',
  };
  if (filter.sort !== 'name') filter.direction = filter.direction === 'asc' ? 'asc' : 'desc';
  const storedTab = ctx.initialTab || memory.get('tab', 'matrix');
  let tab = reportTabs.includes(storedTab) ? storedTab : 'matrix';
  let diagId = typeof memory.get('diagId', '') === 'string' ? memory.get('diagId', '') : '';
  let diagQuestion = typeof memory.get('diagQuestion', '') === 'string' ? memory.get('diagQuestion', '') : '';
  let diagOrder=memory.get('diagOrder','number');
  const originalReaders=new Map();
  const lectureIds=new Set(memory.get('lectureQuestions',[]));
  const lectureKey=(a,q)=>JSON.stringify([filter.classId,a.id,a.version||1,q.id]);
  let lectureDialog;
  function lectureItems(){
    return (context?.diagnoses||[]).flatMap(d=>d.questions.filter(q=>lectureIds.has(lectureKey(d.assignment,q))).map(q=>({a:d.assignment,q,number:/^\d+$/.test(q.id)?q.id:d.questions.indexOf(q)+1})));
  }
  function openLecture(trigger){
    const items=lectureItems();if(!items.length)return;startLectureScreen();
    const dlg=document.createElement('dialog');dlg.className='lo-lecture';dlg.setAttribute('aria-label','课堂讲评');lectureDialog=dlg;document.body.append(dlg);
    let index=Math.max(0,items.findIndex(({a,q})=>lectureKey(a,q)===memory.get('lectureCursor','')));
    function release(){for(const [el,r] of originalReaders)if(dlg.contains(el)){r.destroy();originalReaders.delete(el);}}
    function paint(){
      release();const {a,q,number}=items[index];
      memory.set({lectureCursor:lectureKey(a,q)});
      const navigation=items.length>1?'<footer><button data-prev>上一题</button><span aria-live="polite">'+(index+1)+' / '+items.length+'</span><button data-next>下一题</button></footer>':'';
      dlg.innerHTML='<header><div><small>课堂讲评</small><h2>'+h(a.title)+'</h2></div><button data-end>结束</button></header><main><h3>第 '+number+' 题</h3>'+originalQuestion(a,q,false)+'</main>'+navigation;
      enableLectureZoom(dlg);
      attachLectureScreen(dlg);
      dlg.querySelector('[data-end]').onclick=()=>dlg.close();
      if(navigation){
        const prev=dlg.querySelector('[data-prev]'),next=dlg.querySelector('[data-next]');
        prev.disabled=index===0;next.disabled=index===items.length-1;
        const move=step=>{index+=step;paint();const target=dlg.querySelector(step>0?'[data-next]:enabled':'[data-prev]:enabled')||dlg.querySelector('footer button:enabled');target?.focus({preventScroll:true});};
        prev.onclick=()=>move(-1);next.onclick=()=>move(1);
      }
      mountOriginals(dlg);
    }
    dlg.onclose=()=>{release();lectureDialog=null;removeClosedDialog(dlg);if(trigger.isConnected)trigger.focus({preventScroll:true});};dlg.showModal();paint();
  }
  let lastAiScope=null,aiGeneration=0;
  let diagnosisReturn = null;
  let diagOpen = memory.get('diagOpen', false) === true;
  let mobileView = memory.get('mobileView', 'list') === 'grid' ? 'grid' : 'list';
  let selected = storedSelection && typeof storedSelection === 'object' ? storedSelection : null;
  let profileId = ctx.initialStudent || memory.get('profileId', '');
  let profileHwStatus = 'all';
  let profileHwCourse = 'all';
  let profileHwPeriod = 'all';
  let questionCache = new Map();
  let context = {assignments: [], rows: [], visible: [], stats: null};
  // Reports are deterministic rule summaries, kept so the copy button can hand
  // the teacher the same facts that are on screen without re-querying anything.
  let classReport = null;
  let profileReports = new Map();
  let aiReport = null;
  let sheetTrigger = null;
  let diagTrigger = null;
  const wide = matchMedia('(min-width:1280px)');
  const small = matchMedia('(max-width:767px)');

  main.innerHTML = `<section class="lo-page" id="lo-page" data-tab="${tab}" data-mview="${mobileView}">
  <div class="lo-toolbar" role="group" aria-label="学情范围与筛选">
    <h1 class="lo-title">成绩与学情</h1>
    <label class="lo-field" id="lo-class-field"><span>班级</span><select id="lo-class"></select></label>
    <span class="lo-class-course" id="lo-class-course" hidden></span>
    <label class="lo-field lo-extra-field"><span>行政班</span><select id="lo-homeroom"></select></label>
    <label class="lo-field" id="lo-unit-field"><span>单元</span><select id="lo-unit"></select></label>
    <label class="lo-field"><span>范围</span><select id="lo-period"></select></label>
    <label class="lo-field" id="lo-assignment-field"><span>作业</span><select id="lo-assignment"></select></label>
    <label class="lo-field lo-extra-field"><span>成绩状态</span><select id="lo-status"></select></label>
    <label class="lo-field lo-extra-field"><span>学生排序及方向</span><select id="lo-sort"></select></label>
    <label class="lo-search"><span class="lo-sr">查找学生</span><input id="lo-query" type="search" placeholder="查找学生姓名或账号" autocomplete="off" spellcheck="false"></label>
    <button type="button" class="lo-btn lo-filter" id="lo-filter" aria-haspopup="dialog" aria-expanded="false"><span data-filter-label>筛选</span><i class="lo-filter-count" hidden></i></button>



  </div>
  <button type="button" class="lo-stats-toggle" aria-controls="lo-stats" aria-expanded="false"><span id="lo-scope-label"></span><strong>班级概况</strong></button>
  <div class="lo-stats" id="lo-stats" aria-live="polite"></div>
  <div class="lo-tabs" role="tablist" aria-label="学情视图">
    <button type="button" role="tab" id="lo-tab-matrix" aria-controls="lo-panel-matrix" aria-selected="${tab === 'matrix'}" tabindex="${tab === 'matrix' ? 0 : -1}" data-tab="matrix">成绩矩阵</button>
    <button type="button" role="tab" id="lo-tab-diagnosis" aria-controls="lo-panel-diagnosis" aria-selected="${tab === 'diagnosis'}" tabindex="${tab === 'diagnosis' ? 0 : -1}" data-tab="diagnosis">逐题诊断</button>
    <button type="button" role="tab" id="lo-tab-students" aria-controls="lo-panel-students" aria-selected="${tab === 'students'}" tabindex="${tab === 'students' ? 0 : -1}" data-tab="students">学生个体</button>
    <button type="button" role="tab" id="lo-tab-reports" aria-controls="lo-panel-reports" aria-selected="${tab === 'reports'}" tabindex="${tab === 'reports' ? 0 : -1}" data-tab="reports">班级报告</button>
    <span class="lo-tab-note" id="lo-count"></span>
  </div>
  <div class="lo-body" id="lo-body">
    <div class="lo-panel" id="lo-panel-matrix" role="tabpanel" aria-labelledby="lo-tab-matrix" ${tab === 'matrix' ? '' : 'hidden'}>
      <header class="lo-panel-bar"><strong>班级成绩</strong><button class="lo-btn lo-band-help" type="button" popovertarget="lo-legend-popover" aria-label="五色分档说明">?</button><button type="button" class="lo-btn lo-tools-trigger" aria-label="成绩操作" popovertarget="lo-matrix-tools" hidden>操作</button><div id="lo-matrix-tools"><button type="button" class="lo-btn" data-class-entry>按班录入线下成绩</button><button type="button" class="lo-btn" id="lo-refresh">刷新数据</button></div>
      <div class="lo-switch" role="group" aria-label="手机查看方式">
        <button type="button" data-mview="list" aria-pressed="${mobileView === 'list'}" aria-label="学生列表">名单</button>
        <button type="button" data-mview="grid" aria-pressed="${mobileView === 'grid'}" aria-label="成绩矩阵">矩阵</button>
      </div>
      </header>
      <div class="lo-matrix-scroll" id="lo-matrix-scroll" tabindex="0" role="region" aria-label="班级成绩矩阵，可横向滚动">
        <table class="lo-matrix" id="lo-matrix"></table>
      </div>
      <div class="lo-list" id="lo-list"></div>
      <div class="lo-empty" id="lo-empty" hidden></div>
    </div>
    <div class="lo-panel" id="lo-panel-diagnosis" role="tabpanel" aria-labelledby="lo-tab-diagnosis" ${tab === 'diagnosis' ? '' : 'hidden'}>
      <div class="lo-diag-layout" id="lo-diag-layout">
        <div class="lo-diag-list" id="lo-diag-list" aria-label="作业列表"></div>
        <div class="lo-diag" id="lo-diag" tabindex="-1"></div>
      </div>
    </div>
    <div class="lo-panel" id="lo-panel-students" role="tabpanel" aria-labelledby="lo-tab-students" ${tab === 'students' ? '' : 'hidden'}>
      <div class="lo-profile-layout" id="lo-profile-layout">
        <div class="lo-profile-list" id="lo-profile-list" aria-label="学生列表"></div>
        <div class="lo-profile" id="lo-profile"></div>
      </div>
    </div>
    <div class="lo-panel" id="lo-panel-reports" role="tabpanel" aria-labelledby="lo-tab-reports" ${tab === 'reports' ? '' : 'hidden'}>
      <header class="lo-panel-bar"><div class="lo-report-actions"><a id="lo-history" class="lo-btn" hidden>课堂记录</a><a class="lo-btn" href="/assets/course-center/index.html">跨科报告与登分</a><a class="lo-btn" href="/teacher/homeroom-links.html">班主任报告链接</a><button type="button" class="lo-btn lo-primary" data-full-report>全屏报告</button><button type="button" class="lo-btn" data-action="class-report">班级摘要</button><details class="action-disclosure"><summary>导出</summary><button type="button" class="lo-btn" data-action="export">导出 CSV</button></details>${ai ? '<button type="button" class="lo-btn" data-action="report-history">报告历史</button><button type="button" class="lo-btn" data-action="ai-report">分析学情</button>' : ''}</div></header>
      <div class="lo-report-overview" id="lo-report-overview"></div>
    </div>
    <aside class="lo-detail" id="lo-detail" aria-label="题目详情" hidden></aside>
  </div>
  <dialog class="lo-sheet ui-drawer" id="lo-sheet" aria-label="成绩详情">
    <div class="lo-sheet-bar"><strong id="lo-sheet-title">成绩详情</strong><button type="button" class="lo-btn" data-close-detail>关闭</button></div>
    <div class="lo-sheet-body" id="lo-sheet-body"></div>
  </dialog>
  <dialog class="lo-sheet lo-work-title" aria-label="作业名称"><form method="dialog"><h2>作业名称</h2><button class="lo-btn">关闭</button></form><p></p></dialog>
  <dialog class="lo-sheet lo-filter-sheet" id="lo-filter-sheet" aria-label="筛选与排序">
    <div class="lo-sheet-bar"><strong>筛选与排序</strong><button type="button" class="lo-btn" data-close-filter>关闭</button></div>
    <div class="lo-filter-grid"><label class="lo-field"><span>行政班</span><select id="lo-filter-homeroom"></select></label><label class="lo-field"><span>时间范围</span><select id="lo-filter-period"></select></label>
      <label class="lo-field"><span>单元</span><select id="lo-filter-unit"></select></label>
      <label class="lo-field"><span>作业</span><select id="lo-filter-assignment"></select></label>
      <label class="lo-field"><span>排序</span><select id="lo-filter-sort"></select></label>
      <label class="lo-field"><span>排序方向</span><select id="lo-filter-direction"><option value="asc">升序</option><option value="desc">降序</option></select></label>
      <label class="lo-field"><span>只看</span><select id="lo-filter-status"></select></label>
      <label class="lo-field lo-wide"><span>查找学生</span><input id="lo-filter-query" type="search" placeholder="姓名或账号" autocomplete="off"></label>
    </div>
    <div class="lo-sheet-actions"><button type="button" class="lo-btn" data-filter-reset>重置</button><button type="button" class="lo-btn lo-primary" data-filter-apply>应用</button></div>
  </dialog>
  <div id="lo-legend-popover" class="ui-anchored-popover lo-legend-popover" popover aria-label="五色分档说明">
    <strong>五色分档 · 课堂参考</strong><div class="lo-legend-body"></div>
  </div>
  <style>${reportStyles}</style>
  <dialog class="lo-full-report" aria-label="班级学习报告"><header><b>班级学习报告</b><button type="button" class="lo-btn" data-end-full>关闭</button></header><div data-report-paper></div></dialog>
  <dialog class="lo-sheet lo-report-sheet" id="lo-report-sheet" aria-label="班级学情摘要">
    <div class="lo-sheet-bar"><strong>班级学情摘要</strong><button type="button" class="lo-btn" data-close-report>关闭</button></div>
    <div class="lo-report-body" id="lo-report-body"></div>
  </dialog>
  <dialog class="lo-sheet lo-ai-sheet" id="lo-ai-sheet" aria-label="学情分析草稿">
    <div class="lo-sheet-bar"><strong id="lo-ai-title">学情分析草稿</strong><button type="button" class="lo-btn" data-close-ai>关闭</button></div>
    <div class="lo-ai-body" id="lo-ai-body"></div>
  </dialog>
  <dialog class="lo-sheet lo-hist-sheet" id="lo-hist-sheet" aria-label="报告历史">
    <div class="lo-sheet-bar"><strong>报告历史</strong><button type="button" class="lo-btn" data-close-history>关闭</button></div>
    <div class="lo-ai-body" id="lo-hist-body"></div>
  </dialog>
</section>`;

  const root = document.getElementById('lo-page');
  const classControl = root.querySelector('#lo-class');
  ctx.placeClassControl?.(classControl);
  const $ = selector => root.querySelector(selector);
  const $$ = selector => [...root.querySelectorAll(selector)];
  const toolbar=$('.lo-toolbar'), filterHost=document.createElement('div');
  filterHost.className='lo-shared-filters';toolbar.querySelector('.lo-title').after(filterHost);
  const sets=[
    ['classId','lo-class',''],['period','lo-period','4w'],['unit','lo-unit',''],
    ['assignmentId','lo-assignment','',true],['homeroom','lo-homeroom','',true],
    ['status','lo-status','all',true],['sort','lo-sort','name/asc',true],
  ];
  const source=id=>id==='lo-class'?classControl:$('#'+id);
  const sharedFilters=mountWorkspaceFilters(filterHost,{
    primary:[...(!ctx.placeClassControl?[$('#lo-class-field')]:[]),$('#lo-period').closest('label'),$('#lo-unit-field')],
    search:$('.lo-search'),
    extra:sets.filter(([, , ,advanced])=>advanced).map(([,id])=>source(id).closest('label')),
    clearAll:clearFilters,
    conditions:()=>[
      ...sets.flatMap(([key,id,defaultValue,extra])=>{
        const control=source(id);
        const value=key==='sort'?filter.sort+'/'+filter.direction:filter[key];
        return value!==defaultValue&&control.selectedOptions.length?[{inHeader:id==='lo-class' && !!ctx.placeClassControl,label:control.selectedOptions[0].textContent,extra,clear:()=>{
          control.value=defaultValue;control.dispatchEvent(new Event('change',{bubbles:true}));
        }}]:[];
      }),
      ...(filter.query.trim()?[{search:true,label:'搜索 '+filter.query.trim(),clear:()=>{filter.query='';$('#lo-query').value='';draw();}}]:[]),
    ],
  });
  const matrixTools=$('#lo-matrix-tools');
  const toolsTrigger=$('.lo-tools-trigger');
  const compactTools=matchMedia('(max-width:767px), '+phoneMenuQuery);
  function fitToolbar() {
    $('#lo-filter').hidden=!small.matches;
    toolsTrigger.hidden=!compactTools.matches;
    matrixTools.toggleAttribute('popover',compactTools.matches);
  }
  fitToolbar();
  small.addEventListener('change',fitToolbar);
  compactTools.addEventListener('change',fitToolbar);
  const stopTools=bindActionMenu(toolsTrigger,matrixTools,224);
  matrixTools.addEventListener('click',event=>{
    if(event.target.closest('button') && matrixTools.matches(':popover-open')) matrixTools.hidePopover();
  });
  anchorWorkspacePopover($('.lo-band-help'), $('#lo-legend-popover'));
  const statsHost = $('#lo-stats');
  const statsToggle=$('.lo-stats-toggle');
  statsToggle.onclick=()=>statsToggle.setAttribute('aria-expanded',String(statsToggle.getAttribute('aria-expanded')!=='true'));
  const matrixHost = $('#lo-matrix');
  const scrollHost = $('#lo-matrix-scroll');
  const listHost = $('#lo-list');
  const emptyHost = $('#lo-empty');
  const detailHost = $('#lo-detail');
  const sheet = $('#lo-sheet');
  const sheetBody = $('#lo-sheet-body');
  const filterSheet = $('#lo-filter-sheet');
  const reportSheet = $('#lo-report-sheet');
  const fullReport=$('.lo-full-report'),reportHub=$('#lo-report-overview'),paper=fullReport.querySelector('[data-report-paper]');
  const unbindHeat=bindTopicMatrix(main);
  let heatCache,reportTicket=0;
  fullReport.onclose=()=>{paper.replaceChildren();if(!destroyed&&tab==='reports')void showLearningReport();};
  const aiSheet = $('#lo-ai-sheet');
  const aiBody = $('#lo-ai-body');
  const histSheet = $('#lo-hist-sheet');
  const histBody = $('#lo-hist-body');
  const diagLayout = $('#lo-diag-layout');
  const diagList = $('#lo-diag-list');
  const diagHost = $('#lo-diag');

  // ---------- options and filters ----------
  function fill(select, options, value) {
    if (!select) return;
    const html = options.map(([id, label]) => `<option value="${h(id)}"${String(id) === String(value) ? ' selected' : ''}>${h(label)}</option>`).join('');
    if (select.innerHTML !== html) select.innerHTML = html;
    select.value = String(value ?? '');
  }

  function assignmentOptions(scope) {
    return [['', '全部作业'], ...scope.slice().sort(newestAssignmentFirst).map(assignment => [assignment.id, `${assignment.title || assignmentLabel(assignment)} · ${monthDay(workDate(assignment))}`])];
  }

  function draw() {
    if (destroyed) return;
    const classScope = scopedAssignments(data, {classId: filter.classId, period: 'all',papers:tab==='diagnosis'});
    const units = unitsOf(classScope);
    if (filter.unit && !units.includes(filter.unit)) filter.unit = '';
    if (filter.assignmentId && !classScope.some(item => item.id === filter.assignmentId)) filter.assignmentId = '';
    const unitScope = filter.unit ? classScope.filter(item => item.libraryUnit === filter.unit) : classScope;

    fill(classControl, [['', '全部班级'], ...classes.map(item => [item.id, `${item.name}${item.archived ? ' · 已归档' : ''}`])], filter.classId);
    const classCourse=singleClassCourse(classes.find(item=>item.id===filter.classId));
    const archive=$('#lo-history');
    if(archive){
      archive.hidden=!filter.classId;
      archive.href='/classroom?history=1&class='+encodeURIComponent(filter.classId);
    }
    const courseTag=$('#lo-class-course');courseTag.hidden=!classCourse;courseTag.dataset.course=classCourse;
    courseTag.textContent=classCourse?courseLabel(classCourse):'';
    $('#lo-unit-field').hidden = units.length === 0;
    fill($('#lo-unit'), [['', '全部单元'], ...units.map(unit => [unit, unitLabel(unit)])], filter.unit);
    fill($('#lo-period'), PERIODS, filter.period);
    fill($('#lo-homeroom'), homeroomOptions(),filter.homeroom);
    fill($('#lo-status'), STATUS_FILTERS,filter.status);
    fill($('#lo-sort'),SORTS.flatMap(([key,label])=>[['asc','↑'],['desc','↓']].map(([direction,arrow])=>[key+'/'+direction,label+' '+arrow])),filter.sort+'/'+filter.direction);
    fill($('#lo-assignment'), assignmentOptions(unitScope), filter.assignmentId);
    if ($('#lo-query').value !== filter.query) $('#lo-query').value = filter.query;

    const assignments = scopedAssignments(data, {classId: filter.classId, unit: filter.unit, period: filter.period, assignmentId: filter.assignmentId});
    const students = scopedStudents(data, {classId: filter.classId, homeroom:filter.homeroom, assignments});
    const rows = buildRows(data, students, assignments, filter.classId);
    const stats = overviewStats(rows, assignments);
    const studentIds=new Set(students.map(student=>student.id));
    const diagnosticData={...data,submissions:data.submissions.filter(s=>studentIds.has(s.studentId))};
    const diagnoses = assignmentDiagnostics(diagnosticData,scopedAssignments(data,{classId:filter.classId,unit:filter.unit,period:filter.period,assignmentId:filter.assignmentId,papers:true}));
    questionCache = new Map();

    const needle = filter.query.trim().toLowerCase();
    let visible = needle ? rows.filter(row => `${row.student.name || ''} ${row.student.username || ''}`.toLowerCase().includes(needle)) : rows.slice();
    if (filter.status === 'missing') visible = visible.filter(row => row.missing > 0);
    else if (filter.status === 'review') visible = visible.filter(row => row.needsReview > 0);
    else if (filter.status === 'attention') visible = visible.filter(row => row.attention > 0 || row.missing > 0 || row.needsReview > 0 || row.openCorrections > 0);
    visible = sortRows(visible);
    if (profileId && !visible.some(row => row.student.id === profileId)) profileId = '';

    context = {assignments, rows, visible, stats, diagnoses, diagnosticData};
    if (selected && !findSelection()) selected = null;
    const {timer, ...savedFilter} = filter;
    memory.set({filter: savedFilter, tab, mobileView, profileId, selection: selected, diagId, diagQuestion, diagOpen});

    renderStats(stats, assignments);
    if(tab==='reports'||fullReport.open)void showLearningReport();
    renderCount(visible.length, rows.length);
    renderMatrix(assignments, visible);
    const table=matrixHost.matches('table')?matrixHost:matrixHost.querySelector('table');
    if(table)stopTableScan=bindWideTable(table,scrollHost);
    renderList(visible);
    renderStudents(visible);
    renderDiagnosis(diagnoses);
    renderDetail();
    renderFilterState();
    updateEmpty(rows, visible);
  }

  function sortRows(rows) {
    const direction = filter.direction === 'desc' ? -1 : 1;
    const rank = row => (row.attention + row.missing + row.needsReview + row.openCorrections);
    if (filter.sort === 'ap') {
      const level = row => row.apEstimates.reduce((highest, estimate) => Math.max(highest, estimate.level), 0);
      return [...rows].sort((a, b) => {
        const left = level(a), right = level(b);
        if (Boolean(left) !== Boolean(right)) return left ? -1 : 1;
        return (left - right) * direction || String(a.student.name || '').localeCompare(String(b.student.name || ''), 'zh-Hans-CN');
      });
    }
    return [...rows].sort((a, b) => {
      let result;
      if (filter.sort === 'average') result = (a.average ?? -1) - (b.average ?? -1);
      else if (filter.sort === 'attention') result = rank(a) - rank(b) || String(a.student.name).localeCompare(String(b.student.name), 'zh-Hans-CN');
      else if (filter.sort === 'trend') result = (a.trend ?? -999) - (b.trend ?? -999);
      else result = String(a.student.name || '').localeCompare(String(b.student.name || ''), 'zh-Hans-CN');
      return result * direction;
    });
  }

  function sortBy(key) {
    if (!SORTS.some(([id]) => id === key)) return;
    if (filter.sort === key) filter.direction = filter.direction === 'asc' ? 'desc' : 'asc';
    else {
      filter.sort = key;
      filter.direction = key === 'name' ? 'asc' : 'desc';
    }
    draw();
    const header = root.querySelector(`[data-sort="${key}"]`);
    header?.focus({preventScroll: true});
  }

  // ---------- stats, tabs, count ----------
  function renderStats(stats, assignments) {
    if (!stats) return;
    const multi = assignments.length > 1;
    const suffix = multi ? ' 人次' : '';
    const review = stats.needsReview;
    statsHost.innerHTML = `<div class="lo-stat"><span>已交</span><strong>${stats.submitted}<small>/${stats.due}${suffix}</small></strong></div>
      <div class="lo-stat"><span>已发布</span><strong>${stats.published}<small>/${stats.due}${suffix}</small></strong></div>
      <div class="lo-stat"><span>平均</span><strong>${formatPercent(stats.average)}</strong></div>
      <div class="lo-stat" title="待教师复核的提交，不计零分"><span>待复核</span><strong>${review}${stats.reviewing ? `<small> · 批阅中 ${stats.reviewing}</small>` : ''}</strong></div>
      <div class="lo-stat" title="已截止但仍未提交，不含尚未开放的作业"><span>待交</span><strong>${stats.missing}</strong></div>
      <div class="lo-stat-scope">${h(scopeCaption(stats))}</div>`;
  }

  function renderCount(visibleCount, total) {
    $('#lo-count').textContent = visibleCount === total ? `${total} 名学生` : `显示 ${visibleCount} / ${total} 人`;
  }

  function renderFilterState() {
    const active = [filter.homeroom,filter.period!=='4w'?'time':'',filter.unit, filter.assignmentId, filter.status !== 'all' ? 'status' : '', filter.query.trim() ? 'q' : '', filter.sort !== 'name' || filter.direction !== 'asc' ? 's' : ''].filter(Boolean).length;
    const badge = $('#lo-filter .lo-filter-count');
    $('#lo-filter [data-filter-label]').textContent=filter.homeroom||'筛选';
    badge.hidden = active === 0;
    badge.textContent = String(active);
    const periodLabel=PERIODS.find(([id])=>id===filter.period)?.[1]||'';
    const summary=[filter.homeroom,filter.unit?unitLabel(filter.unit):'',periodLabel].filter(Boolean).join(' · ');
    $('#lo-filter').setAttribute('aria-label','筛选与排序，当前'+summary);
    $('#lo-scope-label').textContent=summary;
    $('#lo-period').value = filter.period;
    $('#lo-unit').value = filter.unit;
    $('#lo-assignment').value = filter.assignmentId;
    classControl.value = filter.classId;
    sharedFilters.update();
  }

  // ---------- matrix ----------
  let stopTableScan;
  function renderMatrix(assignments, rows) {
    stopTableScan?.();
    const columns = assignments.slice(-24).reverse();
    const truncated = assignments.length - columns.length;
    const sortState = key => filter.sort === key ? (filter.direction === 'asc' ? 'ascending' : 'descending') : 'none';
    const sortButton = (key, label) => {
      const active = filter.sort === key;
      return `<button type="button" class="lo-sort" data-sort="${key}">${h(label)}${active ? `<i aria-hidden="true">${filter.direction === 'asc' ? '↑' : '↓'}</i>` : ''}</button>`;
    };
    const head = `<thead><tr>
      <th scope="col" class="lo-student-head" aria-sort="${sortState('name')}">${sortButton('name', '学生')}</th>
      <th scope="col" class="lo-ap-head" aria-sort="${sortState('ap')}" title="多科时按当前范围内最高的预估 AP 分排序">${sortButton('ap', '预估 AP 分')}</th>
      <th scope="col" class="lo-trend-head" aria-sort="${sortState('trend')}">${sortButton('trend', '趋势')}</th>
      <th scope="col" class="lo-avg-head" aria-sort="${sortState('average')}">${sortButton('average', '平均')}</th>
      ${columns.map(assignment => `<th scope="col" class="lo-col" title="${h(`${assignment.title || ''}${assignment.dueAt ? ` · 截止 ${longDate(assignment.dueAt)}` : ''}`)}"><span class="lo-work-label">${h(assignment.title || assignmentLabel(assignment))}</span><button type="button" class="lo-work-title-trigger" aria-haspopup="dialog"><span>${h(assignment.title || assignmentLabel(assignment))}</span></button><small>${h(monthDay(workDate(assignment)))}</small></th>`).join('')}
    </tr></thead>`;
    const body = rows.map(row => {
      const student = row.student;
      const cells = columns.map(assignment => {
        const cell = row.cells.find(item => item.assignment.id === assignment.id) || {assignment, student, rate: null, status: 'unassigned', label: '—', pendingUpdate: false, late: false};
        return cellMarkup(cell);
      }).join('');
      return `<tr data-student-row="${h(student.id)}">
        <th scope="row" class="lo-student"><button type="button" class="lo-student-link" data-profile="${h(student.id)}" title="打开 ${h(student.name)} 的学生档案">${highlightText(student.name, filter.query)}</button><small class="lo-login-name">${h(student.username || '')}</small><span class="lo-compact-score"><span class="lo-band-pill" data-band="${row.band?.level||''}">${formatPercent(row.average)}</span><span aria-label="近期变化">${row.trend==null?'—':trendLabel(row.trend)+' pp'}</span></span></th>
        <td class="lo-ap">${row.apEstimates.map(({course,level})=>`<span class="lo-band-pill" data-band="${level}" title="${h(courseLabel(course))} · 预估 AP ${level} 分">${row.apEstimates.length>1?h(subjectInfo(course).short)+' ':''}${level}</span>`).join('')||'—'}</td>
        ${trendMarkup(row)}
        <td class="lo-avg">${averageMarkup(row)}</td>
        ${cells}
      </tr>`;
    }).join('');
    const empty = rows.length ? '' : `<tr><td class="lo-matrix-empty" colspan="${columns.length + 4}"><p>当前范围没有可显示的学生。</p><p class="lo-note">调整班级、单元或时间范围，或先把学生加入班级。</p></td></tr>`;
    matrixHost.style.setProperty('--lo-cols', String(columns.length));
    matrixHost.innerHTML = head + `<tbody>${body}${empty}</tbody>`;
    if (truncated > 0) $('#lo-count').textContent += ` · 矩阵显示最近 ${columns.length} 次作业`;
    const scrollTop = memory.get('scrollTop', 0), scrollLeft = memory.get('scrollLeft', 0);
    scrollHost.scrollTop = scrollTop;
    scrollHost.scrollLeft = scrollLeft;
    applyRoving();
  }

  function cellMarkup(cell) {
    const band = cell.status === 'graded' && cell.rate !== null ? scoreBand(cell.rate) : null;
    const short = {pending: '待复核', attention: '待处理', todo: '进行中', missing: '未交', absent: '留空', unassigned: '未分配'};
    const label = cell.status==='conflict'?'待选定':cell.rate === null ? '—' : formatPercent(cell.rate);
    const isSelected = Boolean(selected && selected.studentId === cell.student.id && selected.assignmentId === cell.assignment.id);
    const makeup=cell.status==='graded'&&cell.sourceAssignment&&cell.sourceAssignment.id!==cell.assignment.id;
    const detail = cell.rate === null ? cell.label : `${formatPercent(cell.rate)}${cell.pendingUpdate ? '，新版本待更新' : ''}`;
    const offline = cell.status!=='conflict' && Boolean(cell.required || cell.record?.grade);
    const aria = `${cell.student.name}，${cell.assignment.title || assignmentLabel(cell.assignment)}，${detail}${makeup?'，补考':''}${offline ? '，双击可修改成绩，留空不计均分' : ''}`;
    return `<td class="lo-cell-td"><button type="button" class="lo-cell${isSelected ? ' selected' : ''}" data-cell data-s="${h(cell.student.id)}" data-a="${h(cell.assignment.id)}" ${offline ? 'data-offline="true"' : ''} ${band ? `data-band="${band.level}"` : ''} data-status="${cell.status}" aria-pressed="${isSelected}" aria-label="${h(aria)}" data-tip-title="${h(cell.sourceAssignment?.title || cell.assignment.title || assignmentLabel(cell.assignment))}" data-tip-score="${h(cell.record?.grade ? cell.record.grade.total+' / '+cell.record.grade.maxPoints : cell.label)}" data-tip-date="${h(longDate(workDate(cell.assignment)))}" data-tip-state="${h(cell.label)}" tabindex="-1">${cell.record?.grade?.scoreSources?scoreSources(cell.record.grade):''}${cell.pendingUpdate ? '<i class="lo-pending" aria-hidden="true"></i>' : ''}<span>${h(label)}${makeup?' <small>补考</small>':''}</span></button></td>`;
  }

  function averageMarkup(row) {
    if (row.average === null) return '<span class="lo-avg-none">—</span>';
    const band = scoreBand(row.average);
    return `<span class="lo-avg-value lo-band-pill" data-band="${band ? band.level : ''}" title="平均 ${formatPercent(row.average)} · 已出分 ${row.published}/${row.total}">${formatPercent(row.average)}</span><small>${row.published}/${row.total}</small>`;
  }

  function trendMarkup(row) {
    const rates = row.cells.filter(cell => cell.rate !== null).slice(-6).map(cell => cell.rate);
    if (rates.length < 2) return '<td class="lo-trend"><span class="lo-muted">—</span></td>';
    const width = 54, height = 16, pad = 2;
    const min = Math.min(...rates), max = Math.max(...rates), span = Math.max(6, max - min);
    const points = rates.map((rate, index) => [pad + index * (width - pad * 2) / (rates.length - 1), height - pad - ((rate - min) / span) * (height - pad * 2)]);
    const last = points[points.length - 1];
    const change = row.trend;
    const tone = change === null ? '' : change > 0 ? 'up' : change < 0 ? 'down' : '';
    return `<td class="lo-trend" title="最近 ${rates.length} 次已发布成绩：${rates.map(rate => formatPercent(rate)).join('、')}"><svg class="lo-spark" viewBox="0 0 ${width} ${height}" aria-hidden="true"><polyline points="${points.map(point => point.map(value => round(value)).join(',')).join(' ')}"></polyline><circle cx="${round(last[0])}" cy="${round(last[1])}" r="2.2"></circle></svg><span class="lo-trend-change ${tone}">${change === null ? '' : trendLabel(change)}</span></td>`;
  }

  function applyRoving() {
    const cells = $$('[data-cell]');
    cells.forEach(cell => { cell.tabIndex = -1; });
    const active = root.querySelector('[data-cell].selected') || cells[0];
    if (active) active.tabIndex = 0;
  }

  function paintSelection() {
    $$('[data-cell]').forEach(cell => {
      const on = Boolean(selected && cell.dataset.s === selected.studentId && cell.dataset.a === selected.assignmentId);
      cell.classList.toggle('selected', on);
      cell.setAttribute('aria-pressed', String(on));
      cell.tabIndex = on ? 0 : -1;
    });
  }

  // ---------- mobile student list ----------
  function renderList(rows) {
    listHost.innerHTML = rows.map(row => {
      const chip = rowStatus(row);
      const recent = row.cells.filter(cell => cell.rate !== null).slice(-3).reverse();
      return `<details class="lo-student-card" data-card="${h(row.student.id)}">
        <summary>
          <span class="lo-avatar" aria-hidden="true">${h(initial(row.student.name))}</span>
          <span class="lo-card-main"><strong>${highlightText(row.student.name, filter.query)} <span class="lo-band-pill" data-band="${row.band?.level || ''}">${formatPercent(row.average)}</span></strong><small>完成 ${row.submitted}/${row.total} · 已出分 ${row.published}${row.openCorrections ? ` · 待订正 ${row.openCorrections}` : ''}</small></span>
          <span class="lo-chip" data-tone="${chipTone(chip.key)}">${h(chip.label)}</span>
          <span class="lo-chevron" aria-hidden="true">›</span>
        </summary>
        <div class="lo-card-body">
          ${recent.length ? `<div class="lo-mini-scores">${recent.map(cell => `<div class="lo-mini"><small>${h((cell.assignment.title || assignmentLabel(cell.assignment)))} · ${h(monthDay(workDate(cell.assignment)))}</small><strong>${cell.record?.grade ? `${cell.record.grade.total}/${cell.record.grade.maxPoints}` : formatPercent(cell.rate)}</strong><span data-band="${scoreBand(cell.rate)?.level || ''}">${formatPercent(cell.rate)}</span></div>`).join('')}</div>` : '<p class="lo-note">还没有已发布成绩。</p>'}
          <div class="lo-card-actions"><button type="button" class="lo-btn" data-profile="${h(row.student.id)}">查看学生档案</button><button type="button" class="lo-btn" data-card-cell="${h(row.student.id)}">查看最近作业详情</button></div>
        </div>
      </details>`;
    }).join('') || '<p class="lo-list-empty">没有匹配的学生。</p>';
  }

  // ---------- student profiles ----------
  function renderStudents(rows) {
    const host = $('#lo-profile-list');
    host.innerHTML = rows.map(row => {
      const chip = rowStatus(row);
      const on = row.student.id === profileId;
      return `<button type="button" class="lo-profile-row${on ? ' active' : ''}" data-profile="${h(row.student.id)}" aria-pressed="${on}">
        <span class="lo-profile-row-main"><strong>${highlightText(row.student.name, filter.query)}</strong><small><span class="lo-band-pill" data-band="${row.band?.level || ''}">${formatPercent(row.average)}</span> 平均 · 已出分 ${row.published}/${row.total}</small></span>
        <span class="lo-chip" data-tone="${chipTone(chip.key)}">${h(chip.label)}</span>
      </button>`;
    }).join('') || '<p class="lo-list-empty">没有匹配的学生。</p>';
    renderProfile(rows);
  }

  function renderProfile(rows) {
    const host = $('#lo-profile');
    const layout = $('#lo-profile-layout');
    const row = rows.find(item => item.student.id === profileId) || null;
    layout.dataset.mobileDetail = row ? 'true' : 'false';
    if (!row) {
      const attention = [...rows].filter(item => item.missing || item.needsReview || item.openCorrections).sort((a, b) => (b.missing + b.needsReview + b.openCorrections) - (a.missing + a.needsReview + a.openCorrections)).slice(0, 5);
      host.innerHTML = `<div class="lo-detail-empty"><h2>选择一名学生</h2><p>查看学习表现、技能分布和逐次成绩。</p>${attention.length ? `<h3>需要关注</h3><ul class="lo-attention-list">${attention.map(item => `<li><button type="button" class="lo-attention" data-profile="${h(item.student.id)}"><span>${h(item.student.name)}</span><small>${item.missing ? `待交 ${item.missing}` : ''}${item.missing && item.needsReview ? ' · ' : ''}${item.needsReview ? `待复核 ${item.needsReview}` : ''}${!item.missing && !item.needsReview ? `待订正 ${item.openCorrections}` : ''}</small></button></li>`).join('')}</ul>` : ''}</div>`;
      return;
    }
    const profile = studentProfile(data, row.student, context.assignments);
    const chip = rowStatus(profile.row);
    const recent = profile.recent;
    const types = typeBreakdown(data, row.student.id, context.assignments);
    const corrections = correctionSummary(data, row.student.id, context.assignments);
    const allClasses = [...(data.classes || []), ...classes];
    const allTimeStudentAssignments = scopedAssignments(data, {
      classId: '',
      unit: filter.unit,
      period: 'all',
      assignmentId: filter.assignmentId,
    });
    const recentCutoff = Date.now() - 28 * 86400000;
    const hwAssignments = profileHwPeriod === '4w'
      ? allTimeStudentAssignments.filter(a => {
          const stamp = Date.parse(workDate(a));
          return !Number.isFinite(stamp) || stamp >= recentCutoff;
        })
      : allTimeStudentAssignments;
    const hw = studentHomeworkSummary(data, row.student, hwAssignments, {classId: '', classes: allClasses});
    const allTimeCount = profileHwPeriod === 'all'
      ? hw.total
      : studentHomeworkSummary(data, row.student, allTimeStudentAssignments, {classId: '', classes: allClasses}).total;
    const olderCount = Math.max(0, allTimeCount - hw.total);
    const hwGradedCount = hw.submitted.filter(item => item.cell.status === 'graded').length;
    if (profileHwCourse !== 'all' && !hw.courses.some(c => c.id === profileHwCourse)) profileHwCourse = 'all';
    const courseFilterMatch = item => profileHwCourse === 'all' || item.course.id === profileHwCourse;
    const courseScopedAll = hw.all.filter(courseFilterMatch);
    const courseScopedUnsubmitted = hw.unsubmitted.filter(courseFilterMatch);
    const courseScopedSubmitted = hw.submitted.filter(courseFilterMatch);
    const courseBadgeMarkup = course => `<span class="lo-course-tag" data-course-tone="${h(course.tone)}">${h(course.label)}</span>`;
    const homeworkRowMarkup = item => {
      const own = item.grade;
      const dateText = item.assignment.dueAt
        ? `截止 ${monthDay(item.assignment.dueAt)}`
        : monthDay(workDate(item.assignment));
      const metaBits = [dateText, item.isOffline ? '线下' : '', item.late ? '迟交' : ''].filter(Boolean).join(' · ');
      return `<li><button type="button" class="lo-history-row" data-history-cell data-submitted="${item.submitted}" data-course="${h(item.course.id)}" data-s="${h(row.student.id)}" data-a="${h(item.assignment.id)}">
        <span class="lo-history-main">
          <span class="lo-history-line">${courseBadgeMarkup(item.course)}<span class="lo-history-name">${h(item.assignment.title || assignmentLabel(item.assignment))}</span></span>
          ${metaBits ? `<small class="lo-history-meta">${h(metaBits)}</small>` : ''}
        </span>
        <span class="lo-chip" data-tone="${h(item.tone)}">${h(item.statusLabel)}</span>
        <span class="lo-history-score">${own && own.total != null ? `${own.total}<small>/${own.maxPoints}</small>` : '—'}</span>
        <span class="lo-band-pill" data-band="${item.rate === null ? '' : (scoreBand(item.rate)?.level || '')}">${formatPercent(item.rate)}</span>
      </button></li>`;
    };
    const homeworkListMarkup = (() => {
      if (!hw.total) return '<p class="lo-note">当前范围内还没有该学生的作业记录。</p>';
      if (profileHwStatus === 'unsubmitted') {
        return courseScopedUnsubmitted.length
          ? `<ul class="lo-history">${courseScopedUnsubmitted.map(homeworkRowMarkup).join('')}</ul>`
          : '<p class="lo-note">当前筛选下没有未交作业。</p>';
      }
      if (profileHwStatus === 'submitted') {
        return courseScopedSubmitted.length
          ? `<ul class="lo-history">${courseScopedSubmitted.map(homeworkRowMarkup).join('')}</ul>`
          : '<p class="lo-note">当前筛选下还没有已交作业。</p>';
      }
      if (!courseScopedAll.length) return '<p class="lo-note">当前筛选下没有作业记录。</p>';
      if (courseScopedUnsubmitted.length && courseScopedSubmitted.length) {
        return `<ul class="lo-history">
          <li class="lo-hw-group" data-group="unsubmitted"><span>未交作业</span><small>${courseScopedUnsubmitted.length} 份</small></li>
          ${courseScopedUnsubmitted.map(homeworkRowMarkup).join('')}
          <li class="lo-hw-group" data-group="submitted"><span>已交作业</span><small>${courseScopedSubmitted.length} 份</small></li>
          ${courseScopedSubmitted.map(homeworkRowMarkup).join('')}
        </ul>`;
      }
      return `<ul class="lo-history">${courseScopedAll.map(homeworkRowMarkup).join('')}</ul>`;
    })();
    const assignmentById = new Map((data.assignments || []).map(a => [a.id, a]));
    const observations = studentObservations(data, row.student, context.assignments, profile);
    profileReports.set(row.student.id, {
      title: `${row.student.name} · 学习建议`,
      items: observations,
      caption: `${profile.row.published}/${profile.row.total} 次已发布 · ${scopeCaption(context.stats)}`,
    });
    const prior=host.querySelector('[data-profile-evidence]');
    host.innerHTML = `<div class="lo-profile-head">
      <button type="button" class="lo-back lo-mobile-only" data-profile-back>← 返回学生列表</button>
      <div class="lo-profile-title"><div><h2>${h(row.student.name)}</h2><p>${[row.student.username,row.student.homeroom&&'行政班 '+row.student.homeroom,classLabel()].filter(Boolean).map(h).join(' · ')}</p></div><div class="lo-profile-head-actions"><a class="lo-btn lo-primary" href="${h(studentReportUrl(row.student.id,filter))}" target="_blank" rel="noopener">查看学习报告</a>${ai ? `<button type="button" class="lo-btn" data-ai-profile="${h(row.student.id)}">整理学习建议</button>` : ''}<a class="lo-btn" href="#work/gradebook/${encodeURIComponent(row.student.id)}">完整成绩轨迹</a></div></div>
      <div class="lo-profile-metrics">
        <div><span>平均</span><strong class="lo-band-pill" data-band="${profile.row.band?.level || ''}">${formatPercent(profile.row.average)}</strong></div>
        <div><span>已交 / 应交</span><strong>${hw.submittedCount}<small>/${hw.total}</small></strong></div>
        <div><span>未交作业</span><strong${hw.unsubmittedCount ? ' class="lo-metric-warn"' : ''}>${hw.unsubmittedCount}<small>${hw.overdueCount ? `（${hw.overdueCount} 逾期）` : ' 份'}</small></strong></div>
        <div><span>近期变化</span><strong>${profile.row.trend === null ? '—' : `${trendLabel(profile.row.trend)}${trendLabel(profile.row.trend) === '持平' ? '' : ' 分'}`}</strong></div>
      </div>
      <p class="lo-profile-chip"><span class="lo-chip" data-tone="${chipTone(chip.key)}">${h(chip.label)}</span>${profile.openCorrections ? `<span class="lo-chip" data-tone="warn">待订正 ${profile.openCorrections}</span>` : ''}${hw.total ? `<span class="lo-chip" data-tone="muted">已出分 ${hwGradedCount}/${hw.total}</span>` : ''}</p>
    </div>
    <section class="lo-profile-section lo-hw-section" data-profile-homework>
      <div class="lo-section-head lo-hw-head">
        <div>
          <h3>作业提交情况</h3>
          <small>${profileHwPeriod === 'all' ? '全部时间 · 全部所修课程' : '最近四周 · 全部所修课程'} · 已交 ${courseScopedSubmitted.length} · 未交 ${courseScopedUnsubmitted.length}${olderCount ? ` · 另有 ${olderCount} 份更早作业` : ''}</small>
        </div>
        <div class="lo-hw-controls">
          <button type="button" class="lo-btn lo-small" data-profile-hw-period="${profileHwPeriod === 'all' ? '4w' : 'all'}">${profileHwPeriod === 'all' ? '仅看近四周' : '查看全部时间'}</button>
          <div class="lo-hw-tabs" role="group" aria-label="按提交状态筛选作业">
            <button type="button" data-hw-status="all" aria-pressed="${profileHwStatus === 'all'}">全部 <b>${courseScopedAll.length}</b></button>
            <button type="button" data-hw-status="unsubmitted" data-has-missing="${courseScopedUnsubmitted.length > 0}" aria-pressed="${profileHwStatus === 'unsubmitted'}">未交 <b>${courseScopedUnsubmitted.length}</b></button>
            <button type="button" data-hw-status="submitted" aria-pressed="${profileHwStatus === 'submitted'}">已交 <b>${courseScopedSubmitted.length}</b></button>
          </div>
        </div>
      </div>
      ${hw.courses.length > 1 ? `<div class="lo-hw-courses" role="group" aria-label="按课程筛选作业">
        <button type="button" class="lo-course-filter" data-hw-course="all" aria-pressed="${profileHwCourse === 'all'}">全部课程 <small>${hw.total}</small></button>
        ${hw.courses.map(c => `<button type="button" class="lo-course-filter" data-hw-course="${h(c.id)}" data-course-tone="${h(c.tone)}" aria-pressed="${profileHwCourse === c.id}">${h(c.label)} <small>${c.total}</small></button>`).join('')}
      </div>` : ''}
      ${homeworkListMarkup}
    </section>
    <section class="cr-panel"><div class="cr-heading"><h3>最近订正</h3></div>${correctionLog(correctionProgress(row.cells.map(c=>c.record),data.mistakes).entries,h,{studentId:row.student.id})}</section>
    <div data-profile-evidence></div>
    <section class="lo-profile-section"><div class="lo-section-head"><h3>最近成绩</h3><small>${recent.length ? `最近 ${recent.length} 次已发布` : ''}</small></div>${recent.length ? `<ul class="lo-recent">${recent.map(cell => {
      const course = assignmentCourseBadge(cell.sourceAssignment || cell.assignment, allClasses);
      return `<li><a href="#work/review/${encodeURIComponent(cell.record?.latest?.id || '')}"><span class="lo-recent-name">${courseBadgeMarkup(course)}${h((cell.assignment.title || assignmentLabel(cell.assignment)))}<small>${h(monthDay(workDate(cell.assignment)))}</small></span><span class="lo-recent-score">${cell.record?.grade ? `${cell.record.grade.total}/${cell.record.grade.maxPoints}` : '—'}</span><span class="lo-band-pill" data-band="${scoreBand(cell.rate)?.level || ''}">${formatPercent(cell.rate)}</span></a></li>`;
    }).join('')}</ul>` : '<p class="lo-note">还没有已发布成绩。待复核的提交不会显示为 0 分。</p>'}</section>
    <section class="lo-profile-section"><div class="lo-section-head"><h3>优先复习的题</h3><small>${profile.weak.length ? `按得分率排序 · ${profile.mistakes} 道失分题` : ''}</small></div>${profile.weak.length ? `<ul class="lo-weak">${profile.weak.map(item => {
      const src = assignmentById.get(item.assignmentId);
      const course = src ? assignmentCourseBadge(src, allClasses) : null;
      return `<li><button type="button" data-open-question data-s="${h(row.student.id)}" data-a="${h(item.assignmentId)}" data-q="${h(item.questionId)}"><span class="lo-weak-prompt">${h(trim(item.prompt, 58))}</span><span class="lo-weak-meta">${course ? courseBadgeMarkup(course) : ''}${h(item.assignmentTitle || '')} · ${item.score}/${item.maxPoints}</span></button></li>`;
    }).join('')}</ul>` : '<p class="lo-note">这个范围内没有失分题记录。</p>'}</section>
    <section class="lo-profile-section"><div class="lo-section-head"><h3>成绩构成</h3><small>只统计已发布成绩</small></div>
      <dl class="lo-breakdown">
        <div><dt>选择题</dt><dd>${formatPercent(types.choice.rate)}<small>${types.choice.score}/${types.choice.total} 分 · ${types.choice.questions} 题</small></dd></div>
        <div><dt>书面题</dt><dd>${formatPercent(types.written.rate)}<small>${types.written.score}/${types.written.total} 分 · ${types.written.questions} 题</small></dd></div>
        <div><dt>订正状态</dt><dd>${corrections.open}<small>道待订正 · ${corrections.review} 道已提交 · ${corrections.verified} 道已验收 · ${corrections.mastered} 道自评掌握</small></dd></div>
      </dl>
    </section>
    <section class="lo-profile-section"><div class="lo-section-head"><h3>学习提醒</h3><button type="button" class="lo-btn lo-small" data-copy-report="profile">复制建议</button></div>
      ${observationsMarkup(observations)}
      <p class="lo-note">规则摘要 · 基于已发布成绩 · 非 AI 结论</p>
    </section>`;
    if(tab==='students'&&ctx.readEvidence){
      const slot=host.querySelector('[data-profile-evidence]'),key=JSON.stringify([row.student.id,filter.classId]);
      if(prior?.dataset.key===key){slot.replaceWith(prior);}
      else {slot.dataset.key=key;showTeacherEvidence(slot,{read:ctx.readEvidence,student:row.student.id,scope:filter.classId,h});}
    }
  }

  function classLabel() {
    return classes.find(item => item.id === filter.classId)?.name || '';
  }

  function observationsMarkup(items) {
    return `<ul class="lo-observations">${items.map(item => `<li class="lo-obs"><p>${h(item.text)}</p>${(item.evidence || []).filter(Boolean).length ? `<span class="lo-obs-evidence">${item.evidence.filter(Boolean).map(text => `<span class="lo-evidence">${h(text)}</span>`).join('')}</span>` : ''}</li>`).join('')}</ul>`;
  }

  function buildClassReport() {
    const items = classObservations(data, context.visible, context.assignments, context.stats);
    classReport = {title: `班级学情摘要 · ${[classLabel(),filter.homeroom].filter(Boolean).join(' · ') || '全部班级'}`, items, caption: scopeCaption(context.stats)};
    return classReport;
  }

  async function showLearningReport(){
    const ticket=++reportTicket,targets=fullReport.open?[paper]:tab==='reports'?[reportHub]:[];
    if(!targets.length)return;
    const paint=html=>{if(ticket===reportTicket&&!destroyed)for(const host of targets)host.innerHTML=html;};
    if(!filter.classId){
      paint('<div class="lo-pick-class"><h2>选择报告班级</h2>'+classes.map(c=>'<button type="button" class="lo-btn" data-report-class="'+h(c.id)+'">'+h(c.name)+'</button>').join('')+(classes.length?'':'<p>当前没有可查看的班级。</p>')+'</div>');
      return;
    }
    const report=classLearningReport(context,{name:[classLabel(),filter.homeroom].filter(Boolean).join(' · '),period:PERIODS.find(([id])=>id===filter.period)?.[1],
      unit:filter.unit?unitLabel(filter.unit):'',work:filter.assignmentId?context.assignments.find(a=>a.id===filter.assignmentId)?.title:''});
    const key=JSON.stringify([filter.classId,report.firstIds]);
    if(heatCache?.key!==key){
      const cls=filter.classId;
      const load=async()=>{
        const batches=[];
        for(let i=0;i<report.firstIds.length;i+=500)batches.push(await ctx.classTopics(cls,report.firstIds.slice(i,i+500)));
        return batches;
      };
      heatCache={key,promise:load()};
    }
    const cache=heatCache;
    try{
      if(!cache.batches){paint('<p class="lo-note" role="status">正在汇总班级章节表现…</p>');cache.batches=await cache.promise;}
      if(ticket!==reportTicket||destroyed)return;
      report.matrix=topicMatrix(report.people,cache.batches);
      paint(renderClassReport(report,{interactive:true}));
    }catch(error){
      if(heatCache===cache)heatCache=null;
      paint('<p role="alert">'+h(error.message||'暂时无法读取章节表现')+' <button type="button" class="lo-btn" data-report-retry>重试</button></p>');
    }
  }

  function openClassReport() {
    if (!context.stats) return;
    const report = buildClassReport();
    $('#lo-report-body').innerHTML = `${observationsMarkup(report.items)}<p class="lo-note">${h(report.caption)} · 规则摘要，非 AI 结论。</p><button type="button" class="lo-btn lo-primary lo-report-copy" data-copy-report="class">复制摘要</button>`;
    if (!reportSheet.open) reportSheet.showModal();
  }

  async function copyReport(kind) {
    const report = kind === 'profile' ? profileReports.get(profileId) : classReport;
    if (!report) { toast('暂无可复制的摘要'); return; }
    const text = reportText(report.title, report.items, report.caption);
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(text);
      toast('已复制摘要');
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      area.remove();
      toast(ok ? '已复制摘要' : '复制失败，请手动选择文本');
    }
  }

  // ---------- assignment diagnosis ----------
  function ensureDiag(diagnoses) {
    if (diagId && diagnoses.some(item => item.assignment.id === diagId)) return;
    const preferred = diagnoses.find(item => item.assignment.id === filter.assignmentId);
    const current = preferred || diagnoses.find(item => item.published > 0) || diagnoses[0];
    diagId = current ? current.assignment.id : '';
    diagQuestion = '';
    if (preferred) diagOpen = true;
  }

  function renderDiagnosis(diagnoses) {
    if (!diagnoses.length) {
      diagList.innerHTML = '';
      diagHost.innerHTML = `<div class="lo-detail-empty"><h2>这个范围还没有作业</h2><p>调整单元、时间范围或作业筛选后再看诊断。</p></div>`;
      diagLayout.dataset.open = 'false';
      return;
    }
    ensureDiag(diagnoses);
    diagList.innerHTML = diagnoses.slice().sort((a,b)=>newestAssignmentFirst(a.assignment,b.assignment)).map(item => {
      const assignment = item.assignment;
      return `<button type="button" class="lo-diag-item" data-diag="${h(assignment.id)}" aria-pressed="${assignment.id === diagId}">
        <span class="lo-diag-name">${h(assignmentLabel(assignment))}</span>
        <span class="lo-diag-date">${h(monthDay(workDate(assignment)))} · ${h(TYPES[assignment.format] || assignment.format || '作业')}</span>
        <span class="lo-diag-meta">${item.published ? `${item.published} 份已发布 · 平均 ${formatPercent(item.average)}` : '尚无已发布成绩'}</span>
      </button>`;
    }).join('');
    const current = diagnoses.find(item => item.assignment.id === diagId);
    diagHost.innerHTML = current ? diagMarkup(current) : '';
    diagLayout.dataset.open = String(wide.matches || diagOpen);
  }

  function questionRowMarkup(diagnosis, question, index) {
    const choice = question.type === 'choice';
    const rate = choice ? question.rate : question.scoreRate;
    const top = Math.max(1, ...question.distribution.map(item => item.count));
    return `<button type="button" class="lo-qrow" data-diag-question="${h(question.id)}" title="查看第 ${index + 1} 题原题与班级数据">
      <span class="lo-qrow-index">${h(/^\d+$/.test(question.id)?question.id:index+1)}${question.corrected?'<small data-cr-state="passed">订正 '+question.corrected+'</small>':''}</span>
      <span class="lo-qrow-type">${h(TYPES[question.type] || question.type || '题')}</span>
      <span class="lo-qrow-rate">${accuracyBadge(rate)}</span>
      <span class="lo-qrow-sample">${question.graded}</span>
      <span class="lo-mini-dist" aria-hidden="true">${choice ? question.distribution.map(item => `<i style="height:${Math.max(6, Math.round(item.count / top * 100))}%"></i>`).join('') : '—'}</span>
    </button>`;
  }

  function diagMarkup(diagnosis) {
    const assignment = diagnosis.assignment;
    const unit = assignment.libraryUnit ? `${assignment.libraryUnit} · ` : '';
    return `<div class="lo-diag-body">
      <button type="button" class="lo-back lo-mobile-only" data-diag-back>← 返回作业列表</button>
      <header class="lo-diag-head"><div><h2>${h(assignment.title || assignmentLabel(assignment))}</h2><p>${h(unit)}${h(TYPES[assignment.format] || '作业')}${assignment.dueAt ? ` · 截止 ${h(longDate(assignment.dueAt))}` : ''}</p></div><div class="lo-diag-actions">${ctx.launchLecture?'<button class="lo-btn" data-lecture-cloud>课堂讲评</button>':''}${lectureItems().length?'<button type="button" class="lo-btn" data-lecture>已暂存的题单（'+lectureItems().length+'）</button>':''}<details class="lo-assignment-tools"><summary>作业工具</summary><div>${ai?`<button type="button" class="lo-btn lo-primary" data-ai-assignment="${h(assignment.id)}" ${diagnosis.published?'':'disabled title="有已公布成绩后可查看"'}>分析这份作业</button>`:''}${link(`work/overview/${assignment.id}`, '查看作业')}</div></details></div></header>
      <p class="lo-diag-summary">已出分 ${diagnosis.published} 份 · 作业均分 ${accuracyBadge(diagnosis.average)}</p>
      <section class="lo-diag-section"><div class="lo-section-head"><h3>每题正确率与选项分布 <small>${diagnosis.questions.length} 题</small></h3><label>排序 <select id="lo-diag-order">${[['number','原题号'],['asc','正确率从低到高'],['desc','正确率从高到低']].map(([key,text])=>`<option value="${key}" ${key===diagOrder?'selected':''}>${text}</option>`).join('')}</select></label></div>
        ${diagnosis.questions.length ? `<div class="lo-qtable" role="table" aria-label="题目诊断">
          <div class="lo-qtable-head" role="row"><span role="columnheader">题号</span><span role="columnheader">类型</span><span role="columnheader">${diagnosis.questions.every(question => question.type === 'choice') ? '正确率' : diagnosis.questions.every(question => question.type !== 'choice') ? '得分率' : '正确率/得分率'}</span><span role="columnheader">样本</span><span role="columnheader">选项分布</span></div>
          ${orderedDiagnosisQuestions(diagnosis.questions,diagOrder).map(({question,index})=>questionRowMarkup(diagnosis,question,index)).join('')}
        </div>` : '<p class="lo-note">这份作业没有题目级评分数据，附件与作答可在复核页查看。</p>'}
      </section>
      <section class="lo-diag-section"><div class="lo-section-head"><h3>书面题得分率</h3><small>由低到高 · 至多 3 题</small></div>
        ${diagnosis.weakWritten.length ? `<ul class="lo-weak">${diagnosis.weakWritten.map(question => `<li><button type="button" data-diag-question="${h(question.id)}"><span class="lo-weak-prompt">${h(trim(question.prompt, 64))}</span><span class="lo-weak-meta">${h(TYPES[question.type] || '简答')} · 平均 ${question.average}/${question.maxPoints} · 得分率 ${accuracyBadge(question.scoreRate)}</span></button></li>`).join('')}</ul>` : `<p class="lo-note">${diagnosis.questions.some(question => question.type !== 'choice') ? '书面题样本不足，暂不排序。' : '这份作业没有书面题；选择题的薄弱项见上方正确率。'}</p>`}
      </section>
      <section class="lo-diag-section"><div class="lo-section-head"><h3>知识标签得分率</h3><small>由低到高</small></div>
        ${diagnosis.knowledge.length ? `<ul class="lo-tags">${diagnosis.knowledge.map(item => `<li><span class="lo-chip">${h(item.knowledge)}</span><strong>${accuracyBadge(item.rate)}</strong><small>${item.graded} 题次</small></li>`).join('')}</ul>` : '<p class="lo-note">题目标签不足，暂不能聚合。</p>'}
      </section>
    </div>`;
  }

  function originalQuestion(assignment,question,showKey=true){return renderOriginalPaper(h,assignment,question,showKey);}
  function lectureClass(a){
    const ids=(a.classIds||[]).map(x=>String(x).replace(/^bookself-class:/,''));
    return [filter.classId,state.classId,...(ids.length===1?ids:[])].map(x=>String(x||'').replace(/^bookself-class:/,'')).find(x=>ids.includes(x))||'';
  }
  function mountOriginals(host){
    mountOriginalReaders(host,originalReaders,ai,()=>destroyed,ctx.prepareOriginalPDF);
    const pick=host.querySelector('[data-lecture-pick]'),d=context.diagnoses?.find(x=>x.assignment.id===diagId),q=d?.questions.find(x=>x.id===diagQuestion);
    if(!ctx.lectureSync||!pick||!q)return;
    const cls=lectureClass(d.assignment);pick.disabled=true;
    if(!cls){pick.textContent='请先选择讲评班级';return;}
    ctx.lectureSync(cls,d.assignment,q).then(inList=>{
      if(!pick.isConnected||destroyed)return;pick.disabled=false;pick.setAttribute('aria-pressed',String(inList));pick.textContent=inList?'从讲评单移除':'加入课堂讲评';
    }).catch(()=>{if(pick.isConnected)pick.textContent='暂时无法读取讲评单';});
  }
  function disposeOriginals(){for(const reader of originalReaders.values())reader.destroy();originalReaders.clear();}

  function diagDetailMarkup() {
    const current = (context.diagnoses || []).find(item=>item.assignment.id===diagId);
    const question = current?.questions.find(q=>q.id===diagQuestion);
    if (!question) {
      const weak = current ? current.weakWritten.slice(0, 3) : (context.diagnoses || []).flatMap(item => item.weakWritten.slice(0, 1)).slice(0, 3);
      return `<div class="lo-detail-empty"><h2>${current ? `作业诊断 · ${h(current.assignment.title || assignmentLabel(current.assignment))}` : '作业诊断'}</h2><p>选择题号，查看完整原题和本班的作答情况。</p>${current ? `<h3>本份作业</h3><p class="lo-note">已发布 ${current.published} 份 · 平均 ${formatPercent(current.average)} · ${current.questions.length} 题${current.knowledge.length ? ` · 得分率最低的标签「${h(current.knowledge[0].knowledge)}」${accuracyBadge(current.knowledge[0].rate)}` : ''}</p>` : ''}${weak.length ? `<h3>书面题得分率 · 由低到高</h3><ul class="lo-weak">${weak.map(item => `<li><button type="button" data-diag-question="${h(item.id)}"><span class="lo-weak-prompt">${h(trim(item.prompt, 48))}</span><span class="lo-weak-meta">${h(TYPES[item.type] || '简答')} · 得分率 ${accuracyBadge(item.scoreRate)}</span></button></li>`).join('')}</ul>` : ''}</div>`;
    }
    const diagnosis = current;
    const choice = question.type === 'choice';
    const rate = choice ? question.rate : question.scoreRate;
    const total = question.distribution.reduce((sum, item) => sum + item.count, 0) || 1;
    return `<div class="lo-detail-inner lo-question-inspector">
      <header class="lo-detail-head"><div><h2>第 ${h(/^\d+$/.test(question.id)?question.id:diagnosis.questions.indexOf(question)+1)} 题 · ${h(TYPES[question.type] || '题目')}</h2><p>${h(assignmentLabel(diagnosis.assignment))}${question.knowledge ? ` · ${h(question.knowledge)}` : ''}</p></div><button type="button" class="lo-btn lo-icon" data-close-detail aria-label="关闭详情"><span aria-hidden="true">×</span></button></header>
      <div class="lo-question-summary"><span>${choice ? '首次正确率' : '首次得分率'} <strong>${accuracyBadge(rate)}</strong></span><span>${choice ? question.correct+'/'+question.graded+' 份全对' : '平均 '+question.average+' / '+question.maxPoints+' 分'}</span></div>
      ${question.corrected||question.recoveredPoints?`<p class="lo-note">订正后达标率 ${accuracyBadge(question.afterRate)} · 补回 ${question.recoveredPoints} 分</p>`:''}
      ${question.correctedStudents?.length ? '<details><summary>订正通过（'+question.correctedStudents.length+'）</summary>'+question.correctedStudents.map(id=>h(context.rows.find(r=>r.student.id===id)?.student.name||'学生')).join('、')+'</details>' : ''}
      ${originalQuestion(diagnosis.assignment,question)}
      ${choice ? `<h3>选项分布 <small>已记录 ${question.answered} 份${question.unanswered?' · 未记录 '+question.unanswered+' 份':''}</small></h3>` : ''}
      ${choice ? `<div class="lo-distribution" role="list" aria-label="选项分布">
        ${question.distribution.map(item => `<div class="lo-dist-row" role="listitem"><span class="lo-dist-label">${h(item.label)}</span><div class="lo-dist-track"><i style="width:${Math.round(item.count / total * 100)}%"></i></div><span class="lo-dist-count">${item.count}</span></div>`).join('')}
      </div>` : ''}
      <footer>${ctx.lectureSync&&lectureClass(diagnosis.assignment)?'<button type="button" class="lo-btn" data-live-question>讲这道题</button>':''}<button type="button" class="lo-btn" data-lecture-pick aria-pressed="${lectureIds.has(lectureKey(diagnosis.assignment,question))}">${lectureIds.has(lectureKey(diagnosis.assignment,question))?'从讲评单移除':'加入课堂讲评'}</button>${choice?'<details><summary>统计口径</summary><p class="lo-note">只计当前版本且已记录选项的作答。</p></details>':''}</footer>
    </div>`;
  }

  function openDiagQuestion(id, trigger) {
    diagQuestion = id;
    diagTrigger = trigger || document.activeElement;
    memory.set({diagQuestion: id});
    renderDetail();
    if (!wide.matches && !sheet.open) openSheet(diagTrigger);
    if (sheet.open) {
      $('#lo-sheet-title').textContent = '题目详情';
      sheetBody.querySelector('[data-close-detail]')?.focus({preventScroll: true});
    }
  }

  // ---------- detail ----------
  function findSelection() {
    if (!selected) return null;
    const row = context.rows.find(item => item.student.id === selected.studentId);
    if (!row) return null;
    let cell = row.cells.find(item => item.assignment.id === selected.assignmentId);
    if (!cell) {
      const extra = scopedAssignments(data, {classId: '', period: 'all'}).find(item => item.id === selected.assignmentId);
      if (extra) cell = cellsFor(data, row.student, [extra])[0];
    }
    return cell ? {row, cell} : null;
  }

  // ---------- AI drafts (teacher reviews before anything is published) ----------
  function aiScopePayload() {
    const studentId = tab === 'students' && profileId ? profileId : null;
    return {classId: filter.classId, unit: filter.unit || '', period: filter.period, ...(studentId ? {studentId} : {})};
  }

  function aiLoadingMarkup() {
    return '<div class="lo-ai-loading" role="status"><span class="lo-ai-spinner" aria-hidden="true"></span><p>正在根据本范围已发布成绩整理草稿，可能需要十几秒。</p><p class="lo-note">只发送匿名统计与题目编号，不发送学生姓名、附件或作答原文。</p></div>';
  }

  function aiErrorMarkup(message) {
    return `<div class="lo-ai-error" role="alert"><p>${h(message)}</p><div class="lo-sheet-actions"><button type="button" class="lo-btn" data-ai-again>重试</button><button type="button" class="lo-btn" data-close-ai>关闭</button></div></div>`;
  }

  async function openAiReport(studentId = null, assignmentId = null, retryScope=null) {
    if (!ai) return;
    if (!aiSheet.open) aiSheet.showModal();
    const payload = retryScope || {...(assignmentId ? {classId:filter.classId,assignmentId} : {...aiScopePayload(), ...(studentId ? {studentId} : {})}),...(filter.homeroom?{homeroom:filter.homeroom}:{})};
    lastAiScope=payload;aiReport=null;const generation=++aiGeneration;
    $('#lo-ai-title').textContent = payload.assignmentId ? '本次作业学情分析' : payload.studentId ? '个人学习建议草稿' : '班级学情分析草稿';
    aiBody.innerHTML = aiLoadingMarkup();
    try {
      const {report} = await ai('analytics/reports', {method: 'POST', body: payload});
      if(destroyed||generation!==aiGeneration)return;
      aiReport = report;
      renderAiDraft(report);
    } catch (error) {
      if(!destroyed&&generation===aiGeneration)aiBody.innerHTML = aiErrorMarkup(error.message || '暂时无法完成分析');
    }
  }

  function renderAiDraft(report) {
    aiBody.innerHTML = `<div class="lo-ai-report">${studyReportMarkup(report,{teacher:true})}
      <div class="lo-sheet-actions"><details class="action-disclosure"><summary>更多操作</summary><button type="button" class="lo-btn" data-ai-again>重新整理</button></details><button type="button" class="lo-btn" data-ai-edit>编辑草稿</button><button type="button" class="lo-btn lo-primary" data-ai-publish>确认发布</button></div>
    </div>`;
    aiBody.querySelector('[data-ai-edit]').onclick=()=>editAiDraft(report);
  }

  function editAiDraft(report){
    aiBody.innerHTML=`<form class="study-report-editor">
      <label>本次判断<textarea name="headline" maxlength="180" required>${h(report.headline||report.observations?.[0]?.text||'')}</textarea></label>
      ${(report.observations||[]).map((item,i)=>`<label>观察 ${i+1}<textarea name="observations" maxlength="180" required>${h(item.text)}</textarea></label>`).join('')}
      ${(report.nextSteps||[]).map((item,i)=>`<label>行动 ${i+1}<textarea name="nextSteps" maxlength="180" required>${h(item.text)}</textarea></label>`).join('')}
      <p role="status"></p><div class="lo-sheet-actions"><button type="button" class="lo-btn" data-ai-back>返回预览</button><button class="lo-btn lo-primary" type="submit">保存草稿</button></div></form>`;
    const form=aiBody.querySelector('form');
    form.onsubmit=async event=>{
      event.preventDefault();const button=form.querySelector('[type=submit]');button.disabled=true;
      try{
        const values=new FormData(form);
        const result=await ai('analytics/reports/'+encodeURIComponent(report.id)+'/draft',{method:'PUT',body:{revision:report.revision||1,
          headline:values.get('headline'),observations:values.getAll('observations'),nextSteps:values.getAll('nextSteps')}});
        aiReport=result.report;renderAiDraft(aiReport);
      }catch(e){form.querySelector('[role=status]').textContent=e.message;button.disabled=false;}
    };
  }

  function renderAiConfirm() {
    if (!aiReport) return;
    const personal = Boolean(aiReport.scope.studentId);
    aiBody.innerHTML = `<div class="lo-ai-confirm">
      <h3>确认发布这份草稿？</h3>
      <p>${personal ? '发布后，该学生会在「我的学习 > 老师的学习建议」看到这份内容。' : '班级汇总只作为教师存档，不会显示给学生。'}</p>
      <p class="lo-note">发布后数据变化不会自动改写已发布内容；如需更新请重新整理并再次发布。</p>
      <div class="lo-sheet-actions"><button type="button" class="lo-btn" data-ai-back>返回草稿</button><button type="button" class="lo-btn lo-primary" data-ai-confirm>确认发布</button></div>
    </div>`;
  }

  async function publishAiReport() {
    if (!aiReport || !ai) return;
    const personal = Boolean(aiReport.scope.studentId);
    aiBody.innerHTML = '<div class="lo-ai-loading" role="status"><span class="lo-ai-spinner" aria-hidden="true"></span><p>正在发布…</p></div>';
    try {
      const {report} = await ai(`analytics/reports/${encodeURIComponent(aiReport.id)}/publish`, {method: 'POST', body: {confirm: true, revision:aiReport.revision||1, ...(personal ? {audience: 'student'} : {audience: 'class'})}});
      aiReport = report;
      aiBody.innerHTML = `<div class="lo-ai-done" role="status"><h3>已发布</h3><p>${personal ? '学生现在可以在「我的学习」看到这份建议。' : report.scope?.assignmentId ? '本次作业的学情分析已存档。' : '班级汇总已存档。'}</p></div>`;
      const title = $('#lo-ai-title');
      if (title) title.textContent = personal ? '个人学习建议 · 已发布' : report.scope?.assignmentId ? '作业学情分析 · 已发布' : '班级学情分析 · 已发布';
      toast('已发布');
    } catch (error) {
      aiBody.innerHTML = aiErrorMarkup(error.message || '发布失败');
    }
  }

  function historyRowMarkup(report) {
  const status = report.status === 'published' ? '已发布' : report.status === 'revoked' ? '已撤回' : '草稿';
  const kind = report.scope?.assignmentId ? '作业分析 · '+h(report.assignmentTitle) : report.scope?.studentId ? '个人建议' : '班级分析';
  const localClass = (state.meta?.classes || []).find(item => item.id === report.scope?.classId);
  const who = report.scope?.studentId ? (report.studentName || '学生') : (report.className || localClass?.name || report.scope?.classId || '全部布置班级');
  const when = report.publishedAt || report.revokedAt || report.createdAt || '';
  const dateText = when ? new Date(when).toLocaleString('zh-CN', {month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit'}) : '';
  const actions = report.status === 'published'
    ? `<button type="button" class="lo-btn lo-small" data-hist-view="${h(report.id)}">查看</button><button type="button" class="lo-btn lo-small lo-danger" data-hist-revoke="${h(report.id)}">撤回</button>`
    : `<button type="button" class="lo-btn lo-small" data-hist-view="${h(report.id)}">查看</button>`;
  return `<li class="lo-hist-row"><div class="lo-hist-main"><strong>${kind} · ${h(who)}${report.scope?.homeroom?' · '+h(report.scope.homeroom):''}</strong><span class="lo-hist-meta">${h(dateText)} · ${report.stats?.students ?? '?'} 名学生 · ${report.stats?.assignments ?? '?'} 次作业</span></div><span class="lo-chip" data-tone="${report.status === 'published' ? 'good' : report.status === 'revoked' ? 'muted' : 'warn'}">${status}</span><div class="lo-hist-actions">${actions}</div></li>`;
}

async function openHistory() {
  if (!ai) return;
  histSheet.showModal();
  histBody.innerHTML = '<div class="lo-ai-loading"><span class="lo-ai-spinner" aria-hidden="true"></span><p>正在读取报告…</p></div>';
  try {
    const {reports} = await ai('analytics/reports');
    renderHistory((reports || []).filter(r=>!filter.homeroom||r.scope?.homeroom===filter.homeroom));
  } catch (error) {
    histBody.innerHTML = `<div class="lo-ai-error"><h3>读取报告失败</h3><p>${h(error.message || '请稍后重试。')}</p><div class="lo-sheet-actions"><button type="button" class="lo-btn" data-close-history>关闭</button><button type="button" class="lo-btn lo-primary" data-hist-retry>重试</button></div></div>`;
  }
}

function renderHistory(reports) {
  if (!reports.length) {
    histBody.innerHTML = `<div class="lo-ai-done"><h3>还没有报告</h3><p>在「分析学情」或「整理学习建议」里整理草稿，确认发布后会出现在这里。</p></div>`;
    return;
  }
  histBody.innerHTML = `<ul class="lo-hist-list">${reports.map(historyRowMarkup).join('')}</ul><p class="lo-note">已撤回的个人建议会立即从学生「我的学习」消失；班级分析只作为教师档案。</p>`;
}

async function openHistoryReport(reportId) {
  histBody.innerHTML = '<div class="lo-ai-loading"><span class="lo-ai-spinner" aria-hidden="true"></span><p>正在读取报告…</p></div>';
  try {
    const {report} = await ai('analytics/reports/' + encodeURIComponent(reportId));
    histBody.innerHTML = `<div class="lo-ai-report">${studyReportMarkup(report,{teacher:true})}<div class="lo-sheet-actions"><button type="button" class="lo-btn" data-hist-back>返回列表</button></div></div>`;
    if(report.status==='draft'){
      const edit=document.createElement('button');edit.type='button';edit.className='lo-btn';edit.textContent='继续编辑';
      histBody.querySelector('.lo-sheet-actions').prepend(edit);
      edit.onclick=()=>{histSheet.close();aiReport=report;renderAiDraft(report);aiSheet.showModal();};
    }
  } catch (error) {
    histBody.innerHTML = `<div class="lo-ai-error"><h3>读取失败</h3><p>${h(error.message || '请稍后重试。')}</p><div class="lo-sheet-actions"><button type="button" class="lo-btn" data-hist-back>返回列表</button></div></div>`;
  }
}

function confirmHistoryRevoke(reportId) {
  histBody.innerHTML = `<div class="lo-ai-confirm"><h3>撤回这份报告？</h3><p>撤回后学生不再看到这份建议；历史记录会保留为「已撤回」，可以查看但不能恢复。</p><div class="lo-sheet-actions"><button type="button" class="lo-btn" data-hist-back>取消</button><button type="button" class="lo-btn lo-danger" data-hist-confirm="${h(reportId)}">确认撤回</button></div></div>`;
}

async function revokeHistoryReport(reportId) {
  try {
    await ai('analytics/reports/' + encodeURIComponent(reportId) + '/revoke', {method: 'POST', body: {confirm: true}});
    toast('报告已撤回');
    await openHistory();
  } catch (error) {
    toast(error.message || '撤回失败');
  }
}

function renderDetail() {
    disposeOriginals();
    if (tab === 'diagnosis') {
      const markup = diagDetailMarkup();
      detailHost.innerHTML = markup;
      if (sheet.open) {
        sheetBody.innerHTML = markup;
        $('#lo-sheet-title').textContent = diagQuestion ? '题目详情' : '作业诊断';
        mountOriginals(sheetBody);
      }else if(wide.matches)mountOriginals(detailHost);
      return;
    }
    const found = findSelection();
    const markup = found ? detailMarkup(found.row, found.cell) : emptyDetailMarkup();
    detailHost.innerHTML = markup;
    if (sheet.open) {
      sheetBody.innerHTML = markup;
      if(selected?.questionId)mountOriginals(sheetBody);
      $('#lo-sheet-title').textContent = found ? `${found.row.student.name} · ${(found.cell.assignment.title || assignmentLabel(found.cell.assignment))}` : '成绩详情';
    }
  }

  function emptyDetailMarkup() {
    const attention = context.visible.filter(row=>row.missing||row.needsReview||row.openCorrections).sort((a, b) => (b.missing + b.needsReview + b.openCorrections) - (a.missing + a.needsReview + a.openCorrections)).slice(0, 4);
    const weak=context.diagnoses.flatMap(d=>d.knowledge.map(item=>({...item,assignment:d.assignment})))
      .filter(item=>item.rate!=null&&item.rate<60).sort((a,b)=>a.rate-b.rate)
      .filter((item,index,items)=>items.findIndex(other=>other.knowledge===item.knowledge)===index).slice(0,3);
    return `<div class="lo-detail-empty">
      <h2>从矩阵选择一名学生</h2>
      <p>点击任一成绩可查看原题、本人作答与班级数据。双击可改分，手机点开详情后选择「修改成绩」。矩阵内可用方向键移动，Enter 打开。</p>
      ${attention.length ? `<h3>优先关注</h3><ul class="lo-attention-list">${attention.map(row => `<li><button type="button" class="lo-attention" data-profile="${h(row.student.id)}"><span>${h(row.student.name)}</span><small>${row.missing ? `待交 ${row.missing}` : ''}${row.missing && row.needsReview ? ' · ' : ''}${row.needsReview ? `待复核 ${row.needsReview}` : ''}${row.openCorrections ? `${row.missing || row.needsReview ? ' · ' : ''}待订正 ${row.openCorrections}` : ''}</small></button></li>`).join('')}</ul>` : ''}
      ${weak.length?`<h3>薄弱知识点</h3><ul class="lo-attention-list">${weak.map(item=>`<li><button type="button" class="lo-attention" data-weak-assignment="${h(item.assignment.id)}"><span>${h(item.knowledge)} ${accuracyBadge(item.rate)}</span><small>${h(assignmentLabel(item.assignment))} ›</small></button></li>`).join('')}</ul>`:''}
      <p class="lo-note">五色为课堂得分率参考分档（见「更多 → 图例」），非 AP 官方换算；留空不计均分，明确录入的 0 分计入均分。</p>
    </div>`;
  }

  function detailMarkup(row, cell) {
    if(cell.status==='conflict')return '<div class="lo-detail-empty"><h2>待选定成绩</h2><p>这名学生有多份已出分试卷。请在作业管理中打开该考试的「补考成绩归并」，选择计入的试卷。</p></div>';
    const assignment = cell.sourceAssignment || cell.assignment;
    const record = cell.record;
    const grade = record?.grade;
    const allClasses = [...(data.classes || []), ...classes];
    const course = assignmentCourseBadge(assignment, allClasses);
    const cellInfo = studentHomeworkSummary(data, row.student, [cell.assignment], {classId: filter.classId, classes: allClasses}).all[0];
    const stats = questionCache.get(assignment.id) || (assignment.questions?.length ? questionStats(context.diagnosticData||data, assignment.id) : null);
    if (stats) questionCache.set(assignment.id, stats);
    const summary = stats || {questions: [], graded: 0};
    const current = selected?.questionId && selected.studentId === row.student.id && selected.assignmentId === cell.assignment.id ? summary.questions.find(question => question.id === selected.questionId) : null;
    if (current) return questionMarkup(row, {...cell,assignment}, summary, current);
    const own = grade?.questions || [];
    return `<div class="lo-detail-inner">
      <header class="lo-detail-head">
        <div><h2>${h(row.student.name)}</h2><p class="lo-detail-work"><span class="lo-course-tag" data-course-tone="${h(course.tone)}">${h(course.label)}</span><span>${h(assignment.title || assignmentLabel(assignment))}</span></p></div>
        <button type="button" class="lo-btn lo-icon" data-close-detail aria-label="关闭详情"><span aria-hidden="true">×</span></button>
      </header>
      <div class="lo-detail-score">
        <strong>${grade?.total != null ? `${grade.total}<small>/${grade.maxPoints}</small>` : '—'}</strong>
        <span class="lo-chip" data-tone="${h(cellInfo?.tone || (cell.status === 'graded' ? 'good' : 'muted'))}">${h(cellInfo?.statusLabel || (cell.status === 'graded' ? '已出分' : cell.label))}</span>
        ${cell.pendingUpdate ? '<span class="lo-chip" data-tone="warn">新版本待更新</span>' : ''}
        ${cell.late ? '<span class="lo-chip">迟交</span>' : ''}
        ${grade?.manualTotal ? '<span class="lo-chip">教师已改分</span>' : ''}
      </div>
      <dl class="lo-detail-meta">
        <div><dt>截止</dt><dd>${h(assignment.dueAt ? longDate(assignment.dueAt) : '不限')}</dd></div>
        <div><dt>最近提交</dt><dd>${h(record?.latest?.submittedAt ? longDate(record.latest.submittedAt) : '尚未提交')}</dd></div>
        <div><dt>班级平均</dt><dd>${formatPercent(cellAverage(cell.assignment.id))}</dd></div>
      </dl>
      <div class="lo-detail-links">
        ${cell.required || grade ? '<button type="button" class="lo-btn" data-edit-score>修改成绩</button>' : ''}
        ${record?.effective?.id && (assignment.offline||assignment.format==='score') && own.some(q=>Number.isFinite(q.score)) ? link(`work/review/${record.effective.id}/matrix`, '逐题作答') : record?.latest?.id && !record.latest.manualScoreEntry && !assignment.offline && assignment.format!=='score' ? link(`work/review/${record.latest.id}`, '查看作答与复核') : ''}
        ${link(`work/overview/${assignment.id}`, '作业设置')}
      </div>
      <section class="lo-detail-section">
        <div class="lo-section-head"><h3>题目与本班数据</h3><small>${(assignment.offline||assignment.format==='score')&&!summary.questions.length?'线下总分':summary.graded ? `${summary.graded} 份已发布` : grade?'已公布总分':'尚无已发布成绩'}</small></div>
        ${summary.questions.length ? `<ul class="lo-qlist">
          <li class="lo-qlist-head" aria-hidden="true"><span>题</span><span>作答状态</span><span>首答</span><span>正确率</span></li>
          ${summary.questions.map((question, index) => {
            const hit = own.find(item => item.id === question.id);
            return `<li><button type="button" data-question data-s="${h(row.student.id)}" data-a="${h(cell.assignment.id)}" data-q="${h(question.id)}" title="查看第 ${index + 1} 题原题与选项分布">
              <span class="lo-q-index">${h(/^\d+$/.test(question.id)?question.id:index+1)}</span>
              <span class="lo-q-prompt">${correctionBadge(hit,grade,record?.effective,question) || h(trim(question.prompt,54))}</span>
              <span class="lo-q-own">${hit ? `${hit.score}/${hit.maxPoints}` : '—'}</span>
              <span class="lo-q-rate">${accuracyBadge(question.type==='choice'?question.rate:question.scoreRate)}</span>
            </button></li>`;
          }).join('')}
        </ul>` : `<p class="lo-note">${assignment.offline||assignment.format==='score'?'这份线下作业仅记录总分，可直接修改分数和满分。':'这份作业还没有题目级评分数据；原作答保留，可继续复核。'}</p>`}
      </section>
    </div>`;
  }

  function cellAverage(assignmentId) {
    const list = context.rows.map(row => row.cells.find(cell => cell.assignment.id === assignmentId)?.rate).filter(rate => rate !== null && rate !== undefined);
    return list.length ? round(list.reduce((sum, rate) => sum + rate, 0) / list.length) : null;
  }

  function correctionBadge(hit,grade,submission,question) {
    if(!Number.isFinite(hit?.score))return '';
    const note=correctionsBySubmission(data.mistakes).get(submission?.id)?.get(String(question.id));
    const correction=questionCorrection(grade,hit,note);
    if(correction)return '<span data-cr-state="'+h(correction.status)+'">'+h(correction.label)+(correction.credit?' · +'+h(correction.credit)+' 分':'')+'</span>';
    return hit.score>=hit.maxPoints?'<span data-cr-state="first">首次答对</span>':'<span data-cr-state="todo">首答失分</span>';
  }

  function questionMarkup(row, cell, summary, question) {
    const own = cell.record?.grade?.questions?.find(item => item.id === question.id);
    const submission = cell.record?.effective || cell.record?.latest;
    const choice = submission?.choices?.[question.id] || '';
    const total = question.distribution.reduce((sum, item) => sum + item.count, 0) || 1;
    const options = question.options?.length ? question.options : question.distribution.filter(item => item.count).map(item => ({label: item.label, text: ''}));
    const optionText = new Map(options.map(option => [option.label, option.text || '']));
    return `<div class="lo-detail-inner">
      <button type="button" class="lo-back" data-back-question>← 返回全部题目</button>
      <header class="lo-detail-head"><div><h2>第 ${h(/^\d+$/.test(question.id)?question.id:summary.questions.indexOf(question)+1)} 题 · ${h(TYPES[question.type] || question.type || '题目')}</h2><p>${h(row.student.name)} · ${h((cell.assignment.title || assignmentLabel(cell.assignment)))}</p></div><button type="button" class="lo-btn lo-icon" data-close-detail aria-label="关闭详情"><span aria-hidden="true">×</span></button></header>
      <div class="lo-detail-score"><strong>${own ? `${own.score}<small>/${own.maxPoints}</small>` : '—'}</strong><span>首次得分</span>${correctionBadge(own,cell.record?.grade,submission,question)}${questionCorrection(cell.record?.grade,own,correctionsBySubmission(data.mistakes).get(submission?.id)?.get(String(question.id)))?`<button type="button" class="lo-btn" data-correction-evidence data-s="${h(row.student.id)}" data-a="${h(cell.assignment.id)}" data-q="${h(question.id)}" data-submission="${h(submission.id)}">查看订正</button>`:''}</div>
      ${question.type==='choice'&&own?`<p class="lo-note">首次作答 <strong>${h(choice||'未作答')}</strong>　参考答案 <strong>${h(submission?.version && cell.assignment.version && submission.version!==cell.assignment.version?'请查看该次作答快照':question.correctOptions?.join('、')||'待核对')}</strong>　</p>`:''}
      ${originalQuestion(cell.assignment,question)}
      <div class="lo-qstats">
        <div><span>班级正确率</span><strong>${accuracyBadge(question.rate)}</strong><small>${question.correct}/${question.graded} 份</small></div>
        <div><span>有效选项</span><strong>${question.answered}</strong><small>${question.unanswered ? `${question.unanswered} 份未记录选项` : '全部已记录'}</small></div>
      </div>
      <div class="lo-distribution" role="list" aria-label="选项分布">
        ${question.distribution.map(item => `<div class="lo-dist-row" role="listitem"><span class="lo-dist-label">${h(item.label)}</span><div class="lo-dist-track"><i style="width:${Math.round(item.count / total * 100)}%" ${optionText.get(item.label) && item.label === choice ? 'data-own="true"' : ''}></i></div><span class="lo-dist-count">${item.count}</span></div>`).join('')}
      </div>
      <p class="lo-note">选项分布只统计与当前发布版本一致的作答；未记录选项或版本不同的作答不计入，也不用于推断学生是否理解。</p>
    </div>`;
  }

  // ---------- empty and interactions ----------
  function updateEmpty(rows, visible) {
    if (!rows.length) {
      emptyHost.hidden = false;
      emptyHost.innerHTML = `<h2>这个范围还没有作业</h2><p>调整单元、时间范围或作业筛选；也可以先去作业管理发布作业。</p>${link('work/assignments', '去作业管理')}`;
      scrollHost.hidden = true;
      listHost.hidden = true;
    } else if (!visible.length) {
      emptyHost.hidden = false;
      emptyHost.innerHTML = `<h2>没有匹配的学生</h2><p>试试清除搜索或筛选条件。</p><button type="button" class="lo-btn" data-action="clear">清除筛选</button>`;
      scrollHost.hidden = true;
      listHost.hidden = true;
    } else {
      emptyHost.hidden = true;
      scrollHost.hidden = false;
      listHost.hidden = false;
    }
  }

  function selectCell(studentId, assignmentId, questionId = '') {
    selected = {studentId, assignmentId, ...(questionId ? {questionId} : {})};
    memory.set({selection: selected});
    paintSelection();
    renderDetail();
    if (!sheet.open) openSheet(document.activeElement);
    if (sheet.open) {
      const back = sheetBody.querySelector('[data-back-question]') || sheetBody.querySelector('[data-close-detail]');
      if (back) queueMicrotask(() => { if (sheet.open) back.focus({preventScroll: true}); });
    }
  }

  function openSheet(trigger) {
    sheetTrigger = trigger || document.activeElement;
    $('#lo-sheet-title').textContent = '成绩详情';
    sheetBody.innerHTML = tab==='diagnosis' ? diagDetailMarkup() : detailHost.innerHTML;
    if (!sheet.open) sheet.showModal();
    if(tab==='diagnosis'||selected?.questionId)mountOriginals(sheetBody);
    const close = sheetBody.querySelector('[data-close-detail]');
    (close || sheet.querySelector('[data-close-detail]'))?.focus({preventScroll: true});
  }

  function closeSheet() {
    if (sheet.open) sheet.close();
  }

  function openProfile(id) {
    profileId = id;
    memory.set({profileId: id});
    if (tab !== 'students') setTab('students', false);
    draw();
    const heading = $('#lo-profile h2');
    if (small.matches) {
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({preventScroll: true});
    }
  }

  function setTab(next, redraw = true) {
    tab = reportTabs.includes(next) ? next : 'matrix';
    memory.set({tab});
    root.dataset.tab = tab;
    for (const name of reportTabs) {
      const button = $(`#lo-tab-${name}`);
      const active = tab === name;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      $(`#lo-panel-${name}`).hidden = !active;
    }
    if (redraw) draw();
  }

  async function refresh() {
    heatCache=null;
    const button = $('#lo-refresh');
    if (button.dataset.busy === 'true') return;
    button.dataset.busy = 'true';
    button.classList.add('busy');
    try {
      const fresh = await ctx.load();
      if (destroyed) return;
      data = fresh;
      ctx.resetEvidence?.();
      $('#lo-profile [data-profile-evidence]')?.removeAttribute('data-key');
      draw();
      toast('学情数据已刷新');
    } catch (error) {
      toast(error?.message || '刷新失败，请稍后重试');
    } finally {
      button.dataset.busy = 'false';
      button.classList.remove('busy');
    }
  }

  function exportCSV() {
    if (!context.visible.length) { toast('当前范围没有可导出的学生'); return; }
    const csv = gradeCSV(context.visible.map(row => row.student), context.assignments, data);
    const url = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8'}));
    const anchor = document.createElement('a');
    const period = PERIODS.find(([id]) => id === filter.period)?.[1] || '全部时间';
    anchor.href = url;
    anchor.download = `学情-${[classLabel(),filter.homeroom].filter(Boolean).join(' · ') || '全部班级'}-${period}-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function clearFilters() {
    filter.period = '4w';
    filter.classId = '';
    filter.homeroom = ''; filter.unit = ''; filter.assignmentId = ''; filter.status = 'all'; filter.query = ''; filter.sort = 'name'; filter.direction = 'asc';
    draw();
  }

  function fillDraftAssignments(unit, selected) {
    const scope = scopedAssignments(data, {classId: filter.classId, period: 'all'});
    const available = unit ? scope.filter(item => item.libraryUnit === unit) : scope;
    fill($('#lo-filter-assignment'), assignmentOptions(available), available.some(a => a.id === selected) ? selected : '');
  }

  function homeroomOptions() {
    const homerooms=[...new Set(data.students.map(s=>s.homeroom).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'zh-CN',{numeric:true}));
    return [['','全部行政班'],...homerooms.map(label=>[label,label])];
  }

  function writeFilterDraft(draft) {
    fill($('#lo-filter-homeroom'),homeroomOptions(),draft.homeroom||'');
    fill($('#lo-filter-period'),PERIODS,draft.period||'4w');
    const units = unitsOf(scopedAssignments(data, {classId: filter.classId, period: 'all'}));
    fill($('#lo-filter-unit'), [['', '全部单元'], ...units.map(unit => [unit, unitLabel(unit)])], draft.unit);
    fillDraftAssignments(draft.unit, draft.assignmentId);
    fill($('#lo-filter-sort'), SORTS, draft.sort);
    $('#lo-filter-direction').value = draft.direction;
    fill($('#lo-filter-status'), STATUS_FILTERS, draft.status);
    $('#lo-filter-query').value = draft.query;
  }

  function openFilterSheet() {
    writeFilterDraft(filter);
    if (!filterSheet.open) filterSheet.showModal();
    $('#lo-filter').setAttribute('aria-expanded', 'true');
  }

  const legendHost = root.querySelector('.lo-legend-body');
  if (legendHost) legendHost.innerHTML = `<ul class="lo-legend-list">${[[1, '0–<20%'], [2, '20–<40%'], [3, '40–<60%'], [4, '60–<80%'], [5, '≥80%']].map(([level, range]) => `<li><span class="lo-band-pill" data-band="${level}">${range}</span><span>课堂 AP 参考 ${level}</span></li>`).join('')}</ul><p>分档由教师按每次作业得分率设定，不等同于 AP 官方 1–5 分换算。未出成绩不计 0 分，待复核不计 0 分。</p>`;

  // ---------- events ----------
  classControl.addEventListener('change', event => { filter.classId = event.target.value; filter.unit = ''; filter.assignmentId = ''; profileId = ''; selected = null; draw(); });
  root.addEventListener('change', event => {
    const id = event.target.id;
    if(id==='lo-diag-order'){
      diagOrder=event.target.value;memory.set({diagOrder});renderDiagnosis(context.diagnoses);
      const row=[...root.querySelectorAll('.lo-qrow')].find(el=>el.dataset.diagQuestion===diagQuestion);
      if(row)row.classList.add('lo-reordered');
      $('#lo-diag-order').focus({preventScroll:true});return;
    }
    if (id === 'lo-homeroom') { filter.homeroom = event.target.value; draw(); }
    else if (id === 'lo-status') { filter.status = event.target.value; draw(); }
    else if (id === 'lo-sort') { [filter.sort,filter.direction] = event.target.value.split('/'); draw(); }
    else if (id === 'lo-unit') { filter.unit = event.target.value; filter.assignmentId = ''; draw(); }
    else if (id === 'lo-period') { filter.period = event.target.value; draw(); }
    else if (id === 'lo-assignment') { filter.assignmentId = event.target.value; draw(); }
    else if (id === 'lo-filter-unit') fillDraftAssignments(event.target.value, $('#lo-filter-assignment').value);
    else if (id === 'lo-filter-sort') $('#lo-filter-direction').value = event.target.value === 'name' ? 'asc' : 'desc';
  });

  root.addEventListener('input', event => {
    if (event.target.id !== 'lo-query') return;
    filter.query = event.target.value;
    clearTimeout(filter.timer);
    filter.timer = setTimeout(draw, 120);
  });

  function openClassEntry() {
    const dialog = document.createElement('dialog');
    dialog.className = 'lo-class-entry-dialog';
    dialog.setAttribute('aria-labelledby','lo-entry-title');
    dialog.innerHTML = `<form><header><h2 id="lo-entry-title">按班录入线下成绩</h2><button type="button" data-close aria-label="关闭">×</button></header>
      <div class="lo-entry-filters"><label>班级<select name="classId"></select></label><label>已布置的线下作业<select name="work"></select></label></div>
      <p class="lo-note">按 Enter 跳到下一位。留空不计均分，0 分计入。</p><div class="lo-entry-rows"></div>
      <footer><span role="status"></span><button type="submit" class="lo-btn lo-primary">保存并公布</button></footer></form>`;
    document.body.append(dialog);
    const form = dialog.querySelector('form'), roster = form.querySelector('.lo-entry-rows');
    const info = form.querySelector('[role=status]'), save = form.querySelector('[type=submit]');
    const cls = form.elements.classId, work = form.elements.work;
    let cells = [], busy = false, currentClass = '', currentWork = '';
    const dirty = () => [...roster.querySelectorAll('input')].some(i => i.value !== i.defaultValue || i.validity.badInput);
    const canLeave = async () => !busy && (!dirty() || confirmAction('放弃这次尚未保存的成绩？',{confirmLabel:'放弃修改'}));
    const close = async () => { if (await canLeave() && dialog.open) dialog.close(); };
    form.querySelector('[data-close]').onclick = close;
    dialog.oncancel = e => {e.preventDefault(); void close();};
    dialog.onclose = () => removeClosedDialog(dialog);
    const byClass = id => scopedAssignments(data,{classId:id,period:'all',includeBonus:true})
      .filter(a => (a.offline || a.format==='score') && a.published && !a.deletedAt).sort(newestAssignmentFirst);
    const options = classes.map(c => [c.id,c.name]);
    const initial = filter.classId || classes.find(c => byClass(c.id).length)?.id || classes[0]?.id || '';
    fill(cls, options, initial);
    function showRoster() {
      currentWork = work.value;
      const assignment = data.assignments.find(a => a.id === currentWork);
      cells = assignment ? buildRows(data,scopedStudents(data,{classId:cls.value,assignments:[assignment]}),[assignment],cls.value)
        .map(row => row.cells[0]).filter(cell => cell && (cell.required || cell.record?.grade))
        .sort((a,b) => a.student.name.localeCompare(b.student.name,'zh-CN')) : [];
      const fallback = assignment && scoreMaximum(assignment,data.submissions.filter(s=>s.assignmentId===assignment.id).map(s=>s.publishedGrade));
      roster.innerHTML = cells.map((cell,i) => {
        const grade=cell.record?.grade, max=grade?.maxPoints || fallback;
        return `<div class="lo-entry-row"><label for="lo-score-${i}">${h(cell.student.name)}</label>
          <input id="lo-score-${i}" type="number" data-index="${i}" min="0" step="0.1" inputmode="decimal" value="${h(grade?.total ?? '')}" placeholder="留空">
          <label>／ <input aria-label="${h(cell.student.name)}的满分" type="number" data-max="${i}" ${assignment.maximumEdited?'readonly':''} min="0.1" max="1000000" step="0.1" inputmode="decimal" value="${h(max ?? '')}" placeholder="满分"></label></div>`;
      }).join('');
      info.textContent = !assignment ? '这个班还没有已布置的线下作业。' : cells.length ? `共 ${cells.length} 位学生` : '没有可录入的学生。';
      save.disabled=true;
    }
    function showWorks() {
      currentClass = cls.value;
      const assignments = cls.value ? byClass(cls.value) : [];
      fill(work, assignments.map(a => [a.id,a.title || '线下作业']), assignments.find(a=>a.id===filter.assignmentId)?.id || assignments[0]?.id || '');
      showRoster();
    }
    cls.onchange = async () => {const value=cls.value;cls.value=currentClass;if(await canLeave()&&dialog.open){cls.value=value;showWorks();}};
    work.onchange = async () => {const value=work.value;work.value=currentWork;if(await canLeave()&&dialog.open){work.value=value;showRoster();}};
    roster.oninput = () => {save.disabled=!dirty();};
    roster.onkeydown = e => {
      if(e.key==='Enter'){e.preventDefault();const i=Number(e.target.dataset.index ?? e.target.dataset.max);
        const next=roster.querySelector('[data-index="'+(i+1)+'"]');(next||save).focus();next?.select();}
    };
    form.onsubmit = async e => {
      e.preventDefault(); if(busy || !dirty()) return;
      const entries=[];
      for(const [i,cell] of cells.entries()){
        const score=roster.querySelector('[data-index="'+i+'"]'), max=roster.querySelector('[data-max="'+i+'"]');
        if(score.value===score.defaultValue && max.value===max.defaultValue)continue;
        if(!max.value || !max.checkValidity()){info.textContent='请填写这位学生的有效满分';max.focus();return;}
        const grade=cell.record?.grade;
        entries.push({studentId:cell.student.id,score:score.value===''?null:Number(score.value),maxPoints:Number(max.value),
          submissionId:(cell.record?.effective||cell.record?.latest)?.id || null, revision:grade ? grade.revision||1 : 0});
      }
      busy=true;form.inert=true;info.textContent='正在保存…';
      try {
        const r=await fetch('/api/homework/assignments/'+encodeURIComponent(currentWork)+'/class-scores',{method:'PATCH',
          headers:{'Content-Type':'application/json','X-CSRF-Token':state.csrf},body:JSON.stringify({classId:currentClass,entries})});
        const result=await r.json();if(!r.ok)throw Error(result.error || '保存失败');
        dialog.close();await refresh();toast(`已公布 ${result.saved} 位学生的成绩`);
      } catch(error){info.textContent=error.message;} finally {busy=false;form.inert=false;}
    };
    showWorks();dialog.showModal();
  }

  function offlineEditor(cell) {
    if(cell.status==='conflict')return;
    if(cell.sourceAssignment)cell={...cell,assignment:cell.sourceAssignment};
    const grade = cell.record?.grade, submission = cell.record?.effective || cell.record?.latest;
    const max = scoreMaximum({...cell.assignment,maxPoints:grade?.maxPoints||cell.assignment.maxPoints},data.submissions.filter(s=>s.assignmentId===cell.assignment.id).map(s=>s.publishedGrade));
    const blank = grade?.total == null;
    const dialog = document.createElement('dialog');
    dialog.className = 'lo-offline-dialog';
    dialog.setAttribute('aria-label','修改成绩');
    dialog.innerHTML = `<form method="dialog"><h2>${h(cell.student.name)} · ${h(cell.assignment.title)}</h2><p class="lo-offline-meta">留空不计均分，0 分计入均分</p><label class="lo-offline-field"><span>分数</span><input name="score" type="number" min="0" step="0.1" value="${blank ? '' : grade.total}" inputmode="decimal"></label><label class="lo-offline-field"><span>满分</span><input name="maxPoints" type="number" ${cell.assignment.maximumEdited?'readonly':''} min="0.1" max="1000000" step="0.1" required value="${max??''}" inputmode="decimal" placeholder="请填写本次满分"></label><label class="lo-offline-check"><input type="checkbox" name="absent"><span>留空（请假等，不计入均分）</span></label><p class="lo-offline-error" role="alert"></p><div class="lo-offline-actions"><button type="button" class="lo-btn" data-offline-cancel>取消</button><button type="submit" class="lo-btn lo-primary" data-offline-save>保存并更新统计</button></div><p class="lo-offline-note">保留原作答、逐题评分与改分历史；这里修改该学生的${cell.assignment.maximumEdited?'总分':'总分和满分'}。保存即公布；留空不会恢复旧分数。</p></form>`;
    document.body.append(dialog);
    const form = dialog.querySelector('form'), input = form.elements.score, maximum=form.elements.maxPoints, absent = form.elements.absent, error = form.querySelector('.lo-offline-error');
    absent.onchange = () => { input.disabled = absent.checked; if (!absent.checked) input.focus(); };
    dialog.querySelector('[data-offline-cancel]').onclick = () => dialog.close();
    dialog.addEventListener('close', () => removeClosedDialog(dialog));
    form.onsubmit = async event => {
      event.preventDefault(); error.textContent = '';
      const max=Number(maximum.value);if(!Number.isFinite(max)||max<=0){error.textContent='请填写大于 0 的满分';maximum.focus();return;}
      if (!absent.checked && (input.value === '' || !Number.isFinite(Number(input.value)) || Number(input.value)<0)) { error.textContent = '请输入非负分数，或勾选留空'; input.focus(); return; }
      const button = dialog.querySelector('[data-offline-save]'); button.disabled = true;
      try {
        const response = await fetch('/api/homework/assignments/' + encodeURIComponent(cell.assignment.id) + '/students/' + encodeURIComponent(cell.student.id) + '/score', {method: 'PATCH', credentials: 'same-origin', headers: {'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf}, body: JSON.stringify({score: absent.checked ? null : Number(input.value), maxPoints:max, submissionId: submission?.id || null, revision: grade ? grade.revision || 1 : 0})});
        const value = await response.json();
        if (!response.ok) throw Error(value.error || '保存失败，请重试');
        dialog.close(); await refresh(); toast(absent.checked ? '已留空，不计入统计' : '成绩已更新，统计已重算');
      } catch (e) { error.textContent = e.message; button.disabled = false; }
    };
    dialog.showModal(); input.focus(); input.select();
  }
  root.addEventListener('dblclick', event => {
    const button = event.target.closest('[data-cell]');
    if (!button) return;
    const cell = context.rows.flatMap(row => row.cells.map(item => ({row, cell: item}))).find(item => item.cell.student.id === button.dataset.s && item.cell.assignment.id === button.dataset.a)?.cell;
    if (!cell) return;
    event.preventDefault();
    if (!cell.required && !cell.record?.grade) return;
    offlineEditor(cell);
  });

  root.addEventListener('click', async event => {
    const target = event.target;
    if(target.closest('[data-lecture-cloud]')){
      const d=context.diagnoses.find(d=>d.assignment.id===diagId),cls=d&&lectureClass(d.assignment);
      if(cls)ctx.launchLecture(cls,filter.classId?context.diagnoses.flatMap(d=>d.questions.map(q=>({a:d.assignment,q}))):[]);
      else toast('请选择要讲评的班级');return;
    }
    const lecture=target.closest('[data-lecture]');if(lecture){openLecture(lecture);return;}
    if(target.closest('[data-live-question]')){
      const d=context.diagnoses.find(d=>d.assignment.id===diagId);
      if(d&&lectureClass(d.assignment))previewLesson(state,lectureClass(d.assignment),{kind:'work',document:d.assignment.id,question:String(diagQuestion),version:d.assignment.version||1});
      return;
    }
    if(target.closest('[data-lecture-pick]')){
      const d=context.diagnoses.find(d=>d.assignment.id===diagId),q=d?.questions.find(q=>q.id===diagQuestion);if(!q)return;
      if(ctx.lectureSync){
        const b=target.closest('[data-lecture-pick]'),remove=b.getAttribute('aria-pressed')==='true';b.disabled=true;
        try{await ctx.lectureSync(lectureClass(d.assignment),d.assignment,q,remove);b.setAttribute('aria-pressed',String(!remove));b.textContent=remove?'加入课堂讲评':'从讲评单移除';toast(remove?'已从讲评单移出':'已加入本班讲评单');}
        catch(e){toast(e.message);}finally{b.disabled=false;}return;
      }
      const key=lectureKey(d.assignment,q);if(lectureIds.has(key))lectureIds.delete(key);else lectureIds.add(key);
      memory.set({lectureQuestions:[...lectureIds]});renderDiagnosis(context.diagnoses);renderDetail();(sheet.open?sheet:root).querySelector('[data-lecture-pick]')?.focus({preventScroll:true});return;
    }
    if(target.closest('[data-full-report]')){if(!fullReport.open)fullReport.showModal();void showLearningReport();return;}
    if(target.closest('[data-end-full]')){fullReport.close();return;}
    if(target.closest('[data-report-retry]')){void showLearningReport();return;}
    const reportClass=target.closest('[data-report-class]');
    if(reportClass){classControl.value=reportClass.dataset.reportClass;classControl.dispatchEvent(new Event('change',{bubbles:true}));return;}
    const reportQuestion=target.closest('[data-report-work]');
    if(reportQuestion){
      if(fullReport.open)fullReport.close();
      diagId=reportQuestion.dataset.reportWork;diagOpen=true;setTab('diagnosis',false);renderDiagnosis(context.diagnoses);
      const id=reportQuestion.dataset.reportQuestion;
      openDiagQuestion(id,[...diagHost.querySelectorAll('[data-diag-question]')].find(b=>b.dataset.diagQuestion===id));return;
    }
    const titleButton=target.closest('.lo-work-title-trigger');
    if (titleButton) {
      const dialog=$('.lo-work-title');
      dialog.querySelector('p').textContent=titleButton.closest('th').title || titleButton.textContent;
      openWorkspaceDialog(dialog,titleButton);
      return;
    }
    if (target.closest('[data-class-entry]')) { openClassEntry(); return; }
    if (target.closest('[data-edit-score]')) { const found=findSelection(); if(found) offlineEditor(found.cell); return; }
    const cell = target.closest('[data-cell]');
    if (cell) { selectCell(cell.dataset.s, cell.dataset.a); return; }
    const sort = target.closest('[data-sort]');
    if (sort) { sortBy(sort.dataset.sort); return; }
    const tabButton = target.closest('.lo-tabs [data-tab]');
    if (tabButton) { setTab(tabButton.dataset.tab); return; }
    const analyze=target.closest('[data-ai-assignment]');
    if(analyze){void openAiReport(null,analyze.dataset.aiAssignment);return;}
    const weak = target.closest('[data-weak-assignment]');
    if(weak){
      diagId=weak.dataset.weakAssignment;diagQuestion='';diagOpen=true;
      memory.set({diagId,diagQuestion,diagOpen});
      setTab('diagnosis',false);renderDiagnosis(context.diagnoses);renderDetail();
      diagHost.focus({preventScroll:true});
      return;
    }
    const diagItem = target.closest('[data-diag]');
    if (diagItem) {
      const positions = [];
      for (let parent = diagList; parent; parent = parent.parentElement) {
        if (parent.scrollHeight > parent.clientHeight) positions.push([parent, parent.scrollTop]);
      }
      diagnosisReturn = {id: diagItem.dataset.diag, index: [...diagList.children].indexOf(diagItem), positions};
      diagId = diagItem.dataset.diag; diagQuestion = ''; diagOpen = true;
      memory.set({diagId, diagQuestion, diagOpen});
      renderDiagnosis(context.diagnoses);
      renderDetail();
      $('#lo-diag')?.focus({preventScroll: true});
      return;
    }
    const diagQuestionButton = target.closest('[data-diag-question]');
    if (diagQuestionButton) { openDiagQuestion(diagQuestionButton.dataset.diagQuestion, diagQuestionButton); return; }
    if (target.closest('[data-diag-back]')) {
      diagOpen = false; memory.set({diagOpen: false});
      renderDiagnosis(context.diagnoses);
      renderDetail();
      const buttons = [...diagList.querySelectorAll('[data-diag]')];
      const returning = buttons.find(row => row.dataset.diag === (diagnosisReturn?.id || diagId)) || buttons[Math.min(diagnosisReturn?.index || 0, buttons.length - 1)];
      returning?.focus({preventScroll: true});
      for (const [element, top] of diagnosisReturn?.positions || []) element.scrollTop = top;
      diagnosisReturn = null;
      return;
    }
    const profileButton = target.closest('[data-profile]');
    if (profileButton) { openProfile(profileButton.dataset.profile); return; }
    const cardCell = target.closest('[data-card-cell]');
    if (cardCell) {
      const row = context.visible.find(item => item.student.id === cardCell.dataset.cardCell);
      const cellItem = row?.cells.filter(item => item.rate !== null).at(-1) || row?.cells.at(-1);
      if (cellItem) selectCell(row.student.id, cellItem.assignment.id);
      return;
    }
    const question = target.closest('[data-question]');
    if (question) { selectCell(question.dataset.s, question.dataset.a, question.dataset.q); return; }
    const evidence=target.closest('[data-correction-evidence]');
    if(evidence){openCorrectionEvidence(evidence);return;}
    const openQuestion = target.closest('[data-open-question]');
    if (openQuestion) { setTab('matrix', false); selectCell(openQuestion.dataset.s, openQuestion.dataset.a, openQuestion.dataset.q); return; }
    const back = target.closest('[data-back-question]');
    if (back) {
      const found = findSelection();
      if (found) { selected = {studentId: found.row.student.id, assignmentId: found.cell.assignment.id}; memory.set({selection: selected}); renderDetail(); }
      return;
    }
    const mobile = target.closest('.lo-switch [data-mview]');
    if (mobile) {
      mobileView = mobile.dataset.mview === 'grid' ? 'grid' : 'list';
      memory.set({mobileView});
      root.dataset.mview = mobileView;
      $$('.lo-switch button[data-mview]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mview === mobileView)));
      return;
    }
    if (target.closest('[data-close-detail]')) {
      if (tab === 'diagnosis' && !sheet.open) {
        diagQuestion = ''; memory.set({diagQuestion: ''});
        renderDetail();
        diagTrigger?.focus?.({preventScroll: true});
        return;
      }
      const activeCell = root.querySelector('[data-cell][aria-pressed="true"]');
      if (sheet.open) { closeSheet(); return; }
      selected = null;
      memory.set({selection: null});
      renderDetail();
      paintSelection();
      activeCell?.focus({preventScroll: true});
      return;
    }
    const copy = target.closest('[data-copy-report]');
    if (copy) { void copyReport(copy.dataset.copyReport); return; }
    const hwStatusBtn = target.closest('[data-hw-status]');
    if (hwStatusBtn) {
      profileHwStatus = hwStatusBtn.dataset.hwStatus || 'all';
      renderProfile(context.visible);
      return;
    }
    const hwCourseBtn = target.closest('[data-hw-course]');
    if (hwCourseBtn) {
      profileHwCourse = hwCourseBtn.dataset.hwCourse || 'all';
      renderProfile(context.visible);
      return;
    }
    const hwPeriodBtn = target.closest('[data-profile-hw-period]');
    if (hwPeriodBtn) {
      profileHwPeriod = hwPeriodBtn.dataset.profileHwPeriod === '4w' ? '4w' : 'all';
      renderProfile(context.visible);
      return;
    }
    const historyRow = target.closest('[data-history-cell]');
    if (historyRow) { selectCell(historyRow.dataset.s, historyRow.dataset.a); return; }
    if (target.closest('[data-profile-back]')) { profileId = ''; memory.set({profileId: ''}); renderStudents(context.visible); $('#lo-profile-list button')?.focus({preventScroll: true}); return; }
    const action = target.closest('[data-action]')?.dataset.action;
    if (action === 'export') { exportCSV(); return; }
    if (action === 'clear') { clearFilters(); return; }
    if (action === 'class-report') { openClassReport(); return; }
    if (action === 'ai-report') { void openAiReport(); return; }
    const aiProfile = target.closest('[data-ai-profile]');
    if (aiProfile) { void openAiReport(aiProfile.dataset.aiProfile); return; }
    if (target.closest('[data-ai-again]')) { void openAiReport(null,null,lastAiScope); return; }
    if (target.closest('[data-ai-publish]')) { renderAiConfirm(); return; }
    if (target.closest('[data-ai-back]')) { if (aiReport) renderAiDraft(aiReport); return; }
    if (target.closest('[data-ai-confirm]')) { void publishAiReport(); return; }
    if (target.closest('[data-action="report-history"]')) { void openHistory(); return; }
    if (target.closest('[data-close-history]')) { histSheet.close(); return; }
    if (target.closest('[data-hist-retry]')) { void openHistory(); return; }
    if (target.closest('[data-hist-view]')) { void openHistoryReport(target.closest('[data-hist-view]').dataset.histView); return; }
    if (target.closest('[data-hist-revoke]')) { confirmHistoryRevoke(target.closest('[data-hist-revoke]').dataset.histRevoke); return; }
    if (target.closest('[data-hist-confirm]')) { void revokeHistoryReport(target.closest('[data-hist-confirm]').dataset.histConfirm); return; }
    if (target.closest('[data-hist-back]')) { void openHistory(); return; }
    if (target.closest('[data-close-ai]')) { aiSheet.close(); return; }
    if (target.closest('[data-close-report]')) { reportSheet.close(); return; }
    if (target.closest('#lo-filter')) { openFilterSheet(); return; }
    if (target.closest('#lo-refresh')) { void refresh(); return; }
    if (target.closest('[data-close-filter]')) { filterSheet.close(); return; }
    if (target.closest('[data-filter-reset]')) {
      writeFilterDraft({unit:'', assignmentId:'', sort:'name', direction:'asc', status:'all', query:''});
      return;
    }
    if (target.closest('[data-filter-apply]')) {
      filter.homeroom = $('#lo-filter-homeroom').value;
      filter.period = $('#lo-filter-period').value;
      filter.unit = $('#lo-filter-unit').value;
      filter.assignmentId = $('#lo-filter-assignment').value;
      filter.status = $('#lo-filter-status').value;
      filter.query = $('#lo-filter-query').value;
      filter.sort = $('#lo-filter-sort').value;
      filter.direction = $('#lo-filter-direction').value;
      filterSheet.close();
      draw();
      $('#lo-filter')?.focus({preventScroll: true});
      return;
    }
  });

  // Close the more-menu after choosing an item.
  root.addEventListener('click', event => {
    const menu = event.target.closest('.lo-menu button, .lo-menu a')?.closest('details');
    if (menu) menu.open = false;
  }, true);

  $('#lo-matrix-scroll').addEventListener('keydown', event => {
    const keys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    const current = event.target.closest('[data-cell]');
    if (!current) return;
    event.preventDefault();
    const table = matrixHost;
    const rows = [...table.querySelectorAll('tbody tr')];
    const tr = current.closest('tr');
    const rowIndex = rows.indexOf(tr);
    const cells = [...tr.querySelectorAll('[data-cell]')];
    const columnIndex = cells.indexOf(current);
    let nextRow = rowIndex, nextColumn = columnIndex;
    if (event.key === 'ArrowUp') nextRow -= 1;
    else if (event.key === 'ArrowDown') nextRow += 1;
    else if (event.key === 'ArrowLeft') nextColumn -= 1;
    else if (event.key === 'ArrowRight') nextColumn += 1;
    else if (event.key === 'Home') nextColumn = 0;
    else if (event.key === 'End') nextColumn = cells.length - 1;
    nextRow = Math.max(0, Math.min(rows.length - 1, nextRow));
    const targetCells = [...rows[nextRow].querySelectorAll('[data-cell]')];
    nextColumn = Math.max(0, Math.min(targetCells.length - 1, nextColumn));
    const next = targetCells[nextColumn];
    if (next) { next.focus(); next.scrollIntoView({block: 'nearest', inline: 'nearest'}); }
  });

  let scrollFrame = 0;
  scrollHost.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      memory.set({scrollTop: scrollHost.scrollTop, scrollLeft: scrollHost.scrollLeft});
    });
  }, {passive: true});

  $('#lo-tab-matrix').parentElement.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const order = reportTabs;
    const index = Math.max(0, order.indexOf(tab));
    const next = order[(index + (event.key === 'ArrowRight' ? 1 : order.length - 1)) % order.length];
    setTab(next);
    root.querySelector(`[data-tab="${next}"]`)?.focus();
  });

  sheet.addEventListener('close', () => {
    if (sheetTrigger && sheetTrigger.isConnected) sheetTrigger.focus({preventScroll: true});
    sheetTrigger = null;
  });
  filterSheet.addEventListener('click', event => {
    if (event.target !== filterSheet) return;
    const rect = filterSheet.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) filterSheet.close();
  });
  filterSheet.addEventListener('close', () => {
    $('#lo-filter')?.setAttribute('aria-expanded', 'false');
    $('#lo-filter')?.focus({preventScroll: true});
  });

  const onMedia = () => {
    detailHost.hidden=tab!=='diagnosis'||!wide.matches;
    if(!detailHost.hidden&&!sheet.open)mountOriginals(detailHost);
  };
  wide.addEventListener('change', onMedia);

  const tip=document.createElement('div');
  tip.id='lo-matrix-tip';tip.className='lo-matrix-tooltip';tip.setAttribute('role','tooltip');tip.hidden=true;root.append(tip);
  let tipTimer,tipCell,warmUntil=0;
  function hideTip(){
    clearTimeout(tipTimer);
    if(!tip.hidden)warmUntil=performance.now()+450;
    tipCell?.removeAttribute('aria-describedby');tipCell=null;tip.hidden=true;
  }
  function showTip(cell,immediate){
    if(!cell||tipCell===cell)return;
    hideTip();tipCell=cell;
    const paint=()=>{
      if(!cell.isConnected||tipCell!==cell||sheet.open)return;
      tip.replaceChildren();
      const name=document.createElement('strong'),info=document.createElement('span');
      name.textContent=cell.dataset.tipTitle;
      info.textContent=[...new Set([cell.dataset.tipScore,cell.dataset.tipState,cell.dataset.tipDate].filter(Boolean))].join(' · ');
      tip.append(name,info);tip.hidden=false;cell.setAttribute('aria-describedby',tip.id);
      const box=cell.getBoundingClientRect(),size=tip.getBoundingClientRect();
      tip.style.left=Math.max(6,Math.min(innerWidth-size.width-6,box.left+(box.width-size.width)/2))+'px';
      tip.style.top=(box.top>size.height+10?box.top-size.height-6:box.bottom+6)+'px';
    };
    if(immediate||performance.now()<warmUntil)paint();else tipTimer=setTimeout(paint,300);
  }
  matrixHost.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')showTip(e.target.closest('[data-cell]'),false);});
  matrixHost.addEventListener('pointerout',e=>{if(tipCell&&!tipCell.contains(e.relatedTarget))hideTip();});
  matrixHost.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))showTip(e.target.closest('[data-cell]'),true);});
  matrixHost.addEventListener('focusout',hideTip);
  root.addEventListener('pointerdown',hideTip,true);
  root.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip();});
  scrollHost.addEventListener('scroll',hideTip,{passive:true});
  // ---------- go ----------
  draw();
  setTab(tab, false);
  renderDetail();
  if (tab === 'students' && !profileId) renderStudents(context.visible);

  return {
    destroy() {
      reportTicket++;unbindHeat();if(fullReport.open)fullReport.close();
      if (destroyed) return;
      destroyed = true;lectureDialog?.close();sharedFilters.destroy();stopTableScan?.();hideTip();disposeOriginals();
      wide.removeEventListener('change', onMedia);
      small.removeEventListener('change', fitToolbar);
      compactTools.removeEventListener('change',fitToolbar);
      stopTools();
      clearTimeout(filter.timer);
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      if (sheet.open) sheet.close();
      if (filterSheet.open) filterSheet.close();
      if (reportSheet.open) reportSheet.close();
      root.remove();
    },
  };
}

function chipTone(key) {
  return {done: 'good', review: 'warn', missing: 'bad', incomplete: 'bad', attention: 'bad', correction: 'warn', progress: 'neutral', none: 'muted'}[key] || 'neutral';
}
