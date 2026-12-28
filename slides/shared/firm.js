function firm(delta,phase=4){
 const k=1.1,h=(1-85*k/121)/10
 const at=x=>30-x+(x-6)**2*(k/x+h)
 const mc=x=>30-2*x+2*k*(x-6)+h*(x-6)*(3*x-6)
 const d=x=>30+delta-x,mr=x=>d(x)-x
 let l=0,r=14
 for(let i=0;i<52;i++){const m=(l+r)/2;if(mr(m)>mc(m))l=m;else r=m}
 const q=(r+l)/2,p=d(q),a=at(q),av=a-36*k/q,profit=(p-a)*q
 const round=x=>String(+x.toFixed(2)),X=x=>72+x*23,Y=y=>319-y*7.6
 const green='var(--green)',blue='var(--accent)',rust='var(--warm)',ink='var(--ink)',muted='var(--muted)',violet='var(--violet)'
 let html=''
 function line(x,y,u,v,dash='',col=muted){html+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+col+'" stroke-width="2" stroke-dasharray="'+dash+'"/>'}
 function dot(x,y,c){html+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="5" fill="'+c+'"/>'}
 function label(x,y,s,c=ink,anchor='start'){html+='<text data-label="'+s+'" x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+c+'">'+s+'</text>'}
 function trace(fn,start,end,name,col){
  const pts=[]
  for(let i=0;i<=160;i++){
   const x=start+(end-start)*i/160,y=fn(x)
   if(y<=37&&y>=0)pts.push(round(X(x))+','+round(Y(y)))
  }
  html+='<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+col+'" stroke-width="3.8" stroke-linejoin="round"/>'
  label(X(end)+10,Y(fn(end))+6,name,col)
 }
 if(delta&&phase>=4)html+='<rect x="72" y="'+Y(Math.max(a,p))+'" width="'+(X(q)-72)+'" height="'+Math.abs(Y(a)-Y(p))+'" fill="'+(delta>0?green:rust)+'" opacity=".24"/>'
 line(72,29,72,319);line(72,319,532,319);label(16,27,'$');label(540,326,'Q');label(58,341,'0')
 trace(d,0,18,'D',blue)
 if(phase>=2){trace(mr,0,(30+delta-4)/2,'MR',violet);trace(mc,0,18,'MC',rust)}
 if(phase>=3)trace(at,.1,18,'ATC',green)
 if(delta<0&&phase===4)trace(x=>at(x)-36*k/x,.05,13.5,'AVC',muted)
 if(phase>=2){
  line(X(q),Y(phase>=3?p:mc(q)),X(q),319,'5 4');dot(q,mc(q),rust);label(X(q),346,round(q),ink,'middle')
 }
 if(phase>=3){
  line(72,Y(p),X(q),Y(p),'5 4',blue);dot(q,p,blue);label(62,Y(p)+6,round(p),blue,'end')
  if(delta){
   line(72,Y(a),X(q),Y(a),'4 4',green);dot(q,a,green)
   const y=Y(p)+Math.sign(delta)*Math.max(35,Math.abs(Y(p)-Y(a)))
   if(y!==Y(a))line(64,y,72,Y(a),'',green)
   label(62,y+6,round(a),green,'end')
  }
 }
 const ring=(x,y,c)=>{html+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="10" fill="none" stroke="'+c+'" stroke-width="2.5"/>'}
 if(!delta&&phase>=3)ring(q,p,blue)
 if(!delta&&phase>=4){
  ring(11,at(11),green)
  line(X(11),Y(at(11)),X(11),319,'4 4',green);dot(11,at(11),green);label(X(11),346,'11',green,'middle')
  line(X(q),357,X(q),369,'',green);line(X(q),369,X(11),369,'',green);line(X(11),369,X(11),357,'',green)
  label(X(11)+10,376,'11 − 6 = 5',green)
 }
 return {q,p,a,av,profit,mc:mc(q),min:at(11),svg:'<svg viewBox="0 0 578 393" data-abbr-keyed="1" role="img" aria-label="D, MR, MC, ATC">'+html+'</svg>'}
};(function firmStart(){
 for (const chart of document.querySelectorAll('.u-chart')){
  chart.innerHTML=firm(+chart.dataset.demand,+chart.dataset.phase).svg
 }
 const el=document.querySelector('.u-demand'),slider=el.querySelector('input'),out=el.querySelector('output')
 let mode=1
 function update(){
  const delta=mode===1?0:(mode===0?1:-1)*(4+Number(slider.value)/50)
  const data=firm(delta),n=x=>+x.toFixed(2)
  slider.disabled=mode===1
  el.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',mode===i))
  el.querySelector('.u-chart').innerHTML=data.svg
  out.innerHTML='<span>Q = '+n(data.q)+'　 P = '+n(data.p)+'<br>ATC = '+n(data.a)+'　 MC = '+n(data.mc)+'</span><strong>π '+(mode===1?'= ':'≈ ')+n(data.profit)+'</strong>'+[
  bi('Profit attracts entry. Demand for this firm falls.','利润吸引进入，这家企业面临的需求下降。'),
  bi('Demand is tangent to ATC. Excess capacity: 5 units.','需求曲线与平均总成本曲线相切。过剩产能为 5。'),
  bi('Price covers average variable cost (AVC = '+n(data.av)+'). Produce now; persistent losses prompt exit.','价格足以覆盖平均可变成本（AVC = '+n(data.av)+'）。短期继续生产，持续亏损会促使企业退出。')][mode]
 }
 slider.oninput=()=>{update()}
 el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{mode=i;update()})
 update()
})();
