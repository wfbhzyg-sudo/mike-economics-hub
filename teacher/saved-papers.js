import {escapeHTML as h} from '../homework/search-text.js';
import {undoToast} from '../homework/workspace-undo.js';

const labels={book:'下载题纸',student:'学生完整卷',sheets:'仅答题纸',settings:'打印设置与预览',teacher:'教师卷（含答案）'};
const names={book:'题纸（无答案）',student:'学生完整卷',sheets:'答题纸',teacher:'教师卷（含答案）'};
const revision=a=>[a.published?'p':'d',a.version||0,a.editRevision||0].join('.');

function dialog(trigger,title,body){
 const d=document.createElement('dialog');
 d.className='saved-paper-dialog';
 d.setAttribute('aria-label',title);
 d.innerHTML='<header><strong>'+h(title)+'</strong><button type="button" aria-label="关闭" data-close>×</button></header>'+body;
 const close=()=>d.close();
 d.querySelector('[data-close]').onclick=close;
 d.addEventListener('click',e=>{if(e.target===d)close();});
 window.addEventListener('hashchange',close,{once:true});
 d.onclose=()=>{
   window.removeEventListener('hashchange',close);
   d.remove();
   if(trigger.isConnected&&!trigger.disabled)trigger.focus({preventScroll:true});
 };
 document.body.append(d);d.showModal();return d;
}
export function confirmPaper(trigger,title,action){
 return new Promise(resolve=>{
   const d=dialog(trigger,title,'<footer><button type="button" data-cancel>取消</button><button type="button" data-ok>'+h(action)+'</button></footer>');
   d.querySelector('[data-cancel]').onclick=()=>d.close();
   d.querySelector('[data-ok]').onclick=()=>d.close('ok');
   d.addEventListener('close',()=>resolve(d.returnValue==='ok'),{once:true});
 });
}
export function paperMenu(trigger,a,{print,archive,edit}){
 const d=dialog(trigger,a.title,'<div class="saved-choices">'+
  (edit?'<button data-edit>编辑草稿</button>':'')+
  ['student','sheets','settings','teacher'].map(k=>'<button data-format="'+k+'">'+labels[k]+'</button>').join('')+
  (archive?'<button data-trash>删除草稿</button>':'')+'</div>');
 d.querySelector('.saved-choices').onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   d.addEventListener('close',()=>{
     if(!trigger.isConnected)return;
     if(b.hasAttribute('data-edit'))edit();
     else if(b.hasAttribute('data-trash'))archive();
     else print(b.dataset.format);
   },{once:true});
   d.close();
 };
}
export async function archiveDraft({trigger,a,post,refresh,dirty=false}){
 if(!await confirmPaper(trigger,'将「'+a.title+'」移入回收站？'+(dirty?'未保存的修改将丢失。':''),'移入回收站'))return;
 if(!trigger.isConnected)return;
 const path='assignments/'+encodeURIComponent(a.id);
 trigger.disabled=true;
 try{
   await post(path+'/archive',{draftOnly:true,editRevision:a.editRevision||0});
   await refresh(true);
   undoToast('已移入回收站',async()=>{await post(path+'/restore',{});await refresh(false);});
 }finally{trigger.disabled=false;}
}

export async function printSaved(a,format,trigger,{csrf,user}){
 const path='/api/homework/library/assembled-papers/'+encodeURIComponent(a.id);
 const rev=revision(a),key='paper-print:'+user.id+':'+a.id;
 let preferences={};
 try{
   const last=JSON.parse(localStorage.getItem(key));
   if(last?.revision===rev)preferences=last.print||{};
 }catch{}
 const request=async options=>{
   const res=await fetch(path,{cache:'no-store',...options});
   if(!res.ok)throw Error((await res.json().catch(()=>({}))).error||'导出失败，请重试');
   return res;
 };
 const fetchPDF=async(print,format,signal)=>{
   const res=await request({method:'POST',signal:AbortSignal.any([signal,AbortSignal.timeout(120000)]),headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},
    body:JSON.stringify({revision:rev,print:{...print,format}})});
   if(!res.headers.get('Content-Type')?.startsWith('application/pdf'))throw Error('请重新登录后再试');
   const blob=await res.blob();
   signal.throwIfAborted();
   try{localStorage.setItem(key,JSON.stringify({revision:rev,print}));}catch{}
   return blob;
 };
 const controller=new AbortController();
 const cancel=()=>controller.abort();
 window.addEventListener('hashchange',cancel,{once:true});
 const host=trigger.closest('dialog');
 host?.addEventListener('close',cancel,{once:true});
 try{
   if(format==='settings'){
     const [{showPrintKit},info]=await Promise.all([import('./print-kit.js'),request({signal:AbortSignal.any([controller.signal,AbortSignal.timeout(25000)])}).then(r=>r.json())]);
     if(info.revision!==rev)throw Error('试卷已更新，请刷新后核对');
     if(!trigger.isConnected||controller.signal.aborted)return;
     showPrintKit({...info,points:{},csrf,trigger,calculator:preferences.calculator||info.calculator,
       saved:{preferences:{minutes:info.minutes,...preferences},fetchPDF}});
   }else{
     const blob=await fetchPDF(preferences,format,controller.signal);
     if(!trigger.isConnected)return;
     const link=document.createElement('a');
     link.href=URL.createObjectURL(blob);
     link.download=a.title.replace(/[\\/:*?"<>|\x00-\x1f]/g,'-').slice(0,80)+'-'+names[format]+'.pdf';
     document.body.append(link);link.click();link.remove();
     setTimeout(()=>URL.revokeObjectURL(link.href),60000);
   }
 }finally{
   window.removeEventListener('hashchange',cancel);
   host?.removeEventListener('close',cancel);
 }
}
