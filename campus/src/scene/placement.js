import * as T from 'three'
import {cells,xy,pathCells,rise} from '../game/architect.js'
// One reusable instanced mesh. Sweep through the actual occupied cells, skipping
// holes in the footprint. No model re-upload or shadow pass per animation frame.
export function placement(scene){
 const sparks=new T.InstancedMesh(new T.OctahedronGeometry(.5),new T.MeshBasicMaterial({depthTest:false,transparent:true}),96)
 sparks.count=0;sparks.frustumCulled=false;sparks.renderOrder=12;scene.add(sparks)
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const mat=new T.Matrix4()
 let start=0,points=[],y
 function trigger(op,b){
  if(reduced.matches||!op||['remove','uncover','erase'].includes(op.type))return
  const list=b?cells(b).map(xy):op.a?pathCells(op.a,op.b):[]
  if(!list.length)return
  const n=Math.min(96,Math.max(8,list.length))
  points=Array.from({length:n},(_,j)=>{
   const [x,z]=list[Math.floor(j*list.length/n)]
   const a=j*2.4
   return [(x+.5)*3+Math.cos(a)*1.2,(z+.5)*3+Math.sin(a)*1.2,j/n*.26]
  })
  y=(b?.level||0)*rise+(op.type==='cover'?3:.65)
  start=performance.now()
 }
 function frame(now){
  if(!points.length)return false
  let n=0
  for(const [x,z,gap] of points){
   const t=(now-start)/490-gap
   if(t<=0||t>=1)continue
   const size=.58*Math.sin(t*Math.PI)
   sparks.setMatrixAt(n,mat.makeScale(size,size*1.85,size).setPosition(x,y+2.7*t,z))
   sparks.setColorAt(n,new T.Color(n%3?0xffdf75:0xfafbea));n++
  }
  sparks.count=n;sparks.instanceMatrix.needsUpdate=true
  if(n)sparks.instanceColor.needsUpdate=true
  if(now-start>630)points=[]
  return true
 }
 return {sparks,trigger,frame}
}
