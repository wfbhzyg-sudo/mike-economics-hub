import {Kit,noise} from './kit.js'
import * as T from 'three'
const pi=Math.PI,H=pi/2,iv=0xffedcd, dark=0x393244, slate=0x50526a,red=0xc75d42, light=0xe07b53, grey=0xe7dbc8,glass=0x456578,steel=0x42505c, green=0x247358, wood=0xc68243, yellow=0xffc541
const pick=(a,n)=>a[Math.floor(noise(n,1)*a.length)]
function tree(k,x,z,s=1,pine=false){
 k.at(x,0,z,0,()=>{
  k.cyl(0,1.64*s,0,.42*s,3.3*s,.42*s,0x6d4732,true)
  k.shade(0,0,5*s,4.2*s)
  const leaf=pick([0x7eaa46,0x4e9156,0xb4bd49,0x8daf48,0x76a34a,0xd99535],x*4+z)
  if(pine){for(let i=0;i<4;i++)k.cone(0,(3+i*1.14)*s,0,(4.2-.68*i)*s,3.7*s,(4.2-.68*i)*s,[0x326d54,0x417958,0x528759,0x649956][i],false,'pine');return}
  for(let i=0;i<9;i++){
   const a=i*2.4,r=i<6?1.12:.65,y=3.5+i*.23+noise(x,i)*.55,w=2+noise(i,z)
   k.ball(Math.sin(a)*s*r,y*s,Math.cos(a)*s*r,w*s,(w+.64)*s,w*s,i<3?0x568449:leaf,false,'foliage',i*.1,a)
  }
  for(let i=0;i<12;i++)k.ball(Math.sin(2.4*i)*s*1.76,(3.55+noise(i,x)*2.8)*s,Math.cos(2.4*i)*s*1.76,.85*s,.91*s,.76*s,i%2?leaf:0x98b746,false,'foliage')
 })
}
function flower(k,x,y,z,w=1){
 k.box(x,y+.16,z,w,.32,.46,0xb65b3a,true)
 k.box(x,y+.33,z,w+.09,.095,.52,0xe08d5f)
 k.box(x,y+.45,z,w,.26,.47,0x508a39)
 for(let i=0;i<5;i++)k.ball(x+(i-2)*w*.18,y+.59+.1*noise(i,x),z+.12*Math.sin(i),.21,.21,.23,[0xffb237,0xffe8cd,0xf07761,0xf37d92,0xffdf51][i])
}
function windowBay(k,x,y,z,w=2.1,h=2.15,awning=false){
 k.box(x,y,z,w+.18,h+.2,.19,dark,true)
 k.box(x,y,z+.12,w,h,.08,pick([glass,0x51677a,0x76919b,0x42586c,0xe8bc78],x+y),true)
 k.box(x,y+h*.26,z+.18,w,.085,.09,dark)
 for(let i of [-1,1]){
  k.box(x+i*w*.16,y,z+.18,.09,h,.09,dark)
  k.box(x,y+i*(h/2+.16),z+.14,w+.5,.2,.37,iv,true)
 }
 k.box(x,y+h/2+.3,z+.14,.39,.2,.39,iv)
 if(awning){
  k.box(x,y+h/2-.02,z+.68,w+.5,.13,1.36,green,true,'base',.33)
  k.box(x,y+h/2-.34,z+1.3,w+.53,.27,.11,0x18634d,true)
  k.box(x,y+h/2-.44,z+1.34,w+.53,.05,.11,0xeedfae)
 }
}
function arch(k,x,y,z,w,h,r,material=red,depth=.58){
 const v=h-r-.27
 k.box(x-w/2+(w/2-r)/2,y+v/2,z-depth/2,w/2-r,v,depth,material,false,'brick')
 k.box(x+w/2-(w/2-r)/2,y+v/2,z-depth/2,w/2-r,v,depth,material,false,'brick')
 k.panel('arc'+[w,h,r],s=>{s.moveTo(-w/2,0);s.lineTo(-r,0);s.absarc(0,0,r,pi,0,true);s.lineTo(w/2,0);s.lineTo(w/2,h-v);s.lineTo(-w/2,h-v);s.closePath()},x,y+v,z-depth,depth,material,true,'brick')
 for(let side of [-1,1]){
  k.box(x+side*(w/2+r)*.5,y+.19,z-depth*.5,w/2-r+.04,.4,depth+.12,grey,true)
  k.box(x+side*(w/2+r)*.5,y+v,z-depth*.5,w/2-r+.03,.12,depth+.12,iv)
 }
 k.panel('ring'+r,s=>{s.moveTo(-r,0);s.absarc(0,0,r,pi,0,true);s.lineTo(r+.16,0);s.absarc(0,0,r+.16,0,pi,false);s.closePath()},x,y+v,z,.074,0xe5996e,true)
 k.box(x,y+h-.23,z+.1,.43,.51,.22,iv,true)
}
function gable(k,x,y,z,l,d,h,c=slate){
 let a=Math.atan2(h,d/2),length=Math.hypot(h,d/2)
 for(let t of [-1,1])k.box(x,y+h*.5,z+t*d*.25,l,.22,length+.14,c,true,'roof',a*t)
 for(let side of [-1,1])k.at(x+side*(l/2-.39),y,z,H,()=>k.panel('gable'+[d,h],s=>{s.moveTo(-d/2,0);s.lineTo(0,h);s.lineTo(d/2,0);s.closePath()},0,0,-.11,.22,red,true,'brick'))
 k.box(x,y+h+.09,z,l+.02,.18,.29,steel,true)
}
function wing(k,l,floors,arc=false,gabled=true){
 const h=floors*4,n=Math.round(l/4.1),w=l/n,a=arc?2.35:0
 k.box(0,h/2,-3-a/2,l,h,6-a,red,true,'brick')
 if(!arc){
  k.box(0,2,-3,l+.05,4,6.08,grey,true)
  for(let i=1;i<=6;i++)k.box(0,i*.61,-3,l+.06,.052,6.13,0x965742)
 }
 for(let floor=0;floor<floors;floor++){
  let y=floor*4
  k.box(0,y+.02,-2.96,l+.08,.21,6.55,floor?0xf7d8ad:0xaa9982,true)
  for(let i=0;i<n;i++){
   const x=-l/2+(i+.5)*w
   if(!floor&&i%4===1){
    k.box(x,1.59,-a,2.25,3,.25,dark,true);k.box(x,1.54,.14-a,1.95,2.82,.13,glass)
    k.box(x,1.5,.24-a,.13,2.8,.07,dark);k.box(x,3.1,.18-a,2.6,.22,.32,iv,true)
    if(!arc)k.box(x,3.02,.95,2.82,.2,1.8,green,true,'base',.15)
   }else windowBay(k,x,y+2.05,-a,w*.55,2.08,!arc&&floor===1)
   if(arc){
    arch(k,x,y+.08,.21,w,3.96,w*.391)
    if(floor){
     k.box(x,y+1.23,.09,w-.64,.11,.11,dark,true)
     for(let j=-4;j<=4;j++)k.box(x+w*.08*j,y+.63,.08,.064,1.17,.064,dark)
     if((i+floor)%3===1)flower(k,x,y+.8,.4,1.6)
    }else if(i%2)flower(k,x+w/2,0,.55,.92)
   }else if(floor===0&&i%2===0)flower(k,x,0,.63,1.65)
   if(i%4===0&&floor===0)k.box(x-w/2+.1,h/2,.27,.115,h,.145,steel)
   if(!arc||floor===floors-1)k.box(x,y+2.08,-6.03,w*.54,2.03,.16,glass,true)
  }
 }
 k.box(0,h+.05,-3,l+.38,.27,6.7,iv,true)
 if(gabled){
  gable(k,0,h+.2,-3,l+.8,7.1,1.45)
  for(let x=-l/2+5;x<=l/2-3;x+=9){
   k.box(x,h+.85,-1.07,1.9,1.62,1.65,red,true)
   windowBay(k,x,h+.99,-.23,1.17,.92)
   k.at(x,h+1.69,-1.07,H,()=>gable(k,0,0,0,2.12,2.33,.61))
  }
 }else{
  k.box(0,h+.32,-3,l+.63,.31,6.95,slate,true)
  for(let t of [-1,1]){
   k.box(0,h+.6,-3+t*3.27,l+.4,.31,.26,grey,true)
   k.box(t*l*.31,h+.87,-3.32,2.4,.87,1.6,0x9b9b98,true)
   k.cyl(t*l*.31,h+1.34,-3.32,1.12,.1,1.12,steel)
  }
 }
 k.shade(0,.35,l*1.47,4.6)
}
function central(k){
 k.at(0,0,-1,H,()=>{
  for(let t of [-1,1]){
   let x=t*7-1
   k.box(x,3.97,0,8,7.94,4,red,true,'brick')
   for(let i of [-2,2])for(let u of [-1,1])k.at(x+i,0,u*2,u===1?0:pi,()=>{
    windowBay(k,0,6,0,2,2.06)
    k.box(0,1.95,0,3.12,3.5,.07,0x55363a)
    arch(k,0,0,.52,4,4,1.55)
    k.box(0,1.36,.14,1.88,2.66,.14,0x383844,true)
   })
  }
  k.box(-1,6.48,0,6,3,4,red,true,'brick')
  for(let u of [-1,1])k.at(-1,0,u*2,u===1?0:pi,()=>{
   arch(k,0,0,.45,6,5.04,2.67,red,2.45)
   for(let i of [-1.4,1.4])windowBay(k,i,6.49,0,1.55,1.66)
  })
  k.box(-1,8,0,22.26,.3,4.72,iv,true)
  gable(k,-1,8.22,0,22.73,5.26,1.3)
 })
 k.at(0,0,10,0,()=>{
  k.box(0,4.93,0,4.45,9.86,3.1,0xb84c36,true,'brick')
  for(let i of [0.42,4.06,9.91])k.box(0,i,0,4.87,.28,3.5,iv,true)
  for(let x of [-1.95,1.95])k.box(x,4.9,1.57,.23,9.74,.26,light,true)
  for(let x of [-.68,.68])windowBay(k,x,5.47,1.55,.7,1.45)
  k.box(0,1.72,1.58,2.62,3.1,.18,dark,true)
  k.box(0,1.76,1.71,2.33,2.9,.14,green,true);k.box(0,1.7,1.81,.1,3,.09,iv)
  k.box(0,3.44,2,3.2,.2,1.11,iv,true)
  for(let a of [0,H,-H])k.at(0,8,0,a,()=>{
   const z=a?2.27:1.64
   k.cyl(0,0,z,2.65,.23,2.65,dark,true,'base',H)
   k.cyl(0,0,z+.15,2.32,.1,2.32,iv,false,'base',H)
   for(let i=0;i<12;i++){let t=i*pi/6;k.box(Math.cos(t)*.97,Math.sin(t)*.97,z+.22,.17,.072,.04,dark,false,'base',0,0,t)}
   k.box(0,.4,z+.26,.09,.94,.07,dark)
   k.box(.26,.15,z+.3,.68,.13,.07,dark,false,'base',0,0,.52)
  })

  const cap=new T.ConeGeometry(1,1,4);k.add(cap,0,11.55,0,3.73,3.15,2.92,slate,true,'base',0,pi/4)
  k.cyl(0,13.9,0,.095,2.65,.095,steel);k.box(.88,14.63,0,1.8,.9,.075,0xe6432a,true)
  k.ball(.44,14.78,.05,.23,.23,.08,yellow)
  for(let x of [-1.83,1.83])flower(k,x,.1,1.97,.7)
 })
}
function play(k){
 k.box(-20,.02,3,12,.05,10,0x42aa94,true)
 k.box(-20,.05,3,8.4,.035,7,0xb4c752,true)
 k.at(-20,.08,2.4,0,()=>{
  for(let x of [-.8,.8])for(let z of [-.8,.8])k.cyl(x,1.55,z,.15,3.1,.15,0xb9dd34,true)
  k.box(0,.99,0,1.81,.21,1.81,0xef913c,true)
  k.cone(0,3.2,0,2.86,1.2,2.86,0xffbb36,true)
  for(let i of [-.72,.72])k.box(i,1.98,0,.12,.1,1.54,green)
  k.box(0,.55,2.14,1.25,.13,3.01,0xd5e3e1,true,'base',.34)
  for(let x of [-.66,.66])k.box(x,.71,2.14,.14,.31,3.1,0x9ace37,true,'base',.34)
  for(let i=0;i<5;i++){
   k.box(0,.24*i+.15,-1.26+i*.1,1.54,.1,.24,green)
   k.box(-2.16,.32*i+.28,0,2.72,.065,.07,0xf5ae61)
   k.box(-1.38-i*.41,.92,0,.06,1.8,.07,0xe47641)
  }
  k.cyl(-3.4,.98,0,.14,2,.14,green)
 })
 k.at(-6.5,0,-10.6,.16,()=>{
  k.box(0,1.4,0,1.48,2.8,1.48,0x1886ac,true)
  for(let a of [0,H,pi,-H])k.at(0,0,0,a,()=>{
   k.box(0,1.4,.76,1.13,2.22,.08,0x39617a,true)
   for(let x of [-.2,.2])k.box(x,1.4,.81,.052,2.2,.08,0x51c6de)
   for(let y=.45;y<=2.5;y+=.46)k.box(0,y,.81,1.17,.052,.09,0x51c6de)
   k.box(0,2.69,.78,1.09,.19,.07,iv)
  })
  k.box(0,2.88,0,1.68,.19,1.68,0x1eacc5,true);k.ball(0,2.97,0,1.45,.4,1.45,0x1eacc5)
 })
 k.box(19,.03,4,14,.07,12,0x93b74c,true)
 k.cyl(20,.16,5,6.3,.29,6.3,wood,true);k.cyl(20,.31,5,5.8,.06,5.8,0xf4d58c)
 for(let i=0;i<28;i++){const a=i*pi/14;k.cyl(20+3.08*Math.cos(a),.23,5+3.08*Math.sin(a),.45,.45,.45,wood,true)}
 k.box(15,.16,.1,5,.28,3,wood,true);k.box(15,.31,.1,4.7,.1,2.7,0xf4d58c)
 tree(k,24.6,1,1.25);tree(k,14.4,7.57,.97)
 bench(k,19.4,0,.25,pi);bench(k,24,0,7,.62)
 for(let x of [-26,-12,12,26]){
  tree(k,x,-11,1.02)
  tree(k,x,12.45,x===12?.72:.92)
  k.cyl(x,.15,-11,3,.32,3,0xcaa384,true)
 }
}
function bench(k,x,y,z,a=0){
 k.at(x,y,z,a,()=>{
  for(let u of [-1,1]){k.box(u,.42,-.23,.12,.84,.12,steel);k.box(u,.26,.23,.12,.52,.12,steel)}
  for(let i=0;i<3;i++)k.box(0,.52,.22*i-.22,2.7,.1,.19,wood,true)
  for(let i=0;i<2;i++)k.box(0,.77+i*.24,-.28,2.7,.2,.09,wood,true)
  k.shade(0,0,3.25,1.6)
 })
}
function shrub(k,x,z,w,d){
 k.box(x,.28,z,w,.55,d,0x54883d,true)
 let n=Math.floor(w+d)
 for(let i=0;i<n;i++){
  let a=(i+.5)/n-.5,dx=w>d?w*a:0,dz=d>w?d*a:0
  k.ball(x+dx,.69,z+dz,1.46,1.02,1.42,pick([0x79a23b,0x80af44,0x62943e],x+i+z))
  if(i%2===0)k.ball(x+dx,.99,z+dz+.29,.24,.26,.28,i%4?yellow:iv)
 }
 k.shade(x,z,w+2,d+2)
}
export function campus(){
 const k=new Kit()
 k.box(0,-.08,0,61,.16,30,0xf4dab4,true,'stone')
 for(let x of [-29,-9,9,29])k.box(x,.007,0,.19,.014,28,0xd6ac82)
 for(let z of [-12.97,12.97])k.box(0,.009,z,60,.017,.17,0xc69b76)
 for(let x of [-15,15])k.at(x,0,-14,0,()=>wing(k,30,3,x>0,x>0))
 k.at(-30,0,0,H,()=>wing(k,28,3,true,true))
 for(let z of [-8,8])shrub(k,30,z,1,9)
 k.box(0,4,-12.55,4,8,3,red,true,'brick');windowBay(k,0,5.92,-11);windowBay(k,0,2.03,-11,1.8,2,true)
 play(k)
 for(let x of [-24,-9,9,24]){
  shrub(k,x,14.14,10,1)
  k.box(x,.31,14.56,10.2,.62,.25,0xa35a41,true)
  k.box(x,.67,14.57,10.4,.12,.33,iv,true)
 }
 for(let x of [-29,-19,-14,-4,4,14,19,29]){
  k.box(x,.76,14.42,.62,1.55,.62,red,true,'brick')
  k.box(x,1.57,14.42,.79,.17,.77,iv,true);k.ball(x,1.84,14.42,.48,.55,.48,iv)
 }
 return k.finish()
}
function booth(k,art){
 const paint=art?0xea6244:0x357aa1
 k.box(0,.52,0,3.36,1,.93,paint,true)
 k.box(0,1.1,0,3.54,.14,1.17,wood,true)
 for(let x of [-1.46,1.46])k.cyl(x,1.38,-.32,.11,2.75,.11,wood,true)
 for(let i=0;i<9;i++){
  const x=(i-4)*.41,c=i%2?iv:paint
  k.box(x,2.68,0,.412,.16,1.76,c,false,'base',.17)
  k.box(x,2.41,.85,.413,.27,.09,c)
 }
 for(let i=0;i<4;i++){
  if(art){
   k.box((i-1.5)*.72,1.61,-.12,.66,.83,.11,iv,true,'base',-.21)
   k.ball((i-1.5)*.72,1.61,-.01,.47,.47,.05,[0xf7b027,0x488b66,0xdf5d35,glass][i])
  }else k.ball((i-1.5)*.78,1.49,0,.63,.62,.59,[yellow,0x6bb8c5,0xd97348,0xf2ad81][i])
 }
}
export function asset(id){
 const k=new Kit()
 if(id==='art'||id==='star')booth(k,id==='art')
 if(id==='seat'){bench(k,0,0,-.3);flower(k,-1.58,0,.19,.7)}
 if(id==='tree'){k.cyl(0,.22,0,2,.46,2,wood,true);tree(k,0,0,.74)}
 if(id==='tent'){
  for(let x of [-1.78,1.78])for(let z of [-1.7,1.7])k.cyl(x,1.4,z,.12,2.8,.12,steel)
  gable(k,0,2.7,0,4,4,.85,0x36a486)
  bench(k,0,0,-1);bench(k,0,0,1,pi)
  k.box(0,.78,0,2.69,.12,1.1,wood,true)
 }
 if(id==='lab'){
  k.box(0,.13,0,8,.26,6,wood,true)
  k.box(0,1.97,-2.85,8,3.94,.3,red,true,'brick')
  k.box(0,2,-2.65,4,1.72,.1,green,true)
  for(let i of [-1,1]){
   k.box(i*3.9,1.93,0,.2,3.86,6,light,true,'brick')
   for(let z of [-1.5,1.5])k.at(i*3.99,0,z,H*i,()=>windowBay(k,0,2.1,0,1.8,2))
   k.box(i*3.62,1.89,2.86,.62,3.77,.36,iv,true)
   for(let j of [-1,1]){k.box(i*1.85,.69,j*1.23,1.9,.84,1.28,wood,true)
    for(let x of [-.6,.6])k.box(i*1.85+x,.6,j*1.23+.85,.54,.65,.5,yellow,true)}
  }
  k.box(0,3.94,0,8.3,.28,6.36,iv,true);gable(k,0,4.1,0,8.6,6.6,1.21,slate)
  k.box(0,3.53,3.3,7.9,.21,1.6,green,true,'base',.17)
  for(let x of [-3.53,3.53])flower(k,x,0,3,1)
 }
 k.shade(0,0,id==='lab'?11:5,id==='lab'?8:3)
 return k.finish()
}
export function divider(low){
 const k=new Kit()
 if(!low)central(k)
 else for(const z of [-7,7]){
  k.box(0,.38,z,4,.76,9,red,true,'brick')
  k.box(0,.81,z,4.27,.16,9.22,iv,true)
  for(let x of [-1.78,1.78])k.box(x,1.1,Math.sign(z)*2.75,.62,2.2,.6,red,true,'brick')
 }
 return k.finish()
}

export {tree,shrub,bench,wing,gable}
