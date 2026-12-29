// Gameplay indices, not physical units. Static fields belong to one navigation
// graph. The timetable and movement overlay are rebuilt for each simulated day.
import {W,N,xy,level,cells,dirs,boundary,wallKey,edge,room,layout,inMap} from './architect.js'

const clamp=x=>Math.min(100,Math.max(0,Math.round(x)))
const mean=(ids,f)=>ids.length?Math.round(ids.reduce((v,i)=>v+f(i),0)/ids.length):0
function neighbor(i,side){
 const [x,z]=xy(i),[dx,dz]=dirs[side]
 return inMap(x+dx,z+dz)?i+dx+W*dz:-1
}

function sunlight(s,net){
 const {shell,rooms,windows}=net,light=new Uint8Array(shell.length),energy=new Float32Array(shell.length)
 const glazing=new Map()
 for(const b of s.items.filter(b=>room(b.kind))){
  const edges=boundary(b).filter(p=>windows.has(wallKey(p)))
  glazing.set(b.id,{outer:edges.filter(p=>!shell[p.b]).length,inner:edges.filter(p=>shell[p.b]).length})
 }
 // Only a true external face emits light. A building across a narrow gap
 // shades it on this floor. Propagate through open space and glazed partitions.
 const queue=[]
 for(const b of s.items.filter(b=>b.kind==='shell'))for(const p of boundary(b)){
  if(shell[p.b]||!windows.has(wallKey(p)))continue
  let power=100,j=p.b
  for(let d=1;j>=0&&d<=3;d++){
   j=neighbor(j,p.side)
   if(shell[j]){power=25+d*16;break}
  }
  queue.push([p.a,power])
 }
 // Overhead skylights inject direct natural daylight into top-floor rooms & deep corridors.
 for(const i of net.skylights||[])if(shell[i])queue.push([i,92])
 // Contributions from different windows add, but the same window reaches
 // a tile only along its strongest path, even around a hole in a room.
 for(const [start,power] of queue){
  const best=new Map([[start,power]]),front=[start]
  for(let k=0;k<front.length;k++){
   const a=front[k],v=best.get(a)
   for(let side=0;side<4;side++){
    const b=neighbor(a,side)
    if(b<0||shell[a]!==shell[b])continue
    const same=rooms[a]===rooms[b]
    if(!same&&!windows.has(edge(a,b)))continue
    const next=v*(same?.55:.38)
    if(next<4||next<=(best.get(b)||0))continue
    best.set(b,next);front.push(b)
   }
  }
  for(const [i,v] of best)energy[i]+=v
 }
 for(let i=0;i<shell.length;i++)if(shell[i])light[i]=clamp(16+84*(1-Math.exp(-energy[i]/105)))
 return {light,glazing}
}

const loudness={field:95,cafe:85,lab:75,court:72,stair:56,tennis:52,playground:42,artroom:40,science:36}
function sound(s,net){
 const {shell,rooms,doors,windows}=net,size=shell.length
 const noise=new Uint16Array(size),source=new Int32Array(size),loudest=new Uint8Array(size)
 // One contribution per facility, regardless of footprint. Bucket propagation
 // accounts for detours through openings and transmission through floor slabs.
 const gain=new Uint8Array(size)
 for(const item of s.items){
  const power=loudness[item.kind]
  if(!power)continue
  const origin=cells(item)
  if(item.kind==='stair')origin.push(...cells(item,level(item)+1))
  const bins=Array.from({length:power+1},()=>[]),used=[]
  function push(i,v){
   if(v<=0||v<=gain[i])return
   if(!gain[i])used.push(i)
   gain[i]=v;bins[v].push(i)
  }
  for(const i of origin)push(i,power)
  for(let v=power;v>0;v--)for(const i of bins[v]){
   if(gain[i]!==v)continue
   for(let side=0;side<4;side++){
    const j=neighbor(i,side)
    if(j<0)continue
    const key=edge(i,j)
    const wall=shell[i]!==shell[j]||rooms[i]!==rooms[j]
    const damp=(net.hedges?.has(j)?16:0)+(net.fences?.has(j)?8:0)
    push(j,v-10-damp-(wall?(doors.has(key)?3:windows.has(key)?9:21):0))
   }
   if(i>=N)push(i-N,v-37)
   if(i+N<size)push(i+N,v-37)
  }
  for(const i of used){
   const value=gain[i];gain[i]=0
   // Workshop/science/art noise affects its neighbours, not its own practical class.
   if((item.kind==='lab'||item.kind==='science'||item.kind==='artroom')&&rooms[i]===item.id)continue
   noise[i]+=value
   if(value>loudest[i]||value===loudest[i]&&item.id<source[i]){source[i]=item.id;loudest[i]=value}
  }
 }
 for(let i=0;i<size;i++)noise[i]=clamp(loudest[i]+.24*(noise[i]-loudest[i]))
 return {noise,source,loudest}
}

const cache=new WeakMap()
function base(s,net){
 if(!cache.has(net))cache.set(net,{...sunlight(s,net),...sound(s,net)})
 return cache.get(net)
}
function traffic(sessions,size){
 const flow=new Uint8Array(size)
 for(const session of sessions){
  const arrivals=new Map()
  for(const {path,timeline} of session.tracks){
   if(path.length<2)continue
   for(const [k,i] of path.entries()){
    if(!arrivals.has(i))arrivals.set(i,[])
    arrivals.get(i).push(timeline[k])
   }
  }
  for(const [i,times] of arrivals){
   times.sort((a,b)=>a-b)
   for(let l=0,r=0;r<times.length;r++){
    while(times[r]-times[l]>=2)l++
    flow[i]=Math.max(flow[i],r-l+1)
   }
  }
 }
 return flow
}

export function environment(s,net,sessions=[]){
 const {light,glazing,noise:ambient,source,loudest}=base(s,net),size=light.length
 const flow=traffic(sessions,size),noise=ambient.slice(),efficiency=new Uint8Array(size)
 const byRoom=new Map(),dominant=source.slice()
 for(let i=0;i<size;i++){
  if(!net.shell[i])continue
  let rush=flow[i],quietLocker=!!net.lockers?.has(i)
  for(let side=0;side<4;side++){
   const j=neighbor(i,side)
   if(j<0)continue
   if(net.lockers?.has(j))quietLocker=true
   const open=net.rooms[i]===net.rooms[j]||net.doors.has(edge(i,j))
   rush=Math.max(rush,flow[j]*(open?.8:.32))
  }
  const hum=Math.min(45,Math.max(0,rush-3)*2.3)*(quietLocker?.55:1)
  if(hum>loudest[i])dominant[i]=-1
  noise[i]=clamp(noise[i]+hum)
  efficiency[i]=clamp(100-.31*(100-light[i])-.34*noise[i])
 }
 for(const b of s.items.filter(b=>room(b.kind))){
  let ids=layout(b)
  if(!ids.length)ids=cells(b)
  const strengths=new Map()
  for(const i of ids)if(dominant[i])strengths.set(dominant[i],(strengths.get(dominant[i])||0)+noise[i])
  const main=[...strengths].sort((a,b)=>b[1]-a[1])[0]?.[0]
  byRoom.set(b.id,{...glazing.get(b.id),light:mean(ids,i=>light[i]),noise:mean(ids,i=>noise[i]),
   efficiency:mean(ids,i=>efficiency[i]),peak:Math.max(...cells(b).map(i=>flow[i])),
   source:main===-1?'flow':s.items.find(a=>a.id===main)?.kind})
 }
 const academic=new Set(s.items.filter(b=>['class','lab','library','science','artroom'].includes(b.kind)).map(b=>b.id))
 return {light,noise,flow,efficiency,byRoom,academic}
}

export function experience(env,sessions,sleep,focus=0,net=null){
 const indoor=[],taught=[],fatigue=[],beds=sleep.filter(Boolean).map(b=>b.i)
 const nooks=net?.nooks
 const nookFloors=new Set()
 if(nooks?.size)for(const i of nooks)if(isFinite(net.reachable[i]))nookFloors.add(Math.floor(i/N))
 let libBonus=0
 if(net?.totals?.library){
  const libs=net.facilities.filter(b=>b.kind==='library')
  const avgNoise=libs.length?libs.reduce((sum,b)=>sum+(env.byRoom.get(b.id)?.noise||0),0)/libs.length:0
  const n=Math.max(1,sleep.length)
  libBonus=Math.min(6,Math.round(Math.min(1,net.totals.library/n)*6*Math.max(.35,1-avgNoise/120)))
 }
 const clinicRelief=net?.totals?.clinic?2:0
 const bikeRelief=net?.decos?.has('bikeshed')?1:0
 for(const stage of sessions)if(stage.courses)for(const t of stage.tracks){
  const i=t.path.at(-1),course=stage.courses[t.i]
  if(course.venue!=='field')indoor.push(i)
  // Only travel to this lesson, including time reserved on the stairs.
  const rested=nooks?.size&&(t.path.some(c=>nooks.has(c))||nookFloors.has(Math.floor(i/N)))
  const rawCost=Math.min(12,Math.max(0,Math.round(t.arrive-t.launch-6)))
  const cost=Math.max(0,rawCost-(rested?3:0)-clinicRelief-bikeRelief-(net?.spots?.quiet.has(Math.floor(i/N))?1:0))
  const boost=course.venue!=='field'&&libBonus?libBonus:0
  t.efficiency=clamp((course.venue==='field'?100:env.efficiency[i]+(net?.spots?.efficiency||0))+boost-cost+focus)
  if(course.assigned){taught.push(t.efficiency);fatigue.push(cost)}
 }
 return {light:indoor.length?mean(indoor,i=>env.light[i]):null,
  noise:mean(indoor,i=>env.noise[i]),bedNoise:mean(beds,i=>env.noise[i]),
  efficiency:mean(taught,v=>v),fatigue:mean(fatigue,v=>v),peak:env.flow.reduce((a,b)=>Math.max(a,b),0),libBonus}
}
