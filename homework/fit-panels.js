import {measureSafeViewport} from './phone-layout.js';

// Limit each scroll pane to the visible space below its own top edge.
export function fitPanels(root, selector, minimumHeight = 96) {
  let frame = 0;
  const nav = document.querySelector('#mobile-navigation');
  const viewport = window.visualViewport;
  function measure() {
    frame = 0;
    const vp = measureSafeViewport();
    let bottom = vp.offsetTop + vp.room;
    if (nav?.offsetHeight) bottom = Math.min(bottom, nav.getBoundingClientRect().top);
    for (const pane of root.querySelectorAll(selector)) {
      if (!pane.getClientRects().length) continue;
      // Measure the normal layout position even when the document or the
      // teacher workspace is already scrolled (e.g. on resize or returning).
      let top = pane.getBoundingClientRect().top;
      for (let parent = pane.parentElement; parent; parent = parent.parentElement) top += parent.scrollTop;
      const height = Math.max(minimumHeight, Math.floor(bottom - top - 12)) + 'px';
      if (pane.style.getPropertyValue('--visible-room') !== height) pane.style.setProperty('--visible-room', height);
    }
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
  const observer = new ResizeObserver(schedule);
  for (let parent = root; parent && parent !== document.documentElement; parent = parent.parentElement) observer.observe(parent);
  if (nav) observer.observe(nav);
  window.addEventListener('resize', schedule);
  window.addEventListener('mike:viewport-change', schedule);
  viewport?.addEventListener('resize', schedule);
  measure();
  return {schedule, destroy() {
    observer.disconnect(); cancelAnimationFrame(frame);
    window.removeEventListener('resize', schedule);
    window.removeEventListener('mike:viewport-change', schedule);
    viewport?.removeEventListener('resize', schedule);
  }};
}
