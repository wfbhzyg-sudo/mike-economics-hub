import * as T from 'three'
import {Kit,noise} from '../assets/kit.js'
import {treeStyle,festival} from '../game/growth.js'
// Keep the lower-contrast city outside the playable terrain, below the 3 m grid.
export function district(){
 const k=new Kit(),pave=0xd4d0bd
 k.box(70,-1.28,69,226,.8,209,pave,false,'stone')
 for(const x of [-10,160]){
  k.box(x,-.83,69,14,.08,209,0x9caaa9)
  for(let z=-30;z<170;z+=6)k.box(x,-.77,z,.24,.02,3,0xfff5d9)
 }
 for(const z of [-10,150]){
  k.box(70,-.78,z,226,.1,12,0xabb4af)
  for(let x=-40;x<179;x+=6)k.box(x,-.71,z,3,.02,.21,0xfff8e2)
 }
 for(let i=0;i<10;i++)k.box(-16+i*1.37,-.68,106.5,.74,.1,4,0xf9f3dd)
 k.box(.2,-.76,86,6,.12,31,0x94a9a7)
 k.box(-.4,-.43,106,6,.72,5,0xe6d4b4)
 for(const z of [76,87,98]){
  k.at(-.25,-.66,z,0,()=>{
   k.box(0,1.55,0,2.9,2.35,8.5,0xe4ab4b,true)
   k.box(0,2.79,0,2.79,.14,8.32,0xf8dfa1)
   k.box(0,1.97,0,2.94,1.07,8.53,0x516475)
   for(const sign of [-1,1]){
    for(let j=-3;j<=3;j++)k.box(sign*1.47,1.97,j,.06,1.1,.11,0xdf9c39)
    for(const a of [-2.65,2.65])k.cyl(sign*1.37,.58,a,1.22,.43,1.22,0x424952,false,'base',0,0,Math.PI/2)
    k.ball(sign,1,4.26,.4,.28,.09,0xffefb8,false,'light')
   }
  })
 }
 for(const [x,z,n] of [[-31,0,9],[174,5,9],[63,8,5],[79,24,4]]){
  for(let i=0;i<n;i++){
   const u=x+(n<6?i*18:0),v=z+(n<6?0:i*17),h=4+noise(i,x)*8
   k.box(u,h/2-.83,v,13,h,11,[0xc4c2ae,0xc0b19f,0xb5c4b6][i%3])
   k.box(u,h-.73,v,13.5,.26,11.5,0xb4aba1)
   k.box(u+3,h-.17,v-2,3,1.1,3,0xd4cdba)
   for(let j=2;j<h-1;j+=2.8)for(const side of [-1,1])k.box(u+side*6.5,j,v,.09,1,8,0x95a6a5)
  }
 }
 return k.finish(false)
}
export function decorations(scene){
 const petals=new T.InstancedMesh(new T.OctahedronGeometry(.5),new T.MeshBasicMaterial(),20)
 petals.frustumCulled=false;petals.count=0;scene.add(petals)
 const flags=new T.InstancedMesh(new T.ConeGeometry(.3,.8,3),new T.MeshBasicMaterial(),256)
 flags.count=0;flags.frustumCulled=false;scene.add(flags)
 const o=new T.Object3D(),color=new T.Color()
 let trees=[]
 function refresh(s,poster){
  trees=poster?[]:s.items.filter(b=>b.kind==='tree'&&[1,2].includes(treeStyle(b)))
  flags.count=0;petals.count=0
  if(!poster&&festival(s.day))for(const b of s.items){
   if(!['stage','plaza','artbooth','astrobooth','field','court','tennis'].includes(b.kind))continue
   const n=Math.min(26,b.w*4)
   for(let j=0;j<n&&flags.count<256;j++){
    o.position.set((b.x+(j+.5)*b.w/n)*3,4.5-.6*Math.sin(j/n*Math.PI),3*b.z)
    o.scale.set(1,1,1);o.rotation.set(0,0,Math.PI);o.updateMatrix()
    flags.setMatrixAt(flags.count,o.matrix);flags.setColorAt(flags.count++,color.set([0xc84526,0xf1ba39,0x189b88][j%3]))
   }
  }
  flags.instanceMatrix.needsUpdate=true
  if(flags.instanceColor)flags.instanceColor.needsUpdate=true
 }
 function frame(t){
  if(!trees.length)return
  petals.count=20
  for(let i=0;i<20;i++){
   const p=t*.23+i*.237,f=p%1,b=trees[(i+Math.floor(p)*3)%trees.length]
   const size=.34*Math.sin(f*Math.PI)
   o.position.set((b.x+.5)*3+Math.sin(p*11)+f*1.6,4.6-4.35*f,(b.z+.5)*3+Math.cos(i+t))
   o.scale.set(size,.3*size,.6*size);o.rotation.set(i+t,0,i+2*t);o.updateMatrix()
   petals.setMatrixAt(i,o.matrix);petals.setColorAt(i,color.set(treeStyle(b)===1?0xffcc49:0xffa8bf))
  }
  petals.instanceMatrix.needsUpdate=petals.instanceColor.needsUpdate=true
 }
 return {refresh,frame}
}
