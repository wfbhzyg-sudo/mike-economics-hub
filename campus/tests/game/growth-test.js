import test from 'node:test'
import assert from 'node:assert/strict'
import {network,schoolDay,settle,example,edit,fresh,index,gate} from '../../src/game/architect.js'
import {showcaseExample} from '../../src/game/nebs.js'
import {progress,assess,catalog,festival} from '../../src/game/growth.js'
import {outside,student,strolls} from '../../src/game/students.js'
import {readArchive,archive} from '../../src/game/archive.js'
import {transition} from '../../server/rules.js'

function build(rows){
 let s={...fresh(),funds:500000}
 for(const [kind,x,z,w=1,d=1] of rows){
  const r=edit(s,{type:'add',box:{kind,x,z,w,d,level:0}})
  assert.ok(r.state,r.error);s=r.state
 }
 return s
}
const shell=['shell',4,10,6,5]
const fixtures={
 c4:[['court',3,18,4,6],['tennis',7,18,4,6],['stage',5,24,3,2]],
 c9:[shell,['artroom',4,12,3,2],['lab',7,12,3,2],['artbooth',4,15,2,1]],
 c10:[shell,['clinic',4,12,3,2],['restroom',7,12,3,2],['field',6,15,5,4]]
}
for(const {id,name,award} of catalog)test(id+' '+name+' · discovery and repeat',()=>{
 const s=fixtures[id]?build(fixtures[id]):showcaseExample(),net=network(s)
 assert.ok(net.spots.all[id])
 assert.ok(progress(s,net).some(p=>p.award===award&&p.id===id))
 assert.equal(progress(s,net).length,0)
 let removed=s,n=net
 // A long avenue or two classrooms can still qualify after losing one tile.
 while(n.spots.all[id]){
  removed=edit(removed,{type:'remove',id:n.spots.all[id][0]}).state
  n=network(removed)
 }
 assert.ok(!n.spots.all[id])
 assert.ok(removed.combos.includes(id))
 assert.ok(!progress(removed,n).some(p=>p.id===id))
})
test('real adjacency, blocked rooms, isolated bridges, level and bonus caps',()=>{
 const s=showcaseExample(),net=network(s)
 assert.deepEqual(net.blocked,[])
 const day=schoolDay(s,net),r=day.report
 assert.equal(r.mood.combo,4);assert.equal(net.spots.demand,3)
 assert.equal(r.mood.clock,2)
 assert.equal(Object.values(r.mood).reduce((a,b)=>a+b,0),r.joy-r.previousJoy)
 assert.equal(r.revenue.club,340)
 const alone=build([shell,['library',4,11,3,2],['skylight',8,11]])
 assert.ok(!network(alone).spots.all.c12)
 alone.items[2].x=5;alone.items[0].manual=true
 assert.ok(!network(alone).spots.all.c12)
 const far=build([['plaza',5,10,3,3],['artbooth',8,11,2,1],['astrobooth',13,11,2,1]])
 assert.ok(!network(far).spots.all.c3)
 const bridge=build([['deck',32,20],['planter',32,21]])
 bridge.roads=[index(32,19),index(33,19)]
 assert.ok(!network(bridge).spots.all.c2)
})
test('server grants, undo and settlement match client, survive reload without repeats',()=>{
 let game={state:fresh(),trail:[]}
 const send=action=>{game=transition({...game,action})}
 const add=(kind,x,z,w,d)=>send({type:'edit',op:{type:'add',box:{kind,x,z,w,d}}})
 add(...shell)
 assert.equal(game.state.funds,80000-30*260+2000)
 send({type:'undo'});assert.deepEqual(game.state,fresh())
 add(...shell);add('class',4,10,3,3);add('cafe',7,10,3,3)
 add('field',13,10,5,5)
 send({type:'edit',op:{type:'update',id:1,box:{pitched:true}}})
 send({type:'office',op:{type:'admit',count:12}})
 assert.equal(game.state.bonus,5000)
 const preview=schoolDay(game.state,network(game.state)).report
 assert.equal(preview.cash.opening+preview.cash.bonus-preview.cash.construction+preview.income-preview.upkeep,preview.cash.closing)
 send({type:'settle',day:1})
 assert.deepEqual(game.state.grants,['g1','g2','g3','g4','g5'])
 assert.equal(game.state.funds,preview.cash.closing+10000)
 assert.equal(game.state.bonus,10000)
 const old=readArchive(archive(game.state));assert.deepEqual(progress(old,network(old)),[])
})
test('72 identities, activities, no teleporting between sessions or in idle paths',()=>{
 assert.equal(new Set(Array.from({length:72},(_,i)=>student(i).name)).size,72)
 const s=showcaseExample(),net=network(s)
 const stages=schoolDay(s,net).sessions
 assert.equal(stages.at(-2).time,'16:50')
 assert.ok(new Set(stages.at(-2).names.filter(Boolean)).size>=5)
 for(const [i,a] of stages.entries())for(const t of a.tracks){
  if(i)assert.equal(t.path[0],stages[i-1].tracks[t.i].path.at(-1))
  for(let j=1;j<t.path.length;j++)assert.ok(net.adjacency[t.path[j-1]].includes(t.path[j]))
 }
 for(const path of strolls(s,net))if(path.length>1)path.forEach((i,j)=>assert.ok(net.adjacency[i].includes(path[(j+1)%path.length])))
 assert.ok(outside(net,gate,2));assert.ok(!outside(net,gate,0))
 assert.ok(!outside(net,index(6,2),2));assert.ok(!outside(net,[...net.covered][0],1))
})
test('stars need settled days, consecutive retention and completed weeks',()=>{
 const s={...fresh(),count:60,combos:catalog.slice(0,6).map(b=>b.id)}
 for(let i=1;i<=11;i++){
  s.day=i+1;s.history.push({day:i,cash:{},quality:90,joy:90,n:60,leaving:i===1?1:0,meals:60,slept:60,played:60,income:10,upkeep:5})
  assess(s)
  assert.equal(s.stars||0,i<5?0:i===5?1:i<11?2:3)
 }
 assert.deepEqual(s.honors,[5,6,11])
 assert.equal(festival(30),festival(10));assert.notEqual(festival(10),festival(20))
 for(const day of [10,20]){
  const x=showcaseExample();x.day=day
  const r=schoolDay(x,network(x)).report
  assert.equal(r.event.festival,festival(day));assert.equal(r.revenue.club,680)
 }
})
test('a legacy campus opens without cash changes, then earns only new milestones and can reach three stars',()=>{
 const s=showcaseExample();s.count=60
 const start=s.funds,estimate=schoolDay(s,network(s)).report
 let game={state:s,trail:[]}
 for(let day=1;day<=10;day++){
  game=transition({...game,action:{type:'settle',day}})
  if(day===1)assert.equal(game.state.funds,start+estimate.income-estimate.upkeep+10000)
 }
 assert.deepEqual(game.state.honors,[5,6,10])
 assert.equal(game.state.stars,3)
 assert.equal(game.state.combos.length,9)
 const file=readArchive(archive(game.state))
 assert.deepEqual(file.history,JSON.parse(JSON.stringify(game.state.history)))
 assert.equal(file.funds,game.state.funds)
})
test('temporary imports strip unknown relations, reject malformed input and preserve legacy layout',()=>{
 const x=example()
 settle(x,schoolDay(x,network(x)))
 const old=readArchive(archive(x))
 assert.equal(old.funds,x.funds);assert.deepEqual(old.items,x.items)
 const s=showcaseExample(),json=archive(s)
 assert.deepEqual(readArchive(json).items,s.items)
 assert.throws(()=>readArchive('{'))
 assert.throws(()=>readArchive(json.replace(s.name,'<img>')))
 s.items[0].tiles=[-1]
 assert.throws(()=>readArchive(archive(s)))
})
