import {paperText} from './paper-text.js';
import {writingTools} from './writing-desk.js';
import {anchorWorkspacePopover, fitPhoneSheet, openWorkspaceDialog, removeClosedDialog} from './workspace-controls.js';
import {shapePoints,touches,sameAnswerSheet,positionedAnswerText} from './ink-geometry.js';
const noteSaves = new Map();
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export async function mountInk(root,{api,put,post,userId,scope,desk=false,existingText='',onAnswerText,onContent,onStatus,background=null,onExport,reference,mountReference,questionLabel,questionChoices,changeQuestion,trigger,aspect=545/755,exportLabel='保存为 PDF 并加入本题答案',exportHint='草稿自动保存，添加后仍需交卷。'}){
 let undo=[],startPoint,sticky=false;
 let disposed=false,note,dirty=false,timer,active=null,redo=[],page=0,tool='pen',color='#132941',mode=background?'hand':'write',version=0,saving=Promise.resolve(),conflict=false,frame;
 const key='mike-ink:'+userId+':'+JSON.stringify(scope),query=new URLSearchParams(scope),stored=()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
 await noteSaves.get(key)?.catch(()=>{});
 note=(await api('library/notes?'+query)).note;note.annotations||=[];if(note.inherited&&desk){dirty=true;delete note.inherited;}const local=stored();let pendingWrite=local?.pendingWrite||'';
 if(local?.dirty){if(desk&&sameAnswerSheet(local,note)){localStorage.removeItem(key);dirty=false;}
 else if(local.revision===note.revision||(desk&&pendingWrite&&pendingWrite===note.deskWriteId)){note={...note,pages:local.pages,text:local.text,annotations:local.annotations||[],answerText:local.answerText,positionedText:local.positionedText};dirty=true}else conflict=true;}
 const popoverId='ink-options-'+crypto.randomUUID();
 root.classList.toggle('writing-ink',desk);
 root.innerHTML=`<div class="ink-tools" role="toolbar" aria-label="书写工具"><button data-mode="hand" aria-label="浏览与移动页面" aria-pressed="${mode==='hand'}">浏览</button><button data-mode="write" data-tool="pen" aria-pressed="${mode==='write'}">笔</button><button data-tool="highlight" aria-pressed="false">高亮</button><button data-mode="text" aria-label="添加文字批注" aria-pressed="false">T 文字</button>${reference||desk?'<button data-tool="eraser">擦除</button>':''}<button data-undo aria-label="撤销笔画">撤销</button><button type="button" popovertarget="${popoverId}">书写选项</button><div id="${popoverId}" class="ui-anchored-popover ink-tool-popover" popover>${reference||desk?'<button data-tool="line">直线</button><button data-tool="arrow">箭头</button><button data-tool="ellipse">圆 / 椭圆</button><button data-sticky>添加便签</button>':''}<label class="ink-color">颜色<select aria-label="画笔颜色"><option value="#132941">墨蓝</option><option value="#8a4438">赭红</option><option value="#33664f">深绿</option><option value="#e9c74b">黄色</option></select></label><button data-redo>重做笔画</button><button data-save>重试保存</button><button data-page-note>本页笔记</button></div><span role="status" data-status></span></div><div class="ink-conflict" ${conflict?'':'hidden'} role="alert">另一台设备也修改了这页。请选择接下来要用的草稿。<button data-local>下载本机备份</button><button data-cloud>使用云端版本</button><button data-keep-local>保留本机版本</button></div><div class="ink-scroll"><div class="ink-sheet" style="aspect-ratio:${aspect}">${background?'<canvas class="ink-background" aria-label="教材原页"></canvas>':''}<canvas class="ink-canvas" aria-label="手写区域" tabindex="0"></canvas><div class="ink-text-layer"></div></div></div>${!background?'<div class="ink-pages"><button data-prev>上一页</button><span data-page></span><button data-next>下一页</button><button data-add>添加答题页</button></div>':''}<label class="ink-note" ${note.text?'':'hidden'}>${background?'本页笔记':'作答备忘（仅自己可见）'}<textarea rows="2" placeholder="记录疑问或复习要点…">${h(note.text)}</textarea></label>${onExport?`<div class="ink-footer"><button class="primary" data-export>${h(exportLabel)}</button><span>${h(exportHint)}</span></div>`:''}<section class="ink-text-editor" hidden aria-label="文字批注编辑"><header><strong>文字批注</strong><button data-text-done>完成</button></header><textarea data-annotation-text rows="3" maxlength="3000" placeholder="写下你的疑问、推导或复习重点…" aria-label="批注文字"></textarea><div><button data-text-delete>删除此批注</button><span>文字随页面保存 · 点击页面可新增</span></div></section><p class="ink-error" role="alert"></p>`;
 if(desk){writingTools(root.querySelector('.ink-tools'));root.querySelector('.ink-text-editor').remove();}
 root.querySelectorAll('button').forEach(b=>b.type='button');
 const $=s=>root.querySelector(s),canvas=$('.ink-canvas'),ctx=canvas.getContext('2d'),sheet=$('.ink-sheet');let width=0,height=0;
 canvas.style.touchAction=mode==='write'?'none':'pan-x pan-y';canvas.style.pointerEvents=mode==='hand'?'none':'auto';
 if(background)await background($('.ink-background'));
 const popup=$('.ink-tool-popover');
 anchorWorkspacePopover($('[popovertarget]'),popup);
 const closeOptions=()=>{if(popup.matches(':popover-open'))popup.hidePopover();};
 const fullscreenButton=document.createElement('button');
 fullscreenButton.type='button';fullscreenButton.dataset.openInkFullscreen='';fullscreenButton.textContent='全屏手写';
 if(!desk)$('.ink-tools').append(fullscreenButton);
 let fullscreen,origin,previousOverflow,reader;
 function restoreInk(){
   if(!fullscreen)return;
   const dialog=fullscreen;reader?.destroy();reader=null;
   fullscreen=null;
   if(dialog.open)dialog.close();
   if(origin?.isConnected)origin.replaceWith(root);
   document.documentElement.style.overflow=previousOverflow;
   document.body.classList.remove('ink-fullscreen-open');
   removeClosedDialog(dialog);
   (trigger||fullscreenButton).focus({preventScroll:true});
   if(!disposed)schedule();
 }
 fullscreenButton.onclick=()=>{
   if(fullscreen||disposed)return;
   origin=document.createComment('ink-position');
   root.before(origin);
   fullscreen=document.createElement('dialog');
   fullscreen.className='ink-fullscreen';fullscreen.setAttribute('aria-label','全屏手写');
   fullscreen.innerHTML='<header><strong>全屏手写</strong><button type="button" autofocus>返回作答</button></header>';
   if(reference){
     fullscreen.classList.add('frq-studio');fullscreen.dataset.pane='write';
     const heading=fullscreen.querySelector('strong');heading.textContent=questionLabel+' · 手写作答';
     if(questionChoices?.length>1){
       const select=document.createElement('select');select.setAttribute('aria-label','手写工作区题号');
       for(const q of questionChoices)select.add(new Option(q.label,q.id));
       select.value=scope.questionId;heading.replaceWith(select);
       select.onchange=async()=>{select.disabled=true;try{await save();if(!fullscreen||disposed)return;restoreInk();changeQuestion(select.value);}catch(error){select.value=scope.questionId;$('.ink-error').textContent=error.message;}finally{select.disabled=false;}};
     }
     const tabs=document.createElement('div');tabs.className='studio-switch';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','工作区');
     for(const [key,label] of [['read','原题'],['write','答题纸']]){
       const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-pressed',String(key==='write'));
       b.onclick=()=>{fullscreen.dataset.pane=key;for(const other of tabs.children)other.setAttribute('aria-pressed',String(other===b));schedule();};tabs.append(b);
     }
     const grid=document.createElement('div');grid.className='studio-panes';
     const paper=document.createElement('section');paper.className='studio-original';paper.setAttribute('aria-label','原题');
     const original=reference()?.cloneNode(true);
     if(original){for(const el of original.querySelectorAll('[id]'))el.removeAttribute('id');paper.append(original);}
     const writer=document.createElement('section');writer.className='studio-writing';writer.setAttribute('aria-label','答题纸');writer.append(root);
     grid.append(paper,writer);fullscreen.append(tabs,grid);
   }else fullscreen.append(root);
   document.body.append(fullscreen);
   previousOverflow=document.documentElement.style.overflow;
   document.documentElement.style.overflow='hidden';
   document.body.classList.add('ink-fullscreen-open');
   fullscreen.querySelector('button').onclick=()=>fullscreen?.close();
   const opened=fullscreen;opened.addEventListener('close',()=>{if(fullscreen===opened)restoreInk();},{once:true});
   if(reference)fitPhoneSheet(fullscreen);
   openWorkspaceDialog(fullscreen,trigger||fullscreenButton);
   if(mountReference)reader=mountReference(fullscreen.querySelector('.studio-original'));
   if(!background)setMode('write');
   schedule();
 };

 let selectedText=null;
 function textLayer(){
  if(desk){paper.render();return;}
  const layer=$('.ink-text-layer');layer.replaceChildren();
  for(const a of note.annotations||[]){if(a.page!==page)continue;const b=document.createElement('button');b.type='button';b.className='ink-text-anchor';b.textContent=a.text||'T';if(a.kind==='sticky')b.classList.add('ink-sticky');b.style.cssText=`left:${a.x*100}%;top:${a.y*100}%;width:${a.width*100}%;color:${a.color}`;b.setAttribute('aria-label','编辑文字批注：'+(a.text||'空白批注'));b.onclick=()=>editText(a);layer.append(b);}
 }
 function editText(a){closeOptions();selectedText=a.id;$('.ink-text-editor').hidden=false;$('[data-annotation-text]').value=a.text;$('[data-annotation-text]').focus({preventScroll:true});}
 function setMode(value){if(desk)paper.clear();mode=value;canvas.setAttribute('aria-label',value==='text'?(desk?'答题纸，按 Enter 在纸上输入':'文字批注区域，按 Enter 添加批注'):'手写区域');root.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(value==='write'&&b.dataset.tool===tool)));canvas.style.touchAction=mode==='write'?'none':'pan-x pan-y';canvas.style.pointerEvents=mode==='hand'?'none':'auto';root.dataset.inkMode=mode;root.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode&&(!b.dataset.tool||b.dataset.tool===tool))));}
 if(!desk){
 $('[data-annotation-text]').oninput=e=>{const a=note.annotations.find(a=>a.id===selectedText);if(a){a.text=e.target.value;changed();textLayer();}};
 $('[data-text-done]').onclick=()=>{$('.ink-text-editor').hidden=true;selectedText=null;root.querySelector('[data-mode=text]').focus({preventScroll:true});};
 $('[data-text-delete]').onclick=()=>{root.querySelector('[data-mode=text]').focus({preventScroll:true});note.annotations=note.annotations.filter(a=>a.id!==selectedText);selectedText=null;$('.ink-text-editor').hidden=true;changed();textLayer();};
 }
 $('[data-page-note]').onclick=()=>{const el=$('.ink-note');el.hidden=!el.hidden;closeOptions();if(!el.hidden)el.querySelector('textarea').focus({preventScroll:true});};

 function lockConflict(){if(disposed)return;root.querySelectorAll('button,textarea,select').forEach(el=>{if(!el.matches('[data-local],[data-cloud],[data-keep-local]'))el.disabled=conflict;});}
 lockConflict();
 function status(s){if(!disposed){$('[data-status]').textContent=s;onStatus?.(s);}}
 function persist(){try{localStorage.setItem(key,JSON.stringify({...note,dirty:true,...(desk?{pendingWrite}:{} )}))}catch{status('本机空间不足，请保持在线保存');}}
 const content=()=>Boolean(note.pages.some(p=>p.length)||note.annotations?.some(a=>a.text.trim())||note.answerText?.trim());
 function seedLegacy(){
   if(!desk||note.positionedText)return;
   const text=note.answerText||existingText;
   if(text&&!note.annotations.some(a=>a.kind==='answer-text'))note.annotations.push({id:crypto.randomUUID(),kind:'answer-text',page:0,x:.06,y:.05,width:.86,size:16,color:'#132941',text});
 }
 function syncText(){
   if(!desk)return;
   note.positionedText=true;
   note.answerText=positionedAnswerText(note.annotations);
   onAnswerText?.(note.answerText);
 }
 seedLegacy();
 const paper=desk?paperText({layer:$('.ink-text-layer'),sheet,items:()=>note.annotations,page:()=>page,changed,locked:()=>conflict,status}):null;
 if(desk){root.querySelector('[data-sticky]')?.remove();if(note.positionedText)onAnswerText?.(note.answerText||'');}
 function changed(){syncText();onContent?.(content());dirty=true;version++;persist();status('正在保存…');clearTimeout(timer);timer=setTimeout(()=>void save().catch(()=>{}),650);}
 async function save(){clearTimeout(timer);if(conflict)throw Error('请先处理版本冲突');saving=saving.catch(()=>{}).then(async()=>{if(!dirty)return;const v=version,payload={...scope,...structuredClone(note)};
 if(desk){payload.previousWrite=pendingWrite;pendingWrite=payload.deskWriteId=crypto.randomUUID();persist();}
 try{const d=await put('library/notes',payload);note.revision=d.note.revision;if(desk)note.deskWriteId=d.note.deskWriteId;if(v===version){dirty=false;localStorage.removeItem(key);status('已保存')}else persist();}catch(e){if(e.status===409){conflict=true;$('[data-local]').hidden=false;$('.ink-conflict').hidden=false;lockConflict();}status('未同步 · 本机草稿已保留');if(!disposed)$('.ink-error').textContent=e.message;throw e;}});noteSaves.set(key,saving);const pending=saving;void pending.finally(()=>{if(noteSaves.get(key)===pending)noteSaves.delete(key)}).catch(()=>{});return saving;}
 function draw(){frame=null;if(disposed)return;const dpr=Math.min(devicePixelRatio||1,2),w=sheet.clientWidth,hh=sheet.clientHeight;if(w!==width||hh!==height){width=w;height=hh;canvas.width=w*dpr;canvas.height=hh*dpr;}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);for(const s of note.pages[page]){ctx.strokeStyle=s.color;ctx.fillStyle=s.color;ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=s.tool==='highlight'?.3:1;for(let i=0;i<s.points.length;i++){const p=s.points[i],prev=s.points[Math.max(0,i-1)],ww=s.width*width*(.5+p[2]/2);ctx.lineWidth=ww;ctx.beginPath();ctx.moveTo(prev[0]*width,prev[1]*height);ctx.lineTo(p[0]*width+.01,p[1]*height);ctx.stroke();}}ctx.globalAlpha=1;textLayer();$('[data-undo]').disabled=conflict||(!note.pages[page].length&&!undo.length);$('[data-redo]').disabled=conflict||!redo.length;if($('[data-page]')){$('[data-page]').textContent=(page+1)+' / '+note.pages.length;$('[data-prev]').disabled=conflict||page===0;$('[data-next]').disabled=conflict||page===note.pages.length-1;$('[data-add]').disabled=conflict||note.pages.length>=8;}}
 const schedule=()=>{frame??=requestAnimationFrame(draw)};
 function point(e){const r=canvas.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height)),e.pressure||.5]}
 function addText(x=.12,y=.12){if(conflict)return;if(desk){paper.create(x,y);return;}if(note.annotations.length>=100){status('本页文字批注已达上限');return;}const a={id:crypto.randomUUID(),page,x:Math.min(x,.75),y:Math.min(y,.94),width:Math.min(.35,1-Math.min(x,.75)),text:'',color:'#132941',...(sticky?{kind:'sticky'}:{})};note.annotations.push(a);changed();textLayer();editText(a);}
 canvas.onkeydown=e=>{if(mode==='text'&&['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();addText();}};
 root.addEventListener('keydown',e=>{if(!desk&&e.key==='Escape'&&!$('.ink-text-editor').hidden){e.preventDefault();e.stopPropagation();$('[data-text-done]').click();}});
 function erase(p){note.pages[page]=note.pages[page].filter(stroke=>!touches(stroke,p,width,height));}
 function move(p){
   if(tool==='eraser'){erase(p);return;}
   const stroke=note.pages[page].at(-1);
   if(['line','ellipse','arrow'].includes(tool))stroke.points=shapePoints(tool,startPoint,p,width/height);
   else if(stroke.points.length<8000)stroke.points.push(p);
 }
 canvas.onpointerdown=e=>{
   if(conflict||active!==null||e.button!==0)return;
   if(mode==='text'){e.preventDefault();addText(...point(e));return;}
   if(mode==='hand')return;
   paper?.clear();e.preventDefault();active=e.pointerId;canvas.setPointerCapture(active);startPoint=point(e);
   undo.push(note.pages[page].slice());if(undo.length>32)undo.shift();redo=[];
   if(tool==='eraser')erase(startPoint);
   else note.pages[page].push({tool:tool==='highlight'?'highlight':'pen',color,width:tool==='highlight'?.025:.003,points:[startPoint]});
   schedule();
 };
 canvas.onpointermove=e=>{
   if(e.pointerId!==active)return;
   const samples=e.getCoalescedEvents?.();
   for(const sample of samples?.length?samples:[e])move(point(sample));
   schedule();
 };
 const finish=e=>{if(e.pointerId!==active)return;if(e.type==='pointerup')move(point(e));active=null;changed();schedule()};
 canvas.onpointerup=finish;canvas.onpointercancel=finish;canvas.onlostpointercapture=finish;
 root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=e=>{sticky=false;setMode(b.dataset.mode);if(desk&&b.dataset.mode==='text')canvas.focus({preventScroll:true});else if(b.dataset.mode==='text'&&e.detail===0)addText();});
 root.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{closeOptions();tool=b.dataset.tool;setMode('write');color=tool==='highlight'?'#e9c74b':'#132941';$('select').value=color;root.querySelectorAll('[data-tool]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 if($('[data-sticky]'))$('[data-sticky]').onclick=()=>{sticky=true;closeOptions();setMode('text');if(matchMedia('(pointer:fine)').matches)canvas.focus({preventScroll:true})};
 $('select').onchange=e=>color=e.target.value;$('[data-undo]').onclick=()=>{if(undo.length||note.pages[page].length){redo.push(note.pages[page]);note.pages[page]=undo.pop()||note.pages[page].slice(0,-1);changed();schedule()}};$('[data-redo]').onclick=()=>{if(redo.length){undo.push(note.pages[page]);note.pages[page]=redo.pop();changed();schedule()}};$('.ink-note textarea').oninput=e=>{note.text=e.target.value;changed()};$('[data-save]').onclick=()=>void save().catch(()=>{});
 if(!background){$('[data-prev]').onclick=()=>{page--;undo=[];redo=[];schedule()};$('[data-next]').onclick=()=>{page++;undo=[];redo=[];schedule()};$('[data-add]').onclick=()=>{if(note.pages.length<8){note.pages.push([]);page=note.pages.length-1;undo=[];redo=[];changed();schedule()}};}
 $('[data-local]').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(stored()||note)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='手写草稿备份.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)};$('[data-cloud]').onclick=async()=>{note=(await api('library/notes?'+query)).note;note.annotations||=[];dirty=false;conflict=false;localStorage.removeItem(key);$('.ink-conflict').hidden=true;lockConflict();$('.ink-note textarea').value=note.text;seedLegacy();if(desk&&note.positionedText)onAnswerText?.(note.answerText||'');page=0;undo=[];redo=[];schedule();status('已读取云端')};
 $('[data-keep-local]').onclick=async()=>{try{const local=stored(),cloud=(await api('library/notes?'+query)).note;if(!local)throw Error('没有可恢复的本机草稿');note={...cloud,pages:local.pages,text:local.text,annotations:local.annotations||[],answerText:local.answerText,positionedText:local.positionedText};conflict=false;$('.ink-conflict').hidden=true;lockConflict();$('.ink-note textarea').value=note.text;seedLegacy();if(desk&&note.positionedText)onAnswerText?.(note.answerText||'');page=0;changed();await save();schedule()}catch(e){$('.ink-error').textContent=e.message}};
 if(onExport)$('[data-export]').onclick=async e=>{const b=e.currentTarget;b.disabled=true;try{await save();if(!note.pages.some(p=>p.length)&&!note.annotations?.some(a=>a.text.trim()))throw Error('先写下答案，再保存为 PDF');const d=await post('library/notes/export',{...scope,...note});note.revision=d.note.revision;await onExport(d.file);status('PDF 已保存并添加');fullscreen?.close();}catch(e){$('.ink-error').textContent=e.message}finally{b.disabled=false}};
 const observer=new ResizeObserver(schedule);observer.observe(sheet);const online=()=>void save().catch(()=>{}),unload=e=>{if(dirty){persist();e.preventDefault();e.returnValue=''}};window.addEventListener('online',online);window.addEventListener('beforeunload',unload);schedule();status(dirty?'恢复了本机草稿':'已保存');if(dirty&&!conflict)void save().catch(()=>{});
 if(desk)onContent?.(content());
 return {save,open:()=>fullscreenButton.click(),checkpoint(){paper?.finish();if(active!==null){active=null;changed();}if(dirty)persist();},destroy(){if(active!==null){active=null;changed();}if(dirty){persist();void save().catch(()=>{})}disposed=true;restoreInk();closeOptions();clearTimeout(timer);cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('online',online);window.removeEventListener('beforeunload',unload);}};
}

// Wait for notes from previously visited sheets, including a quick flip immediately after writing.
export async function flushDeskNotes({userId,scopes,put}){
  for(const scope of scopes){
    const key='mike-ink:'+userId+':'+JSON.stringify(scope);
    await noteSaves.get(key);
    const cached=JSON.parse(localStorage.getItem(key)||'null');
    if(!cached?.dirty)continue;
    await put('library/notes',{...scope,...cached,previousWrite:cached.pendingWrite||'',deskWriteId:crypto.randomUUID()});
    if(localStorage.getItem(key)===JSON.stringify(cached))localStorage.removeItem(key);
  }
}
