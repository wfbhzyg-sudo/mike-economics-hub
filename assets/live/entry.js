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
 const head=host.closest('[data-student-assignments]')?.querySelector('.paper-head');
 if(head&&state.user?.role==='student'){
   head.append(classroomCodeButton('home',state.user.id,state.csrf,()=>location.pathname+location.search+location.hash));
 }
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

// Keep this outside the invitation host. Presence polling replaces its children.
export function classroomCodeButton(surface,uid,csrf,returnTo){
 let css=document.querySelector('link[data-code-styles]');
 if(!css){
   css=document.createElement('link');
   css.onerror=()=>css.remove();
   css.rel='stylesheet';css.href='/assets/live/student-code.css';css.dataset.codeStyles='';
   document.head.append(css);
 }
 const trigger=document.createElement('button');
 trigger.type='button';
 trigger.dataset.liveCode=surface;
 trigger.setAttribute('aria-haspopup','dialog');
 trigger.setAttribute('aria-label','输入课堂码');
 trigger.textContent=surface==='desk'?'课堂码':'输入课堂码';
 // Don't flash an unstyled button over the desk while its stylesheet loads.
 if(!css.sheet){
   trigger.style.visibility='hidden';
   css.addEventListener('load',()=>trigger.style.removeProperty('visibility'),{once:true});
   css.addEventListener('error',()=>trigger.style.removeProperty('visibility'),{once:true});
 }
 trigger.onclick=()=>{
   if(!css.sheet){location.assign('/join?choose=1');return}
   // Warm only static files while the student types.
   for(const file of ['live.css','live.js','icons.js','deck.js']){
     fetch('/assets/live/'+file,{priority:'low'}).then(r=>r.arrayBuffer()).catch(()=>{});
   }
   const box=document.createElement('dialog');
   box.id='student-code-dialog';
   box.setAttribute('aria-labelledby','student-code-title');
   box.innerHTML='<form novalidate><header><label id="student-code-title" for="student-code">输入课堂码</label><button type="button" aria-label="关闭">×</button></header>'+
     '<input id="student-code" inputmode="numeric" autocomplete="off" enterkeyhint="go" placeholder="000 000" aria-describedby="student-code-error" autofocus>'+
     '<p id="student-code-error" role="alert"></p><button type="submit">加入课堂</button></form>';
   const input=box.querySelector('input'),submit=box.querySelector('[type=submit]'),error=box.querySelector('p');
   const rooms=document.createElement('a');
   rooms.href='/join?choose=1';
   rooms.textContent='查看我的课堂 →';
   rooms.hidden=true;
   rooms.onclick=()=>{try{sessionStorage.setItem('live-back:'+uid,returnTo())}catch{}};
   submit.after(rooms);
   const close=()=>box.close();
   const dismiss=box.querySelector('[type=button]');
   dismiss.onclick=close;
   box.onclick=e=>{if(e.target===box&&!submit.disabled)close()};
   box.onkeydown=e=>e.stopPropagation();
   box.oncancel=e=>{if(submit.disabled)e.preventDefault()};
   box.onclose=()=>{
     window.removeEventListener('pagehide',close);
     window.removeEventListener('hashchange',close);
     box.remove();
   };
   input.oninput=()=>{
     input.value=input.value.normalize('NFKC').replace(/[\s-]/g,'');
     rooms.hidden=true;error.textContent='';input.removeAttribute('aria-invalid');
   };
   function warn(text){
     error.textContent=text;input.setAttribute('aria-invalid','true');input.focus();input.select()
   }
   function pending(value){
     submit.disabled=input.readOnly=dismiss.disabled=value;
     submit.textContent=value?'正在加入…':'加入课堂';
   }
   box.querySelector('form').onsubmit=async e=>{
     e.preventDefault();
     if(submit.disabled)return;
     if(!/^\d{6}$/.test(input.value))return warn('请输入 6 位数字课堂码');
     rooms.hidden=true;pending(true);
     try{
       const r=await fetch('/api/homework/live/join',{method:'POST',cache:'no-store',
         headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},
         body:JSON.stringify({code:input.value}),signal:AbortSignal.timeout(12000)});
       const result=await r.json();
       if(!box.open)return;
       if(!r.ok||!result.sid){
         pending(false);
         rooms.hidden=![404,409,410].includes(r.status);
         return warn(r.status===404?'找不到这个课堂码，请核对六位数字':result.error||'请核对课堂码后重试');
       }
       let next='/join?sid='+encodeURIComponent(result.sid);
       try{
         sessionStorage.setItem('live-back:'+uid,returnTo());
         sessionStorage.setItem('live-resume:'+uid,result.sid);
         next='/join?resume='+encodeURIComponent(result.sid);
       }catch{}
       box.close();location.assign(next);
     }catch{
       if(!box.open)return;
       pending(false);
       warn('暂时无法连接课堂，请重试');
     }
   };
   window.addEventListener('pagehide',close);
   window.addEventListener('hashchange',close);
   document.body.append(box);box.showModal();input.focus();
 };
 return trigger;
}
