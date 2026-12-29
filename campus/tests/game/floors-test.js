import assert from 'node:assert/strict'
import {price,area,edit,fresh,shape,above,level,top,story,flight,network,schoolDay,settle,gate,xy,index,cells,hit,nearestDoor,edge} from '../../src/game/architect.js'
let s=fresh()
function apply(op){
 const result=edit(s,op)
 assert.ok(!result.error,result.error)
 s=result.state
 return s.items.find(b=>b.id===result.selected)
}
const add=box=>apply({type:'add',box})
const rect=(kind,x,z,w,d,level=0)=>({kind,x,z,w,d,level})
const reject=box=>assert.ok(edit(s,{type:'add',box}).error)
const slab=l=>shape(cells(rect('shell',8,15,11,8)).map(xy).filter(([x,z])=>x<15||z>=18),l)
reject(shape([[4,5],[4,6],[6,5],[6,6]],0))
const base=add(slab(0))
assert.equal(area(base),76)
assert.equal(hit(s,16,16),undefined)
assert.equal(nearestDoor(base,14.95,16.5).side,1)
reject(rect('class',14,15,2,2))
reject(rect('shell',12,15,6,3,1))
const second=add(slab(1))
const third=add(shape(cells(base).map(xy).filter(([x,z])=>z<22),2))
assert.equal(above(s,second).id,third.id)
add(rect('class',9,16,4,3,1))
add(rect('cafe',9,16,4,3))
add(rect('dorm',9,16,4,3,2))
for(let l=0;l<3;l++)add(rect('hall',9,20,6,1,l))
reject(rect('stair',9,18,1,3))
reject(rect('stair',9,20,3,1))
reject(rect('stair',9,19,3,1,2))
assert.equal(network(s).totals.class,0)
const one=add(rect('stair',9,19,3,1))
reject(rect('class',10,18,2,2,1))
assert.equal(network(s).totals.class,16)
assert.equal(network(s).totals.dorm,0)
const two=add(rect('stair',12,19,3,1,1))
assert.equal(network(s).totals.dorm,16)
s.count=12
function day(){
 const net=network(s),out=schoolDay(s,net)
 let climbs=0
 const steps=new Set(net.stairs.map(([a,b])=>edge(a,b)))
 for(const [i,list] of out.sessions.entries())for(const track of list.tracks){
  const {timeline,path}=track
  if(i)assert.equal(path[0],out.sessions[i-1].tracks[track.i].path.at(-1))
  for(let j=1;j<path.length;j++){
   const a=path[j-1],b=path[j]
   assert.ok(net.adjacency[a].includes(b))
   if(story(a)!==story(b)){
    assert.ok(steps.has(edge(a,b)))
    assert.ok(timeline[j]-timeline[j-1]>2)
    climbs++
   }
  }
 }
 assert.equal(out.report.climbs,climbs)
 return out
}
let d=day()
console.log(d.report)
assert.equal(d.report.climbs,48)
assert.equal(d.report.meals,12)
const depreciation=s.items.reduce((sum,b)=>sum+Math.round(price(b)*.35),0)
settle(s,d)
assert.equal(story(day().sessions[0].tracks[0].path[0]),2)
assert.ok(edit(s,{type:'reshape',id:base.id,box:rect('shell',8,15,7,8)}).error)
apply({type:'move',id:base.id,box:{x:15,z:16}})
assert.equal(hit(s,16,17,2).kind,'dorm')
assert.equal(day().report.climbs,48)
apply({type:'remove',id:one.id})
assert.equal(network(s).totals.class,0)
assert.equal(schoolDay(s,network(s)),null)
add({...rect('stair',16,20,3,1),reverse:true})
assert.equal(day().report.climbs,48)
apply({type:'remove',id:third.id})
assert.equal(top(s),1)
assert.equal(network(s).stairs.length,1)
assert.ok(!s.items.some(b=>b.id===two.id))
apply({type:'remove',id:base.id})
assert.equal(s.items.length,0)
assert.equal(s.disposal,depreciation)
assert.equal(s.funds,80000+d.report.income-d.report.upkeep-depreciation)
console.log('Three floors, lost access, staircase reversal, boarding and refunds passed')
