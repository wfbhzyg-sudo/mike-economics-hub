import {afterWorkspaceExit} from './workspace-dialogs.js';
import {fitPhoneSheet, phoneMenuQuery} from './phone-layout.js';

// Keep original controls in their view so delegated events and draft values survive.
let activePhoneMenu;
export function closePhoneMenu() {
  activePhoneMenu?.();
}

export function openPhoneMenu(trigger, globalControls, navigation, {scope=document, title='菜单'} = {}) {
  closePhoneMenu();
  const student = document.body.dataset.phoneShell === 'student';
  const groups = [...scope.querySelectorAll('[data-phone-tools]')].filter(node =>
    node.parentElement.getClientRects().length && !node.closest('[hidden], dialog:not([open])'));
  const owner = groups[0]?.closest('[data-phone-owner]') || groups[0]?.parentElement || document.body;
  const dialog = document.createElement('dialog');
  dialog.className = 'ui-drawer phone-menu';
  dialog.setAttribute('aria-label', title === '菜单' ? '工作台菜单' : title);
  dialog.innerHTML = '<header><h2></h2><button type="button" autofocus>完成</button></header><div class="phone-menu-body"></div>';
  dialog.querySelector('h2').textContent = title;
  owner.append(dialog);
  const body = dialog.lastElementChild;
  const places = [];
  function move(node, target) {
    if (!node || !node.isConnected || node.hidden) return;
    const marker = document.createComment('mobile menu');
    node.before(marker);
    places.push([node, marker]);
    target.append(node);
  }
  for (const node of [...globalControls, ...groups]) {
    if (node?.dataset.phoneGroup) {
      const group = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = node.dataset.phoneGroup;
      group.append(summary);
      body.append(group);
      move(node,group);
    } else move(node,body);
  }
  const routes = document.createElement('details');
  routes.open = student || !groups.length;
  routes.innerHTML = '<summary>页面导航</summary>';
  if(navigation.length)body.append(routes);
  for (const node of navigation) move(node,routes);
  const mq = matchMedia(phoneMenuQuery);
  let closing=false;
  function restore() {
    if (activePhoneMenu !== finish) return;
    activePhoneMenu = null;
    observer.disconnect();
    mq.removeEventListener('change',finish);
    for (const [node, marker] of places) marker.replaceWith(node);
    dialog.remove();
  }
  function finish(immediate = true) {
    if (activePhoneMenu !== finish) return;
    if (!closing) {
      closing=true;
      if (dialog.open) dialog.close();
      trigger.setAttribute('aria-expanded','false');
      dialog.inert=true;
      if (trigger.isConnected && !document.querySelector('dialog:modal')) trigger.focus({preventScroll:true});
    }
    if (immediate || !student) restore();
    else afterWorkspaceExit(dialog,restore);
  }
  // Some list filters rebuild their entire view without changing the URL.
  const observer = new MutationObserver(()=>{ if (!dialog.isConnected) finish(); });
  for(let ancestor=owner;ancestor;ancestor=ancestor.parentElement)observer.observe(ancestor,{childList:true});
  activePhoneMenu = finish;
  mq.addEventListener('change',finish);
  dialog.firstElementChild.querySelector('button').onclick = ()=>finish(false);
  dialog.addEventListener('keydown',event=>{
    // A native search input consumes Escape and clears its value before dialog cancellation.
    if(event.key==='Escape' && !event.isComposing && event.target.matches('input[type=search]')){
      event.preventDefault();event.stopPropagation();finish(false);
    }
  });
  dialog.addEventListener('cancel',event=>{event.preventDefault();finish(false);});
  dialog.addEventListener('close',()=>{if(!closing)finish(false);},{once:true});
  dialog.addEventListener('click',event=>{
    if (event.target===dialog) finish(false);
    else if (event.target.closest('a[href],[data-open-teacher-mike],[data-open-student-mike]')) finish();
  });
  dialog.showModal();
  trigger.setAttribute('aria-expanded','true');
  fitPhoneSheet(dialog);
}
