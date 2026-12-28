  curve('MC',mc,1);if(!market)curve('AVC',av,2);if(!inspect||linked||mode)curve('ATC',at)
  if(quiz){dot(10,6);dot(12.5,10);dot(20,11);dot(20,14);curve('P',()=>14,3)}
  else if(inspect&&!linked&&!mode){
   dot(q,mc(q));dot(a,av(a))
   read('Q = '+round(q)+' · MC = '+round(mc(q))+' · AVC = '+round(av(q)),'产量 '+round(q)+' · 边际成本 '+round(mc(q))+' · 平均可变成本 '+round(av(q)))
   read('At 7.5 units, marginal cost crosses average variable cost at its minimum. Add fixed cost next.','产量为 7.5 时，边际成本穿过平均可变成本最低点。再加入固定成本，看另一条平均线。')
  }else if(inspect){
