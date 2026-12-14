// The remote follows a single sequence. Only the server needs the previous
// page's step count, including when the topic starts midway through a deck.
export function slideTarget(content,delta){
 const {page,pages,interactive}=content;
 if(delta!==1&&delta!==-1)return null;
 if(interactive){
   const step=interactive.step+delta;
   if(step>=1&&step<=interactive.steps)return {page,step};
 }
 const target=page+delta;
 if(target<1||target>pages)return null;
 return {page:target,step:interactive&&delta<0?'last':1}
}

// Retain the deck and interactive chart state while changing steps or receiving attendance.
export function draw(host,markup,m,source){
 const stage=host.querySelector('.deck-slot');
 if(!stage||!m?.interactive||!markup.includes('class="deck-slot"')||stage.dataset.topic!==m.topic||(!stage.classList.contains('ready')&&host.dataset.frameId!==m.id)){
   host.dataset.frameId=m?.id||'';
   host.innerHTML=markup;
 }else{
   const next=document.createElement('template');
   next.innerHTML=markup;
   for(const sel of ['.head','.bottom','.remote-info','.student .main>.line']){
     const replacement=next.content.querySelector(sel);
     if(replacement)host.querySelector(sel)?.replaceWith(replacement);
   }
 }
 if(m?.interactive)return project(host,m,source);
}

const frames=new WeakMap();
export function project(host,m,source){
 const slot=host.querySelector('.deck-slot');
 if(!slot)return;
 let frame=slot.querySelector('iframe');
 if(!frame){
   frame=document.createElement('iframe');
   frame.title='互动课件 '+m.topic;
   frame.setAttribute('sandbox','allow-scripts');
   frame.referrerPolicy='no-referrer';
   frame.src=source;
   const fit=()=>{
     const board=!!slot.closest('.scene');
     const w=slot.clientWidth,h=slot.clientHeight;
     if(!w||!h)return;
     const scale=board?Math.min(1,w/1160,h/640):Math.min(w/1280,h/720);
     frame.style.cssText='width:'+w/scale+'px;height:'+h/scale+'px;transform:scale('+scale+')';
   };
   const resize=new ResizeObserver(fit);
   resize.observe(slot);
   const cleanup=new MutationObserver(()=>{
     if(frame.isConnected)return;
     cleanup.disconnect();resize.disconnect();frames.get(frame)?.cancel();
   });
   cleanup.observe(document.body,{childList:true,subtree:true});
   slot.append(frame);fit();
 }
 const previous=frames.get(frame);
 if(previous?.id===m.id)return previous.done;
 previous?.cancel();
 const state={id:m.id};
 frames.set(frame,state);
 state.done=new Promise((resolve,reject)=>{
   const send=()=>frame.contentWindow?.postMessage({type:'lesson-page',id:m.id,...m.interactive},'*');
   const finish=()=>{
     clearInterval(retry);clearTimeout(limit);window.removeEventListener('message',ready);
   };
   function ready(e){
     if(e.source!==frame.contentWindow||e.data?.type!=='lesson-ready'||e.data.id!==m.id)return;
     finish();frame.dataset.page=m.page;frame.dataset.step=m.interactive.step;
     slot.classList.add('ready');resolve()
   }
   const retry=setInterval(send,200);
   const limit=setTimeout(()=>{finish();frames.delete(frame);reject(Error('互动课件未就绪，请重新读取'))},18000);
   state.cancel=()=>{finish();resolve()};
   window.addEventListener('message',ready);send()
 });
 return state.done
}
