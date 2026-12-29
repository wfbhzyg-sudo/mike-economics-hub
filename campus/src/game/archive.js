// Shared schools stay in a temporary playground. No account data, tokens, ranking
// writes or undo trail cross the boundary. Revalidate geometry before showing it.
import {types,restoreItems,inMap,N,W,H,xy,network,schoolDay} from './architect.js'
import {books,teacher,fees,subjects} from './management.js'
import {validProjects} from './projects.js'
import {catalog,grants,progress} from './growth.js'
export function archive(s){
 const keys=['name','day','funds','items','roads','covers','count','seq','joy','shift','beds','history','office','decision','used','disposal','bonus','grants','combos','stars','honors','project','medals']
 return JSON.stringify({format:'NEBS-1',state:Object.fromEntries(keys.map(k=>[k,s[k]]))})
}
function check(v){if(!v)throw Error('文件不是可用的 NEBS 校园存档')}
const int=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max
function safe(value,depth=0){
 check(depth<16)
 if(value&&typeof value==='object'){
  for(const [k,v] of Object.entries(value)){
   check(!Object.hasOwn(Object.prototype,k)&&k!=='prototype'&&!/[<>&]/.test(k))
   safe(v,depth+1)
  }
 }else if(typeof value==='string')check(!/[<>\x00-\x1f]/.test(value)&&value.length<256)
 else if(typeof value==='number')check(Number.isFinite(value)&&Math.abs(value)<1e12)
}
// Local slots also pass the structural checks, but do not replay a school
// day or change milestones during menu startup.
export function restoreState(s){
 safe(s)
 check(typeof s.name==='string'&&s.name.length<=48&&int(s.day,1e7)&&s.day&&int(s.count,72)&&int(s.joy,100)&&Number.isFinite(s.funds))
 check(Array.isArray(s.items)&&s.items.length<=N*2&&Array.isArray(s.history)&&s.history.length<=100&&Array.isArray(s.beds))
 const ground=list=>Array.isArray(list)&&list.length<=N&&list.every(i=>int(i,N-1)&&inMap(...xy(i)))&&new Set(list).size===list.length
 check(ground(s.roads)&&ground(s.covers||[])&&(!s.covers||s.covers.every(i=>s.roads.includes(i))))
 const o=books(s)
 check(Array.isArray(o.staff)&&o.staff.every(id=>teacher(id))&&new Set(o.staff).size===o.staff.length&&fees.includes(o.fee)&&int(o.admitted,72))
 for(const plan of Object.values(o.plans))check(Array.isArray(plan)&&plan.length===4&&plan.every(r=>Object.hasOwn(subjects,r.subject)&&(r.teacher==='auto'||teacher(r.teacher))))
 check(int(s.stars||0,3)&&Array.isArray(s.honors||[]))
 for(const [values,list] of [[s.grants,grants],[s.combos,catalog]])check(!values||Array.isArray(values)&&new Set(values).size===values.length&&values.every(id=>list.some(i=>id===i.id)))
 const ids=new Set()
 for(const b of s.items){
  check(int(b.id,1e7)&&b.id&&!ids.has(b.id)&&Object.hasOwn(types,b.kind)&&types[b.kind].min)
  check(int(b.level??0,63)&&int(b.x,W-1)&&int(b.z,H-1)&&int(b.w,W)&&int(b.d,H)&&b.w&&b.d)
  if(b.tiles!=null)check(Array.isArray(b.tiles)&&b.tiles.length&&new Set(b.tiles).size===b.tiles.length&&b.tiles.every(i=>int(i,N-1)&&i%W<b.w&&i<W*b.d))
  if(b.kind==='stair')check(['straight','corner','return'].includes(b.style||'straight')&&int(b.dir??0,3))
  if(b.kind==='tree')check(int(b.style??0,3))
  if(types[b.kind].turn)check(int(b.rot??0,3))
  if(b.openings)check(Array.isArray(b.openings)&&b.openings.every(p=>int(p.side,3)&&int(p.u,b.w-1)&&int(p.v,b.d-1)&&['window','wall','door'].includes(p.type)))
  if(b.door)check(int(b.door.side,3))
  ids.add(b.id)
 }
 s.seq=Math.max(int(s.seq,1e7)?s.seq:1,Math.max(0,...ids)+1)
 s.office=o
 if(s.used)check(Array.isArray(s.used.covers)&&Object.values(s.used.items).every(pair=>Array.isArray(pair)&&pair.length===2&&pair.every(Number.isFinite)))
 for(const r of s.history)check(int(r.day,s.day)&&int(r.n,72)&&r.n&&Number.isFinite(r.income)&&Number.isFinite(r.upkeep)&&(!r.cash||r.conditions&&r.revenue&&r.costs&&r.mood))
 check(validProjects(s))
 const items=restoreItems(s)
 check(items)
 s.items=items
 return s
}
export function readArchive(data){
 check(data.length<=1400000)
 const file=JSON.parse(data);check(file.format==='NEBS-1')
 const s=restoreState(file.state)
 const net=network(s)
 if(!s.grants)progress(s,net,true)
 schoolDay(s,net)
 return s
}
