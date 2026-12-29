import {daylight,living} from './living.js'
import * as T from 'three'
const unit=new T.BoxGeometry(), sphere=new T.DodecahedronGeometry(.5),cone=new T.ConeGeometry(.5,1,9),cylinder=new T.CylinderGeometry(.5,.5,1,16)
const wire=new Map(),shapes=new Map()
function texture(kind){
 const c=document.createElement('canvas');c.width=c.height=512
 const p=c.getContext('2d')
 p.fillStyle='#fff';p.fillRect(0,0,512,512)
 if(kind==='shade'){
  const g=p.createRadialGradient(256,256,55,256,256,256)
  g.addColorStop(0,'#301d37aa');g.addColorStop(.65,'#38223766');g.addColorStop(1,'#38223700')
  p.clearRect(0,0,512,512);p.fillStyle=g;p.fillRect(0,0,512,512)
 }else if(kind==='ashlar'){
  const w=128,h=64
  for(let j=0;j<512/h;j++)for(let i=-1;i<512/w;i++){
   const x=(i+(j%2?.5:0))*w,y=j*h,l=226+Math.floor(21*noise(i,j))
   p.fillStyle='rgb('+l+','+(l-1)+','+(l-4)+')';p.fillRect(x,y,w,h)
   p.fillStyle='rgba(255,252,245,.42)';p.fillRect(x+2,y+2,w-4,2)
   p.fillStyle='rgba(86,80,72,.30)';p.fillRect(x,y,w,2);p.fillRect(x,y,2,h)
  }
  for(let i=0;i<24000;i++){p.fillStyle=i%2?'#00000009':'#ffffff4d';p.fillRect(512*noise(i,8),512*noise(9,i),2,2)}
 }else{
  let w=kind==='stone'?128:kind==='roof'?24:64,h=kind==='stone'?128:kind==='roof'?64:23.27
  for(let j=0;j<512/h;j++)for(let i=-1;i<512/w;i++){
   let x=(i+(j%2&&kind==='brick'?.5:0))*w,y=j*h
   let l=kind==='brick'?214+Math.floor(37*noise(i,j)):231+Math.floor(23*noise(i,j))
   p.fillStyle=kind==='brick'?'rgb('+l+','+(l-4)+','+(l-8)+')':'rgb('+l+','+l+','+l+')';p.fillRect(x,y,w,h)
   if(kind==='brick'){
    p.fillStyle='rgba(246,236,220,.84)';p.fillRect(x,y,w,2);p.fillRect(x,y,2,h)
    p.fillStyle='rgba(64,34,26,.16)';p.fillRect(x+2,y+2,w-2,1.5)
   }else{
    p.fillStyle='#45404840';p.fillRect(x,y,w,kind==='roof'?4:2);p.fillRect(x,y,2,h)
   }
  }
  for(let i=0;i<30000;i++){p.fillStyle=i%2?'#0000000c':'#ffffff66';p.fillRect(512*noise(i,8),512*noise(9,i),2,2)}
 }
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;return t
}
export function noise(x,z=0){const v=Math.sin(x*17.11+z*39.125)*12874.5;return v-Math.floor(v)}
function patterned(kind){
 const m=new T.MeshLambertMaterial({map:texture(kind)})
 const uv=kind==='brick'?'vec2(coord.x+coord.z,coord.y)/4.5':kind==='ashlar'?'vec2(coord.x+coord.z,coord.y)/4.2':kind==='stone'?'coord.xz/5.':'(coord.xz+vec2(coord.y*.55))/8.'
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 coord;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ncoord=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;')
  s.fragmentShader='varying vec3 coord;\n'+s.fragmentShader.replace('#include <map_fragment>','diffuseColor*=texture2D(map,'+uv+');')
  if(kind==='roof'){
   s.uniforms.seasons=daylight.seasons
   s.fragmentShader='uniform vec4 seasons;\n'+s.fragmentShader.replace('#include <color_fragment>',
    '#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.79,.86,.94),seasons.w*(.83+.07*sin(coord.x*2.+coord.z)));')
  }
 };m.customProgramCacheKey=()=>kind;return m
}
const materials={...living,base:new T.MeshLambertMaterial(),light:new T.MeshBasicMaterial(),stone:patterned('stone'),ashlar:patterned('ashlar'),brick:patterned('brick'),roof:patterned('roof'),shade:new T.MeshBasicMaterial({map:texture('shade'),transparent:true,opacity:.38,depthWrite:false})}
const ink=new T.LineBasicMaterial({color:0x352435,transparent:true,opacity:.46,depthWrite:false})
const v=new T.Vector3(),col=new T.Color()
export class Kit{
 constructor(){this.batches=new Map();this.lines=[];this.frame=new T.Matrix4();this.temp=new T.Object3D()}
 at(x,y,z,a,fn){const save=this.frame;this.frame=save.clone().multiply(new T.Matrix4().makeRotationY(a).setPosition(x,y,z));fn();this.frame=save}
 add(g,x,y,z,w,h,d,c,line=false,m='base',rx=0,ry=0,rz=0){
  const o=this.temp;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.set(w,h,d);o.updateMatrix()
  const matrix=this.frame.clone().multiply(o.matrix)
  const key=m+g.id
  if(!this.batches.has(key))this.batches.set(key,{g,m,list:[]})
  this.batches.get(key).list.push({matrix,c})
  if(line){
   if(!wire.has(g))wire.set(g,new T.EdgesGeometry(g,28).attributes.position)
   const pts=wire.get(g)
   for(let i=0;i<pts.count;i++){v.fromBufferAttribute(pts,i).applyMatrix4(matrix);this.lines.push(v.x,v.y,v.z)}
  }
 }
 box(...a){this.add(unit,...a)}
 ball(...a){this.add(sphere,...a)}
 cone(...a){this.add(cone,...a)}
 cyl(...a){this.add(cylinder,...a)}
 shade(x,z,w,d,y=.034){this.box(x,y,z,w,.005,d,0xffffff,false,'shade')}
 panel(id,outline,x,y,z,depth,c,line=false,m='base'){
  if(!shapes.has(id)){
   const sh=new T.Shape();outline(sh)
   shapes.set(id,new T.ExtrudeGeometry(sh,{depth:1,curveSegments:12,bevelEnabled:false}))
  }
  this.add(shapes.get(id),x,y,z,1,1,depth,c,line,m)
 }
 finish(cast=true){
  const group=new T.Group()
  for(const {g,m,list} of this.batches.values()){
   const mesh=new T.InstancedMesh(g,materials[m],list.length)
   list.forEach(({matrix,c},i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,col.set(c))})
   mesh.castShadow=cast&&!['shade','stone','water','meadow','flag','page'].includes(m);mesh.receiveShadow=m!=='shade';group.add(mesh)
  }
  if(this.lines.length){
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(this.lines,3))
   group.add(new T.LineSegments(geo,ink))
  }
  return group
 }
}
export function release(group){
 group.removeFromParent()
 group.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.isLineSegments)o.geometry.dispose()})
}
export function setLampGlow(t){
 materials.light.color.setRGB(.91+1.6*t,.91+.44*t,1.06-.48*t)
}
