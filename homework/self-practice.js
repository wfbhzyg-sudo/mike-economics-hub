import {examChanged,isExamFullscreen,canRequestExamFullscreen,requestExamFullscreen,exitExamFullscreen} from './closed-book.js';
import {createCalculatorTool} from './calculator-button.js';
import {confirmAction, removeClosedDialog, enterQuestion} from './workspace-controls.js';
import {flaggedBookmarks} from './student-actions.js';
import {subjectIds,subjectInfo,isSubject} from './subject-catalog.js';
import {paperDownload} from './paper-download.js';
import {readingPositions} from './reading-positions.js';
import {mountLessonLinks} from './lesson-panel.js';
import {accuracyBadge} from './score-bands.js';
import {topicGrid,bindTopicGrid} from './topic-grid.js';
import {resultBadge} from './result-badge.js';
import {questionView,answerNavigation,bindQuestionPaper,questionIndexMarkup,bindQuestionIndex,mountQuestionMenu} from './question-view.js';
import {questionMarker} from './question-marker.js';
import {studyControls} from './study-workflow.js';
import {enrolledCourses,courseLabel as courseName,selectedCourse,rememberCourse,subjectSwitcher} from './course-scope.js';
const DAY = 86_400_000;
const CREATE_KEY = 'sp:create';
const LOCAL_KEY = 'sp:attempt:';
const MAX_PROCTOR_SWITCHES = 3;
const PROCTOR_LOCK_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true"><path d="M7.6 10.6 V7.8 C7.6 5.1, 9.5 3.4, 12 3.4 C14.5 3.4, 16.4 5.1, 16.4 7.8 V10.6" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/><rect x="5.4" y="10.6" width="13.2" height="9.8" rx="2.6" stroke="currentColor" stroke-width="1.85"/><path d="M12 14.2 V16.8" stroke="currentColor" stroke-width="1.95" stroke-linecap="round"/></svg>';
const PROCTOR_SHIELD_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M12 3.2 L18.8 5.9 V11.7 C18.8 16.1, 15.9 19.3, 12 20.8 C8.1 19.3, 5.2 16.1, 5.2 11.7 V5.9 Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 8.3 V13.1 M12 16.2 H12.02" stroke="currentColor" stroke-width="1.95" stroke-linecap="round"/></svg>';

function proctorReasonText(reason) {
  return {
    visibility: '切出当前标签页或切换应用',
    window_blur: '窗口失去焦点或打开悬浮小窗',
    fullscreen_exit: '退出全屏锁定界面',
    split_screen: '开启分屏或缩小考试窗口',
  }[reason] || '离开当前锁定考试界面';
}

function proctorWatermarkDataUri(user, attemptId) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const who = [user?.name, user?.username || user?.id].filter(Boolean).join(' · ').slice(0, 34) || '考生';
  const stamp = `${new Date().toLocaleDateString('zh-CN')} · ${String(attemptId || '').slice(-8)}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="330" height="210" viewBox="0 0 330 210"><g transform="rotate(-23 165 105)" fill="rgba(23,50,77,0.056)" font-family="system-ui,-apple-system,sans-serif" font-size="12.5" font-weight="600"><text x="18" y="88">${esc(who)} · 严禁截屏外传</text><text x="36" y="114" font-size="11">${esc(stamp)} · 锁屏监考</text></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}


function formatClock(seconds) {
  const value = Math.max(0, Math.floor(seconds));
  const h = Math.floor(value / 3600);
  const m = Math.floor((value % 3600) / 60);
  const s = value % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function duration(seconds) {
  const value = Math.max(0, Math.round(seconds));
  if (value < 60) return '少于 1 分钟';
  const m = Math.floor(value / 60);
  const s = value % 60;
  return s ? `${m} 分 ${s} 秒` : `${m} 分钟`;
}

function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}
function removeLocal(key) { try { localStorage.removeItem(key); } catch {} }

export function availableQuestionCount(catalog, selected) {
  const topics = new Set(selected);
  if (Array.isArray(catalog.availability)) return catalog.availability.reduce((n, group) => n + (group.topics.some(id => topics.has(id)) ? group.count : 0), 0);
  return (catalog.units || []).flatMap(unit => unit.topics).reduce((n, topic) => n + (topics.has(topic.id) ? topic.count : 0), 0);
}

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
}

export function createSelfPracticeUI(ctx) {
  const {main, state, api, post, put, go, h, toast} = ctx;
  const lessons=mountLessonLinks(main,api);
  let destroy = null;
  let creationVersion=0;
  const dialogs=new Set();
  const closeDialogs=()=>{lessons.destroy();for(const dialog of dialogs){dialog.close();removeClosedDialog(dialog);}dialogs.clear();};
  const attachDialog=dialog=>{dialogs.add(dialog);dialog.addEventListener('close',()=>dialogs.delete(dialog));document.body.append(dialog);};

  function readCreate(course,allowed) {
    const legacy=readJSON(CREATE_KEY+':'+state.user.id,{});
    course=course||selectedCourse(state.user.id,allowed,allowed.includes(legacy.course)?legacy.course:allowed[0]||'');
    return {...{course,topics:[],count:10,timer:'countup',minutes:25},...(legacy.course===course?legacy:{}),...readJSON(CREATE_KEY+':'+state.user.id+':'+course,{}),course};
  }
  function saveCreate(value) {
    try{localStorage.setItem(CREATE_KEY+':'+state.user.id+':'+value.course,JSON.stringify(value));}catch{}
    rememberCourse(state.user.id,value.course);
  }

  async function creation(course) {
    const version=++creationVersion;
    destroy=()=>{++creationVersion;};
    main.innerHTML = '<section class="paper sp-loading"><p>正在读取可练习章节…</p></section>';
    let cohort;
    try{cohort=enrolledCourses((await api('classes')).classes);}catch(error){
      if(version===creationVersion){main.innerHTML='<p role="alert">'+h(error.message)+'</p><button data-retry>重试</button>';main.querySelector('[data-retry]').onclick=()=>creation(course);}return;
    }
    if(version!==creationVersion)return;
    const enrolled=cohort.map(c=>c.id);
    let settings=readCreate(enrolled.includes(course)?course:'',enrolled);
    settings.level=['review','balanced','challenge'].includes(settings.level)?settings.level:'balanced';
    const catalogFor=()=>api('self-practice/catalog?course='+encodeURIComponent(settings.course));
    let catalog;
    let attempts = [];
    try {
      [catalog, attempts] = await Promise.all([
        catalogFor(),
        api('self-practice/attempts').then((value) => value.attempts || []).catch(() => []),
      ]);
    } catch (error) {
      if(version!==creationVersion)return;
      main.innerHTML = `<section class="paper sp-error"><h1>暂时无法读取练习</h1><p>${h(error.message)}</p><button class="primary" data-sp-retry>重试</button></section>`;
      main.querySelector('[data-sp-retry]').onclick = () => creation(settings.course);
      return;
    }
    if(version!==creationVersion)return;
    const tabs=enrolled.length?enrolled:(catalog.courses||[]);
    if(!enrolled.length&&tabs.length&&!tabs.includes(settings.course)){settings=readCreate(tabs[0],tabs);catalog=await catalogFor();if(version!==creationVersion)return;}
    attempts=attempts.filter(a=>a.course===settings.course);

    const counts = Array.isArray(catalog?.counts) && catalog.counts.length ? catalog.counts : [5, 10, 15, 20];
    if (!counts.includes(settings.count)) settings.count = counts[0];
    let units = catalog?.units || [];
    const availableByTopic = new Map();
    for (const unit of units) for (const topic of unit.topics || []) availableByTopic.set(topic.id, topic.count ?? 0);
    settings.topics = [...new Set(settings.topics || [])].filter((id) => availableByTopic.has(id));
    const available = availableQuestionCount(catalog, settings.topics);

    main.innerHTML = `<section class="paper sp-create" data-page="create">
  <header class="sp-create-head">
    <div><h1>自主模考</h1><p class="sp-sub">模考不计入班级成绩 · 全程锁屏监考（禁学习重点与 AI 助手，累计切屏 3 次自动交卷）。</p></div>
    ${subjectSwitcher(tabs,settings.course,{className:'sp-course',attribute:'course',label:'选择学科',tabs:true})}
  </header>
  <div class="sp-create-grid">
    <section class="sp-card sp-picker" aria-labelledby="sp-pick-title">
      <div class="sp-card-head"><h2 id="sp-pick-title">选择章节</h2><span class="sp-muted" data-available>${settings.topics.length?`可练 ${available} 题`:"请选择章节"}</span></div>
      <div class="sp-difficulty"><label for="sp-difficulty">难度</label><select id="sp-difficulty"><option value="review">巩固</option><option value="balanced">均衡</option><option value="challenge">挑战</option></select><small data-rate-hint></small></div>
      <button type="button" class="secondary" data-all-topics>选择本学科全部开放章节</button><div class="sp-units" data-units>${units.length ? units.map((unit) => unitMarkup(unit, settings)).join('') : '<p class="sp-empty">老师尚未向你所在班级开放可自主练习的章节。</p>'}</div>
    </section>
    <section class="sp-card sp-setup" aria-labelledby="sp-setup-title">
      <div class="sp-configuration">
      <h2 id="sp-setup-title">考试设置</h2>
      <div class="sp-field"><span class="sp-label">题目数量</span><div class="sp-seg" data-counts>${counts.map((count) => `<button type="button" data-count="${count}" aria-pressed="${settings.count === count}">${count} 道</button>`).join('')}</div><p class="sp-warn" data-count-warn role="status"></p></div>
      <div class="sp-field"><span class="sp-label">计时方式</span><div class="sp-seg" data-timers data-mode="timer"><button type="button" data-timer="countup" aria-pressed="${settings.timer === 'countup'}">正计时</button><button type="button" data-timer="countdown" aria-pressed="${settings.timer === 'countdown'}">倒计时</button></div></div>
      <div class="sp-field" data-minutes-row ${settings.timer === 'countdown' ? '' : 'hidden'}><label class="sp-label" for="sp-minutes">考试时长</label><div class="sp-inline"><input id="sp-minutes" type="number" min="1" max="240" step="1" value="${settings.minutes}" inputmode="numeric"><span>分钟</span></div><p class="sp-warn" data-minutes-warn role="status"></p></div>
      <div class="sp-summary" data-summary aria-live="polite"></div>
      </div>
      <div class="sp-create-actions">
        <button type="button" class="sp-settings-trigger" data-open-settings aria-haspopup="dialog" title="调整题量与计时"><strong data-quick-summary></strong><span data-quick-timer></span></button>
        <p>开考后将锁定当前屏幕，关闭 AI 助手与所选章节学习重点；累计切屏 3 次触发强制交卷。</p><button type="button" class="primary sp-start" data-start>一键开始</button>
      </div>
    </section>
  </div>
  <section class="sp-recent" aria-labelledby="sp-recent-title">
    <div class="sp-card-head"><h2 id="sp-recent-title">${courseName(settings.course)} · 最近模考</h2><button type="button" class="link" data-history>本学科记录</button></div>
    <div data-recent>${recentMarkup(attempts.slice(0, 3), h)}</div>
  </section>
</section>`;

    const page = main.querySelector('[data-page="create"]');
    const unitsHost = page.querySelector('[data-units]');
    const countHost = page.querySelector('[data-counts]');
    const timerHost = page.querySelector('[data-timers]');
    const minutesRow = page.querySelector('[data-minutes-row]');
    const minutesInput = page.querySelector('#sp-minutes');
    const summary = page.querySelector('[data-summary]');
    const start = page.querySelector('[data-start]');
    const recent = page.querySelector('[data-recent]');
    let creating=false;

    const rateSelect=page.querySelector('#sp-difficulty'),rateHint=page.querySelector('[data-rate-hint]');
    rateSelect.value=settings.level;
    rateSelect.onchange=()=>{settings.level=rateSelect.value;paint();};
    page.querySelector('[data-all-topics]').onclick=()=>{
      settings.topics=[...availableByTopic].filter(([,count])=>count>0).map(([id])=>id);
      unitsHost.querySelectorAll('[data-topic]').forEach(input=>input.checked=!input.disabled);
      updateUnitCheckboxes();paint();
    };
    const setup=page.querySelector('.sp-setup');
    const configuration=setup.querySelector('.sp-configuration');
    const openSettings=page.querySelector('[data-open-settings]');
    const quickSummary=openSettings.querySelector('[data-quick-summary]');
    const quickTimer=openSettings.querySelector('[data-quick-timer]');
    let draft=null, applyButton;
    openSettings.onclick=()=>{
      const dialog=document.createElement('dialog');
      dialog.className='sp-dialog sp-settings-sheet';
      dialog.setAttribute('aria-labelledby','sp-setup-title');
      draft={count:settings.count,timer:settings.timer,minutes:settings.minutes};
      const actions=document.createElement('footer');
      actions.innerHTML='<button type="button" class="secondary" data-cancel>取消</button><button type="button" class="primary" data-apply>应用</button>';
      applyButton=actions.querySelector('[data-apply]');
      dialog.append(configuration,actions);attachDialog(dialog);
      const compact=matchMedia('(max-width:900px)');
      const resize=()=>{if(!compact.matches)dialog.close();};
      compact.addEventListener('change',resize);
      dialog.addEventListener('close',()=>{
        compact.removeEventListener('change',resize);
        if(dialog.returnValue==='apply')Object.assign(settings,draft);
        draft=null;applyButton=null;
        setup.prepend(configuration);removeClosedDialog(dialog);minutesInput.value=settings.minutes;
        if(page.isConnected){paint();if(compact.matches)openSettings.focus({preventScroll:true});}
      },{once:true});
      actions.querySelector('[data-cancel]').onclick=()=>dialog.close();
      applyButton.onclick=()=>dialog.close('apply');
      dialog.onclick=e=>{
        if(e.target!==dialog)return;
        const r=dialog.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
      };
      paint();dialog.showModal();
      (countHost.querySelector('[aria-pressed=true]:not(:disabled)')||applyButton).focus();
    };
    const paint = () => {
      if(!draft)saveCreate(settings);
      const values=draft||settings;
      const availableCount = availableQuestionCount(catalog, settings.topics);
      page.querySelector('[data-available]').textContent = settings.topics.length ? `可练 ${availableCount} 题`+(availableCount<settings.count?` · 还差 ${settings.count-availableCount} 题`:"") : "请选择章节";
      for (const button of countHost.querySelectorAll('[data-count]')) {
        const value = Number(button.dataset.count);
        button.setAttribute('aria-pressed', String(values.count === value));
        button.disabled = availableCount > 0 && value > availableCount;
        button.title = button.disabled ? `当前仅 ${availableCount} 题` : '';
      }
      const warn = configuration.querySelector('[data-count-warn]');
      warn.textContent = availableCount === 0 ? '' : values.count > availableCount ? `当前仅 ${availableCount} 题，无法组成 ${values.count} 道` : '';
      for (const button of timerHost.querySelectorAll('[data-timer]')) button.setAttribute('aria-pressed', String(values.timer === button.dataset.timer));
      minutesRow.hidden = values.timer !== 'countdown';
      summary.innerHTML = summaryMarkup({...settings,...values}, availableCount, h);
      const validMinutes=Number.isInteger(values.minutes)&&values.minutes>=1&&values.minutes<=240;
      minutesInput.setAttribute('aria-invalid', String(values.timer==='countdown'&&!validMinutes));
      configuration.querySelector('[data-minutes-warn]').textContent=values.timer==='countdown'&&!validMinutes?'倒计时需为 1–240 之间的整数分钟':'';
      if(applyButton)applyButton.disabled=values.timer==='countdown'&&!validMinutes;
      quickSummary.textContent=`${settings.count} 题`;
      quickTimer.textContent=settings.timer==='countdown'?`倒计时 ${settings.minutes} 分钟 ▾`:'正计时 ▾';
      rateHint.textContent={review:'侧重间隔重做个人错题，并练习同知识点新题。',balanced:'兼顾个人薄弱点、未见新题和跨章节覆盖。',challenge:'减少原题重做，侧重薄弱知识点的新情境。'}[settings.level];
      start.disabled = creating || !settings.topics.length || settings.count > availableCount || (settings.timer==='countdown'&&!validMinutes);
      if (!units.length) start.disabled = true;
    };

    const toggleCourse = async (course) => {
      if (course === settings.course) return;
      saveCreate(settings);
      await creation(course);
    };
    page.querySelectorAll('[data-course]').forEach((button) => {
      button.onclick = () => toggleCourse(button.dataset.course);
    });
    unitsHost.addEventListener('change', (event) => {
      const input = event.target.closest('input[data-topic],input[data-unit-all]');
      if (!input || input.disabled) return;
      const inputs = input.hasAttribute('data-unit-all')
        ? [...input.closest('[data-unit]').querySelectorAll('input[data-topic]:not(:disabled)')]
        : [input];
      const ids = inputs.map(item => item.dataset.topic);
      settings.topics = input.checked ? [...new Set([...settings.topics, ...ids])] : settings.topics.filter(id => !ids.includes(id));
      inputs.forEach(item => item.checked = settings.topics.includes(item.dataset.topic));
      updateUnitCheckboxes();
      paint();
    });
    function updateUnitCheckboxes() {
      for (const unit of units) {
        const host = unitsHost.querySelector(`[data-unit="${CSS.escape(unit.unitId)}"]`);
        if (!host) continue;
        const inputs = [...host.querySelectorAll('input[data-topic]:not(:disabled)')];
        const checked = inputs.filter((input) => settings.topics.includes(input.dataset.topic)).length;
        const parent = host.querySelector('input[data-unit-all]');
        parent.checked = checked > 0 && checked === inputs.length;
        parent.indeterminate = checked > 0 && checked < inputs.length;
        parent.disabled = inputs.length === 0;
        host.querySelector('[data-unit-selection]').textContent = checked === inputs.length && checked ? '全选' : checked ? `${checked}/${inputs.length}` : '全选';
      }
    }
    countHost.addEventListener('click', (event) => {
      const button = event.target.closest('[data-count]');
      if (!button || button.disabled) return;
      (draft||settings).count = Number(button.dataset.count);
      paint();
    });
    timerHost.addEventListener('click', (event) => {
      const button = event.target.closest('[data-timer]');
      if (!button) return;
      (draft||settings).timer = button.dataset.timer;
      paint();
    });
    minutesInput.addEventListener('input', () => {
      const value = Number(minutesInput.value);
      (draft||settings).minutes = value;
      configuration.querySelector('[data-minutes-warn]').textContent = value >= 1 && value <= 240 ? '' : '倒计时需在 1–240 分钟之间';
      paint();
    });
    page.querySelector('[data-history]').onclick = () => showHistory(attempts);
    page.querySelectorAll('[data-continue]').forEach((link) => {
      link.onclick = (event) => { event.preventDefault(); go(link.getAttribute('data-continue')); };
    });
    summary.onclick=e=>{const b=e.target.closest('[data-remove]');if(!b)return;settings.topics=settings.topics.filter(id=>id!==b.dataset.remove);unitsHost.querySelectorAll('[data-topic]').forEach(input=>input.checked=settings.topics.includes(input.dataset.topic));updateUnitCheckboxes();paint();};
    start.onclick = async () => {
      if (start.disabled || creating) return;
      if (settings.timer === 'countdown' && !(settings.minutes >= 1 && settings.minutes <= 240)) {
        configuration.querySelector('[data-minutes-warn]').textContent = '倒计时需在 1–240 分钟之间';
        minutesInput.focus();
        return;
      }
      creating=true;start.disabled = true;
      start.textContent = '正在组卷…';
      void requestExamFullscreen();
      try {
        const signature=JSON.stringify([settings.course,[...settings.topics].sort(),settings.count,settings.timer,settings.minutes,settings.level]);
        if(settings.pendingSignature!==signature){settings.pendingSignature=signature;settings.pendingClientId=crypto.randomUUID();saveCreate(settings);}
        const clientId=settings.pendingClientId;
        const {attempt} = await post('self-practice/attempts', {
          clientId,
          course: settings.course,
          topicIds: settings.topics,
          level: settings.level,
          questionCount: settings.count,
          timerMode: settings.timer,
          timeLimitMinutes: settings.timer === 'countdown' ? settings.minutes : 0,
        });

        if(version!==creationVersion)return;
        delete settings.pendingClientId;delete settings.pendingSignature;saveCreate(settings);
        go('self-practice/attempt/' + encodeURIComponent(attempt.id));
      } catch (error) {
        void exitExamFullscreen();
        if(version!==creationVersion)return;
        creating=false;paint();
        start.textContent = '一键开始';
        toast(error.message);
      }
    };
    updateUnitCheckboxes();
    paint();
    paintRecent(attempts, recent, h);
  }

  function unitMarkup(unit, settings) {
    const checked = unit.topics.filter((topic) => settings.topics.includes(topic.id)).length;
    const courseTitle=subjectInfo(settings.course)?.english;
    const unitHeading=unit.title.match(/\bUnit\s+\d+\b.*$/i)?.[0];
    const title=unitHeading || (courseTitle && unit.title.startsWith(courseTitle+' ')?unit.title.slice(courseTitle.length+1):unit.title);
    return `<details class="sp-unit" data-unit="${h(unit.unitId)}" ${checked || unit.unitId.includes('-2') ? 'open' : ''}>
      <summary class="sp-unit-summary"><label class="sp-unit-select"><input type="checkbox" data-unit-all ${checked === unit.topics.length && checked ? 'checked' : ''} aria-label="选择 ${h(unit.title)} 全部可练习章节"><span class="sp-unit-select-text" data-unit-selection>全选</span></label><span class="sp-unit-name">${h(title)}</span><span class="sp-unit-total">${unit.questionCount} 题</span></summary>
      <div class="sp-topics">${unit.topics.map((topic) => `<label class="sp-topic ${topic.count ? '' : 'is-empty'}">
        <input type="checkbox" data-topic="${h(topic.id)}" ${settings.topics.includes(topic.id) ? 'checked' : ''} ${topic.count ? '' : 'disabled'}>
        <span class="sp-topic-name"><strong>${h(topic.id)} ${h(topic.name)}</strong><small>${h(topic.title || '')}</small></span>
        <span class="sp-topic-count" data-empty="${topic.count ? 'false' : 'true'}">${topic.count ? topic.count + ' 题' : '暂无可练习题目'}</span>
      </label>`).join('')}</div>
    </details>`;
  }

  function summaryMarkup(settings, available, h) {
    const chips = settings.topics.map((id) => `<span class="sp-chip">${h(id)}<button type="button" data-remove="${h(id)}" aria-label="移除 ${h(id)}">×</button></span>`).join('');
    return `<div class="sp-chips">${chips || '<span class="sp-muted">尚未选择章节</span>'}</div>
      <p><strong>${settings.topics.length}</strong> 个章节 · <strong>${settings.count}</strong> 题 · ${settings.timer === 'countdown' ? '倒计时 ' + settings.minutes + ' 分钟' : '正计时'}${available ? '' : ' · 暂无可练题'}</p>`;
  }

  function recentMarkup(attempts, h) {
    if (!attempts.length) return '<p class="sp-empty">还没有模考记录。</p>';
    return `<div class="sp-recent-list">${attempts.map((attempt) => {
      const forced = Boolean(attempt.proctor?.forcedSubmit || attempt.result?.forcedSubmit);
      const switches = Number(attempt.proctor?.switchCount) || 0;
      const proctorMeta = forced ? ' · 切屏强制交卷' : (switches > 0 ? ` · 切屏 ${switches} 次` : '');
      return `<button type="button" class="sp-recent-row" data-open-attempt="${h(attempt.id)}" data-status="${h(attempt.status)}">
      <span class="sp-recent-main"><strong>${attempt.taskId?'模考作业 · ':''}${h(courseName(attempt.course))} · ${attempt.topicIds.length} 章 · ${attempt.questionCount} 题</strong><small>${new Date(attempt.createdAt).toLocaleString('zh-CN', {month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit'})}${proctorMeta}</small></span>
      <span class="sp-recent-side">${attempt.result ? `<b>${attempt.result.total}/${attempt.result.maxPoints}</b><small>${accuracyBadge(attempt.result.percent)}</small>` : attempt.status === 'active' ? '<b>继续</b>' : attempt.status === 'created' ? '<b>未开始</b>' : '<b>已交卷</b>'}</span>
    </button>`;
    }).join('')}</div>`;
  }

  function paintRecent(attempts, host, h) {
    host.innerHTML = recentMarkup(attempts.slice(0, 3), h);
    host.querySelectorAll('[data-open-attempt]').forEach((button) => {
      button.onclick = () => {
        const id = button.dataset.openAttempt;
        if (button.dataset.status !== 'submitted') void requestExamFullscreen();
        go((button.dataset.status === 'submitted' ? 'self-practice/result/' : 'self-practice/attempt/') + encodeURIComponent(id));
      };
    });
  }

  function showHistory(attempts) {
    const dialog = document.createElement('dialog');
    dialog.className = 'sp-dialog sp-history';
    dialog.innerHTML = `<header><h2>全部模考记录</h2><button type="button" class="sp-icon" data-close aria-label="关闭">×</button></header>
      <div class="sp-history-body">${recentMarkup(attempts, h)}</div>`;
    attachDialog(dialog);
    dialog.addEventListener('close', () => removeClosedDialog(dialog));
    dialog.querySelector('[data-close]').onclick = () => dialog.close();
    dialog.querySelectorAll('[data-open-attempt]').forEach((button) => {
      button.onclick = () => {
        const id = button.dataset.openAttempt;
        dialog.close();
        if (button.dataset.status !== 'submitted') void requestExamFullscreen();
        go((button.dataset.status === 'submitted' ? 'self-practice/result/' : 'self-practice/attempt/') + encodeURIComponent(id));
      };
    });
    dialog.showModal();
  }

  async function runAttempt(id) {
    const version=++creationVersion;
    let disposed=false, timer=null, saveTimer=null;
    const current=()=>!disposed&&version===creationVersion;
    destroy=()=>{disposed=true;++creationVersion;};
    const reload=()=>{destroy?.();closeDialogs();return runAttempt(id);};
    main.innerHTML='<section class="paper sp-loading"><p>正在载入本次练习…</p></section>';
    let paper;
    try {
      ({attempt:paper}=await api('self-practice/attempts/'+encodeURIComponent(id)));
      if(!current())return;
      if(paper.status==='submitted'){go('self-practice/result/'+encodeURIComponent(id));return;}
      if(paper.status==='created'){
        await preload(paper.questions[0]);if(!current())return;
        ({attempt:paper}=await post(`self-practice/attempts/${encodeURIComponent(id)}/start`,{}));
        if(!current())return;
      }
      examChanged();
      if(paper.status!=='active'||!paper.questions.length)throw Error('本次练习尚未开始，请重试');
    }catch(error){
      if(!current())return;
      if(error.status===409){go('self-practice/result/'+encodeURIComponent(id));return;}
      main.innerHTML=`<section class="paper sp-error"><h1>暂时无法开始练习</h1><p>${h(error.message)}</p><button class="primary" data-start-retry>重试</button><a class="secondary" href="#self-practice">返回自主模考</a></section>`;
      main.querySelector('[data-start-retry]').onclick=reload;return;
    }
    const local=readJSON(LOCAL_KEY+id,null),useLocal=Boolean(local?.dirty);
    const answers={...(useLocal?local.answers:paper.answers)};
    const excluded={...(useLocal?local.excluded:paper.excluded)};
    const flags=new Set(useLocal?(local.flags||[]):(paper.flags||[]));
    const questions=paper.questions;
    let index=Math.min(questions.length-1,Math.max(0,(useLocal?local.index:paper.index)||0));
    let revision=paper.revision,dirty=useLocal,saving=null,editVersion=0;
    let savedRevConflict=useLocal&&local.revision!==undefined&&local.revision!==revision;
    let frozen=savedRevConflict,submitting=false,reviewing=false;
    const maxSwitches=Number(paper.proctor?.maxSwitches)||MAX_PROCTOR_SWITCHES;
    const serverEventIds=new Set((paper.proctor?.events||[]).map(e=>e?.id).filter(Boolean));
    let pendingEpisodes=Array.isArray(local?.pendingEpisodes)?local.pendingEpisodes.filter(e=>e?.id&&!serverEventIds.has(e.id)):[];
    let serverSwitchCount=Number(paper.proctor?.switchCount)||0;
    const totalSwitches=()=>serverSwitchCount+pendingEpisodes.length;
    if(totalSwitches()>=maxSwitches)frozen=true;
    const serverOffset=Date.parse(paper.serverNow||new Date().toISOString())-Date.now();
    const seconds=()=>paper.timerMode==='countdown'?Math.max(0,Math.ceil((Date.parse(paper.deadlineAt)-Date.now()-serverOffset)/1000)):Math.max(0,Math.floor((Date.now()+serverOffset-Date.parse(paper.startedAt))/1000));
    const expired=()=>paper.timerMode==='countdown'&&seconds()<=0;
    const views=readingPositions(LOCAL_KEY+state.user.id+':'+id+':reading',local?.views);
    document.body.classList.add('sp-immersive');
    document.body.dataset.mcqActive='true';
    document.body.dataset.mcqQuestionType='choice';
    document.body.dataset.examLocked='true';
    main.innerHTML=`<section class="sp-run mcq-work" data-page="run" translate="no" spellcheck="false" data-gramm="false">
      <div class="sp-proctor-watermark" data-proctor-watermark aria-hidden="true"></div>
      <header class="mcq-toolbar mcq-top"><button type="button" data-exit aria-label="提前检查并交卷">提前交卷</button><h1>${courseName(paper.course)} · 模考</h1><div class="mcq-session-status"><span class="sp-proctor-pill" data-proctor-pill data-strikes="0" role="status">${PROCTOR_LOCK_SVG}<span data-proctor-text></span></span><button type="button" class="secondary sp-fullscreen-btn" data-lock-fullscreen hidden>全屏锁定</button><span class="mcq-save" data-save role="status"></span><button type="button" data-retry-save hidden>重试保存</button><button type="button" data-retry-submit hidden>重试交卷</button><span id="mcq-timer" data-timer role="timer"></span></div></header>
      <section class="mcq-question" data-question></section><div class="mcq-answerbar" data-answers></div>
    </section>`;
    const study=studyControls({api,toast,user:state.user,source:'mock',assignmentId:id});
    const page=main.firstElementChild,questionHost=page.querySelector('[data-question]'),answerHost=page.querySelector('[data-answers]'),saveState=page.querySelector('[data-save]'),timerHost=page.querySelector('[data-timer]'),retrySave=page.querySelector('[data-retry-save]'),retrySubmit=page.querySelector('[data-retry-submit]');
    const proctorPill=page.querySelector('[data-proctor-pill]'),proctorText=page.querySelector('[data-proctor-text]'),fullscreenBtn=page.querySelector('[data-lock-fullscreen]');
    page.querySelector('[data-proctor-watermark]').style.backgroundImage=proctorWatermarkDataUri(state.user,id);
    const persistLocal=()=>writeJSON(LOCAL_KEY+id,{answers,excluded,flags:[...flags],index,revision,dirty,pendingEpisodes,savedAt:Date.now()});
    const setSave=text=>{if(current())saveState.textContent=text;};
    const paintProctor=()=>{
      if(!current())return;
      const count=Math.min(maxSwitches,totalSwitches());
      proctorPill.dataset.strikes=String(count);
      proctorText.textContent=`锁屏监考 · 切屏 ${count}/${maxSwitches}`;
      fullscreenBtn.hidden=!canRequestExamFullscreen()||isExamFullscreen();
    };
    const paintState=()=>{
      const q=questions[index],selected=answers[q.id];
      answerHost.querySelectorAll('[data-choice]').forEach((button,i)=>{button.setAttribute('aria-checked',String(button.dataset.choice===selected));button.tabIndex=selected?(button.dataset.choice===selected?0:-1):(i===0?0:-1);button.disabled=frozen;button.classList.toggle("excluded",(excluded[q.id]||[]).includes(button.dataset.choice));});
      for(const dot of answerHost.querySelectorAll('[data-strike]')){dot.disabled=frozen;dot.setAttribute('aria-pressed',String((excluded[q.id]||[]).includes(dot.dataset.strike)));}
      const flag=questionHost.querySelector('#mcq-flag');
      if(flag){flag.disabled=frozen;flag.setAttribute('aria-pressed',String(flags.has(q.id)));flag.textContent=flags.has(q.id)?'⚑ 已标记':'⚑ 标记';}
      const clearBtn=answerHost.querySelector('#mcq-clear');
      if(clearBtn)clearBtn.disabled=frozen||!selected;
      const prevBtn=answerHost.querySelector('[data-prev]');
      if(prevBtn)prevBtn.disabled=index===0||submitting||frozen;
      const nextBtn=answerHost.querySelector('[data-next]');
      if(nextBtn)nextBtn.disabled=submitting||savedRevConflict||frozen;
    };
    const showConflict=()=>{
      if(!current()||page.querySelector('.sp-conflict'))return;
      frozen=true;paintState();
      const bar=document.createElement('div');bar.className='sp-conflict';bar.setAttribute('role','alert');
      bar.innerHTML='<p>另一台设备更新了答案。本机未同步内容已暂存，请载入账号里的最新答案后继续。</p><button type="button" class="secondary">载入账号里的答案</button>';
      bar.querySelector('button').onclick=()=>{writeJSON(LOCAL_KEY+id+':conflict-backup',readJSON(LOCAL_KEY+id,null));removeLocal(LOCAL_KEY+id);reload();};
      page.prepend(bar);
    };
    const sync=async()=>{
      if(savedRevConflict)return false;
      if(saving)return saving;
      if(!dirty)return true;
      clearTimeout(saveTimer);
      saving=(async()=>{
        while(dirty&&!savedRevConflict){
          const sentVersion=editVersion,payload={revision,answers:{...answers},excluded:structuredClone(excluded),flags:[...flags],index};
          setSave('正在保存…');
          try{
            const out=await put(`self-practice/attempts/${encodeURIComponent(id)}/answers`,payload);
            revision=out.revision;dirty=editVersion!==sentVersion;
            // Do not replace a newer screen's local draft after navigation.
            if(current()){persistLocal();retrySave.hidden=true;setSave(dirty?'正在保存最新答案…':'已保存到账号');}
          }catch(error){
            dirty=true;if(current())persistLocal();
            if(error.status===409){
              // The server may have auto-submitted while the last save was in flight.
              try{const latest=await api(`self-practice/attempts/${encodeURIComponent(id)}`);if(latest.attempt.status==='submitted'){if(current()){views.clear();go('self-practice/result/'+encodeURIComponent(id));}return false;}}catch{}
              savedRevConflict=true;setSave('答案版本已更新');showConflict();
            }else{setSave('尚未保存到账号，请保持本页并重试');if(current())retrySave.hidden=false;}
            return false;
          }
          if(!current())return !dirty;
        }
        return true;
      })();
      try{return await saving;}finally{saving=null;}
    };
    const scheduleSave=()=>{dirty=true;editVersion++;const stored=persistLocal();setSave(stored?'正在保存…':'正在保存；本机无法暂存，请勿关闭本页');clearTimeout(saveTimer);saveTimer=setTimeout(()=>sync(),450);};
    const choose=(choice)=>{
      if(frozen||!current())return;
      if(expired()){submitPaper(true);return;}
      const q=questions[index];if(!q.optionLabels.includes(choice))return;
      answers[q.id]=choice;excluded[q.id]=(excluded[q.id]||[]).filter(x=>x!==choice);paintState();scheduleSave();
    };
    const calculator=createCalculatorTool({scope:['mock',state.user.id,id],toast});
    const paintQuestion=()=>{
      lessons.destroy();
      const q=questions[index],view=views.get(q.id)||{};
      const screen=questionView(q,h,{number:index+1,zoom:view.zoom,textOpen:view.text,label:`第 ${index+1} / ${questions.length} 题`});
      questionHost.innerHTML=screen.tools+screen.paper;
      answerHost.innerHTML=screen.choices+answerNavigation({choice:true,first:index===0,last:index===questions.length-1});
      const tools=questionHost.querySelector('.question-tools'),marker=questionMarker(tools,JSON.stringify(['mock',state.user.id,id,q.id]),toast);
      const paperElement=bindQuestionPaper(page,marker,{view,changed:storeView,firstTextKey:'prompt'});
      function storeView(){
        const next={zoom:paperElement.classList.contains('zoom'),text:!questionHost.querySelector('#mcq-accessible').hidden,x:paperElement.scrollLeft,y:paperElement.scrollTop};
        views.set(q.id,next);
      }
      paperElement.addEventListener('scroll',storeView,{passive:true});
      calculator.mount(tools,{number:index+1,place:panel=>answerHost.append(panel)});
      study.mount(tools,q,false);
      mountQuestionMenu(tools,{allowMike:false});
      answerHost.querySelectorAll('[data-choice]').forEach(button=>button.onclick=()=>choose(button.dataset.choice));
      for(const dot of answerHost.querySelectorAll('[data-strike]'))dot.onclick=()=>{
        if(frozen||!current())return;if(expired()){submitPaper(true);return;}
        const label=dot.dataset.strike,set=new Set(excluded[q.id]||[]);
        if(set.has(label))set.delete(label);else{set.add(label);if(answers[q.id]===label)delete answers[q.id];}
        excluded[q.id]=[...set];paintState();scheduleSave();
      };
      questionHost.querySelector('#mcq-flag').onclick=()=>{if(frozen)return;if(flags.has(q.id))flags.delete(q.id);else flags.add(q.id);paintState();scheduleSave();};
      answerHost.querySelector('#mcq-clear').onclick=()=>{if(frozen)return;delete answers[q.id];paintState();scheduleSave();};
      answerHost.querySelector('[data-palette]').onclick=paletteDialog;
      answerHost.querySelector('[data-prev]').onclick=()=>goTo(index-1);
      answerHost.querySelector('[data-next]').onclick=()=>index===questions.length-1?review():goTo(index+1);
      paintState();
    };
    const goTo=next=>{if(submitting||frozen||!current())return;const target=Math.max(0,Math.min(questions.length-1,next));if(target===index)return;index=target;paintQuestion();enterQuestion(questionHost);scheduleSave();main.scrollTo({top:0});questionHost.querySelector('#mcq-question-heading').focus({preventScroll:true});};
    const paletteDialog=()=>{
      if(frozen||!current())return;closeDialogs();const dialog=document.createElement('dialog');dialog.className='sp-dialog mcq-palette-dialog';
      dialog.innerHTML=`<header><h2>答题卡</h2><button type="button" class="sp-icon" data-close aria-label="关闭">×</button></header><section class="sp-submit-body"><p>未答 ${questions.filter(q=>!answers[q.id]).length} 题 · 标记 ${flags.size} 题</p>${questionIndexMarkup}<p class="sp-proctor-note">锁屏监考中已关闭题面导出、学习重点与 AI 助手，交卷后可下载试卷并查看解析。</p></section><footer><button type="button" class="primary wide" data-review>检查并提交</button></footer>`;
      attachDialog(dialog);dialog.addEventListener('close',()=>removeClosedDialog(dialog));dialog.querySelector('[data-close]').onclick=()=>dialog.close();
      bindQuestionIndex(dialog,{questions,index,answered:q=>Boolean(answers[q.id]),flags,jump:n=>{dialog.close();goTo(n);}});
      dialog.querySelector('[data-review]').onclick=()=>{dialog.close();review();};dialog.showModal();
    };
    const review=async({fromExit=false}={})=>{
      if(frozen||reviewing||!current())return;reviewing=true;
      try{
        await sync();if(!current()||frozen)return;
        closeDialogs();const unanswered=questions.filter(q=>!answers[q.id]).length,dialog=document.createElement('dialog');dialog.className='sp-dialog sp-submit-dialog mcq-palette-dialog';
        dialog.innerHTML=`<header><h2>${fromExit?'提前交卷确认':'检查并提交'}</h2><button type="button" class="sp-icon" data-close aria-label="关闭">×</button></header><div class="sp-submit-body">${fromExit?'<p class="sp-proctor-note">锁屏监考期间不可中途退出考试；如需结束本次模考，请确认交卷。</p>':''}<p>${questions.length} 题中已答 <strong>${questions.length-unanswered}</strong> 题，未答 <strong>${unanswered}</strong> 题。</p>${unanswered?'<p class="sp-warn">未答题按 0 分计。交卷后不能修改原答案。</p>':''}${dirty?'<p class="sp-warn">还有答案未同步，交卷时会再次保存。</p>':''}${questionIndexMarkup}</div><footer><button type="button" class="secondary" data-close>继续作答</button><button type="button" class="primary" data-confirm>确认交卷</button></footer>`;
        attachDialog(dialog);bindQuestionIndex(dialog,{questions,index,answered:q=>Boolean(answers[q.id]),flags,jump:n=>{dialog.close();goTo(n);}});dialog.addEventListener('close',()=>removeClosedDialog(dialog));dialog.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>dialog.close());dialog.querySelector('[data-confirm]').onclick=()=>{dialog.close();submitPaper(false);};dialog.showModal();
      }finally{reviewing=false;}
    };
    const submitPaper=async(auto)=>{
      if(submitting||savedRevConflict||!current())return;
      submitting=true;frozen=true;clearTimeout(saveTimer);closeDialogs();paintState();retrySubmit.hidden=true;setSave(auto?'时间到，正在交卷…':'正在交卷…');
      try{
        await sync();if(!current()||savedRevConflict)return;
        const receipt=await post(`self-practice/attempts/${encodeURIComponent(id)}/submit`,{revision,answers:{...answers},flags:[...flags]});
        examChanged();
        if(!current())return;views.clear();if(!receipt.autoSubmitted||!dirty)removeLocal(LOCAL_KEY+id);clearInterval(timer);void exitExamFullscreen();go('self-practice/result/'+encodeURIComponent(id));
      }catch(error){
        if(!current())return;frozen=expired()||totalSwitches()>=maxSwitches;retrySubmit.hidden=false;setSave(frozen?'时间已到，交卷未确认，请重试':'交卷失败，答案已保留，请重试');toast(error.message);
      }finally{if(current()){submitting=false;paintState();}}
    };

    let proctorDialog=null,activeEpisode=null,proctorSending=null,blurTimer=null,veilTimer=null;
    let lastResolvedAt=0,hadFocus=document.hasFocus(),enteredFullscreen=isExamFullscreen(),unloading=false;
    const coarsePointer=()=>Boolean(window.matchMedia?.('(pointer: coarse)').matches);
    const baselineWidths={P:0,L:0};
    const orientationKey=()=>window.innerWidth>=window.innerHeight?'L':'P';
    const recordBaseline=()=>{const k=orientationKey();baselineWidths[k]=Math.max(baselineWidths[k],window.innerWidth||0);};
    recordBaseline();
    const isSplitShrunk=()=>{
      if(!coarsePointer())return false;
      const base=baselineWidths[orientationKey()];
      return base>0&&window.innerWidth<base*0.78;
    };
    const closeProctorDialog=()=>{
      if(!proctorDialog)return;
      const dlg=proctorDialog;proctorDialog=null;
      try{if(dlg.open)dlg.close();}catch{}
      removeClosedDialog(dlg);
    };
    const completeForcedSubmit=()=>{
      if(!current())return;
      submitting=true;frozen=true;
      clearInterval(timer);clearTimeout(saveTimer);clearTimeout(blurTimer);
      closeDialogs();closeProctorDialog();
      delete document.body.dataset.examVeiled;
      examChanged();views.clear();removeLocal(LOCAL_KEY+id);
      void exitExamFullscreen();
      toast('累计切屏已达 3 次，已触发强制自动交卷');
      go('self-practice/result/'+encodeURIComponent(id));
    };
    const flushProctorQueue=()=>{
      if(proctorSending)return proctorSending;
      if(!pendingEpisodes.length)return Promise.resolve();
      proctorSending=(async()=>{
        while(pendingEpisodes.length&&current()){
          const ep=pendingEpisodes[0];
          const awayMs=Math.max(0,Number(ep.awayMs)||(ep.startedAt?Date.now()-ep.startedAt:0));
          try{
            const out=await api(`self-practice/attempts/${encodeURIComponent(id)}/proctor`,{
              method:'POST',
              keepalive:true,
              body:{episodeId:ep.id,reason:ep.reason,awayMs,answers:{...answers},excluded:structuredClone(excluded),flags:[...flags],index},
            });
            pendingEpisodes=pendingEpisodes.filter(item=>item.id!==ep.id);
            serverSwitchCount=Math.max(serverSwitchCount,Number(out?.switchCount)||0);
            if(current()){persistLocal();paintProctor();}
            if(out?.forcedSubmitted||out?.alreadySubmitted||serverSwitchCount>=maxSwitches){
              completeForcedSubmit();
              return;
            }
          }catch(error){
            if(error?.status===409){
              try{const latest=await api(`self-practice/attempts/${encodeURIComponent(id)}`);if(latest?.attempt?.status==='submitted'){completeForcedSubmit();return;}}catch{}
            }
            if(current()&&totalSwitches()>=maxSwitches){
              const msg=proctorDialog?.querySelector('[data-proctor-error]');
              if(msg)msg.textContent='当前网络暂未连通，请检查网络后点击下方按钮完成强制交卷。';
              const retryBtn=proctorDialog?.querySelector('[data-retry-force]');
              if(retryBtn)retryBtn.hidden=false;
            }
            return;
          }
        }
      })();
      return proctorSending.finally(()=>{proctorSending=null;});
    };
    const showProctorDialog=(reason,forced)=>{
      if(!current())return;
      closeDialogs();
      document.body.dataset.examVeiled='true';
      const count=Math.min(maxSwitches,totalSwitches());
      const remaining=Math.max(0,maxSwitches-count);
      if(!proctorDialog){
        proctorDialog=document.createElement('dialog');
        proctorDialog.className='sp-dialog sp-proctor-dialog';
        proctorDialog.addEventListener('cancel',e=>e.preventDefault());
        document.body.append(proctorDialog);
      }
      proctorDialog.dataset.forced=String(Boolean(forced));
      if(forced){
        frozen=true;paintState();
        proctorDialog.innerHTML=`<header><span class="sp-proctor-dialog-icon" data-danger="true">${PROCTOR_SHIELD_SVG}</span><h2>累计切屏满 ${maxSwitches} 次 · 强制交卷</h2></header>
          <div class="sp-submit-body">
            <p>检测到<strong>${h(proctorReasonText(reason))}</strong>（第 <strong>${count} / ${maxSwitches}</strong> 次）。</p>
            <p class="sp-warn">已达到切屏上限，答题界面已锁定并自动提交当前已保存答案。</p>
            <p class="sp-proctor-error" data-proctor-error role="status">正在向服务器同步强制交卷结果…</p>
          </div>
          <footer><button type="button" class="primary wide" data-retry-force hidden>立即完成强制交卷</button></footer>`;
        proctorDialog.querySelector('[data-retry-force]').onclick=()=>{
          proctorDialog.querySelector('[data-proctor-error]').textContent='正在重试提交…';
          void flushProctorQueue();
        };
      }else{
        proctorDialog.innerHTML=`<header><span class="sp-proctor-dialog-icon">${PROCTOR_SHIELD_SVG}</span><h2>锁屏监考警告 · 第 ${count} / ${maxSwitches} 次切屏</h2></header>
          <div class="sp-submit-body">
            <p>检测到<strong>${h(proctorReasonText(reason))}</strong>。</p>
            <p class="sp-warn">本次模考全程严禁切屏、分屏、退出全屏或查看外部提示。你仅剩 <strong>${remaining}</strong> 次容错机会，累计满 <strong>${maxSwitches}</strong> 次将立即强制交卷。</p>
            <p class="sp-proctor-error" data-proctor-split-warn role="status"></p>
          </div>
          <footer><button type="button" class="primary wide" data-resume-lock>恢复锁屏并继续作答</button></footer>`;
        proctorDialog.querySelector('[data-resume-lock]').onclick=async()=>{
          lastResolvedAt=Date.now();
          await requestExamFullscreen();
          if(isExamFullscreen())enteredFullscreen=true;
          if(isSplitShrunk()){
            proctorDialog.querySelector('[data-proctor-split-warn]').textContent='请先关闭分屏或悬浮小窗，将浏览器恢复为全屏宽度后再继续作答。';
            return;
          }
          if(activeEpisode){
            const ep=pendingEpisodes.find(item=>item.id===activeEpisode.id);
            if(ep)ep.awayMs=Math.max(0,Date.now()-activeEpisode.startedAt);
            activeEpisode=null;
            persistLocal();
          }
          lastResolvedAt=Date.now();
          hadFocus=document.hasFocus();
          delete document.body.dataset.examVeiled;
          closeProctorDialog();
          paintProctor();
          void flushProctorQueue();
        };
      }
      if(!proctorDialog.open){try{proctorDialog.showModal();}catch{}}
    };
    const triggerSwitchViolation=(reason)=>{
      if(!current()||submitting||unloading||totalSwitches()>=maxSwitches)return;
      document.body.dataset.examVeiled='true';
      if(activeEpisode||Date.now()-lastResolvedAt<900)return;
      const episode={id:crypto.randomUUID(),reason,startedAt:Date.now(),awayMs:0};
      activeEpisode=episode;
      pendingEpisodes.push(episode);
      persistLocal();
      paintProctor();
      const forced=totalSwitches()>=maxSwitches;
      showProctorDialog(reason,forced);
      void flushProctorQueue();
    };

    fullscreenBtn.onclick=async()=>{
      lastResolvedAt=Date.now();
      await requestExamFullscreen();
      if(isExamFullscreen())enteredFullscreen=true;
      paintProctor();
    };

    const onVisibilityChange=()=>{
      if(!current()||unloading)return;
      if(document.visibilityState==='hidden')triggerSwitchViolation('visibility');
    };
    const onWindowFocus=()=>{hadFocus=true;clearTimeout(blurTimer);};
    const onWindowBlur=()=>{
      if(!current()||unloading||!hadFocus)return;
      clearTimeout(blurTimer);
      blurTimer=setTimeout(()=>{
        if(!current()||unloading||submitting)return;
        if(document.visibilityState==='hidden'||!document.hasFocus())triggerSwitchViolation('window_blur');
      },120);
    };
    const onFullscreenChange=()=>{
      if(!current()||unloading)return;
      const active=isExamFullscreen();
      paintProctor();
      if(active){enteredFullscreen=true;return;}
      if(enteredFullscreen){
        enteredFullscreen=false;
        triggerSwitchViolation('fullscreen_exit');
      }
    };
    const onViewportResize=()=>{
      if(!current()||unloading)return;
      if(isSplitShrunk())triggerSwitchViolation('split_screen');
      else recordBaseline();
    };
    const inCalculator=target=>Boolean(target?.closest?.('.student-calculator'));
    const blockExamClipboard=event=>{
      if(!current()||inCalculator(event.target))return;
      event.preventDefault();
    };
    const guardShortcuts=event=>{
      if(!current())return;
      if(event.key==='PrintScreen'||event.code==='PrintScreen'){
        event.preventDefault();
        document.body.dataset.examVeiled='true';
        try{void navigator.clipboard?.writeText?.('');}catch{}
        toast('锁屏监考期间严禁截屏或导出题面');
        clearTimeout(veilTimer);
        veilTimer=setTimeout(()=>{if(current()&&!proctorDialog?.open)delete document.body.dataset.examVeiled;},1800);
        return;
      }
      if(event.key==='F12'||((event.ctrlKey||event.metaKey)&&event.shiftKey&&['I','J','C'].includes(event.key.toUpperCase()))){
        event.preventDefault();return;
      }
      if((event.ctrlKey||event.metaKey)&&['p','s','u','f','g','c','x','v'].includes(event.key.toLowerCase())){
        if(inCalculator(event.target)&&['c','x','v'].includes(event.key.toLowerCase()))return;
        event.preventDefault();
        if(['p','s'].includes(event.key.toLowerCase()))toast('锁屏监考期间禁止打印或保存题面');
      }
    };

    const tick=()=>{if(!current())return;timerHost.textContent=formatClock(seconds());timerHost.dataset.low=paper.timerMode==='countdown'&&seconds()<=60?'true':'false';if(expired()&&!frozen)submitPaper(true);};
    retrySave.onclick=()=>sync();retrySubmit.onclick=()=>submitPaper(expired());
    page.querySelector('[data-exit]').onclick=()=>{if(!submitting&&!frozen)void review({fromExit:true});};
    const keyHandler=event=>{
      if(!current()||event.defaultPrevented||event.isComposing||event.ctrlKey||event.metaKey||event.altKey)return;
      if(document.querySelector('dialog[open]')||event.target.closest?.('.student-calculator')||!(event.target===document.body||page.contains(event.target)))return;
      if(event.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
      const q=questions[index],letter=event.key.toUpperCase();
      if(q.optionLabels.includes(letter)){event.preventDefault();choose(letter);}
      else if(event.target.closest('[role=radio]')&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)){
        event.preventDefault();const n=q.optionLabels.indexOf(event.target.closest('[data-choice]').dataset.choice),step=['ArrowLeft','ArrowUp'].includes(event.key)?-1:1,label=q.optionLabels[(n+step+q.optionLabels.length)%q.optionLabels.length];choose(label);answerHost.querySelector(`[data-choice="${label}"]`).focus();
      }else if(event.key==='ArrowRight'){event.preventDefault();goTo(index+1);}else if(event.key==='ArrowLeft'){event.preventDefault();goTo(index-1);}
    };
    const online=()=>{if(pendingEpisodes.length)void flushProctorQueue();if(expired())submitPaper(true);else if(dirty)sync();};
    const unload=event=>{unloading=true;setTimeout(()=>{unloading=false;},1500);if(dirty){event.preventDefault();event.returnValue='';}};
    window.addEventListener('pagehide',views.flush);
    document.addEventListener('visibilitychange',onVisibilityChange);
    window.addEventListener('focus',onWindowFocus);
    window.addEventListener('blur',onWindowBlur);
    document.addEventListener('fullscreenchange',onFullscreenChange);
    document.addEventListener('webkitfullscreenchange',onFullscreenChange);
    window.addEventListener('resize',onViewportResize);
    document.addEventListener('contextmenu',blockExamClipboard);
    document.addEventListener('copy',blockExamClipboard);
    document.addEventListener('cut',blockExamClipboard);
    document.addEventListener('paste',blockExamClipboard);
    document.addEventListener('dragstart',blockExamClipboard);
    document.addEventListener('keydown',guardShortcuts,true);
    document.addEventListener('keyup',guardShortcuts,true);
    document.addEventListener('keydown',keyHandler);
    window.addEventListener('online',online);
    window.addEventListener('beforeunload',unload);
    destroy=()=>{
      views.flush();
      window.removeEventListener('pagehide',views.flush);
      document.removeEventListener('visibilitychange',onVisibilityChange);
      window.removeEventListener('focus',onWindowFocus);
      window.removeEventListener('blur',onWindowBlur);
      document.removeEventListener('fullscreenchange',onFullscreenChange);
      document.removeEventListener('webkitfullscreenchange',onFullscreenChange);
      window.removeEventListener('resize',onViewportResize);
      document.removeEventListener('contextmenu',blockExamClipboard);
      document.removeEventListener('copy',blockExamClipboard);
      document.removeEventListener('cut',blockExamClipboard);
      document.removeEventListener('paste',blockExamClipboard);
      document.removeEventListener('dragstart',blockExamClipboard);
      document.removeEventListener('keydown',guardShortcuts,true);
      document.removeEventListener('keyup',guardShortcuts,true);
      document.removeEventListener('keydown',keyHandler);
      window.removeEventListener('online',online);
      window.removeEventListener('beforeunload',unload);
      calculator.destroy();study.destroy();
      disposed=true;++creationVersion;
      document.body.classList.remove('sp-immersive');
      delete document.body.dataset.mcqActive;
      delete document.body.dataset.mcqQuestionType;
      delete document.body.dataset.examLocked;
      delete document.body.dataset.examVeiled;
      clearInterval(timer);clearTimeout(saveTimer);clearTimeout(blurTimer);clearTimeout(veilTimer);
      closeProctorDialog();closeDialogs();
      void exitExamFullscreen();
    };
    paintQuestion();paintProctor();setSave(dirty?'有未同步答案':'已保存到账号');
    if(totalSwitches()>=maxSwitches){showProctorDialog(pendingEpisodes.at(-1)?.reason||'visibility',true);void flushProctorQueue();}
    else{if(pendingEpisodes.length)void flushProctorQueue();if(savedRevConflict)showConflict();else if(dirty)sync();}
    timer=setInterval(tick,1000);tick();
  }

  function optionText(question, label) {
    return question.optionText?.[label] || '';
  }

  function preload(question) {
    const first = question?.questionImages?.[0];
    if (!first) return Promise.resolve();
    return new Promise((resolve) => {
      const image = new Image();
      const timeout=setTimeout(resolve,5000);
      image.onload = image.onerror = () => {clearTimeout(timeout);resolve();};
      image.src = '/api/homework/files/' + encodeURIComponent(first);
    });
  }

  async function result(id) {
    const version=++creationVersion;destroy=()=>{++creationVersion;};
    void exitExamFullscreen();
    main.innerHTML = '<section class="paper sp-loading"><p>正在读取成绩…</p></section>';
    let attempt;
    try {
      ({attempt} = await api('self-practice/attempts/' + encodeURIComponent(id) + '/result'));
      if(version!==creationVersion)return;
    } catch (error) {
      if(version!==creationVersion)return;
      main.innerHTML = `<section class="paper sp-error"><h1>暂时无法读取成绩</h1><p>${h(error.message)}</p><a class="primary" href="#self-practice">返回自主模考</a></section>`;
      return;
    }
    const result = attempt.result;
    const wrong = result.questions.filter((question) => !question.correct);
    const corrections = attempt.corrections || {};
    const proctorInfo = attempt.proctor || result.proctor || {};
    const forcedByProctor = Boolean(proctorInfo.forcedSubmit);
    const switchCount = Number(proctorInfo.switchCount) || 0;
    const submitReasonText = forcedByProctor ? ' · 切屏满 3 次强制交卷' : (result.autoSubmitted ? ' · 到时自动交卷' : '');
    const switchSummaryText = switchCount > 0 ? ` · 累计切屏 ${switchCount} 次` : '';
    main.innerHTML = `<section class="paper sp-result" data-page="result">
      <header class="sp-result-head">
        <div><h1>成绩与订正</h1><p class="sp-sub">${new Date(result.submittedAt).toLocaleString('zh-CN')} 交卷${submitReasonText}${switchSummaryText}</p></div>
        ${paperDownload('mock',id)}
      </header>
      <div class="sp-result-grid">
        <section class="sp-card sp-score-card">
          <div class="sp-score"><strong>${accuracyBadge(result.percent)}</strong><span>${result.total} / ${result.maxPoints}</span></div>
          <div class="sp-score-meta"><span>用时 ${duration(result.durationSeconds)}</span><span>共 ${result.questions.length} 题</span>${switchCount > 0 ? `<span class="sp-proctor-result-tag" data-forced="${forcedByProctor}">${forcedByProctor ? '切屏强制交卷' : `切屏 ${switchCount} 次`}</span>` : ''}</div>
          <p class="sp-band" data-band="${result.percent < 20 ? 1 : result.percent < 40 ? 2 : result.percent < 60 ? 3 : result.percent < 80 ? 4 : 5}">${subjectInfo(attempt.course)?.apReference?'练习分档，非官方 AP 预测分':'本次练习分档'}</p>
          <div class="sp-actions"><button type="button" class="primary" data-again>同范围再来一套</button><a class="secondary" href="#self-practice">调整范围</a></div>
        </section>
        <section class="sp-card sp-topic-card"><h2>章节表现</h2>${topicGrid(result.topics.map(t=>({label:t.topic,correct:t.correct,total:t.count,roster:t.count,
          participants:result.questions.filter(q=>q.topic===t.topic&&q.chosen).length})),h,{mine:true})}</section>
      </div>
      <section class="sp-card sp-wrong" aria-labelledby="sp-wrong-title">
        <div class="sp-card-head"><h2 id="sp-wrong-title">错题与订正</h2><a class="secondary" href="#mistakes">错题本</a><span class="sp-muted">${wrong.length} 道失分题${forcedByProctor ? ' · 强制交卷未答按 0 分' : (result.autoSubmitted ? ' · 到时未答按 0 分' : '')}</span></div>
        <div class="filter-tabs" role="group" aria-label="回顾模考"><button type="button" data-recap="wrong" aria-pressed="true">失分题</button><button type="button" data-recap="all" aria-pressed="false">全部题目</button></div>
        ${result.questions.map((question,i)=>question.correct?`<details class="sp-correct-recap" data-recap-correct hidden><summary><strong>第 ${i+1} 题</strong>${resultBadge(question)}</summary><div class="result-original">${question.prompt?`<p>${h(question.prompt)}</p>`:''}${question.questionImages.map(file=>`<img src="/api/homework/files/${encodeURIComponent(file)}" alt="第 ${i+1} 题原题" loading="lazy">`).join('')}<p class="review-choice">我的答案　<strong>${h(question.chosen)}</strong></p></div><div data-mock-lesson></div></details>`:wrongMarkup(attempt,question,corrections)).join('')}
        ${wrong.length?'':'<p class="sp-empty" data-recap-empty>全部答对，没有需要订正的题。</p>'}
      </section>
      <footer class="sp-result-foot"><button type="button" class="secondary" data-again>同范围再来一套</button><a class="secondary" href="#self-practice">返回自主模考</a></footer>
    </section>`;

    main.querySelectorAll('[data-mock-lesson]').forEach((host,i)=>lessons.mount(host,result.questions[i],{
      number:i+1,course:attempt.course
    }));
    flaggedBookmarks(main.querySelector('.sp-result-grid'),{api,source:'mock',assignmentId:id,items:result.questions.flatMap((q,i)=>q.correct&&attempt.flags?.includes(q.id)?[{id:q.id,number:i+1,version:attempt.questions?.find(item=>item.id===q.id)?.version||1}]:[])});
    bindTopicGrid(main.querySelector('.sp-topic-card'));
    for(const button of main.querySelectorAll('[data-recap]'))button.onclick=()=>{
      const all=button.dataset.recap==='all';
      for(const tab of main.querySelectorAll('[data-recap]'))tab.setAttribute('aria-pressed',String(tab===button));
      for(const row of main.querySelectorAll('[data-recap-correct]'))row.hidden=!all;
      const empty=main.querySelector('[data-recap-empty]');if(empty)empty.hidden=all;
    };
    for(const item of main.querySelectorAll('[data-wrong]')){
      const tools=document.createElement('div');tools.className='question-tools';
      item.querySelector('.sp-wrong-body').before(tools);
      const marker=questionMarker(tools,JSON.stringify(['mock',state.user.id,attempt.id,item.dataset.wrong]),toast);
      const stimulus=item.querySelector('.sp-wrong-images');marker.attachImages(stimulus);
      const prompt=stimulus.querySelector('p');if(prompt)marker.attachText(prompt,'prompt');
    }
    if(attempt.taskId){
      for(const button of main.querySelectorAll('[data-again]'))button.textContent='另开一次自由练习';
      const back=document.createElement('a');back.href='#assignments';back.className='secondary';back.textContent='返回我的作业';main.querySelector('.sp-result-head').append(back);
    }
    const localDraft=readJSON(LOCAL_KEY+id,null);
    if(localDraft?.dirty && result.autoSubmitted){
      const differences=attempt.questions.flatMap((q,i)=>{
        const chosen=localDraft.answers?.[q.id]||'未答',received=attempt.answers?.[q.id]||'未答';
        return chosen!==received?['第 '+(i+1)+' 题：本机 '+h(chosen)+'，已交 '+h(received)]:[];
      });
      if(differences.length){
        const details=document.createElement('details');
        details.innerHTML='<summary>查看本机未同步的答案（'+differences.length+' 题）</summary><p>成绩按截止前收到的答案计算。可向老师出示以下记录。</p>'+differences.map(x=>'<p>'+x+'</p>').join('');
        main.querySelector('.sp-result-head').after(details);
      }
    }
    let generating=false,retryClientId=null;
    main.querySelectorAll('[data-again]').forEach((button) => {
      button.onclick = async () => {
        if(generating)return;generating=true;main.querySelectorAll('[data-again]').forEach(b=>b.disabled=true);
        const clientId = retryClientId || (retryClientId=crypto.randomUUID());
        void requestExamFullscreen();
        try {
          const {attempt: next} = await post('self-practice/attempts', {
            clientId,
            course: attempt.course,
            topicIds: attempt.topicIds,
            ...(attempt.level?{level:attempt.level}:{maxAccuracy:attempt.maxAccuracy}),
            questionCount: attempt.questions.length,
            timerMode: attempt.timerMode,
            timeLimitMinutes: attempt.timeLimitMinutes,
          });
          if(version===creationVersion)go('self-practice/attempt/' + encodeURIComponent(next.id));
        } catch (error) { void exitExamFullscreen(); if(version===creationVersion)toast(error.message); }
        finally{generating=false;if(version===creationVersion)main.querySelectorAll('[data-again]').forEach(b=>b.disabled=false);}
      };
    });
    main.querySelectorAll('[data-wrong-zoom]').forEach(button=>button.onclick=()=>{const images=button.closest('[data-wrong]').querySelector('.sp-wrong-images');const on=images.dataset.zoom!=='true';images.dataset.zoom=String(on);button.setAttribute('aria-pressed',String(on));button.textContent=on?'适应宽度':'放大';});
    const last = {course: attempt.course, topics: attempt.topicIds, count: attempt.questions.length, timer: attempt.timerMode, minutes: attempt.timeLimitMinutes || 25};
    saveCreate(last);

  }

  function wrongMarkup(attempt, question, corrections) {
    const correction = corrections[question.id];
    return `<article class="sp-wrong-item" data-wrong="${h(question.id)}">
      <header><strong>第 ${h(question.number || question.id)} 题</strong><span>${h(question.topic)}</span><span class="sp-wrong-mark">${resultBadge({...question,unanswered:!question.chosen})}</span></header>
      <div class="sp-wrong-body">
        <div class="sp-wrong-paper"><div class="recap-paper-head"><strong>原题</strong><button type="button" class="secondary" data-wrong-zoom aria-pressed="false">放大</button></div><div class="sp-wrong-images">${question.prompt?`<p>${h(question.prompt)}</p>`:""}${question.questionImages.map((fileId) => `<img src="/api/homework/files/${encodeURIComponent(fileId)}" alt="第 ${h(question.number || question.id)} 题原题" loading="lazy">`).join('')}</div></div>
        <div class="sp-wrong-options">${question.optionLabels.map((label) => `<div class="sp-wrong-option" data-state="${label === question.correctOption ? 'correct' : label === question.chosen ? 'chosen' : ''}"><span>${h(label)}</span>${label === question.correctOption ? '<small>正确</small>' : label === question.chosen ? '<small>我的选择</small>' : ''}</div>`).join('')}</div>
      </div>
      <div class="sp-wrong-actions recap-actions"><div data-mock-lesson></div>${correction?`<a class="text-button" href="#mistakes/${encodeURIComponent(attempt.id)}/${encodeURIComponent(question.id)}/history">订正记录</a>`:''}<a class="primary" data-correct href="#mistakes/${encodeURIComponent(attempt.id)}/${encodeURIComponent(question.id)}">去订正</a></div>
    </article>`;
  }

  return {
    async render(route, id) {
      if (destroy) { destroy(); destroy = null; }
      closeDialogs();
      if (route === 'attempt' && id) await runAttempt(id);
      else if (route === 'result' && id) await result(id);
      else await creation();
    },
    destroy() {
      if (destroy) { destroy(); destroy = null; }
      closeDialogs();
    },
  };
}
