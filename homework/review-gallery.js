import {escapeHTML as escape} from './search-text.js';
import {bindDisclosureMenus} from './disclosure-menu.js?v=turn-1218';
import {openAttachmentPDF} from './pdf-reader.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function mountReviewGallery(root,{files=[],selectedPages=null,text='',storageKey='',initialFileId='',label='学生作答',fullscreen=true,fitContent=false,marker=null,imageLoader=null,questionSlices=false,continuous=false}={}) {
  root.setAttribute('aria-label',label);
  // Expand only the authorized selection, in its supplied order. Continuous
  // reading is opt-in: student submissions retain their original page keys.
  const parts=files.flatMap(f=>{
    const count=f.mime==='application/pdf'?Math.max(1,f.pages||1):1;
    const numbers=files.length===1&&selectedPages?.length?selectedPages:Array.from({length:count},(_,i)=>i+1);
    return numbers.map(page=>({file:f,page,key:f.id+':'+page}));
  });
  const stacked=parts.length>1&&!text.trim()&&(continuous||
    questionSlices&&files.every(f=>f.mime.startsWith('image/')));
  const pages=stacked?[{file:files[0],key:'slices:'+JSON.stringify(parts.map(p=>p.key))}]:parts;
  if(text.trim())pages.push({text,key:'text'});
  let persistTimer;let current=0,stamp=0,destroyed=false,asset=null,pdfRender=null,renderTimer,resizeFrame,gestureFrame,gesture=null,drag=null,lastTap=null;
  const reading=new AbortController(),docs=new Map(),images=new Map(),positions=new Map();let zoom=1,rotation=0,mode='width';
  let cached;try{cached=JSON.parse(sessionStorage.getItem(storageKey));}catch{}
  if(cached?.positions)for(const [k,v] of cached.positions)positions.set(k,v);
  if(Number.isInteger(cached?.current))current=clamp(cached.current,0,Math.max(0,pages.length-1));
  if(initialFileId){const index=pages.findIndex(p=>p.file?.id===initialFileId);if(index>=0)current=index;}
  root.innerHTML=`<div class="rv-viewport" tabindex="0" aria-label="${escape(label)}，可滚动和缩放"><div class="rv-stage"></div></div><div class="rv-image-status" role="status" aria-live="polite"></div><div class="rv-gallery-bar"><button type="button" data-gallery="prev" aria-label="上一页">‹</button><nav class="rv-page-strip" aria-label="${escape(label)}页码">${pages.map((p,i)=>`<button type="button" data-page="${i}" aria-label="${p.text?'文字':'第 '+(i+1)+' 页'}">${p.text?'文字':i+1}</button>`).join('')}</nav><button type="button" data-gallery="next" aria-label="下一页">›</button><button type="button" data-gallery="album" aria-expanded="false" aria-label="查看全部 ${pages.length} 页" title="展开所有页面">全部页 <span class="rv-page-count">${pages.length}</span></button><span class="rv-tool-divider"></span><button type="button" data-gallery="minus" aria-label="缩小${escape(label)}">−</button><output class="rv-zoom" aria-label="缩放比例">100%</output><button type="button" data-gallery="plus" aria-label="放大${escape(label)}">＋</button><button type="button" data-gallery="fit" class="rv-fit">整页</button><button type="button" data-gallery="fullscreen" aria-label="全屏浏览${escape(label)}" aria-pressed="false">⛶</button><details class="rv-gallery-more"><summary aria-label="更多图片工具">⋯</summary><div><button type="button" data-gallery="width">适应宽度</button><button type="button" data-gallery="page">查看整页</button><button type="button" data-gallery="rotate">旋转预览</button><a class="rv-download" download>下载原件</a></div></details></div><div class="rv-album" hidden role="region" aria-label="${escape(label)}所有页面"><div class="rv-album-head"><strong>${escape(label)} · 页面</strong><button type="button" data-gallery="album-close" aria-label="收起页面相册">收起</button></div><div class="rv-thumbnails">${(stacked?[]:pages).map((p,i)=>`<button type="button" data-thumb="${i}">${p.text?'<span class="rv-thumb-symbol">Aa</span>':p.file.mime==='application/pdf'?`<span class="rv-thumb-symbol">PDF <small>${p.page}</small></span>`:`<img loading="lazy" decoding="async" src="/api/homework/files/${encodeURIComponent(p.file.id)}?thumb=1" alt="">`}<span>${p.text?'文字':'第 '+(i+1)+' 页'}</span></button>`).join('')}</div></div>`;
  const disposeMenu=bindDisclosureMenus(root,'.rv-gallery-more');
  const $=s=>root.querySelector(s),viewport=$('.rv-viewport'),stage=$('.rv-stage'),status=$('.rv-image-status');
  if(!fullscreen)$('[data-gallery=fullscreen]').hidden=true;
  const sourceUrl=p=>'/api/homework/files/'+encodeURIComponent(p.file.id);
  if(stacked){
    root.dataset.singlePage='';
    for(const el of root.querySelectorAll('[data-gallery=prev],[data-gallery=next],[data-gallery=album],.rv-page-strip,.rv-tool-divider'))el.hidden=true;
    const first=$('.rv-download');
    files.forEach((file,i)=>{
      const link=i?first.cloneNode():first;
      link.textContent=files.length===1?'下载原件':(file.mime==='application/pdf'?'下载 PDF ':'下载原图 ')+(i+1);
      link.href=sourceUrl({file})+'?download=1';
      if(i)first.parentElement.append(link);
    });
    first.parentElement.style.cssText='max-height:min(45vh,320px);overflow:auto';
  }
  function remember(){if(!asset||!pages[current])return;positions.set(pages[current].key,{zoom,rotation,mode,left:viewport.scrollLeft,top:viewport.scrollTop});clearTimeout(persistTimer);persistTimer=setTimeout(()=>{try{sessionStorage.setItem(storageKey,JSON.stringify({current,positions:[...positions]}));}catch{}},150);}
  function dimensions(){const turned=rotation%180!==0;return {w:turned?asset.h:asset.w,h:turned?asset.w:asset.h};}
  function fitScale(){const {w,h}=dimensions(),width=Math.max(120,viewport.clientWidth-24);return mode==='page'?Math.min(width/w,Math.max(120,viewport.clientHeight-24)/h):width/w;}
  function layout(){if(!asset||asset.text)return;const {w,h}=dimensions();if(fitContent){const preferred=Math.ceil(Math.max(120,viewport.clientWidth-24)*h/w+24+$('.rv-gallery-bar').offsetHeight)+'px';if(root.parentElement.style.getPropertyValue('--question-height')!==preferred)root.parentElement.style.setProperty('--question-height',preferred);}const scale=fitScale()*zoom;stage.style.width=w*scale+'px';stage.style.height=h*scale+'px';asset.el.style.width=asset.w+'px';asset.el.style.height=asset.h+'px';asset.el.style.transform=`translate(-50%,-50%) rotate(${rotation}deg) scale(${scale})`;controls();}
  function controls(){
    root.querySelectorAll('[data-page]').forEach((b,i)=>b.setAttribute('aria-current',i===current?'page':'false'));
    root.querySelectorAll('[data-thumb]').forEach((b,i)=>b.setAttribute('aria-current',i===current?'page':'false'));
    $('[data-gallery=prev]').disabled=current<=0;$('[data-gallery=next]').disabled=current>=pages.length-1;
    const disabled=!asset||!!asset.text;for(const action of ['minus','plus','fit','width','page','rotate'])$(`[data-gallery=${action}]`).disabled=disabled;
    $('[data-gallery=minus]').disabled=disabled||zoom<=.5;$('[data-gallery=plus]').disabled=disabled||zoom>=4;
    $('.rv-zoom').textContent=disabled?'—':Math.round(zoom*100)+'%';$('.rv-fit').textContent=mode==='page'?'宽度':'整页';
    const p=pages[current];
    if(root.closest('.review-studio')){
      root.toggleAttribute('data-single-page',pages.length<=1);
      root.toggleAttribute('data-text-only',!p?.file);
      $('.rv-gallery-bar').hidden=pages.length<=1&&!p?.file;
    }
    $('.rv-download').hidden=!p?.file;if(p?.file)$('.rv-download').href=sourceUrl(p)+'?download=1';
    const selected=$('.rv-page-strip [aria-current=page]'),strip=$('.rv-page-strip');if(selected){if(selected.offsetLeft<strip.scrollLeft)strip.scrollLeft=selected.offsetLeft;else if(selected.offsetLeft+selected.offsetWidth>strip.scrollLeft+strip.clientWidth)strip.scrollLeft=selected.offsetLeft+selected.offsetWidth-strip.clientWidth;}
    viewport.setAttribute('aria-label',p?.text?label+'文字':`${label}第 ${current+1} 页，共 ${pages.length} 页，可滚动和缩放`);
  }
  function changeView(fn,point){
    if(!asset||asset.text)return;const box=viewport.getBoundingClientRect(),old=stage.getBoundingClientRect();const x=point?.x??box.left+viewport.clientWidth/2,y=point?.y??box.top+Math.min(viewport.clientHeight/2,240);
    const rx=(x-old.left)/old.width,ry=(y-old.top)/old.height;fn();layout();const next=stage.getBoundingClientRect();viewport.scrollLeft+=next.left+rx*next.width-x;viewport.scrollTop+=next.top+ry*next.height-y;remember();
    clearTimeout(renderTimer);renderTimer=setTimeout(()=>void renderPDF(),80);
  }
  function setZoom(value,point){changeView(()=>{zoom=clamp(value,.5,4);},point);}
  async function imageFor(p,priority='auto'){if(imageLoader)return imageLoader(p.file,priority);if(!images.has(p.file.id)){const img=new Image();img.decoding='async';img.fetchPriority=priority;img.draggable=false;img.alt=label;const ready=new Promise((resolve,reject)=>{img.onload=()=>resolve(img);img.onerror=()=>{images.delete(p.file.id);reject(Error('图片暂未加载，请重试'));};});img.src=sourceUrl(p);images.set(p.file.id,ready);}return images.get(p.file.id);}
  async function pdfFor(p){
    const id=p.file.id;
    let opening=docs.get(id);
    if(!opening){opening=openAttachmentPDF(p.file,'',reading.signal);docs.set(id,opening);}
    try{return await (await opening).promise;}
    catch(error){
      if(docs.get(id)===opening){docs.delete(id);void opening.then(task=>task.destroy()).catch(()=>{});}
      throw error;
    }
  }
  async function renderPDF(){
    if(asset?.refreshSlices){asset.refreshSlices();return;}
    const target=asset,token=stamp;if(!target?.pdf||destroyed)return;pdfRender?.cancel();const canvas=document.createElement('canvas'),scale=fitScale()*zoom,density=Math.min(devicePixelRatio||1,2,Math.sqrt(9000000/(target.w*target.h*scale*scale))),view=target.pdf.getViewport({scale:scale*density});canvas.width=Math.ceil(view.width);canvas.height=Math.ceil(view.height);const task=target.pdf.render({canvasContext:canvas.getContext('2d'),viewport:view});pdfRender=task;
    try{await task.promise;if(destroyed||token!==stamp||target!==asset)return;canvas.className='rv-sheet';canvas.setAttribute('role','img');canvas.setAttribute('aria-label',label+' PDF，第 '+pages[current].page+' 页');target.el.replaceWith(canvas);target.el=canvas;layout();status.textContent='';}
    catch(e){if(e.name!=='RenderingCancelledException'&&token===stamp&&!destroyed)showError('PDF 页面暂未加载，请重试');}
    finally{if(pdfRender===task)pdfRender=null;}
  }
  function showSlices(token,position){
    const el=document.createElement('div');
    el.className='rv-sheet rv-slices';
    const slices=parts.map(({file,page,key},i)=>{
      const part=document.createElement('div');
      part.className='rv-slice';
      part.textContent='正在加载第 '+(i+1)+' 张…';
      el.append(part);
      const pdf=file.mime==='application/pdf';
      return {file,page,key,part,pdf,index:i,height:pdf?1294:240,ready:false};
    });
    stage.append(el);
    asset={w:1000,h:0,el};
    const active=()=>!destroyed&&stamp===token;
    const imageParts=slices.filter(s=>!s.pdf);
    let remaining=imageParts.length,next=0;
    viewport.scrollLeft=0;viewport.scrollTop=0;
    function arrange(){
      asset.h=slices.reduce((h,s)=>h+s.height,0);
      let top=0;
      for(const slice of slices){
        slice.start=top/asset.h;
        top+=slice.height;
        slice.end=top/asset.h;
        slice.part.style.height=slice.height+'px';
      }
      layout();
      marker?.repaint();
    }
    // Never build a single giant bitmap. Keep nearby PDF pages sharp at the
    // current zoom, release distant canvases and cap concurrent PDF.js renders.
    const nearby=new Set();
    const pending=new Set();
    let painting=0;
    function retryPart(slice,reload){
      const retry=document.createElement('button');
      retry.type='button';
      retry.textContent='第 '+(slice.index+1)+' 张未加载，重试';
      retry.onclick=()=>{retry.disabled=true;reload();};
      slice.part.replaceChildren(retry);
    }
    function enqueue(slice){
      if(!active()||!nearby.has(slice)||slice.failed)return;
      pending.add(slice);
      pump();
    }
    function pump(){
      while(active()&&painting<2&&pending.size){
        const slice=[...pending].find(s=>!s.busy);
        if(!slice)return;
        pending.delete(slice);
        slice.busy=true;painting++;
        void paint(slice).finally(()=>{slice.busy=false;painting--;pump();});
      }
    }
    async function paint(slice){
      const visible=()=>active()&&nearby.has(slice);
      try{
        const doc=await pdfFor(slice);
        if(!visible())return;
        const page=await doc.getPage(slice.page);
        if(!visible())return;
        const size=page.getViewport({scale:1});
        const height=asset.w*size.height/size.width;
        if(slice.height!==height){
          // A PDF can mix page sizes. Keep the text under the reader's eye
          // fixed when a previous page finishes measuring above the viewport.
          const shift=rotation===0&&mode==='width'&&slice.part.getBoundingClientRect().bottom<=viewport.getBoundingClientRect().top
            ? (height-slice.height)*fitScale()*zoom : 0;
          slice.height=height;arrange();
          if(shift)viewport.scrollTop+=shift;
        }
        const width=asset.w*fitScale()*zoom*Math.min(devicePixelRatio||1,2);
        const pixels=Math.min(3500000,9000000/Math.max(1,nearby.size));
        const scale=Math.min(width/size.width,Math.sqrt(pixels/(size.width*size.height)),4096/Math.max(size.width,size.height));
        const view=page.getViewport({scale});
        if(slice.canvas?.width===Math.ceil(view.width))return;
        if(!view.width||!view.height)throw Error('无法显示空白页');
        const canvas=document.createElement('canvas');
        canvas.width=Math.ceil(view.width);canvas.height=Math.ceil(view.height);
        canvas.setAttribute('role','img');
        canvas.setAttribute('aria-label',label+' PDF，第 '+slice.page+' 页');
        slice.task=page.render({canvasContext:canvas.getContext('2d'),viewport:view});
        await slice.task.promise;
        if(!visible())return;
        if(slice.canvas)slice.canvas.width=0;
        slice.part.replaceChildren(canvas);
        slice.canvas=canvas;
      }catch(error){
        if(!visible()||error.name==='RenderingCancelledException')return;
        slice.failed=true;slice.canvas=null;
        retryPart(slice,()=>{slice.failed=false;enqueue(slice);});
      }finally{slice.task=null;}
    }
    function observePages(){
      const byPart=new Map(slices.filter(s=>s.pdf).map(s=>[s.part,s]));
      const observer=new IntersectionObserver(entries=>{
        if(!active())return;
        for(const entry of entries){
          const s=byPart.get(entry.target);
          if(entry.isIntersecting){nearby.add(s);continue;}
          nearby.delete(s);pending.delete(s);s.task?.cancel();
          if(s.canvas){
            s.canvas.width=0;s.canvas.remove();s.canvas=null;
          }
        }
        nearby.forEach(enqueue);
      },{root:viewport,rootMargin:'320px'});
      for(const part of byPart.keys())observer.observe(part);
      asset.refreshSlices=()=>nearby.forEach(enqueue);
      reading.signal.addEventListener('abort',()=>{
        observer.disconnect();
        for(const s of nearby)s.task?.cancel();
        nearby.clear();pending.clear();
      },{once:true});
    }
    async function load(slice){
      const {part,index:i}=slice;
      try{
        const img=await imageFor(slice,i===0?'high':'auto');
        if(!active())return;
        slice.height=asset.w*img.naturalHeight/img.naturalWidth;
        slice.ready=true;
        img.className='';img.alt=label+'，第 '+(i+1)+' 张，共 '+slices.length+' 张';
        img.removeAttribute('style');
        part.replaceChildren(img);
      }catch{
        if(!active())return;
        retryPart(slice,()=>{remaining++;void load(slice);});
      }
      arrange();
      remaining--;
      if(!remaining){
        if(position&&!viewport.scrollTop&&!viewport.scrollLeft){
          viewport.scrollLeft=position.left;viewport.scrollTop=position.top;
        }
        position=null;
        remember();
      }
    }
    arrange();
    status.textContent='';
    marker?.attachSlices(stage,slices,()=>rotation);
    if(imageParts.length<slices.length)observePages();
    if(!remaining&&position){viewport.scrollLeft=position.left;viewport.scrollTop=position.top;}
    async function worker(){while(active()&&next<imageParts.length)await load(imageParts[next++]);}
    for(let i=0;i<Math.min(3,imageParts.length);i++)void worker();
  }
  function showError(message){status.innerHTML=`<span>${escape(message)}</span><button type="button">重试</button>`;status.querySelector('button').onclick=()=>show(current,false);}
  async function show(index,save=true){
    if(destroyed||!pages.length||stacked&&asset)return;if(save)remember();marker?.clearPage?.();current=clamp(index,0,pages.length-1);const token=++stamp,p=pages[current];pdfRender?.cancel();clearTimeout(renderTimer);gesture=null;drag=null;asset=null;status.textContent='正在加载页面…';stage.replaceChildren();stage.style.cssText='';stage.classList.toggle('rv-text-page',!!p.text);controls();
    try{
      const position=positions.get(p.key);zoom=position?.zoom||1;rotation=position?.rotation||0;mode=position?.mode||'width';
      if(stacked){showSlices(token,position);return;}
      if(p.text){const article=document.createElement('article');article.textContent=p.text;stage.append(article);asset={text:true};marker?.attachText?.(stage,article);status.textContent='';}
      else if(p.file.mime==='application/pdf'){const doc=await pdfFor(p),pdf=await doc.getPage(p.page);if(destroyed||token!==stamp)return;const size=pdf.getViewport({scale:1}),el=document.createElement('canvas');el.className='rv-sheet';stage.append(el);asset={w:size.width,h:size.height,el,pdf};layout();await renderPDF();}
      else{const img=await imageFor(p,'high');if(destroyed||token!==stamp)return;img.className='rv-sheet';stage.append(img);asset={w:img.naturalWidth,h:img.naturalHeight,el:img};layout();status.textContent='';}
      if(destroyed||token!==stamp)return;if(marker&&p.file)marker.attachPage(stage,p.key,()=>rotation);viewport.scrollLeft=position?.left||0;viewport.scrollTop=position?.top||0;controls();remember();
      // Finish the visible page before using spare bandwidth for the next small photo.
      const next=pages[current+1],connection=navigator.connection;
      if(!connection?.saveData && !['slow-2g','2g','3g'].includes(connection?.effectiveType)
        && next?.file?.mime.startsWith('image/') && next.file.size>0 && next.file.size<=1024*1024){
        void imageFor(next,'low').catch(()=>{});
      }
      for(const id of [...images.keys()])if(!pages.slice(Math.max(0,current-1),current+2).some(p=>p.file?.id===id))images.delete(id);
    }catch(e){if(!destroyed&&token===stamp)showError(e.message==='closed'?'页面已关闭':e.message);}
  }
  let thumbnailRun=false;const thumbnailTasks=new Set();
  async function thumbnails(){
    if(thumbnailRun)return;thumbnailRun=true;
    try{for(const [i,p]of pages.entries()){
      if(destroyed||$('.rv-album').hidden)break;
      const button=$(`[data-thumb="${i}"]`);if(p.file?.mime!=='application/pdf'||button.querySelector('canvas'))continue;
      let task;
      try{const doc=await pdfFor(p),pdf=await doc.getPage(p.page);if(destroyed)return;
        const size=pdf.getViewport({scale:1}),view=pdf.getViewport({scale:Math.min(156/size.height,180/size.width)}),canvas=document.createElement('canvas');
        canvas.width=Math.ceil(view.width);canvas.height=Math.ceil(view.height);canvas.setAttribute('aria-hidden','true');
        task=pdf.render({canvasContext:canvas.getContext('2d'),viewport:view});thumbnailTasks.add(task);await task.promise;
        if(!destroyed)button.querySelector('.rv-thumb-symbol')?.replaceWith(canvas);
      }catch{/* The labelled PDF placeholder stays available if thumbnail rendering fails. */}finally{if(task)thumbnailTasks.delete(task);}
    }}finally{thumbnailRun=false;}
  }
  function album(open){$('.rv-album').hidden=!open;$('[data-gallery=album]').setAttribute('aria-expanded',String(open));if(open){$('.rv-thumbnails button')?.focus();void thumbnails();}else $('[data-gallery=album]').focus({preventScroll:true});}
  function full(){const shell=root.closest('.review-studio'),value=shell.dataset.imageOnly!=='true';shell.dataset.imageOnly=String(value);$('[data-gallery=fullscreen]').setAttribute('aria-pressed',String(value));$('[data-gallery=fullscreen]').setAttribute('aria-label',value?'退出全屏浏览':'全屏浏览'+label);}
  root.addEventListener('click',e=>{
    const page=e.target.closest('[data-page],[data-thumb]');if(page){const index=Number(page.dataset.page??page.dataset.thumb);void show(index);if(page.hasAttribute('data-thumb'))album(false);return;}
    const action=e.target.closest('[data-gallery]')?.dataset.gallery;
    if(action==='prev')void show(current-1);if(action==='next')void show(current+1);
    if(action==='plus')setZoom(zoom*1.25);if(action==='minus')setZoom(zoom/1.25);
    if(action==='fit'||action==='width'||action==='page'){changeView(()=>{mode=action==='page'?'page':action==='width'||mode==='page'?'width':'page';zoom=1;});viewport.scrollLeft=0;viewport.scrollTop=0;remember();}
    if(action==='rotate')changeView(()=>{rotation=(rotation+90)%360;marker?.repaint();});
    if(action==='album')album($('.rv-album').hidden);if(action==='album-close')album(false);if(action==='fullscreen')full();
    if((action&&action!=='album')||e.target.closest('.rv-download'))$('.rv-gallery-more').open=false;
  });
  viewport.addEventListener('dblclick',e=>{if(e.pointerType==='touch'||e.target.closest('.mark-layer.active,.fa-pin,.rv-slice button')||marker?.placing?.())return;setZoom(zoom>1?1:2,{x:e.clientX,y:e.clientY});});
  viewport.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*.008),{x:e.clientX,y:e.clientY});}},{passive:false});
  viewport.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||!asset||asset.text||e.target.closest('.fa-pin,.rv-slice button')||marker?.placing?.())return;drag={x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};viewport.setPointerCapture(e.pointerId);viewport.classList.add('is-dragging');e.preventDefault();});
  viewport.addEventListener('pointermove',e=>{if(drag){viewport.scrollLeft=drag.left-e.clientX+drag.x;viewport.scrollTop=drag.top-e.clientY+drag.y;}});
  const endDrag=()=>{drag=null;viewport.classList.remove('is-dragging');remember();};viewport.addEventListener('pointerup',endDrag);viewport.addEventListener('pointercancel',endDrag);viewport.addEventListener('lostpointercapture',endDrag);
  const distance=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  viewport.addEventListener('touchstart',e=>{if(e.touches.length===2&&asset&&!asset.text){gesture={distance:distance(e.touches),zoom};lastTap=null;}else if(e.touches.length===1){
    if(marker?.placing?.()||e.target.closest('.fa-pin,.rv-slice button')){lastTap=null;return;}
    const t=e.touches[0];lastTap={...(lastTap||{}),x:t.clientX,y:t.clientY,start:Date.now(),moved:false};}},{passive:true});
  viewport.addEventListener('touchmove',e=>{if(gesture&&e.touches.length===2){e.preventDefault();const value=gesture.zoom*distance(e.touches)/gesture.distance,point={x:(e.touches[0].clientX+e.touches[1].clientX)/2,y:(e.touches[0].clientY+e.touches[1].clientY)/2};cancelAnimationFrame(gestureFrame);gestureFrame=requestAnimationFrame(()=>setZoom(value,point));}else if(lastTap)lastTap.moved=true;},{passive:false});
  viewport.addEventListener('touchend',e=>{if(gesture){gesture=null;lastTap=null;return;}if(lastTap&&!lastTap.moved&&Date.now()-lastTap.start<250){if(lastTap.previous&&Date.now()-lastTap.previous<350){setZoom(zoom>1?1:2,{x:lastTap.x,y:lastTap.y});lastTap=null;}else lastTap.previous=Date.now();}},{passive:true});
  viewport.addEventListener('touchcancel',()=>{gesture=null;lastTap=null;cancelAnimationFrame(gestureFrame);},{passive:true});
  viewport.addEventListener('scroll',remember,{passive:true});
  const keydown=e=>{if(e.target.closest('input,textarea,select,[contenteditable]'))return;if(e.key==='Escape'){if(!$('.rv-album').hidden){e.preventDefault();e.stopPropagation();album(false);}else if(root.closest('.review-studio')?.dataset.imageOnly==='true')full();return;}if(stacked&&['ArrowLeft','ArrowRight'].includes(e.key))return;if(['ArrowLeft','ArrowRight','+','-'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')void show(current-1);if(e.key==='ArrowRight')void show(current+1);if(e.key==='+')setZoom(zoom*1.25);if(e.key==='-')setZoom(zoom/1.25);}};root.addEventListener('keydown',keydown);
  let width=0;const observer=new ResizeObserver(()=>{if(!viewport.clientWidth)return;if(width===viewport.clientWidth&&mode!=='page')return;const firstSize=!width;width=viewport.clientWidth;if(firstSize&&!asset)return;cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{layout();clearTimeout(renderTimer);renderTimer=setTimeout(()=>void renderPDF(),180);});});observer.observe(viewport);
  if(pages.length)void show(current,false);else{status.textContent=label+'暂无可查看的附件或文字';controls();}
  function exitFullscreen(){
    if(root.closest('.review-studio')?.dataset.imageOnly==='true'&&
      $('[data-gallery=fullscreen]').getAttribute('aria-pressed')==='true')full();
  }
  return {exitFullscreen,showKey(key){const i=pages.findIndex(p=>p.key===key);if(i>=0&&i!==current)return show(i);},showFile(id){const i=pages.findIndex(p=>p.file?.id===id);if(i>=0&&i!==current)void show(i);},destroy(){disposeMenu();remember();clearTimeout(persistTimer);try{sessionStorage.setItem(storageKey,JSON.stringify({current,positions:[...positions]}));}catch{}destroyed=true;stamp++;observer.disconnect();clearTimeout(renderTimer);cancelAnimationFrame(resizeFrame);cancelAnimationFrame(gestureFrame);pdfRender?.cancel();for(const task of thumbnailTasks)task.cancel();reading.abort();for(const opening of docs.values())void opening.then(task=>task.destroy()).catch(()=>{});images.clear();}};
}
