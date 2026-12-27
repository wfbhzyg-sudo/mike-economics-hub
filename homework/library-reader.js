import {previewLesson} from '../assets/live/entry.js';
import {pdfPageText} from './library-navigation.js';
import {bindDisclosureMenus} from './disclosure-menu.js?v=turn-1218';
import {pdfLibrary,openPDF,reviewBytes,openReviewPDF} from './pdf-reader.js';
import {mountInk} from './ink.js';
import {sourceResourcePage,resourceTopicRange} from './library-page-map.js';

const documents=new Map();
async function acquire(fileId,userId,review,signal){
 signal.throwIfAborted();
 const key=userId+':'+fileId+':'+review;
 let item=documents.get(key);
 if(!item){
  item={used:0,controller:new AbortController()};
  const own=item.controller.signal;
  item.ready=Promise.all([pdfLibrary(),review?reviewBytes(fileId,fetch,own):null]).then(([lib,data])=>{
    own.throwIfAborted();
    item.task=review?openReviewPDF(fileId,lib,data):openPDF(fileId,lib);
    return item.task.promise;
  });
  documents.set(key,item);
 }
 item.used++;clearTimeout(item.timer);
 function evict(k,v){
   if(v.used||documents.get(k)!==v)return;
   clearTimeout(v.timer);documents.delete(k);
   v.controller.abort();
   void v.task?.destroy().catch(()=>{});
 }
 // Detach a pending viewer immediately. A second viewer can still own this download.
 let released=false;
 function release(pending=false){
   if(released)return;
   released=true;item.used--;
   signal.removeEventListener('abort',cancel);
   if(!item.used){
     if(pending)evict(key,item);
     else item.timer=setTimeout(()=>evict(key,item),90000);
   }
   for(const [k,v] of documents)if(documents.size>2)evict(k,v);
 }
 function cancel(){release(true);}
 signal.addEventListener('abort',cancel,{once:true});
 try{
   const pdf=await item.ready;
   signal.throwIfAborted();
   signal.removeEventListener('abort',cancel);
   return {pdf,release:()=>release()};
 }catch(e){cancel();throw e;}
}
export async function mountLibraryReader(root,{resource:r,unitId,topic,kind,project=false,state,api,post,put,toast}){
 const teacher=state.user.role==='teacher',playLabel=teacher?'开始授课':'专注阅读';
 const events=new AbortController(),renders=new Set();let stopped=false,lease,ink,activeFrame,renderVersion=0,page,requested,zoom=1,channel,timer,full=false,repaint=Promise.resolve(),resizeObserver,resizeTimer,textMode=false,textVersion=0;
 const activePages=r.pages;let activeFileId=r.fileId,usedFallback=false;
 const filePage=n=>usedFallback?sourceResourcePage(r,n)?.page:n;
 const posKey=`lib-position:${state.user.id}:${r.fileId}:${topic.id}`,range=resourceTopicRange(r,r.deckId?undefined:topic[kind]);
 const url=new URL(location.href),reference=kind==='textbook' && url.searchParams.get('lessonStart')===unitId+'/'+topic.id;
 if(reference){
  url.searchParams.delete('lessonStart');
  history.replaceState({...history.state,lessonReader:posKey},'',url);
 }
 const fromQuestion=history.state?.lessonReader===posKey;
 let saved;
 try{
  if(!reference)saved=JSON.parse((fromQuestion?sessionStorage:localStorage).getItem(posKey)||'null');
 }catch{}
 const restored=typeof saved==='number'?saved:saved?.page;
 page=Number.isInteger(restored)&&restored>=1&&restored<=r.pages?restored:range[0];requested=page;zoom=Math.max(1,Math.min(3,Number(saved?.zoom)||1));
 root.innerHTML=`<section class="lib-reader ${project?'lib-project':''}" data-kind="${kind}" tabindex="0" aria-label="${kind==='slides'?'课件':'教材'}阅读器"><div class="lib-reader-tools"><button data-prev aria-label="上一页">‹</button><details class="lib-page-menu"><summary aria-label="页码与页面目录"><span data-page-label>${page}</span> / <span data-page-total>${activePages}</span> ▾</summary><div class="lib-page-popover"><label>前往页码<input data-page type="number" min="1" max="${activePages}" value="${page}"></label><div class="lib-page-thumbs"></div></div></details><button data-next aria-label="下一页">›</button><span class="lib-tool-separator"></span><button data-zoom aria-pressed="false">放大</button><button data-focus>${project?'退出投影':'专注'}</button>${kind==='slides'&&!project?`<button class="primary" data-play>${playLabel}</button>`:''}<details class="lib-reader-more"><summary aria-label="更多阅读操作">···</summary><div><button data-zoom-compact aria-pressed="false">放大</button><button data-focus-compact>专注阅读</button><button data-transcript aria-pressed="false">查看本页文字</button>${!project?'<button data-full>全屏</button>':''}${r.deckId?'':`<a data-reader-download href="/api/homework/files/${encodeURIComponent(r.fileId)}?download=1">下载原件</a>`}${state.user.role==='teacher'&&kind==='slides'&&!project?'<button data-live-slide>放映到本班</button><button data-project>打开投影窗口</button>':''}</div></details><span data-status role="status"></span><a data-project-fallback hidden target="_blank" rel="noopener">打开投影页 ↗</a></div><div class="lib-pdf-area" tabindex="0" aria-label="原页阅读区域"><div class="lib-page-stage"></div><article class="lib-page-text" tabindex="0" aria-label="当前页面文字" hidden></article></div><p class="lib-reader-error" role="alert"></p><button data-retry hidden>重新读取当前页</button></section>`;
 const $=s=>root.querySelector(s),reader=$('.lib-reader'),area=$('.lib-pdf-area'),stage=$('.lib-page-stage'),status=$('[data-status]');
 const menu=$('.lib-page-menu'),thumbs=$('.lib-page-thumbs');
 let thumbsLoaded=false;
 function loading(on){
   reader.setAttribute('aria-busy',String(on));
   for(const selector of ['[data-prev]','[data-next]','[data-page]','[data-transcript]']){
     const el=$(selector);
     el.disabled=on||(el.matches('[data-prev]')&&page<=1)||(el.matches('[data-next]')&&page>=activePages);
   }
   if(!thumbsLoaded)thumbs.textContent=on?'正在加载页面…':'';
 }
 const closeMenus=bindDisclosureMenus(reader,'.lib-page-menu,.lib-reader-more');
 const locked=[];
 function lockBackground(on){if(!on){for(const [el,was] of locked.splice(0))el.inert=was;return;}if(locked.length)return;let current=reader;while(current.parentElement&&current!==document.body){for(const sibling of current.parentElement.children)if(sibling!==current){locked.push([sibling,sibling.inert]);sibling.inert=true;}current=current.parentElement;}}
 const dispose=()=>{if(stopped)return;stopped=true;closeMenus();lockBackground(false);events.abort();clearTimeout(timer);clearTimeout(resizeTimer);resizeObserver?.disconnect();channel?.close();for(const task of renders)task.cancel();ink?.destroy();lease?.release();document.body.classList.remove('library-focused','library-project');};
 // Install cleanup before awaiting a PDF so navigation can cancel a slow open.
 root.libraryDispose=dispose;
 function fail(e){if(stopped||e.name==='RenderingCancelledException')return;
  reader.setAttribute('aria-busy','false');
  if(!thumbsLoaded)thumbs.textContent='读取失败，请重试';
  $('.lib-reader-error').textContent=e.message||'读取失败，请重试';$('[data-retry]').hidden=false;status.textContent='读取失败';}
 function persist(){try{(fromQuestion?sessionStorage:localStorage).setItem(posKey,JSON.stringify({page,zoom,offset:area.scrollTop}))}catch{}}
 function focus(on){full=on;const play=$('[data-play]');if(play)play.textContent=on&&teacher?'授课中':playLabel;lockBackground(on||project);reader.classList.toggle('lib-expanded',on);document.body.classList.toggle('library-focused',on);$('[data-focus]').textContent=on?'退出专注':project?'退出投影':'专注';$('[data-focus-compact]').textContent=on?'退出专注':'专注阅读';wake();}
 function wake(){clearTimeout(timer);reader.classList.remove('controls-hidden');if(full||project)timer=setTimeout(()=>{if(reader.querySelector('details[open],.ink-text-editor:not([hidden])')||reader.querySelector('.lib-reader-tools:focus-within,.ink-tools:focus-within')||reader.dataset.drawing==='true')return;reader.classList.add('controls-hidden');},2500);}
 reader.addEventListener('pointermove',wake,{signal:events.signal,passive:true});reader.addEventListener('pointerdown',wake,{signal:events.signal,passive:true});reader.addEventListener('focusin',wake,{signal:events.signal});reader.addEventListener('focusout',wake,{signal:events.signal});
 async function readText(n){
  const generation=++textVersion,output=$('.lib-page-text');output.textContent='正在读取本页文字…';output.setAttribute('aria-busy','true');
  try{const p=await lease.pdf.getPage(filePage(n)),content=await p.getTextContent();if(stopped||generation!==textVersion)return;output.textContent=pdfPageText(content.items)||'本页没有可提取的文字。可切回原页查看图表与扫描内容。';}
  catch{if(!stopped&&generation===textVersion)output.textContent='文字暂未读取，请切回原页后重试。';}
  finally{if(!stopped&&generation===textVersion)output.setAttribute('aria-busy','false');}
 }
 $('[data-transcript]').onclick=()=>{textMode=!textMode;stage.hidden=textMode;$('.lib-page-text').hidden=!textMode;$('[data-transcript]').textContent=textMode?'查看原页':'查看本页文字';$('[data-transcript]').setAttribute('aria-pressed',String(textMode));$('[data-zoom]').disabled=textMode;$('[data-zoom-compact]').disabled=textMode;$('.lib-reader-more').open=false;if(textMode){if(lease)void readText(page);else $('.lib-page-text').textContent='正在打开原件，完成后显示本页文字…';}(textMode?$('.lib-page-text'):area).focus({preventScroll:true});};
 async function paint(p,canvas){const original=p.getViewport({scale:1}),width=Math.max(320,area.clientWidth-24),scale=Math.min(2.3,width/original.width*Math.min(devicePixelRatio||1,2)*zoom);const viewport=p.getViewport({scale});canvas.width=viewport.width;canvas.height=viewport.height;const task=p.render({canvasContext:canvas.getContext('2d'),viewport});renders.add(task);try{await task.promise;}finally{renders.delete(task);}}
 async function render(n,restore=false){
  const generation=++renderVersion;let nextInk,frame;
  status.textContent='载入中…';$('.lib-reader-error').textContent='';$('[data-retry]').hidden=true;
  try{
   const p=await lease.pdf.getPage(filePage(n));if(stopped||generation!==renderVersion)return;
   frame=document.createElement('div');frame.className='lib-page-frame lib-preparing';stage.append(frame);
   if(kind==='textbook'&&!project){const v=p.getViewport({scale:1});nextInk=await mountInk(frame,{api,put,post,userId:state.user.id,scope:{unitId,resourceId:r.fileId,page:n},background:c=>paint(p,c),aspect:v.width/v.height});}
   else{const c=document.createElement('canvas');c.className='lib-slide-canvas';c.setAttribute('aria-label',`第 ${n} 页`);frame.append(c);await paint(p,c);}
   if(stopped||generation!==renderVersion){nextInk?.destroy();frame.remove();return;}
   const oldInk=ink;oldInk?.checkpoint();void oldInk?.save().catch(()=>toast('上一页批注尚未同步，本机草稿已保留'));
   oldInk?.destroy();activeFrame?.remove();ink=nextInk;activeFrame=frame;frame.classList.remove('lib-preparing');page=n;requested=n;
   area.scrollTop=restore?(saved?.offset||0):0;area.scrollLeft=0;
   syncZoom();$('[data-page]').value=page;$('[data-page-label]').textContent=page;$('[data-page-total]').textContent=activePages;$('[data-page]').max=activePages;$('[data-prev]').disabled=page<=1;$('[data-next]').disabled=page>=activePages;status.textContent=usedFallback?`分章文件读取失败，已回退到原书第 ${filePage(n)} 页`:'';persist();
   loading(false);void populateThumbs();
   if(textMode)void readText(page);channel?.postMessage({type:'page',page,resource:r.fileId});
   // Warm adjacent PDF page/operator caches only. No offscreen full-document canvas allocation.
   for(const adjacent of [page+1,page-1])if(adjacent>0&&adjacent<=activePages)void lease.pdf.getPage(filePage(adjacent)).then(p=>p.getOperatorList()).catch(()=>{});
  }catch(e){nextInk?.destroy();frame?.remove();if(generation===renderVersion&&await recover(e,n))return;if(generation===renderVersion)fail(e);}
 }
 function refreshResolution(){const frame=activeFrame,n=page;repaint=repaint.catch(()=>{}).then(async()=>{if(stopped||!frame||frame!==activeFrame||!lease)return;const p=await lease.pdf.getPage(filePage(n));if(stopped||frame!==activeFrame)return;const canvas=frame.querySelector('.ink-background,.lib-slide-canvas');if(canvas)await paint(p,canvas);}).catch(fail);}
 async function openDocument(){
  const documentLease=await acquire(activeFileId,state.user.id,Boolean(r.deckId)&&activeFileId===r.fileId,events.signal);
  if(stopped){documentLease.release();return false;}
  lease=documentLease;return true;
 }
 async function recover(e,n){
  if(stopped||usedFallback||e?.name==='RenderingCancelledException'||!sourceResourcePage(r,n))return false;
  usedFallback=true;activeFileId=r.sourceFileId;requested=n;
  lease?.release();lease=undefined;
  if($('[data-reader-download]'))$('[data-reader-download]').href='/api/homework/files/'+encodeURIComponent(activeFileId)+'?download=1';
  try{if(await openDocument())await render(n,false);}catch(error){fail(error);}
  return true;
 }
 const change=n=>{if(!lease)return;if(!Number.isInteger(n)||n<1||n>activePages){$('[data-page]').value=page;return;}requested=n;return render(n);};
 $('[data-prev]').onclick=()=>change(requested-1);$('[data-next]').onclick=()=>change(requested+1);$('[data-page]').onchange=e=>{void change(+e.target.value);$('.lib-page-menu').open=false;};
 function syncZoom(){
   stage.style.setProperty('--reader-zoom',zoom);
   stage.classList.toggle('zoom',zoom>1);
   for(const control of reader.querySelectorAll('[data-zoom],[data-zoom-compact]')){
     control.textContent=zoom===1?'放大':kind==='slides'?'适应整页':'适应宽度';
     control.setAttribute('aria-pressed',String(zoom>1));
   }
 }
 $('[data-zoom-compact]').onclick=()=>{$('.lib-reader-more').open=false;$('[data-zoom]').click();};
 $('[data-zoom]').onclick=()=>{
   zoom=zoom===1?(matchMedia('(max-width:700px)').matches?2.25:1.5):1;
   syncZoom();persist();refreshResolution();
 };
 $('[data-focus-compact]').onclick=()=>{$('.lib-reader-more').open=false;$('[data-focus]').click();reader.focus({preventScroll:true});};
 $('[data-focus]').onclick=()=>{if(project){window.close();location.replace(`/teacher/#library/${unitId}/${topic.id}/slides`);}else focus(!full);};
 if($('[data-play]'))$('[data-play]').onclick=()=>{focus(true);reader.focus({preventScroll:true});};
 if($('[data-full]'))$('[data-full]').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await reader.requestFullscreen();}catch{focus(!full);}};
 async function load(){
  loading(true);$('[data-retry]').hidden=true;
  status.textContent='正在打开原件…';
  try{
   if(!lease&&!await openDocument())return;
   await render(requested,true);
   if(!stopped&&project&&activeFrame)channel?.postMessage({type:'ready',resource:r.fileId});
  }catch(e){if(!stopped&&!await recover(e,requested))fail(e);}
 }
 $('[data-retry]').onclick=()=>void load();
 reader.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!project)focus(false);reader.querySelectorAll('details').forEach(d=>d.open=false);return;}if(e.target.closest('input,textarea,select,button,summary')||!['ArrowLeft','ArrowRight','PageDown','PageUp'].includes(e.key))return;e.preventDefault();void change(requested+(['ArrowRight','PageDown'].includes(e.key)?1:-1));},{signal:events.signal});
 const connect=sid=>{channel?.close();channel=new BroadcastChannel('mike-project:'+sid);channel.onmessage=e=>{const m=e.data;if(m.resource!==r.fileId)return;if(m.type==='ready'&&!project){status.textContent='投影已连接';$('[data-project-fallback]').hidden=true;channel.postMessage({type:'page',resource:r.fileId,page});}if(project&&m.type==='page'&&m.page!==page&&Number.isInteger(m.page))void change(m.page);};};
 if($('[data-live-slide]'))$('[data-live-slide]').onclick=()=>previewLesson(state,state.classId,{kind:'slide',unit:unitId,file:r.fileId,page});
 if($('[data-project]'))$('[data-project]').onclick=()=>{const sid=crypto.randomUUID();connect(sid);const url=`/teacher/?projection=${sid}#library/${unitId}/${topic.id}/project${r.deckId?"/"+encodeURIComponent(r.deckId):""}`;const fallback=$('[data-project-fallback]');fallback.href=url;fallback.hidden=false;window.open(url,'_blank','noopener');$('.lib-reader-more').open=false;status.textContent='等待投影连接，可继续在本页授课';};
 if(project){lockBackground(true);reader.focus({preventScroll:true});document.body.classList.add('library-project');const sid=new URL(location.href).searchParams.get('projection');if(sid&&/^[\w-]{36}$/.test(sid))connect(sid);}
 menu.addEventListener('toggle',populateThumbs,{signal:events.signal});
 await load();if(stopped)return dispose;
 // Repaint the existing canvas after rotation or focus mode; keep notes and scroll position intact.
 let renderedWidth=area.clientWidth;resizeObserver=new ResizeObserver(()=>{if(Math.abs(area.clientWidth-renderedWidth)<2)return;renderedWidth=area.clientWidth;clearTimeout(resizeTimer);resizeTimer=setTimeout(refreshResolution,160);});resizeObserver.observe(area);
 async function drawThumb(b){
   if(stopped)return;
   try{
     const p=await lease.pdf.getPage(filePage(Number(b.dataset.number)));
     if(stopped)return;
     const v=p.getViewport({scale:100/p.getViewport({scale:1}).width}),c=b.querySelector('canvas');
     c.width=v.width;c.height=v.height;
     const task=p.render({canvasContext:c.getContext('2d'),viewport:v});
     renders.add(task);
     try{await task.promise;}finally{renders.delete(task);}
   }catch{} // A missing thumbnail must not block navigation.
 }
 async function populateThumbs(){
   if(stopped||!activeFrame||!lease||!menu.open||thumbsLoaded)return;
   thumbsLoaded=true;
   const wrap=thumbs;wrap.replaceChildren();
   // Long reviews can exceed 100 pages. Render only thumbnails near the viewport.
   const observer=typeof IntersectionObserver==='function'&&new IntersectionObserver(entries=>{
     for(const entry of entries)if(entry.isIntersecting){
       observer.unobserve(entry.target);
       void drawThumb(entry.target);
     }
   },{root:wrap,rootMargin:'80px'});
   if(observer)events.signal.addEventListener('abort',()=>observer.disconnect(),{once:true});
   for(let n=range[0];n<=range[1];n++){
     if(stopped)return;
     const b=document.createElement('button');b.type='button';b.dataset.number=n;
     b.innerHTML=`<canvas aria-hidden="true"></canvas><span>${n}</span>`;
     b.setAttribute('aria-label','第 '+n+' 页');
     b.onclick=()=>{void change(n);$('.lib-page-menu').open=false;};
     wrap.append(b);
     if(observer)observer.observe(b);else await drawThumb(b);
   }
 }
 area.addEventListener('scroll',persist,{signal:events.signal,passive:true});wake();return dispose;
}
