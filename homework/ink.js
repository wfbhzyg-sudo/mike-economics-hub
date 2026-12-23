import {escapeHTML as h} from './search-text.js';
import {inkExporter,hasInk} from './ink-export.js';
import {paperText} from './paper-text.js';
import {mountNotabilityDesk,readNotabilityPrefs,NOTABILITY_INK_COLORS} from './writing-desk.js';
import {anchorWorkspacePopover} from './workspace-popover.js?v=menus-20261217';
import {fitPhoneSheet} from './phone-layout.js';
import {openWorkspaceDialog, removeClosedDialog} from './workspace-dialogs.js';
import {shapePoints,dashedSegments,touches,erasePartialStrokes,sameAnswerSheet,positionedAnswerText} from './ink-geometry.js';
const noteSaves = new Map();

export async function mountInk(root,{api,put,post,userId,scope,desk=false,existingText='',onAnswerText,onContent,onStatus,background=null,onExport,reference,mountReference,questionLabel,questionChoices,changeQuestion,trigger,aspect=545/755,exportLabel='保存为 PDF 并加入本题答案',exportHint='草稿自动保存，添加后仍需交卷。'}){
 let undo=[],startPoint,strokeSnapshot=null,sticky=false;
 const prefs=readNotabilityPrefs();
 let disposed=false,note,dirty=false,timer,active=null,redo=[],page=0,tool='pen',color=desk?(prefs.pen.color||'#132941'):'#132941',strokeWidth=desk?(prefs.pen.width||.003):.003,mode=background?'hand':'write',version=0,saving=Promise.resolve(),conflict=false,frame;
 const key='mike-ink:'+userId+':'+JSON.stringify(scope),query=new URLSearchParams(scope),stored=()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
 await noteSaves.get(key)?.catch(()=>{});
 note=(await api('library/notes?'+query))?.note||{revision:0,pages:[[]],text:'',annotations:[]};note.pages||=[[]];note.annotations||=[];if(note.inherited&&desk){dirty=true;delete note.inherited;}const local=stored();let pendingWrite=local?.pendingWrite||'';
 if(local?.dirty){if(desk&&sameAnswerSheet(local,note)){localStorage.removeItem(key);dirty=false;}
 else if(local.revision===note.revision||(desk&&pendingWrite&&pendingWrite===note.deskWriteId)){note={...note,pages:local.pages,text:local.text,annotations:local.annotations||[],answerText:local.answerText,positionedText:local.positionedText};dirty=true}else conflict=true;}
 const popoverId='ink-options-'+crypto.randomUUID();
 root.classList.toggle('writing-ink',desk);
 const colorOptions=NOTABILITY_INK_COLORS.map(([hex,name])=>`<option value="${hex}">${name}</option>`).join('')+'<option value="#e9c74b">荧光黄</option>';
 root.innerHTML=`<div class="ink-tools" role="toolbar" aria-label="书写工具"><button data-mode="hand" aria-label="浏览与移动页面" aria-pressed="${mode==='hand'}">浏览</button><button data-mode="write" data-tool="pen" aria-pressed="${mode==='write'}">笔</button><button data-tool="highlight" aria-pressed="false">高亮</button><button data-mode="text" aria-label="添加文字批注" aria-pressed="false">T 文字</button>${reference||desk?'<button data-tool="eraser">擦除</button>':''}<button data-undo aria-label="撤销笔画">撤销</button><button type="button" popovertarget="${popoverId}">书写选项</button><div id="${popoverId}" class="ui-anchored-popover ink-tool-popover" popover>${reference||desk?'<button data-tool="line">直线</button><button data-tool="arrow">箭头</button><button data-tool="ellipse">圆 / 椭圆</button><button data-sticky>添加便签</button>':''}<label class="ink-color">颜色<select aria-label="画笔颜色">${colorOptions}</select></label><button data-redo>重做笔画</button><button data-save>重试保存</button><button data-page-note>本页笔记</button></div><span role="status" data-status></span></div><div class="ink-conflict" ${conflict?'':'hidden'} role="alert">另一台设备也修改了这页。请选择接下来要用的草稿。<details class="action-disclosure"><summary>备份</summary><button data-local>下载本机备份</button></details><button data-cloud>使用云端版本</button><button data-keep-local>保留本机版本</button></div><div class="ink-scroll${desk?' nb-viewport':''}">${desk?'<div class="ink-stage">':''}<div class="ink-sheet" style="aspect-ratio:${aspect}">${background?'<canvas class="ink-background" aria-label="教材原页"></canvas>':''}${desk?'<span class="nb-page-corner" data-page-corner aria-hidden="true"></span>':''}<canvas class="ink-canvas" aria-label="手写区域" tabindex="0"></canvas><div class="ink-text-layer"></div></div>${desk?'</div>':''}</div>${!background&&!desk?`<div class="ink-pages"><button data-prev>上一页</button><span data-page></span><button data-next>下一页</button><button data-add>添加答题页</button></div>`:''}<label class="ink-note" ${note.text?'':'hidden'}>${background?'本页笔记':'作答备忘（仅自己可见）'}<textarea rows="2" placeholder="记录疑问或复习要点…">${h(note.text)}</textarea></label>${onExport?`<div class="ink-footer"><button class="primary" data-export>${h(exportLabel)}</button><span>${h(exportHint)}</span></div>`:''}<section class="ink-text-editor" hidden aria-label="文字批注编辑"><header><strong>文字批注</strong><button data-text-done>完成</button></header><textarea data-annotation-text rows="3" maxlength="3000" placeholder="写下你的疑问、推导或复习重点…" aria-label="批注文字"></textarea><div><button data-text-delete>删除此批注</button><span>文字随页面保存 · 点击页面可新增</span></div></section><p class="ink-error" role="alert"></p>`;
 if(desk)root.querySelector('.ink-text-editor')?.remove();
 const $=s=>root.querySelector(s),canvas=$('.ink-canvas'),ctx=canvas.getContext('2d'),sheet=$('.ink-sheet'),viewport=$('.ink-scroll');let width=0,height=0;

 // Fixed-scale viewport window state for FRQ desk mode:
 // Horizontal split-pane resizing changes only the viewport aperture width, never paper scale or stroke geometry.
 const BASE_PAPER_W=640,BASE_PAPER_H=Math.round(BASE_PAPER_W/aspect),MIN_ZOOM=0.45,MAX_ZOOM=3.0;
 let zoom=1,zoomInitialized=false,zoomRasterTimer=null,activePointerType='',pinchCooldownUntil=0,pinchState=null;
 const activeTouchPointers=new Map();
 const clampZoom=z=>Math.max(MIN_ZOOM,Math.min(MAX_ZOOM,Math.round(z*1000)/1000));
 function computeFitZoom(){
   const vw=Math.max(120,(viewport?.clientWidth||BASE_PAPER_W)-24),vh=Math.max(120,(viewport?.clientHeight||BASE_PAPER_H)-24);
   return clampZoom(Math.min(1,vw/BASE_PAPER_W,vh/BASE_PAPER_H));
 }
 function updateZoomUI(){
   const pct=Math.round(zoom*100)+'%';
   const trigger=$('[data-zoom-trigger]');
   if(trigger){
     trigger.textContent=pct;
     trigger.dataset.fitActive=String(Math.abs(zoom-computeFitZoom())<0.015);
   }
   nbDesk?.refreshZoom?.();
 }
 function applyDeskSheetDimensions(nextZoom,{focalX,focalY,relX,relY,deferRaster=false}={}){
   if(!desk)return;
   const target=clampZoom(nextZoom);
   let anchorRelX=relX,anchorRelY=relY;
   let anchorClientX=focalX,anchorClientY=focalY;
   if(anchorClientX===undefined||anchorClientY===undefined){
     const vr=viewport.getBoundingClientRect();
     anchorClientX=vr.left+vr.width/2;
     anchorClientY=vr.top+vr.height/2;
   }
   if(anchorRelX===undefined||anchorRelY===undefined){
     const sr=sheet.getBoundingClientRect();
     if(sr.width>0&&sr.height>0){
       anchorRelX=(anchorClientX-sr.left)/sr.width;
       anchorRelY=(anchorClientY-sr.top)/sr.height;
     }
   }
   zoom=target;
   const nextW=Math.round(BASE_PAPER_W*zoom),nextH=Math.round(BASE_PAPER_H*zoom);
   sheet.style.width=nextW+'px';
   sheet.style.height=nextH+'px';
   sheet.style.setProperty('--paper-scale',String(zoom));
   if(anchorRelX!==undefined&&anchorRelY!==undefined){
     const srAfter=sheet.getBoundingClientRect();
     if(srAfter.width>0&&srAfter.height>0){
       viewport.scrollLeft+=(srAfter.left+anchorRelX*srAfter.width)-anchorClientX;
       viewport.scrollTop+=(srAfter.top+anchorRelY*srAfter.height)-anchorClientY;
     }
   }
   updateZoomUI();
   paper?.render();
   if(deferRaster){
     clearTimeout(zoomRasterTimer);
     zoomRasterTimer=setTimeout(()=>{if(!disposed&&!pinchState)schedule();},110);
   }else{
     clearTimeout(zoomRasterTimer);
     schedule();
   }
 }
 function initDeskZoom(){
   if(!desk||zoomInitialized)return;
   const vw=viewport?.clientWidth||0;
   if(vw<=0)return;
   zoomInitialized=true;
   const initial=vw<BASE_PAPER_W+24?clampZoom(Math.min(1,Math.max(0.52,(vw-24)/BASE_PAPER_W))):1;
   zoom=initial;
   sheet.style.width=Math.round(BASE_PAPER_W*zoom)+'px';
   sheet.style.height=Math.round(BASE_PAPER_H*zoom)+'px';
   sheet.style.setProperty('--paper-scale',String(zoom));
   updateZoomUI();
 }
 function fitWholePage(){
   if(!desk)return;
   const fitZoom=computeFitZoom();
   const target=Math.abs(zoom-fitZoom)<0.015?1:fitZoom;
   applyDeskSheetDimensions(target);
   if(target<=fitZoom+0.015){viewport.scrollTo({top:0,left:0,behavior:'instant'});}
 }
 function cancelActiveTouchStroke(){
   if(active===null||activePointerType!=='touch')return;
   if(strokeSnapshot){
     note.pages[page]=strokeSnapshot;
     if(undo.at(-1)===strokeSnapshot)undo.pop();
   }
   active=null;activePointerType='';strokeSnapshot=null;
   schedule();
 }

 function syncActiveStrokeStyle(){
   if(!desk)return;
   if(tool==='pen'){color=prefs.pen.color;strokeWidth=prefs.pen.width;}
   else if(tool==='highlight'){color=prefs.highlight.color;strokeWidth=prefs.highlight.width;}
   else if(['line','dashed','arrow','ellipse'].includes(tool)){color=prefs.shape.color;strokeWidth=prefs.shape.width;}
 }
 syncActiveStrokeStyle();

 let nbDesk=null,paper=null,selectedTextStyle=null;
 if(desk){
   nbDesk=mountNotabilityDesk({
     root,sheet,prefs,hasPages:!background,
     getState:()=>({mode,tool,selectedTextStyle,zoom,fitZoom:computeFitZoom(),minZoom:MIN_ZOOM,maxZoom:MAX_ZOOM,conflict}),
     actions:{
       setMode:(next,opts)=>setMode(next,opts),
       selectTool:next=>{tool=next;syncActiveStrokeStyle();setMode('write');},
       syncActiveStrokeStyle,
       applyTextStyle:style=>{paper?.applyStyle(style);},
       setZoom:(next,opts)=>applyDeskSheetDimensions(next,opts),
       zoomIn:()=>applyDeskSheetDimensions(zoom*1.18),
       zoomOut:()=>applyDeskSheetDimensions(zoom/1.18),
       zoomReset:()=>applyDeskSheetDimensions(1),
       fitViewport:()=>fitWholePage(),
       clearCurrentPageInk:()=>{
         if(conflict||!note.pages[page].length)return;
         undo.push(note.pages[page].slice());if(undo.length>32)undo.shift();redo=[];
         note.pages[page]=[];changed();schedule();status('已清空本页手写 · 可撤销');
       },
       toggleMemo:()=>{
         const el=$('.ink-note');el.hidden=!el.hidden;
         if(!el.hidden)el.querySelector('textarea').focus({preventScroll:true});
       },
     },
   });
 }
 root.querySelectorAll('button').forEach(b=>b.type='button');
 canvas.style.touchAction=mode==='write'?'none':'pan-x pan-y';canvas.style.pointerEvents=mode==='hand'?'none':'auto';
 if(background)await background($('.ink-background'));
 const popup=!desk?$('.ink-tool-popover'):null;
 if(popup&&$('[popovertarget]'))anchorWorkspacePopover($('[popovertarget]'),popup);
 const closeOptions=()=>{if(popup?.matches(':popover-open'))popup.hidePopover();nbDesk?.closePopover();};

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
     const paperEl=document.createElement('section');paperEl.className='studio-original';paperEl.setAttribute('aria-label','原题');
     const original=reference()?.cloneNode(true);
     if(original){for(const el of original.querySelectorAll('[id]'))el.removeAttribute('id');paperEl.append(original);}
     const writer=document.createElement('section');writer.className='studio-writing';writer.setAttribute('aria-label','答题纸');writer.append(root);
     grid.append(paperEl,writer);fullscreen.append(tabs,grid);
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
 function setMode(value,{keepSelection=false}={}){
  if(desk&&!keepSelection)paper?.clear();
  mode=value;
  canvas.setAttribute('aria-label',value==='text'?(desk?'答题纸，点击纸面或按 Enter 输入文字':'文字批注区域，按 Enter 添加批注'):'手写区域');
  canvas.style.touchAction=mode==='write'?'none':'pan-x pan-y';
  canvas.style.pointerEvents=mode==='hand'?'none':'auto';
  root.dataset.inkMode=mode;
  if(nbDesk){nbDesk.refresh();}
  else{
    root.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(value==='write'&&b.dataset.tool===tool)));
    root.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode&&(!b.dataset.tool||b.dataset.tool===tool))));
  }
 }
 if(!desk){
  $('[data-annotation-text]').oninput=e=>{const a=note.annotations.find(a=>a.id===selectedText);if(a){a.text=e.target.value;changed();textLayer();}};
  $('[data-text-done]').onclick=()=>{$('.ink-text-editor').hidden=true;selectedText=null;root.querySelector('[data-mode=text]').focus({preventScroll:true});};
  $('[data-text-delete]').onclick=()=>{root.querySelector('[data-mode=text]').focus({preventScroll:true});note.annotations=note.annotations.filter(a=>a.id!==selectedText);selectedText=null;$('.ink-text-editor').hidden=true;changed();textLayer();};
  $('[data-page-note]').onclick=()=>{const el=$('.ink-note');el.hidden=!el.hidden;closeOptions();if(!el.hidden)el.querySelector('textarea').focus({preventScroll:true});};
 }

 function lockConflict(){if(disposed)return;root.querySelectorAll('button,textarea,select,input').forEach(el=>{if(!el.matches('[data-local],[data-cloud],[data-keep-local]'))el.disabled=conflict;});}
 lockConflict();
 function status(s){if(!disposed){$('[data-status]').textContent=s;onStatus?.(s);}}
 // Group rapid pen lifts, but checkpoint on a bounded cadence and before leaving.
 let localTimer,localSince;
 function cancelLocal(){
   clearTimeout(localTimer);
   localSince=undefined;
 }
 function deferLocal(){
   clearTimeout(localTimer);
   const now=performance.now();
   localSince??=now;
   localTimer=setTimeout(()=>{
     if(active!==null){localTimer=setTimeout(deferLocal,100);return;}
     if(dirty)persist();
   },Math.min(100,Math.max(0,500-(now-localSince))));
 }
 function persist(){cancelLocal();try{localStorage.setItem(key,JSON.stringify({...note,dirty:true,...(desk?{pendingWrite}:{} )}))}catch{status('本机空间不足，请保持在线保存');}}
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
 paper=desk?paperText({
   layer:$('.ink-text-layer'),sheet,items:()=>note.annotations,page:()=>page,changed,locked:()=>conflict,status,
   getDefaultStyle:()=>prefs.text,
   onSelectionChange:sel=>{selectedTextStyle=sel;nbDesk?.refresh();},
 }):null;
 if(desk){if(note.positionedText)onAnswerText?.(note.answerText||'');}

 function queueSave(){
   clearTimeout(timer);
   timer=setTimeout(()=>void save(true).catch(()=>{}),650);
 }
 function changed(penLift=false){
   syncText();onContent?.(content());dirty=true;version++;
   if(penLift===true&&(note.pages.length>1||note.pages[0].length>1))deferLocal();else persist();
   status('正在保存…');queueSave();
 }
 async function save(automatic=false){
   clearTimeout(timer);
   if(conflict)throw Error('请先处理版本冲突');
   saving=saving.catch(()=>{}).then(async()=>{
     if(!dirty)return;
     if(conflict)throw Error('请先处理版本冲突');
     // A queued save can start after the next pointerdown. Never capture part
     // of a stroke or a provisional touch that may become a pinch.
     if(automatic&&active!==null){queueSave();return;}
     const v=version;
     // Completed strokes are immutable. Snapshot page membership and editable
     // labels without cloning every point before the synchronous JSON encode.
     const payload={...scope,...note,ackOnly:true,pages:note.pages.map(p=>p.slice()),annotations:structuredClone(note.annotations)};
     if(desk){
       payload.previousWrite=pendingWrite;
       pendingWrite=payload.deskWriteId=crypto.randomUUID();
       persist();
     }
     try{
       const d=await put('library/notes',payload);
       note.revision=d.note.revision;
       if(desk)note.deskWriteId=d.note.deskWriteId;
       if(v===version){
         dirty=false;cancelLocal();localStorage.removeItem(key);status('已保存');
       }else if(active!==null)deferLocal();
       else persist();
     }catch(e){
       if(e.status===409){conflict=true;$('[data-local]').hidden=false;$('.ink-conflict').hidden=false;lockConflict();}
       status('未同步 · 本机草稿已保留');
       if(!disposed)$('.ink-error').textContent=e.message;
       throw e;
     }
   });
   noteSaves.set(key,saving);
   const pending=saving;
   void pending.finally(()=>{if(noteSaves.get(key)===pending)noteSaves.delete(key)}).catch(()=>{});
   return saving;
 }

 // Freehand input only appends points. Undo, erasing, page changes and pinch
 // cancellation replace the stroke array. Shapes replace the last point list.
 let paintedPage,paintedCount=0,paintedTail,paintedPoints=0;
 function draw(){
   frame=null;if(disposed)return;
   if(desk&&!zoomInitialized)initDeskZoom();
   const w=sheet.clientWidth,hh=sheet.clientHeight;
   if(!w||!hh)return;
   const rawDpr=Math.min(devicePixelRatio||1,2);
   const maxPixels=12_000_000;
   const dpr=rawDpr*Math.min(1,Math.sqrt(maxPixels/Math.max(1,w*hh*rawDpr*rawDpr)));
   const nextCanvasW=Math.round(w*dpr),nextCanvasH=Math.round(hh*dpr);
   if(w!==width||hh!==height||canvas.width!==nextCanvasW||canvas.height!==nextCanvasH){
     width=w;height=hh;canvas.width=nextCanvasW;canvas.height=nextCanvasH;paintedPage=null;
   }
   const strokes=note.pages[page];
   const append=strokes===paintedPage&&(!paintedCount||strokes[paintedCount-1]?.points===paintedTail);
   ctx.setTransform(dpr,0,0,dpr,0,0);
   if(!append)ctx.clearRect(0,0,width,height);
   const first=append&&paintedCount?paintedCount-1:0;
   for(let k=first;k<strokes.length;k++){
     const s=strokes[k];
     ctx.strokeStyle=s.color;ctx.fillStyle=s.color;
     ctx.lineCap=s.tool==='highlight'?'butt':'round';ctx.lineJoin='round';
     ctx.globalAlpha=s.tool==='highlight'?.32:1;
     for(let i=append&&k===paintedCount-1?paintedPoints:0;i<s.points.length;i++){
       const p=s.points[i],prev=s.points[Math.max(0,i-1)],ww=s.width*width*(.5+p[2]/2);
       ctx.lineWidth=ww;ctx.beginPath();
       ctx.moveTo(prev[0]*width,prev[1]*height);
       ctx.lineTo(p[0]*width+.01,p[1]*height);
       ctx.stroke();
     }
   }
   paintedPage=strokes;paintedCount=strokes.length;
   paintedTail=strokes.at(-1)?.points;paintedPoints=paintedTail?.length||0;
   ctx.globalAlpha=1;
   if(active!==null&&append)return;
   textLayer();
   if($('[data-undo]'))$('[data-undo]').disabled=conflict||(!note.pages[page].length&&!undo.length);
   if($('[data-redo]'))$('[data-redo]').disabled=conflict||!redo.length;
   if($('[data-page]')){
     $('[data-page]').textContent=desk?(page+1)+'/'+note.pages.length:'第 '+(page+1)+' / '+note.pages.length+' 页';
     $('[data-prev]').disabled=conflict||page===0;
     $('[data-next]').disabled=conflict||page===note.pages.length-1;
     $('[data-add]').disabled=conflict||note.pages.length>=8;
   }
   const corner=$('[data-page-corner]');if(corner)corner.textContent='P'+(page+1)+' / '+note.pages.length;
   if(desk)updateZoomUI();
 }
 const schedule=()=>{frame??=requestAnimationFrame(draw)};
 function isMonoline(){
   if(!desk)return ['line','ellipse','arrow'].includes(tool);
   if(tool==='pen')return Boolean(prefs.pen.monoline);
   if(tool==='highlight'||['line','dashed','ellipse','arrow'].includes(tool))return true;
   return false;
 }
 function point(e){const r=canvas.getBoundingClientRect();const pr=isMonoline()?.5:(e.pressure||.5);if(!r.width||!r.height)return [.5,.5,pr];return [Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height)),pr]}
 function addText(x=.12,y=.12){if(conflict)return;if(desk){paper.create(x,y);return;}if(note.annotations.length>=100){status('本页文字批注已达上限');return;}const a={id:crypto.randomUUID(),page,x:Math.min(x,.75),y:Math.min(y,.94),width:Math.min(.35,1-Math.min(x,.75)),text:'',color:'#132941',...(sticky?{kind:'sticky'}:{})};note.annotations.push(a);changed();textLayer();editText(a);}
 canvas.onkeydown=e=>{if(mode==='text'&&['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();addText();}};
 root.addEventListener('keydown',e=>{if(!desk&&e.key==='Escape'&&!$('.ink-text-editor').hidden){e.preventDefault();e.stopPropagation();$('[data-text-done]').click();}});

 function erase(p){
   const radius=desk?prefs.eraser.radius:10;
   if(desk&&prefs.eraser.mode==='partial')note.pages[page]=erasePartialStrokes(note.pages[page],p,width,height,radius);
   else note.pages[page]=note.pages[page].filter(stroke=>!touches(stroke,p,width,height,radius));
 }
 function move(p){
   if(tool==='eraser'){erase(p);return;}
   const sheetAspect=height>0&&width>0?width/height:.72;
   if(tool==='dashed'&&strokeSnapshot){
     const segs=dashedSegments(startPoint,p,sheetAspect);
     note.pages[page]=[...strokeSnapshot,...segs.map(pts=>({tool:'pen',color,width:strokeWidth,points:pts}))];
     return;
   }
   const stroke=note.pages[page].at(-1);
   if(!stroke)return;
   if(['line','ellipse','arrow'].includes(tool)||(desk&&tool==='highlight'&&prefs.highlight.straight)){
     stroke.points=shapePoints(tool==='highlight'?'line':tool,startPoint,p,sheetAspect);
   }else if(stroke.points.length<8000){
     stroke.points.push(p);
   }
 }
 canvas.onpointerdown=e=>{
   if(conflict||e.button!==0)return;
   if(nbDesk?.wasRecentlyDismissed?.()){e.preventDefault();return;}
   if(desk&&e.pointerType==='touch'){
     if(pinchState||activeTouchPointers.size>=2||performance.now()<pinchCooldownUntil)return;
   }
   if(active!==null)return;
   nbDesk?.closePopover();
   if(mode==='text'){e.preventDefault();addText(...point(e));return;}
   if(mode==='hand')return;
   paper?.clear();e.preventDefault();active=e.pointerId;activePointerType=e.pointerType||'mouse';try{canvas.setPointerCapture?.(active);}catch{}startPoint=point(e);
   syncActiveStrokeStyle();
   strokeSnapshot=note.pages[page].slice();
   undo.push(strokeSnapshot);if(undo.length>32)undo.shift();redo=[];
   if(tool==='eraser')erase(startPoint);
   else if(tool==='dashed'){
     const segs=dashedSegments(startPoint,startPoint,height>0&&width>0?width/height:.72);
     note.pages[page]=[...strokeSnapshot,...segs.map(pts=>({tool:'pen',color,width:strokeWidth,points:pts}))];
   }else{
     const effectiveWidth=desk?strokeWidth:(tool==='highlight'?.025:.003);
     note.pages[page].push({tool:tool==='highlight'?'highlight':'pen',color,width:effectiveWidth,points:[startPoint]});
   }
   schedule();
 };
 canvas.onpointermove=e=>{
   if(e.pointerId!==active)return;
   const samples=e.getCoalescedEvents?.();
   for(const sample of samples?.length?samples:[e])move(point(sample));
   schedule();
 };
 const finish=e=>{if(e.pointerId!==active)return;if(e.type==='pointerup')move(point(e));active=null;activePointerType='';strokeSnapshot=null;changed(true);schedule()};
 canvas.onpointerup=finish;canvas.onpointercancel=finish;canvas.onlostpointercapture=finish;

 // Two-finger pinch-to-zoom, two-finger pan, trackpad pinch, and zoom buttons for FRQ desk window
 const viewportCleanup=[];
 if(desk&&viewport){
   const startPinch=(x1,y1,x2,y2,source)=>{
     cancelActiveTouchStroke();
     nbDesk?.closePopover();
     const dist=Math.max(12,Math.hypot(x2-x1,y2-y1));
     const midX=(x1+x2)/2,midY=(y1+y2)/2;
     const sr=sheet.getBoundingClientRect();
     const relX=sr.width>0?(midX-sr.left)/sr.width:0.5;
     const relY=sr.height>0?(midY-sr.top)/sr.height:0.5;
     pinchState={source,dist,zoom,relX,relY};
     viewport.dataset.pinching='true';
   };
   const movePinch=(x1,y1,x2,y2)=>{
     if(!pinchState)return;
     const dist=Math.max(12,Math.hypot(x2-x1,y2-y1));
     const midX=(x1+x2)/2,midY=(y1+y2)/2;
     const nextZoom=pinchState.zoom*(dist/pinchState.dist);
     applyDeskSheetDimensions(nextZoom,{focalX:midX,focalY:midY,relX:pinchState.relX,relY:pinchState.relY,deferRaster:true});
   };
   const endPinch=()=>{
     if(!pinchState)return;
     pinchState=null;
     pinchCooldownUntil=performance.now()+140;
     delete viewport.dataset.pinching;
     clearTimeout(zoomRasterTimer);
     schedule();
   };

   // 1. Native TouchEvent two-finger pinch & pan (iOS/iPadOS Safari, Android Chrome, HarmonyOS)
   const onTouchStart=e=>{
     if(e.touches.length===2){
       e.preventDefault();
       const [t1,t2]=e.touches;
       startPinch(t1.clientX,t1.clientY,t2.clientX,t2.clientY,'touch');
     }
   };
   const onTouchMove=e=>{
     if(e.touches.length===2){
       e.preventDefault();
       const [t1,t2]=e.touches;
       if(!pinchState)startPinch(t1.clientX,t1.clientY,t2.clientX,t2.clientY,'touch');
       else movePinch(t1.clientX,t1.clientY,t2.clientX,t2.clientY);
     }
   };
   const onTouchEnd=e=>{
     if(pinchState?.source==='touch'&&e.touches.length<2)endPinch();
   };
   const onGesture=e=>{e.preventDefault();};

   // 2. PointerEvent multi-touch fallback (Windows touch / synthetic multi-touch)
   const onVpPointerDown=e=>{
     if(e.pointerType!=='touch')return;
     activeTouchPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
     if(activeTouchPointers.size===2&&!pinchState){
       const [p1,p2]=[...activeTouchPointers.values()];
       startPinch(p1.x,p1.y,p2.x,p2.y,'pointer');
     }
   };
   const onVpPointerMove=e=>{
     if(e.pointerType!=='touch'||!activeTouchPointers.has(e.pointerId))return;
     activeTouchPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
     if(pinchState?.source==='pointer'&&activeTouchPointers.size>=2){
       const [p1,p2]=[...activeTouchPointers.values()];
       movePinch(p1.x,p1.y,p2.x,p2.y);
     }
   };
   const onVpPointerUp=e=>{
     if(e.pointerType!=='touch')return;
     activeTouchPointers.delete(e.pointerId);
     if(pinchState?.source==='pointer'&&activeTouchPointers.size<2)endPinch();
   };

   // 3. Desktop trackpad pinch (ctrlKey wheel) & Ctrl/Cmd + Mouse Wheel focal zoom
   const onWheel=e=>{
     if(!(e.ctrlKey||e.metaKey))return;
     e.preventDefault();
     const delta=Math.max(-120,Math.min(120,e.deltaY));
     const factor=Math.exp(-delta*0.008);
     applyDeskSheetDimensions(zoom*factor,{focalX:e.clientX,focalY:e.clientY,deferRaster:true});
   };

   viewport.addEventListener('touchstart',onTouchStart,{passive:false});
   viewport.addEventListener('touchmove',onTouchMove,{passive:false});
   viewport.addEventListener('touchend',onTouchEnd,{passive:true});
   viewport.addEventListener('touchcancel',onTouchEnd,{passive:true});
   viewport.addEventListener('gesturestart',onGesture,{passive:false});
   viewport.addEventListener('gesturechange',onGesture,{passive:false});
   viewport.addEventListener('pointerdown',onVpPointerDown,true);
   viewport.addEventListener('pointermove',onVpPointerMove,true);
   window.addEventListener('pointerup',onVpPointerUp,true);
   window.addEventListener('pointercancel',onVpPointerUp,true);
   viewport.addEventListener('wheel',onWheel,{passive:false});
   viewportCleanup.push(()=>{
     viewport.removeEventListener('touchstart',onTouchStart);
     viewport.removeEventListener('touchmove',onTouchMove);
     viewport.removeEventListener('touchend',onTouchEnd);
     viewport.removeEventListener('touchcancel',onTouchEnd);
     viewport.removeEventListener('gesturestart',onGesture);
     viewport.removeEventListener('gesturechange',onGesture);
     viewport.removeEventListener('pointerdown',onVpPointerDown,true);
     viewport.removeEventListener('pointermove',onVpPointerMove,true);
     window.removeEventListener('pointerup',onVpPointerUp,true);
     window.removeEventListener('pointercancel',onVpPointerUp,true);
     viewport.removeEventListener('wheel',onWheel);
   });
 }

 if(!desk){
   root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=e=>{sticky=false;setMode(b.dataset.mode);if(b.dataset.mode==='text'&&e.detail===0)addText();});
   root.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{closeOptions();tool=b.dataset.tool;setMode('write');color=tool==='highlight'?'#e9c74b':'#132941';$('select').value=color;root.querySelectorAll('[data-tool]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
   if($('[data-sticky]'))$('[data-sticky]').onclick=()=>{sticky=true;closeOptions();setMode('text');if(matchMedia('(pointer:fine)').matches)canvas.focus({preventScroll:true})};
   if($('select'))$('select').onchange=e=>color=e.target.value;
   if($('[data-save]'))$('[data-save]').onclick=()=>void save().catch(()=>{});
 }
 if($('[data-undo]'))$('[data-undo]').onclick=()=>{if(undo.length||note.pages[page].length){redo.push(note.pages[page]);note.pages[page]=undo.pop()||note.pages[page].slice(0,-1);changed();schedule()}};
 if($('[data-redo]'))$('[data-redo]').onclick=()=>{if(redo.length){undo.push(note.pages[page]);note.pages[page]=redo.pop();changed();schedule()}};
 $('.ink-note textarea').oninput=e=>{note.text=e.target.value;changed()};
 if(!background){$('[data-prev]').onclick=()=>{page--;undo=[];redo=[];if(desk)viewport?.scrollTo({top:0,behavior:'instant'});schedule()};$('[data-next]').onclick=()=>{page++;undo=[];redo=[];if(desk)viewport?.scrollTo({top:0,behavior:'instant'});schedule()};$('[data-add]').onclick=()=>{if(note.pages.length<8){note.pages.push([]);page=note.pages.length-1;undo=[];redo=[];if(desk)viewport?.scrollTo({top:0,behavior:'instant'});changed();schedule()}};}
 $('[data-local]').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(stored()||note)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='手写草稿备份.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)};$('[data-cloud]').onclick=async()=>{note=(await api('library/notes?'+query)).note;note.annotations||=[];dirty=false;conflict=false;localStorage.removeItem(key);$('.ink-conflict').hidden=true;lockConflict();$('.ink-note textarea').value=note.text;seedLegacy();if(desk&&note.positionedText)onAnswerText?.(note.answerText||'');page=0;undo=[];redo=[];schedule();status('已读取云端')};
 $('[data-keep-local]').onclick=async()=>{try{const local=stored(),cloud=(await api('library/notes?'+query)).note;if(!local)throw Error('没有可恢复的本机草稿');note={...cloud,pages:local.pages,text:local.text,annotations:local.annotations||[],answerText:local.answerText,positionedText:local.positionedText};conflict=false;$('.ink-conflict').hidden=true;lockConflict();$('.ink-note textarea').value=note.text;seedLegacy();if(desk&&note.positionedText)onAnswerText?.(note.answerText||'');page=0;changed();await save();schedule()}catch(e){$('.ink-error').textContent=e.message}};
 const exportPdf=inkExporter({
   read:()=>note,save:async()=>{paper?.finish();await save();},
   send:async snapshot=>{
     const start=version;
     const task=post('library/notes/export',{...scope,...snapshot,...(scope.correctionId||scope.mockCorrection?{reuseCorrectionPdf:true}:{})}).then(d=>{
       note.revision=d.note.revision;
       if(version!==start){persist();throw Error('笔迹有更新，请重新提交');}
       return {file:d.file,exported:d.exported};
     });
     saving=task;noteSaves.set(key,task);
     try{return await task;}
     catch(error){
       if(error.status===409){conflict=true;$('.ink-conflict').hidden=false;lockConflict();}
       throw error;
     }finally{if(noteSaves.get(key)===task)noteSaves.delete(key);}
   }
 });
 let delivered;
 if(onExport)$('[data-export]').onclick=async e=>{
   const b=e.currentTarget;b.disabled=true;
   try{
     const {file,exported}=await exportPdf();
     if(exported||file.id!==delivered){await onExport(file);delivered=file.id;}
     status('PDF 已保存并添加');fullscreen?.close();
   }catch(e){$('.ink-error').textContent=e.message;}finally{b.disabled=false;}
 };
 // draw initializes the zoom in the next frame. Resizing the sheet inside
 // the observer can synchronously resize its viewport on mobile WebKit.
 const observer=new ResizeObserver(()=>{if(!desk||!zoomInitialized)schedule();});
 observer.observe(desk?viewport:sheet);
 if(desk)initDeskZoom();
 const online=()=>void save(true).catch(()=>{});
 const checkpointLocal=()=>{if(dirty||active!==null)persist();};
 const hide=()=>{if(document.hidden)checkpointLocal();};
 const unload=e=>{if(dirty||active!==null){persist();e.preventDefault();e.returnValue=''}};
 document.addEventListener('visibilitychange',hide);
 window.addEventListener('pagehide',checkpointLocal);
 window.addEventListener('online',online);
 window.addEventListener('beforeunload',unload);
 schedule();status(dirty?'恢复了本机草稿':'已保存');if(dirty&&!conflict)void save().catch(()=>{});
 if(desk)onContent?.(content());
 function clearDraft(){
   if(conflict||active!=null)throw Error('请先结束书写或处理冲突');
   const pages=note.pages,annotations=note.annotations,previous=page;
   function replace(next,labels,index){
     if(conflict)throw Error('请先处理手写草稿冲突');
     paper?.clear();note.pages=next;note.annotations=labels;page=index;undo=[];redo=[];changed();schedule();
   }
   replace([[]],[],0);
   return ()=>replace(pages,annotations,previous);
 }
 return {save,clearDraft,pageCount:()=>note.pages.length,previousExport:note.exportId,hasContent:()=>hasInk(note),exportPdf,getZoom:()=>zoom,setZoom:(z,opts)=>applyDeskSheetDimensions(z,opts),fitViewport:fitWholePage,open:()=>fullscreenButton.click(),checkpoint(){paper?.finish();if(active!==null){active=null;changed();}if(dirty)persist();},destroy(){if(active!==null){active=null;changed();}if(dirty){persist();void save().catch(()=>{})}disposed=true;cancelLocal();document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',checkpointLocal);clearTimeout(zoomRasterTimer);for(const fn of viewportCleanup)fn();nbDesk?.destroy();restoreInk();closeOptions();clearTimeout(timer);cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('online',online);window.removeEventListener('beforeunload',unload);}};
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
