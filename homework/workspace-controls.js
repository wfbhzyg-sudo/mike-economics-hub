// Only wait for this surface's own paint. Native close, focus and business
// callbacks always complete independently of this disposal.
export function afterWorkspaceExit(node, finish) {
  const fade = node?.getAnimations?.().find(animation => animation.transitionProperty === 'opacity');
  if (fade) fade.finished.then(finish, finish);
  else finish();
}

export function removeClosedDialog(dialog) {
  if (!dialog || dialog.open) return;
  afterWorkspaceExit(dialog, () => { if (!dialog.open) dialog.remove(); });
}

const renderedViews = new WeakMap();
const mountingViews = new WeakMap();
// Observe only the route's mount, so a slow data read cannot fade content
// that was already painted. Sorting or editing the same view stays still.
export function watchWorkspaceView(root, route) {
  mountingViews.get(root)?.disconnect();
  mountingViews.delete(root);
  if (renderedViews.get(root) === route) return;
  renderedViews.set(root, route);
  if (!route) return;
  const motion = /^(review\/|mcq\/|self-practice\/attempt\/)/.test(route) ? 'ui-question-enter' : 'ui-view-enter';
  function enter(records) {
    for (const record of records) for (const child of record.addedNodes) {
      if (child.nodeType === 1 && child.parentNode === root && !child.hidden &&
          !child.matches('dialog, [popover], script, style, template, .ui-loading-skeleton, .sp-loading')) {
        child.classList.add(motion);
      }
    }
  }
  const observer = new MutationObserver(enter);
  observer.observe(root, {childList:true});
  mountingViews.set(root, observer);
  return () => {
    if (mountingViews.get(root) !== observer) return;
    enter(observer.takeRecords());
    observer.disconnect();
    mountingViews.delete(root);
  };
}

export function enterQuestion(element) {
  if (!element) return;
  element.classList.add('ui-question-enter');
  const fade = element.getAnimations?.().find(animation => animation.animationName === 'ui-question-enter');
  if (fade) {
    fade.currentTime = 0;
    fade.finished.then(() => {
      if (fade.playState === 'finished') element.classList.remove('ui-question-enter');
    }, () => {});
  } else element.classList.remove('ui-question-enter');
}

const dialogFocusHandlers = new WeakMap();
// Shared native dialogs and filters. Views keep ownership of their data.
export function openWorkspaceDialog(dialog, trigger = document.activeElement) {
  if (dialog.open) return;
  dialog.showModal();
  const previous = dialogFocusHandlers.get(dialog);
  if (previous) dialog.removeEventListener('close', previous);
  function restore() {
    if (dialog.open) return;
    dialogFocusHandlers.delete(dialog);
    dialog.removeEventListener('close', restore);
    if (trigger?.isConnected && trigger.getClientRects().length) {
      trigger.focus({preventScroll: true});
    }
  }
  dialogFocusHandlers.set(dialog, restore);
  dialog.addEventListener('close', restore);
}

// Keep the original controls inside their view so delegated events and draft values survive.
export const phoneMenuQuery='(max-width:760px), (max-width:950px) and (max-height:520px) and (pointer:coarse)';
function activePhoneLayout() {
  const explicit = typeof document !== 'undefined' ? document.documentElement.dataset.uiMode : '';
  if (explicit) return explicit === 'phone';
  return matchMedia(phoneMenuQuery).matches;
}
// On iOS the keyboard can resize only the visual viewport.
export function fitPhoneSheet(dialog) {
  const viewport=window.visualViewport;
  if(!viewport || !activePhoneLayout())return;
  const fit=()=>{
    const inset=viewport.scale===1?Math.max(0,innerHeight-viewport.height-viewport.offsetTop):0;
    dialog.style.setProperty('--phone-keyboard',inset+'px');
    dialog.style.setProperty('--phone-room',Math.floor(viewport.height)+'px');
  };
  fit();
  viewport.addEventListener('resize',fit);
  viewport.addEventListener('scroll',fit,{passive:true});
  dialog.addEventListener('close',()=>{
    viewport.removeEventListener('resize',fit);
    viewport.removeEventListener('scroll',fit);
  },{once:true});
}

let activePhoneMenu;
export function closePhoneMenu() {
  activePhoneMenu?.();
}

export function openPhoneMenu(trigger, globalControls, navigation, {scope=document, title='菜单'} = {}) {
  closePhoneMenu();
  const student = document.body.dataset.phoneShell === 'student';
  const groups = [...scope.querySelectorAll('[data-phone-tools]')].filter(node =>
    node.parentElement.getClientRects().length && !node.closest('[hidden], dialog:not([open])'));
  const owner = groups[0]?.closest('[data-phone-owner]') || groups[0]?.parentElement || document.body;
  const dialog = document.createElement('dialog');
  dialog.className = 'ui-drawer phone-menu';
  dialog.setAttribute('aria-label', title === '菜单' ? '工作台菜单' : title);
  dialog.innerHTML = '<header><h2></h2><button type="button" autofocus>完成</button></header><div class="phone-menu-body"></div>';
  dialog.querySelector('h2').textContent = title;
  owner.append(dialog);
  const body = dialog.lastElementChild;
  const places = [];
  function move(node, target) {
    if (!node || !node.isConnected || node.hidden) return;
    const marker = document.createComment('mobile menu');
    node.before(marker);
    places.push([node, marker]);
    target.append(node);
  }
  for (const node of [...globalControls, ...groups]) {
    if (node?.dataset.phoneGroup) {
      const group = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = node.dataset.phoneGroup;
      group.append(summary);
      body.append(group);
      move(node,group);
    } else move(node,body);
  }
  const routes = document.createElement('details');
  routes.open = student || !groups.length;
  routes.innerHTML = '<summary>页面导航</summary>';
  if(navigation.length)body.append(routes);
  for (const node of navigation) move(node,routes);
  const mq = matchMedia(phoneMenuQuery);
  let closing=false;
  function restore() {
    if (activePhoneMenu !== finish) return;
    activePhoneMenu = null;
    observer.disconnect();
    mq.removeEventListener('change',finish);
    for (const [node, marker] of places) marker.replaceWith(node);
    dialog.remove();
  }
  function finish(immediate = true) {
    if (activePhoneMenu !== finish) return;
    if (!closing) {
      closing=true;
      if (dialog.open) dialog.close();
      trigger.setAttribute('aria-expanded','false');
      dialog.inert=true;
      if (trigger.isConnected && !document.querySelector('dialog:modal')) trigger.focus({preventScroll:true});
    }
    if (immediate || !student) restore();
    else afterWorkspaceExit(dialog,restore);
  }
  // Some list filters rebuild their entire view without changing the URL.
  const observer = new MutationObserver(()=>{ if (!dialog.isConnected) finish(); });
  for(let ancestor=owner;ancestor;ancestor=ancestor.parentElement)observer.observe(ancestor,{childList:true});
  activePhoneMenu = finish;
  mq.addEventListener('change',finish);
  dialog.firstElementChild.querySelector('button').onclick = ()=>finish(false);
  dialog.addEventListener('keydown',event=>{
    // A native search input consumes Escape and clears its value before dialog cancellation.
    if(event.key==='Escape' && !event.isComposing && event.target.matches('input[type=search]')){
      event.preventDefault();event.stopPropagation();finish(false);
    }
  });
  dialog.addEventListener('cancel',event=>{event.preventDefault();finish(false);});
  dialog.addEventListener('close',()=>{if(!closing)finish(false);},{once:true});
  dialog.addEventListener('click',event=>{
    if (event.target===dialog) finish(false);
    else if (event.target.closest('a[href],[data-open-teacher-mike],[data-open-student-mike]')) finish();
  });
  dialog.showModal();
  trigger.setAttribute('aria-expanded','true');
  fitPhoneSheet(dialog);
}

let activeDecision;
function ask(title, {message, value, confirmLabel = '确认', cancelLabel = '取消'} = {}) {
  // A second navigation or button press cannot share the first approval.
  if (activeDecision) return Promise.resolve(null);
  const dialog = document.createElement('dialog');
  dialog.className = 'ui-decision';
  dialog.setAttribute('aria-label', title);
  dialog.innerHTML = '<form method="dialog"><h2></h2><p></p><label hidden><span></span><input name="answer"></label><footer><button type="submit" value="cancel" autofocus></button><button type="submit" value="accept" class="ui-control-primary"></button></footer></form>';
  dialog.querySelector('h2').textContent = title;
  const description = dialog.querySelector('p');
  description.textContent = message || '';
  description.hidden = !message;
  const input = dialog.querySelector('input');
  const editing = value !== undefined;
  if (editing) {
    input.value = value;
    input.parentElement.hidden = false;
    input.parentElement.querySelector('span').textContent = title;
    dialog.querySelector('[autofocus]').removeAttribute('autofocus');
    input.autofocus = true;
  }
  dialog.querySelector('[value="cancel"]').textContent = cancelLabel;
  const accept = dialog.querySelector('[value="accept"]');
  accept.textContent = confirmLabel;
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      input.form.requestSubmit(accept);
    }
  });
  document.body.append(dialog);
  activeDecision = dialog;
  openWorkspaceDialog(dialog);
  if (editing) input.select();
  return new Promise(resolve => {
    dialog.addEventListener('close', () => {
      const answer = dialog.returnValue === 'accept' ? (editing ? input.value : true) : null;
      activeDecision = null;
      removeClosedDialog(dialog);
      resolve(answer);
    }, {once: true});
  });
}

export async function confirmAction(message, options) {
  return (await ask('请确认操作', {message, ...options})) === true;
}

export function requestText(title, value, options) {
  return ask(title, {value, confirmLabel: '保存', ...options});
}

// Native popovers handle outside clicks and Escape. Anchor the panel after the trigger,
// or above it when there is more room there.
export function anchorWorkspacePopover(trigger, panel, {follow = false, minSpace = 162} = {}) {
  let tracking, observer, frame;
  function position() {
    const rect = trigger.getBoundingClientRect();
    const gap = 8, below = innerHeight - rect.bottom - gap, above = rect.top - gap;
    panel.style.setProperty('--popover-x', rect.left + 'px');
    const flip = below < minSpace && above > below;
    panel.style.setProperty('--popover-edge', (flip ? innerHeight - rect.top + gap : rect.bottom + gap) + 'px');
    panel.style.setProperty('--popover-space', (flip ? above : below) - gap + 'px');
    panel.toggleAttribute('data-popover-above', flip);
  }
  function stop() {
    tracking?.abort();
    observer?.disconnect();
    cancelAnimationFrame(frame);
  }
  function queuePosition() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(position);
  }
  function toggle(event) {
    stop();
    if (event.newState !== 'open') return;
    position();
    if (!follow) return;
    tracking = new AbortController();
    observer = new ResizeObserver(queuePosition);
    observer.observe(trigger);
    observer.observe(trigger.parentElement);
    const options = {signal:tracking.signal, passive:true};
    window.addEventListener('resize', queuePosition, options);
    document.addEventListener('scroll', queuePosition, {...options, capture:true});
  }
  panel.addEventListener('beforetoggle', toggle);
  return () => { stop(); panel.removeEventListener('beforetoggle', toggle); };
}

// Pass existing controls to preserve their IDs, labels, and event handlers.
export function mountWorkspaceFilters(host, {primary = [], search, extra = [], conditions, clearAll}) {
  if (primary.length > 3) throw new RangeError('最多三个常驻筛选');
  host.classList.add('ui-filters');
  const toolbar = document.createElement('div');
  toolbar.className = 'ui-filter-toolbar';
  toolbar.append(...primary);
  if (search) toolbar.append(search);
  const more = document.createElement('details');
  more.className = 'ui-filter-more';
  const summary = document.createElement('summary');
  const fields = document.createElement('div');
  fields.className = 'ui-filter-fields';
  fields.append(...extra);
  more.append(summary, fields);
  if (extra.length) toolbar.append(more);
  const chips = document.createElement('div');
  chips.className = 'ui-filter-chips';
  chips.setAttribute('role', 'group');
  chips.setAttribute('aria-label', '已选筛选条件');
  const row = document.createElement('div');
  row.className = 'ui-filter-row';
  const phoneSummary = Boolean(host.closest('#workspace,#homework-main'));
  const phone = matchMedia(phoneMenuQuery);
  if (host.closest('#workspace,#homework-main,#main')) (phoneSummary ? toolbar : row).dataset.phoneTools = '';
  row.append(toolbar, chips);
  host.append(row);
  more.addEventListener('keydown', event => {
    if (event.key === 'Escape' && more.open) {
      event.stopPropagation();
      more.open = false;
      summary.focus();
    }
  });
  const onOutside = event => { if (!more.contains(event.target)) more.open = false; };
  document.addEventListener('click', onOutside);
  let lastLabels;
  function update(focusAfter) {
    const active = conditions();
    const showSummary = phoneSummary && activePhoneLayout();
    const selected = active.filter(item => showSummary ? !item.inHeader : item.extra || item.search);
    const showReset = Boolean(clearAll && (showSummary ? selected.length : active.length));
    const count = selected.filter(item => item.extra).length;
    summary.textContent = count ? '更多筛选（' + count + '）' : '更多筛选';
    chips.hidden = !selected.length && !showReset;
    const labels=JSON.stringify([showReset, ...selected.map(item=>item.label)]);
    if(labels!==lastLabels){
      const previous = new Set([...chips.children].map(button => button.textContent));
      lastLabels=labels;
      chips.replaceChildren(...selected.map(item => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.textContent = item.label + ' ×';
        if (!previous.has(chip.textContent)) chip.classList.add('ui-chip-enter');
        chip.setAttribute('aria-label', '清除' + item.label);
        chip.onclick = () => {
          const index = [...chips.children].indexOf(chip);
          item.clear();
          update(index);
        };
        return chip;
      }));
      if (showReset) {
        const clear = document.createElement('button');
        clear.type = 'button';
        clear.className = 'ui-filter-clear';
        clear.textContent = '清除筛选';
        clear.onclick = () => { clearAll(); update(0); };
        chips.append(clear);
      }
    }
    if (focusAfter !== undefined) {
      const next = chips.children[Math.min(focusAfter, chips.children.length - 1)];
      const fallback = showSummary ? document.querySelector('.tw-brand .phone-launch') : (extra.length ? summary : toolbar.querySelector('input,select,button'));
      (next || fallback)?.focus({preventScroll:true});
    }
  }
  const resize = () => update();
  if (phoneSummary) {
    phone.addEventListener('change', resize);
    document.addEventListener('ui-device-mode-change', resize);
  }
  update();
  return {update, destroy() {
    document.removeEventListener('click', onOutside);
    phone.removeEventListener('change', resize);
    document.removeEventListener('ui-device-mode-change', resize);
  }};
}

// Apply feedback to table cells without changing focus or triggering a render.
export function bindWideTable(table, scroller) {
  const life = new AbortController();
  const {signal} = life;
  let row, column = -1;
  function clear() {
    row?.removeAttribute('data-scan-row');
    if (column !== -1) {
      for (const item of table.rows) item.cells[column]?.removeAttribute('data-scan-column');
    }
    row = null;
    column = -1;
  }
  table.addEventListener('pointerover', event => {
    const cell = event.target.closest('td,th');
    if (event.pointerType !== 'mouse' || !cell || cell.closest('table') !== table ||
        (row === cell.parentElement && column === cell.cellIndex)) return;
    clear();
    row = cell.parentElement;
    column = cell.cellIndex;
    row.setAttribute('data-scan-row', '');
    for (const item of table.rows) item.cells[column]?.setAttribute('data-scan-column', '');
  }, {signal});
  table.addEventListener('pointerleave', clear, {signal});
  const shade = () => scroller.toggleAttribute('data-table-scrolled', scroller.scrollLeft > 0);
  scroller.addEventListener('scroll', shade, {passive:true, signal});
  for (const cell of table.querySelectorAll('td')) {
    if (cell.textContent.trim() === '—') cell.classList.add('ui-no-data');
  }
  scroller.classList.add('ui-wide-table');
  shade();
  return () => { clear(); life.abort(); };
}

export function undoToast(message, undo, commit) {
  const toast = document.createElement('div');
  toast.className = 'ui-undo-toast';
  toast.setAttribute('role','status');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = '撤销';
  const label = document.createElement('span');
  label.textContent = message;
  toast.append(label, button);
  const parent=document.querySelector('dialog:modal')||document.body;
  let stack=parent.querySelector(':scope > .ui-undo-stack');
  if(!stack){
    stack=document.createElement('div');
    stack.className='ui-undo-stack';
    parent.append(stack);
    if(stack.showPopover){stack.popover='manual';stack.showPopover();}
  }
  stack.append(toast);
  const remove=()=>{
    toast.inert=true;
    toast.classList.add('ui-leaving');
    afterWorkspaceExit(toast,()=>{toast.remove();if(!stack.childElementCount)stack.remove();});
  };
  const timer = setTimeout(async () => {
    remove();
    if(commit)await commit();
  }, 5000);
  button.onclick = async () => {
    button.disabled = true;
    clearTimeout(timer);
    try { await undo(); remove(); }
    catch (error) { label.textContent = error.message; button.disabled = false; }
  };
}

// A conflict requires a deliberate choice against the exact revision displayed.
export function compareDrafts({title,local,remote,allowLocal=true}){
  const d=document.createElement('dialog');d.className='ui-draft-comparison';
  d.setAttribute('aria-label',title);
  const heading=document.createElement('h2');heading.textContent=title;d.append(heading);
  const columns=document.createElement('div');columns.className='draft-columns';d.append(columns);
  for(const [label,text] of [['本机草稿',local],['账号已保存',remote]]){
    const section=document.createElement('section'),h=document.createElement('h3'),pre=document.createElement('pre');
    h.textContent=label;pre.textContent=text;section.append(h,pre);columns.append(section);
  }
  const form=document.createElement('form');form.method='dialog';
  for(const [v,label] of [['','稍后'],['remote','采用账号版'],['local','保留本机草稿']]){
    const b=document.createElement('button');b.value=v;b.textContent=label;b.disabled=v==='local'&&!allowLocal;form.append(b);
  }
  d.append(form);document.body.append(d);openWorkspaceDialog(d);
  return new Promise(resolve=>d.addEventListener('close',()=>{const choice=d.returnValue;removeClosedDialog(d);resolve(choice);},{once:true}));
}
