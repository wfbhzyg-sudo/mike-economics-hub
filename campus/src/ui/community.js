import {fresh} from '../game/architect.js'
import {score} from '../game/ranking.js'
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export const playerLabel=info=>info.nickname||info.accountName
export function ranking(rows,info,s,page,guest){
 const canShare=info&&(s.day>1||info.owner)
 let rank=page*50
 const list=rows.map(r=>{
  const name=r.showcase?'新纪元 · 校长示范校':escape(r.label)
  return '<button data-a="visit-'+r.slug+'"><b>'+(r.showcase?'★':++rank)+'</b><span>'+name+(info?.slug===r.slug?' · 我':'')+'</span><strong>'+(r.showcase?'示范':r.score+' 分')+'</strong>　参观 ›</button>'
 }).join('')
 let me,share=''
 if(info){
  me='<div class="playerline"><button class="mini" data-a="profile">'+escape(playerLabel(info))+' · 改名</button><strong>'+score(s)+' 分</strong></div>'
  share=canShare?'<button class="mini yes" data-a="share">'+(info.shared?'关闭参观并退出排行':'开放参观并加入排行')+'</button>':'<small>完成一个校日后可开放参观。</small>'
  if(info.shared&&!info.listed&&!info.showcase)share+='<small>目前仅向已登录玩家展示校园编号。关闭后重新开放即可使用校长名。</small>'
 }else if(guest){
  me='<div class="playerline"><b>游客 · 本机成绩</b><strong>'+score(s)+' 分</strong></div>'
  share='<small>游客不参与排名。可用编号参观开放的校园。</small><a href="/?login=1&amp;next=%2Fnebs%2F">登录一页通参与排名 ↗</a>'
 }else{
  me='<p>在线登录一页通后可参与排行。</p><a href="https://econbymike.com/nebs/">进入在线版 ↗</a>'
 }
 return me+share+'<div class="campuslist">'+list+'</div><small>只计最近 5 天，每天最高 1,000 分。成果 400、满意度 300、生活与活动 200、规模 100。基础分乘实授率和留校率。未满 12 人再按人数比例计分。示范校不参赛。</small>'
}
export function tourState(data){
 return {...fresh(),name:data.label,items:data.items,roads:data.roads,covers:data.covers,medals:data.medals}
}
