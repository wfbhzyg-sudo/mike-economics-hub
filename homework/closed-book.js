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
export function guardLesson(host,course,topic,reload){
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
    const locked=scopes.some(s=>(!course||s.course===course)&&(!topic||!s.topics?.length||s.topics.includes(topic)));
    if(locked){
      host.dataset.examBlocked='';
      if(host.textContent!==examFocusMessage)host.textContent=examFocusMessage;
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
