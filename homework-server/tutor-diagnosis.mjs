// A question seen in multiple assignments counts once, using its latest outcome.
// Equal timestamps are a batch, not evidence of the order of answers on a paper.
export function diagnose(samples){
 const seen=new Set(),recent=[];
 for(const s of [...samples].sort((a,b)=>b.at.localeCompare(a.at)||Number(a.correct)-Number(b.correct))){
   // Keep the boundary batch whole: taking the first eight from a 30-question
   // paper sorted by outcome would bias the estimate toward wrong answers.
   if(recent.length>=8&&s.at!==recent.at(-1).at)break;
   if(seen.has(s.key))continue;
   seen.add(s.key);recent.push(s);
 }
 if(!recent.length)return null;
 const misses=recent.filter(x=>!x.correct&&!x.fixed);
 const fixed=recent.filter(x=>x.fixed).length;
 const latestMiss=recent.find(x=>!x.correct);
 const fresh=recent.filter(x=>x.correct&&(!latestMiss||x.at>latestMiss.at)).length;
 const recovered=fresh>=2;
 const skills=new Map();
 for(const m of misses)if(m.skill)skills.set(m.skill,(skills.get(m.skill)||0)+1);
 const skill=[...skills].sort((a,b)=>b[1]-a[1])[0]?.[0]||'';
 const weak=misses.length>=2&&misses.length*3>=recent.length;
 const [stage,label,priority,style]=recovered
   ?['steady','近期稳定',1,'extend']
   :misses.length&&fresh?['improving','正在改善',5,'transfer']
   :weak?['focus','重点巩固',9,misses[0].mock?'recall':'contrast']
   :misses.length?['check','再测一下',6,misses[0].mock?'recall':'contrast']
   :fixed?['transfer','订正后迁移',4,'transfer']:['observe','继续观察',2,'extend'];
 const right=recent.filter(x=>x.correct).length;
 return {stage,label,priority,style,skill:skill||recent[0].skill||'',
   evidence:'最近 '+recent.length+' 道不同题，答对 '+right+' 道'+(fixed?'，另有 '+fixed+' 道订正通过':''),
   weight:priority+misses.length/(recent.length+2),at:recent[0].at};
}
