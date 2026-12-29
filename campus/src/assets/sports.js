import * as T from 'three'

// The long axis follows the right edge of the photographed plan.
export function sports(fieldKit,courtKit){
 let k=courtKit||fieldKit
 const c=document.createElement('canvas'),u=12
 c.width=84*u;c.height=210*u
 const p=c.getContext('2d');p.scale(u,u);p.translate(-216,-60)
 const fill=(x,z,w,d,color)=>{p.fillStyle=color;p.fillRect(x,z,w,d)}
 const rect=(x,z,w,d)=>p.strokeRect(x,z,w,d)
 function circle(x,z,r,a=0,b=2*Math.PI){p.beginPath();p.arc(x,z,r,a,b);p.stroke()}
 const line=(x,z,X,Z)=>{p.beginPath();p.moveTo(x,z);p.lineTo(X,Z);p.stroke()}
 p.strokeStyle='#fffbe4'
 fill(216,60,84,210,'#dfc9ab')
 // Short courts and two transverse net courts
 for(const x of [228,287]){
  fill(x-11,62,22,41,'#529b93')
  fill(x-9.5,64,19,37,'#6db6a0')
  p.lineWidth=.23
  for(const side of [-1,1]){
   const end=82.5+side*18.5
   fill(x-3,end,6,-side*7,'#ea8863')
   rect(x-3,end,6,-side*7);circle(x,end-side*7,2.95)
   circle(x,end-side*1.9,8.3,side<0?0:Math.PI,side<0?Math.PI:Math.PI*2)
   k.box(x,1.65,end+side*.7,.32,3.3,.37,0x26776a,true)
   k.box(x,3.22,end-side*.4,.23,.25,2.5,0x26776a)
   k.box(x,3.54,end-side*1.55,2.34,1.5,.15,0xffffdc,true)
   k.cyl(x,3.08,end-side*2,.75,.14,.75,0xe06136)
  }
  rect(x-9.5,64,19,37);line(x-9.5,82.5,x+9.5,82.5);circle(x,82.5,2.78)
 }
 for(let z of [72.3,92.7]){
  fill(241,z-9.3,33,18.6,'#559054');fill(243,z-7.3,29,14.6,'#82b867')
  rect(243,z-7.3,29,14.6);rect(243,z-5.5,29,11);rect(250,z-5.5,15,11);line(250,z,265,z)
  for(let t of [-8,8])k.cyl(257.5,.78,z+t,.2,1.65,.2,0xf8dfa1)
  for(let j=0;j<6;j++)k.box(257.5,.38+j*.21,z,.074,.065,16,0x283e48)
  k.box(257.5,1.5,z,.13,.14,16,0xfff4d1)
 }
 k=fieldKit
 // Staggered starts and six lanes
 const oval=(r,color)=>{
  p.beginPath();p.arc(256.5,145.5,r,Math.PI,2*Math.PI)
  p.arc(256.5,229.5,r,0,Math.PI);p.closePath()
  if(color){p.fillStyle=color;p.fill()}else p.stroke()
 }
 oval(40.5,'#d45943');fill(288,112,9.1,148,'#d45943')
 oval(32,'#e6c6a2')
 p.lineWidth=.155
 for(let i=0;i<=6;i++){
  let radius=32.25+1.32*i
  oval(radius);line(256.5+radius,112,256.5+radius,260)
  if(i<6)line(256.5+radius,232-i*2.4,257.85+radius,232-i*2.4)
 }
 line(288.7,117,296.9,117)
 for(let i=0;i<12;i++)fill(226,140+i*7.8,60,7.84,i%2?'#79af45':'#86bc4c')
 p.lineWidth=.34
 rect(227.4,141.4,57.2,90.8);line(227.4,186.8,284.6,186.8);circle(256,186.8,8.5)
 for(const t of [-1,1]){
  let end=186.8+t*45.4
  rect(238,end,36,-t*14);rect(247.5,end,17,-t*5)
  circle(256,end-t*10,.37)
  circle(256,end-t*10,7,t>0?Math.PI+.61:.61,t>0?2*Math.PI-.61:Math.PI-.61)
  for(let a of [-1,1]){
   k.cyl(256+a*3.75,1.35,end,.22,2.7,.22,0xfffadd)
   k.box(256+a*3.75,1.35,end+1.1*t,.15,.15,3.45,0xffffff,false,'base',.89*t)
  }
  k.box(256,2.7,end,7.7,.21,.22,0xffffff,true)
  for(let i=0;i<12;i++)k.box(252.35+i*.67,1.31,end+t*1.1,.059,.059,3.46,0xffffff,false,'base',.89*t)
  for(let i=0;i<6;i++)k.box(256,.48*i,end+t*(2.2-.4*i),7.55,.05,.05,0xffffea)
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const pitch=new T.Mesh(new T.PlaneGeometry(84,210),new T.MeshLambertMaterial({map:tex}))
 pitch.rotation.x=-Math.PI/2;pitch.position.set(258,.025,165);pitch.receiveShadow=true
 for(let x of [215.3,299.5])for(let z of [109,159,218,264]){
  k.cyl(x,6.5,z,.38,13,.38,0x5b6370,true)
  k.box(x,13,z,.85,2.2,4.9,0x434658,true)
  for(let i=-2;i<=2;i++)k.box(x+(x<256?.46:-.46),13,z+i*.91,.18,1.64,.69,0xffedbe)
 }
 for(let i=0;i<4;i++)k.box(256,.19+i*.29,123-i*.57,12-i*.55,.44,6-i,0xb48257,true)
 for(let i=-1;i<=1;i++){
  const h=i===0?11:9;k.cyl(256+i*2,h/2,120,.16,h,.16,0xe7e5d3)
  k.box(257.5+i*2,h-.95,120,3.1,1.88,.09,0xe64230,true,'base',0,.18)
 }
 if(courtKit){
  function section(z,d){
   const g=new T.PlaneGeometry(84,d),uv=g.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setY(i,1-(z-60+d*(1-uv.getY(i)))/210)
   const m=new T.Mesh(g,pitch.material)
   m.rotation.x=-Math.PI/2;m.position.set(258,.025,z+d/2);m.receiveShadow=true
   return m
  }
  return {track:section(104,166),courts:section(60,44)}
 }
 return pitch
}
