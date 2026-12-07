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
      const rate = total * 100 / max;
      const index = 4 - Math.max(0, Math.min(4, Math.floor(rate / 20)));
      bands[index].push({name,rate});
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
  for (const band of bands) band.sort((a,b) => b.rate - a.rate);
  return {bands, missing, extra, count};
}

function percentage(rate) {
  const rounded = Number(rate.toFixed(2));
  if (rate > 0 && rounded === 0) return '<0.01%';
  if (rate < rounded && [20,40,60,80].includes(rounded)) return '<' + rounded + '%';
  return rounded + '%';
}

export function openSubmissionPreview({trigger, assignment, scope, scopeName, link, h, api, loadRows, recordRoute, recordLabel, onClose}) {
  const sheet = matchMedia('(max-width: 760px), (max-width: 950px) and (max-height: 520px) and (pointer: coarse)').matches || !('showPopover' in HTMLElement.prototype);
  const panel = document.createElement(sheet ? 'dialog' : 'section');
  panel.id = 'assignment-submission-preview';
  panel.className = 'submission-preview ' + (sheet ? 'submission-sheet' : 'ui-anchored-popover');
  panel.setAttribute('aria-labelledby','submission-preview-title');
  if (!sheet) { panel.popover = 'auto'; panel.setAttribute('role','dialog'); }
  const route = recordRoute || 'overview/' + encodeURIComponent(assignment.id) + '/all/' + (scope ? encodeURIComponent(scope) : 'all-classes') + '/scores';
  panel.innerHTML = `<header><div><h2 id="submission-preview-title">${h(assignment.title)}</h2><small>${h(scopeName || '全部班级')}<span data-count></span></small></div><button type="button" class="secondary" aria-label="关闭名单">×</button></header><div class="submission-preview-body" aria-busy="true">正在读取名单…</div><footer><nav class="submission-pages" aria-label="名单翻页" hidden><button type="button" aria-label="上一页">‹</button><output aria-live="polite"></output><button type="button" aria-label="下一页">›</button></nav>${link(route,recordLabel || '查看完整分数记录','primary')}</footer>`;
  document.body.append(panel);
  const closeButton = panel.querySelector('header button');
  const body = panel.querySelector('.submission-preview-body');
  const unanchor = sheet ? null : anchorWorkspacePopover(trigger,panel,{follow:true,minSpace:420});
  let disposed = false, resizeFrame = 0;
  let columns = [], pendingRows = [], pendingTitle, page = 0, pageCount = 1;
  const pager = panel.querySelector('.submission-pages');
  const [previous,next] = pager.querySelectorAll('button');
  previous.onclick = () => showPage(page - 1);
  next.onclick = () => showPage(page + 1);
  const observer = sheet ? null : new ResizeObserver(scheduleFit);
  if (observer) {
    observer.observe(document.documentElement);
    window.visualViewport?.addEventListener('resize',scheduleFit);
    document.fonts.ready.then(scheduleFit);
  }
  function scheduleFit() {
    if (disposed || !columns.length) return;
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(fit);
  }
  function finish(restore = true) {
    if (disposed) return;
    disposed = true;
    const focus = document.activeElement;
    const returnFocus = restore && (focus === document.body || panel.contains(focus) || focus === trigger);
    observer?.disconnect();
    window.visualViewport?.removeEventListener('resize',scheduleFit);
    cancelAnimationFrame(resizeFrame);
    unanchor?.();
    if (sheet && panel.open) panel.close();
    if (!sheet && panel.matches(':popover-open')) panel.hidePopover();
    panel.remove();
    trigger.setAttribute('aria-expanded','false');
    trigger.removeAttribute('aria-controls');
    onClose(returnFocus);
    if (returnFocus && trigger.isConnected) trigger.focus({preventScroll:true});
  }
  function group(label,items,tone) {
    const entries = items.map(({name,value}) => `<li><span>${h(name)}</span>${value?'<small>'+h(value)+'</small>':''}</li>`).join('');
    return `<section class="submission-group" data-tone="${tone}"${sheet && !items.length ? ' hidden' : ''}><h3>${h(label)}<small>${items.length} 人</small></h3><ul>${entries}</ul></section>`;
  }
  function showPage(index) {
    page = Math.max(0,Math.min(index,pageCount-1));
    for (const {items} of [...columns,...pendingRows]) {
      for (const item of items) item.hidden = item.pageIndex !== page;
    }
    if (pendingTitle) pendingTitle.hidden = !pendingRows.some(row=>row.items[0].pageIndex===page);
    pager.hidden = pageCount === 1;
    previous.setAttribute('aria-disabled',String(page === 0));
    next.setAttribute('aria-disabled',String(page === pageCount-1));
    pager.querySelector('output').textContent = (page+1) + ' / ' + pageCount;
    panel.style.setProperty('--board-height', panel.offsetHeight + 'px');
  }
  function fit() {
    if (!columns.length || disposed) return;
    for (const {items} of [...columns,...pendingRows]) for (const item of items) item.hidden = false;
    if (pendingTitle) pendingTitle.hidden = false;
    pager.hidden = true;
    panel.removeAttribute('data-dense');
    // Fit complete entries at their rendered widths, even when names wrap.
    const viewport = Math.min(innerHeight,window.visualViewport?.height || innerHeight);
    const budget = () => Math.floor(viewport - 20 - panel.querySelector('header').offsetHeight
      - panel.querySelector('footer').offsetHeight - parseFloat(getComputedStyle(body).paddingTop)
      - parseFloat(getComputedStyle(body).paddingBottom) - columns[0].heading.offsetHeight
      - (pendingTitle?.offsetHeight || 0) - 4);
    const tallestList = () => Math.max(...columns.map(c=>c.list.offsetHeight));
    const pendingHeight = () => pendingRows.reduce((sum,row)=>sum+row.items[0].offsetHeight,0);
    if (tallestList()+pendingHeight() > budget()) panel.setAttribute('data-dense','');
    pager.hidden = tallestList()+pendingHeight() <= budget();
    const space = budget();
    const largestPendingRow = pendingRows.reduce((max,row)=>Math.max(max,row.items[0].offsetHeight),0);
    const largestScoreRow = columns.reduce((max,col)=>col.items.reduce((n,item)=>Math.max(n,item.offsetHeight),max),0);
    const pendingSpace = Math.min(pendingHeight(), Math.max(largestPendingRow,
      Math.min(space-largestScoreRow, Math.max(space-tallestList(),space/3))));
    pageCount = 1;
    function paginate(rows,room) {
      let used = 0, index = 0;
      for (const {items} of rows) {
        const height = items[0].offsetHeight;
        if (used && used+height > room) { index++; used=0; }
        for (const item of items) item.pageIndex = index;
        used += height;
      }
      pageCount = Math.max(pageCount,index+1);
    }
    for (const {items} of columns) paginate(items.map(item=>({items:[item]})),space-pendingSpace);
    paginate(pendingRows,pendingSpace);
    showPage(page);
  }
  async function load() {
    body.setAttribute('aria-busy','true');
    body.textContent = '正在读取名单…';
    try {
      const rows = loadRows ? await loadRows() : (await api('assignments/' + encodeURIComponent(assignment.id) + '/roster')).rows;
      if (disposed) return;
      const {bands, missing, extra, count} = groupSubmissionRows(rows, scope, assignment.offline || assignment.format === 'score');
      panel.querySelector('[data-count]').textContent = ' · ' + count + ' 人';
      body.innerHTML = '<div class="submission-bands">' + bands.map((students,i)=>group(bandLabels[i],students.map(({name,rate})=>({name,value:percentage(rate)})),5-i)).join('')
        + group('未提交',missing.map(name=>({name})),'missing') + '</div>';
      const pending = Object.entries(extraLabels).flatMap(([key,label])=>(extra[key]||[]).map(name=>({name,label})));
      if (pending.length) {
        body.insertAdjacentHTML('beforeend',`<h3 class="submission-pending-title">待处理 · ${pending.length} 人</h3><ul class="submission-pending-list">${pending.map(({name,label})=>'<li><span>'+h(name)+'</span><small>'+h(label)+'</small></li>').join('')}</ul>`);
      }
      if (sheet) {
        if (!count) body.textContent = '当前范围暂无学生记录。';
        return;
      }
      columns = Array.from(body.firstElementChild.children,section => {
        const list = section.querySelector('ul');
        return {heading:section.querySelector('h3'),list,items:Array.from(list.children)};
      });
      if (pending.length) {
        pendingTitle = body.querySelector('.submission-pending-title');
        const items = Array.from(body.lastElementChild.children);
        for (let i=0;i<items.length;i+=6) pendingRows.push({items:items.slice(i,i+6)});
      }
      body.removeAttribute('aria-busy');
      fit();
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
    panel.addEventListener('keydown',event=>{
      if (event.key === 'Escape') { event.preventDefault(); finish(); }
    });
    panel.showPopover();
  }
  closeButton.focus({preventScroll:true});
  void load();
  return finish;
}

