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
