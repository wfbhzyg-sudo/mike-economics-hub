import {accepted,endDay,progress} from '../src/game/growth.js'
import {changes,revert} from './undo.js'
import {fresh,edit,network,schoolDay,settle,W,H,N,types,drawable} from '../src/game/architect.js'
import {manage} from '../src/game/management.js'
import {decide} from '../src/game/calendar.js'
import {score} from '../src/game/ranking.js'
import {modelCampus} from '../src/game/nebs.js'

// Reconstruct edits from an allowlist. Clients never supply budgets, scores,
// saved state, memberships, parent relationships or undo snapshots.
function check(ok){if(!ok)throw Error('invalid action')}
const int=(x,max)=>Number.isInteger(x)&&x>=0&&x<max
const pair=p=>Array.isArray(p)&&p.length===2&&int(p[0],W)&&int(p[1],H)
function construction(s,op){
 const {type,id,box:b}=op
 if(['cover','uncover','road','erase'].includes(type)){
  check(pair(op.a)&&pair(op.b))
  return {type,a:op.a,b:op.b}
 }
 const old=s.items.find(v=>v.id===id)
 check(type==='add'?id==null&&s.items.length<420:!!old)
 if(type==='remove')return {type,id}
 if(type==='opening'){
  const {mode,segment:p}=op
  check(['reset','door','window','wall'].includes(mode))
  if(mode==='reset')return {type,id,mode}
  check(int(p.side,4)&&int(p.u,W)&&int(p.v,H))
  return {type,id,mode,segment:{side:p.side,u:p.u,v:p.v}}
 }
 check(['add','move','resize','update','reshape'].includes(type))
 const kind=old?.kind??b.kind
 check(typeof kind==='string'&&Object.hasOwn(types,kind)&&types[kind].min)
 const box={}
 if(!old){
  const l=b.level??0
  check(int(l,8))
  Object.assign(box,{kind,level:l})
 }
 if(kind==='tree'&&b.style!==undefined){check(int(b.style,4));box.style=b.style}
 if(kind==='shell'&&typeof b.pitched==='boolean')box.pitched=b.pitched
 if(types[kind].turn&&b.rot!==undefined){
  check(int(b.rot,4));box.rot=b.rot
  if(type==='update'){
   check(int(b.w,W+1)&&int(b.d,H+1))
   box.w=b.w;box.d=b.d
  }
 }
 if(type==='update'&&kind!=='stair'){
  if(b.door===null)box.door=null
  if(types[kind].seat&&typeof b.rot==='boolean'||kind==='nook'&&int(b.rot,4))box.rot=b.rot
  if(kind==='cafe'&&typeof b.counter==='boolean')box.counter=b.counter
  if(b.custom){
   check(types[kind].seat&&b.custom.constructor===Object)
   for(const [key,v] of Object.entries(b.custom)){
    const [x,z]=key.split(',').map(Number)
    check(int(x,old.w)&&int(z,old.d)&&key===x+','+z&&typeof v==='boolean')
   }
   box.custom=b.custom
  }
 }else if(type==='move'){
  check(int(b.x,W)&&int(b.z,H))
  Object.assign(box,{x:b.x,z:b.z})
 }else if(type==='resize'){
  check(!old.tiles&&kind!=='stair'&&int(b.w,W+1)&&int(b.d,H+1))
  Object.assign(box,{w:b.w,d:b.d})
 }else if(type==='update'&&typeof b.reverse==='boolean'&&b.x===undefined){
  box.reverse=b.reverse
 }else{
  check(type!=='reshape'||drawable(kind))
  check(int(b.x,W)&&int(b.z,H)&&int(b.w,W+1)&&int(b.d,H+1))
  Object.assign(box,{x:b.x,z:b.z,w:b.w,d:b.d,tiles:b.tiles??null})
  if(b.tiles!=null){
   check((drawable(kind)||kind==='stair')&&Array.isArray(b.tiles)&&b.tiles.length&&b.tiles.length<=N&&new Set(b.tiles).size===b.tiles.length)
   check(b.tiles.every(i=>int(i,N)&&i%W<b.w&&i<b.d*W))
  }
  if(kind==='stair'){
   check(['straight','corner','return'].includes(b.style)&&int(b.dir,4))
   Object.assign(box,{style:b.style,dir:b.dir,mirror:!!b.mirror,reverse:!!b.reverse})
  }
 }
 return {type,id,box}
}
export function transition({state:s,trail,owner,action:a}){
 let next
 if(!s&&owner&&a.type==='initial')return {state:modelCampus()}
 if(a.type==='reset'){next=fresh();trail=[]}
 else if(a.type==='undo'){
  check(trail.length)
  next=revert(s,trail.pop())
 }else if(a.type==='rename'){
  check(typeof a.name==='string'&&a.name.trim()&&a.name.length<=16&&!/[\x00-\x1f<>]/.test(a.name))
  next={...s,name:a.name.trim()}
 }else if(a.type==='settle'){
  const graph=network(s)
  if(!s.grants&&s.items.length)progress(s,graph,true)
  const day=schoolDay(s,graph)
  check(day&&s.day===a.day)
  settle(s,day);endDay(s,graph);next=s;trail=[]
  next.history=next.history.slice(-100)
 }else{
  if(a.type==='edit')next=edit(s,construction(s,a.op)).state
  if(a.type==='decide')next=decide(s,a.id).state
  if(a.type==='shift'&&typeof a.on==='boolean')next={...s,shift:a.on}
  if(a.type==='office'){
   check(typeof a.op.subject==='string'||a.op.subject===undefined)
   check(typeof a.op.key==='string'||a.op.key===undefined)
   const graph=network(s),source={...s}
   if(!s.grants&&s.items.length)progress(source,graph,true)
   next=manage(source,graph.totals,a.op,graph).state
  }
  check(next)
  if(a.type==='edit'||a.type==='office'&&a.op.type==='admit')accepted(s,next,network(next))
  trail=[...trail.slice(-11),changes(s,next)]
 }
 check(JSON.stringify(next).length<420000)
 return {state:next,score:score(next),trail}
}
