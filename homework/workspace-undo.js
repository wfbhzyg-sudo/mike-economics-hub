import {afterWorkspaceExit} from './workspace-dialogs.js';

export function undoToast(message, undo, commit) {
  const toast = document.createElement('div');
  toast.className = 'ui-undo-toast';
  toast.setAttribute('role','status');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = '撤销';
  const label = document.createElement('span');
  label.textContent = message;
  toast.append(label, button);
  const parent=document.querySelector('dialog:modal')||document.body;
  let stack=parent.querySelector(':scope > .ui-undo-stack');
  if(!stack){
    stack=document.createElement('div');
    stack.className='ui-undo-stack';
    parent.append(stack);
    if(stack.showPopover){stack.popover='manual';stack.showPopover();}
  }
  stack.append(toast);
  const remove=()=>{
    toast.inert=true;
    toast.classList.add('ui-leaving');
    afterWorkspaceExit(toast,()=>{toast.remove();if(!stack.childElementCount)stack.remove();});
  };
  const timer = setTimeout(async () => {
    remove();
    if(commit)await commit();
  }, 5000);
  button.onclick = async () => {
    button.disabled = true;
    clearTimeout(timer);
    try { await undo(); remove(); }
    catch (error) { label.textContent = error.message; button.disabled = false; }
  };
}
