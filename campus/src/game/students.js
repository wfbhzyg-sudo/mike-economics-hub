import {gate,N,xy,types} from './architect.js'
import {access} from './growth.js'
const surnames='林苏周沈许陆方唐江梁夏顾'
const given=['小川','星禾','清越','一诺','望舒','青舟']
const interests=[
 ['书虫','library','pavilion'],['运动健将','playground','sandbox','court','field','tennis'],
 ['社团达人','artbooth','astrobooth','plaza'],['校园画家','deck','planter','artroom'],['午睡能手','planter','pavilion','nook']
]
export function student(i){
 return {name:surnames[i%12]+given[Math.floor(i/12)],trait:interests[i%5][0]}
}
// Only open the extra session when there is somewhere to go. Stalls are solid,
// so visitors stop at an accessible outside edge. Each activity has finite space.
export function clubs(s,net,from){
 const places=[]
 const options=interests.flatMap(a=>a.slice(1))
 for(const b of s.items)if(options.includes(b.kind)&&!net.blocked.includes(b.id)){
  const stops=access(b,net)
  if(stops.length)places.push({b,stops,n:0})
 }
 if(!places.some(p=>!['court','field','tennis','nook'].includes(p.b.kind)))return
 const names=[]
 const destinations=from.map((cell,i)=>{
  if((i+s.day)%4===0)return cell
  const wish=interests[i%5].slice(1)
  const choices=places.filter(v=>v.n<Math.min(10,v.stops.length*2))
  const match=choices.filter(v=>wish.includes(v.b.kind))
  const pool=match.length?match:choices
  const spot=pool[(s.day+Math.floor(i/5)+i)%pool.length]
  if(!spot)return cell
  names[i]=types[spot.b.kind].label
  return spot.stops[spot.n++%spot.stops.length]
 })
 if(names.length)return {destinations,names}
}
export function outside(net,cell,rain){
 return !!rain&&cell<N&&!net.shell[cell]&&!net.covered.has(cell)
}
// A short connected walk from each gathering point. Never cross a wall,
// occupy a proposed construction site, or calculate a route inside the ticker.
export function strolls(s,net){
 const starts=[gate,...net.facilities.filter(b=>b.kind==='field').map(b=>b.targets[0]),
  ...s.items.filter(b=>b.kind==='plaza').flatMap(b=>access(b,net)),...s.roads]
 const outdoor=i=>i<N&&!net.shell[i]&&isFinite(net.reachable[i])
 const spots=starts.filter(outdoor)
 return Array.from({length:Math.min(s.count,12,6+Math.floor(s.count/10))},(_,i)=>{
  const path=[spots[(i*7)%spots.length]]
  for(let j=0;j<8;j++){
   const next=net.adjacency[path.at(-1)].filter(v=>outdoor(v)&&!path.includes(v))
   if(!next.length)break
   path.push(next[(i+j)%next.length])
  }
  return path.concat(path.slice(1,-1).reverse())
 })
}
export function walk(path,i,t,net,rain){
 const p=(t*.61+i*.957)%path.length,k=Math.floor(p),f=p-k
 const a=path[k],b=path[(k+1)%path.length],[x,z]=xy(a),[u,v]=xy(b)
 return {i,x:(x+.5+(u-x)*f)*3+Math.cos(i)*.48,z:(z+.5+(v-z)*f)*3+Math.sin(i)*.48,dir:Math.atan2(u-x,v-z),
  umbrella:outside(net,f<.5?a:b,rain),walking:a!==b,walk:t*8+i,y:.21}
}
