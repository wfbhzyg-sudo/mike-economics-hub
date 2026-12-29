// Re-read the current maps on every action: restoring an online draft replaces them.
export function choiceControls(read, changed, canEdit = () => true, canChoose = () => true) {
  return {
    getChoice: q => read().answers[q.id] || '',
    getExcluded: q => read().excluded[q.id] || [],
    isFlagged: q => read().flags.has(q.id),
    onChoose(q, value) {
      if (!canEdit() || !canChoose(q, value)) return;
      const {answers, excluded} = read();
      if (value) answers[q.id] = value;
      else delete answers[q.id];
      excluded[q.id] = (excluded[q.id] || []).filter(x => q.choiceCount===2 ? !value.includes(x) : x !== value);
      changed();
    },
    onToggleStrike(q, label) {
      if (!canEdit() || !canChoose(q, label)) return;
      const {answers, excluded} = read();
      const set = new Set(excluded[q.id] || []);
      if (set.has(label)) set.delete(label);
      else {
        set.add(label);
        if (answers[q.id] === label) delete answers[q.id];
        else if (q.choiceCount===2 && answers[q.id]) answers[q.id]=answers[q.id].replace(label,'');
      }
      excluded[q.id] = [...set];
      changed();
    },
    onClearChoice(q) {
      if (!canEdit()) return;
      delete read().answers[q.id];
      changed();
    },
    onToggleFlag(q) {
      if (!canEdit()) return;
      const {flags} = read();
      if (flags.has(q.id)) flags.delete(q.id);
      else flags.add(q.id);
      changed();
    },
  };
}

export function draftTimer(save, delay) {
  let timer;
  const cancel = () => clearTimeout(timer);
  return {cancel, schedule() { cancel(); timer = setTimeout(save, delay); }};
}

export function createSplitHandle(root, key, initial, maximum, label, extraClass = '') {
  const handle = document.createElement('div');
  handle.className = 'writing-split-handle' + extraClass;
  handle.setAttribute('role', 'separator');
  handle.setAttribute('aria-orientation', 'vertical');
  handle.setAttribute('aria-valuemin', '28');
  handle.setAttribute('aria-valuemax', String(maximum));
  handle.setAttribute('aria-label', '拖动调整题目与' + label + '左右比例');
  handle.tabIndex = 0;
  handle.title = '左右拖动调整题面与' + label + '宽度（双击恢复默认）';
  handle.innerHTML = '<span></span>';
  let ratio = initial;
  try {
    const saved = Number(localStorage.getItem(key));
    if (Number.isFinite(saved) && saved >= 28 && saved <= maximum) ratio = saved;
  } catch {}
  const apply = next => {
    ratio = Math.max(28, Math.min(maximum, Math.round(next * 10) / 10));
    root.style.setProperty('--frq-read-w', ratio + '%');
    root.style.setProperty('--frq-write-w', (100 - ratio) + '%');
    handle.setAttribute('aria-valuenow', String(Math.round(ratio)));
    try { localStorage.setItem(key, String(ratio)); } catch {}
  };
  apply(ratio);
  let dragging = null;
  handle.onpointerdown = event => {
    if (dragging !== null || event.button !== 0) return;
    event.preventDefault();
    dragging = event.pointerId;
    handle.dataset.dragging = 'true';
    try { handle.setPointerCapture?.(event.pointerId); } catch {}
  };
  handle.onpointermove = event => {
    if (dragging !== event.pointerId) return;
    const rect = root.getBoundingClientRect();
    if (rect.width > 300) apply(((event.clientX - rect.left) / rect.width) * 100);
  };
  handle.onpointerup = handle.onpointercancel = handle.onlostpointercapture = event => {
    if (dragging !== event.pointerId) return;
    dragging = null;
    delete handle.dataset.dragging;
  };
  handle.ondblclick = () => apply(initial);
  handle.onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    apply(ratio + (event.key === 'ArrowLeft' ? -3 : 3));
  };
  return handle;
}

// The student keeps one reading width across solving and revising.
export function createStudySplit(root, label, className) {
  return createSplitHandle(root, 'mike-unified-answer-split-v1', 48, 66, label, ' ' + className);
}

const expand='M9 4H4V9M4 4L10 10M15 4H20V9M20 4L14 10M4 15V20H9M4 20L10 14M15 20H20V15M20 20L14 14'
const shrink='M4 9H9V4M9 9L4 4M15 4V9H20M15 9L20 4M4 15H9V20M9 15L4 20M15 20V15H20M15 15L20 20'

export function paintPaperToggle(button,expanded,returnLabel) {
  button.title=expanded?returnLabel:'全屏查看原题';
  button.setAttribute('aria-label',button.title);
  button.setAttribute('aria-pressed',String(expanded));
  button.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${expanded?shrink:expand}"/></svg>`;
}

// Keep the failure and its recovery action inside the pane that failed.
export function showSheetStatus(host, retry, error) {
  const panel = document.createElement('div');
  panel.className = 'answer-sheet-status';
  panel.setAttribute('role', retry ? 'alert' : 'status');
  const message = document.createElement('span');
  message.textContent = retry ? (error?.message || '答题纸未能打开') : '正在打开答题纸…';
  panel.append(message);
  if (retry) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = '重新加载答题纸';
    button.addEventListener('click', retry, {once: true});
    panel.append(button);
  }
  host.replaceChildren(panel);
}
