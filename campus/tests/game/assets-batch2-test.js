import assert from 'node:assert/strict'
import {fresh,edit,network,schoolDay,index,types,fixedFootprint} from '../../src/game/architect.js'
import {applications,campusPerks,manage} from '../../src/game/management.js'
import {moodSheet} from '../../src/ui/heatmap.js'
import {statement} from '../../src/ui/office.js'

function must(res){assert.equal(res.error,undefined,res.error);return res.state}

// Build a clean baseline school with 12 students and zero Batch 2 assets.
let base=fresh()
base=must(edit(base,{type:'add',box:{kind:'shell',level:0,x:8,z:18,w:8,d:6}}))
base=must(edit(base,{type:'add',box:{kind:'class',level:0,x:9,z:19,w:4,d:4}}))
base=must(edit(base,{type:'add',box:{kind:'cafe',level:0,x:13,z:19,w:2,d:4}}))
base=must(edit(base,{type:'road',a:[3,35],b:[10,24]}))
base=must(manage(base,network(base).totals,{type:'admit',count:12}))

const baseNet=network(base)
const baseDay=schoolDay(base,baseNet)
assert.ok(baseDay,'baseline school day runs cleanly')
assert.equal(baseDay.report.mood.campus,undefined,'no campus mood bonus when no Batch 2 assets exist')
assert.equal(baseDay.report.revenue.club,undefined,'no club revenue when no club booths exist')
assert.deepEqual(campusPerks(base),{joy:0,demand:0,club:0,kinds:[]})

// 1. Fixed footprint validation & 90-degree rotation w/d swap for asymmetric assets.
let s=structuredClone(base)
const badSize=edit(s,{type:'add',box:{kind:'plaza',level:0,x:18,z:18,w:2,d:2}})
assert.ok(badSize.error,'sunken plaza rejects wrong footprint')
assert.deepEqual(fixedFootprint('stage',0),[3,2])
assert.deepEqual(fixedFootprint('stage',1),[2,3])
assert.deepEqual(fixedFootprint('artbooth',1),[1,2])

s=must(edit(s,{type:'add',box:{kind:'plaza',level:0,x:18,z:18,w:3,d:3}}))
const stageRes=edit(s,{type:'add',box:{kind:'stage',level:0,x:22,z:18,w:3,d:2,rot:0}})
s=must(stageRes)
const stageId=stageRes.selected
// Rotate stage 90 degrees -> footprint swaps to 2x3 cleanly.
s=must(edit(s,{type:'update',id:stageId,box:{rot:1,w:2,d:3}}))
const rotated=s.items.find(b=>b.id===stageId)
assert.equal(rotated.w,2);assert.equal(rotated.d,3);assert.equal(rotated.rot,1)

// 2. Walkable plaza, rain-sheltered walkable pavilion, and solid props.
s=must(edit(s,{type:'add',box:{kind:'pavilion',level:0,x:18,z:22,w:2,d:2}}))
s=must(edit(s,{type:'add',box:{kind:'artbooth',level:0,x:21,z:22,w:2,d:1,rot:0}}))
s=must(edit(s,{type:'add',box:{kind:'astrobooth',level:0,x:21,z:24,w:2,d:1,rot:0}}))
s=must(edit(s,{type:'add',box:{kind:'booth',level:0,x:24,z:22,w:1,d:1,rot:0}}))

const net=network(s)
assert.ok(Math.abs(net.weight[index(19,19)]-0.70)<1e-6,'sunken plaza cells are walkable with speed bonus')
assert.ok(Math.abs(net.weight[index(18,22)]-0.65)<1e-6,'pavilion cells are walkable')
assert.equal(net.covered.has(index(18,22)),true,'pavilion cells count as rain-sheltered')
assert.equal(net.nooks.has(index(18,22)),true,'pavilion cells provide outdoor rest relief')
assert.equal(net.weight[index(22,18)],0,'flag stage blocks direct walking through podium')
assert.equal(net.weight[index(21,22)],0,'art booth blocks direct walking')
assert.equal(net.weight[index(24,22)],0,'phone booth blocks direct walking')

// 3. Anti-spam caps: building duplicate plazas/booths does not stack perks beyond unique cap.
let dup=structuredClone(s)
dup=must(edit(dup,{type:'add',box:{kind:'plaza',level:0,x:18,z:26,w:3,d:3}}))
dup=must(edit(dup,{type:'add',box:{kind:'artbooth',level:0,x:22,z:26,w:2,d:1,rot:0}}))
assert.deepEqual(campusPerks(s,net.landmarks).joy,6,'joy capped at +6 across all 6 unique landmarks')
assert.deepEqual(campusPerks(dup,network(dup).landmarks),campusPerks(s,net.landmarks),'duplicate landmarks do not inflate bonuses')
assert.equal(campusPerks(s,net.landmarks).demand,5,'admissions demand bonus capped at +5')
assert.equal(campusPerks(s,net.landmarks).club,240,'art + astro booths yield +¥240/day')
assert.ok(applications(s)>=applications(base)+5,'admissions applications reflect landmark demand boost')

// 4. Mood reconciliation, heatmap moodSheet, and office financial statement integration.
const day=schoolDay(s,net)
assert.ok(day,'Batch 2 school day simulates cleanly')
assert.equal(day.report.mood.campus,6)
assert.equal(day.report.revenue.club,240)
const moodDelta=Object.values(day.report.mood).reduce((a,b)=>a+b,0)
assert.equal(day.report.joy,day.report.previousJoy+moodDelta,'exact mood reconciliation holds with mood.campus')
const sheetHtml=moodSheet(day.report)
assert.ok(sheetHtml.includes('校园地标与社团'),'moodSheet displays Batch 2 campus perk row')
assert.ok(!/NaN|undefined/.test(sheetHtml),'moodSheet contains no NaN or undefined')
const stmtHtml=statement(day.report)
assert.ok(stmtHtml.includes('社团展卖')&&stmtHtml.includes('¥240'),'financial statement displays club booth revenue')

// 5. Unreachable landmark across unbridged East canal becomes active once river bridge is built!
let east=structuredClone(base)
east=must(edit(east,{type:'add',box:{kind:'plaza',level:0,x:37,z:20,w:3,d:3}}))
const unbridgedNet=network(east)
assert.equal(unbridgedNet.landmarks.has('plaza'),false,'unbridged East-bank plaza is inactive')
east=must(edit(east,{type:'road',a:[32,21],b:[36,21]}))
const bridgedNet=network(east)
assert.equal(bridgedNet.landmarks.has('plaza'),true,'building a river bridge activates East-bank plaza')
assert.ok(Math.abs(bridgedNet.weight[index(33,21)]-0.55)<1e-6,'river bridge road is walkable at road speed')

console.log('Batch 2 integration tests passed:',Object.keys(types).length,'total buildable types')
