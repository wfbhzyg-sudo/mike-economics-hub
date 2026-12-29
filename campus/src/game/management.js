// One school day is the billing period. All amounts are game currency.
import {brief,chooseProject} from './projects.js'
import {network} from './architect.js'
export const fees=[200,400,600,800,1000]
export const periods=['07:30','13:00','15:20','16:30']
export const subjects={read:'语文',math:'数学',eng:'英语',science:'科学',sport:'体育',craft:'工坊',study:'自习'}
export const venues={sport:'field',craft:'lab'}
export const templates={
 balanced:['read','math','sport','craft'],
 academic:['read','math','eng','science'],
 rotation:['sport','craft','math','read']
}
export const classSize=12, subCost=920, maxLoad=3
export const teachers=[
 ['lin','林知夏','read eng',86,1340,800],
 ['shen','沈明远','math science',92,1640,1050],
 ['zhou','周小禾','sport craft',83,1260,700],
 ['wu','吴松','math sport',78,1090,550],
 ['lu','陆晨','read craft',80,1150,650],
 ['su','苏晴','eng science',88,1430,900],
 ['he','何川','science craft',96,1890,1250],
 ['ye','叶青','read math',94,1800,1200],
 ['gao','高原','sport eng',91,1560,950],
 ['tang','唐果','math craft',85,1300,780],
 ['qin','秦一','read sport',90,1510,970],
 ['mo','莫凡','eng science',76,980,480]
].map(([id,name,skills,quality,wage,sign])=>({id,name,skills:skills.split(' '),quality,wage,sign}))
export const teacher=id=>teachers.find(t=>t.id===id)
export const newOffice=(opening=80000)=>({opening,fee:600,staff:[],plans:{},signing:0,admitted:0})
export const books=s=>s.office??newOffice(s.funds)
export const groups=s=>Math.max(1,Math.ceil(s.count/classSize))
export const groupSize=(s,g)=>Math.min(classSize,Math.max(0,s.count-g*classSize))
export const payroll=s=>books(s).staff.reduce((sum,id)=>sum+teacher(id).wage,0)
const landmarkJoy={plaza:3,stage:2,pavilion:1,artbooth:1,astrobooth:1,booth:1,playground:2,sandbox:2,tennis:1}
const landmarkDemand={plaza:2,stage:2,artbooth:1,astrobooth:1,playground:2,sandbox:1,tennis:2}
export function campusPerks(s,activeKinds=null){
 const kinds=activeKinds?new Set(activeKinds):new Set((s.items||[]).map(b=>b.kind))
 let joy=0,demand=0,club=0
 const built=[]
 for(const k of kinds){
  if(!(k in landmarkJoy))continue
  built.push(k)
  joy+=landmarkJoy[k]
  demand+=landmarkDemand[k]||0
  if(k==='artbooth'||k==='astrobooth')club+=120
 }
 return {joy:Math.min(6,joy),demand:Math.min(5,demand),club,kinds:built}
}
const decoSet=new Set(['planter','bikeshed','lampsign','deck','locker'])
export function decoPerks(s,activeDecos=null){
 const kinds=activeDecos?new Set(activeDecos):new Set((s.items||[]).map(b=>b.kind))
 const built=[...kinds].filter(k=>decoSet.has(k))
 const joy=built.length>=3?2:built.length>=1?1:0
 const demand=built.includes('bikeshed')?1:0
 return {joy,demand,kinds:built}
}
// Admission quotes and the accepting transaction must use the same reachable
// facilities as day settlement. Live callers already have the graph.
export function demandBonus(net){
 return net.spots.demand+net.spots.clock+campusPerks(null,net.landmarks).demand+
  decoPerks(null,net.decos).demand+Number(net.totals.artroom>0)
}
export function applications(s,fee=books(s).fee,net=network(s)){
 const last=s.history.at(-1),quality=last?.learning??last?.quality??65
 return Math.max(1,Math.round(16+demandBonus(net)+(last?.event?.demand||0)+(s.joy-65)*.26+(quality-65)*.16+(600-fee)*.033))
}
export function openings(s,seats,net){
 return Math.max(0,Math.min(72-s.count,seats-s.count,applications(s,undefined,net)-books(s).admitted))
}
const preset=k=>templates[k].map(subject=>({subject,teacher:'auto'}))
export const getPlan=(s,g)=>books(s).plans[g]??preset('balanced')

// Seats are allocated in class order in each period. Reserve named teachers
// before matching automatic slots so that a new class cannot steal a booking.
export function timetable(s,totals){
 const staff=books(s).staff.map(teacher).sort((a,b)=>b.quality-a.quality)
 const load={},busy=periods.map(()=>new Set()),rows=[]
 for(let p=0;p<4;p++){
  const left={...totals}
  for(let g=0;g<groups(s);g++){
   const {subject,teacher:choice}=getPlan(s,g)[p],venue=venues[subject]
   const size=groupSize(s,g)
   const seats=subject==='study'?0:venue?Math.min(size,left[venue]||0):size
   if(venue)left[venue]-=seats
   rows.push({g,p,subject,choice,size,seats,venue})
  }
 }
 const available=(t,r)=>t.skills.includes(r.subject)&&!busy[r.p].has(t.id)&&(load[t.id]||0)<maxLoad
 for(const manual of [true,false])for(const r of rows){
  if((r.choice!=='auto')!==manual||r.subject==='study')continue
  const t=staff.find(t=>(!manual||r.choice===t.id)&&available(t,r))
  if(t){
   r.assigned=t.id
   // A named teacher is reserved even if a venue is temporarily inaccessible.
   if(manual||r.seats){busy[r.p].add(t.id);load[t.id]=(load[t.id]||0)+1}
  }
  if(r.seats&&!t)r.assigned='sub'
 }
 const taught=rows.reduce((v,r)=>v+r.seats,0)
 const subs=rows.filter(r=>r.assigned==='sub').length
 const scienceCap=totals?.science||0
 const score=rows.reduce((v,r)=>{
  const base=teacher(r.assigned)?.quality??62
  const sciBonus=r.subject==='science'&&r.seats&&scienceCap?Math.round(8*Math.min(1,scienceCap/r.seats)):0
  return v+r.seats*(base+sciBonus)
 },0)
 // Repeating one subject cannot earn the same rating as a varied curriculum.
 const repeat=rows.reduce((v,r,i)=>v+(rows.slice(0,i).some(a=>a.g===r.g&&a.subject===r.subject&&a.seats)?r.seats:0),0)
 const officeBonus=totals?.office&&staff.length?Math.min(5,Math.round(5*Math.min(staff.length,totals.office)/staff.length)):0
 const quality=s.count?Math.min(100,Math.round((score-repeat*22)/(4*s.count))+officeBonus):0
 return {rows,load,taught,subs,quality}
}

export function manage(s,totals,op,net){
 if(op.type==='project')return chooseProject(s,op.id)
 const o=structuredClone(books(s)),n={...s,office:o},t=teacher(op.id)
 const fail=error=>({error})
 if(op.type==='hire'){
  if(!t||o.staff.includes(t.id))return fail('无法重复聘用')
  if(s.funds<t.sign)return fail('余额不足以支付签约费')
  o.staff.push(t.id);o.signing+=t.sign;n.funds-=t.sign
 }else if(op.type==='release'){
  if(!t||!o.staff.includes(t.id))return fail('该老师不在本校任职')
  o.staff=o.staff.filter(id=>id!==t.id)
  for(const plan of Object.values(o.plans))for(const slot of plan)if(slot.teacher===t.id)slot.teacher='auto'
 }else if(op.type==='fee'){
  if(!fees.includes(op.fee))return fail('请选择有效学费')
  if(applications(s,op.fee,net)<o.admitted)return fail('今天已录取的新生超过此档意愿人数，明天可提价')
  o.fee=op.fee
 }else if(op.type==='admit'){
  if(!Number.isInteger(op.count)||op.count<1||op.count>openings(s,totals.class,net))return fail('请核对报名人数和教室学位')
  o.admitted+=op.count;n.count+=op.count
 }else if(['plan','template'].includes(op.type)){
  const {g,p,subject,id}=op
  if(!Number.isInteger(g)||g<0||g>=groups(s))return fail('请选择班级')
  if(op.type==='template'){
   if(!Object.hasOwn(templates,op.key))return fail('未知课表')
   o.plans[g]=preset(op.key)
  }else{
   if(!Number.isInteger(p)||p<0||p>=4||!Object.hasOwn(subjects,subject))return fail('请选择课程')
   if(id!=='auto'&&(!t||!o.staff.includes(id)||!t.skills.includes(subject)))return fail('需要聘用对应学科的老师')
   o.plans[g]??=getPlan(n,g)
   o.plans[g][p]={subject,teacher:id}
   if(id!=='auto'){
    const named=timetable(n,totals).rows.filter(r=>r.choice===id)
    if(named.filter(r=>r.p===p).length>1)return fail('同一时段只能教一个班')
    if(named.length>maxLoad)return fail('每人每天最多上三节课')
   }
  }
 }else return fail('未知校务操作')
 return {state:n}
}

// The standard tuition is protected. Only the premium above ¥600 is at risk.
export function feeRebate(fee,taught,learning){
 const target=70+(fee-600)/20
 return Math.round(Math.max(0,fee-600)*taught/4*Math.min(1,Math.max(0,(target-learning)/20)))
}
export function financials(s,table,{meals,slept,work,maintenance,travel,played,conditions,event,wait,totals,landmarks,decos,spots={}}){
 const o=books(s),n=s.count,{subs,quality,taught}=table
 const priceStress=(o.fee-600)/100
 const learning=Math.round(quality*conditions.efficiency/100)
 const perks=campusPerks(s,landmarks)
 const dperks=decoPerks(s,decos)
 // Integer contributions can be reconciled exactly, including either cap.
 const mood={
  teaching:Math.round((quality-62)/4),fee:-priceStress*2-Math.max(0,priceStress)*(1+Math.max(0,priceStress-2)),
  lunch:Math.round(meals*7/n)-5,sport:Math.round(played*5/n),
  craft:Math.round(work*3/n),boarding:Math.round(slept*3/n),
  light:conditions.light===null?0:Math.round((conditions.light-45)/17),
  noise:-Math.round(Math.max(0,conditions.noise-22)/14),rest:-Math.round(Math.max(0,conditions.bedNoise-30)*slept/(20*n)),
  travel:-Math.round(Math.max(0,travel-wait-22)/5),stairs:-Math.round(wait/4)
 }
 if(totals?.restroom||totals?.clinic){
  const restBonus=totals?.restroom?Math.min(3,Math.max(1,Math.round(3*Math.min(n,totals.restroom)/Math.max(1,n)))):0
  const clinicBonus=totals?.clinic?Math.min(2,Math.max(1,Math.round(2*Math.min(n,totals.clinic)/Math.max(1,n)))):0
  mood.facility=Math.min(4,restBonus+clinicBonus)
 }
 if(totals?.artroom){
  mood.arts=Math.min(3,Math.max(1,Math.round(3*Math.min(n,totals.artroom)/Math.max(1,n))))
 }
 if(spots.joy)mood.combo=spots.joy
 if(spots.clock)mood.clock=spots.clock
 if(perks.joy)mood.campus=perks.joy
 if(dperks.joy)mood.deco=dperks.joy
 if(['sport','leaf'].includes(s.project?.id))mood.project=2
 if(event.rain)mood.weather=-event.wetPenalty
 if(event.joy)mood.event=event.joy
 // Yesterday's conditions fade. A good cafeteria cannot bank unlimited
 // satisfaction for future fee rises, and a struggling school can recover.
 mood.memory=Math.round((65-s.joy)*.7)
 const raw=s.joy+Object.values(mood).reduce((a,b)=>a+b,0)
 const joy=Math.max(0,Math.min(100,raw))
 if(raw!==joy)mood.cap=joy-raw
 const loss=joy<35||o.fee>=800&&learning<60+(o.fee-800)/10
 const leaving=loss?Math.min(n-1,Math.ceil(n*.1)):0
 const fairRate=((totals?.artroom?245:210)+(spots.fair||0)+(s.project?.id==='art'?30:0))*(event.festival?2:1)
 // Only delivered lessons qualify. A half timetable pays half the grant,
 // a three-quarter timetable the full grant. Small intakes share it pro rata.
 const attendance=Math.min(1,n/12)
 const eligible=taught>=2*n
 const grant=eligible?Math.round((2400*attendance+n*150)*Math.min(1,(taught-n)/(2*n))):0
 const tuition=o.fee*taught/4
 const rebate=feeRebate(o.fee,taught,learning)
 const revenue={grant,tuition,boarding:eligible?slept*170:0,fair:work*fairRate}
 if(perks.club&&eligible)revenue.club=Math.round(attendance*(perks.club+(spots.club||0))*(event.festival?2:1))
 const costs={wages:payroll(s),substitute:subs*subCost,maintenance,food:meals*75,shift:s.shift?800:0,
  supplies:taught*45+90*(slept+work)}
 if(s.project)costs.project=brief(s).fee
 if(rebate)costs.rebate=rebate
 if(event.income&&eligible)revenue.event=Math.round(event.income*attendance)
 if(event.cost)costs.event=event.cost
 const sum=obj=>Object.values(obj).reduce((a,b)=>a+b,0)
 const income=sum(revenue),upkeep=sum(costs),closing=s.funds+income-upkeep
 const cash={discount:s.disposal||0,opening:o.opening,bonus:s.bonus||0,construction:o.opening+(s.bonus||0)-s.funds-o.signing,signing:o.signing,closing}
 return {event,revenue,costs,cash,income,upkeep,quality,taught,subs,conditions,learning,mood,previousJoy:s.joy,joy,leaving,fee:o.fee,staff:o.staff.length,admitted:o.admitted}
}

// Close a five-day review only after a full set of comparable school days.
// A transfer removes the final roster entries, matching the bed list on settlement.
export function review(history,endDay){
 // Saves keep only the last 100 days. Anchor reviews to the calendar, and
 // never combine disjoint or pre-ledger days into a single school week.
 if(!Number.isInteger(endDay)||endDay<5||endDay%5)return null
 const latest=history.filter(r=>r.day<=endDay&&r.day>endDay-5&&r.cash)
 if(latest.length!==5||latest.some((r,i)=>r.day!==endDay-4+i))return null
 const total=f=>latest.reduce((v,r)=>v+f(r),0)
 const net=total(r=>r.income-r.upkeep)
 const quality=Math.round(total(r=>r.n*r.quality)/total(r=>r.n))
 const exits=total(r=>r.leaving),growth=total(r=>r.admitted)-exits
 return {number:endDay/5,net,quality,growth,exits,passed:net>=0&&quality>=75&&!exits}
}
