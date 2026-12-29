// Keep iOS browser chrome and the home indicator out of the layout.
// Do not change canvas scale or scroll the page to force toolbars away.
export function displayControls(show){
 const doc=document,root=doc.documentElement,v=window.visualViewport
 const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone
 const buttons=doc.querySelectorAll('[data-screen]')
 const active=()=>doc.fullscreenElement||doc.webkitFullscreenElement
 let frame=0,last='',pending=false
 function layout(){
  frame=0
  const use=v&&Math.abs(v.scale-1)<.02
  const top=use?Math.max(0,Math.ceil(v.offsetTop)):0
  const height=use?Math.min(innerHeight,Math.floor(v.height)):innerHeight
  const bottom=Math.max(0,root.clientHeight-height-top)
  const key=[height,top,bottom].join('/')
  if(last===key)return
  last=key
  root.style.setProperty('--screen-top',top+'px')
  root.style.setProperty('--screen-bottom',bottom+'px')
  root.style.setProperty('--screen-height',height+'px')
  root.classList.toggle('short-screen',height<=362)
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(layout)}
 function sync(){
  const on=!!active()
  for(const b of buttons){
   b.hidden=!!installed&&!on
   b.setAttribute('aria-pressed',String(on))
   b.title=b.textContent=on?'退出全屏':'全屏'
   b.setAttribute('aria-label',b.title)
  }
  schedule()
 }
 function hint(){
  if(!pending||active())return
  pending=false
  show('fullscreen','全屏游玩',
   '<p>当前浏览器未允许全屏。用系统浏览器打开游戏，或从主屏幕启动。</p>'+
   '<p><b>iPhone / iPad</b>　Safari → 分享 → 添加到主屏幕。如有「作为网页 App 打开」，请开启。</p>'+
   '<p><b>Android</b>　Chrome → 菜单 → 添加到主屏幕，选择安装。</p>'+
   '<p>游客进度只在当前浏览器内保存，主屏幕版可能使用独立存储。换入口前，可在校长手册导出备份。</p>')
 }
 async function toggle(){
  if(active()){
   const exit=doc.exitFullscreen||doc.webkitExitFullscreen
   if(exit)try{await exit.call(doc)}catch{sync()}
   return
  }
  pending=true
  try{
   if(root.requestFullscreen&&doc.fullscreenEnabled!==false)await root.requestFullscreen({navigationUI:'hide'})
   else if(root.webkitRequestFullscreen&&doc.webkitFullscreenEnabled!==false)root.webkitRequestFullscreen()
   else return hint()
   if(active())pending=false
   else setTimeout(hint,1000)
  }catch{hint()}
 }
 for(const b of buttons)b.addEventListener('click',toggle)
 for(const event of ['fullscreenchange','webkitfullscreenchange'])doc.addEventListener(event,sync)
 for(const event of ['resize','pageshow','orientationchange'])window.addEventListener(event,schedule)
 v?.addEventListener('resize',schedule)
 v?.addEventListener('scroll',schedule)
 layout();sync()
}
