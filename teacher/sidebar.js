export function mountSidebar(sidebarNav, sidebarToggle) {
  const sidebarRail = sidebarNav.closest('.tw-sidebar');
  const desktopSidebar = matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)');
  const tooltip = document.createElement('div');
  tooltip.className = 'tw-sidebar-tooltip';
  tooltip.setAttribute('aria-hidden', 'true'); // The destination is already the control's accessible name.
  tooltip.hidden = true;
  document.body.append(tooltip);
  let tooltipAnchor, tooltipTimer;
  function hideSidebarTooltip() {
   clearTimeout(tooltipTimer);
   tooltip.hidden = true;
   tooltipAnchor = null;
  }
  function showSidebarTooltip(trigger) {
   if (!desktopSidebar.matches || !document.body.classList.contains('tw-sidebar-compact') || !trigger) return;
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
   if (!tooltipAnchor || tooltipControl(related) === tooltipAnchor || (related instanceof Node && tooltip.contains(related))) return;
   clearTimeout(tooltipTimer);
   tooltipTimer = setTimeout(hideSidebarTooltip, 150);
  }
  sidebarNav.addEventListener('pointerover', event => {
   if (event.pointerType === 'mouse') showSidebarTooltip(tooltipControl(event.target));
  });
  sidebarNav.addEventListener('pointerout', leaveSidebarTooltip);
  sidebarNav.addEventListener('focusin', event => {
   if (event.target.matches(':focus-visible')) showSidebarTooltip(tooltipControl(event.target));
  });
  sidebarNav.addEventListener('focusout', leaveSidebarTooltip);
  sidebarNav.addEventListener('click', hideSidebarTooltip);
  sidebarRail.addEventListener('scroll', positionSidebarTooltip, {passive:true});
  tooltip.addEventListener('pointerenter', () => clearTimeout(tooltipTimer));
  tooltip.addEventListener('pointerleave', leaveSidebarTooltip);
  document.addEventListener('keydown', event => {
   if (event.key === 'Escape' && tooltipAnchor) hideSidebarTooltip();
  });
  desktopSidebar.addEventListener('change', hideSidebarTooltip);
  window.addEventListener('resize', hideSidebarTooltip);
  function setSidebar(compact) {
   hideSidebarTooltip();
   document.body.classList.toggle('tw-sidebar-compact', compact);
   sidebarToggle.setAttribute('aria-expanded', String(!compact));
   sidebarToggle.title = compact ? '展开侧栏' : '收起侧栏';
   sidebarToggle.setAttribute('aria-label', sidebarToggle.title);
  }
  const tabletSidebar = matchMedia('(min-width:768px) and (max-width:1180px)');
  let sidebarPreference;
  try { sidebarPreference = sessionStorage.getItem('teacher-sidebar-compact'); } catch {}
  let compactSidebar = sidebarPreference == null ? tabletSidebar.matches : sidebarPreference === '1';
  setSidebar(compactSidebar);
  tabletSidebar.addEventListener('change', () => {
   if (sidebarPreference == null) setSidebar(compactSidebar = tabletSidebar.matches);
  });
  sidebarToggle.onclick = () => {
   compactSidebar = !compactSidebar;
   setSidebar(compactSidebar);
   sidebarPreference = compactSidebar ? '1' : '0';
   try { sessionStorage.setItem('teacher-sidebar-compact', sidebarPreference); } catch {}
  };
  return {hideTooltip: hideSidebarTooltip};
}
