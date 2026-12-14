import {categoryOf} from './assessment-category.js';

const offset=8*3600000;
const minute=ms=>new Date(ms+offset).toISOString().slice(0,16);
const iso=(value,end=false)=>value?new Date(value.slice(0,16)+(end?':59.999':':00')+'+08:00').toISOString():null;

export function weeklyDates(instant,opensAt){
  const local=new Date(Math.max(Date.parse(instant),Date.parse(opensAt)||0)+offset);
  const due=new Date(local),day=local.getUTCDay();
  due.setUTCDate(due.getUTCDate()+(day===5?3:day===6?2:1));
  due.setUTCHours(13,30,0,0);
  local.setUTCDate(local.getUTCDate()+(7-day)%7);
  local.setUTCHours(23,59,59,999);
  return {dueAt:new Date(+due-offset).toISOString(),lateUntil:new Date(+local-offset).toISOString()};
}

// Read once when the teacher opens a creation form, never on student pages.
export async function weeklyEnabled(api){
  return (await api('assignment-defaults')).weekly===true;
}

export function bindWeekly(root,enabled,source={},onUpdate){
  if(!enabled)return ()=>({});
  const field=name=>root.querySelector(`[name="${name}"],[data-setting="${name}"]`);
  const due=field('dueAt'),opens=field('opensAt'),allow=field('allowLate');
  const title=field('title'),category=field('assessmentCategory'),mode=field('assessmentMode');
  const saved=source.weeklySchedule;
  let autoDue=saved?.autoDue??!due.value;
  let autoLate=saved?.autoLate??true;
  let allowLate=saved?.allowLate??true;
  const original=allow?.checked;
  const label=due.closest('label').cloneNode(false);
  const caption=document.createElement('span'),late=document.createElement('input');
  caption.textContent='补交截止时间';
  late.type='datetime-local';late.name='lateUntil';
  label.append(caption,late);due.closest('label').after(label);
  label.classList.add('weekly-late');
  if(saved?.lateUntil)late.value=minute(Date.parse(saved.lateUntil));
  if(source.dueAt?.endsWith('Z'))due.value=minute(Date.parse(source.dueAt));
  let active=false;
  function values(){
    if(!active)return {weeklySchedule:null};
    const lateUntil=allowLate?iso(late.value,true):null;
    return {dueAt:iso(due.value),allowLate,weeklySchedule:{autoDue,autoLate,allowLate,lateUntil}};
  }
  function refresh(e){
    const target=e?.target;
    if(target===due)autoDue=false;
    if(target===late)autoLate=false;
    if(target===allow)allowLate=allow.checked;
    const applicable=categoryOf({title:title?.value,assessmentCategory:category?.value,libraryCollection:source.libraryCollection}).id==='homework'&&(mode?.value||source.assessmentMode)!=='exam';
    if(applicable!==active){
      if(allow)allow.checked=applicable?allowLate:original;
      if(!applicable&&autoDue)due.value='';
      active=applicable;
    }
    if(active){
      const dates=weeklyDates(new Date().toISOString(),opens?.value?new Date(opens.value).toISOString():null);
      if(autoDue)due.value=minute(Date.parse(dates.dueAt));
      if(autoLate)late.value=minute(Date.parse(dates.lateUntil));
    }
    label.hidden=!active||!allowLate;
    label.style.display=label.hidden?'none':'';
    late.disabled=label.hidden;
    late.required=!label.hidden;
    caption.textContent=due.value&&late.value&&late.value<due.value
      ?'补交截止（以正常截止为准）':'补交截止时间';
    onUpdate?.(values());
  }
  for(const input of [title,due,opens,category,mode,allow,late])input?.addEventListener('input',refresh);
  refresh();
  return values;
}
