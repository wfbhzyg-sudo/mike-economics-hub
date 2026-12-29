import {daylight} from './daylight.js'
import * as T from 'three'
import {seasons} from './seasons.js'
import {placement} from './placement.js'
import {profile} from '../game/stairs.js'
import {district,decorations} from './district.js'
import {interior,roofFixture,types,N,level,top,tiles,rise,boundary,W,H,dirs,cells} from '../game/architect.js'
import {Kit,release} from '../assets/kit.js'
import {crowd} from '../assets/people.js'
import {mid,terrain,architecture,reference} from '../assets/architecture.js'
const pi=Math.PI
export function studio(canvas){
 const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
 r.setPixelRatio(Math.min(devicePixelRatio,1.65));r.shadowMap.enabled=true;r.shadowMap.autoUpdate=false;r.shadowMap.type=T.PCFShadowMap
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,850)
 const light=new T.DirectionalLight(0xfff0cc,2.52)
 light.position.set(-28,168,129);light.target.position.set(75,0,69)
 light.castShadow=true;light.shadow.mapSize.setScalar(Math.min(innerWidth,innerHeight)<=540?1024:2048)
 Object.assign(light.shadow.camera,{left:-111,right:111,bottom:-111,top:111,far:410});light.shadow.normalBias=.032;light.shadow.bias=-.00018
 const hemi=new T.HemisphereLight(0xfff8f0,0xdcccd8,1.44)
 scene.add(light,light.target,hemi)
 const illuminate=daylight(light,hemi,canvas)
 let lastPhase=-1,lastRain=0
 function atmosphere(phase,rain){
  lastPhase=phase;lastRain=rain
  if(illuminate(phase,rain))dirty=r.shadowMap.needsUpdate=true
 }
 // The board and drafting grid are painted once in CSS behind the transparent scene.
 const climate=seasons(scene,light)
 const [base,grid]=terrain(),ref=reference(),actors=crowd(scene)
 const town=district(),decor=decorations(scene)
 scene.add(base,grid,ref,town);ref.visible=false
 const trail=new T.InstancedMesh(new T.CylinderGeometry(.27,.27,.06,9),new T.MeshBasicMaterial({color:0xffdb58}),2600)
 trail.count=0;trail.frustumCulled=false;scene.add(trail)
 const preview=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({transparent:true,opacity:.43,depthTest:false,depthWrite:false}),N)
 preview.renderOrder=7;preview.count=0;preview.frustumCulled=false;scene.add(preview)
 let ghost=null,active=0,showGrid=true,upperGrid=[],savedAngle=null
 let current=[],highlight=null,cut=true,dirty=true,az,el,span,target=new T.Vector3()
 const ray=new T.Raycaster(),point=new T.Vector3(),plane=new T.Plane(new T.Vector3(0,1,0),0)
 // A sheet changes the projection only. Closing it restores even a custom
 // zoom and camera target without mutating the user's working view.
 let sheet=0
 function fitSheet(right){
  if(sheet===right)return false
  sheet=right;aim();return true
 }
 function aim(){
  const h=span*innerHeight/innerWidth
  let offset=0
  cam.zoom=1
  if(sheet){
   const w=159*Math.abs(Math.cos(az))+147*Math.abs(Math.sin(az))
   const width=Math.min(span,w)
   cam.zoom=Math.min(1,(innerWidth-sheet)*.92/innerWidth*span/width)
   offset=sheet*span/(2*innerWidth*cam.zoom)
   if(w<=span)offset+=((75-target.x)*Math.cos(az)-(69-target.z)*Math.sin(az))
  }
  Object.assign(cam,{left:offset-span/2,right:offset+span/2,bottom:-h/2,top:h/2})
  cam.position.setFromSphericalCoords(360,pi/2-el,az).add(target);cam.lookAt(target);cam.updateProjectionMatrix();cam.updateMatrixWorld();dirty=true
 }
 function frame(x,z,w,d,inspect=false){
  const small=innerHeight<=540||innerWidth<850,margin=inspect?(small?335:365):(small?129:275),vertical=inspect?(small?146:219):(small?110:150)
  const offset=inspect?(small?62:104):(small?8:62)
  const a=Math.abs(Math.sin(az)),b=Math.abs(Math.cos(az))
  span=Math.max(22,(w*b+d*a)*innerWidth/Math.max(180,innerWidth-margin),(w*a+d*b)*Math.sin(el)*innerWidth/Math.max(150,innerHeight-vertical))
  const shift=offset*span/innerWidth
  target.set(x-shift*Math.cos(az),active*rise,z+shift*Math.sin(az))
  if(inspect)target.z-=span*(small?37:46)/(innerWidth*Math.sin(el))

  aim()
 }
 function home(flat=false){savedAngle=null;az=flat?0:-.19;el=flat?pi/2-.0001:.915;frame(75,69,159,147)}
 function detail(b,inspect=false){az=0;el=1.26;frame((b.x+b.w/2)*3,(b.z+b.d/2)*3,b.w*3+8,b.d*3+8,inspect)}
 let lastWidth=0
 function resize(){
  r.setSize(innerWidth,innerHeight,false)
  // Address bars and the keyboard change height without rotating the phone.
  if(lastWidth===innerWidth)aim()
  else home()
  lastWidth=innerWidth
 }
 function spot(x,y,h=active*rise){
  plane.constant=-h
  ray.setFromCamera(new T.Vector2(2*x/innerWidth-1,1-2*y/innerHeight),cam)
  ray.ray.intersectPlane(plane,point);return [point.x/3,point.z/3]
 }
 function screen(x,z,h=0){
  point.set(x*3,h,z*3).project(cam)
  return [(1+point.x)*innerWidth/2,(1-point.y)*innerHeight/2]
 }
 function zoom(by,x=innerWidth/2,y=innerHeight/2){
  const a=spot(x,y);span=T.MathUtils.clamp(span*by,14,Math.max(260,315*innerWidth/innerHeight));aim()
  const b=spot(x,y)
  target.x+=3*(a[0]-b[0]);target.z+=3*(a[1]-b[1]);aim()
 }
 function pan(dx,dz,rotate){
  if(rotate){az-=dx*.01;el=T.MathUtils.clamp(el+dz*.007,.47,1.57)}
  else{
   const t=span/innerWidth
   target.x=T.MathUtils.clamp(target.x-t*(dx*Math.cos(az)+dz*Math.sin(az)/Math.sin(el)),0,150)
   target.z=T.MathUtils.clamp(target.z+t*(dx*Math.sin(az)-dz*Math.cos(az)/Math.sin(el)),0,138)
  }
  aim()
 }
 function walls(open){
  if(!open&&cut){
   savedAngle=[az,el];az=-.46;el=.68;aim()
  }else if(open&&!cut&&savedAngle){
   ;[az,el]=savedAngle;savedAngle=null;aim()
  }
  cut=open
  current.forEach(([floor,low,high,roof,stairs],l)=>{
   floor.visible=!cut||l<=active
   low.visible=cut&&l===active
   high.visible=roof.visible=!cut||l<active
   stairs.visible=cut&&(l===active||l===active-1)
  })
  grid.visible=showGrid&&cut&&!active
  upperGrid.forEach((g,l)=>g.visible=showGrid&&cut&&l+1===active)
  dirty=r.shadowMap.needsUpdate=true
 }
 function storyView(l){
  active=l
  target.y=l*rise;plane.constant=-target.y;grid.position.y=target.y
  walls(cut);aim()
 }
 // Cache building floors separately from the outdoor fixtures. Include shared
 // wall openings, stair landings and the upper contour in the dependency key.
 let signatures=[],outside=[],outsideKey,grids=[]
 function sync(s,net,posterOnly=false){
  if(!posterOnly)climate.apply(null)
  else atmosphere(-1,0)
  const start=performance.now(),rebuilt=[]
  town.visible=!posterOnly
  decor.refresh(s,posterOnly)
  const n=top(s)+1,byLevel=Array.from({length:n},()=>[]),yard=[]
  for(const b of s.items){
   if(b.kind==='shell'||interior(b)||roofFixture(b.kind))byLevel[level(b)].push(b)
   else yard.push(b)
  }
  const shells=byLevel.map(list=>list.filter(b=>b.kind==='shell'))
  const key=JSON.stringify([posterOnly,yard,s.roads,s.covers,shells[0],s.medals])
  if(outsideKey!==key){
   outside.forEach(release)
   outside=architecture({...s,items:yard},net,0,posterOnly,true)
   scene.add(...outside);outsideKey=key;rebuilt.push('yard')
  }
  for(let l=n;l<current.length;l++){
   current[l].forEach(release);if(upperGrid[l])release(upperGrid[l])
  }
  current.length=signatures.length=upperGrid.length=grids.length=n
  const openings=[[...net.doors],[...net.windows]]
  for(let l=0;l<n;l++){
   const gridKey=JSON.stringify([posterOnly,shells[l]])
   if(gridKey!==grids[l]){
    if(upperGrid[l])release(upperGrid[l])
    const k=new Kit()
    if(!posterOnly)for(const b of shells[l])for(const i of cells(b)){
     const [x,z]=mid(i),y=(l+1)*rise+.163
     k.box(x,y,z-1.5,3,.015,.045,0x93896b)
     k.box(x-1.5,y,z,.045,.015,3,0x93896b)
    }
    upperGrid[l]=k.finish(false);scene.add(upperGrid[l]);grids[l]=gridKey
   }
   const sig=JSON.stringify([posterOnly,byLevel[l],shells[l+1],byLevel[l-1]?.filter(b=>b.kind==='stair'),
    openings.map(keys=>keys.filter(i=>typeof i==='number'?Math.floor(i/1e6/N)===l:Math.floor(parseInt(i)/N)===l))])
   if(signatures[l]===sig)continue
   current[l]?.forEach(release)
   current[l]=architecture({...s,items:byLevel[l]},net,l,posterOnly)
   scene.add(...current[l]);signatures[l]=sig;rebuilt.push(l)
  }
  walls(cut)
  return {rebuilt,ms:performance.now()-start}
 }
 function border(b,color){
  const k=new Kit()
  for(const {x,z,side} of boundary(b)){
   const [dx,dz]=dirs[side]
   k.box((x+.5+dx*.5)*3,active*rise+.99,(z+.5+dz*.5)*3,dx?.17:3,.16,dz?.17:3,color)
  }
  if(b.kind==='stair'){
   const {segments}=profile(b,rise)
   for(const p of segments){
    k.at(p.x,active*rise+1.2,p.z,-Math.atan2(p.dz,p.dx),()=>{
     k.box(p.run/2,0,0,p.run,.14,.17,0x174d45)
     if(p.steps)for(const t of [-1,1])k.box(p.run-.5,.04,t*.26,.98,.14,.17,0x174d45,false,'base',0,t*.62)
    })
   }
  }
  return k.finish(false)
 }
 const pointer=new T.Mesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:0xffdc52,depthTest:false,transparent:true,opacity:.85}))
 pointer.renderOrder=9;pointer.visible=false;scene.add(pointer)
 function hover(p){
  pointer.visible=!!p
  if(p){
   const [dx,dz]=dirs[p.side]
   pointer.position.set((p.x+.5+dx*.5)*3,active*rise+.94,(p.z+.5+dz*.5)*3)
   pointer.scale.set(dx?.46:2.85,.22,dz?.46:2.85)
  }
  dirty=true
 }
 // Reuse the actual asset and a single translucent material while dragging.
 // Its local origin stays constant as the footprint moves around the board.
 const tint=new T.MeshBasicMaterial({transparent:true,opacity:.55,depthWrite:false})
 let model,key
 function silhouette(b,invalid){
  if(model)model.visible=false
  if(!b||!types[b.kind]?.size)return
  const id=b.kind+'-'+(b.rot||0)
  if(key!==id){
   if(model)release(model)
   const sample={...b,x:0,z:0,level:0}
   const groups=architecture({items:[sample],roads:[]},{},0)
   model=new T.Group()
   for(const g of groups){
    if(roofFixture(b.kind)&&g!==groups[3]){release(g);continue}
    if(roofFixture(b.kind))g.position.y=-4.16
    g.traverse(o=>{
     if(o.isLineSegments)o.visible=false
     if(o.isInstancedMesh){o.material=tint;o.castShadow=false;o.renderOrder=8}
    })
    model.add(g)
   }
   const arrow=new Kit()
   arrow.at(b.w*1.5,.91,b.d*1.5,(b.rot||0)*pi/2,()=>{
    arrow.box(0,0,0,.23,.06,1.6,0xffffff)
    for(const a of [-1,1])arrow.box(a*.32,0,.58,.19,.06,1,0xffffff,false,'base',0,-a*.75)
   })
   const marker=arrow.finish(false)
   marker.traverse(o=>{o.renderOrder=10;if(o.isInstancedMesh)o.material=white})
   model.add(marker);scene.add(model);key=id
  }
  tint.color.set(invalid?0xff4038:0x68ffd3)
  model.visible=true;model.position.set(3*b.x,active*rise+.43,3*b.z)
 }
 const white=new T.MeshBasicMaterial({color:0xfff9e0,transparent:true,depthTest:false,depthWrite:false})
 function mark(b,invalid=false){
  silhouette(b,invalid)
  if(ghost){release(ghost);ghost=null}
  preview.count=0
  if(b&&b.w<=W&&b.d<=H){
   const m=new T.Matrix4()
   for(const t of tiles(b)){
    m.makeScale(2.96,.4,2.96).setPosition((b.x+t%W+.5)*3,active*rise+.47,(b.z+Math.floor(t/W)+.5)*3)
    preview.setMatrixAt(preview.count++,m)
   }
   preview.instanceMatrix.needsUpdate=true
   ghost=border(b,invalid?0xcd3118:0x115f55);scene.add(ghost)
   preview.material.color.set(invalid?0xff533e:0x3cd3a3)
  }
  dirty=true
 }
 function outline(b){
  if(highlight){release(highlight);highlight=null}
  if(b){highlight=border(b,0xffbf2c);scene.add(highlight)}
  dirty=true
 }
 function dots(list,invalid=false){
  const m=new T.Matrix4()
  trail.count=Math.min(2600,list.length)
  for(let j=0;j<trail.count;j++){
   const [x,z]=list[j]
   trail.setMatrixAt(j,m.makeTranslation((x+.5)*3,.29+active*rise,(z+.5)*3))
  }
  trail.material.color.set(invalid?0xfa5343:0xffd54a)
  trail.instanceMatrix.needsUpdate=true;dirty=true
 }
 const effect=placement(scene)
 function poster(angle,tilt,weights){
  if(cut)walls(false)
  az=angle;el=tilt
  // Reserve the left folio and bottom controls through a full orbit.
  span=Math.max(innerWidth/innerHeight*(208*Math.sin(el)+22)/.78,368)
  const shift=span*.184
  const offset=innerHeight<=440?7:3
  target.set(75-shift*Math.cos(az),offset,69+shift*Math.sin(az));aim()
  climate.apply(weights,span,r.getPixelRatio())
 }
 function photo(ctx,dusk){
  const factor=r.getPixelRatio(),open=cut
  const hide=[grid,ref,trail,pointer,preview,highlight,ghost,model,effect.sparks].filter(Boolean)
  const visibility=hide.map(a=>a.visible)
  try{
   walls(false);hide.forEach(o=>o.visible=false)
   const camera=cam.clone(),wide=span/cam.zoom
   const width=wide>155?Math.max(326,wide):Math.max(48,wide)
   const center=wide>155?new T.Vector3(75,4,69):target.clone()
   const angle=el>1.5?-.39:az
   camera.position.setFromSphericalCoords(360,pi/2-(el>1.5?.72:el),angle).add(center)
   camera.lookAt(center)
   Object.assign(camera,{left:-width/2,right:width/2,top:width*9/32,bottom:-width*9/32,zoom:1})
   camera.updateProjectionMatrix()
   r.setPixelRatio(1);r.setSize(1920,1080,false)
   illuminate(dusk?5:1,0)
   r.shadowMap.needsUpdate=true;r.render(scene,camera)
   ctx.drawImage(canvas,0,0)
  }finally{
   illuminate(lastPhase,lastRain)
   r.setPixelRatio(factor);r.setSize(innerWidth,innerHeight,false)
   walls(open)
   hide.forEach((o,i)=>o.visible=visibility[i])
   dirty=r.shadowMap.needsUpdate=true
  }
 }
 resize();actors.paint(false,[])
 return {photo,get span(){return span},poster,atmosphere,fitSheet,placed:effect.trigger,hover,storyView,home,detail,
  gateView(){az=-1.26;el=.48;frame(4.8,106.5,9,14);target.y=4.34;aim()},pan,zoom,resize,spot,screen,sync,outline,mark,dots,walls,get cut(){return cut},
  reference(flag){ref.visible=flag;dirty=true},grid(flag){showGrid=flag;walls(cut)},
  follow(x,z,y){target.set(x,y+1,z);span=Math.max(38,31*innerWidth/innerHeight);aim()},
  students(a){actors.paint(a.some(v=>v.umbrella),a);dirty=true},
  animate(t){climate.time(t);decor.frame(t);dirty=true},
  draw(){if(effect.frame(performance.now()))dirty=true;if(dirty){r.render(scene,cam);dirty=false}}
 }
}
