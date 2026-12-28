(function gameStart(v){
 const group=document.querySelector('.u-switch'),root=group.closest('.u-pair')
 const buttons=[...group.querySelectorAll('button')],state=[0,0]
 function update(){
  const i=2*state[0]+state[1]
  buttons.forEach(b=>b.setAttribute('aria-pressed',state[b.dataset.firm]===+b.dataset.price))
  root.querySelectorAll('td').forEach((e,n)=>e.classList.toggle('hit',i===n))
  const gains=[v[i^2][0]-v[i][0],v[i^1][1]-v[i][1]]
  const text=gains.map((n,k)=>bi((k?'SkyJet':'AeroCo')+': '+(n>0?'+':'−')+'$'+Math.abs(n)+'m',(k?'乙':'甲')+'：'+(n>0?'+':'−')+Math.abs(n)*100+' 万美元'))
  root.querySelector('.u-feedback').innerHTML=bi('Gain from switching alone','单独改价的利润变化')+'<strong>'+text.join('<br>')+'</strong>'+ (gains.every(x=>x<=0)?bi('Neither gains. Nash equilibrium.','双方都无法靠单独改价获益，达到纳什均衡。'):bi('At least one firm can gain.','至少一方有动机改价。'))
 }
 group.onclick=e=>{const b=e.target.closest('button');if(b){state[+b.dataset.firm]=+b.dataset.price;update()}}
 update()
})([[60,60],[20,90],[90,20],[35,35]]);
