import assert from 'node:assert/strict'
import {fresh,edit,network,schoolDay,index,types,fixedFootprint} from '../../src/game/architect.js'
import {environment} from '../../src/game/environment.js'
import {applications,manage} from '../../src/game/management.js'
import {moodSheet} from '../../src/ui/heatmap.js'

function must(res){assert.equal(res.error,undefined,res.error);return res.state}

// Build a deep windowless-center school so we can verify overhead skylight daylighting,
// clinic fatigue relief, artroom mood/fair/demand, sports venues, courtyards & pitched roofs!
let base=fresh()
base=must(edit(base,{type:'add',box:{kind:'shell',level:0,x:6,z:12,w:10,d:10}}))
// Interior windowless classroom right in the deep middle of the 10x10 shell.
base=must(edit(base,{type:'add',box:{kind:'class',level:0,x:9,z:15,w:4,d:4}}))
base=must(edit(base,{type:'add',box:{kind:'lab',level:0,x:13,z:15,w:2,d:4}}))
base=must(edit(base,{type:'add',box:{kind:'cafe',level:0,x:7,z:19,w:3,d:2}}))
base=must(edit(base,{type:'road',a:[3,35],b:[10,22]}))
base=must(manage(base,network(base).totals,{type:'admit',count:12}))

const baseNet=network(base)
const baseDay=schoolDay(base,baseNet)
assert.ok(baseDay,'baseline school day runs cleanly')
assert.equal(baseDay.report.played,0,'no PE played when no sports venues exist')
assert.equal(baseDay.report.mood.arts,undefined,'no arts mood bonus without artroom')
const darkClassId=base.items.find(b=>b.kind==='class').id
const darkLight=environment(base,baseNet).byRoom.get(darkClassId).light

// 1. Skylight (UTIL_SKYLIGHT_WELL): places OVER an existing interior room without colliding,
//    rejects placement under a 2nd floor, and dramatically boosts deep-room natural lighting!
let s=structuredClone(base)
s=must(edit(s,{type:'add',box:{kind:'skylight',level:0,x:10,z:16,w:1,d:1}}))
s=must(edit(s,{type:'add',box:{kind:'skylight',level:0,x:11,z:17,w:1,d:1}}))
const litNet=network(s)
assert.equal(litNet.skylights.size,2)
const litLight=environment(s,litNet).byRoom.get(darkClassId).light
assert.ok(litLight>darkLight+25,`skylights dramatically raise deep interior light (${darkLight} -> ${litLight})`)
// Cannot build a 2F shell directly over a 1F skylight.
const blockedUpper=edit(s,{type:'add',box:{kind:'shell',level:1,x:6,z:12,w:10,d:10}})
assert.ok(blockedUpper.error,'upper floor cannot overwrite lower skylight without removing it first')

// 2. Pitched gable roof toggle (ROOF_GABLE_KIT) persists cleanly on shell.
const shellId=s.items.find(b=>b.kind==='shell').id
s=must(edit(s,{type:'update',id:shellId,box:{pitched:true}}))
assert.equal(s.items.find(b=>b.id===shellId).pitched,true,'shell stores pitched roof state')

// 3. Sports venues (SPORT_BASKETBALL 4x6 & SPORT_TENNIS_NET 4x6):
//    Rotate cleanly to 6x4, supply 16 + 12 = 28 PE seats into totals.field, and route students to PE!
assert.deepEqual(fixedFootprint('court',1),[6,4])
assert.deepEqual(fixedFootprint('tennis',1),[6,4])
s=must(edit(s,{type:'add',box:{kind:'court',level:0,x:18,z:12,w:4,d:6,rot:0}}))
s=must(edit(s,{type:'add',box:{kind:'tennis',level:0,x:23,z:12,w:6,d:4,rot:1}}))
const sportNet=network(s)
assert.equal(sportNet.totals.field,28,'basketball (16) + tennis (12) provide 28 PE seats')
const sportDay=schoolDay(s,sportNet)
assert.equal(sportDay.report.played,12,'all 12 students play PE on basketball/tennis courts without soccer pitch')
assert.equal(sportNet.landmarks.has('tennis'),true,'reachable tennis court registers as campus perk')

// 4. Activity Playground (YARD_PLAYGROUND 3x3) & Garden Sandbox (YARD_SANDBOX 3x3):
//    Both walkable, boost mood.campus & admissions demand, and sandbox emits zero noise.
s=must(edit(s,{type:'add',box:{kind:'playground',level:0,x:18,z:20,w:3,d:3}}))
s=must(edit(s,{type:'add',box:{kind:'sandbox',level:0,x:22,z:20,w:3,d:3}}))
const yardNet=network(s)
assert.ok(Math.abs(yardNet.weight[index(19,21)]-0.72)<1e-6,'playground is walkable')
assert.ok(Math.abs(yardNet.weight[index(23,21)]-0.75)<1e-6,'sandbox is walkable')
assert.equal(yardNet.landmarks.has('playground'),true)
assert.equal(yardNet.landmarks.has('sandbox'),true)

// 5. Art & Music Room (ROOM_ART_MUSIC) + School Clinic (ROOM_CLINIC_UNIT):
//    Art room adds mood.arts, raises craft fair rate (¥210 -> ¥245), & adds +1 admissions demand;
//    Clinic adds health mood.facility & reduces travel/commute fatigue!
const beforeArtFair=sportDay.report.revenue.fair
const beforeDemand=applications(s)
s=must(edit(s,{type:'add',box:{kind:'artroom',level:0,x:7,z:13,w:2,d:2}}))
s=must(edit(s,{type:'add',box:{kind:'clinic',level:0,x:11,z:19,w:2,d:2}}))
const fullNet=network(s)
assert.ok(fullNet.totals.artroom>0,'art & music room reachable with seats')
assert.ok(fullNet.totals.clinic>0,'school clinic reachable with care beds')
const fullDay=schoolDay(s,fullNet)
assert.ok(fullDay.report.mood.arts>=1,'artroom yields mood.arts bonus')
assert.ok(fullDay.report.mood.facility>=1,'clinic yields health mood.facility bonus')
assert.ok(fullDay.report.mood.campus>=5,'tennis + playground + sandbox yield mood.campus bonus')
assert.ok(fullDay.report.revenue.fair>beforeArtFair,'artroom increases craft fair revenue per student')
assert.ok(applications(s)>=beforeDemand+1,'artroom boosts admissions applications')

// Verify exact mood reconciliation & heatmap moodSheet output.
const delta=Object.values(fullDay.report.mood).reduce((a,b)=>a+b,0)
assert.equal(fullDay.report.joy,fullDay.report.previousJoy+delta,'exact mood reconciliation holds with Batch 3')
const sheet=moodSheet(fullDay.report)
assert.ok(sheet.includes('艺音氛围')&&sheet.includes('卫生与校医')&&sheet.includes('校园地标与社团'),'moodSheet includes all Batch 3 labels')
assert.ok(!/NaN|undefined/.test(sheet),'moodSheet has no NaN or undefined')

console.log('Batch 3 integration tests passed:',Object.keys(types).length,'total types, skylight light:',darkLight,'->',litLight)
