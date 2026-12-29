import {judgeProject,recordProject} from './projects.js'
import {clubs} from './students.js'
import {scenery,festival} from './growth.js'
import {plan,outcome} from './calendar.js'
import {environment,experience} from './environment.js'
import {newOffice,books,timetable,subjects,financials,classSize,periods,manage} from './management.js'
import {stairPath,stairBox,profile} from './stairs.js'
// All editor, routing and occupancy calculations use the same 3 m square grid.
export const W=50,H=46,N=W*H
export const index=(x,z,l=0)=>x+W*z+N*l,xy=i=>[i%W,Math.floor(i%N/W)]
export const gate=index(3,35)
export const inMap=(x,z)=>x>=0&&z>=0&&x<W&&z<H&&(z>=10||x<18)&&(z<32||x>=2)
export const river=(x,z)=>x>=33&&x<35&&z>=10&&z<44||z>=44&&x>=5&&x<35
export const types={
 hall:{label:'走廊',min:[1,1],rate:35,color:0x91c8b3},
 stair:{label:'楼梯',min:[1,1],rate:400,color:0xd98a41},
 shell:{label:'楼体',min:[2,2],rate:260,color:0xeddbb1},
 class:{label:'教室',min:[2,2],rate:120,color:0xffd486,unit:'学位',seat:'课桌',gain:2},
 cafe:{label:'食堂',min:[2,2],rate:140,color:0xf69e78,unit:'餐位',seat:'餐桌',gain:3},
 dorm:{label:'宿舍',min:[2,2],rate:150,color:0x9cd1dd,unit:'床位',seat:'床',gain:2},
 lab:{label:'工坊',min:[2,2],rate:160,color:0xc6b0dd,unit:'工位',seat:'工作台',gain:2},
 library:{label:'图书馆',min:[2,2],rate:150,color:0xdfc394,unit:'阅览位',seat:'书架桌',gain:2},
 office:{label:'教研室',min:[2,2],rate:160,color:0xe8d8b8,unit:'教研位',seat:'办公桌',gain:1},
 science:{label:'实验室',min:[2,2],rate:175,color:0xdce4e6,unit:'实验位',seat:'实验台',gain:2},
 restroom:{label:'卫生间',min:[2,2],rate:135,color:0xdfebe9,unit:'厕位',seat:'隔间组',gain:2},
 artroom:{label:'艺音室',min:[2,2],rate:165,color:0xecd9bb,unit:'艺音位',seat:'艺音组',gain:2},
 clinic:{label:'校医室',min:[2,2],rate:165,color:0xe6f2ef,unit:'医护位',seat:'护理床',gain:2},
 clocktower:{label:'钟楼',min:[2,1],size:[2,1],rate:860,color:0xc37456,turn:true},
 arcade:{label:'红砖拱廊',min:[1,1],size:[1,1],rate:240,color:0xc2734a,turn:true},
 skylight:{label:'采光窗',min:[1,1],size:[1,1],rate:220,color:0x76adc4},
 nook:{label:'休憩角',min:[1,1],rate:160,color:0x91c8b3},
 hedge:{label:'绿篱',min:[1,1],rate:130,color:0x4b8948},
 plaza:{label:'下沉广场',min:[3,3],size:[3,3],rate:165,color:0xebd6b4},
 stage:{label:'升旗台',min:[3,2],size:[3,2],rate:155,color:0xded7ca,turn:true},
 pavilion:{label:'读书亭',min:[2,2],size:[2,2],rate:150,color:0x246b55},
 artbooth:{label:'美术摊',min:[2,1],size:[2,1],rate:170,color:0xe56a49,turn:true},
 astrobooth:{label:'天文摊',min:[2,1],size:[2,1],rate:170,color:0x357ca8,turn:true},
 booth:{label:'电话亭',min:[1,1],size:[1,1],rate:180,color:0x1a88ad,turn:true},
 court:{label:'篮球场',min:[4,6],size:[4,6],rate:115,color:0xd86b49,unit:'运动名额',turn:true},
 tennis:{label:'网球场',min:[4,6],size:[4,6],rate:125,color:0x4d9b6a,unit:'运动名额',turn:true},
 playground:{label:'滑梯院',min:[3,3],size:[3,3],rate:165,color:0x63b1bf},
 sandbox:{label:'沙池院',min:[3,3],size:[3,3],rate:155,color:0xf4db9c},
 planter:{label:'花箱椅',min:[1,1],size:[1,1],rate:115,color:0xebd6b4,turn:true},
 bikeshed:{label:'车棚',min:[2,1],size:[2,1],rate:155,color:0x246b55,turn:true},
 fence:{label:'围墙',min:[1,1],rate:95,color:0xc1593f},
 lampsign:{label:'灯牌组',min:[1,1],size:[1,1],rate:110,color:0xffe296,turn:true},
 deck:{label:'亲水台',min:[1,1],size:[1,1],rate:145,color:0xd9a164,turn:true},
 locker:{label:'储物柜',min:[1,1],size:[1,1],rate:150,color:0x91c8b3,turn:true},
 field:{label:'操场',min:[4,4],rate:85,color:0x72be91,unit:'运动名额'},
 road:{label:'道路',rate:45},tree:{label:'景观树',min:[1,1],rate:120}
}
export const sportsKinds=['field','court','tennis']
export const roofFixture=k=>k==='skylight'||k==='clocktower'
export const landmarkKinds=['plaza','stage','pavilion','artbooth','astrobooth','booth','playground','sandbox','tennis']
export const decoKinds=['planter','bikeshed','lampsign','deck','locker']
export const fixedFootprint=(kind,rot=0)=>{
 const s=types[kind]?.size
 return s?((rot||0)%2?[s[1],s[0]]:[s[0],s[1]]):null
}
export const room=t=>!!types[t]?.seat
export const counterPrice=340
export function counterSlot(b){
 if(b?.kind!=='cafe')return null
 const rot=!!b.rot,pairs=[]
 if(!rot){
  for(let x=0;x<b.w-1;x++){
   if(inside(b,b.x+x,b.z)&&inside(b,b.x+x+1,b.z)&&!b.custom?.[x+',0']&&!b.custom?.[(x+1)+',0'])pairs.push({x:b.x+x,z:b.z,rot:false})
  }
 }else{
  for(let z=0;z<b.d-1;z++){
   if(inside(b,b.x,b.z+z)&&inside(b,b.x,b.z+z+1)&&!b.custom?.['0,'+z]&&!b.custom?.['0,'+(z+1)])pairs.push({x:b.x,z:b.z+z,rot:true})
  }
 }
 return pairs[Math.floor(pairs.length/2)]||null
}
export const money=n=>'¥'+n.toLocaleString('en-US')
export const fresh=()=>({day:1,name:'新芽学校',funds:80000,office:newOffice(),count:0,joy:65,items:[],roads:[],seq:1,shift:false,beds:[],history:[]})
export const level=b=>b?.level||0,story=i=>Math.floor(i/N)
export const rise=4.2
export const top=s=>Math.max(0,...s.items.map(level))
export const spans=(b,l)=>level(b)===l||b.kind==='stair'&&level(b)+1===l
export const interior=b=>room(b.kind)||b.kind==='hall'||b.kind==='stair'||b.kind==='nook'||b.kind==='locker'
export const tiles=r=>r.tiles||Array.from({length:r.w*r.d},(_,k)=>k%r.w+W*Math.floor(k/r.w))
export const area=b=>b.tiles?.length??b.w*b.d
export const inside=(r,x,z)=>x>=r.x&&z>=r.z&&x<r.x+r.w&&z<r.z+r.d&&(!r.tiles||r.tiles.includes(index(x-r.x,z-r.z)))
export const cells=(r,l=level(r))=>tiles(r).map(i=>index(r.x,r.z,l)+i)
export const hit=(s,x,z,l=0)=>s.items.filter(b=>spans(b,l)&&inside(b,x,z)).sort((a,b)=>(roofFixture(b.kind)?2:interior(b)?1:0)-(roofFixture(a.kind)?2:interior(a)?1:0))[0]
export function stairsAt(...args){
 const {outline,...b}=stairBox(...args)
 const pts=outline.map(([x,z])=>[x+b.x,z+b.z])
 return {...b,tiles:shape(pts,b.level).tiles}
}
export const drawable=k=>k==='shell'||k==='hall'||room(k)
export function shape(points,l,kind='shell'){
 const xs=points.map(p=>p[0]),zs=points.map(p=>p[1])
 const x=Math.min(...xs),z=Math.min(...zs),w=Math.max(...xs)-x+1,d=Math.max(...zs)-z+1
 const mask=[...new Set(points.map(([a,b])=>index(a-x,b-z)))].sort((a,b)=>a-b)
 return {kind,level:l,x,z,w,d,tiles:mask.length===w*d?null:mask}
}
function connected(b){
 const todo=new Set(tiles(b)),q=[b.tiles[0]]
 todo.delete(q[0])
 for(const i of q)for(const [dx,dz] of dirs){
  if(i%W+dx<0||i%W+dx>=W)continue
  const next=i+dx+dz*W
  if(todo.delete(next))q.push(next)
 }
 return !todo.size
}
export function flight(b){
 const ends=stairPath(b).map(([x,z])=>index(x,z,level(b)))
 return [ends[0],ends.at(-1)+N]
}
export function layout(b){
 if(!room(b.kind))return []
 const out=[]
 for(let z=0;z<b.d;z++)for(let x=0;x<b.w;x++){
  if(!inside(b,b.x+x,b.z+z))continue
  const key=x+','+z
  const aisle=b.rot?x===0:z===0
  if(b.custom?.[key]??!aisle)out.push(index(b.x+x,b.z+z,level(b)))
 }
 return out
}
export function capacity(b){
 if(b.kind==='field')return Math.floor(b.w*b.d*.75)
 if(b.kind==='court')return 16
 if(b.kind==='tennis')return 12
 return layout(b).length*(types[b.kind].gain||0)
}
export const price=b=>area(b)*types[b.kind].rate+layout(b).length*70+(b.counter?counterPrice:0)
export function pathCells(a,b){
 let [x,z]=a,[X,Z]=b,points=[[x,z]]
 while(x!==X){x+=Math.sign(X-x);points.push([x,z])}
 while(z!==Z){z+=Math.sign(Z-z);points.push([x,z])}
 return points
}
const bad=error=>({error})
const contains=(a,b)=>tiles(b).every(i=>inside(a,b.x+i%W,b.z+Math.floor(i/W)))
const touches=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.z<b.z+b.d&&b.z<a.z+a.d&&
 (!a.tiles&&!b.tiles||tiles(b).some(i=>inside(a,b.x+i%W,b.z+Math.floor(i/W))))
export function above(s,b){return s.items.find(a=>a.below===b.id)}
function family(s,b){
 const ids=new Set()
 for(let a=b;a;a=above(s,a))ids.add(a.id)
 return s.items.filter(a=>ids.has(a.id)||ids.has(a.parent))
}
function validate(n,b,prior,op){
 const t=types[b.kind],l=level(b),shell=b.kind==='shell'
 const want=fixedFootprint(b.kind,b.rot)
 if(want){if(b.w!==want[0]||b.d!==want[1])return t.label+'固定占地 '+want[0]+' × '+want[1]+' 格'}
 else if(!t?.min||b.w<t.min[0]||b.d<t.min[1])return '最小尺寸 '+t.min.join(' × ')+' 格'
 if(b.kind==='shell'&&l&&n.items.some(a=>level(a)===l-1&&roofFixture(a.kind)&&touches(a,b)))return '请先移除下层此处的采光窗或钟楼'
 if(b.kind==='tree'&&(b.w!==1||b.d!==1))return '每棵树占一格'
 if(b.kind==='nook'&&(b.w!==1||b.d!==1))return '每处休憩角占一格'
 if(b.kind==='cafe'&&b.counter&&!counterSlot(b))b.counter=false
 if(b.kind==='stair'){
  const path=stairPath(b)
  if(area(b)!==path.length||path.some(([x,z])=>!inside(b,x,z)))return '请重画楼梯'
 }
 if(b.x<0||b.z<0||b.x+b.w>W||b.z+b.d>H)return '请在校园范围内规划'
 if(b.tiles&&!connected(b))return t.label+'必须通过格边相连'
 if(roofFixture(b.kind)){
  const block=n.items.find(a=>a.kind==='shell'&&level(a)===l&&contains(a,b))
  if(!block)return t.label+'需装在顶层楼体内'
  const upper=above(n,block)
  if(upper&&touches(upper,b))return '上方已有楼层，请改放在顶层屋面'
  b.parent=block.id
 }else if(interior(b)){
  const block=n.items.find(a=>a.kind==='shell'&&level(a)===l&&contains(a,b))
  if(!block)return '请完整画在同层楼体内'
  b.parent=block.id
  if(b.kind==='stair'){
   const next=above(n,block)
   if(!next||!contains(next,b))return '上下两层需同时留出 '+area(b)+' 格'
   b.upper=next.id
  }
 }else if(l){
  if(!shell)return '室外设施只能建在地面'
  const base=n.items.find(a=>a.kind==='shell'&&level(a)===l-1&&contains(a,b))
  if(!base||base.id!==(b.below??base.id))return '本层不能超出下层轮廓'
  if(n.items.some(a=>a.below===base.id&&a.id!==b.id))return '请选中已有楼层修改轮廓'
  if(n.items.some(a=>a.parent===base.id&&roofFixture(a.kind)&&touches(a,b)))return '请先移除下层此处的采光窗'
  b.below=base.id
 }else{
  for(const i of cells(b)){
   const [x,z]=xy(i)
   if(!inMap(x,z))return '请在校园范围内规划'
   if(river(x,z))return '河道上只能架桥'
   if(i===gate)return '请留出校门'
   if(n.roads.includes(i))return '先用擦路工具清除道路'
  }
 }
 for(const a of n.items){
  if(a.id===b.id||roofFixture(a.kind)!==roofFixture(b.kind)||interior(a)!==interior(b)||!(spans(a,l)||spans(b,level(a))))continue
  if(touches(a,b))return '与'+types[a.kind].label+'重叠'
 }
 if(shell&&prior){
  if(op.type==='move'){
   if(l)return '请在 1F 移动整栋楼'
   for(const r of family(n,prior))if(r.id!==b.id){r.x+=b.x-prior.x;r.z+=b.z-prior.z}
  }
  for(const r of n.items){
   if((r.parent===b.id||r.upper===b.id||r.below===b.id)&&!contains(b,r))return r.below===b.id?'请先缩小上层轮廓':'请先移开边界上的房间、走廊或楼梯'
  }
 }
 if(b.door){
  const d=b.door
  if(d.u!=null){
   const [dx,dz]=dirs[d.side],x=b.x+d.u,z=b.z+d.v
   if(!inside(b,x,z)||inside(b,x+dx,z+dz))b.door=null
  }else if(b.tiles)b.door=null
  else d.offset=Math.min(d.offset,(d.side%2?b.d:b.w)-1)
 }
}
export const wallKey=p=>p.b<0?p.a+'-'+p.side:edge(p.a,p.b)
const matches=(p,d)=>p.side===d.side&&(d.u==null?p.offset===d.offset:p.u===d.u&&p.v===d.v)
const facade=b=>b.kind==='shell'||room(b.kind)
function setOpening(n,b,op){
 if(!b||!facade(b))return '请选中楼体或房间'
 if(op.mode==='reset'){
  b.door=null;b.openings=[];b.manual=false
  return
 }
 const p=boundary(b).find(p=>matches(p,op.segment))
 if(!p)return '请选择墙段'
 const net=network(n),key=wallKey(p)
 if(op.mode==='door'){
  if(level(b)&&!net.shell[p.b])return '高层外墙不能直接通往室外'
  if(!net.weight[p.b]||!net.weight[p.a])return '门两侧需要可通行的地面'
 }
 // Shared walls have one physical opening, even when edited from opposite sides.
 for(const a of n.items.filter(a=>facade(a)&&level(a)===level(b))){
  const edges=boundary(a)
  const segment=edges.find(t=>wallKey(t)===key)
  if(!segment)continue
  if(net.entries[a.id]&&wallKey(net.entries[a.id])===key){a.manual=true;a.door=null}
  if(a.openings)a.openings=a.openings.filter(d=>!matches(segment,d))
 }
 if(op.mode==='door'){b.manual=true;b.door=null}
 b.openings??=[]
 b.openings.push({side:p.side,u:p.u,v:p.v,type:op.mode})
}
function preserveDetails(b,prior,op){
 if(!prior||!drawable(b.kind)||!['reshape','resize'].includes(op.type))return
 const dx=prior.x-b.x,dz=prior.z-b.z
 const edges=boundary(b)
 const mapPoint=d=>({...d,u:d.u+dx,v:d.v+dz})
 const remap=d=>{
  const original=d.u==null?boundary(prior).find(p=>matches(p,d)):d
  if(!original)return null
  const next=mapPoint(original)
  return edges.some(p=>matches(p,next))?{u:next.u,v:next.v,side:next.side,type:d.type}:null
 }
 if(prior.door)b.door=remap(prior.door)
 if(prior.openings)b.openings=prior.openings.map(remap).filter(Boolean)
 if(prior.custom){
  b.custom={}
  for(const [key,v] of Object.entries(prior.custom)){
   const [x,z]=key.split(',').map(Number)
   if(inside(b,prior.x+x,prior.z+z))b.custom[(x+dx)+','+(z+dz)]=v
  }
 }
}
// Amounts put into service at the last bell. Keep the building and
// furniture pools separate so adding desks cannot hide a floor reduction.
export const canopyPrice=110
const asset=b=>[area(b)*types[b.kind].rate,layout(b).length*70+(b.counter?counterPrice:0)]
const reserve=value=>Math.round(value*35/100)
export function inventory(s){
 return {items:Object.fromEntries(s.items.filter(a=>a.kind!=='tree').map(a=>[a.id,asset(a)])),covers:[...(s.covers||[])]}
}
function retire(used,id,remaining=[0,0]){
 const old=used.items[id]
 if(!old)return 0
 const retained=old.map((v,i)=>Math.min(v,remaining[i]))
 const reduction=([a,b])=>reserve(a+b)
 if(retained[0]+retained[1])used.items[id]=retained
 else delete used.items[id]
 return reduction(old)-reduction(retained)
}
export function property(s){
 const used=s.used??(s.day>1?inventory(s):{items:{},covers:[]})
 const value=s.items.reduce((a,b)=>a+price(b),0)+(s.covers?.length||0)*canopyPrice
 const discount=Object.values(used.items).reduce((a,[b,c])=>a+reserve(b+c),0)+reserve(used.covers.length*canopyPrice)
 return {value,discount,resale:value-discount}
}
// A room may move to a newer building. Validate all floors bottom-up first,
// then restore the original order for capacity, door and route tie breaks.
// This temporary list avoids cloning an entire school once per item on load.
export function restoreItems(s){
 const n={items:[],roads:s.roads},rebuilt=new Map()
 const order=b=>b.kind==='shell'?level(b):Infinity
 for(const source of [...s.items].sort((a,b)=>order(a)-order(b))){
  const b={...source}
  delete b.parent;delete b.below;delete b.upper
  if(validate(n,b,null,{type:'add'}))return null
  n.items.push(b);rebuilt.set(b.id,b)
 }
 return s.items.map(b=>rebuilt.get(b.id))
}
export function edit(s,op){
 const n=structuredClone(s),prior=n.items.find(b=>b.id===op.id)
 n.used??=n.day>1?inventory(n):{items:{},covers:[]}
 let cost=0,selected,discount=0
 if(op.type==='opening'){
  const problem=setOpening(n,prior,op)
  if(problem)return bad(problem)
  selected=prior.id
 }else if(['road','erase','cover','uncover'].includes(op.type)){
  const roads=new Set(n.roads),covers=new Set(n.covers),used=new Set(n.used.covers)
  for(const [x,z] of pathCells(op.a,op.b)){
   if(!inMap(x,z))return bad('路线超出校园')
   const i=index(x,z),p=river(x,z)?360:45
   if(op.type==='road'||op.type==='cover'){
    if(hit(s,x,z))return bad('道路不能穿过建筑或树木')
    if(!roads.has(i)&&i!==gate){cost+=p;roads.add(i)}
    if(op.type==='cover'&&i!==gate&&!covers.has(i)){covers.add(i);cost+=canopyPrice}
   }else{
    if(op.type==='erase'&&roads.delete(i))cost-=p
    if(covers.delete(i)){
     cost-=canopyPrice
     used.delete(i)
    }
   }
  }
  discount+=reserve(n.used.covers.length*canopyPrice)-reserve(used.size*canopyPrice)
  n.roads=[...roads];n.covers=[...covers];n.used.covers=[...used]
 }else if(op.type==='remove'){
  if(!prior)return bad('请先选中设施')
  const removed=new Set(family(n,prior).map(a=>a.id))
  n.items=n.items.filter(b=>{
   if(removed.has(b.id)||removed.has(b.upper)){cost-=price(b);discount+=retire(n.used,b.id);return false}
   return true
  })
 }else{
  const b={...prior,...op.box,id:prior?.id??n.seq++}
  preserveDetails(b,prior,op)
  const problem=validate(n,b,prior,op)
  if(problem)return bad(problem)
  cost=price(b)-(prior?price(prior):0)
  if(prior){discount+=retire(n.used,prior.id,asset(b));Object.assign(prior,b)}
  else n.items.push(b)
  selected=b.id
 }
 cost+=discount
 n.disposal=(n.disposal||0)+discount
 if(cost>0&&cost>s.funds)return bad('还差 '+money(cost-s.funds)+'，试试缩小面积')
 n.funds-=cost
 return {state:n,cost,selected,discount}
}
// Exposed edges work for both internal courtyards and the outer facade.
export const dirs=[[0,-1],[1,0],[0,1],[-1,0]]
export const edge=(a,b)=>Math.min(a,b)*1000000+Math.max(a,b)
export function boundary(b){
 const out=[],mask=b.tiles?new Set(b.tiles):null
 for(const i of cells(b)){
  const [x,z]=xy(i)
  for(const side of [2,0,1,3]){
   const [dx,dz]=dirs[side],X=x+dx,Z=z+dz
   if(X>=b.x&&X<b.x+b.w&&Z>=b.z&&Z<b.z+b.d&&(!mask||mask.has(index(X-b.x,Z-b.z))))continue
   out.push({side,u:x-b.x,v:z-b.z,offset:side%2?z-b.z:x-b.x,x,z,a:i,b:inMap(X,Z)?index(X,Z,level(b)):-1})
  }
 }
 return out
}
export function nearestDoor(b,x,z){
 const dist=p=>Math.hypot(p.x+.5+dirs[p.side][0]*.5-x,p.z+.5+dirs[p.side][1]*.5-z)
 const {side,u,v,offset}=boundary(b).sort((a,b)=>dist(a)-dist(b))[0]
 return {side,u,v,offset}
}
export function network(s){
 const size=N*(1+top(s))
 const roads=new Set(s.roads),shell=new Int32Array(size),rooms=new Int32Array(size),weight=new Float32Array(size)
 for(let i=0;i<N;i++){
  const [x,z]=xy(i)
  weight[i]=!inMap(x,z)?0:roads.has(i)?.55:river(x,z)?0:1.28
 }
 const flights=new Map(),stairs=[],voids=new Set(),halls=new Set(),hedges=new Set(),fences=new Set(),nooks=new Set(),lockers=new Set(),pavilions=new Set(),skylights=new Set()
 const solid=new Set(['tree','hedge','fence','stage','artbooth','astrobooth','booth','bikeshed'])
 for(const b of s.items){
  if(roofFixture(b.kind)){if(b.kind==='skylight')for(const i of cells(b))skylights.add(i);continue}
  for(const i of cells(b)){
   if(b.kind==='shell')shell[i]=b.id
   if(room(b.kind))rooms[i]=b.id
   if(b.kind==='hall')halls.add(i)
   if(b.kind==='nook'){halls.add(i);nooks.add(i)}
   if(b.kind==='locker'){halls.add(i);lockers.add(i)}
   if(b.kind==='hedge')hedges.add(i)
   if(b.kind==='fence')fences.add(i)
   if(b.kind==='arcade'){pavilions.add(i);halls.add(i)}
   if(b.kind==='pavilion'){pavilions.add(i);nooks.add(i)}
   weight[i]=solid.has(b.kind)?0:sportsKinds.includes(b.kind)?1:b.kind==='plaza'?.70:b.kind==='pavilion'?.65:b.kind==='playground'||b.kind==='deck'?.72:b.kind==='sandbox'?.75:b.kind==='planter'?.78:b.kind==='lampsign'?.82:.85
  }
 }
 for(const i of halls)weight[i]=.55
 for(const b of s.items.filter(b=>b.kind==='stair')){
  const [a,c]=flight(b)
  stairs.push([a,c]);flights.set(edge(a,c),profile(b,rise))
  for(const i of cells(b)){
   if(i!==a)weight[i]=0
   if(i+N!==c){weight[i+N]=0;voids.add(i+N)}
  }
 }
 const doors=new Set(),entries={},windows=new Set(),finishes=new Map()
 const walls=s.items.filter(facade).map(b=>[b,boundary(b)])
 for(const [b,edges] of walls){
  for(const p of edges){
   const key=wallKey(p)
   if(b.kind==='shell')windows.add(key)
   const custom=b.openings?.find(d=>matches(p,d))
   if(custom)finishes.set(key,custom.type)
  }
 }
 for(const [key,kind] of finishes){
  if(kind==='window')windows.add(key)
  else windows.delete(key)
  if(kind==='door')doors.add(key)
 }
 for(const [b,edges] of walls){
  if((b.kind==='shell'&&level(b))||b.manual)continue
  let best=null,score=-Infinity
  for(const p of edges.sort((a,b)=>[1,2,0,3][a.side]-[1,2,0,3][b.side])){
   if(b.door&&!matches(p,b.door)||finishes.has(wallKey(p)))continue
   const ok=p.b>=0&&weight[p.b]>0&&weight[p.a]>0
   if(!ok)continue
   const free=!rooms[p.b]&&shell[p.b]===(b.parent||0)
   const rank=(free?10:0)+(!shell[p.b]?2:0)+(!b.parent&&!rooms[p.a]?4:0)+(roads.has(p.b)||halls.has(p.b)?1:0)-Math.abs(p.offset-Math.floor((p.side%2?b.d:b.w)/2))*.08
   if(rank>score){score=rank;best=p}
  }
  entries[b.id]=best
  if(best)doors.add(wallKey(best))
 }
 for(const key of doors)windows.delete(key)
 const {slow}=plan(s),covered=new Set([...(s.covers||[]),...pavilions])
 // Weather changes the route search itself, not only the animation speed.
 if(slow)for(let i=0;i<N;i++)if(!shell[i]&&!covered.has(i))weight[i]*=1+slow
 const adjacency=Array.from({length:size},()=>[])
 for(let i=0;i<size;i++)if(weight[i]){
  for(const j of [i+1,i+W]){
   if(!weight[j]||story(i)!==story(j)||j===i+1&&j%W===0)continue
   if((shell[i]!==shell[j]||rooms[i]!==rooms[j])&&!doors.has(edge(i,j)))continue
   adjacency[i].push(j);adjacency[j].push(i)
  }
 }
 for(const [a,b] of stairs){adjacency[a].push(b);adjacency[b].push(a)}
 const duration=(a,b)=>story(a)===story(b)?(weight[a]+weight[b])/8:flights.get(edge(a,b)).duration
 const cache=new Map()
 function distances(start){
  if(cache.has(start))return cache.get(start)
  const dist=new Float64Array(size).fill(Infinity),prev=new Int32Array(size).fill(-1)
  const q=[[0,start]]
  dist[start]=0
  while(q.length){
   const [d,i]=q[0],tail=q.pop()
   if(q.length){
    let j=0
    while(j*2+1<q.length){
     let k=j*2+1
     if(k+1<q.length&&q[k+1][0]<q[k][0])k++
     if(q[k][0]>=tail[0])break
     q[j]=q[k];j=k
    }
    q[j]=tail
   }
   if(d>dist[i])continue
   for(const a of adjacency[i]){
    const v=d+duration(i,a)*4
    if(v>=dist[a])continue
    dist[a]=v;prev[a]=i
    let k=q.length
    while(k>0&&q[(k-1)>>1][0]>v){q[k]=q[(k-1)>>1];k=(k-1)>>1}
    q[k]=[v,a]
   }
  }
  const res={dist,prev};cache.set(start,res);return res
 }
 const reachable=distances(gate).dist
 function route(from,to){
  const {prev,dist}=distances(from)
  if(!isFinite(dist[to]))return []
  const out=[]
  for(let i=to;i!==-1;i=prev[i])out.push(i)
  return out.reverse()
 }
 const totals={class:0,cafe:0,dorm:0,lab:0,field:0,library:0,office:0,science:0,restroom:0,artroom:0,clinic:0},facilities=[],blocked=[],landmarks=new Set(),decos=new Set()
 const walkableLandmark=new Set(['plaza','pavilion','playground','sandbox','tennis'])
 for(const b of s.items){
  if(decoKinds.includes(b.kind)){
   const ok=b.kind==='bikeshed'
    ?boundary(b).some(p=>p.b>=0&&isFinite(reachable[p.b]))
    :cells(b).some(i=>isFinite(reachable[i]))
   if(ok)decos.add(b.kind)
   else blocked.push(b.id)
   continue
  }
  if(landmarkKinds.includes(b.kind)){
   const ok=walkableLandmark.has(b.kind)
    ?cells(b).some(i=>isFinite(reachable[i]))
    :boundary(b).some(p=>p.b>=0&&isFinite(reachable[p.b]))
   if(ok)landmarks.add(b.kind)
   else if(!sportsKinds.includes(b.kind))blocked.push(b.id)
   if(!sportsKinds.includes(b.kind))continue
  }
  const bucket=sportsKinds.includes(b.kind)?'field':b.kind
  if(!(bucket in totals))continue
  const targets=(sportsKinds.includes(b.kind)?cells(b):layout(b)).filter(i=>isFinite(reachable[i]))
  if(!targets.length){blocked.push(b.id);continue}
  const cap=capacity(b)
  totals[bucket]+=cap
  facilities.push({...b,cap,targets})
 }
 const net={slow,covered,hedges,fences,nooks,lockers,skylights,landmarks,decos,windows,stairs,flights,voids,duration,adjacency,weight,route,distances,rooms,shell,doors,entries,totals,facilities,blocked,reachable}
 net.spots=scenery(s,net)
 return net
}
// Reserve each direction by arrival order. Spread a delay over the approach
// so pupils keep their spacing instead of occupying one point at the landing.
function spaceFlights(stage){
 const pending=[],next=new Map()
 function enqueue(track,start){
  const {path,timeline}=track
  let j=start
  while(j+1<path.length&&story(path[j])===story(path[j+1]))j++
  if(j+1<path.length)pending.push({track,start,j,at:timeline[j]})
 }
 for(const t of stage.tracks)enqueue(t,0)
 let delay=0
 while(pending.length){
  pending.sort((a,b)=>b.at-a.at||b.track.i-a.track.i)
  const {track,start,j,at}=pending.pop(),{path,timeline}=track
  const key=path[j]
  const hold=Math.max(0,(next.get(key)||0)-at)
  next.set(key,at+hold+.39)
  if(hold){
   const span=at-timeline[start]
   for(let k=start;k<timeline.length;k++){
    timeline[k]+=hold*(k>=j?1:(timeline[k]-timeline[start])/span)
   }
   track.arrive+=hold;delay+=hold
   stage.end=Math.max(stage.end,track.arrive)
  }
  enqueue(track,j+1)
 }
 return delay
}
export const schedule=[[periods[0],'早课'],['11:40','午餐'],[periods[1],'午后课'],[periods[2],'下午课'],[periods[3],'拓展课'],['17:30','放学']]
export function schoolDay(s,net){
 const n=s.count,today=plan(s)
 if(net.slow!==today.slow)net=network(s)
 if(!n||net.totals.class<n)return null
 function assign(kind,sources,allowed=null){
  const pool=net.facilities.filter(b=>kind==='field'?sportsKinds.includes(b.kind):b.kind===kind).map(b=>({...b,used:0}))
  return sources.map((src,i)=>{
   if(allowed&&!allowed(i))return null
   let best=null,cost=Infinity
   for(const r of pool)if(r.used<r.cap){
    const dest=r.targets[r.used%r.targets.length],d=net.distances(src).dist[dest]
    if(d<cost){best=r;cost=d}
   }
   if(!best)return null
   return {i:best.targets[best.used++%best.targets.length],id:best.id,cap:best.cap,counter:!!best.counter}
  })
 }
 const dorms=new Map(net.facilities.filter(b=>b.kind==='dorm').map(b=>[b.id,{...b,used:0}]))
 const start=Array.from({length:n},(_,i)=>{
  const dorm=dorms.get(s.beds[i]?.id)
  if(!dorm||dorm.used>=dorm.cap)return gate
  return dorm.targets[dorm.used++%dorm.targets.length]
 })
 const classes=assign('class',start),desk=classes.map(d=>d.i)
 const table=timetable(s,net.totals)
 const sport=new Set(),workshop=new Set()
 const sleep=assign('dorm',desk)
 const sessions=schedule.map(([time,title])=>({time,title,tracks:[],end:0}))
 const stopsByStage=[start]
 let food
 for(const [p,stage] of [0,2,3,4].entries()){
  const rows=table.rows.filter(r=>r.p===p)
  const courses=Array.from({length:n},(_,i)=>{
   const r=rows[Math.floor(i/classSize)]
   return i%classSize<r.seats?r:{...r,subject:'study',assigned:null,venue:null}
  })
  const src=stopsByStage.at(-1)
  const fields=assign('field',src,i=>courses[i].venue==='field')
  const labs=assign('lab',src,i=>courses[i].venue==='lab')
  const targets=desk.map((d,i)=>{
   if(fields[i])sport.add(i)
   if(labs[i])workshop.add(i)
   return fields[i]?.i??labs[i]?.i??d
  })
  const names=[...new Set(courses.map(r=>subjects[r.subject]))]
  const session=sessions[stage]
  session.courses=courses
  session.title=names.length===1?names[0]:names.length<=2?names.join(' / '):'分班上课'
  stopsByStage.push(targets)
  if(!p){
   food=assign('cafe',targets)
   stopsByStage.push(desk.map((d,i)=>food[i]?.i??d))
  }
 }
 const activity=clubs(s,net,stopsByStage.at(-1))
 if(activity){
  stopsByStage.push(activity.destinations)
  sessions.splice(-1,0,{time:'16:50',title:festival(s.day)||'课后社团',tracks:[],names:activity.names,end:0})
 }
 stopsByStage.push(sleep.map(r=>r?.i??gate))
 let steps=0,climbs=0,legs=0,totalTravel=0,uncovered=0,sheltered=0
 const line=[]
 for(let i=0;i<n;i++){
  const stops=stopsByStage.map(list=>list[i])
  for(const [p,stage] of sessions.entries()){
   const path=net.route(stops[p],stops[p+1])
   if(!path.length)throw Error('路线已断开')
   const launch=(i%12)*.115+Math.floor(i/12)*(p===1&&s.shift?1.6:.17)
   const timeline=[launch]
   let exposed=0
   for(let j=1;j<path.length;j++){
    const a=path[j-1],b=path[j]
    timeline.push(timeline.at(-1)+net.duration(a,b))
    // Charge half a grid length to each end of a flat segment.
    if(a<N&&b<N)for(const i of [a,b])if(!net.shell[i]){
     if(net.covered.has(i))sheltered+=1.5
     else exposed+=1.5
    }
    if(story(a)!==story(b)){climbs++;steps+=net.flights.get(edge(a,b)).length/3-1}
   }
   const arrive=timeline.at(-1)
   if(path.length>1){steps+=path.length-1;legs++;totalTravel+=arrive-launch}
   uncovered+=exposed
   const track={i,path,timeline,arrive,launch,exposed}
   stage.tracks.push(track)
   if(p===1&&food[i])line.push({...food[i],track})
   stage.end=Math.max(stage.end,arrive)
  }
 }
 const delay=sessions.reduce((sum,session)=>sum+spaceFlights(session),0)
 totalTravel+=delay
 let meals=0
 const windows=new Map()
 const deadline=(s.shift?21:14)+today.extra
 sessions[1].deadline=deadline
 for(const {track,id,cap,counter} of line.sort((a,b)=>a.track.arrive-b.track.arrive)){
  const rate=Math.max(1,cap/6)*(counter?1.5:1)
  const served=Math.max(track.arrive,windows.get(id)||0)+1/rate
  windows.set(id,served);track.served=served
  if(served<=deadline)meals++
 }
 sessions[1].end=Math.max(sessions[1].end,Math.min(deadline,Math.max(0,...windows.values())))
 for(const stage of sessions)stage.end+=stage.names?3:1.6
 const played=sport.size,work=workshop.size,slept=sleep.filter(Boolean).length
 const distance=Math.round(steps*3/n),travel=totalTravel/n
 const maintenance=Math.round((s.items.reduce((a,b)=>a+price(b),0)*.017+s.roads.length*4+(s.covers?.length||0)*2)/10)*10
 const env=environment(s,net,sessions)
 const event=outcome(s,work,uncovered,sheltered)
 if(festival(s.day)){
  event.festival=festival(s.day)
  event.demand+=(s.day%20?(net.landmarks.has('plaza')?2:0):(played===n?3:0))
 }
 const conditions=experience(env,sessions,sleep,event.focus,net)
 const accounts=financials(s,table,{meals,slept,work,maintenance,travel,played,conditions,event,wait:delay/n,totals:net.totals,landmarks:net.landmarks,decos:net.decos,spots:net.spots})
 const project=judgeProject(s,{...accounts,n,meals,played,work},net)
 if(project)accounts.project=project
 const win=n>=36&&meals===n&&played===n&&slept===n&&accounts.joy>=80
 return {env,sessions,beds:sleep,report:{day:s.day,n,meals,played,slept,work,distance,climbs,walk:Math.round((totalTravel-delay)/n*10)/10,wait:Math.round(delay/n*10)/10,legs,...accounts,travel:Math.round(travel),win}}
}
export function settle(s,day){
 const r=day.report
 if(r.day!==s.day)return
 s.funds+=r.income-r.upkeep;s.joy=r.joy;s.history.push(r);s.day++
 recordProject(s,r)
 s.used=inventory(s);s.disposal=0;delete s.decision;delete s.bonus
 s.count-=r.leaving||0
 s.office={...books(s),opening:s.funds,admitted:0,signing:0}
 for(const key of Object.keys(s.office.plans))if(+key>=Math.ceil(s.count/classSize))delete s.office.plans[key]
 s.beds=day.beds.slice(0,s.count).map(b=>b?{id:b.id}:null)
}

// A temporary example uses the same construction rules and budget as a new school.
export function example(){
 let s=fresh()
 const build=box=>{
  const r=edit(s,{type:'add',box})
  if(r.error)throw Error(r.error)
  s=r.state
 }
 for(let l=0;l<3;l++){
  const points=cells({x:8,z:15,w:11,d:l===2?7:8}).map(xy).filter(([x,z])=>x<15||z>=18)
  build(shape(points,l))
  const seats=cells({x:9,z:16,w:4,d:3}).map(xy).filter(([x,z])=>z>16||x<11)
  build({...shape(seats,l,['cafe','class','dorm'][l]),manual:true,openings:[
   {u:1,v:2,side:2,type:'door'},{u:3,v:2,side:1,type:'door'},
   {u:2,v:1,side:0,type:'window'},{u:3,v:1,side:0,type:'window'}]})
  build(shape([[12,19],[12,20],[13,20],[14,20],[15,20],[15,19],[15,18]],l,'hall'))
  if(l===1)build(stairsAt(9,21,0,'corner',0,true))
  if(l===2)build(stairsAt(16,18,1,'return',0))
 }
 build({kind:'field',x:21,z:17,w:6,d:8})
 build({kind:'lab',x:13,z:16,w:2,d:3,level:1})
 for(const [x,z] of [[15,16],[18,16],[6,18],[9,24],[18,24]])build({kind:'tree',x,z,w:1,d:1})
 for(const [a,b] of [[[3,35],[13,23]],[[13,23],[20,22]]])s=edit(s,{type:'road',a,b}).state
 for(const id of ['ye','zhou'])s=manage(s,null,{type:'hire',id}).state
 return {...s,name:'三层示例',count:12}
}
