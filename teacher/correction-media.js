const openingPhotos=new WeakMap();
const scopeQuery=detail=>'?'+new URLSearchParams({deskNote:detail.noteId,deskEntry:detail.entryId});
const fileURL=(file,query)=>'/api/homework/files/'+encodeURIComponent(file.id)+query;
const smallPhoto=file=>file?.mime?.startsWith('image/')&&file.size>0&&file.size<=1024*1024;
const conserveData=()=>navigator.connection?.saveData||['slow-2g','2g'].includes(navigator.connection?.effectiveType);

// Keep the actual elements. Private student photos must not rely on an HTTP
// cache hit between the authorized detail arriving and the viewer mounting.
export function prepareCorrectionPhotos(detail,signal){
  const files=detail.correction?.files;
  if(signal.aborted||detail.correction?.missingSource||!smallPhoto(files?.[0]))return;
  const photos=new Map(),query=scopeQuery(detail);
  const pair=files.slice(0,2),conserve=conserveData();
  // For two small photos, queue the adjacent one first and give both the same
  // priority in this task. The viewer never waits for its neighbour to paint.
  const compactPair=pair.length===2&&pair.every(smallPhoto)&&pair[0].size+pair[1].size<=320*1024&&!conserve;
  for(const index of compactPair?[1,0]:[0,1]){
    const file=pair[index];
    if(!smallPhoto(file)||(index&&conserve))break;
    const img=new Image();img.fetchPriority=!index||compactPair?'high':'auto';img.src=fileURL(file,query);
    photos.set(file.id,img);
  }
  const dispose=()=>{for(const img of photos.values())img.removeAttribute('src');photos.clear();};
  signal.addEventListener('abort',dispose,{once:true});
  openingPhotos.set(detail,{photos,consume(){signal.removeEventListener('abort',dispose);openingPhotos.delete(detail);}});
}

// The desk lives longer than a selected paper. Cancel bitmap work whenever the
// teacher picks another record, including renders already inside PDF.js.
export function createCorrectionMedia(root,detail){
  const query=scopeQuery(detail);
  const reading=new AbortController(),docs=new Map(),tasks=new Set(),generation=new WeakMap(),inFlight=new WeakMap(),source=new WeakMap();let closed=false,zoomDialog=null;
  const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);void paint(e.target);}},
    {rootMargin:'200px'});
  async function paint(el){
    const draw=(generation.get(el)||0)+1;generation.set(el,draw);
    const current=()=>!closed&&el.isConnected&&generation.get(el)===draw;
    const file=el.dataset.file,page=Number(el.dataset.page);
    inFlight.get(el)?.cancel();
    try{
      if(!docs.has(file)){
        const attachment=source.get(el);
        const loading=import('../homework/pdf-reader.js').then(({openAttachmentPDF})=>{
          reading.signal.throwIfAborted();
          return openAttachmentPDF(attachment,query,reading.signal);
        });
        docs.set(file,loading);
      }
      const doc=await (await docs.get(file)).promise,p=await doc.getPage(page);if(!current())return;
      const base=p.getViewport({scale:1}),width=Math.max(300,el.clientWidth||500);
      const view=p.getViewport({scale:Math.min(3200/base.width,Math.sqrt(8000000/(base.width*base.height)),width*Math.min(devicePixelRatio,2)/base.width)});
      const c=document.createElement('canvas');c.width=Math.ceil(view.width);c.height=Math.ceil(view.height);c.setAttribute('aria-label','第 '+page+' 页');
      const task=p.render({canvasContext:c.getContext('2d'),viewport:view});tasks.add(task);inFlight.set(el,task);try{await task.promise;}finally{tasks.delete(task);if(inFlight.get(el)===task)inFlight.delete(el);}
      if(current()){delete el.dataset.failed;el.replaceChildren(c);}
    }catch{if(!current())return;const failed=docs.get(file);docs.delete(file);failed?.then(t=>t.destroy()).catch(()=>{});
      const retry=document.createElement('span');retry.textContent='本页未载入，点击重试';el.replaceChildren(retry);el.dataset.failed='true';}
  }
  const url=f=>fileURL(f,query);
  function media(el,f,page,large=false,warmPhoto=false,prepared=null){
    source.set(el,f);
    if(f.mime==='application/pdf'){
      el.dataset.file=f.id;el.dataset.page=page;if(!el.childElementCount)el.textContent='正在读取第 '+page+' 页…';if(large)void paint(el);else observer.observe(el);
    }else{
      const image=prepared||new Image();image.alt=f.name||'作答图片';image.loading=large||warmPhoto?'eager':'lazy';if(large)image.fetchPriority='high';
      image.onerror=()=>{
        if(closed||!image.isConnected)return;
        const target=image.parentElement;el.dataset.failed='true';
        if(target.classList.contains('cd-lg')){
          const retry=document.createElement('button');retry.type='button';retry.textContent='重新载入图片';
          retry.onclick=()=>{delete el.dataset.failed;target.replaceChildren(image);image.src=url(f);};target.replaceChildren(retry);
        }else target.textContent='图片未载入，点击重试';
      };el.append(image);
      if(!prepared||(image.complete&&!image.naturalWidth))image.src=url(f);
    }
  }
  function enlarge(pages,index){
    if(zoomDialog?.open)return;
    const dialog=document.createElement('dialog');zoomDialog=dialog;dialog.className='cd-zoom';
    dialog.setAttribute('aria-label','查看原件');
    dialog.innerHTML='<header><strong></strong><button type="button" data-close>关闭</button></header><div class="cd-scroll"><div class="cd-lg"></div></div><footer><button type="button" data-prev aria-label="上一页">‹</button><button type="button" data-less aria-label="缩小">−</button><output>100%</output><button type="button" data-more aria-label="放大">＋</button><button type="button" data-next aria-label="下一页">›</button></footer>';
    let scale=1,restorePhoto=null;const host=dialog.querySelector('.cd-lg');
    const button=key=>dialog.querySelector('[data-'+key+']');
    function draw(){
      const {file,page}=pages[index];host.style.width=scale*100+'%';
      if(file.mime==='application/pdf'||!host.firstElementChild)media(host,file,page,true);
      dialog.querySelector('output').textContent=(scale*100)+'%';
      button('less').disabled=scale<=1;button('more').disabled=scale>=3;
    }
    function show(i){
      if(i<0||i>=pages.length)return;
      restorePhoto?.();restorePhoto=null;
      generation.set(host,(generation.get(host)||0)+1);inFlight.get(host)?.cancel();host.replaceChildren();
      index=i;const {trigger,name}=pages[index],surface=trigger.firstElementChild;
      const photo=surface.querySelector('img'),thumbnail=surface.querySelector('canvas');
      if(photo){
        photo.loading='eager';photo.fetchPriority='high';
        surface.style.minHeight=surface.offsetHeight+'px';host.append(photo);
        restorePhoto=()=>{if(surface.dataset.failed)surface.textContent='图片未载入，点击重试';else surface.replaceChildren(photo);surface.style.removeProperty('min-height');};
      }else if(thumbnail){
        const preview=document.createElement('canvas');preview.width=thumbnail.width;preview.height=thumbnail.height;
        preview.getContext('2d').drawImage(thumbnail,0,0);host.append(preview);
      }
      dialog.querySelector('strong').textContent=name;
      for(const key of ['prev','next'])button(key).hidden=pages.length===1;
      button('prev').disabled=i===0;button('next').disabled=i===pages.length-1;
      dialog.querySelector('.cd-scroll').scrollTo(0,0);draw();
    }
    button('prev').onclick=()=>show(index-1);button('next').onclick=()=>show(index+1);
    dialog.onkeydown=event=>{if(['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();show(index+(event.key==='ArrowRight'?1:-1));}};
    button('more').onclick=()=>{scale+=.5;draw();};button('less').onclick=()=>{scale-=.5;draw();};
    button('close').onclick=()=>dialog.close();
    dialog.onclose=()=>{restorePhoto?.();inFlight.get(host)?.cancel();dialog.remove();if(zoomDialog===dialog)zoomDialog=null;if(!closed&&pages[index].trigger.isConnected)pages[index].trigger.focus({preventScroll:true});};
    document.body.append(dialog);dialog.showModal();show(index);
  }
  function attach(host,files,label,{primary=false}={}){
    if(!host)return;
    const pages=[],prepared=primary?openingPhotos.get(detail):null;
    prepared?.consume();
    for(const [i,f] of files.entries()){
      if(!/^image\//.test(f.mime)&&f.mime!=='application/pdf')continue;
      for(let page=f.from||1;page<=(f.to||f.pages||1);page++){
        const name=label+(files.length>1?' '+(i+1):'')+(f.sourcePage?' · 原第 '+f.sourcePage+' 页':f.mime==='application/pdf'?' · 第 '+page+' 页':'');
        const button=document.createElement('button');button.type='button';button.className='cd-preview';button.setAttribute('aria-label','放大'+name);
        const cap=document.createElement('small');cap.textContent=name+' ↗';const surface=document.createElement('span');
        button.append(surface,cap);host.append(button);
        const warmPhoto=primary&&i===1&&smallPhoto(f)&&!conserveData();
        media(surface,f,page,primary&&i===0&&page===(f.from||1),warmPhoto,prepared?.photos.get(f.id));
        const index=pages.push({file:f,page,name,trigger:button})-1;
        button.onclick=()=>{if(surface.dataset.failed){delete surface.dataset.failed;surface.replaceChildren();media(surface,f,page,true);}else enlarge(pages,index);};
      }
    }
  }
  return {attach,destroy(){closed=true;reading.abort();observer.disconnect();if(zoomDialog?.open)zoomDialog.close();for(const t of tasks)t.cancel();for(const d of docs.values())d.then(t=>t.destroy()).catch(()=>{});}};
}
