import {decide} from '../../src/game/calendar.js'
import assert from 'node:assert/strict'
import {price,fresh,edit,network,schoolDay,settle,gate,index,river,xy,layout,edge} from '../../src/game/architect.js'
let s=fresh()
const apply=op=>{
 const r=edit(s,op)
 assert.ok(!r.error,r.error)
 s=r.state
 return r.selected
}
const add=(kind,x,z,w,d)=>apply({type:'add',box:{kind,x,z,w,d}})
const get=id=>s.items.find(a=>a.id===id)
const shell=add('shell',7,15,12,10)
const room=add('class',8,16,5,3)
const cafe=add('cafe',13,19,4,3)
const dorm=add('dorm',8,20,4,3)
const field=add('field',37,17,8,9)
assert.equal(network(s).totals.field,0)
assert.equal(network(s).totals.class,20)
assert.ok(edit(s,{type:'resize',id:shell,box:{w:3,d:3}}).error)
assert.ok(edit(s,{type:'move',id:shell,box:{x:32,z:12}}).error)
assert.ok(edit(s,{type:'add',box:{kind:'class',x:8,z:16,w:3,d:3}}).error)
assert.ok(edit(s,{type:'add',box:{kind:'shell',x:0,z:0,w:18,d:14}}).error)
assert.ok(edit(s,{type:'road',a:[12,14],b:[12,16]}).error)
s.count=16
function run(){
 const net=network(s)
 const day=schoolDay(s,net)
 for(const {tracks} of day.sessions)for(const {path} of tracks){
  assert.ok(path.length)
  for(const [j,i] of path.entries()){
   if(river(...xy(i)))assert.ok(s.roads.includes(i))
   if(j){
    const p=path[j-1]
    assert.ok(net.adjacency[p].includes(i))
    if(net.rooms[p]!==net.rooms[i]||net.shell[p]!==net.shell[i])assert.ok(net.doors.has(edge(p,i)))
   }
  }
 }
 return day
}
const isolated=run()
assert.equal(isolated.report.played,0)
const bridge={type:'road',a:[29,23],b:[36,23]}
apply(bridge)
const linked=run()
assert.equal(linked.report.played,16)
assert.ok(linked.sessions[3].tracks.every(t=>t.path.includes(index(34,23))))
apply({type:'update',id:shell,box:{door:{side:0,offset:0}}})
const changed=run()
assert.notDeepEqual(linked.sessions[0].tracks[0].path,changed.sessions[0].tracks[0].path)
apply({type:'move',id:shell,box:{x:16,z:18}})
assert.equal(get(room).x,17);assert.equal(get(dorm).z,23)
const moved=run()
assert.notEqual(moved.report.distance,changed.report.distance)
console.log('Distance / m',...[isolated,linked,changed,moved].map(d=>d.report.distance))
const depreciation=s.items.reduce((sum,b)=>sum+Math.round(price(b)*.35),0)
settle(s,moved)
let balance=s.funds;settle(s,moved);assert.equal(s.funds,balance)
assert.equal(s.day,2)
const tomorrow=run()
assert.equal(tomorrow.sessions[0].tracks[0].path[0],moved.sessions[5].tracks[0].path.at(-1))
apply({type:'resize',id:dorm,box:{w:2,d:2}})
assert.equal(run().sessions[0].tracks.filter(t=>t.path[0]!==gate).length,4)
apply({type:'update',id:room,box:{custom:{'1,1':false}}})
assert.equal(layout(get(room)).length,9)
apply({type:'resize',id:room,box:{d:2}})
assert.equal(schoolDay(s,network(s)),null)
apply({...bridge,type:'erase'})
assert.equal(network(s).totals.field,0)
for(const id of [field,shell])apply({type:'remove',id})
assert.equal(s.items.length,0)
assert.equal(s.disposal,depreciation)
assert.equal(s.funds,80000+moved.report.income-moved.report.upkeep-depreciation)
s=fresh()
const hall=add('shell',7,19,16,13)
add('class',8,20,6,4);add('dorm',8,26,6,4);add('cafe',15,20,6,4);add('field',10,33,7,8)
s.count=36
// Sustained satisfaction now requires teachers as well as a working layout.
s.office.fee=400
s.office.staff=['ye','zhou','lin','shen','gao','wu','qin','lu','tang']
for(let i=0;i<4;i++){
 if(s.day===2)s=decide(s,'coat').state
 const d=run();settle(s,d)
}
assert.ok(s.history.at(-1).win)
console.log('36 students',s.history.at(-1))
add('class',15,26,6,4)
s.count=72
const peak=run()
assert.equal(peak.sessions[1].tracks.length,72)
assert.equal(peak.report.slept,36)
assert.ok(peak.report.meals<=54)
console.log('Peak check OK')
