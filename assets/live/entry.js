// Class presence is ephemeral. Never cache it with an assignment or another account.
const raw=id=>String(id||'').replace(/^bookself-class:/,'');
const clean=id=>encodeURIComponent(raw(id));
export function previewLesson(state,cls,ref){
 let uid=state.user?.id;
 try{
   cls=raw(cls||state.workspaceClassId||JSON.parse(sessionStorage.getItem('teacher-context:'+uid?.replace(/^bookself:/,''))||'{}').classId);
   if(!uid||!cls)throw Error();
   sessionStorage.setItem('live-pending',JSON.stringify({uid,cls,ref,until:Date.now()+600000}));
   location.assign('/classroom?class='+clean(cls)+'&preview=1');
 }catch{window.alert('请先选择教学班并允许本页保存预览位置。')}
}
export function observeLesson(host,fn,signal){
 let seq=0,timer,controller;
 function cancel(){clearTimeout(timer);controller?.abort();seq++}
 const events=new AbortController();
 function stop(){cancel();events.abort()}
 async function read(){
   cancel();
   if(!host.isConnected||signal?.aborted)return stop();
   if(document.hidden)return;
   const ticket=seq,current=new AbortController();controller=current;
   const timeout=setTimeout(()=>current.abort(),7000);
   try{
     const r=await fetch('/api/homework/live/bootstrap',{cache:'no-store',signal:controller.signal});
     if(!r.ok)throw Error();
     const {classes}=await r.json();
     if(seq===ticket&&host.isConnected)fn(classes.filter(c=>c.sid));
   }catch{if(seq===ticket&&host.isConnected)fn([])}
   finally{
     clearTimeout(timeout);
     if(seq===ticket)timer=setTimeout(read,15000+Math.random()*3000)
   }
 }
 signal?.addEventListener('abort',stop,{once:true});
 for(const e of ['online','pageshow','visibilitychange','pagehide'])window.addEventListener(e,e==='pagehide'?cancel:read,{signal:events.signal});
 read();
 return stop
}
export function studentLesson(host,state){
 observeLesson(host,rows=>{
   if(host.dataset.rooms===JSON.stringify(rows))return;
   host.dataset.rooms=JSON.stringify(rows);
   host.replaceChildren();
   for(const c of rows){
     const a=document.createElement('a');
     a.className='live-join';a.href='/join?sid='+encodeURIComponent(c.sid);
     a.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px;border-radius:10px;padding:9px 14px;margin:0 0 8px;font-size:14px;font-weight:650;text-decoration:none;';
     const [bg,fg]=c.course==='macro'?['#174e40','#fff']:c.course==='igcse-0455'?['#e2f2d9','#2c5029']:['#d9efff','#14496b'];
     a.style.width='100%';a.style.background=bg;a.style.color=fg;
     const action=document.createElement('b');action.textContent=c.joined?'回到课堂 →':'加入课堂 →';action.style.whiteSpace='nowrap';
     a.append(c.name,action);
     a.addEventListener('click',()=>{try{sessionStorage.setItem('live-back:'+state.user.id,location.pathname+location.search+location.hash)}catch{}});
     host.append(a);
   }
 })
}
