import {afterWorkspaceExit} from './workspace-dialogs.js';
export const mobileToolsIcon='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 4v16M4 12h16"/></svg>';

import {positionMenu} from './workspace-popover.js?v=menus-20261217';
export {menuPlacement} from './workspace-popover.js?v=menus-20261217';

export function bindDisclosureMenus(root, selector) {
  const events = new AbortController();
  const entries = [...root.querySelectorAll(selector)].map(details => ({details,
    trigger: details.querySelector(':scope > summary'), panel: details.querySelector(':scope > div')}))
    .filter(entry => entry.trigger && entry.panel);
  let active;
  const place = entry => {
    const {panel, trigger} = entry;
    if (panel.matches('.rv-gallery-more > div, #bank-filter-anchor .ui-filter-fields') && !trigger.getClientRects().length) {close(entry);return;}
    const width = panel.hasAttribute('data-match-trigger') ? trigger.getBoundingClientRect().width :
      panel.matches('.rv-gallery-more > div') ? 156 : panel.matches('.ui-filter-fields') ? (matchMedia('(min-width:560px) and (max-height:520px)').matches ? 472 : 290) :
      panel.matches('.mistake-nav-filters') ? 340 :
      panel.matches('.lib-page-popover,.student-sort-panel') ? 300 : 240;
    panel.setAttribute('data-positioned','');
    positionMenu(trigger, panel, width);
  };
  function close(entry, restore = false) {
    if (!entry) return;
    entry.details.open = false;
    if (entry.panel.hidePopover && entry.panel.matches(':popover-open')) entry.panel.hidePopover();
    afterWorkspaceExit(entry.panel, () => {
      if (entry.details.open) return;
      entry.panel.removeAttribute('data-positioned');
      entry.panel.removeAttribute('data-popover-above');
      entry.panel.style.cssText = entry.originalStyle;
    });
    if (active === entry) active = null;
    if (restore && entry.trigger.isConnected) entry.trigger.focus({preventScroll:true});
  }
  for (const entry of entries) {
    entry.originalStyle = entry.panel.style.cssText;
    if (typeof entry.panel.showPopover === 'function') entry.panel.setAttribute('popover', 'manual');
    entry.details.addEventListener('toggle', () => {
      if (!entry.details.isConnected || !entry.details.open) { close(entry); return; }
      if (active && active !== entry) close(active);
      if (entry.details.matches('.rv-gallery-more')) {
        for (const menu of document.querySelectorAll('.rv-gallery-more[open]')) {
          if (menu !== entry.details) menu.open = false;
        }
      }
      active = entry;
      if (entry.panel.showPopover && !entry.panel.matches(':popover-open')) entry.panel.showPopover();
      place(entry);
    }, {signal:events.signal});
  }
  const opened=()=>active?.details.open?active:entries.find(entry=>entry.details.open);
  document.addEventListener('pointerdown', e => {const entry=opened();if (entry && !entry.details.contains(e.target)) close(entry);}, {capture:true,signal:events.signal});
  document.addEventListener('keydown', e => {
    const entry=opened();
    if (!entry || e.isComposing || e.target.closest?.('dialog:modal') !== entry.details.closest('dialog:modal')) return;
    if (e.key === 'Escape') {e.preventDefault(); e.stopPropagation(); close(entry, true);}
    // WebKit can focus the scroll container between pointerdown and click.
    // Close on keyboard exit only, so a tap inside the menu can finish.
    if (e.key === 'Tab') requestAnimationFrame(() => {
      if (active === entry && !entry.details.contains(document.activeElement)) close(entry);
    });
  }, {capture:true,signal:events.signal});
  document.addEventListener('scroll', e => {if (active && !active.panel.contains(e.target)) place(active);}, {capture:true,passive:true,signal:events.signal});
  window.addEventListener('resize', () => {if(active) place(active);}, {signal:events.signal});
  window.visualViewport?.addEventListener('resize', () => {if(active) place(active);}, {signal:events.signal});
  return () => {events.abort(); for (const entry of entries) {close(entry); entry.panel.removeAttribute('popover');}};
}
