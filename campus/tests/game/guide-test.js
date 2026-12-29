import assert from 'node:assert/strict'
import {fresh,edit,network,schoolDay,settle} from '../../src/game/architect.js'
import {manage} from '../../src/game/management.js'
import {goal} from '../../src/ui/guide.js'

let s=fresh()
const stage=()=>goal(s,network(s))
const add=(kind,x,z,w,d,props)=>({type:'add',box:{kind,x,z,w,d,...props}})
function apply(op){
 const r=edit(s,op)
 assert.ok(r.state,r.error)
 s=r.state
}
const office=op=>{s=manage(s,network(s).totals,op).state}
assert.equal(stage(),'shell')
apply(add('shell',8,18,12,8))
const empty=s
assert.ok(edit(s,add('class',7,18,3,3)).error)
assert.ok(edit(s,add('class',8,18,3,3)).state)
assert.equal(stage(),'class') // an unconfirmed draft
apply(add('class',9,19,3,3,{manual:true}))
assert.equal(stage(),'class') // sealed room
s=empty
apply(add('cafe',15,18,5,3))
assert.equal(stage(),'class')
apply(add('class',8,18,5,3))
assert.equal(stage(),'road')
apply({type:'road',a:[3,35],b:[14,30]})
assert.equal(stage(),'road') // no connection to an entrance yet
assert.equal(goal(s,network(s),true),'admit')
apply({type:'cover',a:[14,30],b:[14,26]})
assert.equal(stage(),'admit')
office({type:'admit',count:6})
assert.equal(stage(),'staff')
office({type:'hire',id:'lin'})
assert.equal(stage(),'plan')
office({type:'template',g:0,key:'balanced'})
assert.equal(stage(),'start')
const ready=s
office({type:'release',id:'lin'})
assert.equal(stage(),'staff')
s=ready
settle(s,schoolDay(s,network(s)))
assert.equal(stage(),'again')
