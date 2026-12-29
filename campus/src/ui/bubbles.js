export function bubbles(box,view){
 const tags=Array.from({length:7},()=>box.appendChild(document.createElement('span')))
 return (people,session,env,net,floor)=>{
  const shown=[]
  if(view.span<90&&people)for(const a of people){
   if(a.level!==floor||a.onStairs||shown.length===tags.length)continue
   const t=session.tracks[a.i],b=env.byRoom.get(net.rooms[t.path.at(-1)])
   const place=session.names?.[a.i]
   const icon=a.umbrella?'💧':a.walking?'':t.served>session.deadline?'🍱':
    place?(/摊|艺音/.test(place)?'🎵':'❤️'):session.courses&&b?.noise>38?'🔊':session.courses&&b?.light<40?'💤':''
   if(!icon)continue
   const [x,y]=view.screen(a.x/3,a.z/3,a.y+2.8)
   if(x<42||y<88||x>innerWidth-95||y>innerHeight-72||shown.some(([u,v])=>Math.abs(x-u)<38&&Math.abs(y-v)<36))continue
   const el=tags[shown.length];shown.push([x,y])
   if(el.textContent!==icon)el.textContent=icon
   el.style.transform='translate('+Math.round(x-14)+'px,'+Math.round(y-28)+'px)'
  }
  tags.forEach((tag,i)=>tag.hidden=i>=shown.length)
 }
}
