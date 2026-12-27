import {compareDrafts} from './workspace-dialogs.js';
import {mountReviewGallery} from './review-gallery.js';
import {createPinLayer} from './frq-pin-layer.js';

const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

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
  const panes=new Map();
  let preferGuide=false,current=null,mode='view',selected='',removed=null,serial=0,closed=false,locked=false;
  host.classList.add('frq-feedback','frq-inline');
  host.innerHTML='<div class="fa-tools"><div role="group" aria-label="批注工具"><button type="button" data-mode="view">浏览</button><button type="button" data-mode="good">✓ 正确</button><button type="button" data-mode="bad">× 有误</button></div></div><div class="fi-compare"></div><div class="fi-notes"><select aria-label="本题批注"></select><textarea aria-label="本处评语" maxlength="600" rows="1" placeholder="写评语（可选）" hidden></textarea><button type="button" data-remove hidden>移除</button><button type="button" data-undo hidden>撤销移除</button><span role="status"></span><button type="button" data-retry hidden>重试</button><button type="button" data-resolve hidden>载入服务器草稿</button></div>';
  const $=sel=>host.querySelector(sel),all=sel=>[...host.querySelectorAll(sel)];
  const input=$('textarea'),picker=$('select'),status=$('[role=status]');
  const entry=()=>drafts.get(current),draft=()=>entry()?.draft;
  const readBackup=id=>{try{return JSON.parse(sessionStorage.getItem(prefix+id));}catch{return null;}};
  const makeMarker=source=>createPinLayer({getMarks:()=>(draft()?.pins||[]).map((mark,i)=>({mark,n:i+1})).filter(x=>x.mark.source===source),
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
    for(const b of all('[data-mode]')){b.disabled=![...panes.values()].some(p=>p.fileMarker||p.textMarker);b.setAttribute('aria-pressed',String(mode===b.dataset.mode));}
    for(const pane of panes.values()){pane.textMarker?.repaint();pane.fileMarker?.repaint();}
    updateStatus();
  }
  function clearGallery(){
    for(const pane of panes.values()){
      pane.reference?.exitFullscreen();
      pane.gallery?.exitFullscreen();
      pane.textMarker?.clearPage();pane.fileMarker?.clearPage();pane.gallery?.destroy();pane.reference?.destroy();
    }
    panes.clear();
    $('.fi-compare').replaceChildren();
  }
  function attachReference(section,pane){
    const id=current;
    const heading=section.querySelector('h3');
    heading.className='fi-tabs';
    heading.innerHTML='<button type="button" data-fi-view="question">原题</button><button type="button" data-fi-view="reference">参考答案</button>';
    const originals=[...section.children].filter(el=>el!==heading);
    const guide=document.createElement('div');
    guide.className='rv-gallery fi-guide';
    section.append(guide);
    let requested=false;
    async function load(){
      if(requested||pane.reference||closed||!section.isConnected)return;
      requested=true;
      guide.innerHTML='<p role="status">正在打开答案原件…</p>';
      try{
        const ref=await api('submissions/'+encodeURIComponent(s.id)+'/frq-reference/'+encodeURIComponent(id));
        if(closed||!section.isConnected||panes.get('question')!==pane)return;
        if(!ref.files?.length){
          guide.innerHTML='<p role="status">本题未关联答案原件</p>';
          return;
        }
        if(ref.scope==='paper')heading.insertAdjacentHTML('beforeend','<small>整卷</small>');
        pane.reference=mountReviewGallery(guide,{files:ref.files,selectedPages:ref.selected,label:'参考答案',
          fullscreen:!!host.closest('.review-studio'),storageKey:'frq-guide:'+s.id+':'+id+':'+dataKey(ref)});
      }catch{
        guide.innerHTML='<p role="status">答案原件读取失败 <button type="button">重试</button></p>';
        requested=false;
        guide.querySelector('button').onclick=load;
      }
    }
    function dataKey(ref){return ref.files.map(f=>f.id).join(':');}
    const tabs=heading.querySelectorAll('button');
    pane.switchView=show=>{
      preferGuide=show;
      if(heading.dataset.guide===String(show))return;
      pane.gallery?.exitFullscreen();
      pane.reference?.exitFullscreen();
      for(const el of originals)el.hidden=show;
      guide.hidden=!show;
      heading.dataset.guide=String(show);
      for(const b of tabs)b.setAttribute('aria-pressed',String((b.dataset.fiView==='reference')===show));
      if(show)void load();
    };
    for(const b of tabs)b.onclick=()=>pane.switchView(b.dataset.fiView==='reference');
    pane.switchView(preferGuide);
  }
  function showDocuments(data){
    for(const source of ['question','answer']){
      const whole=source==='answer' && s.rubricSnapshot.length>1 && !Object.keys(s.responses||{}).length && !Object.keys(s.choices||{}).length;
      const doc=data.documents[source],title=source==='question'?'原题':whole?'学生作答 · 整卷':'学生作答';

      const section=document.createElement('section');
      section.className='fi-document';section.dataset.documentSource=source;section.setAttribute('aria-label',title);
      const heading=document.createElement('h3');heading.textContent=title;section.append(heading);
      $('.fi-compare').append(section);
      const pane={};panes.set(source,pane);
      const task=questions.find(q=>String(q.id)===current)?.languageTask;
      if(source==='question'&&task?.track){
        const prompt=document.createElement('audio');
        prompt.controls=true;prompt.preload='none';prompt.style.cssText='width:100%;height:38px;flex:none';
        prompt.setAttribute('aria-label','题目原声');
        prompt.src='/api/homework/submissions/'+encodeURIComponent(s.id)+'/voice/'+encodeURIComponent(current)+'/prompt';
        section.append(prompt);
      }
      if(source==='answer'&&s.spoken?.[current]){
        heading.textContent='口语作答 '+Object.keys(s.spoken[current]).length+' / '+task.windows.length;
        const list=document.createElement('div');
        list.className='rv-viewport fi-text';
        for(const n of Object.keys(s.spoken[current]).sort()){
          const row=document.createElement('p'),player=document.createElement('audio');
          row.textContent='第 '+(Number(n)+1)+' 段';
          player.controls=true;player.preload='none';player.style.width='100%';
          player.src='/api/homework/submissions/'+encodeURIComponent(s.id)+'/voice/'+encodeURIComponent(current)+'/'+n;
          row.append(player);list.append(row);
        }
        section.append(list);continue;
      }
      // The image/PDF is authoritative when present. For text-only questions,
      // keep the submitted version, never the current bank question.
      const answerText=source==='answer' ? doc?.text : null;
      if(source==='question'&&!doc?.files?.length){
        const text=doc?.text?.trim()?doc.text:questions.find(q=>String(q.id)===current)?.prompt;
        if(text?.trim()){
          const prompt=document.createElement('div');
          prompt.className='fi-prompt';prompt.tabIndex=0;
          prompt.setAttribute('aria-label','原题文字');prompt.textContent=text;
          section.append(prompt);continue;
        }
      }
      if(!doc?.files?.length&&!answerText?.trim()){
        const empty=document.createElement('p');
        if(source==='question')empty.textContent='本题没有原题图片';
        else if(s.responses?.[current]?.audioClips?.length)empty.textContent='已提交语音作答，请在本题评分栏播放。';
        else empty.textContent='未提交本题作答';
        section.append(empty);continue;
      }
      if(answerText?.trim()){
        const viewport=document.createElement('div');viewport.className='rv-viewport fi-text';viewport.tabIndex=0;
        viewport.setAttribute('aria-label','学生文字作答');
        const stage=document.createElement('div'),article=document.createElement('article');
        stage.className='fi-text-stage';article.textContent=answerText;stage.append(article);viewport.append(stage);section.append(viewport);
        pane.textMarker=makeMarker(source);pane.textMarker.attachText(stage,article);
      }
      if(doc.files.length){
        const g=document.createElement('div');g.className='rv-gallery';section.append(g);
        pane.fileMarker=makeMarker(source);
        pane.gallery=mountReviewGallery(g,{files:doc.files,label:title+'附件',marker:pane.fileMarker,
          fullscreen:!!host.closest('.review-studio'),storageKey:'frq-reader:'+s.id+':'+current+':'+data.version+':'+source+':files'});
        if(doc.start?.fileId)pane.gallery.showKey(doc.start.fileId+':'+doc.start.page);
      }
    }
    attachReference($('[data-document-source=question]'),panes.get('question'));
  }
  async function choose(id,jump){
    selected=id;const m=draft()?.pins.find(p=>p.id===id);
    if(m&&jump){
      const pane=panes.get(m.source),question=current;
      pane?.switchView?.(false);
      if(m.fileId)await pane?.gallery?.showKey(m.fileId+':'+m.page);
      if(selected!==id||current!==question)return;
      (m.fileId?pane?.fileMarker:pane?.textMarker)?.reveal(id);
    }
    render();
  }
  const flushOne=()=>{const d=draft();if(d)void d.flush().catch(()=>{});};
  async function show(id){
    id=id==null?null:String(id);if(id===current&&entry())return;
    flushOne();const token=++serial;clearGallery();current=id;selected='';removed=null;mode='view';status.textContent='';$('[data-retry]').hidden=true;$('[data-resolve]').hidden=true;host.hidden=!id;render();
    if(!id)return;
    status.textContent='正在读取批注…';
    try{const e=await fetchEntry(id);if(token!==serial||closed)return;showDocuments(e.data);render();}
    catch(e){if(token===serial&&!closed){status.textContent=e.message;$('[data-retry]').hidden=false;}}
  }
  picker.onchange=()=>void choose(picker.value,true);
  input.oninput=()=>{const d=draft();if(d)d.set(d.pins.map(p=>p.id===selected?{...p,comment:input.value}:p));};
  input.onblur=flushOne;
  $('[data-remove]').onclick=()=>{const d=draft(),i=d.pins.findIndex(p=>p.id===selected);if(i<0)return;removed={i,pin:d.pins[i]};selected='';d.set(d.pins.filter((_,n)=>n!==i));render();};
  $('[data-undo]').onclick=()=>{if(!removed)return;const d=draft(),next=[...d.pins];next.splice(removed.i,0,removed.pin);selected=removed.pin.id;removed=null;d.set(next);render();};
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
