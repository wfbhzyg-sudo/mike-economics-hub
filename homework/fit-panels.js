// Limit each scroll pane to the visible space below its own top edge.
export function fitPanels(root, selector, minimumHeight = 96) {
  let frame = 0;
  const nav = document.querySelector('#mobile-navigation');
  const viewport = window.visualViewport;
  function measure() {
    frame = 0;
    let bottom = viewport ? viewport.offsetTop + viewport.height : innerHeight;
    if (nav?.offsetHeight) bottom = Math.min(bottom, nav.getBoundingClientRect().top);
    for (const pane of root.querySelectorAll(selector)) {
      if (!pane.getClientRects().length) continue;
      const height = Math.max(minimumHeight, Math.floor(bottom - pane.getBoundingClientRect().top - 12)) + 'px';
      if (pane.style.getPropertyValue('--visible-room') !== height) pane.style.setProperty('--visible-room', height);
    }
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
  const observer = new ResizeObserver(schedule);
  for (let parent = root; parent && parent !== document.documentElement; parent = parent.parentElement) observer.observe(parent);
  if (nav) observer.observe(nav);
  const scroll = event => { if (event.target === document || event.target.contains?.(root)) schedule(); };
  window.addEventListener('scroll', scroll, true);
  window.addEventListener('resize', schedule);
  viewport?.addEventListener('resize', schedule);
  measure();
  return {schedule, destroy() {
    observer.disconnect(); cancelAnimationFrame(frame);
    window.removeEventListener('scroll', scroll, true);
    window.removeEventListener('resize', schedule);
    viewport?.removeEventListener('resize', schedule);
  }};
}
