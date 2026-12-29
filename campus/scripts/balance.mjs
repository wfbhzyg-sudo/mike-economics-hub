// A reproducible rules audit. No real players, network, databases or randomness.
// From campus/, node scripts/balance.mjs > balance.csv
import {fresh,edit,example,network,schoolDay,settle} from '../src/game/architect.js'
import {endDay} from '../src/game/growth.js'
import {modelCampus} from '../src/game/nebs.js'
import {manage,applications} from '../src/game/management.js'
import {decide} from '../src/game/calendar.js'
import {points,score} from '../src/game/ranking.js'

function school({students=12,fee=600,plan='academic',staff=['ye'],road='road',inside=false,clubs=false,meal=true}={}){
 let s=fresh()
 const act=result=>{if(result.error)throw Error(result.error);s=result.state}
 const put=(kind,x,z,w,d)=>act(edit(s,{type:'add',box:{kind,x,z,w,d,level:0}}))
 put('shell',8,18,12,8)
 put('class',inside?10:8,inside?20:18,5,3)
 if(meal)put('cafe',15,18,5,3)
 if(clubs){
  put('field',21,19,6,6)
  put('lab',8,23,4,3)
  put('dorm',15,23,4,3)
 }
 if(road)act(edit(s,{type:road,a:[3,35],b:[14,26]}))
 const {totals}=network(s)
 const office=op=>act(manage(s,totals,op))
 office({type:'fee',fee})
 office({type:'admit',count:students})
 for(const id of staff)office({type:'hire',id})
 if(plan)office({type:'template',g:0,key:plan})
 return s
}
const mixed={clubs:true,plan:'balanced',staff:['ye','zhou']}
const scenarios=[
 ['一人班',school({students:1})],['六人班',school({students:6})],
 ['标准学术班',school()],['内侧教室',school({inside:true})],
 ['仅默认课程',school({plan:null})],['仅代课',school({staff:[]})],
 ['学术双师',school({staff:['ye','su']})],['高学费',school({fee:800,students:9})],
 ['九人对照',school({students:9})],['低学费',school({fee:200})],
 ['无食堂',school({meal:false})],['草地',school({road:null})],
 ['雨棚',school({road:'cover'})],['小雨买雨衣',school(),'coat'],
 ['完整设施',school(mixed)],['三层示例',example()],['新纪元示范校',modelCampus()]
]
console.log('方案,校日,天气,事件,学生,今日意向,课时人次,代课节数,热餐,体育,工坊,住宿,人均米,人均秒,淋雨扣分,平均采光,平均噪音,效率,教学质量,学习,满意度,转学,当日总收入,运营成本,经营净额,含奖励余额,模拟秒数1x,当日积分,近五日积分,达标')
for(const [label,initial,policy] of scenarios){
 let s=initial
 for(let d=1;d<=30;d++){
  if(policy&&d===2)s=decide(s,policy).state
  const demand=applications(s)
  const net=network(s),day=schoolDay(s,net),r=day.report,c=r.conditions
  const duration=day.sessions.reduce((sum,stage)=>sum+stage.end,0)
  s.grants??=[]
  settle(s,day);endDay(s,net)
  console.log([label,d,r.event.sky,r.event.title,r.n,demand,r.taught,r.subs,r.meals,r.played,r.work,r.slept,r.distance,r.travel,r.event.wetPenalty,c.light,c.noise,c.efficiency,r.quality,r.learning,r.joy,r.leaving,r.income,r.upkeep,r.income-r.upkeep,s.funds,duration.toFixed(1),points(r),score(s),+r.win].join(','))
 }
}
