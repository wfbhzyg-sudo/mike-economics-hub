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

// Keep contextual menus visible inside narrow and independently scrolling readers.
export function menuPlacement(anchor, size, viewport) {
  const gap = 6, edge = 8;
  const leftEdge = viewport.left || 0, topEdge = viewport.top || 0;
  const width = Math.min(size.width, Math.max(0, viewport.width - edge * 2));
  const below = topEdge + viewport.height - anchor.bottom - gap - edge;
  const above = anchor.top - topEdge - gap - edge;
  const upward = below < Math.min(size.height, size.minBelow ?? size.height) && above > below;
  const maxHeight = Math.max(0, Math.min(viewport.height - 2 * edge, upward ? above : below));
  const height = Math.min(size.height, maxHeight);
  const top = upward ? anchor.top - gap - height : anchor.bottom + gap;
  return {left: Math.max(leftEdge + edge, Math.min(anchor.right - width, leftEdge + viewport.width - width - edge)),
    top: Math.max(topEdge + edge, Math.min(top, topEdge + viewport.height - edge - height)),
    width, maxHeight};
}

// A phone shell can be narrower than the visual viewport in landscape.
export function positionMenu(trigger, panel, width) {
  const view = window.visualViewport;
  const shell = document.body.getBoundingClientRect();
  const x = view?.offsetLeft || 0;
  const left = Math.max(x, shell.left);
  const right = Math.min(x + (view?.width || innerWidth), shell.right);
  const viewport = {left, width:right-left, top:view?.offsetTop || 0, height:view?.height || innerHeight};
  // A top-layer menu should leave the phone dock and the selection bar usable.
  if (!trigger.closest('dialog:modal')) {
    for (const bar of document.querySelectorAll('#mobile-navigation,#bank-mobile-cart:not([hidden])')) {
      const rect = bar.getBoundingClientRect();
      if (rect.height && rect.top > viewport.top && getComputedStyle(bar).position === 'fixed') {
        viewport.height = Math.min(viewport.height, rect.top - viewport.top);
      }
    }
  }
  const anchor = trigger.getBoundingClientRect();
  const style = panel.style;
  style.width = Math.min(width, Math.max(0, viewport.width - 16)) + 'px';
  const height = panel.scrollHeight + panel.offsetHeight - panel.clientHeight;
  // A scrollable subject list only needs room for three rows to open downward.
  const minBelow = panel.matches('.teacher-subject-list') ? 3 * anchor.height + 12 : height;
  const p = menuPlacement(anchor, {width, height, minBelow}, viewport);
  Object.assign(style, {position:'fixed', inset:'auto', margin:'0', left:p.left+'px', top:p.top+'px',
    maxHeight:p.maxHeight+'px', overflowY:'auto', zIndex:'150'});
  panel.toggleAttribute('data-popover-above', p.top < anchor.top);
}

// Keep native light dismissal and Escape. Only track layout while open.
export function bindActionMenu(trigger, panel, width) {
  let tracking, frame;
  function stop() {
    tracking?.abort();
    cancelAnimationFrame(frame);
  }
  function place() {
    if (!panel.matches(':popover-open')) return;
    if (!trigger.getClientRects().length) return panel.hidePopover();
    positionMenu(trigger, panel, width);
  }
  function queue(event) {
    if (event.target === panel) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(place);
  }
  function toggle(event) {
    stop();
    if (event.newState !== 'open') return;
    tracking = new AbortController();
    // WebKit does not necessarily focus a tapped button. Keep native outside
    // clicks intact and only restore this trigger for a keyboard dismissal.
    document.addEventListener('keydown',e=>{
      if(e.key!=='Escape'||e.defaultPrevented||!panel.matches(':popover-open'))return;
      if(document.querySelector('dialog:modal')||panel.querySelector(':popover-open'))return;
      e.preventDefault();
      panel.hidePopover();
      if(trigger.getClientRects().length)trigger.focus({preventScroll:true});
    },{signal:tracking.signal});
    const options = {signal:tracking.signal, passive:true};
    window.addEventListener('resize', queue, options);
    window.visualViewport?.addEventListener('resize', queue, options);
    window.visualViewport?.addEventListener('scroll', queue, options);
    document.addEventListener('scroll', queue, {...options,capture:true});
    frame = requestAnimationFrame(place);
  }
  panel.addEventListener('beforetoggle', toggle);
  return () => {stop();panel.removeEventListener('beforetoggle', toggle);};
}
