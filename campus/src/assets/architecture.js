import {addArchArcade,addClockDormer} from './facade-models.js'
import {addBasketballCourt,addTennisCourt,addPlayground,addSandbox,addArtMusic,addClinicUnit,addSkylightWell,addBuildingGableRoof} from './assets-batch3.js'
import {addSeasonalTree,addBenchPlanter,addBikeShed,addFenceWall,addLampSign,addRiverEdge,addIndoorLocker,addWallIvy,addSillFlowers,addTrophyCabinet,addPottedPlant,addTeacherPodium} from './assets-batch4.js'
const treeKinds=['camphor','ginkgo','sakura','pine']
import {addBook} from './living.js'
import {profile} from '../game/stairs.js'
import * as T from 'three'
import {Kit,release,noise} from './kit.js'
import {tree,shrub} from './campus.js'
import {addLibrarySet,addStaffOffice,addScienceLab,addRestroomUnit,addCafeCounter,addNoiseHedge,addWaterBench,addCoveredWalk} from './assets-batch1.js'
import {honorGate} from './honor-gate.js'
import {addMainGate,addSunkenPlaza,addFlagStage,addPavilion,addClubArt,addClubAstro,addPhoneBooth,addRiverBridge} from './assets-batch2.js'
import {N,index,level,top,tiles,flight,rise,boundary,W,H,inMap,river,xy,gate,dirs,room,types,cells,layout,edge,counterSlot} from '../game/architect.js'
const pi=Math.PI,cream=0xf7ebd4,creamLit=0xfff4df,stone=0xded7ca,stoneDark=0xb5afa3,stoneTrim=0xc9c2b4,red=0xc1593f,redDeep=0x9d432e,ink=0x313442,iron=0x3d4352,teal=0x246b55,tealDark=0x18503f,awningHem=0xf1e1bb,wood=0xb77440,roofSlate=0x4f5468
export const mid=i=>xy(i).map(x=>x*3+1.5)
export function terrain(){
 const k=new Kit(),grid=new Kit()
 for(const [x,z,w,d] of [[0,0,18,10],[0,10,50,22],[2,32,48,14]]){
  k.box((x+w/2)*3,-2.2,(z+d/2)*3,w*3,3,d*3,0xb88758)
 }
 for(let x=0;x<W;x++)for(let z=0;z<H;z++)if(inMap(x,z)){
  const X=x*3+1.5,Z=z*3+1.5,wet=river(x,z)
  k.box(X,wet?-.68:-.4,Z,3,.78,3,wet?0x59b5b2:[0x98bd61,0x9bbe60,0x9ec064,0x9abe61][Math.floor(4*noise(x,z))],false,wet?'water':'meadow')
  if(wet)continue
  for(let [dx,dz] of dirs){
   if(dx+dz===1||!inMap(x+dx,z+dz)||river(x+dx,z+dz))
    grid.box(X+dx*1.5,.159,Z+dz*1.5,dx?.04:3,.016,dz?.04:3,0x899957)
   if(inMap(x+dx,z+dz)&&river(x+dx,z+dz)){
    k.at(X+dx*1.5,0,Z+dz*1.5,Math.atan2(dx,dz),()=>{
     k.box(0,-.34,.02,3,.88,.36,stone,false,'ashlar')
     k.box(0,-.14,.18,3,.42,.12,stoneDark)
     k.box(0,.02,.02,3,.10,.42,cream)
    })
   }
   if(!inMap(x+dx,z+dz)){
    if(!(x===2&&dx===-1&&Math.abs(z-35)<=2))k.box(X+dx*1.52,.07,Z+dz*1.52,dx?.23:3,.26,dz?.23:3,0x638c46)
    if((x+z)%3===1&&Math.abs(z-35)>2)tree(k,X+dx*2.65,Z+dz*2.65,.68+noise(z,x)*.3,noise(x,z)>.48)
   }
  }
 }
 const [x,z]=mid(gate)
 k.box(4.2,-2.2,z,4.2,3,13.6,0xb88758)
 k.box(4.2,-.4,z,4.2,.78,13.6,0x98bd61)
 k.box(x-3.1,-.025,z,8.6,.14,4.2,0xead3ac,false,'stone')
 k.at(4.8,-.01,z,-pi/2,()=>addMainGate(k,false))
 return [k.finish(),grid.finish(false)]
}
function exteriorDoor(k,h,ground,openAir,wallColor,wallMat){
 for(const t of [-1,1]){
  k.box(t*1.24,h/2,0,.52,h,.26,wallColor,false,wallMat)
  if(ground){
   k.box(t*1.24,.26,.04,.54,.52,.3,stoneDark,false,'ashlar')
   k.box(t*1.24,.54,.06,.56,.07,.33,stoneTrim)
  }
  k.box(t*1.12,1.62,.15,.22,3.12,.11,cream)
  k.box(t*1.12,.14,.16,.28,.18,.16,creamLit)
  k.box(t*1.12,3.02,.16,.28,.18,.16,creamLit)
  k.box(t*.98,1.54,.03,.12,3.04,.28,ink)
 }
 k.box(0,3.44,0,2.04,.8,.26,wallColor,false,wallMat)
 k.box(0,3.02,.03,2,.1,.26,ink)
 k.box(0,2.46,.04,1.94,.09,.18,ink)
 k.box(0,1.5,.06,.09,2.92,.14,ink)
 k.box(0,.68,.01,1.84,1.18,.1,teal)
 k.box(0,1.86,.01,1.84,1.12,.08,0x466d82)
 k.box(0,2.74,.01,1.84,.46,.08,0x6c9bb0)
 for(const t of [-1,1])k.box(t*.14,1.26,.08,.05,.22,.08,0xe6be63)
 k.box(0,3.16,.15,2.44,.24,.34,cream,true)
 k.box(0,3.19,.21,.36,.3,.36,creamLit)
 if(openAir){
  k.box(0,3.12,.64,2.54,.13,1.22,teal,true,'base',.18)
  k.box(0,2.91,1.22,2.56,.22,.09,tealDark,true)
  k.box(0,2.79,1.23,2.56,.05,.09,awningHem)
  for(const t of [-1,1]){
   k.box(t*1.06,3.36,.54,.06,.06,.96,iron,false,'base',.46)
   k.box(t*1.06,3.58,.14,.14,.14,.08,ink)
   k.box(t*1.18,2.48,.18,.14,.24,.14,ink)
   k.box(t*1.18,2.48,.23,.11,.17,.1,0xffe194,false,'light')
  }
  if(ground){
   k.box(0,.12,.34,2.3,.18,.54,cream,true)
   k.box(0,.05,.48,2.52,.1,.78,stoneTrim)
  }
 }
}
function exteriorWindow(k,ground,openAir,lv,u,v,j){
 const h0=noise(u*3.17+lv*11.3,v*5.71+j*2.93),lit=h0>.8
 const glass=lit?0xf0c47a:[0x3c5f73,0x466b80,0x355466][Math.floor(h0*15)%3]
 k.box(0,1.98,.135,1.66,1.84,.04,glass)
 k.box(0,2.66,.158,1.6,.34,.012,lit?0xffe4a8:0x6f97ac)
 for(const t of [-1,1])k.box(t*.88,1.98,.15,.12,2.04,.14,ink,true)
 k.box(0,2.95,.15,1.88,.11,.14,ink)
 k.box(0,1.01,.15,1.88,.11,.14,ink)
 k.box(0,2.48,.185,1.72,.08,.06,ink)
 for(const t of [-1,1])k.box(t*.28,1.98,.185,.065,1.88,.06,ink)
 k.box(0,1.98,-.135,1.66,1.84,.04,0x639db2)
 k.box(0,1.98,-.175,.08,1.88,.06,ink)
 k.box(0,2.48,-.175,1.72,.08,.06,ink)
 if(openAir){
  k.box(0,3.09,.16,2.16,.22,.34,cream,true)
  k.box(0,3.22,.18,2.26,.07,.38,creamLit)
  k.box(0,3.13,.22,.34,.3,.36,creamLit,true)
  k.box(0,.88,.18,2.12,.15,.36,cream,true)
  for(const t of [-1,1])k.box(t*.76,.74,.19,.16,.16,.24,ground?stoneTrim:cream)
  if(lv%2===1){
   k.box(0,2.86,.52,2.12,.1,.86,teal,true,'base',.34)
   k.box(0,2.63,.92,2.14,.19,.07,tealDark,true)
   k.box(0,2.52,.93,2.14,.045,.075,awningHem)
   for(const t of [-1,1])k.box(t*.96,2.7,.5,.045,.045,.76,iron,false,'base',-.22)
  }
  if(lv<=1&&noise(u*2.3+lv*7.1,v*4.1+j*1.9)>.72)addSillFlowers(k,0,.96,.26)
 }
}
function exteriorTrim(k,ground,openAir,hasAbove,rightIn,rightConcave,u,v,wallColor,wallMat){
 if(openAir){
  if(hasAbove){
   k.box(0,3.82,.05,3.02,.07,.3,ground?stoneDark:redDeep)
   k.box(0,3.96,.08,3.02,.22,.38,cream,true)
   k.box(0,4.11,.1,3.02,.09,.43,creamLit)
  }else{
   k.box(0,3.82,.06,3.02,.09,.32,ground?stoneDark:redDeep)
   k.box(0,3.97,.11,3.04,.22,.46,cream,true)
   k.box(0,4.11,.14,3.06,.09,.52,creamLit)
  }
  if(!rightIn){
   if(ground){
    k.box(1.5,1.92,0,.4,3.84,.4,cream,true)
    k.box(1.5,.28,0,.48,.56,.48,stoneDark,true)
    k.box(1.5,.58,0,.5,.08,.5,stoneTrim)
   }else{
    k.box(1.5,1.92,0,.28,3.84,.28,red,false,'brick')
    for(let q=0;q<6;q++){
     const wide=q%2===0
     k.box(1.5,.34+q*.63,0,wide?.42:.33,wide?.36:.28,wide?.42:.33,wide?cream:creamLit,wide)
    }
   }
   const cw=hasAbove?.52:.6
   k.box(1.5,3.97,0,cw,.24,cw,cream,true)
  }else if(rightConcave){
   k.box(1.5,1.92,0,.26,3.84,.26,wallColor,false,wallMat)
   k.cyl(1.3,1.98,.2,.13,3.92,.13,iron)
   for(const y of [1.15,2.85])k.cyl(1.3,y,.2,.19,.08,.19,ink)
   if(ground)k.box(1.24,.14,.28,.16,.14,.24,ink)
  }else if((u+v)%4===0){
   if(ground){
    k.box(1.5,1.92,.06,.26,3.8,.26,cream)
    k.box(1.5,.27,.08,.32,.54,.3,stoneDark)
   }else{
    k.box(1.5,1.92,.05,.26,3.8,.26,red,false,'brick')
    k.box(1.5,3.74,.08,.32,.14,.3,cream)
   }
  }else if(ground&&noise(u*5.13,v*3.71)>.76){
   addWallIvy(k,1.38,.36,.18)
  }
 }else{
  k.box(0,3.98,0,3,.26,.26,cream)
 }
}
function roofParapet(k,x,z,a,ground,openAir,rightIn){
 k.at(x,0,z,a,()=>{
  k.box(0,4.33,-.02,3,.36,.24,ground?stone:red,false,ground?'ashlar':'brick')
  k.box(0,4.56,openAir?.01:-.02,3.02,.11,openAir?.34:.24,creamLit,true)
  if(!rightIn&&openAir)k.box(1.5,4.36,0,.42,.5,.42,creamLit,true)
 })
}
function rooftopProps(roof,b,l,net){
 const exposed=cells(b).filter(i=>!net.shell[i+N]&&!net.skylights?.has(i))
 if(!exposed.length)return
 const set=new Set(exposed)
 const isInner=i=>{const [x,z]=xy(i);return dirs.every(([dx,dz])=>inMap(x+dx,z+dz)&&set.has(index(x+dx,z+dz,l)))}
 const used=new Set()
 const near=(x,z,r)=>[...used].some(i=>{const [a,c]=xy(i);return Math.abs(a-x)<=r&&Math.abs(c-z)<=r})
 // Place miniature skylights on spacious 2x2 interior roof patches.
 for(const i of exposed){
  const [x,z]=xy(i)
  if(used.size>=3||near(x,z,3))continue
  if(!isInner(i))continue
  const patch=[i,index(x+1,z,l),index(x,z+1,l),index(x+1,z+1,l)]
  if(!patch.every(c=>set.has(c)&&isInner(c)))continue
  const cx=(x+1)*3,cz=(z+1)*3
  roof.box(cx,4.31,cz,3.3,.32,2.2,cream,true)
  roof.box(cx,4.54,cz-.48,3.04,.09,1.08,0x5a8196,false,'base',-.32)
  roof.box(cx,4.54,cz+.48,3.04,.09,1.08,0x496d82,false,'base',.32)
  roof.box(cx,4.72,cz,3.12,.1,.14,ink,true)
  for(const t of [-1,0,1])roof.box(cx+t*.98,4.55,cz,.09,.36,1.98,ink)
  patch.forEach(c=>used.add(c))
 }
 const nearUpper=i=>{const [x,z]=xy(i);return dirs.some(([dx,dz])=>inMap(x+dx,z+dz)&&net.shell[index(x+dx,z+dz,l)+N])}
 // Add clean twin-fan HVAC units spaced organically across open roof areas, keeping narrow setback ledges clear.
 const spots=exposed.filter(i=>isInner(i)&&!used.has(i)&&!nearUpper(i))
 const pool=spots.length?spots:exposed.filter(i=>!used.has(i)&&!nearUpper(i))
 let vents=0
 for(const i of pool){
  const [x,z]=xy(i)
  if(vents>=2||near(x,z,3))continue
  const [u,v]=mid(i)
  roof.box(u,4.45,v,1.88,.54,1.38,0xcbc4b5,true)
  roof.box(u,4.44,v+.7,1.46,.22,.04,0x7e7c78)
  for(const t of [-.42,.42])roof.cyl(u+t,4.75,v,.64,.09,.64,ink)
  used.add(i);vents++
 }
}
function wall(k,x,z,a,door,outer,low,j,window,opt={}){
 const h=low?.72:3.84
 const {lv=0,openAir=true,hasAbove=false,rightIn=true,rightConcave=false,u=0,v=0,side=0}=opt
 const ground=lv===0,wallColor=outer?(ground?stone:red):0xe9cba2,wallMat=outer?(ground?'ashlar':'brick'):'base'
 k.at(x,0,z,a,()=>{
  if(outer&&!low){
   if(door){
    exteriorDoor(k,h,ground,openAir,wallColor,wallMat)
   }else{
    k.box(0,h/2,0,3,h,.24,wallColor,false,wallMat)
    if(ground){
     k.box(0,.26,.04,3,.52,.28,stoneDark,false,'ashlar')
     k.box(0,.54,.06,3,.07,.31,stoneTrim)
    }else{
     k.box(0,.06,.03,3,.12,.27,redDeep)
    }
    if(window){
     if(ground)for(const y of [1.48,2.48])for(const t of [-1,1])k.box(t*1.23,y,.13,.54,.03,.03,stoneDark)
     exteriorWindow(k,ground,openAir,lv,u,v,side)
    }else if(openAir){
     if(ground){
      k.box(0,.88,.04,3,.09,.28,stoneTrim)
      k.box(0,3.09,.04,3,.09,.28,stoneTrim)
     }else{
      k.box(0,.88,.05,3,.1,.27,cream)
     }
    }
   }
   exteriorTrim(k,ground,openAir,hasAbove,rightIn,rightConcave,u,v,wallColor,wallMat)
   return
  }
  if(door){
   for(const t of [-1,1]){
    k.box(t*1.25,h/2,0,.5,h,.28,outer?wallColor:cream,true,outer?wallMat:'base')
    k.box(t*1.01,h*.44,0,.1,h*.88,.32,teal)
   }
   k.box(0,.15,0,2,.07,.55,teal)
   if(!low)k.box(0,3.38,0,2.12,.86,.29,cream,true)
  }else{
   k.box(0,h/2,0,3,h,.24,wallColor,true,wallMat)
   if(window&&low){
    k.box(0,h+.12,0,1.98,.15,.44,0x64d9f6,true)
    for(const t of [-1,1])k.box(t*1.02,h+.13,0,.1,.17,.44,0x285373)
   }
   if(window&&!low){
    for(const s of [-1,1]){
     k.box(0,1.98,s*.14,1.72,1.96,.08,0x639db2,true)
     k.box(0,1.98,s*.2,.09,1.96,.07,ink)
     k.box(0,2.48,s*.2,1.72,.09,.07,ink)
    }
    k.box(0,.96,0,1.88,.12,.34,wood)
   }
  }
  if((!door||!low)&&(!window||!low))k.box(0,h+.05,0,3,.18,.3,outer?cream:wood)
 })
}
function furniture(k,b,i){
 const [x,z]=mid(i)
 if(['library','office','science','restroom','artroom','clinic'].includes(b.kind)){
  const [cx,cz]=xy(i)
  k.at(x,.07,z,b.rot?pi/2:0,()=>{
   if(b.kind==='library')addLibrarySet(k,false)
   else if(b.kind==='office')addStaffOffice(k,false)
   else if(b.kind==='science')addScienceLab(k,false)
   else if(b.kind==='restroom')addRestroomUnit(k,false)
   else if(b.kind==='artroom')addArtMusic(k,false,(cx+cz)%2?'music':'art')
   else addClinicUnit(k,false)
  })
  return
 }
 k.at(x,0,z,b.rot?pi/2:0,()=>{
  if(b.kind==='dorm'){
   k.box(.56,.41,.02,1.3,.59,2.25,wood,true)
   k.box(.56,.82,.02,1.29,.3,2.22,cream,true)
   k.box(.56,1,.32,1.32,.28,1.48,0x5094b3,true)
   k.box(.55,1.12,-.76,1.03,.28,.52,0xffffff)
   k.box(-.68,.58,-.88,.69,.98,.74,wood,true);k.ball(-.68,1.25,-.88,.38,.4,.38,0xffe396)
  }else if(b.kind==='cafe'){
   k.cyl(.29,.64,0,.3,1,.3,wood)
   k.cyl(.29,1.12,0,1.62,.15,1.62,cream,true)
   for(const t of [-1,1]){
    k.cyl(.29,.5,t*1.08,.65,.68,.65,0xe5714b,true)
    k.cyl(.29,1.24,t*.44,.43,.06,.43,0xffffff,true)
   }
  }else{
   for(const t of [-1,1]){
    k.box(t*.85,.6,-.48,.09,1.05,.57,ink)
    k.box(t*.59,.49,.53,.61,.7,.52,b.kind==='class'?teal:0x744965,true)
    k.box(t*.59,.94,.82,.59,.71,.1,b.kind==='class'?0x438c73:0x936487,true)
   }
   k.box(0,1.16,-.45,2.16,.2,1,0xe4ab66,true)
   addBook(k,.52,1.26,-.44,0xa64433)
   if(b.kind==='lab'){
    k.box(-.4,1.68,-.62,.9,.78,.18,ink,true)
    k.box(-.4,1.68,-.51,.76,.59,.05,0x64bbce)
   }else k.box(-.5,1.31,-.5,.53,.11,.56,0x5693ab)
  }
 })
}
function pitch(k,b){
 const w=b.w*3,d=b.d*3
 let l=Math.max(w,d),m=Math.min(w,d)
 if(b.court){
  k.at(b.x*3+w/2,0,b.z*3+d/2,0,()=>{
   k.box(0,.02,0,w,.14,d,0x458f81)
   k.box(0,.12,0,w-.4,.06,.1,cream)
   k.cyl(0,.16,0,3,.06,3,0xd57953)
   for(const a of [-1,1]){
    k.box(0,.14,a*(d/2-.45),w-.8,.06,.14,cream)
    k.box(a*(w/2-.45),.14,0,.14,.06,d-.8,cream)
    k.box(0,.14,a*(d/2-2.6),4,.06,4.2,0xd57953)
    k.box(0,1.5,a*(d/2-.7),.18,3,.18,ink)
    k.box(0,3.1,a*(d/2-.9),2,1.25,.1,cream)
    k.cyl(0,2.85,a*(d/2-1.4),.7,.12,.7,0xe15831)
   }
  })
  return
 }
 k.at(b.x*3+w/2,0,b.z*3+d/2,w>d?pi/2:0,()=>{
  if(b.track&&m>=24&&l>=m*1.5){
   const r=m/2-.25,h=(l-m)/2
   for(let i=0;i<7;i++){
    const radius=r-Math.floor(i/2)*1.48-i%2*1.34,y=.01+i*.008,color=i===6?0x77ac50:i%2?0xffceac:0xcf6552
    k.box(0,y,0,2*radius,.08,h*2,color,false,i===6?'meadow':'base')
    for(const sign of [-1,1])k.cyl(0,y,h*sign,radius*2,.08,radius*2,color,false,i===6?'meadow':'base')
   }
   m-=10;l-=m*.8+7
  }else k.box(0,.02,0,m,.13,l,0xd97156,true)
  for(let i=0;i<8;i++)k.box(0,.101,(i-3.5)*(l-3)/8,m-3,.05,(l-3)/8,i%2?0x7bb550:0x89c05d,false,'meadow')
  for(let t of [-1,1]){
   k.box(t*(m/2-1.9),.14,0,.125,.05,l-3.8,cream)
   k.box(0,.14,t*(l/2-1.9),m-3.8,.05,.13,cream)
   const g=Math.min(6,m*.4)
   for(let r of [-1,1])k.box(r*g/2,1.12,t*(l/2-1.8),.15,2,.16,cream,true)
   k.box(0,2.12,t*(l/2-1.8),g+.15,.16,.16,cream,true)
   k.box(0,.14,t*(l*.28),g+1,.05,.14,cream)
   for(const r of [-1,1])k.box(r*(g+1)/2,.14,t*(l*.39-.95),.12,.05,l*.22-1.9,cream)
  }
  k.box(0,.14,0,m-4,.05,.13,cream)
  for(let j=0;j<30;j++)k.at(0,0,0,j*pi/15,()=>k.box(0,.14,m*.14,m*.031,.04,.13,cream))
 })
}
function staircase(k,b){
 const {segments,pads}=profile(b,rise)
 for(const [x,z] of pads){
  k.box(x,rise/2+.01,z,3,.23,3,0xf8b665,true)
  for(const [dx,dz] of dirs){
   const open=segments.some(p=>p.x===x&&p.z===z&&p.dx*dx+p.dz*dz>0||
    p.x+p.dx===x&&p.z+p.dz===z&&p.dx*dx+p.dz*dz<0)
   if(open||pads.some(([u,v])=>u===x+dx*3&&v===z+dz*3))continue
   for(let t of [-1,1])k.box(x+dx*1.34+dz*t*1.19,rise/2+.52,z+dz*1.34+dx*t*1.19,.1,.9,.1,teal)
   k.box(x+dx*1.34,rise/2+1,z+dz*1.34,dx?.13:2.75,.14,dz?.13:2.75,teal,true)
  }
 }
 for(const p of segments){
  if(!p.steps)continue
  const {x,y,z,dx,dz,steps,run,dy}=p
  k.at(x,y+.12,z,-Math.atan2(dz,dx),()=>{
   const tread=run/steps
   for(let j=0;j<steps;j++){
    k.box((j+.5)*tread,dy*(j+1)/steps-.11,0,tread+.01,.22,2.38,j%2?0xffce82:0xe79b54,true)
   }
   for(const t of [-1,1]){
    const posts=Math.ceil(run/1.25)
    for(let j=0;j<=posts;j++)k.box(j*run/posts,j*dy/posts+.42,t*1.19,.1,.92,.10,teal)
    k.box(run/2,dy/2+.89,t*1.19,Math.hypot(run,dy),.14,.14,teal,true,'base',0,0,Math.atan2(dy,run))
    k.box(run/2,dy/2-.2,t*1.14,Math.hypot(run,dy),.33,.17,wood,false,'base',0,0,Math.atan2(dy,run))
    if(!y)k.box(-.75,.12,t*.25,.81,.06,.14,teal,false,'base',0,t*.65)
    if(y+dy===rise)k.box(run+.66,dy+.08,t*.25,.81,.07,.14,teal,false,'base',0,t*.65)
   }
   if(!y)k.box(-.75,.04,0,1.5,.1,2.5,0xf6ac56)
   if(y+dy===rise)k.box(run+.75,dy-.034,0,1.5,.15,3,0xf6ac56)
  })
 }
}
export function architecture(s,net,l,exteriorOnly=false,roads=false){
 const floors=new Kit(),high=new Kit(),low=new Kit(),roof=new Kit(),stairs=new Kit()
 if(roads){
  honorGate(floors,s.medals,mid(gate)[1])
  const decks=new Set(s.items.filter(b=>b.kind==='deck').map(b=>index(b.x,b.z)))
  const roadSet=new Set(s.roads)
  for(let z=10;z<=44;z++)for(let x=4;x<=35;x++){
   const i=index(x,z)
   if(roadSet.has(i)||net.shell[i]||decks.has(i)||river(x,z)||!inMap(x,z))continue
   for(const [dx,dz] of dirs)if(river(x+dx,z+dz)&&!roadSet.has(index(x+dx,z+dz))){
    floors.at((x+.5+dx*.5)*3,0,(z+.5+dz*.5)*3,Math.atan2(dx,dz),()=>{
     floors.box(0,.78,.02,2.4,.06,.06,iron)
     for(const t of [-1.2,1.2]){
      floors.cyl(t,.44,.02,.14,.78,.14,ink)
      floors.ball(t,.89,.02,.16,.16,.16,cream)
     }
    })
   }
  }
  for(const i of s.roads){
   const [cx,cz]=xy(i),[x,z]=mid(i),wet=river(cx,cz)
   if(!wet){
    floors.box(x,-.035,z,3,.15,3,0xe3cca6,false,'stone')
    continue
   }
   if(cz<44){
    const railN=!roadSet.has(i-W),railS=!roadSet.has(i+W)
    const postW=!river(cx-1,cz)||!roadSet.has(i-1),postE=!river(cx+1,cz)||!roadSet.has(i+1)
    floors.at(x,0,z,0,()=>addRiverBridge(floors,false,railN,railS,postW,postE))
   }else{
    const railW=!roadSet.has(i-1),railE=!roadSet.has(i+1)
    const postS=!river(cx,cz+1)||!roadSet.has(i+W),postN=!river(cx,cz-1)||!roadSet.has(i-W)
    floors.at(x,0,z,pi/2,()=>addRiverBridge(floors,false,railW,railE,postS,postN))
   }
  }
  for(const i of s.covers||[]){
   const [cx,cz]=xy(i),[x,z]=mid(i),wet=river(cx,cz)
   const ew=(cx>0&&net.covered.has(i-1))||(cx+1<W&&net.covered.has(i+1))
   const ns=(cz>0&&net.covered.has(i-W))||(cz+1<H&&net.covered.has(i+W))
   const junction=ew&&ns,ang=ns&&!ew?pi/2:0
   floors.at(x,wet?.17:0,z,ang,()=>addCoveredWalk(floors,false,junction))
  }
 }
 const seen=new Set()
 for(const b of s.items.filter(a=>level(a)===l)){
  const w=b.w*3,d=b.d*3,x=b.x*3+w/2,z=b.z*3+d/2
  if(b.kind==='tree'){
   if(exteriorOnly){tree(floors,x,z,.75);continue}
   const tk=treeKinds[b.style??((b.x*7+b.z*13)&3)]
   floors.at(x,-.01,z,0,()=>addSeasonalTree(floors,false,tk))
   continue
  }
  if(b.kind==='planter'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addBenchPlanter(floors,true));continue}
  if(b.kind==='bikeshed'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addBikeShed(floors,true));continue}
  if(b.kind==='lampsign'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addLampSign(floors,true));continue}
  if(b.kind==='deck'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addRiverEdge(floors,false,true));continue}
  if(b.kind==='fence'){
   for(const i of cells(b)){
    const [cx,cz]=xy(i),[u,v]=mid(i)
    let mask=0
    if(cz>0&&net.fences?.has(i-W))mask|=1
    if(cx+1<W&&net.fences?.has(i+1))mask|=2
    if(cz+1<H&&net.fences?.has(i+W))mask|=4
    if(cx>0&&net.fences?.has(i-1))mask|=8
    floors.at(u,-.01,v,0,()=>addFenceWall(floors,false,mask))
   }
   continue
  }
  if(b.kind==='locker'){
   for(const i of cells(b)){
    const [u,v]=mid(i)
    floors.box(u,.091,v,3,.12,3,types.locker.color,false,'stone')
    floors.box(u,.17,v,.37,.024,.37,0x427f72,false,'base',0,pi/4)
    floors.at(u,.07,v,(b.rot||0)*pi/2,()=>addIndoorLocker(floors,false))
   }
   continue
  }
  if(b.kind==='plaza'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addSunkenPlaza(floors,false));continue}
  if(b.kind==='stage'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addFlagStage(floors,true));continue}
  if(b.kind==='pavilion'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addPavilion(floors,false));continue}
  if(b.kind==='artbooth'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addClubArt(floors,true));continue}
  if(b.kind==='astrobooth'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addClubAstro(floors,true));continue}
  if(b.kind==='booth'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addPhoneBooth(floors,true));continue}
  if(b.kind==='court'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addBasketballCourt(floors,false));continue}
  if(b.kind==='tennis'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addTennisCourt(floors,false));continue}
  if(b.kind==='playground'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addPlayground(floors,false));continue}
  if(b.kind==='sandbox'){floors.at(x,-.01,z,(b.rot||0)*pi/2,()=>addSandbox(floors,false));continue}
  if(b.kind==='arcade'){floors.at(x,0,z,(b.rot||0)*pi/2,()=>addArchArcade(floors));continue}
  if(b.kind==='clocktower'){
   const host=s.items.find(a=>a.id===b.parent)
   roof.at(x,host?.pitched?5.5:4.17,z,(b.rot||0)*pi/2,()=>addClockDormer(roof))
   low.at(x,.23,z,(b.rot||0)*pi/2,()=>low.cyl(0,0,0,1.5,.06,1.5,0xfecb6a))
   continue
  }
  if(b.kind==='skylight'){
   const host=s.items.find(a=>a.id===b.parent)
   floors.box(x,.155,z,2.30,.016,2.30,0xfff3c4,false,'light')
   if(!host?.pitched)roof.at(x,4.17,z,0,()=>addSkylightWell(roof,false,false))
   continue
  }
  if(b.kind==='hedge'){
   for(const i of cells(b)){
    const [cx,cz]=xy(i),[u,v]=mid(i)
    const ew=(cx>0&&net.hedges?.has(i-1))||(cx+1<W&&net.hedges?.has(i+1))
    const ns=(cz>0&&net.hedges?.has(i-W))||(cz+1<H&&net.hedges?.has(i+W))
    const ang=ns&&!ew?pi/2:0
    floors.at(u,0,v,ang,()=>addNoiseHedge(floors,false))
   }
   continue
  }
  if(b.kind==='nook'){
   for(const i of cells(b)){
    const [u,v]=mid(i)
    floors.box(u,.091,v,3,.12,3,types.nook.color,false,'stone')
    floors.box(u,.17,v,.37,.024,.37,0x427f72,false,'base',0,pi/4)
    floors.at(u,.07,v,(b.rot||0)*pi/2,()=>addWaterBench(floors,false))
   }
   continue
  }
  if(b.kind==='field'){pitch(floors,b);continue}
  // The menu model has closed roofs and never exposes the interiors.
  if(exteriorOnly&&b.kind!=='shell')continue
  if(b.kind==='stair'){staircase(stairs,b);continue}
  if(b.kind==='hall'){

   for(const i of cells(b)){
    const [u,v]=mid(i)
    floors.box(u,.091,v,3,.12,3,types.hall.color,false,'stone')
    floors.box(u,.17,v,.37,.024,.37,0x427f72,false,'base',0,pi/4)
   }
   continue
  }
  const outer=b.kind==='shell'
  const sameShell=(cx,cz)=>inMap(cx,cz)&&net.shell[index(cx,cz,l)]===b.id
  if(outer){
   for(const i of cells(b)){
    const [u,v]=mid(i)
    if(!net.voids.has(i)&&!net.stairs.some(pair=>pair[1]===i))floors.box(u,-.09,v,3,.34,3,types.shell.color,false,'stone')
    if(!net.shell[i+N]){
     roof.box(u,3.94,v,3,.22,3,cream)
     roof.box(u,4.1,v,3,.14,3,roofSlate,false,'roof')
    }
   }
   if(b.pitched)addBuildingGableRoof(roof,b,l,net)
   else rooftopProps(roof,b,l,net)
  }else{
   for(const i of cells(b)){
    const [u,v]=mid(i)
    floors.box(u,.087,v,3,.115,3,types[b.kind].color,false,'stone')
   }
   for(const i of layout(b))furniture(floors,b,i)
   if(b.kind==='cafe'&&b.counter){
    const slot=counterSlot(b)
    if(slot){
     const cx=(slot.x+(slot.rot?.5:1))*3,cz=(slot.z+(slot.rot?1:.5))*3
     floors.at(cx,.07,cz,slot.rot?pi/2:0,()=>addCafeCounter(floors,false))
    }
   }
   if(b.kind==='class'||b.kind==='lab'){
    const p=boundary(b).filter(p=>!net.doors.has(edge(p.a,p.b))&&!net.windows.has(edge(p.a,p.b)))
     .sort((a,b)=>a.side-b.side||Math.abs(a.x*3+1.5-x)-Math.abs(b.x*3+1.5-x))[0]
    if(p){
     const [dx,dz]=dirs[p.side]
     for(const piece of [low,high]){
      piece.at((p.x+.5)*3+dx*1.27,0,(p.z+.5)*3+dz*1.27,p.side*pi/2,()=>{
       piece.box(0,piece===low?.32:2.16,0,2.52,piece===low?.32:1.42,.15,teal,true)
       if(piece===high)piece.box(0,1.43,0,2.58,.08,.24,wood,true)
      })
     }
     if(!layout(b).includes(p.a)){
      floors.at((p.x+.5)*3+dx*1.27,.07,(p.z+.5)*3+dz*1.27,-p.side*pi/2,()=>{
       addTeacherPodium(floors,0,0,.78)
       addPottedPlant(floors,-1.08,0,.40)
       if(b.kind==='class'&&b.w>=3)addTrophyCabinet(floors,1.02,0,.34)
      })
     }
    }
   }
  }
  for(const p of boundary(b)){
   const {a:i,b:neighbor,x:u,z:v,side:j}=p,[dx,dz]=dirs[j]
   const key=neighbor<0?i+'-'+j:edge(i,neighbor)
   if(seen.has(key))continue
   const ext=net.shell[i]!==net.shell[neighbor]
   if(ext&&!outer)continue
   seen.add(key)
   const wx=u*3+1.5+dx*1.5,wz=v*3+1.5+dz*1.5,wa=(2-j)*pi/2
   const args=[wx,wz,wa,net.doors.has(key),ext]
   let opt
   if(ext){
    const openAir=neighbor<0||!net.shell[neighbor]
    const hasAbove=!!net.shell[i+N]
    const tx=dz,tz=-dx
    const rightIn=sameShell(u+tx,v+tz)
    const rightConcave=rightIn&&sameShell(u+tx+dx,v+tz+dz)
    opt={lv:l,openAir,hasAbove,rightIn,rightConcave,u,v,side:j}
    // Shared boundaries are visited only once. Check both sides so the
    // lower roof does not run a parapet through the adjoining upper wall.
    if(!b.pitched&&!hasAbove&&(openAir||!net.shell[neighbor+N]))roofParapet(roof,wx,wz,wa,l===0,openAir,rightIn)
    if(l===0&&openAir)floors.at(wx,0,wz,wa,()=>floors.shade(0,.38,3.6,1.15,.046))
   }
   if(!exteriorOnly)wall(low,...args,true,i,net.windows.has(key),opt)
   wall(high,...args,false,i,net.windows.has(key),opt)
  }
 }
 const groups=[floors,low,high,roof,stairs].map(k=>k.finish())
 for(const group of groups)group.position.y=l*rise
 return groups
}
export function reference(){
 const k=new Kit()
 for(const [x,z,w,d] of [[6,2,11,2],[6,10,10,2],[3,12,2,4],[3,16,13,3],[3,20,4,3],[6,25,10,4],[24,13,8,4],[23,21,9,3],[23,29,9,4],[18,21,4,12],[12,40,5,3],[17,37,10,6],[27,35,5,8],[36,10,13,7],[36,17,13,27]]){
  for(const t of [0,1]){
   for(let i=0;i<w;i++)k.box(3*(x+i+.5),.24,3*(z+d*t),2.3,.09,.31,0x237dac)
   for(let i=0;i<d;i++)k.box(3*(x+w*t),.24,3*(z+i+.5),.31,.09,2.3,0x237dac)
  }
 }
 return k.finish(false)
}
