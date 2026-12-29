// Economy in thousands. Walking graph follows the paved axes in plan.js.
export const sites={
 five:{name:'5 号教学楼',x:66,z:166,w:56,d:23,h:13,cost:26,info:'第一批 24 个学位。新生从校门入校。'},
 cafe:{name:'学生食堂',x:166,z:89,w:53,d:24,h:8,cost:18,info:'午餐由自带便当改为热饭。一个窗口每秒接待 3 人，排队太久可以加开窗口。'},
 dorm:{name:'7 号宿舍',x:167,z:139,w:53,d:20,h:17,cost:19,info:'前 24 名学生住校。放学后入住，次日从宿舍出发。每 4 人每天增加 1 千元住宿收入。'},
 field:{name:'田径场',x:257,z:186,w:81,d:163,h:1,cost:23,info:'开放跨河体育课，每天最多 36 人参加。学生经步桥进入球场跑步。'},
 yard:{name:'双院教学区',x:61,z:86,w:76,d:56,h:14,cost:32,info:'开放 2 号、4 号楼和双院，增加 24 个学位。新班从东侧院门通行。'},
 hall:{name:'综合楼',x:145,z:246,w:92,d:38,h:12,cost:26,info:'开设放学工坊，每天最多 36 人参加。每 3 位参与者带来 1 千元义卖收入。'},
 staff:{name:'教工宿舍',x:121,z:165,w:18,d:70,h:12,cost:14,info:'教师驻校后，工坊扩容至 72 人，每日招新名额增加 12 人。'},
 north:{name:'1 号教学楼',x:68,z:18,w:69,d:14,h:13,cost:36,need:'yard',info:'增加最后 24 个学位。新班从北楼沿主路去食堂，离食堂更远。'},
 south:{name:'6 号宿舍',x:167,z:188,w:53,d:20,h:17,cost:25,need:'dorm',info:'再开放 48 个床位。住在这里的同学经南路返回宿舍。'},
 courts:{name:'多功能球场',x:257,z:82,w:80,d:40,h:2,cost:17,need:'field',info:'体育课再容纳 36 人。第二组经北桥去球场，与田径队分开训练。'}
}
export const ids=Object.keys(sites)
export const fmt=n=>'¥'+(n*1000).toLocaleString('en-US')
export function fresh(){return {day:1,funds:56,count:0,joy:65,built:[],residents:0,admitted:0,shift:false,history:[],project:null,won:false}}
export function stats(s){
 const has=id=>s.built.includes(id)
 const seats=24*(+has('five')+has('yard')+has('north'))
 return {seats,beds:24*has('dorm')+48*has('south'),sports:36*(+has('field')+has('courts')),clubs:has('hall')?(has('staff')?72:36):0,
 maxNew:Math.min(seats-s.count,Math.max(0,12+12*has('staff')+12*(s.joy>=80)-s.admitted)),cost:s.built.length,has}
}
export const grantCost=id=>Math.ceil(.6*sites[id].cost)
export function pledge(s,id){
 if(s.active||s.report||!s.count||!sites[id])return false
 if(s.project===id){
  s.funds+=grantCost(id);s.project=null;return true
 }
 if(locked(s,id,true))return false
 s.funds-=grantCost(id);s.project=id;return true
}
export function locked(s,id,joint=false){
 const {has}=stats(s),b=sites[id]
 if(has(id))return '已建成'
 if(s.project===id)return '已安排共建'
 if(joint&&s.project)return '已有共建项目'
 if(id!=='five'&&!has('five'))return '先建 5 号教学楼'
 if(id!=='five'&&!s.count)return '先招收第一班'
 if(b.need&&!has(b.need))return '先建'+sites[b.need].name
 const price=joint?grantCost(id):b.cost
 return s.funds<price?'还差 '+fmt(price-s.funds):''
}
export function recruit(s){
 if(stats(s).maxNew<12)return false
 s.count+=12;s.admitted+=12;return true
}
export const points={
 gate:[24,213],junction:[41,213],west:[41,183],five:[66,177],fore:[66,183],
 southway:[101,207],cross:[101,183],square:[101,122],door:[101,86],top:[101,30],
 yard:[94,86],north:[85,25],front:[85,30],lunch:[165,122],cafe:[165,102],
 staff:[123,129],staffturn:[123,122],dormturn:[168,122],dorm:[168,129],
 south:[168,198],southturn:[168,207],hallturn:[132,207],hall:[132,226],
 ne:[197,122],me:[197,166],se:[197,207],nb:[222,122],mb:[222,166],sb:[222,207],
 field:[229,187],courts:[222,100],training:[222,187]
}
const links=[
 'gate junction west fore cross square door top front north','fore five','door yard',
 'square staffturn lunch dormturn ne me se southturn hallturn southway cross',
 'staffturn staff','lunch cafe','dormturn dorm','hallturn hall','southturn south',
 'ne nb courts','me mb training field','se sb training'
]
const graph={}
for(const line of links){
 let prev
 for(const id of line.split(' ')){
  graph[id]??=[]
  if(prev){graph[id].push(prev);graph[prev].push(id)}
  prev=id
 }
}
const dist=([x,z],[a,b])=>Math.hypot(x-a,z-b)
const cache=new Map()
export function route(start,end){
 const key=start+'-'+end
 if(cache.has(key))return cache.get(key)
 const d={[start]:0},prev={},open=new Set([start])
 while(open.size){
  const a=[...open].sort((a,b)=>d[a]-d[b])[0];open.delete(a)
  if(a===end)break
  for(const b of graph[a]){
   const cost=d[a]+dist(points[a],points[b])
   if(cost<(d[b]??Infinity)){d[b]=cost;prev[b]=a;open.add(b)}
  }
 }
 if(!(end in d))throw Error('未连通 '+key)
 const out=[]
 for(let at=end;at;at=prev[at])out.unshift(points[at])
 cache.set(key,out);return out
}
export const where=id=>id==='gate'?'校门':sites[id].name
export const school=i=>['five','yard','north'][Math.floor(i/24)]
const home=(i,n)=>i>=n?'gate':i<24?'dorm':'south'
export const phases=[
 ['07:30','到校上课','从校门或宿舍去教室'],['11:40','午餐','前往食堂取餐'],['13:00','午后返班','回教室自习'],
 ['15:20','体育课','过桥参加训练'],['16:25','课后活动','参加工坊或回班'],['17:30','放学','回宿舍或离校']
]
export function jobs(s,i){
 const {beds,sports,clubs,has}=stats(s),room=school(i)
 const order=(i+12*(s.day-1))%s.count
 return [home(i,s.residents),room,has('cafe')?'cafe':room,room,
  order<sports?(order<36?'field':'courts'):room,s.project&&order<12?s.project:order<clubs?'hall':room,home(i,beds)]
}
function pitchSpot(i,id){
 if(id==='field')return [234+(i%6)*8,151+Math.floor(i/6)*13]
 return [220+(i%6)*13.9,66+Math.floor(i/6)*6.1]
}
function lane(path,i){
 const a=((i%3)-1)*1.24
 return path.map(([x,z],j)=>{
  if(!j||j===path.length-1)return [x,z]
  const [px,pz]=path[j-1],[nx,nz]=path[j+1]
  return [x+(pz!==nz?a:0),z+(px!==nx?a:0)]
 })
}
export function travel(path,elapsed,speed){
 let left=Math.max(0,elapsed)*speed
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[X,Z]=path[i],d=dist(path[i-1],path[i])
  if(left<d)return {x:x+(X-x)*left/d,z:z+(Z-z)*left/d,dir:Math.atan2(X-x,Z-z),done:false}
  left-=d
 }
 const [x,z]=path.at(-1);return {x,z,dir:0,done:true}
}
const duration=(p,v)=>p.slice(1).reduce((t,b,i)=>t+dist(p[i],b)/v,0)
export function trip(s,i,phase){
 const sequence=jobs(s,i),from=sequence[phase],to=sequence[phase+1]
 const path=lane(route(from,to),i),slot=(i+12*(s.day-1))%s.count
 if(s.project&&slot<12&&(phase===4||phase===5)){
  const [x,z]=points[s.project],dx=(i%4-1.5)*1.5,dz=1+Math.floor(i%12/4)*1.35
  const spot=s.project==='yard'?[x+dz,z+dx]:[x+dx,z+(['north','cafe','south','courts'].includes(s.project)?dz:-dz)]
  if(phase===4)path.push(spot)
  else path.unshift(spot)
 }
 if(phase===3&&to!==from)path.push(pitchSpot(slot%36,to))
 if(phase===4&&['field','courts'].includes(from))path.unshift(pitchSpot(slot%36,from))
 const speed=17+(i*17%7)*.3
 const start=from===to?0:Math.floor((i%24)/3)*.27+(i%3)*.05+Math.floor(i/24)*.36+(s.shift&&phase===1?Math.floor(i/12)*2.1:0)
 const arrival=start+duration(path,speed)
 return {i,from,to,path,start,arrival,speed,served:0}
}
// Queue service, arrivals, and visitor counters share a single simulation clock.
export function startDay(s){
 if(!s.count||s.active||s.report)return false
 s.active={phase:0,t:0,window:false,meals:0,played:0,work:0,slept:0,legs:0,peak:0}
 return true
}
export function flow(s){
 const a=s.active
 const trips=Array.from({length:s.count},(_,i)=>trip(s,i,a.phase))
 const walkers=trips.filter(t=>t.from!==t.to)
 let finish=Math.max(0,...trips.map(t=>t.arrival))+(a.phase===3?3.8:1.1)
 const project=a.phase===4?s.project:null
 const ready=project?Math.max(...walkers.filter(t=>t.to===project).map(t=>t.arrival)):0
 if(project)finish=Math.max(finish,ready+5)
 const lunch=a.phase===1&&walkers.length>0
 const limit=s.shift?30:19
 if(lunch)finish=Math.max(...trips.map(t=>t.arrival),limit)+.65
 if(!walkers.length)finish=1.55
 return {trips,walkers,finish,lunch,limit,project,ready}
}
export function openWindow(s){
 const a=s.active
 if(a?.phase!==1||!s.built.includes('cafe')||a.window||s.funds<2||a.t>=(s.shift?30:19))return false
 a.window=true;s.funds-=2;return true
}
export function tick(s,f,dt){
 const a=s.active
 a.t+=dt
 if(f.lunch){
  const q=f.walkers.filter(t=>!t.served&&t.arrival<=a.t).sort((u,v)=>u.arrival-v.arrival||u.i-v.i)
  a.peak=Math.max(a.peak,q.length)
  if(q.length&&a.t<=f.limit){
   a.credit=(a.credit||0)+dt*(a.window?6:3)
   while(a.credit>=1&&q.length){
    const t=q.shift();t.served=a.t;a.meals++;a.credit--
   }
  }else a.credit=0
  if(a.meals===s.count)f.finish=Math.min(f.finish,a.t+1.45)
 }
 if(a.t+1e-6<f.finish)return false
 a.legs+=f.walkers.length
 if(a.phase===3)a.played=f.walkers.length
 if(a.phase===4)a.work=f.walkers.filter(t=>t.to==='hall'&&s.project!=='hall').length
 if(a.phase===5){
  a.slept=f.walkers.filter(t=>t.to!=='gate').length
  settle(s,a)
 }else{
  a.phase++;a.t=0
 }
 return true
}
function settle(s,a){
 const n=s.count
 const score=Math.round(8*a.meals/n+6*a.played/n+4*a.slept/n+3*a.work/n-5)
 const change=Math.max(-s.joy,Math.min(100-s.joy,score))
 s.joy=Math.max(0,Math.min(100,s.joy+change))
 const tuition=Math.ceil(n*.65)+5,boarding=Math.floor(a.slept/4),club=Math.floor(a.work/3)
 const expenses=stats(s).cost+Math.ceil(a.meals/6)+Number(s.shift&&s.built.includes('cafe'))*2
 const net=tuition+boarding+club-expenses
 s.funds+=net
 const project=s.project
 if(project){s.built.push(project);s.project=null}
 const won=!s.won&&n===72&&s.built.length===ids.length&&a.meals===n&&a.played===n&&a.slept===n&&s.joy>=85
 if(won)s.won=true
 const r={project,day:s.day,count:n,legs:a.legs,meals:a.meals,slept:a.slept,played:a.played,work:a.work,peak:a.peak,change,tuition,boarding,club,expenses,net,window:a.window,won}
 s.residents=a.slept;s.history.push(r);s.report=r;s.active=null
}
export function tomorrow(s){
 if(!s.report)return
 s.day++;s.admitted=0;s.report=null
}
