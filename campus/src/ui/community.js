import {fresh} from '../game/architect.js'
import {score} from '../game/ranking.js'
export function ranking(rows,info,s,page){
 const canShare=info&&(s.day>1||info.owner)
 let rank=page*50
 const list=rows.map(r=>{
  const name=r.showcase?'新纪元 · 校长示范校':r.label
  return '<button data-a="visit-'+r.slug+'"><b>'+(r.showcase?'★':++rank)+'</b><span>'+name+(info?.slug===r.slug?' · 我':'')+'</span><strong>'+(r.showcase?'示范':r.score+' 分')+'</strong>　参观 ›</button>'
 }).join('')
 const me=info?'<p>'+info.label+'　'+score(s)+' 分</p>':'<p>登录一页通后可以保存进度、参与排行并参观同学的校园。</p>'
 const share=canShare?'<button class="mini yes" data-a="share">'+(info.shared?'关闭参观并退出排行':'开放参观并加入排行')+'</button>':info?'<small>完成一个校日后可开放参观。</small>':'<a href="https://econbymike.com/campus/">前往一页通 ↗</a>'
 return me+share+'<div class="campuslist">'+list+'</div><small>仅分享布局和系统编号。最近 5 个校日累计，每天学习成果 400 分、满意度 300 分、就餐住宿和活动 200 分、办学规模 100 分。示范校不计排名。</small>'
}
export function tourState(data){
 return {...fresh(),name:data.label,items:data.items,roads:data.roads,covers:data.covers}
}
