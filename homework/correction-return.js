import {fitPhoneSheet} from './phone-layout.js';
import {removeClosedDialog} from './workspace-dialogs.js';
export const returnReasons = [
  {code:'analysis', label:'解析不完整', prompt:'请补上从题目条件到答案的关键推理或计算步骤。'},
  {code:'concept', label:'知识点理解错误', prompt:'请重新核对本题涉及的经济学概念，再用它解释你的答案。'},
  {code:'answer', label:'答案不正确', prompt:'请重读题干，核对最终答案，并说明修改依据。'},
  {code:'off_topic', label:'解析与题目不符', prompt:'请对照本题题号和条件，写出能支持本题答案的分析。'},
  {code:'attachment', label:'附件需重传', prompt:'请重新上传本题的清晰完整图片，确保题号、答案和推导都能看清。'},
];

// Only a return needs a reason. Keeping this in a dialog leaves the paper visible while marking.
export function chooseReturnReason(trigger,{title='退回订正',draft={},onInput}={}){
  const dialog=document.createElement('dialog');
  dialog.className='tw-dialog correction-return-dialog';
  dialog.setAttribute('aria-label',title);
  dialog.innerHTML='<form><h2></h2><label>退回原因<select name="returnCode"><option value="">请选择原因，或填写说明</option></select></label><label>给学生的说明<textarea name="reason" rows="3" maxlength="300" placeholder="已选原因时可留空"></textarea></label><div class="return-actions"><button type="button" data-cancel>取消</button><button type="submit" data-confirm-return>确认退回</button></div></form>';
  const form=dialog.firstElementChild,{returnCode,reason}=form.elements;
  form.querySelector('h2').textContent=title;
  for(const item of returnReasons)returnCode.add(new Option(item.label,item.code));
  returnCode.value=draft.returnCode||'';reason.value=draft.reason||'';
  const value=()=>({returnCode:returnCode.value||undefined,reason:reason.value.trim()});
  form.oninput=()=>{reason.setCustomValidity('');onInput?.(value());};
  // A sibling dialog avoids nesting forms and uses the theme of the calling surface.
  trigger.closest('form').after(dialog);
  return new Promise(resolve=>{
    let result=null;
    const cancel=()=>dialog.close();
    window.addEventListener('hashchange',cancel,{once:true});
    dialog.addEventListener('close',()=>{
      window.removeEventListener('hashchange',cancel);removeClosedDialog(dialog);if(trigger.isConnected)trigger.focus({preventScroll:true});resolve(result);
    },{once:true});
    form.querySelector('[data-cancel]').onclick=cancel;
    form.onsubmit=e=>{
      e.preventDefault();
      if(!returnCode.value&&!reason.value.trim()){reason.setCustomValidity('请选择退回原因，或填写给学生的说明。');reason.reportValidity();return;}
      result=value();dialog.close();
    };
    dialog.showModal();fitPhoneSheet(dialog);
  });
}
