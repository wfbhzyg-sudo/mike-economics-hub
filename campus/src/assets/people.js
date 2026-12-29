import * as T from 'three'
import {idx,pos,path,grid} from '../../legacy/game.js'
import {noise} from './kit.js'
const PI=Math.PI
const box=new T.BoxGeometry(),round=new T.DodecahedronGeometry(.5),hat=new T.ConeGeometry(.78,.36,9)
const mat=new T.MeshLambertMaterial(),stand=new T.Object3D(),bone=new T.Object3D(),tmp=new T.Matrix4()
export function crowd(scene){
 const shapes=[],group=new T.Group()
 scene.add(group)
 const navy=0x243458,cream=0xfff2d5
 function part(g,x,y,z,w,h,d,color,move=0){
  const mesh=new T.InstancedMesh(g,mat,80)
  mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  for(let i=0;i<80;i++)mesh.setColorAt(i,new T.Color(typeof color==='function'?color(i):color))
  group.add(mesh)
  shapes.push({mesh,x,y,z,w,h,d,move,palette:typeof color==="function"?mesh.instanceColor.array.slice():null})
  return mesh
 }
 const hair=i=>[0x332831,0x413239,0x51302b,0x242332,0x282030][i%5]
 const bags=i=>[0xee6237,0xffc52c,0x22a294,0xff907b,0x4b8dce,0x71aa49][i%6]
 const skin=i=>[0xf9c892,0xfeb781,0xe3a16d][i%3]
 part(box,0,.79,0,.46,.57,.32,i=>i>71?0x946238:i%3?navy:cream)
 part(round,0,1.37,.035,.68,.71,.66,skin)
 part(round,0,1.56,-.043,.77,.57,.77,hair)
 part(box,0,1.37,-.16,.59,.38,.33,hair)
 part(box,0,.8,-.205,.38,.43,.23,bags)
 part(box,0,.95,.17,.103,.26,.058,0xc84526)
 for(let s of [-1,1]){
  part(box,s*.115,1.38,.324,.049,.065,.035,0x422936)
  part(box,s*.115,.315,0,.155,.46,.19,navy,s)
  part(box,s*.115,.101,.045,.18,.16,.28,0x211f2e,s)
  part(box,s*.284,.813,0,.131,.39,.205,cream,-2*s)
  part(round,s*.284,.605,0,.165,.19,.187,skin,-2*s)
 }
 const umbrella=part(hat,.03,1.99,0,.82,1,.82,i=>bags(Math.floor(100*noise(i,42))))
 const shadow=part(new T.CylinderGeometry(.5,.5,.005,10),0,.018,0,.93,1,.6,0x392c32)
 shadow.material=new T.MeshBasicMaterial({transparent:true,opacity:.26,depthWrite:false})
 let agents=[],tiles=[],routes,g
 function choose(side,seed){let a=tiles[side];return a[Math.floor(noise(seed,18)*a.length)]}
 function start(items,day){
  g=grid(items);tiles=[[],[]];routes=[]
  for(let i=0;i<1680;i++){
   const [x,z]=pos(i)
   if(!g[i]&&Math.abs(x)>4&&Math.abs(z)<12&&Math.abs(x)<28)tiles[+(x>0)].push(i)
  }
  agents=Array.from({length:80},(_,i)=>{
   const side=+(i>=72)
   let j=choose(side,i+day*39)
   while(routes.includes(j))j=tiles[side][(tiles[side].indexOf(j)+1)%tiles[side].length]
   routes.push(j)
   const [x,z]=pos(j)
   return {x,z,dir:noise(i,4)*6.28,walk:i*3,wait:i%5*.4,route:[],side,walking:false}
  })
  paint(false)
 }
 function move(a,budget){
  let n=0
  while(budget>0&&a.route.length){
   const [X,Z]=a.route[0],dx=X-a.x,dz=Z-a.z,d=Math.hypot(dx,dz)
   if(d>.0001){a.dir=Math.atan2(dx,dz);let l=Math.min(budget,d);n+=l;a.x+=l*dx/d;a.z+=l*dz/d;budget-=l}
   if(d<.0001||budget>.00001||Math.hypot(X-a.x,Z-a.z)<.001)a.route.shift()
  }
  a.walk+=n*4.7;a.walking=n>0
 }
 function idle(dt,clock){
  agents.forEach((a,i)=>{
   a.wait-=dt
   if(!a.route.length&&a.wait<=0){
    a.route=path(g,a.x,a.z,choose(a.side,i+clock))
    a.wait=6+noise(i,clock)*12
   }
   move(a,dt*(1.65+noise(i)*.62))
  })
 }
 function layout(items){
  g=grid(items)
  tiles=[[],[]]
  for(let i=0;i<1680;i++){
   const [x,z]=pos(i)
   if(!g[i]&&Math.abs(x)>4&&Math.abs(z)<12&&Math.abs(x)<28)tiles[+(x>0)].push(i)
  }
  for(let i=0;i<agents.length;i++){
   const a=agents[i]
   if(g[idx(a.x,a.z)]){const [x,z]=pos(choose(a.side,i));a.x=x;a.z=z}
   a.route=[];a.wait=noise(i)*2.1
  }
 }
 function prepare(){
  const sorted=agents.slice(0,72).sort((a,b)=>b.x-a.x)
  agents=sorted.concat(agents.slice(72))
  const taken=new Set()
  for(let i=0;i<72;i++){
   const a=agents[i],lane=i%12,col=Math.floor(i/12)
   const x=-3.5-col,z=lane-5.5
   a.route=path(g,a.x,a.z,idx(x,z));a.qx=x;a.qz=z
   if(!a.route.length)a.route.push([x,z])
   let j=choose(1,i+121)
   while(taken.has(j)||Math.abs(pos(j)[0])<9)j=tiles[1][(tiles[1].indexOf(j)+1)%tiles[1].length]
   taken.add(j)
   a.garden=path(g,3.5,(i%4)-1.5,j)
  }
 }
 function gather(dt){
  let ready=true
  agents.slice(0,72).forEach(a=>{move(a,dt*4.6);if(a.route.length)ready=false;else a.dir=PI/2})
  return ready
 }
 function rush(t,dt,rate){
  const crossed=Math.min(72,Math.floor(t*rate+1e-6))
  let done=true
  for(let i=0;i<72;i++){
   const a=agents[i],start=(i+1)/rate,until=start-t
   if(until>0){
    const u=Math.max(0,1-until*rate/10),row=Math.max(0,Math.floor((i-crossed)/12))
    const v=Math.min(1,u*2.8),x=(-3.5-row)*(1-u),z=a.qz*(1-v)+((i%4)-1.5)*v
    a.route=[[x,z]];move(a,dt*14)
    if(!a.walking)a.dir=PI/2
    done=false
   }else{
    if(!a.out){a.route=[[3.5,(i%4)-1.5],...a.garden];a.out=true}
    move(a,dt*4.8)
    if(a.route.length)done=false
   }
  }
  return {crossed,done}
 }
 function paint(rain,visitors=null){
  umbrella.visible=rain
  const visible=visitors||agents
  for(const p of shapes)p.mesh.count=visible.length
  visible.forEach((a,i)=>{
   stand.position.set(a.x,a.y??.04,a.z);stand.rotation.y=a.dir
   const scale=a.scale??(i>=72?1.17:1.01+.09*noise(i))
   stand.scale.setScalar(scale);stand.updateMatrix()
   let swing=a.walking?Math.sin(a.walk)*.53:0
   for(const p of shapes){
    if(p.mesh===umbrella){
     if(!rain)continue
     if(visitors&&!a.umbrella){umbrella.setMatrixAt(i,tmp.makeScale(0,0,0));continue}
    }
    // Retain a pupil's appearance as classmates enter buildings.
    if(visitors&&p.palette){
     const dst=p.mesh.instanceColor.array,src=p.palette,j=a.i*3
     dst[i*3]=src[j];dst[i*3+1]=src[j+1];dst[i*3+2]=src[j+2]
    }
    const angle=Math.sign(p.move)*swing,dy=p.y-(Math.abs(p.move)===2?.98:.56)
    bone.position.set(p.x,p.y+dy*(Math.cos(angle)-1),p.z+dy*Math.sin(angle))
    bone.rotation.x=angle;bone.scale.set(p.w,p.h,p.d);bone.updateMatrix()
    p.mesh.setMatrixAt(i,tmp.multiplyMatrices(stand.matrix,bone.matrix))
   }
  })
  for(const {mesh,palette} of shapes){
   mesh.instanceMatrix.needsUpdate=true
   if(visitors&&palette)mesh.instanceColor.needsUpdate=true
  }
 }
 return {start,idle,layout,prepare,gather,rush,paint}
}
