import {removeClosedDialog} from './workspace-dialogs.js';
import {questionMarker} from './question-marker.js';
import {textIndex,findText,highlightText} from './search-text.js';
let libraryPromise,importAttempt=0;

export async function pdfLibrary(){
 if(!libraryPromise){
   const retry=importAttempt++ ? '&retry='+importAttempt : '';
   libraryPromise=import('/assets/pdfjs/pdf.mjs?v=cbabeebf4df6'+retry).then(lib=>{
     lib.GlobalWorkerOptions.workerSrc='/assets/pdfjs/pdf.worker.mjs?v=43710009ea26'+retry;
     return lib;
   }).catch(error=>{libraryPromise=null;throw error;});
 }
 return libraryPromise;
}
const pdfOptions={cMapUrl:'/assets/pdfjs/cmaps/',cMapPacked:true,standardFontDataUrl:'/assets/pdfjs/standard_fonts/',wasmUrl:'/assets/pdfjs/wasm/',isEvalSupported:false};
export function openPDF(fileId,lib,query='',stream=false){
 return lib.getDocument({...pdfOptions,url:'/api/homework/files/'+encodeURIComponent(fileId)+query,disableAutoFetch:!stream,disableStream:!stream,rangeChunkSize:stream?262144:131072});
}
// Public unit records need not expose storage metadata. Bound full reads by
// the authenticated file response. Never fetch a teacher original here.
export async function reviewBytes(fileId,request=fetch,signal){
 if(globalThis.navigator?.connection?.saveData)return null;
 const response=await request('/api/homework/files/'+encodeURIComponent(fileId),{signal});
 if(!response.ok)throw Error('复习课件暂时无法打开，请检查权限或重试');
 const size=Number(response.headers.get('content-length'));
 if(size>0&&size<=6*1024*1024)return response.arrayBuffer();
 await response.body?.cancel().catch(()=>{});
 return null;
}
export function openReviewPDF(fileId,lib,data){
 return data?lib.getDocument({...pdfOptions,data}):openPDF(fileId,lib);
}
// Small teacher attachments can transfer while the PDF engine starts. Keep range
// reads for long scans and keep every file request scoped to the current reader.
export async function openAttachmentPDF(file,query,signal){
 const small=file.size>0 && file.size<=1024*1024;
 const data=small ? fetch('/api/homework/files/'+encodeURIComponent(file.id)+query,{signal}).then(response=>{
   if(!response.ok)throw Error('暂时无法读取本页');
   return response.arrayBuffer();
 }) : null;
 const [lib,bytes]=await Promise.all([pdfLibrary(),data]);
 signal.throwIfAborted();
 if(bytes)return lib.getDocument({...pdfOptions,data:bytes});
 // Allow a normal class-sized scan to keep arriving during reading. For long
 // books, unknown sizes, or data saver, fetch only requested ranges.
 const stream=file.size>0 && file.size<=8*1024*1024 && !navigator.connection?.saveData;
 return openPDF(file.id,lib,query,stream);
}
export function mountPDFReader(root,{fileId,title='作业题纸',hasPaperImage=false,storageKey='',positionKey=storageKey,initialPage=null,initialOffset=0,loadPosition,savePosition,dock=null}={}){
 const interactionEvents=new AbortController();let userInteracted=false;for(const name of ['pointerdown','keydown','wheel','touchstart'])root.addEventListener(name,e=>{userInteracted=true;if(name==='wheel'||((name==='pointerdown'||name==='touchstart')&&e.target.closest('.reader-scroll')))++jumpId;},{passive:true,signal:interactionEvents.signal});
 let pdfLib,rotation=0,panel="",matches=[],selectedMatch=-1,indexing=false,searchTimer,jumpId=0,thumbRunning=false;
 const textPromises=new Map(),thumbTasks=new Set();
 let layoutFrozen=false,layoutFrame=0,layoutAnchor;
 let replacement,lastPosition={page:1,offset:0,zoom:1,updatedAt:Date.now()};
 let destroyed=false,documentTask,doc,current=1,zoom=1,generation=0,busyCount=0,scheduled=false,timer,resizeTimer,searchId=0,dialog,placeholder,restoreFocus,restoring=true;
 const pages=[],active=new Map(),rendered=new Set(),textCache=new Map();
 root.classList.add('pdf-reader','reader-v2');root.classList.remove('reader-loaded','reader-error');root.setAttribute('role','region');root.setAttribute('aria-label',title+' PDF 阅读器');
 const glyph=(path)=>`<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
 root.innerHTML=`<div class="reader-toolbar"><div class="reader-tool-group"><button type="button" class="reader-tool reader-thumbnails" aria-expanded="false">${glyph('M4 3h6v7H4z M14 3h6v7h-6z M4 14h6v7H4z M14 14h6v7h-6z')}<span>页面</span></button><button type="button" class="reader-tool reader-search-toggle" aria-expanded="false">${glyph('M21 21l-6-6 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0')}<span>搜索</span></button><a class="reader-tool" href="/api/homework/files/${encodeURIComponent(fileId)}?download=1" download>${glyph('M12 3v12m-5-5 5 5 5-5 M4 17v4h16v-4')}<span>下载</span></a></div><div class="reader-paging"><button type="button" class="icon-btn reader-prev" aria-label="上一页">${glyph('m15 5-7 7 7 7')}</button><label><span class="sr-only">跳转页码</span><input class="reader-page-number" type="number" value="1" min="1" inputmode="numeric" aria-label="跳转页码"></label><span class="reader-total">/ —</span><button type="button" class="icon-btn reader-next" aria-label="下一页">${glyph('m9 5 7 7-7 7')}</button></div><div class="reader-zoom-controls"><button type="button" class="icon-btn reader-minus" aria-label="缩小 PDF">${glyph('M5 12h14')}</button><button type="button" class="reader-fit" aria-label="适合宽度"><output class="reader-zoom">100%</output></button><button type="button" class="icon-btn reader-plus" aria-label="放大 PDF">${glyph('M5 12h14M12 5v14')}</button></div><button type="button" class="reader-rotate icon-btn" aria-label="旋转题纸">${glyph('M20 7V3m0 4h-4 M20 7a8 8 0 1 0 0 10')}</button><button type="button" class="reader-fullscreen">全屏</button></div><p class="reader-status hint" role="status">正在打开题纸…</p><div class="reader-body"><aside class="reader-panel" hidden aria-label="题纸导航"><div class="reader-panel-head"><strong>页面</strong><button type="button" class="reader-panel-close icon-btn" aria-label="关闭阅读导航">${glyph('m6 6 12 12M18 6 6 18')}</button></div><div class="reader-search-content" hidden><div class="reader-find"><label><span class="sr-only">搜索题纸文字</span><input type="search" placeholder="搜索题纸文字" aria-label="搜索题纸文字"></label></div><div class="reader-match-tools"><output class="reader-match-count" aria-live="polite">输入关键词</output><button type="button" class="icon-btn reader-match-prev" aria-label="上一个匹配">↑</button><button type="button" class="icon-btn reader-match-next" aria-label="下一个匹配">↓</button></div><div class="reader-search-results" role="list" aria-label="搜索结果"></div></div><nav class="reader-outline" aria-label="PDF 页面目录"></nav></aside><div class="reader-scroll" role="region" tabindex="0" aria-label="题纸阅读区域"><div class="reader-stack"></div></div></div>`;
 const toolbar=root.querySelector('.reader-toolbar');
 const $=s=>root.querySelector(s)||toolbar.querySelector(s),scroll=$('.reader-scroll'),stack=$('.reader-stack'),status=$('.reader-status'),pageInput=$('.reader-page-number'),total=$('.reader-total'),outline=$('.reader-outline'),panelEl=$('.reader-panel'),searchInput=$('.reader-find input');
 // The FRQ desk owns one header. Keep the same buttons and PDF worker while
 // switching questions, moving the secondary controls into the page navigator.
 const compact=Boolean(dock);
 const thumbnails=$('.reader-thumbnails'),searchToggle=$('.reader-search-toggle');
 const paging=$('.reader-paging'),zoomControls=$('.reader-zoom-controls'),pdfFull=$('.reader-fullscreen');
 const pageNumber=document.createElement('span');
 let compactSize,extras;
 function placeToolbar(){
   if(!compact)return;
   if(dialog){
     root.prepend(toolbar);
     toolbar.append(pdfFull);
   }else{
     dock.querySelector('#mcq-question-heading').after(toolbar);
     extras.append(pdfFull);
   }
 }
 if(compact){
   root.classList.add('desk-pdf');
   toolbar.classList.add('desk-pager');
   toolbar.setAttribute('role','group');
   toolbar.setAttribute('aria-label','PDF 翻页与缩放');
   const group=$('.reader-tool-group'),heading=$('.reader-panel-head');
   const jump=pageInput.closest('label');
   thumbnails.replaceChildren(thumbnails.querySelector('svg'),pageNumber,total);
   thumbnails.title='页面缩略图、搜索与 PDF 工具';
   thumbnails.setAttribute('aria-label',thumbnails.title);
   thumbnails.setAttribute('aria-controls',panelEl.id='desk-pdf-pages');
   paging.querySelector('.reader-prev').after(thumbnails);
   const controls=document.createElement('div');
   controls.className='desk-page-controls';
   const pagesTab=document.createElement('button');
   pagesTab.type='button';pagesTab.textContent='页面';pagesTab.className='desk-pages-tab';
   pagesTab.onclick=()=>togglePanel('pages');
   const go=document.createElement('button');
   go.type='button';go.textContent='前往';
   go.onclick=()=>{gotoPage(pageInput.value);togglePanel('');thumbnails.focus({preventScroll:true})};
   controls.append(jump,go);
   heading.querySelector('strong').replaceWith(pagesTab,searchToggle);
   searchToggle.replaceChildren('搜索');
   extras=group;group.classList.add('desk-page-actions');
   const rotate=$('.reader-rotate');
   rotate.append('旋转');
   group.prepend(rotate);
   pdfFull.textContent='仅看 PDF';
   heading.after(controls,group);
   placeToolbar();
   const prev=$('.reader-prev'),next=$('.reader-next');
   const fit=()=>{
     const width=toolbar.parentElement.clientWidth;
     const narrow=width<535;
     // At the smallest splits keep the arrows next to the page list.
     const fold=width<350&&!dialog&&!document.body.classList.contains('frq-expanded');
     if(fold!==(prev.parentElement===heading)){
       if(fold)searchToggle.after(prev,next);
       else {thumbnails.before(prev);thumbnails.after(next);}
     }
     const dest=narrow?controls:toolbar;
     if(zoomControls.parentElement!==dest){
       if(narrow)controls.append(zoomControls);
       else paging.after(zoomControls);
     }
   };
   fit();
   compactSize=new ResizeObserver(fit);
   compactSize.observe(dock);
   compactSize.observe(root);
   const signal=interactionEvents.signal;
   for(const name of ['pointerdown','keydown'])toolbar.addEventListener(name,()=>{userInteracted=true;},{signal});
   document.addEventListener('pointerdown',e=>{
     if(panel&&!panelEl.contains(e.target)&&!thumbnails.contains(e.target))togglePanel('');
   },{capture:true,signal});
   document.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&panel&&!e.isComposing){
       e.preventDefault();e.stopPropagation();togglePanel('');thumbnails.focus({preventScroll:true});
     }
   },{capture:true,signal});
 }

 const fileURL='/api/homework/files/'+encodeURIComponent(fileId);
 if(hasPaperImage){
   const imageLink=document.createElement('a');imageLink.className='reader-tool';imageLink.href=fileURL+'?paperImage=1';imageLink.target='_blank';imageLink.rel='noopener';imageLink.textContent='整页图';imageLink.setAttribute('aria-label','在新窗口查看整页题纸图片');$('.reader-tool-group').append(imageLink);
 }
 let fallback;
 function showAlternative(){
   if(destroyed||!root.isConnected||rendered.size||fallback)return;
   fallback=document.createElement('div');fallback.className='reader-alternative';
   const original=document.createElement('a');original.href=fileURL;original.target='_blank';original.rel='noopener';original.textContent='在浏览器中打开原 PDF';fallback.append(original);
   if(hasPaperImage){
     const full=document.createElement('a');full.href=fileURL+'?paperImage=1';full.target='_blank';full.rel='noopener';full.setAttribute('aria-label','打开整页题纸大图');
     const img=document.createElement('img');img.alt=title+' · 完整题纸';img.src=full.href;img.onerror=()=>full.remove();full.append(img);fallback.append(full);
   }
   scroll.parentElement.append(fallback);
 }
 const slowTimer=hasPaperImage?setTimeout(showAlternative,5500):null;
 const marker=storageKey?questionMarker($('.reader-tool-group'),storageKey,message=>status.textContent=message):null;
 let cached;try{cached=JSON.parse(localStorage.getItem(positionKey)||'null');}catch{}
 let remotePromise=loadPosition?loadPosition().catch(()=>null):Promise.resolve(null);
 function position(){if(replacement)return replacement.position();if(layoutFrozen||!scroll.clientHeight||!scroll.clientWidth)return lastPosition;const page=pages[current-1];lastPosition={page:current,zoom,offset:page?Math.max(0,Math.min(1,(scroll.scrollTop-page.el.offsetTop)/Math.max(1,page.el.offsetHeight))):0,updatedAt:Date.now()};return lastPosition;}
 function persist(){if(destroyed||restoring||layoutFrozen||!doc)return;const value=position();try{if(positionKey)localStorage.setItem(positionKey,JSON.stringify(value));}catch{}clearTimeout(timer);timer=setTimeout(()=>savePosition?.(value)?.catch(()=>{}),700);}
 let selectedTop;
 function controls(){
  if(compact && pageNumber.textContent!==String(current)){
   pageNumber.textContent=current;
   thumbnails.setAttribute('aria-label','PDF 第 '+current+' 页，共 '+doc.numPages+' 页，打开页面与工具');
  }
  if(!compact||document.activeElement!==pageInput)pageInput.value=current;
  if(pageInput.max!==String(doc.numPages)){total.textContent='/ '+doc.numPages;pageInput.max=doc.numPages;}
  $('.reader-prev').disabled=current===1;$('.reader-next').disabled=current===doc.numPages;$('.reader-minus').disabled=zoom<=.65;$('.reader-plus').disabled=zoom>=4;$('.reader-zoom').textContent=Math.round(zoom*100)+'%';for(const button of outline.querySelectorAll('button'))button.setAttribute('aria-current',Number(button.dataset.page)===current?'page':'false');}
 function width(){return Math.max(160,scroll.clientWidth-(compact?12:24))*zoom;}
 function size(p){p.el.style.width=width()+'px';p.el.style.height=width()*p.ratio+'px';}
 function cancel(){generation++;for(const task of active.values())task.cancel();active.clear();for(const p of pages){p.canvas.width=0;p.canvas.height=0;p.canvas.style.visibility='hidden';p.el.classList.remove('is-rendered');p.layer?.cancel();p.layer=null;p.text.replaceChildren();p.highlights.replaceChildren();}rendered.clear();}
 async function content(index){
  if(!textPromises.has(index))textPromises.set(index,doc.getPage(index+1).then(p=>p.getTextContent()).then(c=>{textCache.set(index,textIndex(c.items));return c;}).catch(e=>{textPromises.delete(index);throw e;}));
  return textPromises.get(index);
 }
 function paintHighlights(index){
  const p=pages[index];if(!p?.layer)return;p.highlights.replaceChildren();const bounds=p.el.getBoundingClientRect();
  for(let m=0;m<matches.length;m++){const match=matches[m];if(match.page!==index)continue;
   for(const point of match.ranges){const div=p.layer.textDivs[point.item],node=div?.firstChild;if(!node||node.nodeType!==3)continue;
    const range=document.createRange();range.setStart(node,Math.min(point.start,node.length));range.setEnd(node,Math.min(point.end,node.length));
    for(const rect of range.getClientRects()){if(rect.width<.1||rect.height<.1)continue;const hit=document.createElement('span');hit.className='reader-highlight'+(m===selectedMatch?' active':'');hit.dataset.match=m;hit.style.cssText=`left:${rect.left-bounds.left}px;top:${rect.top-bounds.top}px;width:${rect.width}px;height:${rect.height}px`;p.highlights.append(hit);}
   }
  }
 }
 async function renderPage(index){
  const p=pages[index],stamp=generation;if(!p||destroyed||p.pending||active.has(index)||rendered.has(index))return;
  busyCount++;p.pending=true;active.set(index,{cancel(){}});
  try{const pdfPage=await doc.getPage(index+1);if(destroyed||stamp!==generation)return;
   const base=pdfPage.getViewport({scale:1,rotation:(pdfPage.rotate+rotation)%360});p.ratio=base.height/base.width;size(p);
   const displayWidth=width(),scale=displayWidth/base.width,pixelRatio=Math.min(devicePixelRatio||1,2,Math.sqrt(9000000/(displayWidth*displayWidth*p.ratio))),view=pdfPage.getViewport({scale:scale*pixelRatio,rotation:(pdfPage.rotate+rotation)%360});
   p.canvas.width=Math.ceil(view.width);p.canvas.height=Math.ceil(view.height);const task=pdfPage.render({canvasContext:p.canvas.getContext('2d'),viewport:view});active.set(index,task);await task.promise;if(destroyed||stamp!==generation)return;
   p.canvas.style.visibility='visible';p.el.classList.add('is-rendered');rendered.add(index);clearTimeout(slowTimer);fallback?.remove();fallback=null;
   const source=await content(index);if(destroyed||stamp!==generation)return;
   p.text.replaceChildren();p.text.style.setProperty('--total-scale-factor',scale);p.layer=new pdfLib.TextLayer({textContentSource:source,container:p.text,viewport:pdfPage.getViewport({scale,rotation:(pdfPage.rotate+rotation)%360})});await p.layer.render();if(destroyed||stamp!==generation)return;paintHighlights(index);
  }catch(e){if(!destroyed&&stamp===generation&&e?.name!=='RenderingCancelledException'&&e?.name!=='AbortException'){if(!rendered.has(index)){p.el.classList.add('render-failed');p.label.textContent='这一页暂未加载，点击重试';if(hasPaperImage)showAlternative();}else status.textContent='文字层未能打开，请重试阅读器；仍可按页查看。';}}
  finally{busyCount--;p.pending=false;if(stamp===generation)active.delete(index);schedule();}
 }
 function update(){
  scheduled=false;if(destroyed||layoutFrozen||!pages.length||!scroll.clientWidth||!scroll.clientHeight)return;
  let nearest=current-1;
  const travel=scroll.scrollHeight-scroll.clientHeight;
  if(travel>2){
   const center=scroll.scrollTop+Math.min(scroll.clientHeight*.25,140);nearest=0;
   for(let i=1;i<pages.length&&pages[i].el.offsetTop<=center;i++)nearest=i;
   if(travel-scroll.scrollTop<=2)nearest=pages.length-1;
   // Several pages can be visible at the bottom of a tall, narrow split.
   // Preserve a deliberate jump until the student actually scrolls.
   if(compact&&selectedTop===scroll.scrollTop)nearest=current-1;
   else selectedTop=undefined;
  }
  current=nearest+1;controls();
  const visible=pages.map((p,i)=>({i,d:Math.abs(i-nearest)})).filter(x=>x.d<=1).sort((a,b)=>a.d-b.d);
  for(const i of [...rendered])if(Math.abs(i-nearest)>1&&!pages[i].pending){pages[i].canvas.width=0;pages[i].canvas.height=0;pages[i].canvas.style.visibility='hidden';pages[i].el.classList.remove('is-rendered');pages[i].layer?.cancel();pages[i].layer=null;pages[i].text.replaceChildren();pages[i].highlights.replaceChildren();rendered.delete(i);}
  for(const {i} of visible)if(busyCount<2&&!rendered.has(i)&&!active.has(i)&&!pages[i].el.classList.contains('render-failed'))void renderPage(i);
 }
 function schedule(){if(!scheduled&&!destroyed){scheduled=true;requestAnimationFrame(update);}}
 function gotoPage(value,offset=0){if(replacement)return replacement.gotoPage(value,offset);if(!pages.length||destroyed)return;const parsed=Number(value),number=String(value).trim()&&Number.isFinite(parsed)?Math.max(1,Math.min(doc.numPages,Math.round(parsed))):current;current=number;offset=Number.isFinite(Number(offset))?Math.max(0,Math.min(1,Number(offset))):0;lastPosition={page:number,offset,zoom,updatedAt:Date.now()};if(layoutFrozen)layoutAnchor=lastPosition;scroll.scrollTop=pages[number-1].el.offsetTop+offset*pages[number-1].el.offsetHeight;if(compact)selectedTop=scroll.scrollTop;controls();schedule();persist();}
 function setZoom(value,anchor=position()){if(replacement)return replacement.setZoom(value,anchor);if(!pages.length||destroyed)return;layoutFrozen=true;zoom=Math.max(.65,Math.min(4,Number.isFinite(value)?value:zoom));cancel();for(const p of pages)size(p);gotoPage(anchor.page,anchor.offset);controls();cancelAnimationFrame(layoutFrame);layoutFrame=requestAnimationFrame(()=>{if(destroyed)return;const target=layoutAnchor;gotoPage(target.page,target.offset);layoutFrozen=false;schedule();persist();});}
 function closeFullscreen(){if(!dialog)return;const point=position();layoutFrozen=true;const activeDialog=dialog;dialog=null;activeDialog.close();placeholder.replaceWith(root);removeClosedDialog(activeDialog);root.classList.remove('reader-is-fullscreen');pdfFull.textContent=compact?'仅看 PDF':'全屏';placeToolbar();if(compact)restoreFocus=thumbnails;restoreFocus?.focus({preventScroll:true});if(pages.length)setZoom(zoom,point);else layoutFrozen=false;schedule();}
 function fullscreen(){if(replacement)return replacement.fullscreen();if(dialog){closeFullscreen();return;}const point=position();layoutFrozen=true;restoreFocus=document.activeElement;placeholder=document.createComment('PDF reading location');root.before(placeholder);dialog=document.createElement('dialog');dialog.className='pdf-fullscreen-dialog';dialog.setAttribute('aria-label',title+' 全屏阅读');dialog.append(root);placeToolbar();(document.querySelector(".homework-surface")||document.body).append(dialog);root.classList.add('reader-is-fullscreen');$('.reader-fullscreen').textContent='退出全屏';dialog.addEventListener('cancel',e=>{e.preventDefault();closeFullscreen();});dialog.showModal();$('.reader-fullscreen').focus();if(pages.length)setZoom(zoom,point);else layoutFrozen=false;schedule();}
 function searchSummary(){const count=$('.reader-match-count');count.textContent=indexing?'已找到 '+matches.length+' 处 · 搜索中…':matches.length?`${selectedMatch+1} / ${matches.length}`:searchInput.value.trim()?'没有匹配的文字':'输入关键词';$('.reader-match-prev').disabled=$('.reader-match-next').disabled=!matches.length;}
 function drawResults(){searchSummary();const container=$('.reader-search-results');container.innerHTML=matches.map((m,i)=>`<button type="button" class="reader-search-result" role="listitem" data-result="${i}" aria-current="${i===selectedMatch}"><strong>第 ${m.page+1} 页 <small>· ${i+1}</small></strong><span>${highlightText(m.snippet,searchInput.value)}</span></button>`).join('');container.querySelectorAll('[data-result]').forEach(b=>b.onclick=()=>jumpMatch(Number(b.dataset.result),true));}
 async function jumpMatch(index,closeSheet=false){
  if(!matches.length||destroyed)return;const sequence=++jumpId,match=matches[(index+matches.length)%matches.length];selectedMatch=(index+matches.length)%matches.length;
  if(closeSheet&&(compact||matchMedia('(max-width:700px)').matches)){searchInput.blur();togglePanel('',true);if(compact)thumbnails.focus({preventScroll:true});}
  drawResults();gotoPage(match.page+1);for(let n=0;n<100;n++){if(destroyed||sequence!==jumpId)return;const p=pages[match.page];if(p.layer&&!p.pending){paintHighlights(match.page);const hit=p.highlights.querySelector('[data-match="'+selectedMatch+'"]');if(hit){const rect=hit.getBoundingClientRect(),viewport=scroll.getBoundingClientRect();const y=scroll.scrollTop+rect.top-viewport.top-scroll.clientHeight*.27;scroll.scrollTo({top:y,left:Math.max(0,scroll.scrollLeft+rect.left-viewport.left-scroll.clientWidth*.35),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});persist();}return;}schedule();await new Promise(r=>setTimeout(r,25));}
 }
 async function find(){
  const sequence=++searchId;++jumpId;matches=[];selectedMatch=-1;for(const i of rendered)paintHighlights(i);const term=searchInput.value.trim();indexing=!!term;drawResults();if(!term||!doc||destroyed)return;
  let hasText=false,autoJumped=false;
  try{for(let i=0;i<doc.numPages;i++){await content(i);if(destroyed||sequence!==searchId)return;const index=textCache.get(i);hasText ||=!!index.text.trim();matches.push(...findText(index,term).map(m=>({...m,page:i})));if(matches.length&&selectedMatch<0)selectedMatch=0;drawResults();for(const n of rendered)paintHighlights(n);if(matches.length&&!autoJumped){autoJumped=true;void jumpMatch(0);}await new Promise(r=>setTimeout(r,0));}
   indexing=false;drawResults();if(!hasText){$('.reader-match-count').textContent='扫描题纸暂无文字层';$('.reader-search-results').textContent='可从页面缩略图翻页、放大查看。这份 PDF 暂不支持文字搜索。';}
  }catch{if(sequence===searchId){indexing=false;$('.reader-match-count').textContent='搜索未完成';$('.reader-search-results').textContent='部分文字暂未加载，请重新搜索。已找到的结果仍可查看。';}}
 }
 function togglePanel(next,keepSearch=false){
  position();const oldWidth=scroll.clientWidth,prior=panel;panel=next;root.dataset.panel=panel;panelEl.hidden=!panel;
  $('.reader-thumbnails').setAttribute('aria-expanded',String(panel==='pages'));$('.reader-search-toggle').setAttribute('aria-expanded',String(panel==='search'));
  if(compact){
   thumbnails.setAttribute('aria-expanded',String(Boolean(panel)));
   $('.desk-pages-tab').setAttribute('aria-pressed',String(panel==='pages'));
   searchToggle.setAttribute('aria-pressed',String(panel==='search'));
   if(!panel)pageInput.value=current;
  }else $('.reader-panel-head strong').textContent=panel==='search'?'搜索题纸':'页面';
  outline.hidden=panel!=='pages';$('.reader-search-content').hidden=panel!=='search';
  if(prior==='search'&&next!=='search'&&!keepSearch){++searchId;++jumpId;clearTimeout(searchTimer);indexing=false;matches=[];selectedMatch=-1;for(const n of rendered)paintHighlights(n);}
  if(next==='pages'){
    if(compact&&pages[current-1]){
      const thumb=pages[current-1].thumb;
      outline.scrollTop+=thumb.getBoundingClientRect().top-outline.getBoundingClientRect().top-8;
    }
    void drawThumbnails();
  }if(next==='search'){searchInput.focus({preventScroll:true});if(searchInput.value.trim())void find();}
  requestAnimationFrame(()=>{if(!destroyed&&doc&&Math.abs(scroll.clientWidth-oldWidth)>1)setZoom(zoom,lastPosition);});
 }
 async function drawThumbnails(){if(thumbRunning||!doc||destroyed||panel!=='pages')return;thumbRunning=true;
  try{const box=outline.getBoundingClientRect();for(const p of pages){if(destroyed||panel!=='pages')break;const rect=p.thumb.getBoundingClientRect();if(rect.bottom<box.top-200||rect.top>box.bottom+200)continue;if(p.thumb.dataset.ready==='true')continue;
   const page=await doc.getPage(Number(p.el.dataset.page)),view=page.getViewport({scale:1});const canvas=p.thumb.querySelector('canvas'),thumbView=page.getViewport({scale:180/view.width});canvas.width=Math.ceil(thumbView.width);canvas.height=Math.ceil(thumbView.height);const task=page.render({canvasContext:canvas.getContext('2d'),viewport:thumbView});thumbTasks.add(task);try{await task.promise;p.thumb.dataset.ready='true';}catch{}finally{thumbTasks.delete(task);}
  }}finally{thumbRunning=false;}
 }
 root.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel){e.preventDefault();e.stopPropagation();const b=panel==='pages'?$('.reader-thumbnails'):$('.reader-search-toggle');togglePanel('');b.focus({preventScroll:true});}},{signal:interactionEvents.signal});
 pdfFull.onclick=()=>{if(compact&&panel)togglePanel('');fullscreen()};$('.reader-prev').onclick=()=>{++jumpId;gotoPage(current-1);};$('.reader-next').onclick=()=>{++jumpId;gotoPage(current+1);};if(!compact)pageInput.onchange=()=>gotoPage(pageInput.value);pageInput.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();gotoPage(pageInput.value);if(compact){togglePanel('');thumbnails.focus({preventScroll:true});}}};
 $('.reader-minus').onclick=()=>setZoom(zoom/1.25);$('.reader-plus').onclick=()=>setZoom(zoom*1.25);$('.reader-fit').onclick=()=>{setZoom(1);scroll.scrollLeft=0;};$('.reader-rotate').onclick=()=>{rotation=(rotation+90)%360;marker?.repaint();for(const p of pages)p.ratio=1/p.ratio;setZoom(zoom);};
 thumbnails.onclick=()=>{
  togglePanel(panel==='pages'||(compact&&panel)?'':'pages');
  if(compact&&panel)$('.desk-pages-tab').focus({preventScroll:true});
 };searchToggle.onclick=()=>togglePanel(!compact&&panel==='search'?'':'search');$('.reader-panel-close').onclick=()=>{const focus=compact||panel==='pages'?$('.reader-thumbnails'):$('.reader-search-toggle');togglePanel('');focus.focus({preventScroll:true});};
 searchInput.oninput=()=>{++searchId;++jumpId;matches=[];selectedMatch=-1;indexing=!!searchInput.value.trim();drawResults();for(const n of rendered)paintHighlights(n);clearTimeout(searchTimer);searchTimer=setTimeout(()=>{searchTimer=null;void find();},180);};searchInput.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(searchTimer){clearTimeout(searchTimer);searchTimer=null;}if(matches.length)void jumpMatch(selectedMatch+(e.shiftKey?-1:1));else void find();}if(e.key==='Escape'){e.preventDefault();togglePanel('');$('.reader-search-toggle').focus();}};
 $('.reader-match-prev').onclick=()=>jumpMatch(selectedMatch-1);$('.reader-match-next').onclick=()=>jumpMatch(selectedMatch+1);outline.addEventListener('scroll',()=>void drawThumbnails(),{passive:true});
 scroll.addEventListener('scroll',()=>{schedule();requestAnimationFrame(persist);},{passive:true});scroll.addEventListener('dblclick',e=>{if(e.target.closest('.reader-leaf')&&!e.target.closest('.mark-layer.active'))setZoom(zoom>1?1:2);});
 let pinch=null;const distance=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 scroll.addEventListener('touchstart',e=>{if(e.touches.length===2){pinch={distance:distance(e.touches),zoom};e.stopPropagation();}},{passive:true});
 scroll.addEventListener('touchmove',e=>{if(pinch&&e.touches.length===2){e.preventDefault();e.stopPropagation();pinch.next=Math.max(.65,Math.min(4,pinch.zoom*distance(e.touches)/pinch.distance));stack.style.transformOrigin='top left';stack.style.transform=`scale(${pinch.next/zoom})`;$('.reader-zoom').textContent=Math.round(pinch.next*100)+'%';}},{passive:false});
 const finishPinch=()=>{if(pinch){const next=pinch.next;pinch=null;stack.style.transform='';if(next)setZoom(next);}};scroll.addEventListener('touchend',finishPinch);scroll.addEventListener('touchcancel',finishPinch);
 const observer=new ResizeObserver(()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(doc&&scroll.clientWidth>0)setZoom(zoom,lastPosition);},120);});observer.observe(scroll);
 function destroy(){clearTimeout(slowTimer);fallback?.remove();if(replacement){replacement.destroy();replacement=null;}if(destroyed)return;const value=doc?position():null;if(value&&!restoring){try{if(positionKey)localStorage.setItem(positionKey,JSON.stringify(value));}catch{}savePosition?.(value)?.catch(()=>{});}clearTimeout(timer);clearTimeout(resizeTimer);observer.disconnect();interactionEvents.abort();clearTimeout(searchTimer);++jumpId;for(const t of thumbTasks)t.cancel();closeFullscreen();compactSize?.disconnect();if(compact)toolbar.remove();cancelAnimationFrame(layoutFrame);cancel();destroyed=true;searchId++;void documentTask?.destroy().catch(()=>{});}
 const ready=(async()=>{try{
  const lib=await pdfLibrary();pdfLib=lib;if(destroyed||!root.isConnected)return {destroy};documentTask=openPDF(fileId,lib);doc=await documentTask.promise;if(destroyed||!root.isConnected){destroy();return {destroy};}
  const first=await doc.getPage(1);if(destroyed||!root.isConnected)return {destroy};const view=first.getViewport({scale:1});
  for(let i=0;i<doc.numPages;i++){const el=document.createElement('div');el.className='reader-leaf';el.dataset.page=i+1;const canvas=document.createElement('canvas');canvas.setAttribute('role','img');canvas.setAttribute('aria-label',title+' · 第 '+(i+1)+' 页');const label=document.createElement('button');label.type='button';label.className='reader-page-placeholder';label.textContent='第 '+(i+1)+' 页 · 等待加载';label.onclick=()=>{el.classList.remove('render-failed');void renderPage(i);};const text=document.createElement('div'),highlights=document.createElement('div');text.className='reader-text-layer';highlights.className='reader-highlights';highlights.setAttribute('aria-hidden','true');el.append(canvas,text,highlights,label);stack.append(el);marker?.attachPage(el,'page-'+i,()=>rotation);const p={el,canvas,label,text,highlights,ratio:view.height/view.width};pages.push(p);size(p);const button=document.createElement('button');button.type='button';button.className='reader-outline-page';button.dataset.page=i+1;button.setAttribute('aria-label','第 '+(i+1)+' 页缩略图');button.innerHTML='<canvas aria-hidden="true"></canvas><span>第 '+(i+1)+' 页</span>';button.onclick=()=>{++jumpId;if(compact||matchMedia('(max-width:700px)').matches)togglePanel('');gotoPage(i+1);if(compact)thumbnails.focus({preventScroll:true});};p.thumb=button;outline.append(button);}
  // Paint the first page immediately; account restoration has a bounded wait.
  schedule();const remote=await Promise.race([remotePromise,new Promise(resolve=>setTimeout(()=>resolve(null),1200))]);if(destroyed)return {destroy};const remembered=cached&&(!remote||cached.updatedAt>Date.parse(remote.updatedAt))?cached:remote;const chosen=userInteracted?position():null,page=chosen?.page||initialPage||remembered?.page||1,offset=chosen?chosen.offset:initialPage?initialOffset:remembered?.offset||0;zoom=chosen?.zoom||Math.max(.65,Math.min(4,Number(cached?.zoom)||1));cancel();for(const p of pages)size(p);gotoPage(page,offset);restoring=false;root.classList.add('reader-loaded');status.textContent=initialPage?'已定位到题目所在页。':remembered?'已恢复上次阅读位置。':doc.numPages+' 页题纸 · 支持放大和全屏阅读。';controls();if(panel==='pages')void drawThumbnails();if(panel==='search'&&searchInput.value.trim())void find();
 }catch(e){if(!destroyed){root.classList.add('reader-error');status.textContent=e?.name==='PasswordException'?'这份 PDF 有密码保护，请老师上传可直接阅读的学生版。':'题纸暂时无法预览，可以重试或下载原件。';const button=document.createElement('button');button.type='button';button.className='secondary';button.textContent='重新打开题纸';button.onclick=()=>{destroy();replacement=mountPDFReader(root,{fileId,title,hasPaperImage,storageKey,positionKey,initialPage,initialOffset,loadPosition,savePosition,dock});};showAlternative();(fallback||scroll).prepend(button);}}
 })();
 // An adjacent FRQ may use the same file. Update the pending target too if
 // the student switched questions before the PDF worker finished opening it.
 function showQuestionPage(page){
  if(replacement)return replacement.showQuestionPage(page);
  if(destroyed)return;
  if(dialog)closeFullscreen();
  if(panel)togglePanel('');
  ++jumpId;
  userInteracted=false;
  initialPage=page;
  initialOffset=0;
  pinch=null;
  stack.style.transform='';
  scroll.scrollLeft=0;
  gotoPage(page);
 }
 return {gotoPage,setZoom,destroy,position,fullscreen,ready,showQuestionPage};
}
