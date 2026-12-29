import {Color,Vector3} from 'three'
import {setLampGlow} from '../assets/kit.js'
const stops=[
 [-1,-28,168,129,0xfff0cc,2.52,1.44,0xc9decd,.18],
 [0,68,145,118,0xfff4df,2.38,1.5,0xcbe3d8,.04],
 [1,-10,185,95,0xfff8e8,2.6,1.48,0xc7e1d2,0],
 [3,-88,132,126,0xffe4b5,2.45,1.36,0xd7dec6,.19],
 [5,-135,78,112,0xffbe85,2.15,1.16,0xe3cbb8,1]
].map(([at,x,y,z,c,s,h,b,g])=>({at,pos:new Vector3(x,y,z),color:new Color(c),s,h,sky:new Color(b),g}))
const grey=new Color(0xdce8f0),sky=new Color()
export function daylight(light,hemi,canvas){
 let prev
 return (phase=-1,rain=0)=>{
  const key=Math.round(phase*16)+rain*1000
  if(prev===key)return false
  prev=key
  const i=Math.max(1,stops.findIndex(p=>p.at>=Math.min(5,phase)))
  const a=stops[i-1],b=stops[i],u=(Math.min(phase,5)-a.at)/(b.at-a.at)
  light.position.lerpVectors(a.pos,b.pos,u)
  light.color.copy(a.color).lerp(b.color,u)
  light.intensity=a.s+(b.s-a.s)*u
  hemi.intensity=a.h+(b.h-a.h)*u
  sky.copy(a.sky).lerp(b.sky,u)
  if(rain){
   light.position.y+=45
   light.color.lerp(grey,.88)
   light.intensity=rain===1?1.95:1.65;hemi.intensity=1.55
   sky.set(rain===1?0xb8cbd0:0xa3b8c2)
  }
  setLampGlow(Math.max(a.g+(b.g-a.g)*u,rain*.33))
  canvas.style.backgroundColor=phase<0&&!rain?'':sky.getStyle()
  return true
 }
}
