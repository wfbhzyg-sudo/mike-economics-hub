import {honors} from '../game/growth.js'
export function download(file,name){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(file);link.download=name
 document.body.appendChild(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
export function postcard(view,s,dusk){
 const paper=document.createElement('canvas')
 paper.width=1920;paper.height=1080
 const ctx=paper.getContext('2d')
 ctx.fillStyle=dusk?'#e3cbb8':'#c7e1d2';ctx.fillRect(0,0,1920,1080)
 view.photo(ctx,dusk)
 ctx.strokeStyle='#fff5d5';ctx.lineWidth=3;ctx.strokeRect(21,21,1878,1038)
 ctx.font='bold 41px Songti SC,STSong,serif'
 const width=Math.min(970,Math.max(464,ctx.measureText(s.name).width+162)),x=1862-width
 ctx.fillStyle='#17483ff2';ctx.fillRect(x,865,width,151)
 ctx.strokeStyle='#e9cd8f';ctx.lineWidth=2;ctx.strokeRect(x+7,872,width-14,137)
 ctx.fillStyle='#a64125';ctx.fillRect(x+29,899,80,80)
 ctx.fillStyle='#ffe4a0';ctx.font='bold 28px Georgia';ctx.fillText('N E',x+42,932);ctx.fillText('B S',x+44,965)
 ctx.fillStyle='#fff1cf';ctx.font='bold 41px Songti SC,STSong,serif';ctx.fillText(s.name,x+133,933,width-165)
 ctx.font='25px Songti SC,STSong,serif';ctx.fillStyle='#efce89'
 ctx.fillText('第 '+s.day+' 天   ·   '+('★'.repeat(s.stars||0))+' '+honors[s.stars||0],x+133,979)
 paper.toBlob(b=>{if(b)download(b,'NEBS-'+s.day+'.png')},'image/png')
}
