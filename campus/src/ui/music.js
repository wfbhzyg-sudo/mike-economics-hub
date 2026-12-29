// The browser must receive a real interaction before it may start the recording.
// Keep this preference on the device, outside both school and account data.
export function music(track){
 if(!track.dataset.file){
  for(const b of document.querySelectorAll('[data-music]'))b.hidden=true
  return
 }
 const key='nebs.music.v1'
 let allowed=true,started=false,hidden=document.hidden
 try{allowed=localStorage.getItem(key)!=='off'}catch{}
 track.volume=.74
 const buttons=[...document.querySelectorAll('[data-music]')]
 const icon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="M9 17V6l11-2v11M9 9l11-2"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5" fill="currentColor"/><ellipse cx="17" cy="15.5" rx="3" ry="2.5" fill="currentColor"/><path class="mute" d="M3 3l18 18"/></svg>'
 function display(){
  for(const b of buttons){
   b.setAttribute('aria-pressed',!track.paused)
   b.title=(track.error?'重试音乐':track.paused?'播放音乐':'静音')+' · M'
   b.setAttribute('aria-label',b.title)
  }
 }
 function play(){
  if(!allowed||hidden)return
  started=true
  if(!track.hasAttribute('src')||track.error)track.src=track.dataset.file
  track.play().catch(display)
 }
 function toggle(){
  allowed=track.paused
  try{localStorage.setItem(key,allowed?'on':'off')}catch{}
  if(allowed)play()
  else track.pause()
  display()
 }
 for(const b of buttons){b.innerHTML=icon;b.onclick=toggle}
 for(const event of ['playing','play','pause','error'])track.addEventListener(event,display)
 document.addEventListener('click',e=>{
  if(!started&&e.target.closest('#menu :is([data-a=learn],[data-a=play],[data-a=model],[data-season],#orbit)'))play()
 },true)
 window.addEventListener('keydown',e=>{
  if(e.code==='KeyM'&&!e.repeat&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.target.matches('input,select,textarea'))toggle()
 })
 function background(off){
  hidden=off
  if(off)track.pause()
  else if(started&&allowed)play()
 }
 document.addEventListener('visibilitychange',()=>background(document.hidden))
 window.addEventListener('pagehide',()=>background(true))
 window.addEventListener('pageshow',()=>background(document.hidden))
 display()
}
