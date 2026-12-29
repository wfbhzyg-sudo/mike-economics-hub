// One shared, deterministic forecast for the planner, the simulation and saves.
// Options use stable keys. Currency and effects are applied only on settlement.
const skies=[
 {name:'晴',rain:0,slow:0},
 {name:'小雨',rain:1,slow:.45},
 {name:'大雨',rain:2,slow:.9}
]
const season=[0,1,0,0,2,0,0,1,2,0,1,0,0,2,0]
export const weather=day=>skies[season[(day-1)%season.length]]
const ordinary={id:'normal',title:'照常上课',note:'维持原有安排，无额外费用。'}
const events={
 visit:{name:'家长开放日',story:'家长想来看看新学校。接待访客会占用课堂时间，也能吸引更多家庭报名。',choices:[
  {id:'tour',title:'开放课堂',note:'接待费 ¥600，学习效率 −5 个百分点，明日报名 +6 人。',cost:600,focus:-5,demand:6},
  {id:'evening',title:'放学后专场',note:'教师加班 ¥1,600，满意度 +1，明日报名 +4 人。',cost:1600,joy:1,demand:4}
 ]},
 rain:{name:'雨天通勤',story:'学生要冒雨往返不同楼栋。今天可以采购防雨用品，或安排教师护送。',choices:[
  {id:'coat',title:'配发雨衣',note:'每人 ¥65。露天路段的额外耗时和淋雨扣分减少 80%。',per:65,shield:.8},
  {id:'escort',title:'教师分组护送',note:'淋雨扣分减半，露天额外耗时减半。备课受挤占，学习效率 −3 个百分点。',focus:-3,shield:.5}
 ]},
 club:{name:'社团办展',story:'学生想在中庭展示作品。工坊课的参与人数决定展卖收入。',choices:[
  {id:'fair',title:'工坊市集',note:'布展 ¥900，每位参加工坊的学生带来 ¥180，满意度 +3，效率 −4 个百分点。',cost:900,fair:180,joy:3,focus:-4},
  {id:'sponsor',title:'接受商业赞助',note:'获得 ¥1,800。场地被占用，满意度 −3，明日报名 −2 人。',grant:1800,joy:-3,demand:-2}
 ]},
 grant:{name:'奖学金名额',story:'校友愿意资助学生。你可以扩大受益范围，也可以把资源集中在学习支持上。',choices:[
  {id:'aid',title:'普惠助学',note:'学校每人补贴 ¥90，满意度 +4，明日报名 +5 人。',per:90,joy:4,demand:5},
  {id:'mentor',title:'小组辅导',note:'辅导费 ¥1,100，学习效率 +6 个百分点，课后时间减少，满意度 −1。',cost:1100,focus:6,joy:-1}
 ]},
 storm:{name:'暴雨午餐',story:'雨势变大，食堂可能来不及供餐。要延长午休，还是给全校安排防雨装备？',choices:[
  {id:'lunch',title:'延长供餐',note:'食堂加班 ¥450，午餐窗口延长 8 秒，午后学习时间缩短，全天效率 −2 个百分点。',cost:450,extra:8,focus:-2},
  {id:'gear',title:'采购全套雨具',note:'每人 ¥100，消除淋雨扣分和雨天额外路程耗时。',per:100,shield:1}
 ]},
 lesson:{name:'教师研修',story:'教研组申请一天专项经费。公开分享可以获得资助，集中备课能改善学习成果。',choices:[
  {id:'show',title:'承办公开课',note:'获得 ¥1,500 资助，明日报名 +2 人，学习效率 −6 个百分点。',grant:1500,demand:2,focus:-6},
  {id:'study',title:'联合备课',note:'每名在职教师 ¥650，学习效率每人 +2 个百分点，最多 +8。',training:true}
 ]}
}
const clear=['visit','club','grant','lesson']
export function agenda(day){
 const {rain}=weather(day)
 const index=Math.floor((day-1)/season.length)*season.filter(x=>!x).length+season.slice(0,(day-1)%season.length).filter(x=>!x).length
 const key=rain===2?'storm':rain?'rain':clear[index%clear.length]
 const event=events[key]
 return {...event,key,choices:[...event.choices,ordinary]}
}
export function choice(s){
 return agenda(s.day).choices.find(c=>s.decision?.day===s.day&&s.decision.id===c.id)??ordinary
}
export function decide(s,id){
 if(!agenda(s.day).choices.some(c=>c.id===id))return {error:'今天没有这项安排'}
 return {state:{...s,decision:{day:s.day,id}}}
}
export function plan(s){
 const c=choice(s),staff=s.office?.staff?.length||0,sky=weather(s.day)
 const shield=c.shield||0
 return {name:agenda(s.day).name,id:c.id,title:c.title,note:c.note,
  cost:(c.cost||0)+(c.per||0)*s.count+(c.training?staff*650:0),
  income:c.grant||0,joy:c.joy||0,focus:(c.training?Math.min(8,2*staff):c.focus||0)+(s.project?.id==='read'?3:0),
  demand:(c.demand||0)+(s.project?.id==='aid'?3:0),extra:(c.extra||0)+(s.project?.id==='meal'?2:0),shield,sky:sky.name,rain:sky.rain,slow:sky.slow*(1-shield)}
}
export function outcome(s,work,uncovered,sheltered){
 const p=plan(s)
 p.income+=(choice(s).fair||0)*work
 p.uncovered=Math.round(uncovered/s.count)
 p.sheltered=Math.round(sheltered/s.count)
 p.wetPenalty=Math.round(Math.min(7,p.rain*uncovered/s.count/48)*(1-p.shield))
 return p
}
