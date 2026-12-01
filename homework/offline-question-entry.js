export async function openOfflineQuestionEntry(root,{api,assignmentId,studentId,onSaved,onError,trigger=document.activeElement}){
  const path='assignments/'+encodeURIComponent(assignmentId)+'/students/'+encodeURIComponent(studentId)+'/question-scores';
  const {sheet}=await api(path);
  if(!root.isConnected||trigger&&!trigger.isConnected)return null;
  const existing=root.querySelector('.score-entry-inline');if(existing){existing.querySelector('input')?.focus();return existing;}
  const dialog=document.createElement('section');dialog.className='score-entry-dialog question-entry-dialog score-entry-inline';dialog.setAttribute('aria-label',sheet.studentName+' · 逐题录分');
  dialog.innerHTML='<form><h2></h2><p class="question-entry-progress" role="status"></p><div class="question-entry-grid"></div><p role="alert"></p><div class="form-actions"><button type="button" class="secondary" data-cancel>取消</button><button type="submit" class="primary">保存并发布</button></div></form>';
  const form=dialog.querySelector('form'),grid=form.querySelector('.question-entry-grid'),progress=form.querySelector('[role=status]'),error=form.querySelector('[role=alert]'),save=form.querySelector('[type=submit]');
  form.querySelector('h2').textContent=sheet.studentName+' · 逐题录分';
  const inputs=sheet.questions.map((q,i)=>{
    const cell=document.createElement('div'),label=document.createElement('label'),number=document.createElement('span'),input=document.createElement('input'),max=document.createElement('span');cell.className='question-entry-cell';
    number.textContent='第 '+(i+1)+' 题';input.type='number';input.min='0';input.max=String(q.maxPoints);input.step='any';input.inputMode='decimal';input.value=q.score??'';input.placeholder='待录分';input.setAttribute('aria-label','第 '+(i+1)+' 题得分');input.dataset.questionId=q.id;max.textContent='/ '+q.maxPoints;label.append(number,input,max);cell.append(label);
    if(q.prompt||q.questionImages?.length){const detail=document.createElement('details'),summary=document.createElement('summary');summary.textContent='查看题目';detail.append(summary);if(q.prompt){const text=document.createElement('p');text.textContent=q.prompt;detail.append(text);}for(const option of q.options||[]){if(option.text){const text=document.createElement('p');text.textContent=option.label+'. '+option.text;detail.append(text);}}for(const file of q.questionImages||[]){const img=document.createElement('img');img.alt='第 '+(i+1)+' 题';img.loading='lazy';img.dataset.src='/api/homework/files/'+encodeURIComponent(file);detail.append(img);}detail.addEventListener('toggle',()=>{if(detail.open)for(const img of detail.querySelectorAll('[data-src]')){img.src=img.dataset.src;delete img.dataset.src;}});cell.append(detail);}
    grid.append(cell);return input;
  });
  const value=input=>input.value===''?null:Number(input.value),changes=()=>inputs.flatMap((input,i)=>value(input)!==sheet.questions[i].score?[{questionId:sheet.questions[i].id,score:value(input)}]:[]);
  const update=()=>{const count=inputs.filter(i=>i.value!=='').length;progress.textContent='已录 '+count+' / '+inputs.length+' 题'+(count<inputs.length?' · 留空的题目仍待录分'+(sheet.questionEntryPending&&sheet.total!==null?'，录齐后按逐题成绩更新原总分 '+sheet.total:''):'');save.disabled=!changes().length;};
  inputs.forEach(input=>input.oninput=update);update();let busy=false;
  dialog.close=()=>{dialog.remove();if(trigger?.isConnected)trigger.focus({preventScroll:true});};
  const close=()=>{if(!busy)dialog.close();};form.querySelector('[data-cancel]').onclick=close;
  form.onsubmit=async e=>{e.preventDefault();if(busy||!form.reportValidity())return;const entries=changes();if(!entries.length)return;busy=true;error.textContent='';const controls=[...form.querySelectorAll('input,button')];controls.forEach(c=>c.disabled=true);
    try{await api(path,{method:'PATCH',body:{submissionId:sheet.submissionId,revision:sheet.revision,questionVersion:sheet.questionVersion,entries}});busy=false;dialog.close();await onSaved?.();}catch(e){if(dialog.isConnected)error.textContent=e.message;else onError?.(e);}finally{busy=false;controls.forEach(c=>c.disabled=false);update();}
  };
  const row=trigger?.closest('.student-submission-row');if(row)row.append(dialog);else trigger?.parentElement?trigger.insertAdjacentElement('afterend',dialog):root.append(dialog);
  (inputs.find(i=>i.value==='')||inputs[0])?.focus({preventScroll:true});return dialog;
}
