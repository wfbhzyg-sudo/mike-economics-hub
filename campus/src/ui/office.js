import {assetLine} from './school-calendar.js'
import {plan as dailyPlan} from '../game/calendar.js'
import {money,schoolDay} from '../game/architect.js'
import {progress} from '../game/growth.js'
import {applications,books,demandBonus,review,fees,groupSize,groups,maxLoad,openings,payroll,periods,subjects,subCost,teacher,teachers,timetable} from '../game/management.js'

const tabs={plan:'课程表',staff:'教师招聘',fee:'招生学费',cash:'学校收支'}
const btn=(a,title,cls='',off=false)=>'<button data-a="'+a+'" class="'+cls+'" '+(off?'disabled':'')+'>'+title+'</button>'
const opt=(id,text,value,disabled=false)=>'<option value="'+id+'" '+(id===value?'selected ':'')+(disabled?'disabled':'')+'>'+text+'</option>'
const line=(title,value)=>'<div class="row"><span>'+title+'</span><b>'+value+'</b></div>'
const label=t=>'<div class="subhead">'+t+'</div>'
const stat=(name,value)=>'<div><small>'+name+'</small><b>'+value+'</b></div>'
const signed=x=>'<span class="'+(x<0?'minus':'plus')+'">'+(x<0?'−':x>0?'+':'')+money(Math.abs(x))+'</span>'
const note=t=>'<div class="hint">'+t+'</div>'
const skill=t=>t.skills.map(k=>subjects[k]).join(' · ')
export const courseName=r=>subjects[r.subject]+(r.assigned?' · '+(teacher(r.assigned)?.name??'代课'):'')
export function officePage(s,net,tab,g,locked,message){
 const o=books(s),table=timetable(s,net.totals),forecast=schoolDay(s,net)?.report
 const sections={plan:()=>plan(s,g,table,locked),staff:()=>roster(s,net.totals,table,locked),fee:()=>enrollment(s,net,table,locked,forecast),cash:()=>ledger(s,forecast,net)}
 const event=dailyPlan(s)
 const nav=Object.entries(tabs).map(([id,name])=>btn('office-'+id,name,tab===id?'active':'')).join('')
 const summary=stat('在校 · 教师',s.count+' 人 / '+o.staff.length+' 人')+stat('教学 / 成果',forecast?table.quality+' / '+forecast.learning:'—')+stat('预计经营净额',forecast?signed(forecast.income-forecast.upkeep):'—')
 const alert=locked?'当前只读，筹备阶段可调整':message||(forecast?.cash.closing<0?'预计余额为负，建议减少开支或增加学费收入。':forecast?.leaving?'预计 '+forecast.leaving+' 人转学，请降低学费或提升学习成果和满意度。':forecast&&!forecast.revenue.grant?'实授不足一半，今日无法获得拨款。':'')
 return '<nav class="tabs">'+nav+'</nav>'+btn('agenda',event.sky+' · '+event.name+' / '+event.title+'　›','agendaLink')+'<div class="statsheet">'+summary+'</div>'+(alert?'<div class="notice" role="status">'+alert+'</div>':'')+sections[tab]()
}
function plan(s,g,table,locked){
 const staff=books(s).staff.map(teacher)
 const selector=Array.from({length:groups(s)},(_,i)=>opt(i,(i+1)+' 班 · '+groupSize(s,i)+' 人',g)).join('')
 const buttons=Object.entries({balanced:'均衡',academic:'学术',rotation:'错峰'}).map(([id,name])=>btn('preset-'+id,name,'mini',locked)).join('')
 let html='<div class="line planrow"><select data-pick="group" aria-label="班级">'+selector+'</select><div>'+buttons+'</div></div>'
 html+='<div class="gridplan"><small>时间</small><small>科目</small><small>任课教师</small><small>到课</small>'
 for(const r of table.rows.filter(r=>r.g===g)){
  const p=r.p,study=r.subject==='study'
  const options=Object.entries(subjects).map(([k,v])=>opt(k,v,r.subject)).join('')
  const assigned=teacher(r.assigned)
  const auto=study?'—':r.choice==='auto'&&r.seats?'自动 · '+(assigned?.name??'代课'):'自动分配'
  const choices=opt('auto',auto,r.choice)+staff.filter(t=>t.skills.includes(r.subject)).map(t=>{
   const booked=table.rows.filter(a=>a.choice===t.id&&a!==r)
   const reason=booked.some(a=>a.p===r.p)?' · 冲突':booked.length>=maxLoad?' · 满课':''
   return opt(t.id,t.name+reason,r.choice,!!reason)
  }).join('')
  const select=(id,content,off)=>'<select aria-label="'+periods[p]+(id==='course'?' 科目':' 教师')+'" data-pick="'+id+'" data-p="'+p+'" '+(locked||off?'disabled':'')+'>'+content+'</select>'
  html+='<b>'+periods[p]+'</b>'+select('course',options)+select('teacher',choices,study)+'<b class="'+(r.seats<r.size&&!study?'minus':'')+'">'+(study?'—':r.seats+'/'+r.size)+'</b>'
 }
 html+='</div>'
 const shortage=table.rows.filter(r=>r.g===g&&r.venue&&r.seats<r.size)
 if(shortage.length)html+=note(shortage.map(r=>periods[r.p]+' '+(r.venue==='field'?'操场':'工坊')+'缺 '+(r.size-r.seats)+' 位').join('，')+'。缺位学生留班自习，可调整时段或改上文化课。')
 if(!s.count)html+=note('可先安排第一个班的课程，招到学生后计算收入。')
 html+='<div class="line need"><b>全校代课 '+table.subs+' 节 · '+money(table.subs*subCost)+'</b>'+btn('office-staff','招聘教师 →','mini yes')+'</div>'
 return html+'<small>指定教师优先，空缺按每班每节 '+money(subCost)+' 请代课老师。课表每日沿用。质量按人次平均，代课 62 分，自习 0 分且免学费，同班重复科目每次减 22 分。学习成果按教学质量乘以学习效率计算。</small>'
}
function roster(s,totals,table,locked){
 const o=books(s)
 function card(t){
  const inSchool=o.staff.includes(t.id),count=table.load[t.id]||0
  const next=inSchool?table:timetable({...s,office:{...o,staff:[...o.staff,t.id]}},totals)
  const gaps=table.subs-next.subs
  const action=inSchool?btn('release-'+t.id,'解聘','mini danger',locked):btn('hire-'+t.id,'签约 '+money(t.sign),'mini yes',locked||t.sign>s.funds)
  return '<section class="candidate"><div class="line"><b>'+t.name+'</b><span>'+skill(t)+'</span></div><small>教学 '+t.quality+' 分　日薪 '+money(t.wage)+'</small><div class="line"><small>'+(inSchool?'已排 '+count+' / 3 节':gaps>0?'可少代课 '+gaps+' 节':'不减代课')+'</small>'+action+'</div></section>'
 }
 const hired=o.staff.map(teacher).map(card).join('')
 return label('在职 '+o.staff.length+' 人　每日工资 '+money(payroll(s)))+(hired?'<div class="faculty">'+hired+'</div>':'')+
 note('签约费立即扣除。每位教师每天最多上 3 节，同一时间只能教 1 个班。未排课也付日薪。')+
 label('应聘教师')+'<div class="faculty">'+teachers.filter(t=>!o.staff.includes(t.id)).map(card).join('')+'</div>'
}
function enrollment(s,net,table,locked,forecast){
 const o=books(s),seats=net.totals.class,free=openings(s,seats,net),bonus=demandBonus(net)
 const offers=fees.map(f=>btn('fee-'+f,money(f)+'<small>'+applications(s,f,net)+' 人</small>',o.fee===f?'active':'',locked||applications(s,f,net)<o.admitted)).join('')
 let html=label('每人每日学费 · 各档报名意愿')+'<div class="prices">'+offers+'</div>'+
 (s.history.at(-1)?.event?.demand?note('昨日活动带来的报名变化为 '+s.history.at(-1).event.demand+' 人，已计入各档。'):'')+
 (bonus?note('已启用的设施与微景带来 '+bonus+' 个额外报名。'):'')+
 note('学费 ¥800 看成果 80 分，¥1,000 看 90 分。每差 1 分退还超出 ¥600 部分的 5%，最多退完差额。')+
 note('每节实授收取日学费的 ¼。满意度和上次学习成果影响报名。今日已录取 '+o.admitted+' 人。')+
 '<div class="sheet">'+line('预计净学费',money(table.taught*o.fee/4-(forecast?.costs.rebate||0)))+(forecast?.costs.rebate?line('预计退费',money(forecast.costs.rebate)):'')+line('尚未录取',Math.max(0,applications(s,o.fee,net)-o.admitted)+' 人')+line('可达教室总学位',seats+' 个')+line('现在可招',free+' 人')+'</div>'
 if(free){
  html+='<div class="admissions">'+[...new Set([1,6,12,free])].filter(n=>n<=free).map(n=>btn('add-'+n,'招收 '+n+' 人','mini yes',locked)).join('')+'</div>'
 }else if(seats<=s.count&&s.count<72){
  html+=note(seats<s.count?'还差 '+(s.count-seats)+' 个学位，请检查教室通路和家具。':'教室已满。')+btn('teach',s.items.some(b=>b.kind==='shell')?'规划教室':'新建楼体','mini yes',locked)
 }else html+=note(s.count>=72?'已达到 72 人上限。':'今日报名已满，可降低学费或明日再招。')
 if(fees.some(f=>applications(s,f,net)<o.admitted))html+=note('灰色档位的报名人数少于今天已录取人数，下个校日可重新定价。')
 return html+'<small class="policytext">每班 12 人。满意度低于 35，或 ¥800 档学习成果低于 60 分、¥1,000 档低于 70 分，放学时约一成学生转学，至少保留 1 人。</small>'
}
export function statement(r,projected=0){
 const {revenue:a,costs:b,cash:c}=r
 if(!a)return ''
 return '<div class="accounts"><section>'+label('收入　'+money(r.income))+line('拨款',money(a.grant))+line('学费 · '+r.taught+' 人次',money(a.tuition))+line('住宿',money(a.boarding))+line('工坊义卖',money(a.fair))+(a.club?line('社团展卖',money(a.club)):'')+(a.event?line('活动收入',money(a.event)):'')+'</section><section>'+label('支出　'+money(r.upkeep))+line('工资 · '+r.staff+' 人',money(b.wages))+line('代课 · '+r.subs+' 节',money(b.substitute))+line('校舍与道路',money(b.maintenance))+line('餐费与错峰',money(b.food+b.shift))+(b.project?line('校园计划',money(b.project)):'')+(b.supplies?line('教学与食宿耗材',money(b.supplies)):'')+(b.rebate?line('高学费退费',money(b.rebate)):'')+(b.event?line('活动支出',money(b.event)):'')+'</section></div>'+
 '<div class="sheet">'+line('期初余额',money(c.opening))+(c.bonus?line('建校补助与微景',signed(c.bonus)):'')+line('建设与拆除',signed(-c.construction))+(c.discount?line('其中已计折旧',money(c.discount)):'')+line('教师签约',signed(-c.signing))+line('经营净额',signed(r.income-r.upkeep))+line('期末余额',money(c.closing))+
 (projected?line('放学后领取补助',signed(projected))+line('明日可用',money(c.closing+projected)):'')+'</div>'
}
export function reviewBlock(history,day){
 const r=review(history,day)
 if(!r)return ''
 return '<div class="week">第 '+r.number+' 周 · '+(r.passed?'达成经营目标':'经营回顾')+
  '<small>经营净额 '+signed(r.net)+'　教学均分 '+r.quality+'</small><small>学生净增 '+(r.growth>0?'+':'')+r.growth+' 人　转学 '+r.exits+' 人</small></div>'
}
function ledger(s,r,net){
 const hist=s.history.slice(-10)
 let projected=0
 if(r&&s.grants&&r.taught>=2*r.n){
  const next={...s,day:s.day+1,history:[...s.history,r],count:s.count-r.leaving}
  projected=progress(next,net).reduce((v,b)=>v+b.award,0)
 }
 let html=r?statement(r,projected):'<div class="sheet">'+line('可用余额',money(s.funds))+line('已付签约费',money(books(s).signing))+line('每日固定工资',money(payroll(s)))+'</div>'+note(s.count?'恢复教室通路或补足学位后可预估收支。':'招生后即可预估完整校日收支。')+btn('office-fee','查看招生','mini yes')
 html+=assetLine(s)
 html+='<small>实授一半拿半额拨款，达到 75% 拿全额。全额为每人 ¥150 加基础拨款 ¥2,400，未满 12 人按比例计基础拨款。实授不足一半暂停拨款、住宿、社团与活动收入。每实授一人次耗材 ¥45，工坊和住宿另各收每人 ¥90。</small>'
 const days=s.day-1
 html+='<div class="week">第 '+(1+Math.floor(days/5))+' 周 · 已结算 '+days%5+' / 5 天<small>本周目标为教学均分达到 75、经营不亏损、无人转学。</small></div>'
 if(hist.length){
  const peak=Math.max(1,...hist.map(h=>Math.abs(h.income-h.upkeep)))
  html+=label('近期经营净额 · 点击查看当日报告')+'<div class="recent">'+hist.map((h,i)=>{
   const v=h.income-h.upkeep
   return btn('past-'+(s.history.length-hist.length+i),'<span>第 '+h.day+' 天</span><i><u class="'+(v<0?'loss':'')+'" style="width:'+Math.round(100*Math.abs(v)/peak)+'%"></u></i>'+signed(v))
  }).join('')+'</div>'
 }
 return html
}
