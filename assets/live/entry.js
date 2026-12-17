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
export function observeLesson(host,fn,signal,studentId,{onError,interval}={}){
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
     const {classes,viewer,role}=await r.json();
     if(seq!==ticket||!host.isConnected)return;
     if(studentId&&(role!=='student'||viewer!==studentId))return fn([]);
     fn(classes.filter(c=>c.sid));
   }catch{if(seq===ticket&&host.isConnected)onError?onError():fn([])}
   finally{
     clearTimeout(timeout);
     if(seq===ticket)timer=setTimeout(read,interval||15000+Math.random()*3000)
   }
 }
 signal?.addEventListener('abort',stop,{once:true});
 const options={signal:events.signal};
 const suspend=()=>{cancel();if(studentId&&host.isConnected)fn([])};
 window.addEventListener('pagehide',suspend,options);
 document.addEventListener('visibilitychange',()=>document.hidden?suspend():read(),options);
 window.addEventListener('pageshow',e=>{if(e.persisted)read()},options);
 window.addEventListener('online',read,options);
 if(studentId)window.addEventListener('mike:lesson-change',read,options);
 read();
 return stop
}
// Only authenticated bootstrap responses can create links. A lesson event is
// an invalidation, never a source of class data or an automatic attendance.
export function studentInvitations(host,uid,returnTo,surface){
 host.dataset.liveInvites=surface;
 host.setAttribute('aria-label','正在上课的教学班');
 host.setAttribute('aria-live','polite');
 host.setAttribute('aria-atomic','true');
 const css=document.querySelector('link[data-code-styles]');
 if(css&&!css.sheet){
   host.hidden=true;
   const reveal=()=>{host.hidden=false};
   css.addEventListener('load',reveal,{once:true});
   css.addEventListener('error',reveal,{once:true});
 }
 return observeLesson(host,rows=>{
   const next=JSON.stringify(rows);
   if(host.dataset.rooms===next)return;
   host.dataset.rooms=next;
   const fragment=document.createDocumentFragment();
   for(const c of rows){
     const a=document.createElement('a');
     a.className='live-join';a.href='/join?sid='+encodeURIComponent(c.sid);
     a.dataset.course=c.course;
     a.innerHTML='<span class="lesson-symbol" aria-hidden="true"><svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">'+
       '<rect x="3" y="5" width="30" height="21" rx="4"/><path d="M18 26v5m-7 0h14"/><path d="m15 10 9 5.5-9 5.5Z" stroke="none" fill="currentColor"/></svg></span>'+
       '<span class="lesson-text"><span class="lesson-now">正在上课</span><strong></strong></span>'+
       '<span class="lesson-go"><b></b><svg aria-hidden="true" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 10h14m-6-6 6 6-6 6"/></svg></span>';
     a.querySelector('strong').textContent=c.name;
     a.querySelector('b').textContent=c.joined?'回到课堂':'加入课堂';
     a.addEventListener('click',()=>{try{sessionStorage.setItem('live-back:'+uid,returnTo())}catch{}});
     fragment.append(a);
   }
   host.replaceChildren(fragment);
 },undefined,uid);
}

export function studentLesson(host,state){
 const head=host.closest('[data-student-assignments]')?.querySelector('.paper-head');
 if(!head||state.user?.role!=='student')return;
 const back=()=>location.pathname+location.search+location.hash;
 head.append(classroomCodeButton('home',state.user.id,state.csrf,back));
 studentInvitations(host,state.user.id,back,'home');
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
