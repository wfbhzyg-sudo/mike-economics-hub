// Only wait for this surface's own paint. Native close, focus and business
// callbacks always complete independently of this disposal.
export function afterWorkspaceExit(node, finish) {
  const fade = node?.getAnimations?.().find(animation => animation.transitionProperty === 'opacity');
  if (fade) fade.finished.then(finish, finish);
  else finish();
}

export function workspaceDialog(className,label){
  const dialog=document.createElement('dialog');
  dialog.className=className;
  dialog.setAttribute('aria-label',label);
  return dialog;
}

export function removeClosedDialog(dialog) {
  if (!dialog || dialog.open) return;
  afterWorkspaceExit(dialog, () => { if (!dialog.open) dialog.remove(); });
}

const dialogFocusHandlers = new WeakMap();
// Shared native dialogs and filters. Views keep ownership of their data.
export function openWorkspaceDialog(dialog, trigger = document.activeElement) {
  if (dialog.open) return;
  dialog.showModal();
  const previous = dialogFocusHandlers.get(dialog);
  if (previous) dialog.removeEventListener('close', previous);
  function restore() {
    if (dialog.open) return;
    dialogFocusHandlers.delete(dialog);
    dialog.removeEventListener('close', restore);
    if (trigger?.isConnected && trigger.getClientRects().length) {
      trigger.focus({preventScroll: true});
    }
  }
  dialogFocusHandlers.set(dialog, restore);
  dialog.addEventListener('close', restore);
}

// A paper can have several steps (build, configure, print). Keep each form
// mounted, but give only the current step a place in the browser's top layer.
const paperSteps = new WeakMap();
export function showPaperStep(dialog, trigger, dispose) {
  const parent = trigger?.closest('dialog:modal');
  const previous = paperSteps.get(parent);
  const url = location.href;
  const step = {child:null};
  paperSteps.set(dialog, step);
  const scroll = [];
  if (previous) {
    for (const el of [parent, ...parent.querySelectorAll('form,.pb-scroll,[data-papers],.lib-publish')]) {
      if (el.scrollTop || el.scrollLeft) scroll.push([el, el.scrollLeft, el.scrollTop]);
    }
    previous.child = dialog;
    parent.close();
  }
  function leave() {
    if (dialog.open) dialog.close();
    else finish();
  }
  function finish() {
    if (!paperSteps.delete(dialog)) return;
    window.removeEventListener('hashchange', leave);
    if (previous?.child === dialog) {
      previous.child = null;
      if (location.href === url && parent.isConnected && paperSteps.has(parent)) {
        parent.showModal();
        for (const [el,x,y] of scroll) el.scrollTo({left:x,top:y,behavior:'instant'});
      }
    }
    dispose();
    if (location.href === url && trigger?.isConnected && !trigger.disabled) trigger.focus({preventScroll:true});
  }
  dialog.addEventListener('close', () => {
    if (!step.child && !dialog.open) finish();
  });
  dialog.showModal();
  window.addEventListener('hashchange', leave);
}

// Keep one native modal, including its draft, focus trap and close handler.
// A child step is an ordinary section. Escape only backs out of this step.
export function enterDialogView(host, view, {trigger, onExit, canCancel} = {}) {
  const back = trigger || document.activeElement;
  const label = host.getAttribute('aria-label');
  const labelledBy = host.getAttribute('aria-labelledby');
  host.removeAttribute('aria-labelledby');
  const scrolled = [host, ...host.querySelectorAll('form,.study-feed,.sr-body,.cb-body,.lo-entry-table')]
    .filter(el => el.scrollTop || el.scrollLeft).map(el => [el, el.scrollLeft, el.scrollTop]);
  const listeners = new AbortController();
  function finish(accepted = false) {
    if (listeners.signal.aborted) return;
    listeners.abort();
    view.remove();
    host.removeAttribute('data-dialog-view');
    if (label == null) host.removeAttribute('aria-label');
    else host.setAttribute('aria-label', label);
    if (labelledBy) host.setAttribute('aria-labelledby', labelledBy);
    if (host.open) {
      for (const [el,x,y] of scrolled) el.scrollTo({left:x,top:y,behavior:'instant'});
      if (back?.isConnected) {
        back.focus({preventScroll:true});
        // An async action can keep its own button disabled until the next microtask.
        if (back.disabled) requestAnimationFrame(() => {
          if (host.open && !host.dataset.dialogView && back.isConnected &&
             (document.activeElement === document.body || document.activeElement === host)) back.focus({preventScroll:true});
        });
      }
    }
    onExit?.(accepted);
  }
  host.setAttribute('aria-label', view.getAttribute('aria-label'));
  host.dataset.dialogView = view.classList.contains('ui-decision') ? 'decision' : 'list';
  view.setAttribute('open', '');
  view.setAttribute('data-current-view', '');
  host.append(view);
  const options = {capture:true, signal:listeners.signal};
  host.addEventListener('cancel', e => {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!canCancel || canCancel()) finish();
  }, options);
  host.addEventListener('close', () => finish(), options);
  (view.querySelector('[autofocus]') || view.querySelector('button'))?.focus({preventScroll:true});
  return finish;
}

let activeDecision;
function ask(title, {message, value, confirmLabel = '确认', cancelLabel = '取消', trigger, destructive = false} = {}) {
  // A second navigation or button press cannot share the first approval.
  if (activeDecision) return Promise.resolve(null);
  const host = document.querySelector('dialog:modal:is(#account-drawer,#sheet-review,.cb-dialog,.lo-class-entry-dialog)');
  const dialog = document.createElement(host ? 'section' : 'dialog');
  dialog.className = 'ui-decision';
  dialog.setAttribute('aria-label', title);
  dialog.innerHTML = '<form method="dialog"><h2></h2><p></p><label hidden><span></span><input name="answer"></label><footer><button type="submit" value="cancel" autofocus></button><button type="submit" value="accept" class="ui-control-primary"></button></footer></form>';
  dialog.querySelector('h2').textContent = title;
  const description = dialog.querySelector('p');
  description.textContent = message || '';
  description.hidden = !message;
  const input = dialog.querySelector('input');
  const editing = value !== undefined;
  if (editing) {
    input.value = value;
    input.parentElement.hidden = false;
    input.parentElement.querySelector('span').textContent = title;
    dialog.querySelector('[autofocus]').removeAttribute('autofocus');
    input.autofocus = true;
  }
  dialog.querySelector('[value="cancel"]').textContent = cancelLabel;
  const accept = dialog.querySelector('[value="accept"]');
  accept.textContent = confirmLabel;
  accept.toggleAttribute('data-destructive', destructive);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      input.form.requestSubmit(accept);
    }
  });
  activeDecision = dialog;
  if (host) {
    const form = dialog.querySelector('form');
    form.removeAttribute('method');
    return new Promise(resolve => {
      const finish = enterDialogView(host, dialog, {
        trigger,
        onExit: accepted => {
          activeDecision = null;
          resolve(accepted && host.open ? (editing ? input.value : true) : null);
        }
      });
      form.onsubmit = event => {
        event.preventDefault();
        event.stopPropagation();
        finish(event.submitter === accept);
      };
      if (editing) input.select();
    });
  }
  document.body.append(dialog);
  openWorkspaceDialog(dialog,trigger);
  if (editing) input.select();
  return new Promise(resolve => {
    dialog.addEventListener('close', () => {
      const answer = dialog.returnValue === 'accept' ? (editing ? input.value : true) : null;
      activeDecision = null;
      removeClosedDialog(dialog);
      resolve(answer);
    }, {once: true});
  });
}

export async function confirmAction(message, options) {
  return (await ask(options?.title || '请确认操作', {message, ...options})) === true;
}

export function requestText(title, value, options) {
  return ask(title, {value, confirmLabel: '保存', ...options});
}

// A conflict requires a deliberate choice against the exact revision displayed.
export function compareDrafts({title,local,remote,allowLocal=true}){
  const d=document.createElement('dialog');d.className='ui-draft-comparison';
  d.setAttribute('aria-label',title);
  const heading=document.createElement('h2');heading.textContent=title;d.append(heading);
  const columns=document.createElement('div');columns.className='draft-columns';d.append(columns);
  for(const [label,text] of [['本机草稿',local],['账号已保存',remote]]){
    const section=document.createElement('section'),h=document.createElement('h3'),pre=document.createElement('pre');
    h.textContent=label;pre.textContent=text;section.append(h,pre);columns.append(section);
  }
  const form=document.createElement('form');form.method='dialog';
  for(const [v,label] of [['','稍后'],['remote','采用账号版'],['local','保留本机草稿']]){
    const b=document.createElement('button');b.value=v;b.textContent=label;b.disabled=v==='local'&&!allowLocal;form.append(b);
  }
  d.append(form);document.body.append(d);openWorkspaceDialog(d);
  return new Promise(resolve=>d.addEventListener('close',()=>{const choice=d.returnValue;removeClosedDialog(d);resolve(choice);},{once:true}));
}
