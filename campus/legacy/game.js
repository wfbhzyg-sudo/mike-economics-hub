export const catalog={
 art:{title:'美术摊',cost:6,w:4,d:2,desc:'美术社招新 · 远离拱门更通畅'},
 star:{title:'天文摊',cost:6,w:4,d:2,desc:'天文社招新 · 远离拱门更通畅'},
 seat:{title:'长椅',cost:3,w:4,d:2,desc:'花园院休憩 · 前四张各 +2 活力'},
 tree:{title:'香樟',cost:4,w:2,d:2,desc:'为花园院遮阴 · 前三棵各 +2 活力'},
 tent:{title:'凉亭',cost:9,w:4,d:4,desc:'午间休息 · 解锁第二天避暑方案'},
 lab:{title:'创作工坊',cost:32,w:8,d:6,desc:'室内活动 · 首日和第三天可分流'}
}
export const days=[
 {title:'双院招新日',sky:'晴转雨',heading:'雨落在社团摊位上',story:'美术社的画纸快淋湿了。两个社团都想搬到拱廊里，午餐的队伍也快到了。',base:8,
 options:[
  {name:'开放创作工坊',note:'美术社进室内',need:'lab',rate:6,trust:4,joy:2,fee:0},
  {name:'临租展厅',note:'把展位移出拱廊',rate:6,trust:2,joy:1,fee:6},
  {name:'分班错峰',note:'午休缩短 3 分钟',extra:3,rate:0,trust:0,joy:-3,fee:0},
  {name:'让社团先完成招新',note:'接受部分学生晚到',rate:0,trust:-1,joy:4,fee:0}]},
 {title:'树荫下的午休',sky:'晴热',heading:'今天的阳光有点晒',story:'学生会在花园里办读书会，孩子们却都跑到拱门下乘凉。怎样让出通道？',base:10,
 options:[
  {name:'把读书会搬到凉亭',note:'留出通道',need:'tent',rate:5,trust:3,joy:4,fee:0},
  {name:'加开冷饮补给点',note:'志愿者引导队伍',rate:4,trust:1,joy:3,fee:5},
  {name:'轮流进花园',note:'压缩自由活动 2 分钟',extra:2,rate:0,trust:0,joy:-2,fee:0}]},
 {title:'家长开放日',sky:'晴朗',heading:'家长们提前到了',story:'来访的家长想看学生的作品。再过六分钟就是午餐时间，拱廊快站满了。',base:8,
 options:[
  {name:'工坊开放体验课',note:'室内展示学生作品',need:'lab',rate:6,trust:5,joy:2,fee:0},
  {name:'安排校外导览',note:'请讲解员引导家长',rate:5,trust:1,joy:1,fee:8},
  {name:'调整参观顺序',note:'午间多留 3 分钟',extra:3,rate:0,trust:-1,joy:-2,fee:0}]}
]
export const initial=()=>({day:0,money:58,trust:76,joy:70,items:[{id:'star',x:-6,z:7,a:0}],history:[]})
export const size=o=>o.a%2?[catalog[o.id].d,catalog[o.id].w]:[catalog[o.id].w,catalog[o.id].d]
export const rect=o=>[o.x,o.z,...size(o)]
export const fmt=k=>'¥'+(k*1000).toLocaleString('en-US')
export const delta=k=>k>0?'+'+k:String(k)
export const idx=(x,z)=>Math.floor(x+30)+60*Math.floor(z+14)
export const pos=i=>[i%60-29.5,Math.floor(i/60)-13.5]
export const obstacles=[[0,-8,6,12],[0,8,6,12],[-20,3,12,10],[19,4,14,12],[-6.5,-10.6,2.6,3.3],...[-26,-12,12,26].flatMap(x=>[[x,-11,4,4],[x,12,2,2]])]
export const close=o=>['art','star'].includes(o.id)&&Math.abs(o.x)-size(o)[0]/2<10&&Math.abs(o.z)-size(o)[1]/2<10
function overlap([x,z,w,h],[X,Z,W,H]){return Math.abs(x-X)*2<w+W&&Math.abs(z-Z)*2<h+H}
export function grid(items){
 let g=new Uint8Array(1680)
 for(const [x,z,w,d] of [...obstacles,...items.map(rect)])
  for(let i=Math.floor(x-w/2);i<x+w/2;i++)for(let j=Math.floor(z-d/2);j<z+d/2;j++)g[idx(i,j)]=1
 return g
}
export function field(g,from){
 const prev=new Int16Array(g.length).fill(-1),q=new Int16Array(g.length)
 let h=0,t=1;q[0]=from;prev[from]=from
 while(h<t){
  const i=q[h++]
  for(const j of [i+1,i-1,i-60,i+60]){
   if(j>=0&&j<g.length&&!g[j]&&prev[j]<0&&Math.abs(j%60-i%60)<2){q[t++]=j;prev[j]=i}
  }
 }
 return prev
}
export function path(g,x,z,end){
 let start=idx(x,z)
 const p=field(g,end)
 if(p[start]<0)return []
 const pts=[]
 while(start!==end){start=p[start];pts.push(pos(start))}
 return pts
}
export function valid(items,o,money){
 const rec=rect(o),[x,z,w,h]=rec
 if(catalog[o.id].cost>money)return '预算不足'
 if(Math.abs(x)+w/2>28||Math.abs(z)+h/2>12)return '请放在院内'
 if(['lab','star','art'].includes(o.id)&&items.some(i=>i.id===o.id))return '已有'+catalog[o.id].title+'，可以搬迁'
 if(overlap(rec,[0,0,18,12]))return '这里要留给午间队伍'
 if(overlap(rec,[0,0,6,28])||obstacles.some(r=>overlap(rec,r))||items.some(i=>overlap(rec,rect(i))))return '位置被占用'
 const g=grid([...items,o]),p=field(g,idx(0,0))
 if(g.some((v,i)=>!v&&p[i]<0))return '不能封闭步行区'
 return ''
}
export function goals(s){
 const has=id=>s.items.some(i=>i.id===id)
 const east=id=>s.items.filter(i=>i.x>0&&i.id===id).length
 return [
 [['天文社设摊',has('star')],['摆好美术摊',has('art')]],
 [['花园院添 2 张长椅',east('seat')>=2],['花园院种 1 棵香樟',east('tree')>=1]],
 [['建成创作工坊',has('lab')],['两个社团均开放',has('art')&&has('star')]]
 ][s.day]
}
export function forecast(s,opt={}){
 let loss=s.items.filter(close).length*2
 let rate=days[s.day].base+(opt.rate||0)-loss,minutes=6+(opt.extra||0)
 return {rate,minutes,loss,onTime:Math.min(72,rate*minutes)}
}
export function report(s,opt){
 const {rate,minutes,onTime}=forecast(s,opt),miss=72-onTime,done=goals(s).every(a=>a[1])
 const n=id=>s.items.filter(o=>o.id===id).length
 const income=9+(done?6:0)+(miss?0:3),maint=n('lab')*2+n('tent')
 const trust=opt.trust+(done?3:-2)+(miss?-Math.ceil(miss/5):2)
 const joy=opt.joy+2*(Math.min(4,n('seat'))+Math.min(3,n('tree')))+n('tent')-Math.ceil(miss/6)-2
 const badges=+done+Number(!miss)+Number(s.money-opt.fee+income-maint>=10&&s.joy+joy>=70)
 return {rate,minutes,onTime,done,trust,joy,income,maint,badges,name:opt.name,fee:opt.fee}
}
export function settle(s,r){
 const clamp=x=>Math.max(0,Math.min(x,100))
 return {...s,money:s.money+r.income-r.maint-r.fee,joy:clamp(s.joy+r.joy),trust:clamp(s.trust+r.trust),history:s.history.concat(r)}
}
