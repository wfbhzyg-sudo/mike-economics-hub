import {mockPolicy,frequentExits} from './exam-visibility.js';
import {subjectTag} from './assignment-card-template.js';
import {submissionReceived} from './mistake-data.js';
import {choiceControls,draftTimer} from './answer-controls.js';
import {examChanged,requestExamFullscreen,exitExamFullscreen} from './closed-book.js';
import {createAnswerWorkspace,MAX_PROCTOR_SWITCHES} from './answer-workspace.js?v=guard-1220';
import {openWorkspaceDialog,removeClosedDialog} from './workspace-dialogs.js';
import {flaggedBookmarks} from './student-actions.js';
import {subjectInfo} from './subject-catalog.js';
import {paperDownload} from './paper-download.js';
import {readingPositions} from './reading-positions.js';
import {mountLessonLinks} from './lesson-links.js';
import {accuracyBadge} from './score-bands.js';
import {topicGrid,bindTopicGrid} from './topic-grid.js';
import {resultBadge} from './result-badge.js';
import {questionMarker} from './question-marker.js';
import {studyControls} from './study-workflow.js';
import {enrolledCourses,courseLabel as courseName,selectedCourse,rememberCourse,subjectSwitcher} from './course-scope.js';

const CREATE_KEY = 'sp:create';
const LOCAL_KEY = 'sp:attempt:';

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
    const attemptsPromise = api('self-practice/attempts').then((value) => value.attempts || []).catch(() => []);
    let cohort;
    try{
      const knownClasses=state.classes?.length?state.classes:(await api('classes')).classes;
      if(!state.classes?.length)state.classes=knownClasses;
      cohort=enrolledCourses(knownClasses);
    }catch(error){
      if(version===creationVersion){main.innerHTML='<p role="alert">'+h(error.message)+'</p><button data-retry>重试</button>';main.querySelector('[data-retry]').onclick=()=>creation(course);}return;
    }
    if(version!==creationVersion)return;
    const enrolled=cohort.map(c=>c.id);
    const preset=new URLSearchParams(location.hash.split('?')[1]||'');
    const requested=preset.get('course');
    if(!course&&enrolled.includes(requested))course=requested;
    let settings=readCreate(enrolled.includes(course)?course:'',enrolled);
    settings.level=['review','balanced','challenge'].includes(settings.level)?settings.level:'balanced';
    const catalogFor=()=>api('self-practice/catalog?course='+encodeURIComponent(settings.course));
    let catalog;
    let attempts = [];
    try {
      [catalog, attempts] = await Promise.all([
        catalogFor(),
        attemptsPromise,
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
    const topicNames = new Map();
    for (const unit of units) for (const topic of unit.topics || []) {
      availableByTopic.set(topic.id, topic.count ?? 0);
      topicNames.set(topic.id, topic.name);
    }
    settings.topics = [...new Set(settings.topics || [])].filter((id) => availableByTopic.has(id));
    const eligible=ids=>[...new Set(ids)].filter(id=>availableByTopic.get(id)>0);
    if(requested===settings.course&&preset.has('topics')){
      settings.topics=eligible(preset.get('topics').split(','));
      if(!settings.topics.length)toast('选定章节暂未开放练习');
      history.replaceState(history.state,'','#self-practice');
    }
    const available = availableQuestionCount(catalog, settings.topics);

    main.innerHTML = `<section class="paper sp-create" data-page="create">
  <header class="sp-create-head">
    <div><h1>自主模考</h1><p class="sp-sub">模考不计入班级成绩 · 闭卷期间暂停学习重点与 AI 助手，累计切屏 3 次自动交卷。</p></div>
    ${subjectSwitcher(tabs,settings.course,{className:'sp-course',attribute:'course',label:'选择学科',tabs:true})}
  </header>
  <div class="v2-mock-tabs"><button data-view-mode="create" aria-pressed="true">快速组卷</button><button data-view-mode="recent" aria-pressed="false">历史记录</button></div>
  <div class="sp-create-grid">
    <section class="sp-card sp-picker" aria-labelledby="sp-pick-title">
      <div class="sp-card-head"><h2 id="sp-pick-title">选择章节</h2><span class="sp-muted" data-available role="status">${settings.topics.length?`可练 ${available} 题`:"请选择章节"}</span></div>
      <div class="sp-difficulty"><label for="sp-difficulty">难度</label><select id="sp-difficulty"><option value="review">巩固</option><option value="balanced">均衡</option><option value="challenge">挑战</option></select><small data-rate-hint></small></div>
      <div class="v2-presets"><button type="button" data-weak-topics>选择薄弱章节</button><button type="button" class="secondary" data-all-topics>全选可练章节</button></div><div class="sp-units" data-units>${units.length ? units.map((unit) => unitMarkup(unit, settings)).join('') : '<p class="sp-empty">老师尚未向你所在班级开放可自主练习的章节。</p>'}</div>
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
        <p id="sp-rules" class="sp-proctor-note">试卷连续隐藏 1.5 秒记 1 次，累计 3 次自动交卷。频繁短暂离开仅提醒。</p>
        <button type="button" class="sp-settings-trigger" data-open-settings aria-haspopup="dialog" title="调整题量与计时"><strong data-quick-summary></strong><span data-quick-timer></span></button>
        <button type="button" class="primary sp-start" data-start aria-describedby="sp-rules">开始模考</button>
      </div>
    </section>
  </div>
  <section class="sp-recent" aria-labelledby="sp-recent-title">
    <div class="sp-card-head"><h2 id="sp-recent-title">${courseName(settings.course)} · 最近模考</h2><button type="button" class="link" data-unfinished>未交卷</button><button type="button" class="link" data-history>本学科记录</button></div>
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
    page.querySelectorAll('[data-view-mode]').forEach(button=>button.onclick=()=>{
      page.dataset.view=button.dataset.viewMode;
      page.querySelectorAll('[data-view-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    });
    page.querySelector('[data-weak-topics]').onclick=async e=>{
      const b=e.currentTarget;b.disabled=true;
      try{
        const result=await api('learning/my-report?'+new URLSearchParams({course:settings.course,view:'chapters'}));
        if(!b.isConnected)return;
        const ids=eligible(result.topics.filter(t=>result.weak>0||t.rate!=null&&t.rate<60).map(t=>t.id));
        if(!ids.length)return toast('暂无已开放的薄弱章节');
        settings.topics=ids;
        unitsHost.querySelectorAll('[data-topic]').forEach(input=>{
          input.checked=ids.includes(input.dataset.topic);
          if(input.checked)input.closest('details').open=true;
        });
        updateUnitCheckboxes();paint();
      }catch(e){toast(e.message);}finally{b.disabled=false;}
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
      dialog.addEventListener('close',()=>{
        if(dialog.returnValue==='apply')Object.assign(settings,draft);
        draft=null;applyButton=null;
        setup.prepend(configuration);removeClosedDialog(dialog);minutesInput.value=settings.minutes;
        if(page.isConnected){
          paint();
          const target=openSettings.getClientRects().length ? openSettings : countHost.querySelector('[aria-pressed=true]:not(:disabled)');
          target?.focus({preventScroll:true});
        }
      },{once:true});
      actions.querySelector('[data-cancel]').onclick=()=>dialog.close();
      applyButton.onclick=()=>dialog.close('apply');
      paint();openWorkspaceDialog(dialog,openSettings);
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
      summary.innerHTML = summaryMarkup({...settings,...values}, availableCount, h, topicNames);
      const validMinutes=Number.isInteger(values.minutes)&&values.minutes>=1&&values.minutes<=240;
      minutesInput.setAttribute('aria-invalid', String(values.timer==='countdown'&&!validMinutes));
      configuration.querySelector('[data-minutes-warn]').textContent=values.timer==='countdown'&&!validMinutes?'倒计时需为 1–240 之间的整数分钟':'';
      if(applyButton)applyButton.disabled=values.timer==='countdown'&&!validMinutes;
      if(!creating)start.textContent='开始模考 · '+settings.count+' 题';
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
    const showUnfinished=async()=>{
      const button=page.querySelector('[data-unfinished]');
      if(button.disabled)return;
      button.disabled=true;
      try{
        const url='self-practice/attempts?unfinished=1&course='+encodeURIComponent(settings.course);
        const data=await api(url);
        if(version===creationVersion)showHistory(data.attempts,url);
      }catch(error){if(version===creationVersion)toast(error.message);}
      finally{button.disabled=false;}
    };
    page.querySelector('[data-unfinished]').onclick=showUnfinished;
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
        toast(error.message);
      }
    };
    updateUnitCheckboxes();
    paint();
    paintRecent(attempts, recent, h);
    if(preset.get('active')==='1')void showUnfinished();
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
        <span class="sp-topic-name"><strong>${h(topicLabel(topic.id, topic.name))}</strong>${topic.title ? `<small>${h(topic.title)}</small>` : ''}</span>
        <span class="sp-topic-count" data-empty="${topic.count ? 'false' : 'true'}">${topic.count ? topic.count + ' 题' : '暂无可练习题目'}</span>
      </label>`).join('')}</div>
    </details>`;
  }

  function topicLabel(id, name) {
    return name && name !== id ? id + ' ' + name : id;
  }

  function summaryMarkup(settings, available, h, topicNames) {
    const chips = settings.topics.map(id => {
      const label = h(topicLabel(id, topicNames.get(id)));
      return `<span class="sp-chip"><b>${label}</b><button type="button" data-remove="${h(id)}" aria-label="移除 ${label}">×</button></span>`;
    }).join('');
    if(!chips)return '<span class="sp-muted">尚未选择章节</span>';
    return `<p>已选 ${settings.topics.length} 个章节 · ${available ? '可练 '+available+' 题' : '暂无可练题'}</p>
      <div class="sp-chips">${chips}</div>`;
  }

  function recentMarkup(attempts, h) {
    if (!attempts.length) return '<p class="sp-empty">还没有模考记录。</p>';
    return `<div class="sp-recent-list">${attempts.map((attempt) => {
      const forced = Boolean(attempt.proctor?.forcedSubmit || attempt.result?.forcedSubmit);
      const switches = Number(attempt.proctor?.switchCount) || 0;
      const proctorMeta = forced ? ' · 切屏强制交卷' : (switches > 0 ? ` · 切屏 ${switches} 次` : '');
      return `<button type="button" class="sp-recent-row" data-open-attempt="${h(attempt.id)}" data-status="${h(attempt.status)}">
      <span class="sp-recent-main"><strong class="info-labels">${subjectTag(attempt.course,h)}${attempt.taskId?'模考作业 · ':''}${attempt.topicIds.length} 章 · ${attempt.questionCount} 题</strong><small>${new Date(attempt.createdAt).toLocaleString('zh-CN', {month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit'})}${proctorMeta}</small></span>
      <span class="sp-recent-side">${attempt.result ? `<b>${attempt.result.total}/${attempt.result.maxPoints}</b><small>${accuracyBadge(attempt.result.percent)}</small>` : attempt.status === 'active' ? '<b>继续</b>' : attempt.status === 'paused' ? '<b>已暂停</b><small>'+(attempt.timerMode==='countdown'?'倒计时继续':'继续作答')+'</small>' : attempt.status === 'created' ? '<b>未开始</b>' : '<b>已交卷</b>'}</span>
    </button>`;
    }).join('')}</div>`;
  }

  function paintRecent(attempts, host, h) {
    host.innerHTML = recentMarkup(attempts.slice(0, 3), h);
    host.querySelectorAll('[data-open-attempt]').forEach((button) => {
      button.onclick = () => {
        const id = button.dataset.openAttempt;
        if (['created','active'].includes(button.dataset.status)) void requestExamFullscreen();
        go((button.dataset.status === 'submitted' ? 'self-practice/result/' : 'self-practice/attempt/') + encodeURIComponent(id));
      };
    });
  }

  function showHistory(attempts,unfinishedUrl='') {
    const dialog = document.createElement('dialog');
    dialog.className = 'sp-dialog sp-history';
    dialog.setAttribute('aria-label',unfinishedUrl?'未交卷的模考':'全部模考记录');
    dialog.innerHTML = `<header><h2>${unfinishedUrl?'未交卷的模考':'全部模考记录'}</h2><button type="button" class="sp-icon" data-close aria-label="关闭">×</button></header>
      <div class="sp-history-body">${unfinishedUrl&&!attempts.length?'<p class="sp-empty">本学科没有未交卷的模考。</p>':recentMarkup(attempts,h)}
      ${unfinishedUrl&&attempts.length===30?'<button class="link" data-more-papers>加载更多</button>':''}</div>`;
    const more=dialog.querySelector('[data-more-papers]');
    if(more)more.onclick=async()=>{
      more.disabled=true;
      try{
        const next=await api(unfinishedUrl+'&offset='+attempts.length);
        if(!dialog.open)return;
        attempts=attempts.concat(next.attempts);
        if(next.attempts.length)more.insertAdjacentHTML('beforebegin',recentMarkup(next.attempts,h));
        more.hidden=next.attempts.length<30;
      }catch(error){toast(error.message);}
      finally{more.disabled=false;}
    };
    attachDialog(dialog);
    dialog.addEventListener('close', () => removeClosedDialog(dialog));
    dialog.querySelector('[data-close]').onclick = () => dialog.close();
    dialog.addEventListener('click',event=>{
      const button=event.target.closest('[data-open-attempt]');
      if(!button)return;
      const id = button.dataset.openAttempt;
      dialog.close();
      if (['created','active'].includes(button.dataset.status)) void requestExamFullscreen();
      go((button.dataset.status === 'submitted' ? 'self-practice/result/' : 'self-practice/attempt/') + encodeURIComponent(id));
    });
    openWorkspaceDialog(dialog,main.querySelector(unfinishedUrl?'[data-unfinished]':'[data-history]'));
  }

  async function runAttempt(id, resume=false, confirmed=null) {
    const version=++creationVersion;
    let disposed=false, timer=null;
    const saveTimer=draftTimer(()=>sync(),450);
    const current=()=>!disposed&&version===creationVersion;
    destroy=()=>{disposed=true;++creationVersion;};
    const reload=()=>{destroy?.();closeDialogs();return runAttempt(id);};
    main.innerHTML='<section class="paper sp-loading"><p>正在载入本次练习…</p></section>';
    let paper;
    try {
      const path='self-practice/attempts/'+encodeURIComponent(id);
      paper=confirmed || (await (resume?post(path+'/start',{}):api(path))).attempt;
      if(!current())return;
      if(paper.status==='paused'){
        void exitExamFullscreen();
        main.innerHTML=`<section class="paper sp-error"><h1>这场自测已暂停</h1>
          <p>你已在另一场自测中交卷。这份答卷已保留。${paper.timerMode==='countdown'?'倒计时仍在继续，到时会自动交卷。':''}</p>
          <p>继续作答后，Mike 和本次范围内的学习重点会再次关闭。</p>
          <button class="primary" data-resume>继续作答</button>
          <a class="secondary" href="#self-practice">返回自主模考</a></section>`;
        main.querySelector('[data-resume]').onclick=()=>{
          if(!current())return;
          void requestExamFullscreen();destroy();return runAttempt(id,true);
        };
        return;
      }
      if(paper.status==='submitted'){submissionReceived();void exitExamFullscreen();examChanged();go('self-practice/result/'+encodeURIComponent(id));return;}
      if(paper.status==='created'){
        await preload(paper.questions[0]);if(!current())return;
        ({attempt:paper}=await post(`self-practice/attempts/${encodeURIComponent(id)}/start`,{}));
        if(!current())return;
      }
      examChanged();
      if(paper.status!=='active'||!paper.questions.length)throw Error('本次练习尚未开始，请重试');
    }catch(error){
      if(!current())return;
      if(error.status===409){void exitExamFullscreen();examChanged();go('self-practice/result/'+encodeURIComponent(id));return;}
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
    let frozen=savedRevConflict,submitting=false;
    const maxSwitches=Number(paper.proctor?.maxSwitches)||MAX_PROCTOR_SWITCHES;
    const serverEventIds=new Set((paper.proctor?.events||[]).map(e=>e?.id).filter(Boolean));
    let pendingEpisodes=Array.isArray(local?.pendingEpisodes)?local.pendingEpisodes.filter(e=>e?.id&&!serverEventIds.has(e.id)):[];
    const serverOffset=Date.parse(paper.serverNow||new Date().toISOString())-Date.now();
    const seconds=()=>paper.timerMode==='countdown'?Math.max(0,Math.ceil((Date.parse(paper.deadlineAt)-Date.now()-serverOffset)/1000)):Math.max(0,Math.floor((Date.now()+serverOffset-Date.parse(paper.startedAt))/1000));
    const expired=()=>paper.timerMode==='countdown'&&seconds()<=0;
    const views=readingPositions(LOCAL_KEY+state.user.id+':'+id+':reading',local?.views);
    const study=studyControls({api,toast,user:state.user,source:'mock',assignmentId:id});
    // Observations are evidence only. Never include their length in strike
    // totals, resend answers for them, or wait on them to finish submission.
    const policy=mockPolicy();
    let observations=Array.isArray(local?.observations)?local.observations.slice(-64):[];
    let lastAlert=Number(local?.lastAlert)||0,observing=false,observationTimer;
    const recent=new Map([...(paper.proctor?.brief||[]),...observations.filter(e=>e?.kind==='brief')].map(e=>[e.id,e]));
    const persistLocal=()=>writeJSON(LOCAL_KEY+id,{answers,excluded,flags:[...flags],index,revision,dirty,pendingEpisodes,observations,lastAlert,savedAt:Date.now()});
    const flushObservations=async()=>{
      clearTimeout(observationTimer);
      if(!current()||submitting||observing||pendingEpisodes.length||!observations.length)return;
      const batch=observations.slice();
      observing=true;
      try{
        await api('self-practice/attempts/'+encodeURIComponent(id)+'/observations',{
          method:'POST',keepalive:true,body:{observations:batch}
        });
        if(!current()||submitting)return;
        observations=observations.filter(e=>!batch.includes(e));
        persistLocal();
        if(observations.length)observationTimer=setTimeout(flushObservations,500);
      }catch{/* Retry on reconnect, resume or the next event. */}
      finally{observing=false;}
    };
    const observe=event=>{
      if(!current()||submitting)return false;
      observations=[...observations,event].slice(-64);
      let alert=false;
      if(event.kind==='brief'){
        recent.set(event.id,event);
        for(const [key,e] of recent)if(event.leftAt-e.leftAt>policy.windowMs)recent.delete(key);
        if(event.leftAt-lastAlert>=policy.windowMs&&frequentExits([...recent.values()])){
          alert=true;lastAlert=event.leftAt;
        }
      }
      persistLocal();
      clearTimeout(observationTimer);
      observationTimer=setTimeout(flushObservations,alert||event.kind==='return'?0:1200);
      return alert;
    };

    let workspace=null;
    const setSave=text=>{if(current())workspace?.setSaveStatus(text);};
    const showConflict=()=>{
      if(!current()||workspace?.shell.querySelector('.sp-conflict'))return;
      frozen=true;workspace?.setLocked(true);
      const bar=document.createElement('div');bar.className='sp-conflict';bar.setAttribute('role','alert');
      bar.innerHTML='<p>另一台设备更新了答案。本机未同步内容已暂存，请载入账号里的最新答案后继续。</p><button type="button" class="secondary">载入账号里的答案</button>';
      bar.querySelector('button').onclick=()=>{writeJSON(LOCAL_KEY+id+':conflict-backup',readJSON(LOCAL_KEY+id,null));removeLocal(LOCAL_KEY+id);reload();};
      workspace?.shell.prepend(bar);
    };
    const sync=async()=>{
      if(savedRevConflict)return false;
      if(saving)return saving;
      if(!dirty)return true;
      saveTimer.cancel();
      saving=(async()=>{
        while(dirty&&!savedRevConflict){
          const sentVersion=editVersion,payload={revision,answers:{...answers},excluded:structuredClone(excluded),flags:[...flags],index};
          setSave('正在保存…');
          try{
            const out=await put(`self-practice/attempts/${encodeURIComponent(id)}/answers`,payload);
            revision=out.revision;dirty=editVersion!==sentVersion;
            if(current()){persistLocal();if(workspace)workspace.retrySaveBtn.hidden=true;setSave(dirty?'正在保存最新答案…':'已保存到账号');}
          }catch(error){
            dirty=true;if(current())persistLocal();
            if(error.status===423){if(current())void reload();return false;}
            if(error.status===409){
              try{const latest=await api(`self-practice/attempts/${encodeURIComponent(id)}`);if(latest.attempt.status==='submitted'){submissionReceived();if(current()){views.clear();go('self-practice/result/'+encodeURIComponent(id));}return false;}}catch{}
              savedRevConflict=true;setSave('答案版本已更新');showConflict();
            }else{setSave('尚未保存到账号，请保持本页并重试');if(current()&&workspace)workspace.retrySaveBtn.hidden=false;}
            return false;
          }
          if(!current())return !dirty;
        }
        return true;
      })();
      try{return await saving;}finally{saving=null;}
    };
    const scheduleSave=()=>{dirty=true;editVersion++;const stored=persistLocal();setSave(stored?'正在保存…':'正在保存；本机无法暂存，请勿关闭本页');saveTimer.schedule();};
    const submitPaper=async(auto)=>{
      if(submitting||savedRevConflict||!current())return;
      submitting=true;frozen=true;saveTimer.cancel();
      workspace?.closeDialogs();workspace?.setSubmitting(true);workspace?.setLocked(true);
      if(workspace)workspace.retrySubmitBtn.hidden=true;
      setSave(auto?'时间到，正在交卷…':'正在交卷…');
      try{
        await sync();if(!current()||savedRevConflict)return;
        const receipt=await post(`self-practice/attempts/${encodeURIComponent(id)}/submit`,{revision,answers:{...answers},flags:[...flags],observations});
        submissionReceived();examChanged();
        if(!current())return;views.clear();if(!receipt.autoSubmitted||!dirty)removeLocal(LOCAL_KEY+id);clearInterval(timer);void exitExamFullscreen();go('self-practice/result/'+encodeURIComponent(id));
      }catch(error){
        if(!current())return;
        if(error.status===423){void reload();return;}
        frozen=expired()||(workspace?.getSwitchCount()||0)>=maxSwitches;
        if(workspace){workspace.retrySubmitBtn.hidden=false;workspace.setLocked(frozen);}
        setSave(frozen?'时间已到，交卷未确认，请重试':'交卷失败，答案已保留，请重试');toast(error.message);
        throw error;
      }finally{if(current()){submitting=false;workspace?.setSubmitting(false);}}
    };

    workspace=createAnswerWorkspace({
      host:main,
      mode:'exam',
      course:paper.course,
      toolPolicy:paper.toolPolicy||null,
      title:`${courseName(paper.course)} · 模考`,
      user:state.user,
      scopeId:id,
      calculatorScope:['mock',state.user.id,id],
      markerScopeForQuestion:q=>JSON.stringify(['mock',state.user.id,id,q.id]),
      questions,
      initialIndex:index,
      h,
      toast,
      views,
      study,
      ...choiceControls(()=>({answers,excluded,flags}),scheduleSave,()=>{
        if(frozen||!current())return false;
        if(expired()){void submitPaper(true);return false;}
        return true;
      },(q,choice)=>{
        return (q.optionLabels||q.options||[]).some(o=>(typeof o==='string'?o:o.label)===choice);
      }),
      isAnswered:q=>Boolean(answers[q.id]),
      onIndexChange:nextIdx=>{
        index=nextIdx;scheduleSave();
      },
      onRequestSubmit:()=>submitPaper(false),
      proctorConfig:{
        maxSwitches,
        initialProctor:paper.proctor,serverOffset,observe,flushObservations,
        initialPendingEpisodes:pendingEpisodes,
        onPersistEpisodes:list=>{pendingEpisodes=[...list];persistLocal();},
        sendStrike:({episodeId,reason,awayMs,question,leftAt,complete})=>api(`self-practice/attempts/${encodeURIComponent(id)}/proctor`,{
          method:'POST',
          keepalive:true,
          body:{episodeId,reason,awayMs,question,leftAt,complete,observations,answers:{...answers},excluded:structuredClone(excluded),flags:[...flags],index},
        }),
        checkAlreadySubmitted:async()=>{
          const latest=await api(`self-practice/attempts/${encodeURIComponent(id)}`);
          return latest?.attempt?.status==='submitted'?latest.attempt:null;
        },
        onForcedSubmitted:()=>{
          submissionReceived();
          if(!current())return;
          submitting=true;frozen=true;
          clearInterval(timer);saveTimer.cancel();
          examChanged();views.clear();removeLocal(LOCAL_KEY+id);
          go('self-practice/result/'+encodeURIComponent(id));
        },
      },
    });

    if(frozen)workspace.setLocked(true);
    if(observations.length)void flushObservations();
    workspace.retrySaveBtn.onclick=()=>sync();
    workspace.retrySubmitBtn.onclick=()=>submitPaper(expired());
    const tick=()=>{
      if(!current())return;
      workspace.setTimer({text:formatClock(seconds()),low:paper.timerMode==='countdown'&&seconds()<=60});
      if(expired()&&!frozen)void submitPaper(true);
    };
    const online=()=>{if(expired())void submitPaper(true);else if(dirty)void sync();};
    const unload=event=>{if(dirty){event.preventDefault();event.returnValue='';}};
    // Use the existing cross-device policy stream. Missing policy during an
    // outage is not a pause; keep the local draft and offline workspace.
    // A lagging policy snapshot must not tear down an active paper. A full
    // reload calls examChanged(), which would read that same snapshot again.
    // Coalesce bursts, but check again if a real pause arrived during the GET.
    let checking=false, checkAgain=false;
    const checkPaper=async()=>{
      const scopes=window.mikeExam?.scopes;
      if(!current()||submitting||!Array.isArray(scopes)||scopes.some(s=>!s.attemptId||s.attemptId===id))return;
      if(checking){checkAgain=true;return;}
      checking=true;
      try{
        const {attempt}=await api('self-practice/attempts/'+encodeURIComponent(id));
        if(!current()||submitting||attempt.status==='active')return;
        if(dirty)persistLocal();
        destroy();closeDialogs();void runAttempt(id,false,attempt);
      }catch(error){
        // Preserve the mounted offline draft on connection errors, but never
        // keep showing a removed or revoked paper.
        if(current()&&[403,404].includes(error.status))void reload();
      }finally{
        checking=false;
        if(checkAgain&&current()){checkAgain=false;void checkPaper();}
      }
    };
    window.addEventListener('mike:exam-policy',checkPaper);
    window.addEventListener('pagehide',views.flush);
    window.addEventListener('online',online);
    window.addEventListener('beforeunload',unload);
    destroy=()=>{
      clearTimeout(observationTimer);
      views.flush();
      window.removeEventListener('mike:exam-policy',checkPaper);
      window.removeEventListener('pagehide',views.flush);
      window.removeEventListener('online',online);
      window.removeEventListener('beforeunload',unload);
      study.destroy();
      workspace.destroy();
      disposed=true;++creationVersion;
      clearInterval(timer);saveTimer.cancel();
      closeDialogs();
    };
    setSave(dirty?'有未同步答案':'已保存到账号');
    if(savedRevConflict)showConflict();else if(dirty)void sync();
    timer=setInterval(tick,1000);tick();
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
      else {
        await creation();
        if (route==='history' && location.hash.split('?')[0]==='#self-practice/history') {
          main.querySelector('[data-view-mode=recent]')?.click();
          main.querySelector('[data-history]')?.click();
        }
      }
    },
    destroy() {
      if (destroy) { destroy(); destroy = null; }
      closeDialogs();
    },
  };
}
