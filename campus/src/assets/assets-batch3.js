import * as T from 'three'
import {Kit,noise} from './kit.js'
import {N,W,H,xy,index,cells,inMap} from '../game/architect.js'

const pi=Math.PI,HF=pi/2
const P={
 cream:0xf7ebd4,
 creamLit:0xfff4df,
 stone:0xded7ca,
 stoneDark:0xb5afa3,
 red:0xc1593f,
 redDeep:0x9d432e,
 ink:0x313442,
 iron:0x3d4352,
 steel:0xd8e2e6,
 glass:0x4b778e,
 glassLit:0x76adc4,
 teal:0x246b55,
 tealDark:0x18503f,
 slate:0x4f5468,
 slateLit:0x5f657c,
 wood:0xb77440,
 oak:0xd9a164,
 walnut:0x6e432c,
 mahogany:0x3e2a2e,
 gold:0xffc541,
 lantern:0xffe296,
 pave:0xebd6b4,
 coral:0xd86b49,
 orange:0xef6c28,
 mint:0x7cc4a6,
 sky:0x59a6ba,
 sand:0xf4db9c,
 crimson:0xe34532
}

const pyramid4=new T.ConeGeometry(.5,1,4)
const cone8=new T.ConeGeometry(.5,1,8)
const prism=(()=>{
 const sh=new T.Shape()
 sh.moveTo(-.5,0);sh.lineTo(.5,0);sh.lineTo(0,1);sh.closePath()
 const g=new T.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false})
 g.translate(0,0,-.5)
 return g
})()

function miniPlanter(k,x,y,z,w=1.2,d=.44){
 k.box(x,y+.15,z,w,.30,d,0xb65b3a,true)
 k.box(x,y+.32,z,w+.08,.07,d+.06,0xdf8c5c)
 k.box(x,y+.42,z,w-.06,.18,d-.04,0x4f8a3d)
 for(let i=0;i<5;i++){
  k.ball(x+(i-2)*w*.18,y+.54+.05*noise(i,x),z+.05*Math.sin(i),.17,.17,.17,[0xffb237,0xffe8cd,0xf07761,0xf4889a,0xffdf51][i])
 }
}

// 1. SPORT_BASKETBALL (12.0 x 18.0 x 3.8 m, 4x6 cells, long axis along Z)
export function addBasketballCourt(k,base=true){
 if(base)k.box(0,.02,0,12.0,.06,18.0,0x98bd61)
 // Teal surround apron + coral-terracotta playing court.
 k.box(0,.06,0,11.72,.14,17.72,0x3c8a75,true)
 k.box(0,.145,0,9.20,.03,14.80,P.coral)
 // Painted keys at both ends + center jump circle.
 for(const s of [-1,1]){
  k.box(0,.165,s*5.50,3.10,.02,3.70,0x2f7562)
  k.cyl(0,.168,s*3.65,2.20,.02,2.20,P.creamLit)
  k.cyl(0,.174,s*3.65,1.94,.02,1.94,P.coral)
  k.box(0,.178,s*3.65,3.14,.016,.13,P.creamLit)
  // Paint lane side lines.
  for(const x of [-1.52,1.52])k.box(x,.178,s*5.50,.12,.016,3.72,P.creamLit)
 }
 k.cyl(0,.168,0,2.50,.02,2.50,P.creamLit)
 k.cyl(0,.174,0,2.22,.02,2.22,0x2f7562)
 k.box(0,.180,0,9.24,.016,.14,P.creamLit)
 // Crisp white outer court boundary lines.
 for(const x of [-4.54,4.54])k.box(x,.176,0,.13,.016,14.84,P.creamLit)
 for(const z of [-7.35,7.35])k.box(0,.176,z,9.20,.016,.13,P.creamLit)
 // Twin gooseneck steel basketball hoops facing inward.
 for(const s of [-1,1])k.at(0,0,s*7.92,s>0?pi:0,()=>{
  k.box(0,.22,0,.58,.24,.58,P.stoneDark,true)
  k.box(0,1.72,0,.20,2.92,.20,P.teal,true)
  // Extension arm reaching out over the baseline (+Z points toward center).
  k.box(0,3.12,.58,.16,.16,1.22,P.teal,true)
  k.box(0,2.82,.42,.12,.12,.92,P.tealDark,false,'base',-.58)
  // White acrylic backboard with dark frame & orange rim + net.
  k.box(0,3.26,1.22,1.88,1.14,.08,P.creamLit,true)
  k.box(0,3.14,1.27,.68,.48,.03,P.coral)
  k.box(0,3.14,1.29,.52,.34,.02,P.creamLit)
  k.cyl(0,2.86,1.56,.52,.09,.52,P.orange,true)
  k.cyl(0,2.60,1.56,.36,.44,.36,P.steel)
 })
 // Sideline team bench + basketball rack on -X apron.
 k.box(-5.26,.54,0,.54,.10,4.20,P.oak,true)
 for(const z of [-1.72,0,1.72])k.box(-5.26,.32,z,.46,.36,.10,P.ink)
 k.box(-5.26,.46,3.20,.46,.54,1.24,P.ink,true)
 for(let i=-1;i<=1;i++)k.ball(-5.26,.82,3.20+i*.38,.32,.32,.32,P.orange,true)
}

// 2. SPORT_TENNIS_NET (12.0 x 18.0 x 3.2 m, 4x6 cells, long axis along Z)
export function addTennisCourt(k,base=true){
 if(base)k.box(0,.02,0,12.0,.06,18.0,0x98bd61)
 // Deep emerald outer surround + tournament bright-green inner court.
 k.box(0,.06,0,11.72,.14,17.72,0x316e51,true)
 k.box(0,.145,0,8.40,.03,14.60,0x4d9b6a)
 // Crisp white doubles, singles & service court lines.
 for(const x of [-4.14,-3.14,3.14,4.14])k.box(x,.174,0,.11,.016,14.64,P.creamLit)
 for(const z of [-7.25,7.25])k.box(0,.174,z,8.40,.016,.11,P.creamLit)
 for(const z of [-3.95,3.95])k.box(0,.174,z,6.36,.016,.11,P.creamLit)
 k.box(0,.174,0,.11,.016,7.94,P.creamLit)
 // Center tennis net with twin dark-green posts & crisp white top tape.
 for(const x of [-4.62,4.62]){
  k.cyl(x,.66,0,.16,1.12,.16,P.tealDark,true)
  k.ball(x,1.25,0,.18,.18,.18,P.creamLit)
 }
 k.box(0,.62,0,9.18,.84,.05,P.ink)
 k.box(0,1.06,0,9.24,.10,.08,P.creamLit,true)
 k.box(0,.62,0,.09,.90,.09,P.creamLit)
 // Airy baseline ball-stop fences at both ends (corner-wrapped 1.8m).
 for(const s of [-1,1]){
  const fz=s*8.54
  k.box(0,2.62,fz,11.16,.08,.08,P.tealDark,true)
  k.box(0,1.44,fz,11.16,.06,.06,P.tealDark)
  k.box(0,.34,fz,11.16,.06,.06,P.tealDark)
  for(let i=-5;i<=5;i++)k.cyl(i*1.11,1.38,fz,.09,2.52,.09,P.tealDark)
  for(const sx of [-1,1]){
   k.box(sx*5.56,2.62,fz-s*.90,.08,.08,1.84,P.tealDark)
   k.box(sx*5.56,1.44,fz-s*.90,.06,.06,1.84,P.tealDark)
   k.cyl(sx*5.56,1.38,fz-s*1.80,.09,2.52,.09,P.tealDark)
  }
 }
 // Classic umpire high chair on +X sideline & player bench on -X sideline.
 k.at(5.12,0,0,-HF,()=>{
  for(const x of [-.34,.34])for(const z of [-.34,.34])k.box(x,.96,z,.07,1.74,.07,P.creamLit,true)
  k.box(0,1.76,0,.78,.10,.78,P.teal,true)
  k.box(0,2.14,-.34,.78,.68,.09,P.teal,true)
  k.box(0,1.18,.40,.66,.08,.22,P.creamLit)
  k.box(0,.66,.40,.66,.08,.22,P.creamLit)
 })
 k.box(-5.18,.54,0,.52,.10,3.60,P.oak,true)
 for(const z of [-1.42,1.42])k.box(-5.18,.32,z,.44,.36,.10,P.ink)
}

// 3. YARD_PLAYGROUND (9.0 x 9.0 x 4.2 m, 3x3 cells, walkable activity court)
export function addPlayground(k,base=true){
 if(base)k.box(0,.02,0,9.0,.06,9.0,0x98bd61)
 // Warm stone border curb + cushioned sky-blue & mint rubber play surface.
 k.box(0,.07,0,8.76,.16,8.76,P.cream,true,'stone')
 k.box(0,.16,0,8.20,.04,8.20,P.sky)
 k.box(0,.185,0,5.60,.03,5.60,P.mint)
 // Sunny-yellow timber playhouse tower (-X, -Z quadrant).
 const tx=-1.65,tz=-1.35
 for(const sx of [-1,1])for(const sz of [-1,1]){
  k.box(tx+sx*1.04,1.44,tz+sz*1.04,.18,2.56,.18,P.wood,true)
 }
 k.box(tx,1.52,tz,2.30,.14,2.30,P.oak,true)
 // Yellow safety railing panels on 3 sides (open on +Z for slide, -X for ladder).
 k.box(tx,1.98,tz-1.08,2.14,.80,.10,P.gold,true)
 k.box(tx+1.08,1.98,tz,.10,.80,2.14,P.gold,true)
 for(const sx of [-.74,.74])k.box(tx+sx,1.98,tz+1.08,.56,.78,.10,P.gold,true)
 // Forest-green 4-sided pitched playhouse roof + gold finial.
 k.box(tx,2.76,tz,2.52,.14,2.52,P.creamLit,true)
 k.add(pyramid4,tx,3.38,tz,3.96,1.10,3.96,P.teal,true,'base',0,pi/4)
 k.ball(tx,4.00,tz,.24,.24,.24,P.gold,true)
 // Angled silver-white slide descending cleanly from fort (+Z) to mat.
 k.box(tx,.92,tz+2.36,.84,.08,2.76,P.steel,true,'base',.48)
 for(const sx of [-.46,.46])k.box(tx+sx,1.06,tz+2.36,.09,.24,2.76,P.gold,true,'base',.48)
 k.box(tx,.26,tz+3.68,.92,.14,.44,P.creamLit,true)
 // Fresh-green climbing frame ladder on -X side of tower.
 for(const sz of [-.46,.46])k.box(tx-1.48,.90,tz+sz,.09,1.72,.09,0x5ba34b,true,'base',0,0,-.34)
 for(let r=0;r<4;r++)k.box(tx-1.72+r*.18,.44+r*.34,tz,.08,.08,1.00,P.gold)
 // Twin swings on sturdy A-frame in +X zone.
 k.at(2.05,0,-1.05,0,()=>{
  for(const sx of [-1.42,1.42]){
   k.box(sx,1.42,-.38,.12,2.76,.12,P.coral,true,'base',.26)
   k.box(sx,1.42,.38,.12,2.76,.12,P.coral,true,'base',-.26)
  }
  k.cyl(0,2.74,0,.14,3.12,.14,P.gold,true,'base',0,0,HF)
  for(const sx of [-.64,.64]){
   for(const t of [-.24,.24])k.box(sx+t,1.78,0,.04,1.88,.04,P.iron)
   k.box(sx,.84,0,.58,.08,.34,P.teal,true)
  }
 })
 // Colorful spring seesaw & spectator bench along +Z front terrace.
 k.at(1.75,0,2.35,-.18,()=>{
  k.box(0,.38,0,.22,.46,.32,P.coral,true)
  k.box(0,.62,0,2.56,.10,.28,P.gold,true,'base',0,0,.14)
  for(const sx of [-1.04,1.04])k.box(sx,.74+sx*.14,0,.38,.08,.34,P.teal)
 })
 miniPlanter(k,-3.32,.16,3.46,1.34,.46)
 miniPlanter(k,3.32,.16,-3.46,1.34,.46)
}

// 4. YARD_SANDBOX (9.0 x 9.0 x 3.2 m, 3x3 cells, walkable garden courtyard)
export function addSandbox(k,base=true){
 if(base)k.box(0,.02,0,9.0,.06,9.0,0x98bd61)
 // Warm garden stone paving surround.
 k.box(0,.07,0,8.76,.16,8.76,P.pave,true,'stone')
 // Natural timber log-palisade sandbox enclosure (-0.65, -0.15).
 const sx=-.65,sz=-.15,sw=5.40,sd=5.20
 // Warm fine-sand bed inside the timber ring.
 k.box(sx,.22,sz,sw-.36,.24,sd-.36,P.sand)
 // Subtle sculptural sand mounds + bright miniature play castle & bucket.
 k.ball(sx-.85,.32,sz-.55,1.45,.34,1.30,0xefd088)
 k.ball(sx+.75,.30,sz+.75,1.25,.28,1.15,0xf7e2ab)
 k.box(sx-.85,.56,sz-.55,.52,.34,.52,0xe9c476,true)
 k.cyl(sx-.85,.78,sz-.55,.26,.16,.26,0xe9c476)
 k.cyl(sx+.42,.44,sz+.52,.24,.26,.24,P.coral,true)
 k.cyl(sx+.82,.42,sz+.24,.22,.22,.22,P.sky,true)
 // Closely spaced natural wood logs forming the sandbox border.
 const logsX=14,logsZ=13
 for(let i=0;i<=logsX;i++){
  const lx=sx-sw/2+i*(sw/logsX),h=.42+.08*noise(i,1)
  k.cyl(lx,.14+h/2,sz-sd/2,.32,h,.32,i%2?P.wood:P.oak)
  k.cyl(lx,.14+h/2,sz+sd/2,.32,h,.32,i%2?P.oak:P.wood)
 }
 for(let j=1;j<logsZ;j++){
  const lz=sz-sd/2+j*(sd/logsZ),h=.42+.08*noise(j,4)
  k.cyl(sx-sw/2,.14+h/2,lz,.32,h,.32,j%2?P.wood:P.oak)
  k.cyl(sx+sw/2,.14+h/2,lz,.32,h,.32,j%2?P.oak:P.wood)
 }
 // Small wooden balance deck crossing one corner of the sandbox.
 k.at(sx-1.55,.46,sz+1.45,.72,()=>{
  for(let i=-2;i<=2;i++)k.box(i*.34,0,0,.28,.08,1.12,P.oak,true)
 })
 // Right-side garden relaxation terrace: bench + coral/cream sun umbrella.
 k.box(3.15,.56,.10,.62,.10,3.10,P.oak,true)
 k.box(3.40,.90,.10,.10,.62,3.10,P.oak,true)
 for(const z of [-1.20,1.20])k.box(3.15,.34,z,.52,.38,.12,P.ink)
 // Striped coral & cream parasol umbrella shading the bench.
 k.cyl(3.05,1.42,-1.65,.11,2.56,.11,P.wood,true)
 k.cyl(3.05,.24,-1.65,.62,.18,.62,P.stone,true)
 k.add(cone8,3.05,2.78,-1.65,2.56,.64,2.56,P.coral,true)
 for(let i=0;i<4;i++){
  k.at(3.05,2.78,-1.65,i*pi/2+pi/8,()=>{
   k.box(0,.03,.64,.48,.06,1.40,P.creamLit,false,'base',.464)
  })
 }
 k.cyl(3.05,2.46,-1.65,2.46,.06,2.46,P.creamLit)
 k.ball(3.05,3.16,-1.65,.20,.20,.20,P.gold,true)
 // Corner garden flowerboxes.
 miniPlanter(k,3.05,.15,3.05,1.50,.50)
 miniPlanter(k,-2.85,.15,-3.65,1.80,.48)
}

// 5. ROOM_ART_MUSIC (3.0 x 3.0 x 2.1 m, 1x1 indoor room set, variant: 'art' | 'music')
export function addArtMusic(k,base=true,variant='art'){
 if(base)k.box(0,.04,0,3.0,.08,3.0,0xecd9bb,true,'stone')
 if(variant==='music'){
  // Glossy mahogany upright piano against -Z wall.
  k.box(-.22,.74,-.82,1.62,1.32,.56,P.mahogany,true)
  k.box(-.22,.82,-.46,1.54,.18,.34,P.mahogany,true)
  // Crisp ivory & ebony keyboard keys.
  k.box(-.22,.93,-.44,1.38,.06,.24,P.creamLit,true)
  k.box(-.22,.97,-.50,1.28,.04,.10,P.ink)
  // Sheet music desk + open cream music book + brass pedals.
  k.box(-.22,1.20,-.52,.72,.34,.05,P.creamLit,true,'base',-.24)
  for(const x of [-.34,-.22,-.10])k.box(x,.14,-.56,.05,.04,.14,P.gold)
  // Matching padded piano bench.
  k.box(-.22,.52,.18,.94,.12,.42,P.mahogany,true)
  for(const sx of [-.38,.38])for(const sz of [-.14,.14])k.box(-.22+sx,.28,.18+sz,.07,.40,.07,P.mahogany)
  // Black conductor music stand on +X side.
  k.cyl(.98,.58,.14,.07,1.02,.07,P.ink)
  k.cyl(.98,.12,.14,.46,.07,.46,P.ink)
  k.box(.98,1.14,.14,.58,.42,.05,P.ink,true,'base',-.55,-.35)
  k.box(.98,1.17,.17,.46,.32,.03,P.creamLit,false,'base',-.55,-.35)
  // Warm acoustic guitar resting on corner stand.
  k.at(-1.08,0,.64,.45,()=>{
   k.box(0,.20,0,.38,.06,.38,P.ink)
   k.cyl(0,.56,0,.36,.16,.42,P.oak,true,'base',HF)
   k.cyl(0,.78,0,.28,.15,.30,P.oak,true,'base',HF)
   k.box(0,1.18,0,.09,.62,.06,P.walnut,true)
   k.cyl(0,.62,.09,.12,.03,.12,P.mahogany,false,'base',HF)
  })
 }else{
  // Art Studio variant: wooden A-frame easel + colorful canvas + rolling paint cart + stool.
  k.at(-.32,0,-.18,.16,()=>{
   for(const sx of [-.28,.28])k.box(sx,.92,.14,.07,1.76,.07,P.wood,true,'base',.14)
   k.box(0,.90,-.36,.07,1.74,.07,P.wood,false,'base',-.28)
   k.box(0,1.06,.26,.96,.08,.14,P.oak,true)
   k.box(0,1.56,.20,.92,1.02,.07,P.creamLit,true,'base',-.12)
   // Stylized colorful miniature landscape on canvas.
   k.box(0,1.72,.25,.76,.46,.03,0x67b0c8)
   k.box(0,1.34,.25,.76,.32,.03,0x7ab85d)
   k.ball(-.16,1.78,.27,.22,.22,.03,P.gold)
   k.box(.16,1.44,.27,.26,.34,.03,P.coral)
  })
  // Wooden artist stool in front of easel.
  k.cyl(-.28,.54,.68,.48,.09,.48,P.oak,true)
  for(let i=0;i<3;i++){
   const a=i*2*pi/3
   k.box(-.28+Math.sin(a)*.16,.28,.68+Math.cos(a)*.16,.06,.48,.06,P.wood)
  }
  // Rolling birch paint-supply trolley on +X side with colorful paint pots.
  k.box(.88,.48,.16,.74,.72,.96,P.cream,true)
  k.box(.88,.86,.16,.80,.08,1.02,P.oak,true)
  const pots=[0xe35d3b,0xffc541,0x3a9472,0x4d82b0]
  for(let i=0;i<4;i++)k.cyl(.76+(i%2)*.24,.98,-.10+Math.floor(i/2)*.34,.14,.18,.14,pots[i],true)
  // Rear wall art display rack.
  k.box(0,1.44,-1.28,2.10,.96,.09,P.oak,true)
  for(let i=-1;i<=1;i++){
   k.box(i*.62,1.44,-1.21,.46,.62,.04,P.creamLit,true)
   k.box(i*.62,1.44,-1.18,.32,.44,.02,[P.coral,P.teal,P.gold][i+1])
  }
 }
}

// 6. ROOM_CLINIC_UNIT (3.0 x 3.0 x 2.2 m, 1x1 indoor school clinic)
export function addClinicUnit(k,base=true){
 if(base)k.box(0,.04,0,3.0,.08,3.0,0xe6f2ef,true,'stone')
 // Crisp white clinic care bed on -X side.
 const bx=-.68
 k.box(bx,.34,.04,1.06,.34,1.98,0xf8fbfc,true)
 k.box(bx,.58,.04,1.02,.18,1.92,0xffffff,true)
 k.box(bx,.66,.34,1.04,.14,1.22,P.mint,true)
 k.box(bx,.70,-.66,.78,.16,.40,0xffffff,true)
 k.box(bx,.58,-.98,1.08,.96,.08,P.steel,true)
 k.box(bx,.42,1.04,1.08,.62,.08,P.steel,true)
 // Pale-blue medical privacy curtain track wrapping right side of bed.
 k.cyl(.02,1.08,-1.04,.05,2.04,.05,P.steel)
 k.box(.02,2.08,.02,.05,.05,2.12,P.steel)
 k.box(.02,1.32,-.56,.07,1.46,.92,0x9ad0d9,true)
 // White medical supply cabinet against -Z wall with crisp red cross badge.
 k.box(.78,.94,-1.02,.96,1.72,.48,0xffffff,true)
 k.box(.78,1.24,-.76,.80,.78,.05,0xb9dfe8,true)
 k.box(.78,.46,-.76,.80,.62,.05,0xedf5f6,true)
 k.box(.78,1.88,-1.02,.46,.32,.14,0xffffff,true)
 k.box(.78,1.88,-.94,.22,.07,.04,P.crimson)
 k.box(.78,1.88,-.94,.07,.22,.04,P.crimson)
 // Nurse consultation desk + warm lamp + white stool in front-right.
 k.box(.76,.44,.48,1.02,.72,.68,0xf6f9fa,true)
 k.box(.76,.82,.48,1.08,.08,.74,P.oak,true)
 k.box(.54,.89,.48,.34,.04,.26,0xffffff)
 k.cyl(1.06,1.02,.32,.06,.34,.06,P.iron)
 k.ball(1.06,1.22,.32,.24,.20,.24,P.lantern,false,'light')
 k.cyl(.64,.42,1.10,.38,.09,.38,0xffffff,true)
 k.cyl(.64,.22,1.10,.08,.34,.08,P.steel)
}

// 7. UTIL_SKYLIGHT_WELL (1x1: 3.0x3.0x1.1m, 2x2: 6.0x6.0x1.45m roof daylight lantern)
export function addSkylightWell(k,base=true,large=false){
 const s=large?2:1
 if(base){
  k.box(0,-.10,0,3*s,.20,3*s,P.slate,true,'roof')
  k.box(0,-.24,0,3*s+.08,.10,3*s+.08,P.cream,true)
 }
 const cw=large?4.50:2.28,cd=large?3.90:2.04,ch=large?.34:.28,rh=large?.98:.68
 // Stepped cream stone curb + warm daylight well inside.
 k.box(0,ch/2,0,cw,ch,cd,P.cream,true)
 k.box(0,ch+.03,0,cw+.10,.07,cd+.10,P.creamLit,true)
 k.box(0,ch-.04,0,cw-.26,.08,cd-.26,0xffe7aa,false,'light')
 // Glazed gable end triangles at ±X.
 const glassW=cw-.20,glassD=cd-.20,halfD=glassD/2
 const slopeLen=Math.hypot(halfD,rh)+.10,ang=Math.atan2(rh,halfD)
 k.at(0,ch+.04,0,HF,()=>{
  k.add(prism,0,0,0,glassD-.04,rh-.02,glassW-.04,P.glass,false)
  for(const sz of [-glassW/2,glassW/2])k.add(prism,0,0,sz,glassD-.14,rh-.06,.06,P.glassLit,true)
 })
 // Twin pitched glass slopes + crisp charcoal skylight mullions + ridge cap.
 for(const side of [-1,1]){
  k.box(0,ch+.06+rh/2,side*halfD/2,glassW+.08,.07,slopeLen,side>0?P.glassLit:P.glass,true,'base',side*ang)
 }
 const bays=large?4:2
 for(let i=0;i<=bays;i++){
  const mx=-glassW/2+i*(glassW/bays)
  for(const side of [-1,1]){
   k.box(mx,ch+.09+rh/2,side*halfD/2,.08,.09,slopeLen+.02,P.ink,false,'base',side*ang)
  }
 }
 k.box(0,ch+.08+rh,0,glassW+.14,.12,.14,P.ink,true)
}

// 8. ROOF_GABLE_KIT (Standalone 9.0x6.0x3.8m showcase + modular building roof builder)
function addDormer(k,x,y,z,rotY){
 k.at(x,y,z,rotY,()=>{
  // Projecting single-window attic dormer facing +Z.
  k.box(0,.56,0,1.26,1.12,1.26,P.cream,true)
  k.box(0,.54,.65,.82,.78,.06,P.glass,true)
  k.box(0,.54,.69,.06,.78,.04,P.ink)
  k.box(0,.58,.69,.82,.06,.04,P.ink)
  k.box(0,.14,.70,.96,.08,.14,P.creamLit,true)
  k.add(prism,0,1.12,0,1.42,.56,1.48,P.slate,true,'roof')
  for(const s of [-1,1])k.box(s*.39,1.40,.04,.88,.08,1.58,P.slateLit,true,'roof',0,0,-s*.66)
  k.box(0,1.70,.04,.12,.10,1.62,P.creamLit,true)
 })
}

export function addGableSpan(k,cx,y,cz,spanW,runL,ridgeH,alongZ=true,capA=true,capB=true,dormers=true){
 // AlongZ=true means ridge runs along Z (length=runL), gable faces ±Z (width=spanW along X).
 k.at(cx,y,cz,alongZ?0:HF,()=>{
  const halfW=spanW/2,slope=Math.hypot(halfW,ridgeH)+.32,ang=Math.atan2(ridgeH,halfW)
  // Core dark-slate roof prism volume.
  k.add(prism,0,0,0,spanW-.08,ridgeH,runL-.08,P.slate,false,'roof')
  // Twin pitched slate roof planes overhanging eaves & gable ends cleanly.
  for(const s of [-1,1]){
   k.box(s*(halfW/2+.06),ridgeH/2+.03,0,slope,.12,runL+.34,s>0?P.slateLit:P.slate,true,'roof',0,0,-s*ang)
  }
  // Cream ridge beam capping the apex.
  k.box(0,ridgeH+.11,0,.22,.16,runL+.40,P.creamLit,true)
  // Red-brick gable end walls + cream bargeboards + circular attic oculus windows.
  const ends=[]
  if(capA)ends.push(-1)
  if(capB)ends.push(1)
  for(const e of ends){
   const gz=e*(runL/2-.06)
   k.add(prism,0,0,gz,spanW-.18,ridgeH-.04,.22,P.red,true,'brick')
   for(const s of [-1,1]){
    k.box(s*(halfW/2+.06),ridgeH/2+.04,e*(runL/2+.16),slope+.04,.16,.14,P.creamLit,true,'base',0,0,-s*ang)
   }
   if(spanW>=5.5&&ridgeH>=1.5){
    const oy=ridgeH*.44,oz=e*(runL/2+.06)
    k.cyl(0,oy,oz,.78,.14,.78,P.creamLit,true,'base',HF)
    k.cyl(0,oy,oz+e*.04,.58,.12,.58,P.glass,false,'base',HF)
    k.box(0,oy,oz+e*.09,.56,.05,.04,P.ink)
    k.box(0,oy,oz+e*.09,.05,.56,.04,P.ink)
   }
  }
  // Charming single-window roof dormers evenly spaced along both eaves.
  if(dormers&&spanW>=5.5&&runL>=5.5){
   const count=Math.max(1,Math.floor(runL/5.8))
   for(let i=0;i<count;i++){
    const dz=(i-(count-1)/2)*(runL/count)
    for(const s of [-1,1]){
     addDormer(k,s*(halfW-.72),.24,dz,s*HF)
    }
   }
  }
 })
}

export function addGableRoofKit(k,base=true){
 if(base){
  // Miniature red-brick attic parapet base so the pitched roof reads as an architectural crown.
  k.box(0,.52,0,9.0,1.04,6.0,P.red,true,'brick')
  k.box(0,1.10,0,9.28,.18,6.28,P.creamLit,true)
 }
 const y0=base?1.19:0
 addGableSpan(k,0,y0,0,6.0,9.0,2.35,false,true,true,true)
}

// Automatically adapts pitched gable roof + red-brick gables + dormers to ANY player-drawn shell shape!
export function addBuildingGableRoof(roof,b,l,net){
 const exposed=cells(b).filter(i=>!net.shell[i+N])
 if(!exposed.length)return
 const set=new Set(exposed)
 const alongX=b.w>=b.d
 const runs=[]
 if(alongX){
  // Group contiguous Z-strips per column X, then merge adjacent columns with identical [z0, z1] span.
  for(let x=b.x;x<b.x+b.w;x++){
   let z=b.z
   while(z<b.z+b.d){
    if(!set.has(index(x,z,l))){z++;continue}
    const z0=z
    while(z<b.z+b.d&&set.has(index(x,z,l)))z++
    const prev=runs.find(r=>r.x1===x&&r.z0===z0&&r.z1===z)
    if(prev)prev.x1=x+1
    else runs.push({x0:x,x1:x+1,z0,z1:z})
   }
  }
  for(const r of runs){
   const spanCells=r.z1-r.z0,runCells=r.x1-r.x0
   const spanW=spanCells*3,runL=runCells*3
   const cx=(r.x0+r.x1)*1.5,cz=(r.z0+r.z1)*1.5
   const ridgeH=Math.min(3.2,1.15+spanCells*.42)
   const capW=!Array.from({length:spanCells},(_,k)=>index(r.x0-1,r.z0+k,l)).some(c=>inMap(r.x0-1,r.z0)&&set.has(c))
   const capE=!Array.from({length:spanCells},(_,k)=>index(r.x1,r.z0+k,l)).some(c=>inMap(r.x1,r.z0)&&set.has(c))
   addGableSpan(roof,cx,4.16,cz,spanW,runL,ridgeH,false,capW,capE,spanCells>=2&&runCells>=2)
  }
 }else{
  for(let z=b.z;z<b.z+b.d;z++){
   let x=b.x
   while(x<b.x+b.w){
    if(!set.has(index(x,z,l))){x++;continue}
    const x0=x
    while(x<b.x+b.w&&set.has(index(x,z,l)))x++
    const prev=runs.find(r=>r.z1===z&&r.x0===x0&&r.x1===x)
    if(prev)prev.z1=z+1
    else runs.push({z0:z,z1:z+1,x0,x1:x})
   }
  }
  for(const r of runs){
   const spanCells=r.x1-r.x0,runCells=r.z1-r.z0
   const spanW=spanCells*3,runL=runCells*3
   const cx=(r.x0+r.x1)*1.5,cz=(r.z0+r.z1)*1.5
   const ridgeH=Math.min(3.2,1.15+spanCells*.42)
   const capN=!Array.from({length:spanCells},(_,k)=>index(r.x0+k,r.z0-1,l)).some(c=>inMap(r.x0,r.z0-1)&&set.has(c))
   const capS=!Array.from({length:spanCells},(_,k)=>index(r.x0+k,r.z1,l)).some(c=>inMap(r.x0,r.z1)&&set.has(c))
   addGableSpan(roof,cx,4.16,cz,spanW,runL,ridgeH,true,capN,capS,spanCells>=2&&runCells>=2)
  }
 }
}

export function buildBasketballCourt(){const k=new Kit();addBasketballCourt(k);return k.finish()}
export function buildTennisCourt(){const k=new Kit();addTennisCourt(k);return k.finish()}
export function buildPlayground(){const k=new Kit();addPlayground(k);return k.finish()}
export function buildSandbox(){const k=new Kit();addSandbox(k);return k.finish()}
export function buildArtMusic(variant='art'){const k=new Kit();addArtMusic(k,true,variant);return k.finish()}
export function buildClinicUnit(){const k=new Kit();addClinicUnit(k);return k.finish()}
export function buildSkylightWell(large=false){const k=new Kit();addSkylightWell(k,true,large);return k.finish()}
export function buildGableRoofKit(){const k=new Kit();addGableRoofKit(k);return k.finish()}

export const batch3Specs=[
 {id:'SPORT_BASKETBALL',name:'标准户外篮球场（双半场）',size:[4,6],category:'sport',cost:115,effect:'提供 16 个运动名额，分担操场体育课压力'},
 {id:'SPORT_TENNIS_NET',name:'户外网球 / 羽毛球场',size:[4,6],category:'sport',cost:125,effect:'提供 12 个低噪运动名额，报名意愿 +2、满意度 +1'},
 {id:'YARD_PLAYGROUND',name:'活动院儿童滑梯组合',size:[3,3],category:'courtyard',cost:165,effect:'可通行活动院核心 · 满意度 +2、报名 +2'},
 {id:'YARD_SANDBOX',name:'花园院原木沙池套件',size:[3,3],category:'courtyard',cost:155,effect:'可通行花园院核心 · 零噪音、满意度 +2、报名 +1'},
 {id:'ROOM_ART_MUSIC',name:'美术画架 / 音乐角套件',size:[1,1],category:'room',cost:165,effect:'艺音室家具（画架/钢琴双变体）· 提升满意度、工坊义卖与报名'},
 {id:'ROOM_CLINIC_UNIT',name:'校医室与护理床组',size:[1,1],category:'room',cost:165,effect:'校医室家具 · 缓解通勤/体育疲劳、提升健康保障满意度'},
 {id:'UTIL_SKYLIGHT_WELL',name:'屋顶采光天窗模块',size:[1,1],category:'roof',cost:220,effect:'装在顶层楼板上方，为深进深或无外窗房间注入顶部自然光'},
 {id:'ROOF_GABLE_KIT',name:'双坡深灰屋顶与老虎窗套件',size:[3,2],category:'roof',cost:0,effect:'任意顶层楼体可一键切换「坡屋顶 / 平屋顶」，自动生成红砖山墙与老虎窗'}
]
