export function originalQuestion(h,assignment,question,showKey=true) {
    const url=id=>'/api/homework/files/'+encodeURIComponent(id);
    const images=question.questionImages||[], loc=question.paperLocation;
    const options=(question.options||[]).filter(o=>o.text?.trim());
    const originals=loc?.fileId?[loc.fileId]:(assignment.questionFiles||[]);
    const paper=images.length?images.map((id,i)=>`<a class="lo-original-image" href="${url(id)}" target="_blank" rel="noopener" title="打开原图"><img src="${url(id)}" loading="lazy" alt="第 ${h(question.id)} 题 · 原题切片 ${i+1} / ${images.length}"></a>`).join(''):
      originals.map((id,i)=>{const src=url(id)+(loc?.page?'#page='+Number(loc.page):'');return `<details class="lo-source-file" ${loc||originals.length===1?'open':''}><summary>原题附件 ${i+1}${loc?.page?' · 第 '+Number(loc.page)+' 页':''}</summary><div class="homework-surface"><div data-original-file="${h(id)}" data-page="${Number(loc?.page)||1}"></div></div><a href="${src}" target="_blank" rel="noopener">打开完整原件</a></details>`}).join('');
    return `<section class="lo-original" aria-label="完整原题">${question.prompt?`<p class="lo-prompt">${h(question.prompt)}</p>`:''}${paper}
      ${options.length?`<ul class="lo-original-options">${options.map(o=>`<li><b>${h(o.label)}.</b> ${h(o.text)}</li>`).join('')}</ul>`:''}
      ${!paper&&!question.prompt&&!options.length?'<p>这道题尚未关联原题。</p>':''}
      <p class="lo-note">${Number.isFinite(question.maxPoints)?h(question.maxPoints)+' 分':''}${showKey&&question.correctOptions?.length?' · 参考答案 '+h(question.correctOptions.join('、')):''}${question.sourcePages?' · '+h(question.sourcePages):''}</p></section>`;
  }

export function mountOriginalReaders(host,originalReaders,load,isClosed,prepareOriginalPDF,readerOptions) {
    for(const details of host.querySelectorAll('.lo-source-file')){
      const el=details.querySelector('[data-original-file]');
      async function show(){
        if(!details.open || !el.getClientRects().length || el.dataset.loading)return;
        el.dataset.loading='true';
        try{
          const id=el.dataset.originalFile;
          const {file}=await load('files/'+encodeURIComponent(id)+'?meta=1');
          if(!el.isConnected||isClosed())return;
          if(file.mime==='application/pdf'){
            const [{mountPDFReader}]=await Promise.all([import('./pdf-reader.js'), prepareOriginalPDF?.()]);
            if(el.isConnected&&!isClosed())originalReaders.set(el,mountPDFReader(el,{fileId:id,title:'原题',initialPage:Number(el.dataset.page),...readerOptions?.(id)}));
          }else if(file.mime.startsWith('image/')){
            el.innerHTML=`<img class="lo-original-photo" src="/api/homework/files/${encodeURIComponent(id)}" alt="原题附件">`;
          }
        }catch{el.textContent='暂时无法预览，可打开下方原件。';delete el.dataset.loading;}
      }
      details.ontoggle=show;void show();
    }
  }

// Each slice can be enlarged without leaving its question or obscuring nearby options.
export function enableLectureZoom(host){
  for(const link of host.querySelectorAll('.lo-original-image')){
    const frame=document.createElement('div');
    frame.className='lo-zoom-frame';
    const button=document.createElement('button');
    button.type='button';button.className='lo-zoom-image';button.setAttribute('aria-pressed','false');
    button.title='放大原图';button.setAttribute('aria-label',button.title+' · '+link.querySelector('img').alt);
    button.append(...link.childNodes);frame.append(button);link.replaceWith(frame);
    button.onclick=()=>{
      const zoomed=button.getAttribute('aria-pressed')!=='true';
      button.setAttribute('aria-pressed',String(zoomed));button.title=zoomed?'还原原图':'放大原图';
      button.setAttribute('aria-label',button.title+' · '+button.querySelector('img').alt);
      if(!zoomed)frame.scrollLeft=0;
    };
  }
}
