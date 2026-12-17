export function mountSidebar(sidebarNav) {
  const sidebarRail = sidebarNav.closest('.tw-sidebar');
  const desktopSidebar = matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)');
  const tooltip = document.createElement('div');
  tooltip.className = 'tw-sidebar-tooltip';
  tooltip.setAttribute('aria-hidden', 'true'); // The destination is already the control's accessible name.
  tooltip.hidden = true;
  document.body.append(tooltip);
  let tooltipAnchor, tooltipTimer, pendingAnchor, hoverTimer;
  function cancelHover() {
   clearTimeout(hoverTimer);
   pendingAnchor = null;
  }
  function hideSidebarTooltip() {
   cancelHover();
   clearTimeout(tooltipTimer);
   tooltip.hidden = true;
   tooltipAnchor = null;
  }
  function showSidebarTooltip(trigger) {
   cancelHover();
   if (!desktopSidebar.matches || !trigger?.isConnected) return;
   clearTimeout(tooltipTimer);
   if (trigger === tooltipAnchor) return;
   const label = trigger.getAttribute('aria-label') || trigger.querySelector('span')?.textContent;
   if (!label) return;
   tooltipAnchor = trigger;
   tooltip.textContent = label;
   positionSidebarTooltip();
  }
  function positionSidebarTooltip() {
   if (!tooltipAnchor) return;
   const rect = tooltipAnchor.getBoundingClientRect(), rail = sidebarRail.getBoundingClientRect();
   const center = rect.top + rect.height / 2;
   if (center < rail.top || center > rail.bottom) { hideSidebarTooltip(); return; }
   tooltip.style.setProperty('--sidebar-tooltip-x', rail.right + 5 + 'px');
   tooltip.style.setProperty('--sidebar-tooltip-y', Math.max(17, Math.min(innerHeight - 17, center)) + 'px');
   tooltip.hidden = false;
  }
  const tooltipControl = node => node?.closest?.('a, summary, .teacher-mike');
  function leaveSidebarTooltip(event) {
   const related = event.relatedTarget;
   if (pendingAnchor && tooltipControl(related) !== pendingAnchor) cancelHover();
   if (!tooltipAnchor || tooltipControl(related) === tooltipAnchor || (related instanceof Node && tooltip.contains(related))) return;
   clearTimeout(tooltipTimer);
   tooltipTimer = setTimeout(hideSidebarTooltip, 150);
  }
  sidebarNav.addEventListener('pointerover', event => {
   if (event.pointerType !== 'mouse' || !desktopSidebar.matches) return;
   const trigger = tooltipControl(event.target);
   if (!trigger || trigger === pendingAnchor) return;
   if (tooltipAnchor) return showSidebarTooltip(trigger);
   cancelHover();
   pendingAnchor = trigger;
   hoverTimer = setTimeout(() => showSidebarTooltip(trigger), 180);
  });
  sidebarNav.addEventListener('pointerout', leaveSidebarTooltip);
  sidebarNav.addEventListener('focusin', event => {
   if (event.target.matches(':focus-visible')) showSidebarTooltip(tooltipControl(event.target));
  });
  sidebarNav.addEventListener('focusout', leaveSidebarTooltip);
  sidebarNav.addEventListener('click', hideSidebarTooltip);
  sidebarRail.addEventListener('scroll', hideSidebarTooltip, {passive:true});
  tooltip.addEventListener('pointerenter', () => clearTimeout(tooltipTimer));
  tooltip.addEventListener('pointerleave', leaveSidebarTooltip);
  document.addEventListener('keydown', event => {
   if (event.key === 'Escape') hideSidebarTooltip();
  });
  desktopSidebar.addEventListener('change', hideSidebarTooltip);
  window.addEventListener('blur', hideSidebarTooltip);
  window.addEventListener('resize', hideSidebarTooltip);
  return {hideTooltip: hideSidebarTooltip};
}
