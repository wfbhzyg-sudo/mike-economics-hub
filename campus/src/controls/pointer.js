// Pointer capture, drag and compound two-finger camera controls.
export function bindPointer(canvas,view,controller){
 const {pointers,restoreStroke,drawAt,position,tap,pickWall,toolbar,locked}=controller
function pinch(){
 const [[x,y],[u,v]]=[...pointers.values()]
 return [(x+u)/2,(y+v)/2,Math.hypot(x-u,y-v)||1,Math.atan2(v-y,u-x)]
}
canvas.onpointerdown=e=>{
 if(locked())return
 const {clientX:x,clientY:y,pointerId:id}=e
 pointers.set(id,[x,y]);canvas.setPointerCapture(id)
 if(pointers.size>=2){
  restoreStroke()
  controller.drag={pinch:pinch()};return
 }
 const rotate=e.button===2||e.shiftKey
 const draw=controller.canDraw()&&!rotate&&!e.button
 controller.drag={x,y,draw,rotate,moved:!!e.button||rotate,first:view.spot(x,y).map(Math.floor)}
 if(draw){
  controller.remember()
  position();drawAt(...controller.drag.first)
 }
}
canvas.onpointerleave=()=>view.hover(null)
canvas.onpointermove=e=>{
 if(!controller.drag&&controller.wall()){view.hover(pickWall(e.clientX,e.clientY));return}
 if(!controller.drag||!pointers.has(e.pointerId))return
 const {clientX:x,clientY:y}=e
 pointers.set(e.pointerId,[x,y])
 if(controller.drag.pinch){
  if(pointers.size<2)return
  const [u,v,d,t]=controller.drag.pinch,[a,b,c,r]=controller.drag.pinch=pinch()
  controller.unfollow()
  const angle=Math.atan2(Math.sin(r-t),Math.cos(r-t))
  if(d>25&&c>25&&Math.abs(angle)<.6)view.pan(-100*angle,0,true)
  view.pan(a-u,b-v,false);if(d>12&&c>12)view.zoom(d/c,a,b);position();return
 }
 if(controller.drag.draw)return drawAt(...view.spot(x,y).map(Math.floor))
 const dx=x-controller.drag.x,dy=y-controller.drag.y
 if(!controller.drag.moved&&Math.hypot(dx,dy)<4)return
 controller.unfollow()
 controller.drag.moved=true;view.pan(dx,dy,controller.drag.rotate);controller.drag.x=x;controller.drag.y=y;position()
}
canvas.onpointerup=canvas.onpointercancel=e=>{
 pointers.delete(e.pointerId)
 if(!controller.drag)return
 if(controller.drag.pinch&&pointers.size)return
 if(!controller.drag.pinch&&e.type==='pointerup'){
  if(controller.drag.draw)drawAt(...view.spot(e.clientX,e.clientY).map(Math.floor))
  else if(!controller.drag.moved)tap(e.clientX,e.clientY)
 }else restoreStroke()
 controller.drag=null;position()
}
}
