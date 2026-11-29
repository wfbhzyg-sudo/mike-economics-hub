import {mountReviewGallery} from './review-gallery.js';
import {createPinLayer} from './frq-pin-layer.js';
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const label=key=>key==='answer'?'学生作答':'原题';
const sign=k=>k==='good'?'✓':'×';
const has=d=>d&&(d.files.length||d.text);
const keyOf=m=>m.fileId?m.fileId+':'+m.page:'text';

export function openFrqFeedback({submissionId,questions,initial,teacher=false,api,trigger}){
  if(!questions.length||document.querySelector('dialog.frq-feedback'))return;
  let question=String(initial??questions[0].id),source='answer',mode='view',state=null,marks=[],selected='',edit=null,request=0,busy=false,gallery=null,mutation=null;
  const dialog=document.createElement('dialog');dialog.className='frq-feedback';dialog.setAttribute('aria-label','逐题批注');
  dialog.innerHTML='<div class="fa-shell review-studio"><header class="fa-head"><strong>简答题批注</strong><select aria-label="选择简答题">'+questions.map((q,i)=>'<option value="'+h(q.id)+'">第 '+h(q.number??i+1)+' 题</option>').join('')+'</select><button type="button" data-close>关闭</button></header><div class="fa-work"><section class="fa-main"><nav class="fa-tools" aria-label="批注工具"><div><button data-source="answer">学生作答</button><button data-source="question">原题</button></div>'+(teacher?'<div><button data-mode="view">浏览</button><button data-mode="good">✓ 正确</button><button data-mode="bad">× 有误</button></div>':'')+'<button class="fa-peek" aria-expanded="false">评语</button></nav><div class="fa-view"></div></section><aside class="fa-notes"><header><strong>逐点评语</strong><span class="fa-count"></span><button data-fold>收起</button></header><div class="fa-list"></div><form class="fa-edit" hidden><label><b></b><textarea maxlength="600" rows="3" placeholder="写给学生的评语（可选）"></textarea></label><div><button type="submit" class="fa-primary">保存批注</button><button type="button" data-cancel>取消</button><button type="button" data-delete>移除</button></div></form>'+(teacher?'<footer><button type="button" data-undo hidden>撤销移除</button><button type="button" class="fa-primary" data-publish>发布本题评语</button></footer>':'')+'</aside></div><div class="fa-status" role="status"></div></div>';
  const $=sel=>dialog.querySelector(sel),all=sel=>[...dialog.querySelectorAll(sel)];
  $('select').value=question;dialog.querySelector('.fa-shell').dataset.teacher=String(teacher);
  const input=$('textarea'),status=$('.fa-status'),panel=$('.fa-notes');
  const message=t=>{status.textContent=t;};
  let removed=null;
  const marker=createPinLayer({getMarks:()=>(edit&&!marks.some(m=>m.id===edit.id)?[...marks,edit]:marks).map((mark,i)=>({mark,n:i+1})).filter(({mark})=>mark.source===source),mode:()=>mode,selected:()=>selected,
    onPin:id=>{if(busy||edit?.id===id||!leaveEdit())return;selectMark(id,false);},
    onPlace:anchor=>{if(!teacher||busy||!state||mode==='view'||!leaveEdit())return;edit={id:crypto.randomUUID(),kind:mode,source,comment:'',...anchor};selected=edit.id;makeEditor();}});
  function showNotes(open){panel.classList.toggle('is-open',open);$('.fa-peek').setAttribute('aria-expanded',String(open));}
  function syncTools(){
    for(const b of all('[data-source]')){b.disabled=busy||!has(state?.documents[b.dataset.source]);b.setAttribute('aria-pressed',String(source===b.dataset.source));}
    for(const b of all('[data-mode]')){b.disabled=busy||!has(state?.documents[source]);b.setAttribute('aria-pressed',String(mode===b.dataset.mode));}
    $('select').disabled=busy||questions.length===1;
    if(teacher){$('[data-publish]').disabled=busy||!!edit||!state?.unpublished;$('[data-undo]').hidden=!removed;$('[data-undo]').disabled=busy||!!edit;}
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
  function leaveEdit(){
    if(edit && input.value!==edit.comment && !confirm('放弃这条尚未保存的评语？'))return false;
    edit=null;$('.fa-edit').hidden=true;syncTools();return true;
  }
  function makeEditor(){
    $('.fa-edit').hidden=false;const i=marks.findIndex(v=>v.id===edit.id);
    $('.fa-edit label b').textContent='第 '+(i<0?marks.length+1:i+1)+' 处 · '+(edit.kind==='good'?'正确':'有误');
    input.value=edit.comment;$('[data-delete]').hidden=i<0;showNotes(true);syncTools();message('');
    marker.repaint();input.focus({preventScroll:true});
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
    if(teacher){edit={...m};makeEditor();}
  }
  const endpoint=()=> 'submissions/'+encodeURIComponent(submissionId)+'/frq-feedback/'+encodeURIComponent(question);
  async function load(){
    const token=++request;state=null;marks=[];removed=null;mode='view';edit=null;selected='';mutation=null;
    $('.fa-edit').hidden=true;marker.clearPage();gallery?.destroy();gallery=null;$('.fa-view').replaceChildren();list();message('正在读取…');
    try{
      const data=await api(endpoint());if(!dialog.open||token!==request)return;state=data;marks=data.marks;
      source=(!teacher&&marks.length)?marks[0].source:has(data.documents.answer)?'answer':'question';
      mountSource(!teacher&&marks.length?keyOf(marks[0]):null);list();message(teacher&&data.unpublished?'草稿已保存，学生尚未看到本次修改。':'');
    }catch(e){if(dialog.open&&token===request){message(e.message);const retry=document.createElement('button');retry.textContent='重试';retry.onclick=load;status.append(' ',retry);}}
  }
  async function save(next,action){
    if(busy||!state)return false;busy=true;syncTools();
    all('.fa-edit button,.fa-head button,.fa-peek').forEach(b=>b.disabled=true);input.readOnly=true;message('正在保存…');
    const payload={action,revision:state.revision,version:state.version,pins:next};
    const signature=JSON.stringify(payload);if(mutation?.signature!==signature)mutation={signature,id:crypto.randomUUID()};
    try{
      const data=await api(endpoint(),{method:'PUT',body:{...payload,mutation:mutation.id}});
      if(!dialog.open)return false;state=data;marks=data.marks;mutation=null;edit=null;$('.fa-edit').hidden=true;
      message(action==='publish'?'评语已发布，学生现在可以查看。':'草稿已保存。');return true;
    }catch(e){message(e.message);return false;}
    finally{busy=false;input.readOnly=false;all('.fa-edit button,.fa-head button,.fa-peek').forEach(b=>b.disabled=false);list();}
  }
  $('.fa-edit').onsubmit=async e=>{e.preventDefault();if(!edit)return;const pin={...edit,comment:input.value.trim()},next=[...marks],i=next.findIndex(v=>v.id===pin.id);if(i<0)next.push(pin);else next[i]=pin;if(await save(next,'save')){removed=null;syncTools();}};
  $('[data-delete]').onclick=async()=>{if(!edit)return;const i=marks.findIndex(v=>v.id===edit.id),saved=marks[i];if(saved&&await save(marks.filter(v=>v.id!==saved.id),'save')){removed={i,saved};selected='';list();}};
  if(teacher){
    $('[data-undo]').onclick=async()=>{if(!removed)return;const next=[...marks];next.splice(removed.i,0,removed.saved);if(await save(next,'save')){removed=null;syncTools();}};
    $('[data-publish]').onclick=async()=>{if(!edit&&await save(marks,'publish')){removed=null;syncTools();}};
  }
  $('[data-cancel]').onclick=()=>{if(leaveEdit()){selected='';list();}};
  $('.fa-list').onclick=e=>{const b=e.target.closest('[data-mark]');if(b&&!busy&&leaveEdit())void selectMark(b.dataset.mark,true);};
  for(const b of all('[data-source]'))b.onclick=()=>{if(source===b.dataset.source||!leaveEdit())return;source=b.dataset.source;selected='';mountSource();list();};
  for(const b of all('[data-mode]'))b.onclick=()=>{if(!leaveEdit())return;mode=b.dataset.mode;selected='';showNotes(false);list();message(mode==='view'?'':'轻点要标记的位置');};
  $('select').onchange=e=>{if(!leaveEdit()){e.target.value=question;return;}question=e.target.value;showNotes(false);void load();};
  $('.fa-peek').onclick=()=>showNotes(!panel.classList.contains('is-open'));$('[data-fold]').onclick=()=>showNotes(false);
  const close=()=>{if(!busy&&leaveEdit())dialog.close();};
  $('[data-close]').onclick=close;dialog.oncancel=e=>{e.preventDefault();close();};
  const onRoute=()=>dialog.close();
  dialog.onclose=()=>{request++;marker.clearPage();gallery?.destroy();window.removeEventListener('hashchange',onRoute);dialog.remove();if(trigger?.isConnected)trigger.focus({preventScroll:true});};
  window.addEventListener('hashchange',onRoute);document.body.append(dialog);dialog.showModal();void load();
}
