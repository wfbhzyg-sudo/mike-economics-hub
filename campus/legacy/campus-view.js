import * as T from 'three'
import {plan,yard} from '../src/assets/plan.js'
import {campus,divider} from '../src/assets/campus.js'
import {Kit} from '../src/assets/kit.js'
import {crowd} from '../src/assets/people.js'
import {sites,ids,route,travel,points} from './venture.js'
export function view(canvas){
 const r=new T.WebGLRenderer({canvas,antialias:true,alpha:false})
 r.setPixelRatio(Math.min(devicePixelRatio,1.55));r.shadowMap.enabled=true
 r.shadowMap.autoUpdate=false;r.shadowMap.type=T.PCFShadowMap
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.2,1400)
 const sun=new T.DirectionalLight(0xffedd1,2.18),sky=new T.HemisphereLight(0xfff7ef,0xf3d8e1,1.78)
 sun.target.position.set(150,0,140);sun.position.set(-30,285,260)
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-209,right:209,bottom:-210,top:210,far:680})
 sun.shadow.normalBias=.095;sun.shadow.bias=-.00023
 const {base,buildings}=plan(true),courtyard=campus()
 courtyard.add(divider(false));courtyard.position.set(yard.x,0,yard.z)
 courtyard.scale.set(yard.sx,yard.sy,yard.sz);buildings.yard.add(courtyard)
 scene.add(base,sky,sun,sun.target);scene.background=new T.Color(0xc9decd)
 const actors=crowd(scene),pads={}
 let az,el,span,target=new T.Vector3(),dirty=true
 for(const id of ids){
  const k=new Kit(),{x,z,w,d}=sites[id]
  k.box(x,-.115,z,w,.1,d,0xa8c272,false,'stone')
  for(const s of [-1,1]){
   for(let t=2;t<w;t+=5)k.box(x-w/2+t,.04,z+s*d/2,2.6,.12,.52,0xfff2c5)
   for(let t=2;t<d;t+=5)k.box(x+s*w/2,.04,z-d/2+t,.52,.12,2.6,0xfff2c5)
   for(const m of [-1,1]){
    k.box(x+s*w/2,.82,z+m*d/2,.46,1.8,.46,0xae6e3f,true)
    k.box(x+s*w/2,1.8,z+m*d/2,.52,.45,.52,0xf9c75a)
   }
  }
  pads[id]=k.finish(false);base.add(pads[id])
 }
 const trail=new T.InstancedMesh(new T.CylinderGeometry(.54,.54,.09,9),new T.MeshBasicMaterial({color:0xffed83}),1600)
 trail.frustumCulled=false;trail.count=0;scene.add(trail)
 const v=new T.Vector3(),matrix=new T.Matrix4()
 const portrait=()=>innerWidth<670&&innerHeight>innerWidth
 function project(x,z,y=0){
  v.set(x,y,z).project(cam)
  return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]
 }
 function camera(){
  const h=span*innerHeight/innerWidth
  Object.assign(cam,{left:-span/2,right:span/2,top:h/2,bottom:-h/2})
  cam.position.setFromSphericalCoords(620,Math.PI/2-el,az).add(target)
  cam.lookAt(target);cam.updateProjectionMatrix();cam.updateMatrixWorld();dirty=true
 }
 function home(flat=false){
  const mobile=portrait(),left=mobile?4:innerWidth>940?203:innerWidth>660?145:20
  const right=mobile?31:62
  const height=Math.max(110,innerHeight-(mobile?325:innerHeight<510?75:140))
  az=flat?0:-.19;el=flat?Math.PI/2-.0001:mobile?.91:.79
  const w=flat?303:342,d=flat?285:326
  span=Math.max(w*innerWidth/(innerWidth-left-right),d*Math.sin(el)*innerWidth/height)
  const shift=(left-right)/2*span/innerWidth
  target.set(150-Math.cos(az)*shift,4,141+Math.sin(az)*shift)
  camera()
 }
 function center(x,z,width=100){
  el=Math.max(.9,Math.min(1.2,el));span=Math.max(width,width*.81*innerWidth/innerHeight)
  target.set(x,3,z);camera()
 }
 function move(dx,dz,spin=false){
  if(spin){az-=dx*.009;el=T.MathUtils.clamp(el+dz*.006,.38,1.55)}
  else{
   const a=span/innerWidth,b=a/Math.sin(el)
   target.x=T.MathUtils.clamp(target.x-dx*a*Math.cos(az)-dz*b*Math.sin(az),0,300)
   target.z=T.MathUtils.clamp(target.z+dx*a*Math.sin(az)-dz*b*Math.cos(az),0,280)
  }
  camera()
 }
 function zoom(f){span=T.MathUtils.clamp(span*f,38,Math.max(525,470*innerWidth/innerHeight));camera()}
 function resize(){r.setSize(innerWidth,innerHeight,false);home()}
 function siteCamera(id){
  const [x,z]=points[id]
  az=['dorm','staff','hall'].includes(id)?Math.PI-.26:id==='yard'?1.1:-.28
  el=.92
  center(x,z,portrait()?51:75)
 }
 function look(x,z){target.set(x,2,z);camera()}
 function sync(s){
  for(const id of ids){
   const exists=s.built.includes(id)
   buildings[id].visible=exists;buildings[id].scale.y=1;pads[id].visible=!exists
  }
  r.shadowMap.needsUpdate=true;dirty=true
 }
 function grow(id,p){
  buildings[id].visible=p>0
  buildings[id].scale.y=Math.max(.003,p)
  dirty=true
 }
 function paths(list){
  const used=new Set();let n=0
  for(const path of list)for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],[X,Z]=path[i]
   const key=[x,z,X,Z].join()
   if(used.has(key))continue
   used.add(key)
   const d=Math.hypot(X-x,Z-z)
   for(let j=0;j<d&&n<1600;j+=3.4)trail.setMatrixAt(n++,matrix.makeTranslation(x+(X-x)*j/d,.54,z+(Z-z)*j/d))
  }
  trail.count=n;trail.instanceMatrix.needsUpdate=true;dirty=true
 }
 function paint(visitors){
  actors.paint(false,visitors)
  dirty=true
 }
 function draw(){
  if(dirty){r.render(scene,cam);dirty=false}
 }
 resize()
 return {project,siteCamera,look,center,home,move,zoom,resize,draw,sync,grow,paint,paths,get span(){return span}}
}
const onBridge=(x,z)=>x>197&&x<213&&[122,166,207].some(j=>Math.abs(j-z)<4)
function avatar(p,i,time,walking=true){
 return {...p,i,y:onBridge(p.x,p.z)?.41:.065,scale:1.85,walking,walk:time*11+i}
}
export function visitors(s,f){
 const a=s.active,t=a.t,out=[]
 const waiting=f.lunch?f.walkers.filter(v=>!v.served&&v.arrival<=t).sort((u,v)=>u.arrival-v.arrival||u.i-v.i):[]
 for(const v of f.walkers){
  const {i,path,start,arrival}=v
  if(t<start){
   if((a.phase===4&&['courts','field'].includes(v.from))||(a.phase===5&&v.from===s.project)){
    const [x,z]=path[0];out.push(avatar({x,z,dir:0},i,t,false))
   }
   continue
  }
  if(t<arrival){
   const p=travel(path,t-start,v.speed)
   if(f.lunch&&p.z<=122&&p.z>=102&&Math.abs(p.x-165)<1.5){
    const lane=(i%3-1)*1.52
    p.x=165+lane;p.z=Math.max(p.z,103+Math.floor(waiting.length/3)*1.44)
   }
   out.push(avatar(p,i,t))
  }else if(f.project&&v.to===f.project){
   const [x,z]=path.at(-1),p=avatar({x,z,dir:t*.54+i},i,t,false)
   p.y+=.3*Math.abs(Math.sin(t*4+i))
   out.push(p)
  }else if(a.phase===3){
   const [x,z]=path.at(-1),w=Math.min(1,t-arrival)*Math.sin((t-arrival)*2)
   const p=avatar({x:x+w*1.8,z,dir:Math.cos((t-arrival)*2)>0?1.57:-1.57},i,t)
   if(v.to==='courts')p.y+=Math.abs(Math.sin(t*4+i))*.72
   out.push(p)
  }else if(f.lunch&&!v.served){
   const j=waiting.indexOf(v)
   out.push(avatar({x:165+(j%3-1)*1.52,z:103+Math.floor(j/3)*1.44,dir:Math.PI},i,t,false))
  }
 }
 return out
}
export function builders(id,t,total){
 const path=route('gate',id),length=path.slice(1).reduce((sum,[x,z],i)=>sum+Math.hypot(x-path[i][0],z-path[i][1]),0)
 return Array.from({length:6},(_,i)=>{
  const p=travel(path,Math.max(0,t/total-i*.018),length/.54)
  p.x+=((i%3)-1)*1.45;p.z+=Math.floor(i/3)*1.49
  if(p.done)p.dir=t*2+i
  return avatar(p,i,t)
 })
}
export function lines(f){
 return f.walkers.filter((v,i,list)=>list.findIndex(b=>b.from===v.from&&b.to===v.to)===i).map(t=>route(t.from,t.to))
}
