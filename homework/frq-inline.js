import {compareDrafts} from './workspace-dialogs.js';
import {mountReviewGallery} from './review-gallery.js';
import {createPinLayer,attachPinCard} from './frq-pin-layer.js';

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

export function mountInlineFeedback(host,{submission:s,initialFeedback,userId,api,onChange=()=>{},readOnly=false}){
  let pending=new Map((s.feedbackDrafts||[]).map(ref=>[ref.id,ref]));
  let drafts=new Map(),loads=new Map(),questions=(s.rubricSnapshot||[]).filter(q=>q.type==='short');
  let prefix='hw-frq-draft:'+userId+':'+s.id+':';
  const panes=new Map(),images=new Map();
  let warmTimer,prepared;
  // Keep a small number of original images, never student attachments.
  function originalImage(file,priority='auto'){
    if(images.has(file.id))return images.get(file.id);
    if(images.size>=4)images.delete(images.keys().next().value);
    const image=new Image();
    image.decoding='async';image.draggable=false;image.alt='原题附件';image.fetchPriority=priority;
    const ready=new Promise((resolve,reject)=>{
      image.onload=()=>resolve(image);
      image.onerror=()=>{
        if(images.get(file.id)===ready)images.delete(file.id);
        reject(Error('图片暂未加载，请重试'));
      };
    });
    images.set(file.id,ready);
    image.src='/api/homework/files/'+encodeURIComponent(file.id);
    return ready;
  }
  function warmNext(){
    clearTimeout(warmTimer);
    const next=questions[questions.findIndex(q=>String(q.id)===current)+1];
    if(readOnly||!next||!host.closest('.review-studio'))return;
    const token=serial;
    warmTimer=setTimeout(async()=>{
      const connection=navigator.connection;
      if(closed||token!==serial||document.hidden||connection?.saveData||['slow-2g','2g','3g'].includes(connection?.effectiveType))return;
      try{
        const id=String(next.id);
        if(drafts.has(id)||loads.has(id))return;
        // Warming is read-only. Do not recover, save or mark a draft as seen.
        const request=api('submissions/'+encodeURIComponent(s.id)+'/frq-feedback/'+encodeURIComponent(id));
        prepared={id,request};
        const data=await request;
        if(closed||token!==serial)return;
        const file=data.documents.question?.files?.[0];
        if(file?.mime?.startsWith('image/')&&file.size>0&&file.size<=1024*1024)await originalImage(file,'low');
      }catch{if(token===serial)prepared=null;}
    },400);
  }
  let preferGuide=false,current=null,mode='view',selected='',removed=null,serial=0,closed=false,locked=false;
  host.classList.add('frq-feedback','frq-inline');
  host.innerHTML=`<div class="fa-tools">
    ${readOnly?'':'<div role="group" aria-label="批注工具"><button type="button" data-mode="view">浏览</button><button type="button" data-mode="good">✓ 正确</button><button type="button" data-mode="bad">× 有误</button></div>'}
    <select data-marks aria-label="本题批注"></select>
    <button type="button" data-undo hidden>撤销删除</button>
  </div><div class="fi-compare"></div>
  <div class="fi-sync"><span role="status"></span><button type="button" data-retry hidden>重试</button><button type="button" data-resolve hidden>载入服务器草稿</button></div>
  <section class="fi-notes" popover="manual" role="group" aria-label="位置批注" hidden>
    <div class="fi-note-head"><strong></strong><button type="button" aria-label="收起批注" data-dismiss>×</button></div>
    ${readOnly?'<p data-comment></p>':'<textarea aria-label="本处评语" maxlength="600" rows="3" placeholder="写评语（可选）"></textarea><div class="fi-note-actions"><button type="button" data-remove>删除</button><span role="status"></span><button type="button" data-save>保存</button></div>'}
  </section>`;
  const $=sel=>host.querySelector(sel),all=sel=>[...host.querySelectorAll(sel)];
  const input=$('textarea'),picker=$('[data-marks]'),status=$('.fi-sync [role=status]');
  const entry=()=>drafts.get(current),draft=()=>entry()?.draft;
  const readBackup=id=>{try{return JSON.parse(sessionStorage.getItem(prefix+id));}catch{return null;}};
  const card=$('.fi-notes');
  const popup=attachPinCard(host,card,focus=>{
    const id=selected;selected='';popup.close();render();
    if(focus)(all('.fa-pin').find(b=>b.dataset.id===id)||picker).focus({preventScroll:true});
  });
  const makeMarker=source=>createPinLayer({getMarks:()=>(draft()?.pins||[]).map((mark,i)=>({mark,n:i+1})).filter(x=>x.mark.source===source),
    mode:()=>locked||readOnly?'view':mode,selected:()=>selected,onPin:id=>void choose(id===selected?'':id,false),onPlace:anchor=>{
      const d=draft();if(!d||locked||readOnly||mode==='view'||d.error?.status===409)return;
      if(d.pins.length>=160){status.textContent='每题最多保存 160 处批注';return;}
      const mark={id:crypto.randomUUID(),kind:mode,source,comment:'',...anchor};selected=mark.id;removed=null;
      d.set([...d.pins,mark]);render();popup.open(selected,true);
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
    const batch=drafts,inflight=loads,key=prefix+id;
    const warmed=prepared?.id===id?prepared.request:null;
    if(warmed)prepared=null;
    const promise=(async()=>{
      const data=initialFeedback?.submissionId===s.id && initialFeedback.question===id
        ? initialFeedback.data : await (warmed||api(url));
      if(closed||batch!==drafts)throw Error('已切换作答');
      if(initialFeedback?.question===id)initialFeedback=null;
      if(readOnly){
        const value={data,draft:{pins:data.marks,dirty:()=>false}};
        drafts.set(id,value);return value;
      }
      const d=createPinDraft({data,backup:readBackup(id),write:body=>api(url,{method:'PUT',body}),
        journal:value=>{try{if(value)sessionStorage.setItem(key,JSON.stringify(value));else sessionStorage.removeItem(key);}catch{}},
        notify:()=>{if(batch===drafts)signal(id,data,d);}});
      const value={data,draft:d};drafts.set(id,value);signal(id,data,d);return value;
    })().finally(()=>inflight.delete(id));
    loads.set(id,promise);return promise;
  }
  function updateStatus(){
    const d=draft();if(!d)return;
    if(readOnly){status.textContent='';return;}
    const failed=d.error?.status===409;
    $('[data-save]').disabled=failed;
    $('[data-remove]').disabled=failed;
    $('.fi-note-actions span').textContent=d.error?'未保存':d.saving?'保存中…':d.dirty()?'待保存':d.unpublished?'教师草稿':'已发布';
    status.textContent=d.error?('未保存 · '+d.error.message):d.saving?'正在保存…':d.dirty()?'待保存':d.unpublished?'草稿已保存 · 仅教师可见':d.pins.length?'已发布':'';
    $('[data-retry]').hidden=!d.error||d.error.status===409;
    $('[data-resolve]').hidden=d.error?.status!==409;input.readOnly=d.error?.status===409;
  }
  function render(){
    const d=draft(),marks=d?.pins||[],m=marks.find(v=>v.id===selected);
    picker.replaceChildren(new Option(marks.length?'本题批注（'+marks.length+'）':'本题暂无批注',''));
    for(const [i,v] of marks.entries())picker.add(new Option((v.kind==='good'?'✓':'×')+' '+(v.source==='answer'?'作答':'原题')+' '+(i+1),v.id));
    picker.value=m?.id||'';picker.disabled=!marks.length;
    if(!m){popup.close();if(input)input.value='';}
    else{
      card.dataset.kind=m.kind;
      $('.fi-note-head strong').textContent=(m.kind==='good'?'✓ 正确':'× 有误')+' · '+(m.source==='answer'?'作答':'原题')+' '+(marks.indexOf(m)+1);
      if(input){if(input.value!==m.comment)input.value=m.comment;}
      else $('[data-comment]').textContent=m.comment||(m.kind==='good'?'老师标记为正确':'老师标记为有误');
    }
    $('[data-undo]').hidden=!removed;
    for(const b of all('[data-mode]')){b.disabled=![...panes.values()].some(p=>p.fileMarker||p.textMarker);b.setAttribute('aria-pressed',String(mode===b.dataset.mode));}
    for(const pane of panes.values()){pane.textMarker?.repaint();pane.fileMarker?.repaint();}
    updateStatus();
  }
  function clearGallery(keepQuestion=false){
    for(const [source,pane] of panes){
      if(keepQuestion&&source==='question')continue;
      pane.reference?.exitFullscreen();
      pane.gallery?.exitFullscreen();
      pane.textMarker?.clearPage();pane.fileMarker?.clearPage();pane.gallery?.destroy();pane.reference?.destroy();
      pane.section.querySelectorAll('audio').forEach(el=>el.pause());
      pane.section.remove();
      panes.delete(source);
    }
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
        pane.reference=mountReviewGallery(guide,{files:ref.files,selectedPages:ref.selected,continuous:true,label:'参考答案',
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
      if(source==='question'&&panes.has(source))continue;
      const whole=source==='answer' && s.rubricSnapshot.length>1 && !Object.keys(s.responses||{}).length && !Object.keys(s.choices||{}).length;
      const doc=data.documents[source],title=source==='question'?'原题':readOnly?'我的作答':whole?'学生作答 · 整卷':'学生作答';

      const section=document.createElement('section');
      section.className='fi-document';section.dataset.documentSource=source;section.setAttribute('aria-label',title);
      const heading=document.createElement('h3');heading.textContent=title;section.append(heading);
      $('.fi-compare').append(section);
      const pane={section,doc};panes.set(source,pane);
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
      const answerText=source==='answer'||!doc?.files?.length||data.marks.some(m=>m.source===source&&!m.fileId) ? doc?.text : null;
      if(source==='question'&&!doc?.files?.length&&!doc?.text?.trim()){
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
        viewport.setAttribute('aria-label',source==='question'?'原题文字':'学生文字作答');
        const stage=document.createElement('div'),article=document.createElement('article');
        stage.className='fi-text-stage';article.textContent=answerText;stage.append(article);viewport.append(stage);section.append(viewport);
        pane.textMarker=makeMarker(source);pane.textMarker.attachText(stage,article);
      }
      if(doc.files.length){
        const g=document.createElement('div');g.className='rv-gallery';section.append(g);
        pane.fileMarker=makeMarker(source);
        pane.gallery=mountReviewGallery(g,{files:doc.files,label:title+'附件',marker:pane.fileMarker,
          questionSlices:source==='question'&&(data.questionSlices||questions.some(q=>String(q.id)===current&&q.questionImages?.length>1)),
          imageLoader:source==='question'?originalImage:null,
          fullscreen:!!host.closest('.review-studio'),storageKey:'frq-reader:'+s.id+':'+current+':'+data.version+':'+source+':files'});
        if(doc.start?.fileId)pane.gallery.showKey(doc.start.fileId+':'+doc.start.page);
      }
    }
    const pane=panes.get('question');
    if(!readOnly&&!pane.switchView)attachReference(pane.section,pane);
  }
  async function choose(id,jump,focus=true){
    if(locked)return;
    selected=id;const m=draft()?.pins.find(p=>p.id===id);
    if(m&&jump){
      const pane=panes.get(m.source),question=current;
      for(const other of panes.values())if(other!==pane){other.gallery?.exitFullscreen();other.reference?.exitFullscreen();}
      pane?.switchView?.(false);
      if(m.fileId)await pane?.gallery?.showKey(m.fileId+':'+m.page);
      if(closed||selected!==id||current!==question||pane!==panes.get(m.source))return;
      (m.fileId?pane?.fileMarker:pane?.textMarker)?.reveal(id);
    }
    render();
    if(m)popup.open(id,focus);
    else if(focus)picker.focus({preventScroll:true});
  }
  const flushOne=()=>{const d=draft();if(d&&!readOnly)void d.flush().catch(()=>{});};
  // The studio only calls this after all writes for the previous student settle.
  function replaceStudent(submission,first,id){
    const keep=id!=null&&current===String(id)&&first?.submissionId===submission.id&&
      first.question===current&&s.assignmentId===submission.assignmentId&&s.version===submission.version&&
      !questions.find(q=>String(q.id)===current)?.languageTask&&
      equal(panes.get('question')?.doc,first.data.documents.question);
    clearTimeout(warmTimer);
    serial++;prepared=null;current=null;selected='';removed=null;input.value='';
    s=submission;initialFeedback=first;
    prefix='hw-frq-draft:'+userId+':'+s.id+':';
    pending=new Map((s.feedbackDrafts||[]).map(ref=>[ref.id,ref]));
    drafts=new Map();loads=new Map();hadChanges=pending.size>0;
    void show(id,keep);
  }
  async function show(id,keepQuestion=false){
    id=id==null?null:String(id);if(id===current&&entry())return;
    flushOne();const token=++serial;clearGallery(keepQuestion);current=id;selected='';removed=null;if(!keepQuestion)mode='view';status.textContent='';$('[data-retry]').hidden=true;$('[data-resolve]').hidden=true;host.hidden=!id;render();
    if(!id)return;
    status.textContent='正在读取批注…';
    try{const e=await fetchEntry(id);if(token!==serial||closed)return;showDocuments(e.data);render();warmNext();if(readOnly&&e.data.marks.length)void choose(e.data.marks[0].id,true,false);}
    catch(e){if(token===serial&&!closed){status.textContent=e.message;$('[data-retry]').hidden=false;}}
  }
  picker.onchange=()=>void choose(picker.value,true);
  $('[data-dismiss]').onclick=()=>void choose('',false);
  $('[data-retry]').onclick=()=>{if(draft())flushOne();else void show(current);};
  if(readOnly)return {show,destroy(){closed=true;serial++;popup.close();clearGallery();}};
  input.oninput=()=>{const d=draft();if(d)d.set(d.pins.map(p=>p.id===selected?{...p,comment:input.value}:p));};
  // A blur may precede Save or Delete. The draft timer already covers focus changes.
  $('[data-save]').onclick=async()=>{
    const d=draft(),id=selected;
    if(!d||locked||!id)return;
    try{
      await d.flush();
      if(!closed&&d===draft()&&id===selected&&!d.dirty())void choose('',false);
    }catch{if(!closed&&d===draft())updateStatus();}
  };
  $('[data-remove]').onclick=()=>{const d=draft(),i=d.pins.findIndex(p=>p.id===selected);if(i<0)return;removed={i,pin:d.pins[i]};selected='';d.set(d.pins.filter((_,n)=>n!==i));render();flushOne();$('[data-undo]').focus({preventScroll:true});};
  $('[data-undo]').onclick=()=>{if(!removed)return;const d=draft(),next=[...d.pins];next.splice(removed.i,0,removed.pin);selected=removed.pin.id;removed=null;d.set(next);void choose(selected,true);};
  for(const b of all('[data-mode]'))b.onclick=()=>{mode=b.dataset.mode;render();};
  $('[data-resolve]').onclick=async()=>{
    const id=current,local=entry();if(!local)return;
    const url='submissions/'+encodeURIComponent(s.id)+'/frq-feedback/'+encodeURIComponent(id);
    try{
      const remote=await api(url);if(current!==id||closed||local!==entry())return;
      const format=marks=>marks.map((m,i)=>(i+1)+'. '+(m.kind==='good'?'✓':'×')+' '+(m.source==='answer'?'作答':'原题')+' '+(m.comment||'')).join('\n')||'暂无批注';
      const choice=await compareDrafts({title:'多设备批注版本冲突',local:format(local.draft.pins),remote:(remote.savedAt?new Date(remote.savedAt).toLocaleString()+'\n':'')+format(remote.marks),allowLocal:remote.version===local.data.version});
      if(!choice||closed||current!==id||local!==entry())return;
      if(choice==='local')await api(url,{method:'PUT',body:{action:'save',version:remote.version,revision:remote.revision,pins:local.draft.pins,mutation:crypto.randomUUID()}});
      if(closed||local!==entry())return;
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
  return {show,replaceStudent,flush,dirty,hasChanges:()=>dirty()||pending.size>0,lock(v){locked=v;host.inert=v;},
    destroy(){closed=true;serial++;popup.close();clearTimeout(warmTimer);images.clear();clearGallery();window.removeEventListener('online',online);window.removeEventListener('beforeunload',unload);for(const e of drafts.values())void e.draft.flush().catch(()=>{});}};
}
