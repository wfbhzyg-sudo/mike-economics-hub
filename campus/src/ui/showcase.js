import {Vector4} from 'three'

// Only the title screen uses this clock. The player's weather and day never change.
export function showcase(menu,view,reduced){
 const stage=menu.querySelector('#orbit'),compass=menu.querySelector('.rose')
 const cycle=menu.querySelector('#cycle'),buttons=[...menu.querySelectorAll('[data-season]')]
 const interval=16
 let index=0,age=0,auto=!reduced.matches,angle=-.44,tilt=.656,hold=0,drag=null,drift=0
 const goal=new Vector4(1,0,0,0),weights=goal.clone(),start=goal.clone()
 let fade=1
 function pose(){
  view.poster(angle,tilt,weights)
  compass.style.transform='rotate('+angle+'rad)'
 }
 function state(){
  cycle.setAttribute('aria-pressed',auto)
  cycle.title=auto?'暂停环绕和季节轮播':'开启环绕和季节轮播'
  cycle.setAttribute('aria-label',cycle.title)
  stage.dataset.moving=auto
 }
 function season(i){
  index=i;age=0
  start.copy(weights)
  goal.setScalar(0).setComponent(i,1)
  fade=reduced.matches?1:0
  if(fade===1){weights.copy(goal);pose()}
  menu.dataset.season=i
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',n===index))
 }
 buttons.forEach((b,i)=>b.onclick=()=>season(i))
 cycle.onclick=()=>{auto=!auto;drift=hold=0;state()}
 reduced.addEventListener('change',()=>{
  auto=!reduced.matches;state()
  if(!auto){drift=0;weights.copy(goal);fade=1;if(!menu.hidden)pose()}
 })
 function move(dx,dy){
  const scale=5.5/innerWidth
  angle-=dx*scale
  tilt=Math.max(.38,Math.min(.9,tilt+dy*scale*.67))
  hold=5
  pose()
 }
 stage.onpointerdown=e=>{
  if(drag||e.button!==0)return
  stage.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp}
  drift=0
  menu.classList.add('turned')
 }
 stage.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x
  move(dx,e.clientY-drag.y)
  drift=Math.max(-1.9,Math.min(1.9,-5500*dx/innerWidth/Math.max(12,e.timeStamp-drag.t)))
  drag.x=e.clientX;drag.y=e.clientY;drag.t=e.timeStamp
 }
 stage.onlostpointercapture=e=>{
  if(drag?.id!==e.pointerId)return
  if(!auto||e.timeStamp-drag.t>90)drift=0
  drag=null
 }
 window.addEventListener('keydown',e=>{
  if(menu.hidden||document.querySelector('dialog[open]')||e.altKey||e.metaKey||e.ctrlKey)return
  const dir={ArrowLeft:-1,KeyQ:-1,ArrowRight:1,KeyE:1}[e.code]
  if(dir){e.preventDefault();drift=0;move(dir*innerWidth*.022,0);menu.classList.add('turned')}
 })
 state()
 season(index)
 return {
  show(){drag=null;drift=0;age=0;pose()},
  frame(dt){
   if(auto&&!drag){
    age+=dt
    if(age>=interval)season((index+1)%4)
    hold=Math.max(0,hold-dt)
    angle+=dt*(drift+.058*Math.max(0,1-hold))
    drift*=Math.exp(-5.8*dt)
   }
   if(fade<1){
    fade=Math.min(1,fade+dt/1.28)
    weights.lerpVectors(start,goal,fade*fade*(3-2*fade))
   }else if(!auto||drag)return
   pose()
  }
 }
}
