// One effects bus per tab. Music remains a separate, user-controlled recording.
export function sound(button){
 let ac,output,hiss,rain=0,enabled=true,last=-Infinity,streak=0
 const key='nebs.audio.v1'
 try{enabled=localStorage.getItem(key)!=='off'}catch{}
 function display(){
  button.setAttribute('aria-pressed',enabled)
  button.title=enabled?'关闭音效':'开启音效'
  button.setAttribute('aria-label',button.title)
  button.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-width="2" fill="none"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="'+(enabled?'M16 9q3 3 0 6M19 6q6 6 0 12':'M16 9l6 6m-6 0 6-6')+'"/></svg>'
  if(!ac)return
  output.gain.setTargetAtTime(enabled&&!document.hidden ? .48 : 0,ac.currentTime,.015)
  if(!enabled||document.hidden)ac.suspend().catch(()=>{})
  else ac.resume().catch(()=>{})
 }
 function unlock(){
  if(!enabled||document.hidden)return
  if(ac){if(ac.state==='suspended')ac.resume().catch(()=>{});return}
  try{
   ac=new AudioContext()
   output=ac.createGain();output.connect(ac.destination)
   const buffer=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate)
   const data=buffer.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   hiss=()=>{const node=ac.createBufferSource();node.buffer=buffer;node.loop=true;return node}
   display();rainfall(rain)
  }catch{ac=null}
 }
 function noise(level,freq,length){
  const node=hiss(),filter=ac.createBiquadFilter(),gain=ac.createGain()
  filter.frequency.value=freq;gain.gain.value=level
  node.connect(filter).connect(gain).connect(output);node.start()
  if(length){
   gain.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+length);node.stop(ac.currentTime+length)
  }
  return {node,gain}
 }
 let shower
 function rainfall(level){
  rain=level
  if(!ac)return
  if(level&&!shower)shower=noise(0,1400)
  if(!shower)return
  shower.gain.gain.setTargetAtTime(.08*level,ac.currentTime,.08)
  if(!level){shower.node.stop(ac.currentTime+.4);shower=null}
 }
 function ping(f,d=.17,delay=0,volume=.14,type='sine'){
  if(!ac||!enabled||document.hidden)return
  const start=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain()
  o.type=type;o.frequency.value=f
  g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(volume,start+.007)
  g.gain.exponentialRampToValueAtTime(.0001,start+d)
  o.connect(g).connect(output);o.start(start);o.stop(start+d+.01)
 }
 display()
 button.onclick=()=>{enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off')}catch{}unlock();display();ping(633)}
 for(const name of ['pointerdown','keydown'])window.addEventListener(name,unlock,{capture:true,passive:true})
 document.addEventListener('visibilitychange',display)
 return {
  rain:rainfall,
  bell(){[659.25,523.25,587.33,392].forEach((f,j)=>{ping(f,.87,j*.18,.12);ping(f*2.01,.33,j*.18,.024)})},
  cash(){ping(800);ping(1190,.35,.085)},
  combo(){for(const f of [523,659,784])ping(f,.64,0,.091)},
  place(kind){
   if(!ac||!enabled)return
   if(['erase','uncover','remove'].includes(kind)){ping(340);ping(180,.15,.05);return}
   if(['tree','hedge'].includes(kind)){noise(.31,2480,.26);return}
   streak=ac.currentTime-last<1.7?(streak+1)%5:0;last=ac.currentTime
   const pitch=[1,1.125,1.25,1.5,1.68][streak]
   const stone=['shell','road','plaza','arcade','fence'].includes(kind)
   noise(.19,stone?800:1850,.08);ping((stone?145:365)*pitch,.16,0,.28,'triangle')
  }
 }
}
