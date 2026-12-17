import {activePhoneLayout, phoneMenuQuery} from './phone-layout.js';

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
    if (event.key === 'Escape' && more.open && !event.isComposing) {
      event.preventDefault();
      event.stopPropagation();
      more.open = false;
      summary.focus();
    }
    if (event.key === 'Tab') requestAnimationFrame(() => {
      if (!more.contains(document.activeElement)) more.open = false;
    });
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
