import {assert} from '../../homework-server/validation.mjs';

// Only these data fields can cross the boundary from the interview.
// The assistant cannot supply identities, executable expressions or school IDs.
export const choices={
 source:['initial','official','half'],round:['exact','tenths','nearest','up','down'],
 missing:['blank','review','zero'],late:['auto','review','discount'],mode:['preview','confirm','auto']
};
const ranges={maximum:[0,100000],perTen:[0,100],full:[0,100],extra:[0,100],latePercent:[1,100],weight:[0.01,100]};
export function policy(input,partial=false){
 const out={};
 for(const [k,v] of Object.entries(choices)){
   if(partial&&!v.includes(input?.[k]))continue;
   assert(v.includes(input?.[k]),'请补全登分规则');
   out[k]=input[k];
 }
 for(const [k,[lo,hi]] of Object.entries(ranges)){
   const n=input?.[k];
   if(k==='latePercent'&&out.late!=='discount'){if(!partial)out[k]=100;continue;}
   const ok=Number.isFinite(n)&&n>=lo&&n<=hi&&Number(n.toFixed(2))===n;
   if(partial&&!ok)continue;
   assert(ok,'请核对满分、权重和加分范围');out[k]=n;
 }
 return out;
}
const six=n=>Number(n.toFixed(6));
export function compute(rule,{raw,recovered=0,max,count,late=false}){
 assert(Number.isFinite(raw)&&Number.isFinite(max)&&max>0&&raw>=0&&raw<=max&&Number.isFinite(recovered)&&recovered>=0&&Number.isSafeInteger(count)&&count>0,'无效的卷面成绩');
 const measured=raw+recovered*(rule.source==='initial'?0:rule.source==='half'?0.5:1);
 const target=rule.maximum||max;
 const base=six(measured/max*target);
 const reward=measured===0?0:measured>=max?rule.full:Math.floor(count/10)*rule.perTen;
 const ratio=late&&rule.late==='discount'?rule.latePercent/100:1;
 const cap=six(target+rule.extra);
 const n=Math.min(cap,six((base+reward)*ratio));
 const rounded=rule.round==='exact'?n:rule.round==='up'?Math.ceil(n):rule.round==='down'?Math.floor(n):
   rule.round==='tenths'?Math.round(n*10)/10:Math.round(n);
 return {points:Math.min(cap,rounded),base,reward,cap,ratio,measured:six(measured)};
}
export function samples(rule){
 return [[15,1,false],[13,0,false],[20,0,false],[0,0,false],[16,0,true]].map(([raw,recovered,late])=>({
   raw,recovered,late,...compute(rule,{raw,recovered,late,max:20,count:20})
 }));
}
export function isLate(a,s){
 const p=a.accommodations?.find(x=>x.studentId===s.studentId);
 const due=p?.dueAt||a.dueAt;
 return Boolean(due&&Date.parse(s.submittedAt)>Date.parse(due));
}
export function ruleMaximum(work,rule){
 const rubric=work.rubric;
 assert(rubric?.length&&rubric.every(q=>Number.isFinite(q.maxPoints)&&q.maxPoints>0),'请核对题目满分');
 const max=six(rubric.reduce((n,q)=>n+q.maxPoints,0));
 assert(rule.maximum||max<=100000,'学校满分超出范围');
 return rule.maximum||max;
}
