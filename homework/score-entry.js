export const validTeacherItemScore = value => typeof value==='number' && value>=0 && Number.isSafeInteger(Math.round(value*1e6));

// Preserve legacy offline denominators; never infer a full mark from a student's score.
export function scoreMaximum(assignment={},grades=[]) {
  const positive=value=>Number.isFinite(Number(value))&&Number(value)>0;
  if(positive(assignment.maxPoints))return Number(assignment.maxPoints);
  const rubric=(assignment.rubric||assignment.questions||[]).reduce((n,q)=>n+Number(q.maxPoints||0),0);
  if(positive(rubric))return rubric;
  const known=grades.map(g=>Number(g?.maxPoints)).filter(positive);
  if(known.length)return Math.max(...known);
  if(!assignment.maxAdjusted&&positive(assignment.declaredMax))return Number(assignment.declaredMax);
  return null;
}

export function openScoreEntry(root,{title,score,maxPoints,editMax=false,allowExtraCredit=false,allowBlank=false,onSave,onSaved,onError,trigger=document.activeElement}){
  const existing=root.querySelector('.score-entry-inline');if(existing){existing.querySelector('input')?.focus();return existing;}
  const dialog=document.createElement('section');dialog.className='score-entry-dialog score-entry-inline score-entry-compact';
  dialog.setAttribute('aria-label',title);
  dialog.innerHTML='<form><h2></h2><label class="field"><span>得分</span><input name="score" type="number" min="0" step="any" inputmode="decimal"></label><label class="field"><span>满分</span><input name="maxPoints" type="number" min="0.000001" max="1000000" step="any" required inputmode="decimal"></label><p role="alert"></p><div class="form-actions"><button type="button" class="secondary" data-cancel>取消</button><button type="submit" class="primary">保存并发布</button></div></form>';
  const row=trigger?.closest('.student-submission-row'),question=trigger?.closest('details');
  if(row)row.append(dialog);else if(question){question.open=true;question.append(dialog);}else if(trigger?.parentElement)trigger.insertAdjacentElement('afterend',dialog);else root.append(dialog);
  const form=dialog.querySelector('form'),field=form.elements.score,full=form.elements.maxPoints,error=form.querySelector('[role=alert]');
  form.querySelector('h2').textContent=title;field.value=score??'';field.required=!allowBlank;
  full.value=maxPoints??'';full.readOnly=!editMax;
  if(allowBlank)field.placeholder='留空表示待录分';
  if(!allowExtraCredit && full.value)field.max=full.value;
  let busy=false;const close=()=>{if(!busy)dialog.close();};
  form.querySelector('[data-cancel]').onclick=close;dialog.oncancel=e=>{e.preventDefault();close();};
  dialog.close=()=>{dialog.remove();if(trigger?.isConnected)trigger.focus({preventScroll:true});};
  form.onsubmit=async e=>{
    e.preventDefault();if(busy||!form.reportValidity())return;busy=true;error.textContent='';
    const controls=[...form.querySelectorAll('input,button')];controls.forEach(el=>el.disabled=true);
    try{
      await onSave({score:field.value===''?null:Number(field.value),maxPoints:Number(full.value)});
      busy=false;dialog.close();await onSaved?.();
    }catch(err){if(dialog.isConnected)error.textContent=err.message;else onError?.(err);}
    finally{busy=false;controls.forEach(el=>el.disabled=false);}
  };
  field.focus({preventScroll:true});field.select();return dialog;
}
