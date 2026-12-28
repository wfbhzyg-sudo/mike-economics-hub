  const study=!linked&&is("micro:6.5"),h=study?(m===2?35+10*t:35):35+15*t
  curve('45°',x=>x,4);curve('A',x=>x<=60?h*x/60:h+(100-h)*(x-60)/40);curve('B',x=>x<=60?.25*x:15+85*(x-60)/40,1)
  if(study&&!m){dot(60,h,'60',null);read('Rank households by income, lowest first. Does a share of households also tell you their income share?','按收入从低到高给家庭排序。知道家庭占比，就知道他们的收入占比了吗？')}else{
   dot(60,h);dot(60,15);dot(100,100)
  read('Bottom 60% in A: '+h+'% of income.','A 国最低收入的 60% 家庭占收入的 '+h+'%。')
  read('Top 40% in A: '+(100-h)+'%.','A 国最高收入的 40% 家庭占收入的 '+(100-h)+'%。')
   if(study&&m===2)read('Compare with 35%. One point cannot describe the entire distribution.','与刚才的 35% 比一比。仅凭一点，无法确定整条曲线的变化。')
   }
