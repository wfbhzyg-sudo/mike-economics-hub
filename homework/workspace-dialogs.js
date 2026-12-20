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

let activeDecision;
function ask(title, {message, value, confirmLabel = '确认', cancelLabel = '取消', trigger} = {}) {
  // A second navigation or button press cannot share the first approval.
  if (activeDecision) return Promise.resolve(null);
  const dialog = document.createElement('dialog');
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
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      input.form.requestSubmit(accept);
    }
  });
  document.body.append(dialog);
  activeDecision = dialog;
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
  return (await ask('请确认操作', {message, ...options})) === true;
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
