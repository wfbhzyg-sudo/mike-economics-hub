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
