import {removeClosedDialog} from './workspace-controls.js';
import {mountReviewGallery} from './review-gallery.js';
import {createPinLayer} from './frq-pin-layer.js';
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const label=key=>key==='answer'?'学生作答':'原题';
const sign=k=>k==='good'?'✓':'×';
const has=d=>d&&(d.files.length||d.text);
const keyOf=m=>m.fileId?m.fileId+':'+m.page:'text';

export function openFrqFeedback({submissionId,questions,initial,api,trigger}){
  if(!questions.length||document.querySelector('dialog.frq-feedback'))return;
  let question=String(initial??questions[0].id),source='answer',state=null,marks=[],selected='',request=0,gallery=null;
  const dialog=document.createElement('dialog');dialog.className='frq-feedback';dialog.setAttribute('aria-label','逐题批注');
  dialog.innerHTML='<div class="fa-shell review-studio"><header class="fa-head"><strong>简答题批注</strong><select aria-label="选择简答题">'+questions.map((q,i)=>'<option value="'+h(q.id)+'">第 '+h(q.number??i+1)+' 题</option>').join('')+'</select><button type="button" data-close>关闭</button></header><div class="fa-work"><section class="fa-main"><nav class="fa-tools" aria-label="批注工具"><div><button data-source="answer">学生作答</button><button data-source="question">原题</button></div><button class="fa-peek" aria-expanded="false">评语</button></nav><div class="fa-view"></div></section><aside class="fa-notes"><header><strong>逐点评语</strong><span class="fa-count"></span><button data-fold>收起</button></header><div class="fa-list"></div></aside></div><div class="fa-status" role="status"></div></div>';
  const $=sel=>dialog.querySelector(sel),all=sel=>[...dialog.querySelectorAll(sel)];
  $('select').value=question;
  const status=$('.fa-status'),panel=$('.fa-notes');
  const message=t=>{status.textContent=t;};
  const marker=createPinLayer({getMarks:()=>marks.map((mark,i)=>({mark,n:i+1})).filter(({mark})=>mark.source===source),
    mode:()=>'view',selected:()=>selected,onPin:id=>void selectMark(id,false),onPlace:()=>{}});
  function showNotes(open){panel.classList.toggle('is-open',open);$('.fa-peek').setAttribute('aria-expanded',String(open));}
  function syncTools(){
    for(const b of all('[data-source]')){b.disabled=!has(state?.documents[b.dataset.source]);b.setAttribute('aria-pressed',String(source===b.dataset.source));}
    $('select').disabled=questions.length===1;
  }
  function locationLabel(m){
    if(!m.fileId)return '文字';
    const files=state?.documents[m.source].files||[],i=files.findIndex(f=>f.id===m.fileId);
    const part=files[i]?.mime?.startsWith('image/')?'图片':'第 '+m.page+' 页';
    return (files.length>1?'附件 '+(i+1)+' · ':'')+part;
  }
  function list(){
    const host=$('.fa-list');
    host.innerHTML=marks.length?marks.map((m,i)=>'<button type="button" data-mark="'+h(m.id)+'" aria-pressed="'+(selected===m.id)+'"><strong data-kind="'+m.kind+'">'+sign(m.kind)+' '+(i+1)+'</strong><small>'+label(m.source)+' · '+locationLabel(m)+'</small><span>'+h(m.comment||'仅标记')+'</span></button>').join(''):'<p>本题暂无批注。</p>';
    $('.fa-count').textContent=marks.length+' 处';marker.repaint();syncTools();
  }
  function mountSource(focusKey){
    marker.clearPage();gallery?.destroy();gallery=null;
    const view=$('.fa-view');view.replaceChildren();
    const d=state.documents[source];if(!has(d)){view.textContent='此处没有可查看的原件。';syncTools();return;}
    const host=document.createElement('div');host.className='rv-gallery';view.append(host);
    gallery=mountReviewGallery(host,{files:d.files,text:d.text,label:label(source),fullscreen:false,marker,
      storageKey:'frq-reader:'+submissionId+':'+question+':'+state.version+':'+source});
    const page=focusKey||(d.start?.fileId?d.start.fileId+':'+d.start.page:null);
    const ready=page?gallery.showKey(page):null;syncTools();return ready;
  }
  async function selectMark(id,jump){
    const m=marks.find(v=>v.id===id);if(!m)return;
    selected=id;showNotes(true);
    if(jump){
      const page=keyOf(m);
      if(source!==m.source){source=m.source;await mountSource(page);}
      else await gallery?.showKey(page);
      if(selected!==id)return;marker.reveal(id);
    }
    list();const item=all('[data-mark]').find(b=>b.dataset.mark===id);
    if(!jump)item?.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  const endpoint=()=> 'submissions/'+encodeURIComponent(submissionId)+'/frq-feedback/'+encodeURIComponent(question);
  async function load(){
    const token=++request;state=null;marks=[];selected='';
    marker.clearPage();gallery?.destroy();gallery=null;$('.fa-view').replaceChildren();list();message('正在读取…');
    try{
      const data=await api(endpoint());if(!dialog.open||token!==request)return;state=data;marks=data.marks;
      source=marks.length?marks[0].source:has(data.documents.answer)?'answer':'question';
      mountSource(marks.length?keyOf(marks[0]):null);list();message('');
    }catch(e){if(dialog.open&&token===request){message(e.message);const retry=document.createElement('button');retry.textContent='重试';retry.onclick=load;status.append(' ',retry);}}
  }
  $('.fa-list').onclick=e=>{const b=e.target.closest('[data-mark]');if(b)void selectMark(b.dataset.mark,true);};
  for(const b of all('[data-source]'))b.onclick=()=>{if(source===b.dataset.source)return;source=b.dataset.source;selected='';mountSource();list();};
  $('select').onchange=e=>{question=e.target.value;showNotes(false);void load();};
  $('.fa-peek').onclick=()=>showNotes(!panel.classList.contains('is-open'));$('[data-fold]').onclick=()=>showNotes(false);
  const close=()=>dialog.close();
  $('[data-close]').onclick=close;dialog.oncancel=e=>{e.preventDefault();close();};
  const onRoute=()=>dialog.close();
  dialog.onclose=()=>{request++;marker.clearPage();gallery?.destroy();window.removeEventListener('hashchange',onRoute);removeClosedDialog(dialog);if(trigger?.isConnected)trigger.focus({preventScroll:true});};
  window.addEventListener('hashchange',onRoute);document.body.append(dialog);dialog.showModal();void load();
}
