export const phoneMenuQuery='(max-width:760px), (max-width:950px) and (max-height:520px) and (pointer:coarse)';
export function activePhoneLayout() {
  const explicit = typeof document !== 'undefined' ? document.documentElement.dataset.uiMode : '';
  if (explicit) return explicit === 'phone';
  return matchMedia(phoneMenuQuery).matches;
}
// On iOS the keyboard can resize only the visual viewport.
export function fitPhoneSheet(dialog) {
  const viewport=window.visualViewport;
  if(!viewport || !activePhoneLayout())return;
  const fit=()=>{
    const inset=viewport.scale===1?Math.max(0,innerHeight-viewport.height-viewport.offsetTop):0;
    dialog.style.setProperty('--phone-keyboard',inset+'px');
    dialog.style.setProperty('--phone-room',Math.floor(viewport.height)+'px');
  };
  fit();
  viewport.addEventListener('resize',fit);
  viewport.addEventListener('scroll',fit,{passive:true});
  dialog.addEventListener('close',()=>{
    viewport.removeEventListener('resize',fit);
    viewport.removeEventListener('scroll',fit);
  },{once:true});
}
