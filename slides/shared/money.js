function moneyGraph(type,change=0) {
 const X=q=>82+4.6*q,Y=i=>326-25*i
 const demand=type==='demand',supply=type==='supply',gap=type==='gap',mdOnly=type==='md'
 const d=demand?change:0,s=supply?change:0,q=50+s,i=(100+d-q)/10
 const blue='var(--accent)',amber='var(--warm)',green='var(--green)',ink='var(--ink)',grey='var(--muted)'
 let body='',labels='',points=''
 const line=(x,y,u,v,c,w=2,dash='')=>{body+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>'}
 function text(x,y,value,c=ink,a='middle',cls=''){
  const formatted=String(value).replace(/(MD|MS|i|Q)([12m])/g,'$1<tspan dy="5" font-size="17">$2</tspan><tspan dy="-5">&#8203;</tspan>')
  labels+='<text class="'+cls+'" x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="'+a+'" data-label="">'+formatted+'</text>'
 }
 function point(q,i,c){points+='<circle cx="'+X(q)+'" cy="'+Y(i)+'" r="6.5" fill="'+c+'" stroke="var(--card)" stroke-width="2"/>'}
 function rate(r,end,col=grey,tag=''){
  line(X(0),Y(r),X(end),Y(r),col,1.8,'5 5')
  text(X(0)-12,Y(r)+7,tag||r+'%',col,'end')
 }
 function quantity(q,col=ink,tag=''){text(X(q),354,tag||q,col)}
 function md(move,col,name,old=false){
  const start=Math.max(5,move+5),end=Math.min(88,92+move)
  const V=x=>Y((100+move-x)/10)
  line(X(start),V(start),X(end),V(end),col,old?3:4,old?'9 6':'')
  text(X(end)+11,V(end)+6,name,col,'start')
 }
 function ms(q,col,name,old=false){
  line(X(q),Y(9.55),X(q),Y(0),col,old?3:4,old?'9 6':'')
  text(X(q),Y(9.55)-12,name,col)
 }
 function arrow(a,b,r,col,double=false){
  const f=Math.sign(b-a),y=Y(r)
  line(X(a)+f*7,y,X(b)-f*8,y,col,3)
  for(const z of [-1,1]){
   line(X(b)-f*17,y+z*7,X(b)-f*8,y,col,3)
   if(double)line(X(a)+f*17,y+z*7,X(a)+f*8,y,col,3)
  }
 }
 line(82,67,82,326,ink,2.5);line(82,326,551,326,ink,2.5)
 text(14,36,'<tspan class="t-en">Nominal interest rate, i (%)</tspan><tspan class="t-zh">名义利率 i (%)</tspan>',ink,'start')
 text(548,398,'<tspan class="t-en">Quantity of money ($ billions)</tspan><tspan class="t-zh">货币量（十亿美元）</tspan>',ink,'end')
 text(66,350,'0',grey)
 const frq=type==='frq'
 if(mdOnly){
  const r=change,amt=100-10*r
  rate(r,amt);line(X(amt),Y(r),X(amt),326,grey,2,'5 5');quantity(amt)
  point(amt,r,green);md(0,blue,'MD')
 }else{
  const shift=d||s
  if(shift||frq){
   rate(5,50,grey,frq?'i1':'');point(50,5,grey)
   if(d||frq)md(0,grey,'MD1',true)
   if(s){ms(50,grey,'MS1',true);quantity(50,grey)}
   if(d||frq)arrow(d<0?35:20,(d<0?35:20)+(frq?20:d),d<0?6.5:8,blue)
   if(s)arrow(50,50+s,8.1,amber)
  }
  if(type!=='bare'){
   rate(frq?7:i,q,green,frq?'i2':'');point(q,frq?7:i,green)
   quantity(q,amber,frq?'Q1':'')
  }
  if(gap){
   const r=change,amt=100-10*r
   rate(r,Math.max(amt,50),grey)
   quantity(amt,blue);line(X(amt),Y(r),X(amt),326,blue,1.6,'4 6')
   arrow(amt,50,r,ink,true);point(amt,r,blue);point(50,r,amber)
  }
  md(frq?20:d,blue,d||frq?'MD2':'MD')
  ms(q,amber,s?'MS2':'MS')
 }
 return '<svg viewBox="0 0 600 418" data-abbr-keyed="1" role="img" aria-label="Money market" data-rate="'+(frq?7:i)+'" data-q="'+q+'">'+body+points+labels+'</svg>'
};(function initMoney(){
 const plot=(e,mode,val)=>{e.innerHTML=moneyGraph(mode,val)}
 for(const e of document.querySelectorAll('[data-money]'))plot(e,e.dataset.money,Number(e.dataset.value))
 const box=document.querySelector('.mm-lab'),graph=box.querySelector('.mm-chart'),out=box.querySelector('output')
 function change(btn){
  box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',btn===b))
  const [mode,x]=btn.dataset.shock.split(':'),amt=Number(x)
  plot(graph,mode,amt)
  const {q,rate}=graph.firstChild.dataset
  const reason={
   'base:0':bi('Start at the intersection. The public wants to hold exactly the available money.','先看交点。公众想持有的货币量恰好等于供给量。'),
   'demand:20':bi('More transactions raise money demand. At 5% there is a shortage. People sell bonds.','交易增多，货币需求右移。原利率 5% 下出现短缺，人们卖出债券。'),
   'demand:-20':bi('Fewer transactions reduce money demand. At 5% people try to buy bonds.','交易减少，货币需求左移。在原利率 5% 下，人们试图买入债券。'),
   'supply:20':bi('At 5% there is surplus money. People buy bonds. Trace the move along money demand.','原利率 5% 下出现货币过剩，人们买入债券。沿原需求曲线找到新均衡。'),
   'supply:-20':bi('At 5% there is a shortage. People sell bonds. Money demand has not shifted.','原利率 5% 下出现货币短缺，人们卖出债券。货币需求曲线没有移动。')
  }[btn.dataset.shock]
  out.innerHTML='<strong>'+bi('Rate','利率')+'　'+(amt?'5% → ':'')+rate+'%</strong><b>'+bi('Money　'+(q==='50'?'':'50 → ')+q+' billion dollars','货币量　'+(q==='50'?'':'500 → ')+(Number(q)*10)+' 亿美元')+'</b>'+reason+'<b>'+bi('Bond prices','债券价格')+'　'+(rate>5?bi('↓ Fall','↓ 下降'):rate<5?bi('↑ Rise','↑ 上升'):bi('Unchanged','不变'))+'</b>'
 }
 box.addEventListener('click',e=>{const b=e.target.closest('[data-shock]');if(b)change(b)})
 change(box.querySelector('button'))
})();
