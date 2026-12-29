import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,network,schoolDay,settle} from '../../src/game/architect.js'
import {showcaseExample} from '../../src/game/nebs.js'
import {transition} from '../../server/rules.js'
import {feeRebate} from '../../src/game/management.js'
import {score,points} from '../../src/game/ranking.js'
import {progress,endDay} from '../../src/game/growth.js'
import {agenda} from '../../src/game/calendar.js'
import {archive,readArchive} from '../../src/game/archive.js'
import {brief,chooseProject,judgeProject,projects} from '../../src/game/projects.js'
const start=()=>({state:fresh(),trail:[]})
const exec=(session,action)=>transition({...session,action})
const office=(session,type,op)=>exec(session,{type:'office',op:{type,...op}})
const add=(session,kind,x,z,w,d)=>exec(session,{type:'edit',op:{type:'add',box:{kind,x,z,w,d}}})
function bare(count){
 let session=add(add(start(),'shell',4,26,6,5),'class',5,27,4,3)
 return office(session,'admit',{count})
}
function mature(){
 const state=showcaseExample()
 state.count=60
 const net=network(state)
 progress(state,net,true)
 for(let i=0;i<5;i++){settle(state,schoolDay(state,net));endDay(state,net)}
 return {state,trail:[]}
}
test('same-day building, demolition, undo and save reload cannot pay grants',()=>{
 let a=start()
 for(let i=0;i<6;i++){
  a=add(a,'shell',4,26,6,5)
  assert.deepEqual(readArchive(archive(a.state)).grants,[])
  assert.equal(a.state.bonus,undefined)
  const take=()=>exec(a,{type:'edit',op:{type:'remove',id:a.state.items[0].id}})
  a=take()
  assert.equal(a.state.funds,80000)
  a=exec(a,{type:'undo'})
  a=take()
  assert.equal(a.state.funds,80000)
 }
})
test('a one-person school cannot farm its base grant, six beginners can survive',()=>{
 for(const [count,net] of [[1,-1625],[6,300],[12,2610]]){
  let a=bare(count)
  for(let i=1;i<=10;i++){
   a=exec(a,{type:'settle',day:i})
   const r=a.state.history.at(-1)
   assert.equal(r.income-r.upkeep,net)
   assert.equal(r.leaving,0)
   if(count===1)assert.ok(a.score<100)
  }
  assert.equal(new Set(a.state.grants).size,a.state.grants.length)
 }
})
test('full self-study produces no score, student grants or attendance income',()=>{
 let a=bare(12)
 for(let p=0;p<4;p++)a=office(a,'plan',{g:0,p,subject:'study',id:'auto'})
 a=exec(a,{type:'settle',day:1})
 const r=a.state.history[0]
 assert.deepEqual([r.taught,r.income,a.score,a.state.bonus],[0,0,0,undefined])
 assert.deepEqual(a.state.grants,[])
})
test('quality rebates, transfers and the five day window are bounded',()=>{
 assert.equal(feeRebate(600,48,20),0)
 assert.equal(feeRebate(1000,48,70),4800)
 assert.equal(feeRebate(1000,48,80),2400)
 assert.equal(feeRebate(1000,48,90),0)
 assert.equal(feeRebate(800,24,70),600)
 const r={n:36,joy:100,learning:100,played:36,slept:36,work:36,meals:36,taught:144}
 assert.equal(points(r),1000)
 assert.equal(points({...r,leaving:18}),500)
 assert.equal(points({...r,taught:72}),500)
 assert.equal(score({history:[null,...Array(500).fill(r)]}),5000)
 assert.equal(score({history:[...Array(5).fill(r),{...r,taught:0}]}),4000)
})
test('project qualification is simultaneous, league pair rotates and expense is real',()=>{
 const a=mature(),s=a.state
 assert.equal(projects.length,6)
 assert.ok(chooseProject({...s,day:5},'meal').error)
 assert.ok(chooseProject({...s,count:11},'meal').error)
 assert.ok(chooseProject({...s,funds:4999},'meal').error)
 const active=office(a,'project',{id:'meal'})
 assert.equal(active.score,score(s))
 assert.equal(exec(structuredClone(active),{type:'undo'}).state.project,undefined)
 const net=network(s),r=schoolDay(active.state,net).report
 assert.equal(r.costs.project,1000)
 for(const patch of [{leaving:1},{taught:179},{meals:53}])assert.ok(judgeProject(active.state,{...r,...patch},net).reason)
 assert.equal(judgeProject(active.state,{...r,meals:54,taught:180},net).reason,'')
 const idle={...active.state,day:10,project:{id:'meal',start:6,days:[true,true,true,true]},medals:{meal:2}}
 assert.equal(judgeProject(idle,r,net).won,false)
 const rivals=Array.from({length:5},(_,i)=>brief({...s,medals:{meal:3+i}},'meal').partner.id)
 assert.equal(new Set(rivals).size,5)
 for(const item of projects){
  const school={...s,medals:{[item.id]:2},office:{...s.office,fee:item.id==='aid'?400:600}}
  const state=chooseProject(school,item.id).state
  const day=schoolDay(state,net)
  assert.equal(day.report.project.reason,'',item.name+' gold on a prepared school')
 }
})
test('20 real settlements earn three medals and a league win, with no extra score or duplicate days',()=>{
 let a=mature()
 for(let i=0;i<20;i++){
  if(i%5===0)a=office(a,'project',{id:'meal'})
  const day=a.state.day
  if(i>=10)a=exec(a,{type:'decide',id:agenda(day).choices[1].id})
  a=exec(a,{type:'settle',day})
  assert.throws(()=>exec(a,{type:'settle',day}))
  assert.throws(()=>exec(a,{type:'undo'}))
  assert.equal(a.score,score(a.state))
  if(i%5===4){
   assert.equal(a.state.medals.meal,(i+1)/5)
   assert.equal(a.state.project,undefined)
  }else{
   assert.throws(()=>office(a,'project',{id:'cancel'}))
   assert.equal(a.state.project.days.length,i%5+1)
   assert.deepEqual(readArchive(archive(a.state)).project,a.state.project)
  }
 }
})
