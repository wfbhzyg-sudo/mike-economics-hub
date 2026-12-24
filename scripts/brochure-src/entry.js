import shadowCss from './widget-shadow.css';
import { installBrochureShield } from './shield.js';
import { initMotionEngine } from './motion-engine.js';

installBrochureShield();
import {
  mountHeroPortal,
  initHighlightsFilmstrip,
  mountSlidePlayer,
  mountLiveClassroom,
} from './widgets-top.js';
import {
  mountWorkflowStudio,
  mountMikeCompanion,
  mountAnalyticsWorkspace,
  mountEcosystemInspector,
} from './widgets-bottom.js';
import { mountLoginPopover } from './login-popover.js';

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

  return { closeDrawer: () => setOpen(false) };
}

function boot() {
  let sharedSheet = null;
  try {
    if (typeof CSSStyleSheet !== 'undefined' && 'replaceSync' in CSSStyleSheet.prototype) {
      sharedSheet = new CSSStyleSheet();
      sharedSheet.replaceSync(shadowCss);
    }
  } catch {
    sharedSheet = null;
  }

  const findHost = (name) => document.querySelector(`[data-widget="${name}"]`);

  mountHeroPortal(findHost('hero-portal'), shadowCss, sharedSheet);
  mountSlidePlayer(findHost('slide-player'), shadowCss, sharedSheet);
  mountLiveClassroom(findHost('live-classroom'), shadowCss, sharedSheet);
  const workflow = mountWorkflowStudio(findHost('workflow-studio'), shadowCss, sharedSheet);
  mountMikeCompanion(findHost('mike-companion'), shadowCss, sharedSheet);
  mountAnalyticsWorkspace(findHost('analytics-workspace'), shadowCss, sharedSheet);
  mountEcosystemInspector(findHost('ecosystem-inspector'), shadowCss, sharedSheet);

  const engine = initMotionEngine({
    onStageProgress(name, progress) {
      if (name === 'workflow' && workflow) {
        workflow.syncProgress(progress);
      }
    },
  });

  initHighlightsFilmstrip(engine.scrollToElement);

  document.querySelectorAll('.local-nav a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href && href.length > 1) {
        e.preventDefault();
        engine.scrollToElement(href, 42);
      }
    });
  });

  const drawerCtrl = initMobileDrawer(engine.scrollToElement);
  mountLoginPopover(findHost('login-popover'), shadowCss, sharedSheet, {
    onBeforeOpen: () => drawerCtrl?.closeDrawer(),
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
