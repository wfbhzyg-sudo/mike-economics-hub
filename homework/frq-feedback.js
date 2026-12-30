import {workspaceDialog,removeClosedDialog,enterDialogView} from './workspace-dialogs.js';
import {mountInlineFeedback} from './frq-inline.js';

export function openFrqFeedback({submissionId,questions,initial,api,trigger,grades=[]}){
  if(!questions.length||document.querySelector('.frq-reader-view'))return;
  const parent=trigger?.closest('dialog[open]');
  const root=parent?document.createElement('div'):workspaceDialog('','老师批注');
  root.className='frq-reader-view';
  root.setAttribute('aria-label','老师批注');
  root.innerHTML=`<div class="fa-shell review-studio">
    <div class="fa-head"><button type="button" data-close autofocus>‹ 返回</button>
      <strong>老师批注</strong><select aria-label="选择简答题"></select><span data-score></span></div>
    <div data-review-panes></div><div class="fa-grade" hidden></div>
  </div>`;
  const picker=root.querySelector('select'), grade=root.querySelector('.fa-grade');
  questions.forEach((q,i)=>picker.add(new Option('第 '+(q.number||i+1)+' 题 · '+q.count+' 处',String(q.id))));
  picker.value=String(initial??questions[0].id);
  if(picker.selectedIndex<0)picker.selectedIndex=0;
  picker.disabled=questions.length===1;
  const show=()=>{
    const id=picker.value;
    const row=grades.find(q=>String(q.id)===id);
    root.querySelector('[data-score]').textContent=row?.score!=null&&row.maxPoints!=null?row.score+' / '+row.maxPoints:'';
    const points=(row?.pointResults||[]).map(p=>'('+p.id+') '+p.earned+' / '+p.maxPoints).join('　');
    grade.textContent=[points,row?.feedback].filter(Boolean).join('\n');
    grade.hidden=!grade.textContent;
    grade.scrollTop=0;
    void reader.show(id);
  };
  let leave;
  const onRoute=()=>leave();
  function destroy(){
    window.removeEventListener('hashchange',onRoute);
    reader.destroy();
  }
  const reader=mountInlineFeedback(root.querySelector('[data-review-panes]'),{
    readOnly:true,api,submission:{id:submissionId,rubricSnapshot:questions.map(q=>({...q,type:'short'}))}
  });
  // Both selectors belong to the same stable row, even in the receipt drawer.
  root.querySelector('[data-score]').before(root.querySelector('[data-marks]'));
  root.querySelector('.fa-tools').hidden=true;
  if(parent){
    const scroll=parent.querySelector(':scope > section')?.scrollTop;
    leave=enterDialogView(parent,root,{trigger,onExit(){
      destroy();
      const body=parent.querySelector(':scope > section');
      if(body&&scroll)body.scrollTop=scroll;
    }});
  }else{
    leave=()=>root.close();
    root.onclose=()=>{
      destroy();removeClosedDialog(root);
      if(trigger?.isConnected)trigger.focus({preventScroll:true});
    };
    document.body.append(root);root.showModal();
  }
  window.addEventListener('hashchange',onRoute);
  root.querySelector('[data-close]').onclick=()=>leave();
  picker.onchange=show;show();
}
