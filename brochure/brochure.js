import { initMotionEngine } from './motion-engine.js';
import {
  initHighlightsGallery,
  initDemandLabDemo,
  initLiveClassroomDemo,
  initWorkflowTheater,
  initMikeCompanionDemo,
  initAnalyticsDemo,
  initSubjectMatrix,
} from './demos.js';

function initMobileDrawer(scrollToElement) {
  const toggle = document.querySelector('.nav-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggle || !drawer) return;

  function setOpen(open) {
    drawer.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  }

  toggle.addEventListener('click', () => setOpen(drawer.hidden));
  drawer.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (link) {
      e.preventDefault();
      setOpen(false);
      scrollToElement(link.getAttribute('href'), 48);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
  });
}

function boot() {
  initHighlightsGallery();
  initDemandLabDemo();
  initLiveClassroomDemo();
  const workflow = initWorkflowTheater();
  initMikeCompanionDemo();
  initAnalyticsDemo();
  initSubjectMatrix();

  const engine = initMotionEngine({
    onStageProgress(name, progress) {
      if (name === 'workflow' && workflow) {
        workflow.syncProgress(progress);
      }
    },
  });

  // Smooth anchor scrolling for local nav
  document.querySelectorAll('.local-nav a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href && href.length > 1) {
        e.preventDefault();
        engine.scrollToElement(href, 42);
      }
    });
  });

  initMobileDrawer(engine.scrollToElement);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
