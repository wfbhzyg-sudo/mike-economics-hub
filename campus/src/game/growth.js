// Read the navigation graph, not bounding rectangles or an inventory of purchases.
import {W,N,xy,level,cells,boundary,river,gate,network} from './architect.js'
export const catalog=[
 ['书香庭院','图书馆、读书亭和树','室内效率 +2',1200],
 ['滨水长廊','亲水台、花箱椅和跨河桥','满意 +1 · 报名 +1',1200],
 ['社团集市','下沉广场、美术摊和天文摊','展卖 +¥100 / 天',1500],
 ['活力体育中心','篮球场、网球场和升旗台','报名 +2',1500],
 ['双院童年记忆','滑梯院、沙池院和树','满意 +2',1500],
 ['樱花大道','相连的三棵春樱粉树，沿路种植','满意 +1 · 报名 +1',1000],
 ['金秋银杏院','两棵银杏和广场或花箱椅','满意 +1',1000],
 ['静音学霸走廊','教室、储物柜和休憩角','该层上课疲劳 −1',1200],
 ['艺体文创角','艺音室、工坊和美术摊','义卖每人 +¥25',1500],
 ['健康护航站','校医室、卫生间和操场或篮球场','满意 +1',1200],
 ['绿色通学口','在西侧前 11 列相邻摆放车棚和灯牌组','报名 +1',1000],
 ['阳光天窗画室','艺音室或图书馆正上方装采光窗','室内效率 +2',1200]
].map(([name,hint,benefit,award],i)=>({id:'c'+(i+1),name,hint,benefit,award}))
export const grants=[
 ['起步建楼','画出并确认第一栋楼',2000],
 ['开班招生','建好教室并招收 12 人',3000],
 ['首次响铃','完成一个校日，查看校务报告',2500],
 ['校园配套','让食堂和运动场地都能从校门到达',4000],
 ['双院风采','发现微景，或建二层楼、坡屋顶',3500]
].map(([name,hint,award],i)=>({id:'g'+(i+1),name,hint,award}))
export const treeStyle=b=>b.style??((b.x*7+b.z*13)&3)
const solid=new Set(['tree','artbooth','astrobooth','booth','bikeshed','stage'])
export function access(b,net){
 if(solid.has(b.kind))return boundary(b).filter(p=>p.b>=0&&!net.shell[p.b]&&isFinite(net.reachable[p.b])).map(p=>p.b)
 return cells(b).filter(i=>isFinite(net.reachable[i]))
}
// A road ending in water is not a bridge. Require both shores to be linked.
function crossing(i,roads){
 const [x,z]=xy(i),step=z>=44?W:1
 if(step===W)return false // southern river is the map edge
 return [-1,1].every(dir=>{
  let j=i
  do{j+=step*dir;if(!roads.has(j)&&j!==gate)return false}while(river(...xy(j)))
  return true
 })
}
export function scenery(s,net){
 const lists={},all={},quiet=new Set(),roads=new Set(s.roads)
 const put=(key,id,points)=>{(lists[key]??=[]).push({id,points})}
 for(const i of roads)if(isFinite(net.reachable[i])&&river(...xy(i))&&crossing(i,roads))put('bridge',-1-i,[i])
 const excluded=new Set(net.blocked)
 for(const b of s.items){
  if(excluded.has(b.id)||['shell','hall','stair','fence','hedge'].includes(b.kind)||!access(b,net).length)continue
  const points=cells(b)
  put(b.kind,b.id,points)
  if(b.kind==='tree'&&treeStyle(b)===1)put('gold',b.id,points)
  if(b.kind==='tree'&&treeStyle(b)===2&&boundary(b).some(p=>roads.has(p.b)&&isFinite(net.reachable[p.b])))put('pink',b.id,points)
 }
 const near=(a,b,r=3)=>a.id!==b.id&&a.points.some(i=>b.points.some(j=>Math.floor(i/N)===Math.floor(j/N)&&Math.abs(i%W-j%W)<=r&&Math.abs(Math.floor(i/W)-Math.floor(j/W))<=r))
 function match(id,x,y,z){
  for(const a of lists[x]||[])for(const b of lists[y]||[]){
   if(id==='c11'&&(a.points.some(i=>i%W>10)||b.points[0]%W>10))continue
   if(!near(a,b,id==='c12'?0:3))continue
   const c=z&&(lists[z]||[]).find(c=>near(a,c)&&near(b,c))
   if(z&&!c)continue
   all[id]=[a.id,b.id,...(c?[c.id]:[])]
   if(id!=='c8')return
   quiet.add(Math.floor(a.points[0]/N))
  }
 }
 match('c1','library','pavilion','tree')
 match('c2','deck','planter','bridge')
 match('c3','plaza','artbooth','astrobooth')
 match('c4','court','tennis','stage')
 match('c5','playground','sandbox','tree')
 const pink=lists.pink||[]
 for(const tree of pink){
  const adjacent=pink.filter(b=>near(b,tree,1))
  if(adjacent.length>=2){all.c6=[tree.id,adjacent[0].id,adjacent[1].id];break}
 }
 for(const base of ['plaza','planter'])match('c7',base,'gold','gold')
 match('c8','class','locker','nook')
 match('c9','artroom','lab','artbooth')
 for(const base of ['field','court'])match('c10',base,'clinic','restroom')
 match('c11','bikeshed','lampsign')
 for(const base of ['library','artroom'])match('c12',base,'skylight')
 const has=n=>Number(!!all['c'+n])
 return {all,quiet,joy:Math.min(4,has(2)+2*has(5)+has(6)+has(7)+has(10)),
  demand:Math.min(3,has(2)+2*has(4)+has(6)+has(11)),efficiency:2*(has(1)+has(12)),
  club:100*has(3),fair:25*has(9),clock:lists.clocktower?2:0}
}
function milestones(s,net){
 return [s.items.some(b=>b.kind==='shell'),net.totals.class>=12&&s.count>=12,s.day>1&&!!s.history.length,
  net.totals.cafe>0&&net.totals.field>0,!!Object.keys(net.spots.all).length||s.items.some(b=>b.kind==='shell'&&(level(b)>0||b.pitched))]
}
// Claim grants only after the school day. Building and removing a wing
// before it ever serves pupils must not leave a cash bonus behind.
export function progress(s,net,legacy=false){
 const met=milestones(s,net),earned=[]
 s.grants=[...(s.grants||[])];s.combos=[...(s.combos||[])]
 for(const item of catalog)if(net.spots.all[item.id]&&!s.combos.includes(item.id)){
  s.combos.push(item.id);if(!legacy)earned.push(item)
 }
 for(const [i,item] of grants.entries()){
  if(s.grants.includes(item.id))continue
  if(!met[i])break
  s.grants.push(item.id);if(!legacy)earned.push(item)
 }
 const amount=earned.reduce((v,x)=>v+x.award,0)
 if(amount){s.funds+=amount;s.bonus=(s.bonus||0)+amount}
 s.appeal=net.spots.demand+net.spots.clock
 return earned
}
export function festival(day){
 if(day%10)return ''
 return day%20?'秋季校园文化节':'春季校运会'
}
export const honors=['初创学校','新芽初成','双院书香','示范名校']
export function targets(s){
 const days=s.history,latest=days.at(-1),week=days.slice(-5),ten=days.slice(-10),n=s.count,q=latest?.quality||0,j=latest?.joy||0,d=s.combos?.length||0
 const full=rows=>rows.every((r,i)=>r.day===s.day-rows.length+i&&r.cash)
 return [
  [['在校 12 人',n>=12],['完整一周经营不亏损',week.length===5&&full(week)&&latest.day%5===0&&week.reduce((v,r)=>v+r.income-r.upkeep,0)>=0],['满意度 70',j>=70]],
  [['在校 36 人',n>=36],['全员热餐、体育和住宿',!!latest?.n&&[latest.meals,latest.played,latest.slept].every(v=>v===latest.n)],['教学质量 75',q>=75],['发现 3 处微景',d>=3],['满意度 80',j>=80]],
  [['在校 60 人',n>=60],['连续 10 天无人转学',ten.length===10&&full(ten)&&ten.every(r=>r.leaving===0)],['教学质量 85',q>=85],['发现 6 处微景',d>=6],['满意度 88',j>=88]]
 ]
}
export function assess(s){
 const test=targets(s)[s.stars||0]
 if(test&&test.every(([,ok])=>ok)){
  s.stars=(s.stars||0)+1
  s.honors=[...(s.honors||[]),s.day-1]
  return true
 }
 return false
}

// Preserve any awards earned in a legacy school without paying them a second time.
export function accepted(before,after,net){
 if(!before.grants&&before.items.length){
  const snapshot={...before}
  progress(snapshot,network(before),true)
  after.grants=snapshot.grants;after.combos=snapshot.combos
 }
 after.grants??=[]
 after.combos??=[]
 after.appeal=net.spots.demand+net.spots.clock
 return []
}
export function endDay(s,net){
 const r=s.history.at(-1)
 const prizes=r&&r.taught>=2*r.n?progress(s,net,!s.grants):[]
 assess(s)
 return prizes
}
