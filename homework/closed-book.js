export const examFocusMessage='本章节在当前模考范围内，交卷后可查看学习重点。';
const guards=new WeakMap();
let watching=false;
function monitorExam(){
  if(watching)return;
  watching=true;
  document.documentElement.setAttribute('data-exam-monitor','');
  window.addEventListener('mike:exam-policy',()=>{
    for(const host of document.querySelectorAll('[data-exam-focus]'))guards.get(host)?.();
  });
  window.mikeExam?.monitorExam();
}
export function examChanged(){
  monitorExam();window.mikeExam?.examChanged();
}
export function isExamFullscreen(){
  return Boolean(document.fullscreenElement||document.webkitFullscreenElement);
}
export function canRequestExamFullscreen(){
  const el=document.documentElement;
  if(typeof el?.requestFullscreen!=='function'&&typeof el?.webkitRequestFullscreen!=='function')return false;
  if(document.fullscreenEnabled===false&&document.webkitFullscreenEnabled!==true)return false;
  return true;
}
export async function requestExamFullscreen(){
  if(isExamFullscreen()||!canRequestExamFullscreen())return isExamFullscreen();
  const el=document.documentElement;
  try{
    if(typeof el.requestFullscreen==='function')await el.requestFullscreen({navigationUI:'hide'});
    else if(typeof el.webkitRequestFullscreen==='function')await el.webkitRequestFullscreen();
  }catch{}
  return isExamFullscreen();
}
export async function exitExamFullscreen(){
  if(!isExamFullscreen())return;
  try{
    if(typeof document.exitFullscreen==='function')await document.exitFullscreen();
    else if(typeof document.webkitExitFullscreen==='function')await document.webkitExitFullscreen();
  }catch{}
}
export function lessonLocked(scopes,course,topic){
  const ids=Array.isArray(topic)?topic:[topic];
  return scopes.some(s=>(!course||s.course===course)&&(!topic||!s.topics?.length||ids.some(id=>s.topics.includes(id))));
}
export function guardLesson(host,course,topic,reload,onBlocked){
  monitorExam();
  host.dataset.examFocus='';
  // Preserve the old state across repeat responses on the same host.
  let needsLoad=window.mikeExam?.scopes==null;
  const check=()=>{
    const scopes=window.mikeExam?.scopes??null;
    if(scopes===null){
      host.style.visibility='hidden';
      return false;
    }
    host.style.removeProperty('visibility');
    const locked=lessonLocked(scopes,course,topic);
    if(locked){
      host.dataset.examBlocked='';
      if(onBlocked)onBlocked(scopes);
      else if(host.textContent!==examFocusMessage)host.textContent=examFocusMessage;
    }else if(needsLoad||host.hasAttribute('data-exam-blocked')){
      needsLoad=false;
      delete host.dataset.examBlocked;
      reload();
      return false;
    }
    return !locked;
  };
  guards.set(host,check);
  return check();
}
