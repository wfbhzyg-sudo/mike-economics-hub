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
    button.append(...link.childNodes);frame.append(button);link.replaceWith(frame);fitSingleScan(button);
    let previousTop=0;
    button.onclick=event=>{
      const main=button.closest('main'),before=button.getBoundingClientRect();
      const zoomed=button.getAttribute('aria-pressed')!=='true';
      button.setAttribute('aria-pressed',String(zoomed));button.title=zoomed?'还原原图':'放大原图';
      button.setAttribute('aria-label',button.title+' · '+button.querySelector('img').alt);
      if(zoomed){
        previousTop=main.scrollTop;
        if(event.detail&&before.width&&before.height){
          const after=button.getBoundingClientRect(),x=(event.clientX-before.left)/before.width,y=(event.clientY-before.top)/before.height;
          frame.scrollLeft+=after.left+x*after.width-event.clientX;
          main.scrollTop+=after.top+y*after.height-event.clientY;
        }
      }else{frame.scrollLeft=0;main.scrollTop=previousTop;}
    };
  }
}

// Fit a complete scanned question by trimming only its blank paper margin.
// Long scans stay at reading size; teachers can always zoom in further.
const scanBounds=new Map();
function contentBox(img){
  const w=img.naturalWidth,h=img.naturalHeight;
  if(!w||!h||w*h>4000000)return;
  if(scanBounds.has(img.src))return scanBounds.get(img.src);
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)return;
  ctx.drawImage(img,0,0);
  let pixels;try{pixels=ctx.getImageData(0,0,w,h).data;}catch{return;}
  let left=w,top=h,right=-1,bottom=-1;
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
    if(pixels[i+3]>16&&Math.min(pixels[i],pixels[i+1],pixels[i+2])<238){
      if(x<left)left=x;if(x>right)right=x;if(top===h)top=y;bottom=y;
    }
  }
  if(right<left)return;
  left=Math.max(0,left-12);top=Math.max(0,top-12);right=Math.min(w,right+13);bottom=Math.min(h,bottom+13);
  const box={left,top,w:right-left,h:bottom-top};
  if(scanBounds.size>=48)scanBounds.delete(scanBounds.keys().next().value);
  scanBounds.set(img.src,box);return box;
}
function fitSingleScan(button){
  const img=button.querySelector('img'),paper=button.closest('.lo-original');
  if(!paper||paper.querySelector('.lo-prompt,.lo-original-options,.lo-source-file')||paper.querySelectorAll('img').length!==1)return;
  function ready(){
    if(!button.isConnected)return;
    const box=contentBox(img);if(!box)return;
    const plane=document.createElement('span');plane.className='lecture-scan';
    plane.style.aspectRatio=box.w+'/'+box.h;
    img.style.width=(100*img.naturalWidth/box.w)+'%';
    img.style.left=(-100*box.left/box.w)+'%';img.style.top=(-100*box.top/box.h)+'%';
    plane.append(img);button.append(plane);button.classList.add('lecture-fit');
    button.style.setProperty('--scan-ratio',String(box.w/box.h));
    button.style.setProperty('--read-floor',Math.min(100,100*box.w/img.naturalWidth*.96)+'%');
  }
  if(img.complete&&img.naturalWidth)ready();else img.addEventListener('load',ready,{once:true});
}
