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
  let remaining=5000, started, timer, hovering=false, focused=false;
  toast.style.setProperty('--undo-duration',remaining+'ms');
  function syncTimer(){
    if(button.disabled||toast.inert)return;
    const paused=hovering||focused;
    toast.toggleAttribute('data-paused',paused);
    if(paused&&timer!==undefined){
      clearTimeout(timer);
      timer=undefined;
      remaining=Math.max(0,remaining-(performance.now()-started));
    }else if(!paused&&timer===undefined){
      started=performance.now();
      timer=setTimeout(async()=>{
        remove();
        if(commit)await commit();
      },remaining);
    }
  }
  toast.onpointerenter=e=>{hovering=e.pointerType==='mouse';syncTimer();};
  toast.onpointerleave=()=>{hovering=false;syncTimer();};
  button.onfocus=()=>{focused=true;syncTimer();};
  button.onblur=()=>{focused=false;syncTimer();};
  syncTimer();
  button.onclick = async () => {
    if(toast.inert||button.disabled)return;
    clearTimeout(timer);
    timer=undefined;
    button.disabled = true;
    toast.toggleAttribute('data-paused',true);
    try { await undo(); remove(); }
    catch (error) {
      label.textContent = error.message;
      button.disabled = false;
      remaining=5000;
      toast.classList.add('ui-undo-error');
      syncTimer();
    }
  };
}
