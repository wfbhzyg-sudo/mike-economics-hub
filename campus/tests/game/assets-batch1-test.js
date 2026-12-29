import assert from 'node:assert/strict'
import {fresh,edit,network,schoolDay,counterSlot,counterPrice} from '../../src/game/architect.js'
import {environment} from '../../src/game/environment.js'
import {manage} from '../../src/game/management.js'
import {moodSheet} from '../../src/ui/heatmap.js'

const apply=(s,op)=>{const r=edit(s,op);assert.ok(!r.error,r.error);return r.state}
const add=(s,box)=>apply(s,{type:'add',box})

// 1. Build a campus and verify every Batch 1 asset builds cleanly and yields real gameplay effects.
let base=fresh()
base=add(base,{kind:'shell',x:8,z:15,w:14,d:10})
base=add(base,{kind:'class',x:9,z:16,w:4,d:3})
base=add(base,{kind:'cafe',x:14,z:16,w:3,d:3})
base=add(base,{kind:'field',x:24,z:15,w:6,d:6})
base.count=12
base=manage(base,null,{type:'template',g:0,key:'academic'}).state
base=manage(base,null,{type:'hire',id:'shen'}).state

const r0=schoolDay(base,network(base)).report
const env0=environment(base,network(base))

// A. Noise hedge reduces outdoor sports field noise entering an adjacent classroom.
let quietTest=add(add(add(fresh(),{kind:'shell',x:8,z:15,w:10,d:8}),{kind:'class',x:13,z:16,w:4,d:4}),{kind:'field',x:20,z:15,w:6,d:6})
const noiseBefore=environment(quietTest,network(quietTest)).byRoom.get(2).noise
const withHedge=add(quietTest,{kind:'hedge',x:19,z:14,w:1,d:8})
const noiseAfter=environment(withHedge,network(withHedge)).byRoom.get(2).noise
assert(noiseAfter<noiseBefore,'Noise hedge should attenuate field noise: '+noiseBefore+' -> '+noiseAfter)

// B. Library boosts indoor learning efficiency.
const withLib=add(base,{kind:'library',x:9,z:20,w:3,d:3})
const rLib=schoolDay(withLib,network(withLib)).report
assert(rLib.conditions.libBonus>0,'Library should grant reading bonus')
assert(rLib.conditions.efficiency>r0.conditions.efficiency,'Library should raise efficiency')

// C. Staff office raises teacher quality.
const withOffice=add(base,{kind:'office',x:13,z:20,w:3,d:3})
const rOffice=schoolDay(withOffice,network(withOffice)).report
assert(rOffice.quality>r0.quality,'Staff office should boost teacher quality')

// D. Science lab boosts science class teaching quality.
const withSci=add(base,{kind:'science',x:17,z:20,w:3,d:3})
const rSci=schoolDay(withSci,network(withSci)).report
assert(rSci.quality>r0.quality,'Science lab should boost science lesson quality')

// E. Restroom grants facility mood bonus and reconciles cleanly with moodSheet.
const withRest=add(base,{kind:'restroom',x:18,z:16,w:3,d:3})
const rRest=schoolDay(withRest,network(withRest)).report
assert(rRest.mood.facility>0,'Restroom should grant facility mood bonus')
assert.equal(rRest.joy,rRest.previousJoy+Object.values(rRest.mood).reduce((a,b)=>a+b,0))
assert(!/NaN|undefined/.test(moodSheet(rRest)))

// F. Corridor water & bench nook is walkable and reduces walking fatigue on long routes.
let distant=add(add(fresh(),'shell'==='shell'?{kind:'shell',x:23,z:10,w:8,d:8}:null),{kind:'class',x:24,z:11,w:4,d:3})
distant.count=12
distant=manage(distant,null,{type:'template',g:0,key:'academic'}).state
const d0=schoolDay(distant,network(distant)).report
const withNook=add(distant,{kind:'nook',x:25,z:15,w:1,d:1})
assert(Math.abs(network(withNook).weight[25+50*15]-.55)<1e-6)
const dNook=schoolDay(withNook,network(withNook)).report
assert(dNook.conditions.fatigue<d0.conditions.fatigue,'Corridor nook should reduce walking fatigue')

// G. Cafeteria serving counter attaches cleanly and boosts meal throughput +50% under lunch rush.
let rush=add(add(fresh(),{kind:'shell',x:4,z:12,w:10,d:8}),{kind:'class',x:5,z:13,w:7,d:4})
rush=add(add(rush,{kind:'shell',x:19,z:25,w:7,d:6}),{kind:'cafe',x:20,z:26,w:5,d:4})
rush.count=36
const cafeItem=rush.items.find(b=>b.kind==='cafe')
assert.ok(counterSlot(cafeItem),'5x4 cafe should have valid 2x1 counter slot')
const beforeDay=schoolDay(rush,network(rush)),beforeCounter=beforeDay.report
const withCounter=apply(rush,{type:'update',id:cafeItem.id,box:{counter:true}})
assert.equal(withCounter.funds,rush.funds-counterPrice)
const afterDay=schoolDay(withCounter,network(withCounter)),afterCounter=afterDay.report
const maxServed=d=>Math.max(...d.sessions[1].tracks.map(t=>t.served||0))
assert(maxServed(afterDay)<maxServed(beforeDay),'Cafe counter should finish serving faster')
assert(afterCounter.meals>beforeCounter.meals,'Cafe counter should serve more students: '+beforeCounter.meals+' -> '+afterCounter.meals)

// H. Covered outdoor walkway works with s.covers and shelters routes on rainy days.
let rainy=apply(base,{type:'cover',a:[3,35],b:[12,25]})
rainy.day=2
const rRain=schoolDay(rainy,network(rainy)).report
assert(rRain.event.sheltered>0,'Covered walkway should shelter students on rainy days')

console.log('Batch 1 assets integration passed (library, office, science, restroom, cafe counter, noise hedge, water nook, covered walk)')
