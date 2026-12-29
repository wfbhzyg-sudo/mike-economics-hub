// Keep iOS browser chrome and the home indicator out of the layout.
// Do not change canvas scale or scroll the page to force toolbars away.
export function displayControls(show,isGuest){
 const doc=document,root=doc.documentElement,v=window.visualViewport
 // A standalone launch does not imply document fullscreen. Keep both entry points.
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
  if(on)pending=false
  for(const b of buttons){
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
   '<p>浏览器没有允许网页全屏。你可以关闭提示继续玩，或从主屏幕启动游戏。</p>'+
   '<p><b>iPhone / iPad</b>　如果右上角有指南针，点它用 Safari 打开。点「共享」→「添加到主屏幕」，如有「作为网页 App 打开」请开启，再点「添加」。</p>'+
   '<p><b>Android</b>　Chrome 菜单 → 添加到主屏幕 → 安装。</p>'+
   (isGuest()?'<p>主屏幕版可能无法读取游客进度。换入口前，建议先在校长手册导出存档。</p>':''))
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
