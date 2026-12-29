// Read-only goals. The only source of progress is the same school that will run
// the day. Re-evaluate on edits and undo, never from a click count or preview.
import {gate,types,capacity} from '../game/architect.js'
import {books} from '../game/management.js'

export function connected(s,net){
 const left=new Set(s.roads),queue=[gate]
 for(const i of queue)for(const j of net.adjacency[i]){
  if(i!==gate&&net.shell[j])return true
  if(left.delete(j))queue.push(j)
 }
 return false
}
export function goal(s,net,grass=false){
 if(s.day>1)return 'again'
 if(!s.items.some(b=>b.kind==='shell'))return 'shell'
 if(!net.totals.class||net.totals.class<s.count)return 'class'
 if(!net.totals.cafe)return 'cafe'
 if(!grass&&!connected(s,net))return 'road'
 if(!s.count)return 'admit'
 const o=books(s)
 if(!o.staff.length)return 'staff'
 if(!Object.hasOwn(o.plans,0))return 'plan'
 return 'start'
}

const titles={shell:'选址建楼',class:'亲手画教室',cafe:'安排午餐',road:'铺一条上学路',admit:'招收新生',staff:'选择老师',plan:'排一班的课',start:'开学第一天',watch:'跟着学生逛校园',again:'再试一个校日'}
const tips={
 shell:'空地由你来选。试画 10 × 7 格，留钱付家具和教师签约费。再拖一块能拼出拐角。楼体越大，每天维护费也越高。',
 class:'试试在楼内靠外墙拖出 3 × 3 格。默认第一排留作过道，余下 6 张桌子可坐 12 人。四周留出能走到门口的空地。教室太暗时，可以到「门窗」开窗。',
 cafe:'试试在另一角画 3 × 3 格。预留一格宽的通路，留意食堂噪音。餐位足够也可能排队，看放学时有多少人吃到了热餐。空间不够可另画楼体。',
 road:'点右侧「正俯视」看全校。从左下方校门格起，拖到一楼入口外。道路先横后竖，可以分段确认。遇到建筑就换个拐点。想避雨可以选「加雨棚」。选走草地不会替你修路。',
 admit:'点顶栏人数，比较不同学费的报名人数。试招 6 或 12 人，也可以从一个学生开始。超过 12 人会分班，多一个班就要考虑同时上课的师资。',
 staff:'点右上「校务」里的「教师招聘」。先看老师能教哪两科，再比较签约费、日薪与代课支出。打开合同不会扣款，确认后才入职。钱不够可以撤销或回收闲置建筑。',
 plan:'在「课程表」选 1 班，改任意一个科目或任课教师，或亲自选一个课表方案。没有操场和工坊时，对应学生会自习。看看预计经营净额，再决定是否调整。',
 start:'先看预计收支，也可以继续建设。满意后关闭面板，点右下「开始上课」。开学后施工将暂停，放学会结算这一天，之前的操作将不能再撤销。',
 watch:'可点「跟随学生」看他去哪里吃饭，拖动画面退出跟随。点暂停能仔细看路线，也可以选 3× 或 8× 一直看到放学。',
 again:'点左下角日期看天气。试着只改一件事，例如给路加雨棚，再走一天，对比放学报告。这里的建设和成绩只在本次实习中有效。'
}
const draw={
 shell:'在空地按住拖出楼体，试试 10 × 7 格。位置和形状都由你选。',
 class:'在楼内靠外墙拖出教室。试试 3 × 3 格，能坐 12 人。',
 cafe:'在楼内另一角拖出食堂，试试 3 × 3 格，中间留出通路。',
 road:'点「看全校」，从校门拖到楼门外。可以分几段铺。'
}
const action={
 admit:['#meter [data-a=admit]'],
 staff:['#office','点「校务」→「教师招聘」，挑一位老师签约。'],
 plan:['#office','进「校务」给一班改一节课，或选一套课表。'],
 start:['#go','点「开始上课」，看学生怎样使用你建的校园。']
}
export function details(id){
 const plan=['shell','class','cafe'].includes(id)?'<div class="sample-plan" aria-label="示例平面图"><b>教室</b><span>留出通路</span><b>食堂</b></div>':''
 return '<p>'+tips[id]+'</p>'+plan+'<p>左上角可撤销。双指捏合缩放，电脑滚轮缩放，按 H 回到全校。提示卡可以收起。</p>'
}
export const titleFor=id=>titles[id]
export function lessonCard({id,s,net,tool,draft,focus,paused,layer,folded,basic}){
 const step=Object.keys(titles).indexOf(id)+1
 let [target,note]=action[id]||[]
 if(draw[id]){
  const blocked=s.items.some(b=>b.kind===id&&net.blocked.includes(b.id))
  if(tool===id){
   note=draw[id]
   if(id==='road'&&s.roads.length)note='还没连通。检查校门和楼门外是否少了一格路，也可以继续分段铺。'
  }else{
   target=folded?'#fold':!basic?'[data-group="'+({class:1,cafe:2}[id]||0)+'"]':'#palette [data-a=tool-'+id+']'
   const label=id==='road'?'铺路':types[id].label
   note=(folded?'展开左侧「建造」，':!basic?'点「'+({class:'教学',cafe:'生活'}[id]||'基础')+'」，':'')+'选「'+label+'」。'+({shell:'在空地拖出约 10 × 7 格。',class:'在楼内拖画，试试 3 × 3 格。',cafe:'已有 '+net.totals.class+' 个学位，另留 3 × 3 格用餐。',road:'从校门连到楼门外。'})[id]
  }
  if(blocked){note='已建但未启用。检查门、家具和楼梯，或撤销重画。';target='[data-a=undo]'}
  else if(id==='class'&&s.count>net.totals.class)note='可用学位不足。再画教室，或检查通路和家具。'
 }
 if(id==='admit')note='可用 '+net.totals.class+' 个学位、'+net.totals.cafe+' 个餐位。点顶部人数，自定学费和人数。'
 if(id==='watch'){
  note=paused?'点「继续」或选择速度。可以先跟随一位学生。':focus===null?'点「跟随学生」观察午餐路线。想快些放学就选 8×。':'看看他能否吃到热餐。随时暂停，或选 8× 看到放学。'
  target=paused?'#bar [data-a=pause]':focus===null?'#bar [data-a=follow]':''
 }
 if(id==='again')note='实习不存档。点日期看天气，改一处再试，或回主菜单经营自己的学校。'
 let title=titles[id]
 if(layer){note='点环境面板的「退出」，继续实习。';target='#heatTools [data-a=heat]'}
 if(draft){
  const {result,op}=draft
  const b=op.box,k=b?.kind
  const match=k?k===id:id==='road'&&['road','cover'].includes(op.type)
  target=result.error?'':'#bar [data-a=confirm]'
  if(result.error){
   note=result.error+'。'+(k==='class'||k==='cafe'?'在楼内空位画至少 2 × 2 格。':'')+'可取消重画。'
  }else{
   const seats=types[k]?.unit?'预计 '+capacity(b)+' '+types[k].unit+'。':''
   title=match?'确认'+(k?types[k].label:'路线'):'处理当前草稿'
   note=seats+'点底部「确认」才会施工。'+(k&&k===id&&k!=='road'?'可以继续拼接或取消重画。':'取消可回到当前任务。')
  }
 }
 return {title,note,target,step:step<=8?step+' / 8':id==='watch'?'上课中':'已完成'}
}
export function officeGuide(id,tab){
 if(id==='admit')return tab==='fee'?['选学费，再点下方的招收人数。先试 6 或 12 人，小班也要付整份日薪。']:['点「招生学费」，选择第一批新生人数。','office-fee']
 if(id==='staff')return tab==='staff'?['比较擅长科目与日薪，任选一位签约，再确认聘用。']:['点「教师招聘」，挑一位老师。','office-staff']
 if(id==='plan')return tab==='plan'?['选 1 班，改一节课或选方案。缺操场或工坊时，对应课程会自习。']:['老师已到岗。点「课程表」安排一班的课。','office-plan']
 if(id==='start')return ['课表已记录。可以继续调整，或关闭面板后开始上课。','close']
}
