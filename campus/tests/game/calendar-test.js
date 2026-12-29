import assert from 'node:assert/strict'
import {example,fresh,edit,property,network,schoolDay,settle,index,price} from '../../src/game/architect.js'
import {applications} from '../../src/game/management.js'
import {agenda,choice,decide,weather} from '../../src/game/calendar.js'
import {statement} from '../../src/ui/office.js'
import {moodSheet} from '../../src/ui/heatmap.js'
const apply=(s,op)=>{
 const next=edit(s,op);assert.ok(!next.error,next.error);return next.state
}
const day=s=>schoolDay(s,network(s))
const finish=s=>{const c=structuredClone(s);settle(c,day(c));return c}
const choose=(s,id)=>decide(s,id).state
const add=(s,kind,x,z,w,d)=>apply(s,{type:'add',box:{kind,x,z,w,d}})
const line=(type,a,b)=>({type,a,b})
const remove=(s,id)=>edit(s,{type:'remove',id})
const cost=s=>s.items.reduce((v,b)=>v+price(b),0)

let s=add(add(fresh(),'shell',7,15,10,9),'class',8,16,4,4)
s.count=12
assert.equal(property(s).discount,0)
assert.equal(remove(s,1).state.funds,80000)
const base=finish(s),loss=s.items.reduce((v,b)=>v+Math.round(price(b)*.35),0)
assert.equal(property(base).discount,loss)
assert.equal(remove(base,1).discount,loss)
assert.equal(remove(base,1).cost,loss-cost(s))
const legacy=structuredClone(base)
delete legacy.used
assert.equal(remove(legacy,1).discount,loss)
const expanded=apply(base,{type:'resize',id:2,box:{w:6,d:4}})
assert.equal(remove(expanded,2).discount,remove(base,2).discount)
const undoExpansion=apply(expanded,{type:'resize',id:2,box:{w:4,d:4}})
assert.equal(undoExpansion.funds,base.funds)
assert.equal(undoExpansion.disposal,0)
const shrunk=apply(expanded,{type:'resize',id:2,box:{w:3,d:3}})
assert(shrunk.disposal>0)
assert.equal(remove(shrunk,1).state.funds,remove(base,1).state.funds)
const furnished=apply(base,{type:'update',id:2,box:{custom:{'0,1':false}}})
assert(furnished.disposal>0)
assert.equal(remove(furnished,1).state.funds,remove(base,1).state.funds)
assert.equal(property(finish(base)).discount,loss)
const newRoom=add(base,'lab',13,17,3,3)
assert.equal(remove(newRoom,3).state.funds,base.funds)
assert.equal(remove(newRoom,1).state.funds,remove(base,1).state.funds)
const moved=apply(base,{type:'move',id:1,box:{x:8,z:15}})
assert.equal(remove(moved,1).cost,remove(base,1).cost)

// New facilities and add-ons follow the same resale rules as the main building.
const block=add(add(fresh(),'shell',7,15,12,10),'class',8,16,4,3)
for(const kind of ['library','restroom','office','science','nook','hedge','cafe']){
 const bounds=kind==='hedge'?[20,14,1,8]:kind==='nook'?[13,16,1,1]:[13,16,4,3]
 let active=add(block,kind,...bounds)
 if(kind==='cafe')active=apply(active,{type:'update',id:3,box:{counter:true}})
 assert.equal(remove(active,3).state.funds,block.funds)
 const after=finish({...active,count:8})
 assert.equal(remove(after,3).discount,Math.round(price(after.items[2])*.35),kind)
 if(kind==='cafe')assert.equal(edit(after,{type:'update',id:3,box:{counter:false}}).discount,119)
}

const cover=line('cover',[13,23],[20,23])
const campus=example(),rainy=finish(campus)
assert.equal(weather(2).rain,1)
const planned=apply(rainy,cover)
assert.equal(planned.funds,rainy.funds-880)
assert.equal(apply(planned,cover).funds,planned.funds)
assert.equal(apply(planned,{...cover,type:'uncover'}).funds,rainy.funds)
const operated=finish(planned)
const off=apply(operated,{...cover,type:'uncover'})
assert.equal(off.disposal,308)
assert.equal(off.funds,operated.funds+572)
assert.equal(off.roads.length,operated.roads.length)
const erased=apply(operated,{...cover,type:'erase'})
assert.equal(erased.funds,off.funds+8*45)
assert.equal(erased.covers.length,0)
const ledger=day(off).report
assert.equal(ledger.cash.construction,-572)
assert.equal(ledger.cash.discount,308)
assert.equal(ledger.cash.closing,off.funds+ledger.income-ledger.upkeep)
assert.equal(finish(off).disposal,0)
assert.equal(apply(apply(fresh(),line('cover',[32,26],[35,26])),line('erase',[32,26],[35,26])).funds,80000)

// On a clear day use the straight road, in rain take the longer covered one.
const roads=apply(apply(fresh(),line('road',[10,29],[20,29])),line('cover',[10,30],[20,30]))
const path=s=>network(s).route(index(10,29),index(20,29))
assert.equal(path(roads).length,11)
assert(path({...roads,day:2}).includes(index(15,30)))
assert.equal(path(choose({...roads,day:5},'gear')).length,11)
const net=network(campus),storm={...rainy,day:5}
const dry=day({...rainy,day:3}).report
const wet=schoolDay(rainy,net).report,shelter=day(planned).report
assert.equal(wet.event.uncovered,99)
assert.equal(shelter.event.uncovered,51)
assert.equal(shelter.event.sheltered,48)
assert(wet.travel>dry.travel&&wet.travel>shelter.travel)
assert(wet.joy<shelter.joy&&wet.joy<dry.joy)
assert.equal(day(choose(storm,'lunch')).sessions[1].deadline,22)
assert.equal(day(choose({...storm,shift:true},'lunch')).sessions[1].deadline,29)
assert.equal(day(choose(storm,'gear')).report.travel,dry.travel)
assert.equal(day(choose(rainy,'coat')).report.costs.event,780)
assert.equal(day(choose(storm,'gear')).report.event.wetPenalty,0)
assert(day(choose(rainy,'escort')).report.learning<wet.learning)
assert(decide(rainy,'sponsor').error)
assert.equal(choice({...choose(rainy,'coat'),day:3}).id,'normal')
const promo=finish(choose(campus,'tour'))
assert.equal(applications(promo)-applications({...promo,history:[{...promo.history[0],event:null}]}),6)
const fair=day(choose({...rainy,day:3},'fair')).report
assert.equal(fair.revenue.event,fair.work*180)
assert.equal(fair.costs.event,900)
assert.match(statement(fair),/活动收入/)
const cases=new Set()
for(let i=1;i<=15;i++){
 const event=agenda(i)
 cases.add(event.key)
 for(const option of event.choices){
  const state=choose({...rainy,day:i},option.id),before=JSON.stringify(state)
  const d=schoolDay(state,net),r=d.report
  assert.equal(JSON.stringify(state),before)
  assert.equal(r.event.id,option.id)
  assert.deepEqual(day(JSON.parse(before)).report,r)
  assert.equal(r.joy,r.previousJoy+Object.values(r.mood).reduce((a,b)=>a+b,0))
  assert(!/NaN|undefined/.test(statement(r)+moodSheet(r)))
  settle(state,d);settle(state,d)
  assert.equal(state.funds,r.cash.closing)
  assert.equal(state.decision,undefined)
 }
}
assert.equal(cases.size,6)
console.log('Calendar passed: 45 options, weather, routing, shelters, depreciation, legacy saves, ledger and admissions')
