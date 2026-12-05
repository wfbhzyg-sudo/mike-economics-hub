import {removeClosedDialog} from './workspace-controls.js';
import {splitChoiceCorrection} from './choice-correction.js';

const labels={recorded:'已提交',passed:'订正通过',manual:'待教师核对',revise:'需补充',queued:'待验收'};
const date=new Intl.DateTimeFormat('zh-CN',{dateStyle:'medium',timeStyle:'short'});
function el(tag,text) {
  const node=document.createElement(tag);
  if(text)node.textContent=text;
  return node;
}
async function read(path, signal) {
  const res=await fetch('/api/homework/'+path,{credentials:'same-origin',signal});
  if(!res.ok)throw Error(res.status===403?'没有查看这份订正的权限。':'加载失败，请重试。');
  return res.json();
}

export function openCorrectionEvidence(trigger) {
  const d=trigger.dataset,dialog=el('dialog'),head=el('header'),close=el('button','关闭'),body=el('section');
  const controller=new AbortController();
  const title=el('h2','学生订正原文');
  head.append(title,close);close.type='button';close.onclick=()=>dialog.close();
  dialog.setAttribute('aria-label',title.textContent);dialog.className='correction-reader';
  dialog.append(head,body);body.setAttribute('aria-live','polite');
  document.body.append(dialog);dialog.showModal();
  dialog.onclose=()=>{controller.abort();removeClosedDialog(dialog);if(trigger.isConnected)trigger.focus({preventScroll:true});};
  dialog.onclick=e=>{if(e.target===dialog && (e.clientX<dialog.getBoundingClientRect().left || e.clientX>dialog.getBoundingClientRect().right || e.clientY<dialog.getBoundingClientRect().top || e.clientY>dialog.getBoundingClientRect().bottom))dialog.close();};
  async function load(){
    body.replaceChildren(el('p','正在读取订正…'));
    try{
      const params=new URLSearchParams({student:d.s,question:d.q,submission:d.submission||''});
      const {items}=await read('correction-reviews/'+encodeURIComponent(d.a)+'?'+params,controller.signal);
      if(!dialog.open)return;
      body.replaceChildren();
      if(!items.length)body.append(el('p','这道题还没有已提交的订正原文。'));
      for(const [index,item] of items.entries()){
        const block=el('article'),meta=el('div'),at=Date.parse(item.submittedAt);
        meta.className='cr-read-meta';
        meta.append(el('strong','第 '+(items.length-index)+' 次提交'),el('span',labels[item.status]||'已提交'));
        if(Number.isFinite(at))meta.append(el('time',date.format(at)));
        block.append(meta);
        if(d.submission && !item.submissionId)block.append(el('small','早期记录 · 对应本题，原提交版本未记录'));
        const answer=splitChoiceCorrection(item.text);
        if(answer.choice||item.choice)block.append(el('b','订正选项 '+(answer.choice||item.choice)));
        if(answer.explanation)block.append(el('p',answer.explanation));
        if(!answer.explanation && !answer.choice && !item.choice && !item.files?.length)block.append(el('p','这条历史记录未留存作答原文。'));
        for(const [i,id] of (item.files||[]).entries()){
          const details=el('details'),page=item.pages?.[i],label='订正附件 '+(i+1)+(Number.isInteger(page)?' · 原第 '+page+' 页':'');
          details.append(el('summary',label));block.append(details);
          details.ontoggle=async()=>{
            if(!details.open||details.dataset.loaded)return;
            details.dataset.loaded='1';
            try{
              const path='files/'+encodeURIComponent(id),{file}=await read(path+'?meta=1',controller.signal);
              if(!dialog.open)return;
              const href='/api/homework/'+path,a=el('a','打开'+(file.mime==='application/pdf'?' PDF':'原件'));
              a.href=href;a.target='_blank';a.rel='noopener';details.append(a);
              if(file.mime?.startsWith('image/')){const img=el('img');img.alt=label;img.loading='lazy';img.src=href;details.append(img);}
            }catch{if(dialog.open){delete details.dataset.loaded;details.querySelector('small')?.remove();details.append(el('small','附件未载入，可收起后重试。'));}}
          };
        }
        if(item.feedback)block.append(el('aside','验收反馈 · '+item.feedback));
        body.append(block);
      }
    }catch(err){if(!dialog.open)return;const retry=el('button','重试');retry.onclick=load;body.replaceChildren(el('p',err.message),retry);}
  }
  void load();
}
