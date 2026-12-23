export const phoneMenuQuery='(max-width:760px), (max-width:950px) and (max-height:520px) and (pointer:coarse)';
import {installViewportGuard,measureSafeViewport} from '../assets/notebook/viewport.js?v=ink-1223-v1';
export * from '../assets/notebook/viewport.js?v=ink-1223-v1';

export function activePhoneLayout() {
  const explicit = typeof document !== 'undefined' ? document.documentElement.dataset.uiMode : '';
  if (explicit) return explicit === 'phone';
  return matchMedia(phoneMenuQuery).matches;
}

const sheets=new WeakMap();
export function fitPhoneSheet(dialog){
  installViewportGuard();
  if(sheets.has(dialog)){sheets.get(dialog)();return;}
  const clear=()=>{
    dialog.style.removeProperty('--phone-room');
    dialog.style.removeProperty('--phone-keyboard');
  };
  const fit=()=>{
    if(!activePhoneLayout()){clear();return;}
    const state=measureSafeViewport();
    dialog.style.setProperty('--phone-keyboard',state.inset+'px');
    dialog.style.setProperty('--phone-room',state.room+'px');
  };
  sheets.set(dialog,fit);
  fit();
  const observer=new MutationObserver(fit);
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-ui-mode']});
  window.addEventListener('mike:viewport-change',fit);
  dialog.addEventListener('close',()=>{
    observer.disconnect();
    window.removeEventListener('mike:viewport-change',fit);
    sheets.delete(dialog);
    clear();
  },{once:true});
}
