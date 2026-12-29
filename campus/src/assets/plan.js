import * as T from 'three'
import {Kit,noise} from './kit.js'
import {tree,bench,shrub,gable} from './campus.js'
import {sports} from './sports.js'

// Photo 26 rectified to a 300 × 280 drawing. Origin at the top left.
// A drawing unit is not a surveyed metre. Keep all play coordinates local.
export const yard={x:61,z:86,sx:1.1,sy:.86,sz:20/28}
const wall=0xc45b43,trim=0xffeed1,slate=0x535869,glass=0x456577,iron=0x3c414d,wood=0xb0774b,grass=0x8fb653,pave=0xe7d1ae
const H=Math.PI/2
function tile(k,x,z,X,Z,c=pave,y=-.025,mat='stone'){
 k.box((x+X)/2,y-.12,(z+Z)/2,X-x,.24,Z-z,c,false,mat)
}
function path(k,points,w,c=pave,y=-.012){
 let last
 for(const [x,z] of points){
  if(last){
   const [a,b]=last
   k.box((a+x)/2,y-.09,(b+z)/2,Math.hypot(a-x,b-z),.18,w,c,false,'stone',0,Math.atan2(b-z,x-a))
  }
  k.cyl(x,y-.09,z,w,.18,w,c)
  last=[x,z]
 }
}
// Rectangular red-brick wings, with doors, glazed end walls and parapets.
function block(k,x,z,X,Z,n=3,roof='hip',color=wall){
 const w=X-x,d=Z-z,h=n*3.35,l=Math.max(w,d),b=Math.min(w,d)
 k.at(x+w/2,0,z+d/2,w>=d?0:H,()=>{
  k.box(0,h/2-.12,0,l,h+.24,b,color,true,'brick')
  k.box(0,1.52,0,l+.1,3.1,b+.1,0xe7d9c2,true)
  for(let i=1;i<n;i++)k.box(0,i*3.35,0,l+.28,.19,b+.29,trim)
  for(let side=0;side<4;side++)k.at(0,0,0,side*H,()=>{
   const len=side%2?b:l,front=(side%2?l:b)*.5+.1,count=Math.max(1,Math.floor(len/3.7)),gap=len/count
   for(let j=0;j<count;j++){
    const a=(j+.5)*gap-len*.5
    for(let f=0;f<n;f++){
     const door=f===0&&j===Math.floor(count/2)&&!(side%2)&&!(roof==='dark'&&((z<65&&side===2)||(Z>277&&side===0))),y=f*3.35+(door?1.34:1.77),height=door?2.7:1.77
     k.box(a,y,front,gap*.62,height,.16,noise(f+x,j+z)>.84?0xe4b77c:glass)
     k.box(a,y,front+.1,.1,height,.09,iron)
     k.box(a,y+height*.5,front+.12,gap*.71,.23,.32,trim)
     if(door){
      k.box(a,2.98,front+.93,gap+.5,.22,2.15,0x296758,true,'base',.12)
      k.box(a,.08,front+.76,gap+.4,.22,1.65,trim,true)
     }else k.box(a,y-height*.5,front+.11,gap*.69,.14,.33,trim)
    }
   }
  })
  k.box(0,h+.1,0,l+.6,.36,b+.67,trim,true)
  if(roof==='hip'){
   const height=Math.min(b*.25,2.7)
   gable(k,0,h+.35,0,l+.93,b+1,height,slate)
   for(let j=-l/2+5;j<l/2-3;j+=10){
    k.box(j,h+.97,b*.31,2.6,1.9,b*.34,color,true)
    k.box(j,h+1.99,b*.31,2.9,.25,b*.35,slate,true)
    k.box(j,h+1.13,b*.486,1.75,.8,.13,glass)
   }
  }else{
   k.box(0,h+.35,0,l+.1,.24,b+.14,roof==='flat'?0x777c81:slate,true,'roof')
   for(let t of [-1,1])k.box(0,h+.48,t*b/2,l+.26,.35,.24,trim)
   if(roof==='flat'&&b>=9)for(let j=-l*.32;j<l*.4;j+=12){
    k.box(j,h+.91,-b*.23,3.6,.9,2.25,0xc0bcae,true)
    for(let t of [-1,1])k.cyl(j+t*.84,h+1.4,-b*.23,1.32,.15,1.32,iron)
   }
  }
 })
}
function row(k,x,z,X,Z,gap=6,s=1){
 const n=Math.max(1,Math.round(Math.hypot(X-x,Z-z)/gap))
 for(let j=0;j<=n;j++){
  let a=x+(X-x)*j/n,b=z+(Z-z)*j/n
  tree(k,a,b,s*(.83+noise(a,b)*.33),noise(b,a)>.77)
 }
}
function link(k,x,z,X,Z){
 tile(k,x,z,X,Z)
 const w=X-x,d=Z-z
 for(let t of [x+.4,X-.4])for(let j=0;j<=Math.ceil(d/5);j++){
  k.box(t,1.68,z+j*d/Math.ceil(d/5),.51,3.6,.51,wall,true)
  k.box(t,.56,z+j*d/Math.ceil(d/5),.7,1.14,.7,trim)
 }
 k.box(x+w/2,3.58,z+d/2,w+.5,.48,d+.1,trim,true)
 k.box(x+w/2,3.9,z+d/2,w+.61,.26,d+.2,slate,true,'roof')
}
function school(ground,front,lots){
 let k=lots?.north||ground
 // Upper strip, transverse link and planted courts
 block(k,34,11,103,25,3)
 block(k,63,25,73,59,2,'flat')
 block(k,11,13,24,23,1,'dark');block(k,18,6,32,14,1,'dark')
 k=ground
 tile(k,9,27,97,35);tile(k,26,9,32,68,pave,-.04)
 tile(k,34,35,61,58,0x82a94a,-.09,'base')
 path(k,[[35,48],[47,42],[56,47],[61,47]],2.6)
 for(let x of [39,52]){
  k.cyl(x,.15,43,8,.4,8,0xca8967,true)
  bench(k,x,.34,45)
 }
 for(const x of [36,78])row(k,x,54,x+15,54,5)
 row(k,78,38,91,38);row(k,4,6,4,135,6,1.15)
 row(k,11,38,11,96,5,.89)
 k=lots?.yard||ground
 block(k,16,42,26,76,2)
 block(k,16,76,21.4,96,2)
 tile(k,26,67,37,76);tile(k,27,60,37,66)
 block(k,37,59,95,71.5,3,'flat')
 k=ground
 tile(k,27,96,101,104)
 for(let x of [31,50,72,91]){tree(k,x,97,.78);shrub(k,x,97,5,.7)}
 for(let z of [71,84,95])tree(k,95.4,z,.71,true)
 // Lower transverse block cut out while placing items in the playable courts
 block(front,16,98,54,114,3,'flat');block(front,54,97,73,121,4)
 block(front,73,98,95,119,3,'flat')
 block(front,59,94,68,97,2,'dark')
 tile(k,14,114,52,123)
 k=lots?.five||ground
 block(k,15,125,42,144,2,'flat')
 link(lots?.yard||k,57,121,69,154)
 block(k,37,154,94,168,3)
 block(k,45,168,86,177,3,'flat')
 k=ground
 path(k,[[56,127],[46,127],[46,147],[31,147],[28,163],[29,176],[35,183],[90,183],[101,181]],7)
 row(k,39,190,92,190,5.9,1.06)
 row(k,31,121,48,121,6,.86)
 row(k,73,125,73,150,6,.92)
 row(k,87,125,87,149,6,1.07)
 row(k,51,132,51,149,6,.83)
 row(k,10,149,10,185,5,1.1)
}
function plaza(k){
 tile(k,106,70,136,78)
 path(k,[[119,76],[119,84.7]],5)
 path(k,[[101,88],[105,91]],4)
 path(k,[[132,91],[138,85],[142,85]],4)
 // Concentric retaining walls descend into an actual opening in the lawn.
 const surround=new T.Shape()
 surround.moveTo(-16.5,-16.5);surround.lineTo(16.5,-16.5);surround.lineTo(16.5,16.5);surround.lineTo(-16.5,16.5);surround.closePath()
 const hole=new T.Path()
 hole.absarc(0,0,15,0,Math.PI*2,true);surround.holes.push(hole)
 k.add(new T.ShapeGeometry(surround,32),119,-.12,102,1,1,1,grass,false,'base',-H)
 const tier=new T.CylinderGeometry(.5,.5,1,64,1,true),ring=new T.RingGeometry(.44,.5,64)
 tier.scale(-1,1,1)
 const normals=tier.attributes.normal
 for(let i=0;i<normals.count;i++)normals.setXYZ(i,-normals.getX(i),0,-normals.getZ(i))
 let r=16.3
 for(let i=0;i<6;i++){
  const y=-.32*i
  k.add(ring,119,y,102,2*r,2*r,1,i%2?0xe1be93:0xf5dfbb,false,'base',-H)
  r*=.88
  k.add(tier,119,y-.165,102,2*r,.36,2*r,0xab795a,false,'base',0,0,Math.PI)
 }
 k.cyl(119,-2.09,102,2*r+.05,.36,2*r+.05,0xf4dfb9)
 for(let i=0;i<16;i++)k.at(119,0,102,i*Math.PI/8,()=>k.box(0,.024,15.32,.14,.055,1.9,0xad8c74))
 for(let x of [107,119,131])tree(k,x,118.4,1.1)
 for(let x of [107,131])bench(k,x,0,114)
 row(k,108,80,130,80,6,1.05)
}
function residence(ground,lots){
 let k=lots?.cafe||ground
 block(k,142,77,193,98,2,'flat')
 block(k,147,98,183,101,1,'dark')
 block(k,141,82,144,96,2,'dark')
 for(let j=0;j<5;j++)k.box(164,3.11,101.8+j*.37,31,.24,.38,j%2?trim:0x32765c)
 k=ground
 row(k,142,73,192,73,6,.83);row(k,143,112,159,112);row(k,172,112,192,112)
 path(k,[[165,102],[165,123]],4)
 for(let z of [129,178]){
  k=lots?.[z===129?"dorm":"south"]||ground
  block(k,141,z,194,z+20,4,'hip',0xb45138)
  link(k,133,z,141,z+20)
 }
 k=lots?.staff||ground
 block(k,112,129,133,149,3,'flat')
 block(k,112,149,128,178,3,'flat')
 block(k,112,178,133,199,3,'flat')
 k=ground
 tile(k,128,149,141,178);for(let z of [156,170])tree(k,134,z,1.17)
 row(k,108,131,108,197,5.7,.95);row(k,142,201,162,201,5,.75);row(k,173,201,193,201,5,.75)
 k=lots?.dorm||ground
 const curve=new T.CatmullRomCurve3([[137,165],[152,168],[167,161],[176,164],[192,157],[197,157]].map(([x,z])=>new T.Vector3(x,0,z)))
 path(k,curve.getPoints(44).map(v=>[v.x,v.z]),2.5)
 for(const [x,z] of [[152,168],[176,164]]){
  k.cyl(x,.17,z,8.6,.4,8.6,trim,true)
  for(let a=0;a<6;a++)k.cyl(x+3*Math.cos(a*1.047),2,z+3*Math.sin(a*1.047),.33,3.5,.33,wood,true)
  k.cone(x,4.6,z,9,3.2,9,0x427a69,true)
  k.ball(x,6.31,z,.6,.74,.6,0xfeca40)
 }
 for(let x of [144,151,161,176,184,190]){tree(k,x,153,.93);tree(k,x,174,.8)}
 for(let x of [144,162,184])shrub(k,x,171,7,1.6)
 for(let x of [148,163,184,190])shrub(k,x,155,5,1.2)
 for(let x of [160,168,182])bench(k,x,0,167)
 path(k,[[169,150],[169,159]],2.6)
 path(k,[[169,177],[169,164]],2.6)
}
function water(k){
 function canal(x,z,X,Z){
  const wide=X-x>Z-z
  tile(k,x-.55,z-.55,X+.55,Z+.55,0xac9377,-.028,'base')
  tile(k,x,z,X,Z,0x4faeae,-.003,'base')
  for(let j=0;j<(X-x)*(Z-z)/13;j++){
   const a=x+1+noise(x,j)*(X-x-2),b=z+1+noise(j,z)*(Z-z-2)
   k.box(a,.012,b,wide?2:.19,.022,wide?.19:2,j%3?0x87d2bf:0x40979f)
  }
 }
 canal(200,59.5,210,266);canal(30,271,94,279.8);canal(99,271,209,279.8)
 row(k,213,62,213,114,5,.79);row(k,213,131,213,158,5,.83);row(k,213,175,213,200,5,.83)
 row(k,213,215,213,264,5,.83)
 for(let [z,d] of [[123,10],[166,9],[207,10]]){
  k.box(205,.16,z,14,.41,d,0xf1dbbb,true,'stone')
  for(let side of [-1,1]){
   const a=z+side*d*.48
   for(let i=-6;i<=6;i+=2)k.box(205+i,.85,a,.35,1.37,.35,0x9e5842)
   k.box(205,1.46,a,13,.28,.35,trim,true)
  }
  for(let x of [196,214])tile(k,x-2,z-d/2,x+2,z+d/2,pave,.006)
 }
}
function hall(k){
 // Stepped 9# footprint and forecourt
 block(k,71,248,83,266,2,'flat')
 block(k,83,248,91,261,2,'dark')
 block(k,91,248,102,266,2,'flat')
 block(k,95,232,102,240,1,'dark')
 block(k,102,227,162,266,3,'flat')
 block(k,162,215,183,266,3,'flat')
 block(k,183,209,194,266,4,'flat')
 k.box(132,10.79,247,54,.56,25,slate,true,'roof')
 for(let x=111;x<158;x+=9){
  k.box(x,11.21,247,3.85,.52,21,0x678494,true)
  for(let j=-10;j<=10;j+=4)k.box(x,11.51,247+j,4,.11,.16,trim)
 }
 tile(k,102,215,162,227,0xd6bf9c,.12)
 tile(k,71,238,102,248,0xdbcaab,.1)
 for(let x of [110,122,134,146,157]){tree(k,x,221,1.26);k.cyl(x,.21,221,4,.25,4,0x9d805d)}
 for(let x of [77,86,95])tree(k,x,243,1)
 for(let j=0;j<4;j++)k.box(155,.08*j,213+j*.56,13,.2,.6,trim,true)
 for(let x of [116,140])bench(k,x,.16,222)
}
function approach(k,lots){
 tile(k,97,29,106,223);tile(k,96,118,199,127,pave,-.048)
 tile(k,96,203,199,213,pave,-.052)
 tile(k,195,65,199,268,pave,-.064)
 tile(k,38,178,45,214);tile(k,15,206,46,222,pave,-.05)
 tile(k,42,212,99,216,pave,-.06)
 tile(k,42,209,55,214,pave,-.07)
 tile(k,43,215,50,270)
 tile(k,50,266.5,216,270,pave,-.061)
 tile(k,94.6,265,98.5,280)
 const ground=k;k=lots?.cafe||ground
 block(k,111,60,197,65,1,'dark')
 block(lots?.field||k,216,271,285,279,1,'dark')
 k=lots?.hall||ground
 block(k,25,223,41,267,1,'dark')
 block(k,29,198,40,205,1,'dark')
 block(k,18,270,28,278,1,'dark')
 k=ground
 for(let z of [205,222]){
  k.box(24,2.5,z,2,5,2,wall,true,'brick')
  k.box(24,5,z,2.7,.48,2.7,trim,true)
 }
 row(k,18,225,18,265,6,1.15);row(k,55,221,55,258,6,1.14)
 row(k,56,197,90,197,5.6,1);row(k,65,244,65,262,6)
 path(k,[[42,208],[62,205],[77,207],[97,207]],2)
 for(let i=0;i<18;i++)tree(k,60+noise(2,i)*30,221+noise(3,i)*14,.66+noise(i,1)*.62)
 for(let x of [60,77,90])bench(k,x,0,202)
 for(let z=48;z<207;z+=16){
  k.cyl(96,2.02,z,.24,4.27,.24,iron)
  k.ball(96,4.29,z,1.12,1.3,1.12,trim)
 }
}
export function plan(buildable=false){
 const lots=buildable?Object.fromEntries(['north','five','yard','cafe','dorm','staff','south','hall','field','courts'].map(id=>[id,new Kit()])):null
 const land=new Kit(),k=new Kit(),front=new Kit(),near=new Kit()
 for(let [x,z,X,Z] of [[0,0,107,59],[0,59,300,191],[15,191,300,280]]){
  land.box((x+X)/2,-4.43,(z+Z)/2,X-x,3.5,Z-z,0xad7752)
 }
 for(let [x,z,X,Z] of [[0,0,107,59],[0,59,300,85.5],[0,85.5,102.5,118.5],[135.5,85.5,300,118.5],[0,118.5,300,191],[15,191,300,280]]){
  land.box((x+X)/2,-1.57,(z+Z)/2,X-x,2.9,Z-z,grass)
 }
 school(near,lots?.yard||front,lots);approach(near,lots);plaza(near)
 residence(k,lots);water(k);hall(lots?.hall||k)
 const field=sports(lots?.field||k,lots?.courts)
 if(lots){
  tile(near,40,208,101,215,pave,-.018)
  tile(near,164,126,171,129);tile(near,164,198,171,204)
  tile(near,93,83,99,90);tile(near,81,25,90,30)
  tile(near,63,177,70,184);tile(near,130,212,135,227)
  tile(near,212,119,224,126);tile(near,219,102,225,125)
  tile(near,212,163,226,170)
  tile(near,193,163,198,170)
  tile(near,209,204,224,210)
  tile(near,121,126,126,130)
  for(const [key,x,z] of [['north',85,25],['staff',123,129]]){
   const side=key==='staff'?-1:1
   lots[key].box(x,1.45,z+.2*side,3,3,.31,glass,true)
   lots[key].box(x,3,z+side,4,.23,2,0x296758,true)
  }
 }
 const base=new T.Group(),foreground=front.finish(),outer=k.finish()
 // A faint drafting grid and soft contact shadow below the cutaway model.
 const paper=document.createElement('canvas');paper.width=paper.height=2048
 const ctx=paper.getContext('2d');ctx.translate(1024,1024);ctx.scale(2,2);ctx.translate(-150,-140)
 ctx.fillStyle='#c9decd';ctx.fillRect(-362,-372,1024,1024)
 ctx.fillStyle='#52775f25'
 for(let x=-355;x<662;x+=7)for(let y=-365;y<652;y+=7)ctx.fillRect(x,y,.55,.55)
 ctx.shadowColor='#33564780';ctx.shadowBlur=26;ctx.shadowOffsetY=9
 ctx.beginPath();ctx.moveTo(0,0)
 for(let [x,z] of [[107,0],[107,59],[300,59],[300,280],[15,280],[15,191],[0,191]])ctx.lineTo(x,z)
 ctx.closePath();ctx.fillStyle='#8ba38e';ctx.fill()
 const paperTex=new T.CanvasTexture(paper);paperTex.colorSpace=T.SRGBColorSpace
 const board=new T.Mesh(new T.PlaneGeometry(1024,1024),new T.MeshBasicMaterial({map:paperTex}))
 board.rotation.x=-H;board.position.set(150,-6.23,140)
 outer.add(board)
 const buildings={}
 if(lots){
  for(const [id,kit] of Object.entries(lots)){
   const part=buildings[id]=kit.finish()
   part.name=id;part.visible=false;base.add(part)
  }
  buildings.field.add(field.track)
  buildings.courts.add(field.courts)
 }else outer.add(field)
 base.add(land.finish(false),near.finish(),foreground,outer)
 return {base,outer,foreground,buildings}
}
