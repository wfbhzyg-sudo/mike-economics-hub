// The desk lives longer than a selected paper. Cancel bitmap work whenever the
// teacher picks another record, including renders already inside PDF.js.
export function createCorrectionMedia(root,detail){
  const query='?'+new URLSearchParams({deskNote:detail.noteId,deskEntry:detail.entryId});
  const docs=new Map(),tasks=new Set(),generation=new WeakMap();let closed=false,zoomDialog=null;
  const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);void paint(e.target);}},
    {rootMargin:'200px'});
  async function paint(el){
    const draw=(generation.get(el)||0)+1;generation.set(el,draw);
    const current=()=>!closed&&el.isConnected&&generation.get(el)===draw;
    const file=el.dataset.file,page=Number(el.dataset.page),density=Number(el.dataset.zoom||1);
    try{
      if(!docs.has(file)){
        const loading=import('../homework/pdf-reader.js').then(async ({pdfLibrary,openPDF})=>{
          if(closed)throw Error('已离开订正记录');
          const library=await pdfLibrary();
          if(closed)throw Error('已离开订正记录');
          return openPDF(file,library,query);
        });
        docs.set(file,loading);
      }
      const doc=await (await docs.get(file)).promise,p=await doc.getPage(page);if(!current())return;
      const base=p.getViewport({scale:1}),width=Math.max(300,el.clientWidth||500);
      const view=p.getViewport({scale:Math.min(2.5,1600/base.width,width*density*Math.min(devicePixelRatio,2)/base.width)});
      const c=document.createElement('canvas');c.width=Math.ceil(view.width);c.height=Math.ceil(view.height);c.setAttribute('aria-label','第 '+page+' 页');
      const task=p.render({canvasContext:c.getContext('2d'),viewport:view});tasks.add(task);try{await task.promise;}finally{tasks.delete(task);}
      if(current())el.replaceChildren(c);
    }catch{if(!current())return;const failed=docs.get(file);docs.delete(file);failed?.then(t=>t.destroy()).catch(()=>{});
      const retry=document.createElement('span');retry.textContent='本页未载入，点击重试';el.replaceChildren(retry);el.dataset.failed='true';}
  }
  const url=f=>'/api/homework/files/'+encodeURIComponent(f.id)+query;
  function media(el,f,page,large=false){
    if(f.mime==='application/pdf'){
      el.dataset.file=f.id;el.dataset.page=page;el.textContent='正在读取第 '+page+' 页…';if(large)void paint(el);else observer.observe(el);
    }else{
      const image=document.createElement('img');image.alt=f.name||'作答图片';image.loading=large?'eager':'lazy';image.src=url(f);
      image.onerror=()=>{if(closed)return;el.textContent='图片未载入，点击重试';el.dataset.failed='true';};el.append(image);
    }
  }
  function enlarge(f,page,label,trigger){
    if(zoomDialog?.open)return;const dialog=document.createElement('dialog');zoomDialog=dialog;dialog.className='cd-zoom';
    dialog.innerHTML='<header><strong></strong><button type="button" data-close>关闭</button></header><div class="cd-scroll"><div class="cd-lg"></div></div><footer><button data-less aria-label="缩小">−</button><output>100%</output><button data-more aria-label="放大">＋</button></footer>';
    dialog.querySelector('strong').textContent=label;let scale=1;const host=dialog.querySelector('.cd-lg');
    function draw(){host.style.width=scale*100+'%';host.dataset.zoom=scale;host.replaceChildren();media(host,f,page,true);dialog.querySelector('output').textContent=(scale*100)+'%';dialog.querySelector('[data-less]').disabled=scale<=1;dialog.querySelector('[data-more]').disabled=scale>=3;}
    dialog.querySelector('[data-more]').onclick=()=>{scale+=.5;draw();};dialog.querySelector('[data-less]').onclick=()=>{scale-=.5;draw();};
    dialog.querySelector('[data-close]').onclick=()=>dialog.close();dialog.onclose=()=>{dialog.remove();zoomDialog=null;if(trigger.isConnected)trigger.focus({preventScroll:true});};
    document.body.append(dialog);dialog.showModal();draw();
  }
  function attach(host,files,label){
    if(!host)return;
    for(const [i,f] of files.entries()){
      if(!/^image\//.test(f.mime)&&f.mime!=='application/pdf')continue;
      for(let page=f.from||1;page<=(f.to||f.pages||1);page++){
        const name=label+(files.length>1?' '+(i+1):'')+(f.sourcePage?' · 原第 '+f.sourcePage+' 页':f.mime==='application/pdf'?' · 第 '+page+' 页':'');
        const button=document.createElement('button');button.type='button';button.className='cd-preview';button.setAttribute('aria-label','放大'+name);
        const cap=document.createElement('small');cap.textContent=name+' ↗';const surface=document.createElement('span');
        button.append(surface,cap);host.append(button);media(surface,f,page);
        button.onclick=()=>{if(surface.dataset.failed){delete surface.dataset.failed;surface.replaceChildren();media(surface,f,page,true);}else enlarge(f,page,name,button);};
      }
    }
  }
  return {attach,destroy(){closed=true;observer.disconnect();if(zoomDialog?.open)zoomDialog.close();for(const t of tasks)t.cancel();for(const d of docs.values())d.then(t=>t.destroy()).catch(()=>{});}};
}
