import assert from 'node:assert/strict'
import {fresh,sites,ids,locked,recruit,stats,startDay,tomorrow,flow,tick,openWindow,route,points,jobs} from '../../legacy/venture.js'
for(const a in points)for(const b in points){
 const r=route(a,b)
 assert.equal(r[0],points[a]);assert.equal(r.at(-1),points[b])
 for(let i=1;i<r.length;i++){
  const [x,z]=r[i-1],[X,Z]=r[i]
  assert(x===X||z===Z)
  if((x<200)!==(X<200))assert([122,166,207].includes(z))
 }
}
function simulate(s,extra=false){
 assert(startDay(s))
 for(let p=0;p<6;p++){
  assert.equal(s.active.phase,p)
  const f=flow(s)
  if(p===1&&extra){assert(openWindow(s));assert(!openWindow(s))}
  for(let i=0;i<5000;i++){
   if(tick(s,f,1/30))break
  }
 }
 assert(s.report);const r=s.report
 console.log(r.day,r.count,s.built.join(','),s.funds,r.meals,r.slept,r.played,r.work,s.joy)
 assert(!startDay(s));tomorrow(s);return r
}
const s=fresh()
assert(!startDay(s));assert(!recruit(s))
for(let i=0;i<11;i++){
 for(const id of ids){
  if(locked(s,id))continue
  s.built.push(id);s.funds-=sites[id].cost
  while(recruit(s)){}
 }
 while(recruit(s)){}
 assert(s.funds>=0)
 if(i>6)s.shift=true
 simulate(s,i>6)
}
assert(s.won);assert.equal(stats(s).seats,72)
assert.equal(jobs(s,0)[0],'dorm');assert.equal(jobs(s,71)[0],'south')
s.shift=false
assert(simulate(s).meals<72)
const b=fresh()
b.built=['five'];recruit(b)
assert.equal(simulate(b).meals,0);assert(b.funds>56)
console.log('Pass')
const {pledge,grantCost}=await import('../../legacy/venture.js')
for(const id of ids.slice(1)){
 const v=fresh()
 v.built=ids.filter(k=>k!==id&&sites[k].need!==id)
 v.funds=grantCost(id)
 v.count=24
 assert(pledge(v,id));assert.equal(v.funds,0);assert(locked(v,id))
 assert(pledge(v,id));assert.equal(v.funds,grantCost(id));assert(!v.project)
 assert(pledge(v,id))
 assert.equal(jobs(v,0)[5],id)
 const r=simulate(v)
 assert.equal(r.project,id);assert(v.built.includes(id));assert(!v.project)
 assert.equal(r.work,id==='hall'?0:12)
}
console.log('All joint projects OK')
// Feet of all 72 pupils remain on the correct side of solid walls.
// Sweep every class rotation, including the three crossing choices.
const {trip}=await import('../../legacy/venture.js')
const blocks=[[37,154,94,168],[45,168,86,177],[34,11,103,25],[63,25,73,59],[16,59,94,119],[142,77,193,98],[147,98,183,101],[112,129,133,199],[141,129,194,149],[141,178,194,198],[102,227,162,266],[162,215,183,266],[183,209,194,266]]
const crossings=new Set()
for(let day=1;day<=6;day++){
 const state={...fresh(),day,built:ids,count:72,residents:day%2?72:0}
 for(let i=0;i<72;i++)for(let phase=0;phase<6;phase++){
  const {path}=trip(state,i,phase)
  for(let j=1;j<path.length;j++){
   const [x,z]=path[j-1],[X,Z]=path[j],n=Math.ceil(Math.hypot(x-X,z-Z)*2)
   for(let step=0;step<=n;step++){
    const u=x+(X-x)*step/n,v=z+(Z-z)*step/n
    if(u>=200&&u<=210){
     const bridge=[122,166,207].find(b=>Math.abs(v-b)<4)
     assert(bridge);crossings.add(bridge)
    }
    for(const [a,b,c,d] of blocks)if(u>a&&u<c&&v>b&&v<d)throw new Error('wall '+[i,phase,u,v,a,b,c,d])
   }
  }
 }
}
assert.equal(crossings.size,3)
console.log('All three bridges in use. No route crosses checked building interiors.')
