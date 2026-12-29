import assert from 'node:assert/strict'
import test from 'node:test'
import {fresh,edit,network,example} from '../../src/game/architect.js'
import {applications,openings,manage} from '../../src/game/management.js'
import {targets,assess} from '../../src/game/growth.js'
import {readArchive,archive,restoreState} from '../../src/game/archive.js'
import {transition} from '../../server/rules.js'

function build(...rows){
 let s={...fresh(),funds:5e5}
 for(const [kind,x,z,w,d,extra] of rows){
  const r=edit(s,{type:'add',box:{kind,x,z,w,d,level:0,...extra}})
  assert.ok(r.state,r.error);s=r.state
 }
 return s
}
test('a classroom moved into a later building survives export and keeps its original priority',()=>{
 const s=build(['shell',4,10,6,5],['class',5,11,3,3],['shell',14,10,6,5])
 const moved=edit(s,{type:'move',id:2,box:{x:15,z:11}}).state
 moved.seq=25
 const copy=readArchive(archive(moved))
 assert.deepEqual(copy.items,moved.items)
 assert.equal(copy.items[1].parent,3)
 assert.equal(copy.seq,25)
 assert.deepEqual(network(copy).totals,network(moved).totals)
 assert.throws(()=>readArchive(archive({...moved,items:moved.items.slice(0,2)})))
})
test('sealed facilities never increase enrollment and reopening restores the quote',()=>{
 for(const [kind,w,d,bonus] of [['stage',3,2,2],['bikeshed',2,1,1]]){
  const s=build(['shell',4,10,8,6],['class',5,11,6,4],[kind,18,20,w,d],
   ['fence',17,20,1,d],['fence',18+w,20,1,d],['fence',17,19,w+2,1],['fence',17,20+d,w+2,1])
  const graph=network(s)
  assert.ok(graph.blocked.includes(3))
  assert.ok(graph.totals.class>=18)
  s.appeal=12 // a stale, cached quote is never authoritative
  assert.equal(applications(s),16)
  assert.equal(openings(s,graph.totals.class,graph),16)
  const op={type:'admit',count:17},action={type:'office',op}
  assert.ok(manage(s,graph.totals,op,graph).error)
  assert.throws(()=>transition({state:s,trail:[],action}))
  const opened=edit(s,{type:'remove',id:7}).state
  assert.equal(applications(opened),16+bonus)
  assert.equal(transition({state:opened,trail:[],action}).state.count,17)
 }
 const blank=build(['shell',4,10,6,5],['artroom',5,11,2,2,{custom:{'0,1':false,'1,1':false}}])
 assert.equal(network(blank).totals.artroom,0)
 assert.equal(applications(blank),16)
})
test('live star targets use enrolled pupils, exclude transfers and never dereference an absent report',()=>{
 const s={...fresh(),count:12}
 assert.equal(targets(s)[0][0][1],true)
 assert.equal(targets(s)[1][1][1],false)
 s.day=6;s.count=11
 s.history=Array.from({length:5},(_,i)=>({day:i+1,n:12,joy:80,income:6000,upkeep:5000,cash:{},leaving:i===4?1:0}))
 assert.equal(assess(s),false)
 s.count=12;assert.equal(assess(s),true)
})
test('load checks incomplete records without replaying days, claiming grants or dropping old schools',()=>{
 const s=example()
 delete s.office
 const copy=restoreState(structuredClone(s))
 assert.deepEqual(copy.items,s.items);assert.equal(copy.grants,s.grants)
 assert.equal(copy.funds,s.funds)
 for(const items of [[null],[{...s.items[0],level:-2}],[{...s.items[0],kind:'unknown'}],[s.items[0],s.items[0]]]){
  assert.throws(()=>restoreState({...s,items}))
 }
})
