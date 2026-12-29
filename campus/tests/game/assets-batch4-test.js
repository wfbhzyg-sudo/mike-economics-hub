import assert from 'node:assert/strict'
import {fresh,edit,network,schoolDay,index,types,fixedFootprint} from '../../src/game/architect.js'
import {environment} from '../../src/game/environment.js'
import {applications,decoPerks,manage} from '../../src/game/management.js'
import {moodSheet} from '../../src/ui/heatmap.js'

function must(res){assert.equal(res.error,undefined,res.error);return res.state}

// Baseline school with 12 students and zero Batch 4 items.
let base=fresh()
base=must(edit(base,{type:'add',box:{kind:'shell',level:0,x:8,z:18,w:8,d:6}}))
base=must(edit(base,{type:'add',box:{kind:'class',level:0,x:9,z:19,w:4,d:4}}))
base=must(edit(base,{type:'add',box:{kind:'cafe',level:0,x:13,z:19,w:2,d:4}}))
base=must(edit(base,{type:'add',box:{kind:'field',level:0,x:19,z:18,w:6,d:6}}))
base=must(edit(base,{type:'road',a:[3,35],b:[10,24]}))
base=must(manage(base,network(base).totals,{type:'admit',count:12}))

const baseNet=network(base)
const baseDay=schoolDay(base,baseNet)
assert.ok(baseDay,'baseline school day runs cleanly')
assert.equal(baseDay.report.mood.deco,undefined,'no deco mood bonus without Batch 4 items')
assert.deepEqual(decoPerks(base),{joy:0,demand:0,kinds:[]})

// 1. Seasonal tree species persistence (DECO_SEASONAL_TREES).
let s=structuredClone(base)
const treeRes=edit(s,{type:'add',box:{kind:'tree',level:0,x:6,z:20,w:1,d:1,style:2}})
s=must(treeRes)
assert.equal(s.items.find(b=>b.id===treeRes.selected).style,2,'tree stores seasonal sakura style')

// 2. Brick & iron fence wall (DECO_FENCE_WALL): blocks walking & adds +8 acoustic damping from field!
const noiseBeforeFence=environment(s,network(s)).noise[index(15,20)]
s=must(edit(s,{type:'add',box:{kind:'fence',level:0,x:17,z:18,w:1,d:6}}))
const fenceNet=network(s)
assert.equal(fenceNet.weight[index(17,20)],0,'fence blocks direct walking')
assert.equal(fenceNet.fences.size,6,'fence cells registered for auto-joining & acoustic damping')
const noiseAfterFence=environment(s,fenceNet).noise[index(15,20)]
assert.ok(noiseAfterFence<noiseBeforeFence,`fence reduces outdoor noise transmission (${noiseBeforeFence} -> ${noiseAfterFence})`)

// 3. Indoor corridor acoustic locker (UTIL_INDOOR_LOCKER): walkable at full hall speed (0.55) & absorbs rush-hour hum!
s=must(edit(s,{type:'add',box:{kind:'locker',level:0,x:15,z:20,w:1,d:1,rot:1}}))
const lockNet=network(s)
assert.ok(Math.abs(lockNet.weight[index(15,20)]-0.55)<1e-6,'corridor locker keeps fast indoor hall speed')
assert.equal(lockNet.lockers.has(index(15,20)),true,'locker registered for corridor hum absorption')

// 4. Bench planter, bike shed (rotatable 2x1 -> 1x2), lamp/sign, and waterfront deck.
assert.deepEqual(fixedFootprint('bikeshed',0),[2,1])
assert.deepEqual(fixedFootprint('bikeshed',1),[1,2])
const beforeBikeDemand=applications(s)
s=must(edit(s,{type:'add',box:{kind:'planter',level:0,x:6,z:22,w:1,d:1,rot:0}}))
s=must(edit(s,{type:'add',box:{kind:'bikeshed',level:0,x:6,z:24,w:1,d:2,rot:1}}))
s=must(edit(s,{type:'add',box:{kind:'lampsign',level:0,x:8,z:25,w:1,d:1,rot:0}}))
s=must(edit(s,{type:'add',box:{kind:'deck',level:0,x:32,z:22,w:1,d:1,rot:1}}))

const fullNet=network(s)
assert.ok(Math.abs(fullNet.weight[index(6,22)]-0.78)<1e-6,'bench planter is walkable')
assert.ok(Math.abs(fullNet.weight[index(8,25)]-0.82)<1e-6,'lamp & sign is walkable')
assert.ok(Math.abs(fullNet.weight[index(32,22)]-0.72)<1e-6,'waterfront viewing deck is walkable')
assert.equal(fullNet.weight[index(6,24)],0,'bike shed blocks direct walking')
assert.equal(decoPerks(s,fullNet.decos).joy,2,'3+ unique lifestyle decor kinds reach +2 mood.deco cap')
assert.equal(decoPerks(s,fullNet.decos).demand,1,'bike shed adds +1 admissions demand')
assert.ok(applications(s)>=beforeBikeDemand+1,'applications reflects bike shed demand boost')

// 5. Full school day mood reconciliation & heatmap moodSheet check.
const day=schoolDay(s,fullNet)
assert.ok(day,'Batch 4 school day simulates cleanly')
assert.equal(day.report.mood.deco,2)
const delta=Object.values(day.report.mood).reduce((a,b)=>a+b,0)
assert.equal(day.report.joy,day.report.previousJoy+delta,'exact mood reconciliation holds with mood.deco')
const html=moodSheet(day.report)
assert.ok(html.includes('生活小品与整洁'),'moodSheet displays Batch 4 deco mood row')
assert.ok(!/NaN|undefined/.test(html),'moodSheet contains no NaN or undefined')

console.log('Batch 4 integration tests passed:',Object.keys(types).length,'total buildable types, fence noise:',noiseBeforeFence,'->',noiseAfterFence)
