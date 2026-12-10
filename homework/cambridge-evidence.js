// Cambridge objectives are distinct from the AP Economics skill categories.
export const cambridgeCourse = 'igcse-0455';
export const objectives = [
  {id:1,name:'AO1 知识与理解',choice:true},
  {id:2,name:'AO2 分析',choice:true},
  {id:3,name:'AO3 评价',choice:false}
];
export const taskTypes = {
  concept:'概念辨识', calculation:'数值计算', diagram:'经济图示',
  data:'资料解读', reasoning:'因果分析', judgement:'权衡与评价'
};

export function cambridgeEvidenceMarkup(value,h,teacher=false){
  if(value.course!==cambridgeCourse)return '';
  const groups=value.diagnosticTasks||[];
  return '<section class="cie-evidence"><h3>按题型看失分</h3>'+(!groups.length?'<p>有逐题评分后显示。</p>':groups.map(g=>{
    const caption=g.band===null?'样本积累中':'第 '+g.band+' 档';
    return '<details><summary>'+h(taskTypes[g.step])+' · '+g.count+' 题 · '+caption+'</summary><p>首答 '+g.earned+' / '+g.possible+' 分</p>'+g.losses.map(r=>{
      const route=(teacher?(globalThis.location?.pathname.startsWith('/teacher')?'#work/review/':'#review/'):'#result/')+encodeURIComponent(r.submissionId)+(teacher?'/item-':'/')+encodeURIComponent(r.questionId);
      return '<p><a href="'+route+'">'+h(r.source)+' · '+h('Q'+String(r.number).replace(/^(\d+)([a-h])$/,'$1($2)'))+'</a>　'+h(r.topic)+' · '+r.score+' / '+r.max+' 分 <small>'+h(r.format==='choice'?'选择题':'结构题小问')+'</small></p>';
    }).join('')+(g.losses.length?'':'<p>暂无失分记录。</p>')+'</details>';
  }).join(''))+'</section>';
}
