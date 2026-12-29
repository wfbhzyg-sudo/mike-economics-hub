import assert from 'node:assert/strict'
import {fresh,edit,network,schoolDay,settle,index,example,shape,cells,xy} from '../../src/game/architect.js'
import {environment} from '../../src/game/environment.js'
import {manage,applications} from '../../src/game/management.js'
import {moodSheet} from '../../src/ui/heatmap.js'

function apply(s,op){
 const result=edit(s,op)
 assert.ok(!result.error,result.error)
 return result.state
}
const add=(s,kind,x,z,w,d)=>apply(s,{type:'add',box:{kind,x,z,w,d}})
const day=s=>schoolDay(s,network(s))
const field=s=>environment(s,network(s))
const row=(s,id=2)=>field(s).byRoom.get(id)
let lit=add(add(fresh(),'shell',8,15,9,8),'class',8,15,5,4)
lit.count=12
lit=manage(lit,null,{type:'template',g:0,key:'academic'}).state
lit=manage(lit,null,{type:'hire',id:'shen'}).state
lit.office.fee=800
let dark=lit
for(const side of [0,3])for(let k=0;k<(side===0?5:4);k++){
 dark=apply(dark,{type:'opening',id:2,mode:'wall',segment:{side,u:side===0?k:0,v:side===0?0:k}})
}
const opened=apply(dark,{type:'opening',id:2,mode:'window',segment:{side:3,u:0,v:2}})
assert.equal(row(opened).outer,1)
assert.equal(row(dark).outer,0)
assert(row(dark).light<row(opened).light&&row(opened).light<row(lit).light)
assert(field(opened).light[index(8,17)]>field(opened).light[index(11,17)])
const shaded=add(lit,'shell',2,15,5,4)
assert(row(shaded).light<row(lit).light)
assert.equal(row(add(lit,'shell',3,15,5,4)).outer,row(lit).outer-4)
const outside=add(add(fresh(),'shell',0,10,7,5),'class',0,10,3,3)
assert(row(outside).outer>=3)
const interior=add(add(fresh(),'shell',8,15,8,7),'class',9,16,4,4)
const borrowed=apply(interior,{type:'opening',id:2,mode:'window',segment:{side:0,u:2,v:0}})
assert.equal(row(borrowed).outer,0)
assert(row(borrowed).light>row(interior).light)
const irregular=apply(add(fresh(),'shell',8,15,7,6),{type:'add',box:shape(cells({x:8,z:15,w:5,d:4}).map(xy).filter(([x,z])=>x<10||z>16),0,'class')})
assert.equal(row(irregular).outer,6)

const noisy=add(lit,'field',3,15,5,6)
const far=add(lit,'field',21,15,5,6)
assert(row(noisy).noise>row(far).noise)
assert.equal(row(noisy).source,'field')
const nearCafe=add(lit,'cafe',13,15,3,4)
assert.equal(row(nearCafe).source,'cafe')
const asDorm=add(add(add(fresh(),'shell',8,15,10,8),'class',8,15,4,4),'dorm',13,15,5,4)
asDorm.count=12
const loudBeds=day(add(asDorm,'field',18,15,5,6)).report
const quietBeds=day(add(asDorm,'field',24,15,5,6)).report
assert(loudBeds.mood.rest<quietBeds.mood.rest)
const sealedFar=add(dark,'field',21,15,5,6)
const compare=[far,sealedFar,noisy].map(s=>day(s).report)
for(const [a,b] of [[compare[0],compare[1]],[compare[0],compare[2]]]){
 assert.equal(a.quality,b.quality)
 assert(a.conditions.efficiency>b.conditions.efficiency)
 assert(a.learning>b.learning)
 assert(a.joy>b.joy)
 assert.equal(a.leaving,0);assert.equal(b.leaving,2)
}
for(const s of [lit,dark,noisy,far,example(),{...lit,joy:100},{...dark,joy:1}]){
 const d=day(s),r=d.report
 assert.equal(r.joy,r.previousJoy+Object.values(r.mood).reduce((a,b)=>a+b,0))
 assert(!/NaN|undefined/.test(moodSheet(r)))
 const copy=structuredClone(s)
 settle(copy,d)
 assert.equal(copy.joy,r.joy)
 assert(!JSON.stringify(copy).includes('byRoom'))
}
const result=s=>{
 const copy=structuredClone(s);settle(copy,day(copy))
 return applications(copy)
}
assert(result(lit)>result(dark))
let distant=add(add(fresh(),'shell',23,10,8,9),'class',23,10,5,4)
distant.count=12
distant=manage(distant,null,{type:'template',g:0,key:'academic'}).state
const slow=day(distant).report
const shortcut=day(apply(distant,{type:'road',a:[3,35],b:[26,19]})).report
assert(slow.conditions.fatigue>shortcut.conditions.fatigue)
assert(slow.conditions.efficiency<shortcut.conditions.efficiency)
assert(slow.mood.travel<shortcut.mood.travel)
const multi=example(),d=day(multi)
assert.equal(d.env.byRoom.get(5).source,'cafe')
assert(d.report.mood.stairs<0)
assert(d.sessions[0].tracks.some(t=>t.efficiency<d.env.efficiency[t.path.at(-1)]))
assert(d.report.conditions.fatigue>0)
assert(d.sessions[3].tracks.every(t=>t.efficiency>=88))
assert.equal(d.env.flow[index(3,35)],12)
const net=network(multi)
const paths=t=>[{tracks:[0,1,2].map(j=>({path:[1,2],timeline:[j*t,j*t+.2]}))}]
assert.equal(environment(multi,net,paths(.4)).flow[2],3)
assert.equal(environment(multi,net,paths(2)).flow[2],1)
assert.equal(environment(multi,net).flow[2],0)
assert.deepEqual(day(multi).report,d.report)
console.table(compare.map(({conditions,learning,joy,leaving})=>({...conditions,learning,joy,leaving})))
console.log('Environment passed')
