import {classKey} from './course-scope.js';
import {anchorWorkspacePopover} from './workspace-controls.js';

const bandLabels = ['≥80%', '60–<80%', '40–<60%', '20–<40%', '<20%'];
const extraLabels = {review:'已交待出分', returned:'待重交', unrecorded:'待录分', conflict:'待核分'};

export function groupSubmissionRows(rows, scope, offline) {
  const bands = bandLabels.map(() => []);
  const missing = [], extra = {};
  let count = 0;
  for (const row of rows) {
    if (scope && !row.classIds?.some(id => classKey(id) === classKey(scope))) continue;
    const result = row.examResult;
    const total = result ? result.score : row.grade?.total;
    const max = result ? result.max : row.grade?.maxPoints;
    const valid = Number.isFinite(total) && Number.isFinite(max) && max > 0;
    const name = row.name || row.username || '学生';
    if (!result?.conflict && valid) {
      const rate = total / max * 100;
      const index = 4 - Math.max(0, Math.min(4, Math.floor(rate / 20)));
      bands[index].push(rate > 100 ? name + ' (' + Number(rate.toFixed(1)) + '%)' : name);
    } else {
      let key;
      if (result || row.grade) key = 'conflict';
      else if (row.status === 'returned') key = 'returned';
      else if (row.state === 'submitted' || row.offlineMakeup) key = 'review';
      else if (offline && row.state === 'unrecorded') key = 'unrecorded';
      else if (row.state === 'missing' && row.required) missing.push(name);
      else continue;
      if (key) (extra[key] ??= []).push(name);
    }
    count++;
  }
  return {bands, missing, extra, count};
}

export function openSubmissionPreview({trigger, assignment, scope, scopeName, link, h, api, onClose}) {
  const sheet = matchMedia('(max-width: 760px)').matches || !('showPopover' in HTMLElement.prototype);
  const panel = document.createElement(sheet ? 'dialog' : 'section');
  panel.id = 'assignment-submission-preview';
  panel.className = 'submission-preview ' + (sheet ? 'submission-sheet' : 'ui-anchored-popover');
  panel.setAttribute('aria-labelledby','submission-preview-title');
  if (!sheet) { panel.popover = 'auto'; panel.setAttribute('role','dialog'); }
  const route = 'overview/' + encodeURIComponent(assignment.id) + '/all/' + (scope ? encodeURIComponent(scope) : 'all-classes') + '/scores';
  panel.innerHTML = `<header><div><h2 id="submission-preview-title">${h(assignment.title)}</h2><small>${h(scopeName || '全部班级')}<span data-count></span></small></div><button type="button" class="secondary" aria-label="关闭名单">×</button></header><div class="submission-preview-body" aria-busy="true">正在读取名单…</div><footer>${link(route,'查看完整分数记录','primary')}</footer>`;
  document.body.append(panel);
  const closeButton = panel.querySelector('header button');
  const body = panel.querySelector('.submission-preview-body');
  const unanchor = sheet ? null : anchorWorkspacePopover(trigger,panel,{follow:true,minSpace:420});
  let disposed = false;
  function finish(restore = true) {
    if (disposed) return;
    disposed = true;
    const focus = document.activeElement;
    const returnFocus = restore && (focus === document.body || panel.contains(focus) || focus === trigger);
    unanchor?.();
    if (sheet && panel.open) panel.close();
    if (!sheet && panel.matches(':popover-open')) panel.hidePopover();
    panel.remove();
    trigger.setAttribute('aria-expanded','false');
    trigger.removeAttribute('aria-controls');
    onClose(returnFocus);
    if (returnFocus && trigger.isConnected) trigger.focus({preventScroll:true});
  }
  function group(label,names,tone) {
    return `<section class="submission-group" data-tone="${tone}"><h3>${h(label)} <small>${names.length} 人</small></h3><ul>${names.map(name=>'<li>'+h(name)+'</li>').join('')}</ul></section>`;
  }
  async function load() {
    body.setAttribute('aria-busy','true');
    body.textContent = '正在读取名单…';
    try {
      const {rows} = await api('assignments/' + encodeURIComponent(assignment.id) + '/roster');
      if (disposed) return;
      const {bands, missing, extra, count} = groupSubmissionRows(rows, scope, assignment.offline || assignment.format === 'score');
      panel.querySelector('[data-count]').textContent = ' · ' + count + ' 人';
      body.innerHTML = `<div class="submission-bands">${bands.map((names,i)=>group(bandLabels[i],names,5-i)).join('')}</div><div class="submission-other">${group('未提交',missing,'missing')}${Object.keys(extraLabels).filter(key=>extra[key]).map(key=>group(extraLabels[key],extra[key],'pending')).join('')}</div>`;
    } catch {
      if (disposed) return;
      body.innerHTML = '<p role="alert">暂时无法读取学生名单。</p><button type="button" class="secondary">重试</button>';
      body.querySelector('button').onclick = load;
    } finally {
      body.removeAttribute('aria-busy');
    }
  }
  trigger.setAttribute('aria-expanded','true');
  trigger.setAttribute('aria-controls',panel.id);
  closeButton.onclick = () => finish();
  if (sheet) {
    panel.addEventListener('cancel',event=>{event.preventDefault();finish();});
    panel.addEventListener('click',event=>{
      const box=panel.getBoundingClientRect();
      if(event.target===panel && (event.clientY<box.top || event.clientY>box.bottom || event.clientX<box.left || event.clientX>box.right)) finish();
    });
    panel.showModal();
  } else {
    panel.addEventListener('toggle',event=>{if(event.newState==='closed') finish();});
    panel.showPopover();
  }
  closeButton.focus({preventScroll:true});
  void load();
  return finish;
}

