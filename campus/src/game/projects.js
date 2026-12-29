// Five completed school days, never real time. Progress is derived on settlement.
// The first three medals are permanent. Masters have a rotating second brief.
export const projects=[
 {id:'meal',name:'热饭计划',color:'#b64e32',perk:'午餐延长 2 秒',tip:'加装取餐窗，或把食堂挪到教室旁。',
  goal:t=>'热餐覆盖 ≥ '+[90,95,100][t]+'%',check:(r,t)=>r.meals*100>=r.n*[90,95,100][t]},
 {id:'read',name:'阅读之光',color:'#2e6380',perk:'学习效率 +3',tip:'建图书馆、调课，给教室加外窗。',
  goal:t=>'图书馆启用，成果 ≥ '+[60,72,82][t],check:(r,t,net)=>net.totals.library>0&&r.learning>=[60,72,82][t]},
 {id:'sport',name:'全校运动会',color:'#31765d',perk:'满意度 +2',tip:'给每班安排体育课，错开场地。',
  goal:t=>'体育参与 ≥ '+[85,95,100][t]+'%',check:(r,t)=>r.played*100>=r.n*[85,95,100][t]},
 {id:'art',name:'手作工坊',color:'#805789',perk:'义卖每人 +¥30',tip:'工坊课错峰，银章起还需要艺音室。',
  goal:t=>(t?'艺音室启用，':'')+'工坊参与 ≥ '+[75,90,100][t]+'%',check:(r,t,net)=>(!t||net.totals.artroom>0)&&r.work*100>=r.n*[75,90,100][t]},
 {id:'aid',name:'普惠学堂',color:'#ac6524',perk:'次日报名 +3',tip:'精简代课，用工坊或住宿弥补学费差额。',
  goal:t=>'学费 ≤ ¥'+(t?400:600)+'，扣除专项经费前不亏',check:(r,t)=>r.fee<=(t?400:600)&&r.income>=r.upkeep-(r.costs.project||0)},
 {id:'leaf',name:'静谧窗台',color:'#527528',perk:'满意度 +2',tip:'让绿篱隔开球场，沿外墙设置教室。',
  goal:t=>'采光 ≥ '+[40,55,65][t]+'，噪音 ≤ '+[35,28,22][t],check:(r,t)=>r.conditions.light>=[40,55,65][t]&&r.conditions.noise<=[35,28,22][t]}
]
export const projectById=id=>projects.find(x=>x.id===id)
export const medals=['铜章','银章','金章','联赛']
export function brief(s,id=s.project?.id){
 const item=projectById(id)
 if(!item)return null
 const wins=s.medals?.[id]||0,tier=Math.min(wins,3),t=Math.min(tier,2)
 const partner=tier===3?projects[(projects.indexOf(item)+1+(wins-3)%(projects.length-1))%projects.length]:null
 return {item,tier,t,partner,fee:[1000,3000,9000,15000][tier],events:[0,0,2,3][tier],needed:[3,4,5,5][tier],min:[12,24,36,48][tier]}
}
export function chooseProject(s,id){
 const fail=error=>({error})
 if(s.day<6)return fail('第 6 天开放校园计划')
 if(s.project&&s.project.start!==s.day)return fail('本期已开始，五个校日后可换计划')
 const next={...s}
 if(id==='cancel'&&s.project){delete next.project;return {state:next}}
 const b=brief(s,id)
 if(!b||s.project?.id===id)return fail('请选择其他计划')
 if(s.count<b.min)return fail('请先招到 '+b.min+' 名学生')
 if(s.funds<b.fee*5)return fail('启动前请备足五天经费')
 next.project={id,start:s.day,days:[]}
 return {state:next}
}
// Count the days on which the principal actually ran an activity, once per
// distinct agenda. Changing a choice repeatedly on the same day never helps.
export function addressed(s,today){
 const events=s.history.filter(r=>r.day>=s.project.start).map(r=>r.event)
 if(today)events.push(today)
 return new Set(events.filter(e=>e?.id&&e.id!=='normal').map(e=>e.name)).size
}
export function judgeProject(s,r,net){
 const b=brief(s)
 if(!b)return
 const {item,tier,t,partner,needed,min}=b
 const handled=b.events?addressed(s,r.event):0
 const short=s.project.days.length===4&&handled<b.events
 const reason=r.n<min?'人数不足':r.taught<r.n*3?'实授不足 75%':r.leaving?'有学生转学':
  !item.check(r,t,net)?item.goal(t):partner&&!partner.check(r,1,net)?partner.goal(1):short?'专项校务需覆盖 '+b.events+' 类':''
 const days=[...s.project.days,!reason]
 return {id:item.id,tier,reason,days,needed,handled,events:b.events,won:days.length===5&&days.filter(Boolean).length>=needed}
}
export function recordProject(s,r){
 const p=r.project
 if(!p)return
 if(p.days.length<5){s.project={...s.project,days:p.days};return}
 if(p.won)s.medals={...s.medals,[p.id]:(s.medals?.[p.id]||0)+1}
 delete s.project
}
export function validProjects(s){
 if(s.medals!=null&&(typeof s.medals!=='object'||Array.isArray(s.medals)||!Object.entries(s.medals).every(([k,n])=>projectById(k)&&Number.isInteger(n)&&n>0&&n<=s.day)))return false
 const valid=p=>projectById(p.id)&&Array.isArray(p.days)&&p.days.every(x=>typeof x==='boolean')
 const a=s.project
 if(a!=null&&!(valid(a)&&Number.isInteger(a.start)&&a.start>=6&&a.days.length<5&&a.start+a.days.length===s.day))return false
 return s.history.every(r=>!r.project||valid(r.project)&&r.project.days.length<=5&&Number.isInteger(r.project.tier)&&medals[r.project.tier])
}
