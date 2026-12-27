// Reorder the full list. The visible page is only a window onto that list.
export function moveQuestion(ids,from,to){
 if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=ids.length||to>=ids.length||from===to)return ids;
 const result=ids.slice();
 result.splice(to,0,...result.splice(from,1));
 return result;
}

export function shuffleQuestions(ids,random=Math.random){
 if(ids.length<2)return ids;
 const result=ids.slice();
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1));
  [result[i],result[j]]=[result[j],result[i]];
 }
 // Don't show a successful shuffle with the original ordering on a short paper.
 if(result.every((id,i)=>id===ids[i]))result.push(result.shift());
 return result;
}

export function bindBankDrag(host,{move,turn}){
 let drag=null;
 const cancel=()=>finish(false);
 function finish(commit){
  if(!drag)return;
  const d=drag;
  drag=null;
  cancelAnimationFrame(d.frame);
  d.events.abort();
  d.mark?.removeAttribute('data-insert');
  d.source.removeAttribute('data-dragging');
  host.removeAttribute('data-reordering');
  if(host.hasPointerCapture(d.pointer))host.releasePointerCapture(d.pointer);
  if(!host.isConnected)return;
  if(commit&&d.active&&d.to!==d.from)move(d.from,d.to);
  else if(d.turned)turn(0,d.from,d.startScroll);
 }
 function update(time){
  const d=drag;
  if(!d||!d.active)return;
  if(!host.isConnected||!d.list.offsetHeight)return cancel();
  const box=d.list.getBoundingClientRect(),y=d.y;
  const edge=Math.min(38,box.height/5);
  const dir=y<box.top+edge?-1:y>box.bottom-edge?1:0;
  const inside=d.x>=box.left-16&&d.x<=box.right+16&&y>=box.top-35&&y<=box.bottom+35;
  const scroll=d.list.scrollTop;
  // Keep edge scrolling independent of the display refresh rate. Cap
  // elapsed time so a resumed tab cannot jump across a long list.
  const elapsed=d.lastFrame==null?1000/60:Math.max(0,Math.min(64,time-d.lastFrame));
  d.lastFrame=time;
  if(inside&&dir)d.list.scrollTop+=dir*540*elapsed/1000;
  if(inside&&dir&&elapsed>0&&Math.abs(d.list.scrollTop-scroll)<0.5){
   if(!d.since||d.direction!==dir)d.since=time;
   if(time-d.since>550){
    const list=turn(dir);
    if(list){d.list=list;d.turned=true;}
    d.since=time;
   }
  }else d.since=0;
  d.direction=dir;
  const rows=d.list.children;
  let index=0;
  while(index<rows.length){
   const rect=rows[index].getBoundingClientRect();
   if(y<rect.top+rect.height/2)break;
   index++;
  }
  const slot=Number(rows[0].dataset.position)+index;
  d.to=inside?slot-Number(slot>d.from):d.from;
  const mark=d.to===d.from?null:rows[Math.min(index,rows.length-1)];
  if(d.mark!==mark)d.mark?.removeAttribute('data-insert');
  if(mark)mark.dataset.insert=index===rows.length?'after':'before';
  d.mark=mark;
 }
 function frame(time){
  update(time);
  if(drag)drag.frame=requestAnimationFrame(frame);
 }
 function down(e){
  const grip=e.target.closest('[data-bank-grip]');
  if(!grip||drag||e.button!==0||!e.isPrimary||grip.disabled)return;
  const source=grip.closest('li'),list=source.closest('ol'),from=Number(source.dataset.position);
  const events=new AbortController(),opts={signal:events.signal};
  host.setPointerCapture(e.pointerId);
  const d=drag={source,list,from,to:from,startScroll:list.scrollTop,events,pointer:e.pointerId};
  host.addEventListener('pointermove',event=>{
   if(event.pointerId!==d.pointer)return;
   d.x=event.clientX;d.y=event.clientY;
   if(d.active||Math.hypot(d.x-e.clientX,d.y-e.clientY)<5)return;
   d.active=true;
   source.dataset.dragging='';
   host.dataset.reordering='';
   d.frame=requestAnimationFrame(frame);
  },opts);
  host.addEventListener('pointerup',event=>{
   if(event.pointerId!==d.pointer)return;
   d.x=event.clientX;d.y=event.clientY;
   update(performance.now());
   finish(true);
  },opts);
  host.addEventListener('lostpointercapture',cancel,opts);
  host.addEventListener('pointercancel',cancel,opts);
  window.addEventListener('blur',cancel,opts);
  window.addEventListener('resize',cancel,opts);
  window.addEventListener('keydown',event=>{
   if(event.key==='Escape'){event.preventDefault();event.stopPropagation();cancel();}
  },{...opts,capture:true});
 }
 host.addEventListener('pointerdown',down);
 return ()=>{cancel();host.removeEventListener('pointerdown',down);};
}
