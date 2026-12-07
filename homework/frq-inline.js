import {compareDrafts} from './workspace-controls.js';
import {mountReviewGallery} from './review-gallery.js';
import {createPinLayer} from './frq-pin-layer.js';

const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const available=d=>d&&(d.files.length||d.text);

// Keep the exact in-flight mutation for a lost response, separately from any
// newer keystrokes. Journal entries are scoped to teacher, submission and item.
export function createPinDraft({data,backup,write,journal,notify,delay=500}){
  let pins=data.marks,saved=data.marks,revision=data.revision,unpublished=data.unpublished;
  let timer,flight,error=null,packet=null;
  if(backup){
    pins=backup.pins;packet=backup.packet;
    if(backup.version!==data.version||(backup.revision!==revision&&(!packet||data.lastMutation!==packet.mutation)))
      error=Object.assign(Error('其他窗口已修改批注。本页保留了未同步的内容，请核对。'),{status:409});
    else if(packet&&data.lastMutation===packet.mutation)packet=null;
  }
  const dirty=()=>error?.status===409||!!packet||!equal(pins,saved);
  const persist=()=>journal(dirty()?{version:backup&&error?.status===409?backup.version:data.version,revision:error?.status===409&&backup?backup.revision:revision,pins,packet}:null);
  async function flush(){
    clearTimeout(timer);
    if(flight)return flight;
    if(error?.status===409)throw error;
    if(!dirty())return;
    error=null;
    flight=(async()=>{
      while(dirty()){
        packet??={action:'save',version:data.version,revision,pins,mutation:crypto.randomUUID()};
        persist();
        const result=await write(packet);
        saved=packet.pins;packet=null;revision=result.revision;unpublished=result.unpublished;persist();
      }
    })().catch(e=>{error=e;throw e;}).finally(()=>{flight=null;notify();});
    notify();return flight;
  }
  const schedule=()=>{clearTimeout(timer);timer=setTimeout(()=>void flush().catch(()=>{}),delay);};
  if(backup&&dirty()&&!error)schedule();
  return {get pins(){return pins;},get revision(){return revision;},get unpublished(){return unpublished;},get error(){return error;},
    get saving(){return !!flight;},dirty,flush,
    set(next){pins=next;if(error?.status!==409){error=null;schedule();}persist();notify();}};
}

export function mountInlineFeedback(host,{submission:s,initialFeedback,userId,api,onChange=()=>{}}){
  const pending=new Map((s.feedbackDrafts||[]).map(ref=>[ref.id,ref]));
  const drafts=new Map(),loads=new Map(),questions=(s.rubricSnapshot||[]).filter(q=>q.type==='short');
  const prefix='hw-frq-draft:'+userId+':'+s.id+':';
  let current=null,source='answer',mode='view',selected='',removed=null,gallery=null,serial=0,closed=false,locked=false;
  host.classList.add('frq-feedback','frq-inline');
  host.innerHTML='<div class="fa-tools"><div role="group" aria-label="批注原件"><button type="button" data-source="answer">学生作答</button><button type="button" data-source="question">原题</button></div><div role="group" aria-label="批注工具"><button type="button" data-mode="view">浏览</button><button type="button" data-mode="good">✓ 正确</button><button type="button" data-mode="bad">× 有误</button></div></div><div class="fa-view"><div class="rv-gallery"></div></div><div class="fi-notes"><select aria-label="本题批注"></select><textarea aria-label="本处评语" maxlength="600" rows="1" placeholder="写评语（可选）" hidden></textarea><button type="button" data-remove hidden>移除</button><button type="button" data-undo hidden>撤销移除</button><span role="status"></span><button type="button" data-retry hidden>重试</button><button type="button" data-resolve hidden>载入服务器草稿</button></div>';
  const $=sel=>host.querySelector(sel),all=sel=>[...host.querySelectorAll(sel)];
  const input=$('textarea'),picker=$('select'),status=$('[role=status]');
  const entry=()=>drafts.get(current),draft=()=>entry()?.draft;
  const readBackup=id=>{try{return JSON.parse(sessionStorage.getItem(prefix+id));}catch{return null;}};
  const marker=createPinLayer({getMarks:()=>(draft()?.pins||[]).map((mark,i)=>({mark,n:i+1})).filter(x=>x.mark.source===source),
    mode:()=>locked?'view':mode,selected:()=>selected,onPin:id=>choose(id,false),onPlace:anchor=>{
      const d=draft();if(!d||locked||mode==='view'||d.error?.status===409)return;
      const mark={id:crypto.randomUUID(),kind:mode,source,comment:'',...anchor};selected=mark.id;removed=null;
      d.set([...d.pins,mark]);render();input.focus({preventScroll:true});
    }});
  let hadChanges=pending.size>0;
  function signal(id,data,d){
    if(d.unpublished)pending.set(id,{id,version:data.version,revision:d.revision});else pending.delete(id);
    if(!closed){
      if(id===current)updateStatus();
      const changed=dirty()||pending.size>0;
      if(changed!==hadChanges){hadChanges=changed;onChange();}
    }
  }
  async function fetchEntry(id){
    if(drafts.has(id))return drafts.get(id);
    if(loads.has(id))return loads.get(id);
    const url='submissions/'+encodeURIComponent(s.id)+'/frq-feedback/'+encodeURIComponent(id);
    const promise=(async()=>{
      const data=initialFeedback?.submissionId===s.id && initialFeedback.question===id
        ? initialFeedback.data : await api(url);
      if(initialFeedback?.question===id)initialFeedback=null;
      const d=createPinDraft({data,backup:readBackup(id),write:body=>api(url,{method:'PUT',body}),
        journal:value=>{try{if(value)sessionStorage.setItem(prefix+id,JSON.stringify(value));else sessionStorage.removeItem(prefix+id);}catch{}},
        notify:()=>signal(id,data,d)});
      const value={data,draft:d};drafts.set(id,value);signal(id,data,d);return value;
    })().finally(()=>loads.delete(id));
    loads.set(id,promise);return promise;
  }
  function updateStatus(){
    const d=draft();if(!d)return;
    status.textContent=d.error?('未保存 · '+d.error.message):d.saving?'正在保存…':d.dirty()?'待保存':d.unpublished?'草稿已保存 · 仅教师可见':d.pins.length?'已发布':'';
    $('[data-retry]').hidden=!d.error||d.error.status===409;
    $('[data-resolve]').hidden=d.error?.status!==409;input.readOnly=d.error?.status===409;
  }
  function render(){
    const d=draft(),marks=d?.pins||[],m=marks.find(v=>v.id===selected);
    picker.replaceChildren(new Option(marks.length?'本题批注（'+marks.length+'）':'本题暂无批注',''));
    for(const [i,v] of marks.entries())picker.add(new Option((v.kind==='good'?'✓':'×')+' '+(i+1)+' · '+(v.source==='answer'?'作答':'原题'),v.id));
    picker.value=m?.id||'';picker.disabled=!marks.length;
    input.hidden=!m;if(m&&input.value!==m.comment)input.value=m.comment;
    $('[data-remove]').hidden=!m;$('[data-undo]').hidden=!removed;
    for(const b of all('[data-source]')){b.disabled=!available(entry()?.data.documents[b.dataset.source]);b.setAttribute('aria-pressed',String(source===b.dataset.source));}
    for(const b of all('[data-mode]')){b.disabled=!available(entry()?.data.documents[source]);b.setAttribute('aria-pressed',String(mode===b.dataset.mode));}
    marker.repaint();updateStatus();
  }
  function clearGallery(){marker.clearPage();gallery?.destroy();gallery=null;const g=document.createElement('div');g.className='rv-gallery';$('.fa-view').replaceChildren(g);}
  function showSource(key){
    clearGallery();const doc=entry().data.documents[source],g=$('.rv-gallery');
    if(!available(doc)){g.textContent='暂无原件';return;}
    gallery=mountReviewGallery(g,{fullscreen:!!host.closest('.review-studio'),files:doc.files,text:doc.text,label:source==='answer'?'学生作答':'原题',marker,
      storageKey:'frq-reader:'+s.id+':'+current+':'+entry().data.version+':'+source});
    const page=key||(doc.start?.fileId?doc.start.fileId+':'+doc.start.page:null);
    return page?gallery.showKey(page):null;
  }
  async function choose(id,jump){
    selected=id;const m=draft()?.pins.find(p=>p.id===id);
    if(m&&jump){
      const key=m.fileId?m.fileId+':'+m.page:'text';
      if(source!==m.source){source=m.source;await showSource(key);}else await gallery?.showKey(key);
      if(selected!==id)return;marker.reveal(id);
    }
    render();
  }
  const flushOne=()=>{const d=draft();if(d)void d.flush().catch(()=>{});};
  async function show(id){
    id=id==null?null:String(id);if(id===current&&entry())return;
    flushOne();const token=++serial;clearGallery();current=id;selected='';removed=null;mode='view';status.textContent='';$('[data-retry]').hidden=true;$('[data-resolve]').hidden=true;host.hidden=!id;render();
    if(!id)return;
    status.textContent='正在读取批注…';
    try{const e=await fetchEntry(id);if(token!==serial||closed)return;source=available(e.data.documents.answer)?'answer':'question';showSource();render();}
    catch(e){if(token===serial&&!closed){status.textContent=e.message;$('[data-retry]').hidden=false;}}
  }
  picker.onchange=()=>void choose(picker.value,true);
  input.oninput=()=>{const d=draft();if(d)d.set(d.pins.map(p=>p.id===selected?{...p,comment:input.value}:p));};
  input.onblur=flushOne;
  $('[data-remove]').onclick=()=>{const d=draft(),i=d.pins.findIndex(p=>p.id===selected);if(i<0)return;removed={i,pin:d.pins[i]};selected='';d.set(d.pins.filter((_,n)=>n!==i));render();};
  $('[data-undo]').onclick=()=>{if(!removed)return;const d=draft(),next=[...d.pins];next.splice(removed.i,0,removed.pin);selected=removed.pin.id;removed=null;d.set(next);render();};
  for(const b of all('[data-source]'))b.onclick=()=>{if(source===b.dataset.source)return;source=b.dataset.source;selected='';showSource();render();};
  for(const b of all('[data-mode]'))b.onclick=()=>{mode=b.dataset.mode;render();};
  $('[data-retry]').onclick=()=>{if(draft())flushOne();else void show(current);};
  $('[data-resolve]').onclick=async()=>{
    const id=current,local=entry();if(!local)return;
    const url='submissions/'+encodeURIComponent(s.id)+'/frq-feedback/'+encodeURIComponent(id);
    try{
      const remote=await api(url);if(current!==id||closed)return;
      const format=marks=>marks.map((m,i)=>(i+1)+'. '+(m.kind==='good'?'✓':'×')+' '+(m.source==='answer'?'作答':'原题')+' '+(m.comment||'')).join('\n')||'暂无批注';
      const choice=await compareDrafts({title:'多设备批注版本冲突',local:format(local.draft.pins),remote:(remote.savedAt?new Date(remote.savedAt).toLocaleString()+'\n':'')+format(remote.marks),allowLocal:remote.version===local.data.version});
      if(!choice||closed||current!==id)return;
      if(choice==='local')await api(url,{method:'PUT',body:{action:'save',version:remote.version,revision:remote.revision,pins:local.draft.pins,mutation:crypto.randomUUID()}});
      try{sessionStorage.removeItem(prefix+id);}catch{}
      drafts.delete(id);current=null;await show(id);
    }catch(e){status.textContent='草稿仍保留 · '+e.message;}

  };
  function dirty(){return [...drafts.values()].some(e=>e.draft.dirty());}
  async function flush(){
    await Promise.all(questions.filter(q=>readBackup(String(q.id))).map(q=>fetchEntry(String(q.id))));
    await Promise.all([...drafts.values()].map(e=>e.draft.flush()));
    return [...pending.values()];
  }
  const online=()=>void flush().catch(()=>{});window.addEventListener('online',online);
  const unload=e=>{if(dirty()){e.preventDefault();e.returnValue='';}};window.addEventListener('beforeunload',unload);
  return {show,flush,dirty,hasChanges:()=>dirty()||pending.size>0,lock(v){locked=v;host.inert=v;},
    destroy(){closed=true;serial++;clearGallery();window.removeEventListener('online',online);window.removeEventListener('beforeunload',unload);for(const e of drafts.values())void e.draft.flush().catch(()=>{});}};
}
