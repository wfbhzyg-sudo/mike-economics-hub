// Only the teacher remote imports this module, on opening the page picker.
// Browsing never changes the classroom position or creates preview commands.
import {project} from './deck.js';

async function openDocument(file,state){
 const lib=await import('/assets/pdfjs/pdf.mjs?v=cbabeebf4df6');
 if(state.closed)return;
 lib.GlobalWorkerOptions.workerSrc='/assets/pdfjs/pdf.worker.mjs?v=43710009ea26';
 state.task=lib.getDocument({
   url:'/api/homework/files/'+encodeURIComponent(file),isEvalSupported:false,
   cMapUrl:'/assets/pdfjs/cmaps/',cMapPacked:true,standardFontDataUrl:'/assets/pdfjs/standard_fonts/',
   wasmUrl:'/assets/pdfjs/wasm/',disableAutoFetch:true,disableStream:true,rangeChunkSize:262144
 });
 return state.task.promise;
}
export function mountPages(grid,{file,content,source}){
 const {pages,page,interactive}=content;
 const state={closed:false},waiting=new Set(),visible=new Map();
 let running=0,documentReady;
 const fragment=document.createDocumentFragment();
 for(let n=1;n<=pages;n++){
   const b=document.createElement('button');
   b.type='button';b.dataset.act='seek:'+n;b.dataset.page=n;
   b.setAttribute('aria-label','第 '+n+' 页');
   if(n===page)b.setAttribute('aria-current','page');
   b.innerHTML='<span class="page-picture" aria-hidden="true"></span><span class="page-label">'+(n===page?'当前 · ':'')+n+'</span>';
   fragment.append(b);
 }
 grid.classList.toggle('interactive-pages',Boolean(interactive));
 grid.replaceChildren(fragment);
 const selected=grid.querySelector('[aria-current]');
 if(selected)grid.scrollTop+=selected.getBoundingClientRect().top-grid.getBoundingClientRect().top-(grid.clientHeight-selected.offsetHeight)/2;

 function forget(button){
   waiting.delete(button);
   visible.get(button)?.render?.cancel();
   visible.delete(button);
   button.firstElementChild.replaceChildren();
   delete button.dataset.ready;
 }
 async function draw(button){
   const entry={},n=Number(button.dataset.page),host=button.firstElementChild;
   visible.set(button,entry);
   const current=()=>!state.closed&&visible.get(button)===entry&&grid.isConnected;
   try{
     if(interactive){
       // A combined HTML file can start halfway through a deck. Keep the
       // sandbox and language, but use a separate frame from the live one.
       host.innerHTML='<span class="deck-slot" inert></span>';
       await project(host,{id:'preview-'+n,page:n,interactive:{
         ...interactive,slide:interactive.slide+n-page,step:n===page?interactive.step:'last'
       }},source);
     }else{
       documentReady??=openDocument(file,state);
       const pdf=await documentReady;
       if(!current())return;
       const p=await pdf.getPage(n);
       if(!current())return;
       const dim=p.getViewport({scale:1});
       const viewport=p.getViewport({scale:Math.min(480/dim.width,360/dim.height)});
       const canvas=document.createElement('canvas');
       canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
       entry.render=p.render({canvasContext:canvas.getContext('2d'),viewport});
       await entry.render.promise;
       entry.render=null;
       if(current())host.replaceChildren(canvas);
     }
     if(current())button.dataset.ready='true';
   }catch{
     if(current()){
       host.textContent='预览不可用';
       button.dataset.ready='false';
     }
   }
 }
 function pump(){
   while(!state.closed&&running<2&&waiting.size){
     const button=waiting.values().next().value;
     waiting.delete(button);running++;
     draw(button).finally(()=>{running--;pump()});
   }
 }
 const observer=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries){
     if(!isIntersecting)forget(target);
     else if(!visible.has(target))waiting.add(target);
   }
   pump();
 },{root:grid,rootMargin:interactive?'0px':'120px 0px'});
 for(const button of grid.children)observer.observe(button);
 return ()=>{
   state.closed=true;observer.disconnect();waiting.clear();
   for(const b of visible.keys())forget(b);
   void state.task?.destroy().catch(()=>{});
 };
}
