// Use elapsed seconds rather than the OS key-repeat speed.
export function keyboard(view,blocked,redraw,editing){
 const down=new Set(),reset=()=>down.clear()
 const codes=new Set('KeyA KeyW KeyS KeyD ArrowLeft ArrowRight ArrowDown ArrowUp KeyQ KeyZ KeyE Equal Minus NumpadAdd NumpadSubtract'.split(' '))
 window.addEventListener('keydown',e=>{
  if(e.code==='KeyQ'&&editing()||!codes.has(e.code)||blocked()||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,textarea,select'))return
  e.preventDefault();down.add(e.code)
 })
 window.addEventListener('keyup',e=>down.delete(e.code))
 window.addEventListener('blur',reset)
 document.addEventListener('visibilitychange',reset)
 const key=(...list)=>Number(list.some(k=>down.has(k)))
 return seconds=>{
  if(!down.size)return
  if(blocked())return reset()
  const t=Math.min(seconds,.05),x=key('KeyA','ArrowLeft')-key('KeyD','ArrowRight'),y=key('KeyW','ArrowUp')-key('KeyS','ArrowDown')
  const turn=key('KeyQ','KeyZ')-key('KeyE'),zoom=key('Minus','NumpadSubtract')-key('Equal','NumpadAdd')
  if(x||y)view.pan(x*t*innerHeight*.6,y*t*innerHeight*.6,false)
  if(turn)view.pan(turn*t*135,0,true)
  if(zoom)view.zoom(Math.exp(zoom*t*1.6))
  redraw()
 }
}
