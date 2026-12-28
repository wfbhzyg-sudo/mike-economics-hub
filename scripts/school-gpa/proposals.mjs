import {createHash} from 'node:crypto';
import {assert} from '../../homework-server/validation.mjs';

// Canonical order also survives a JSONB round trip.
export function stamp(data){
 const sorted=v=>Array.isArray(v)?v.map(sorted):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,sorted(v[k])])):v;
 return createHash('sha256').update(JSON.stringify(sorted(data))).digest('hex');
}
export function propose({config,state,scores,live,intent={},creating=false}){
 const match=new Map(scores.map(s=>[String(s.student_id),s]));
 const op=intent.op||'repair',last=state.journal?.at(-1);
 const rows=[],writes=[];
 let conflicts=0,review=0;
 for(const {schoolStudentId:id} of config.members){
   const s=match.get(id),cell=creating?{points:null,comment:null}:live[id],prior=state.cells?.[id];
   const before=cell?.points??null;
   const changed=prior?before!==prior.points||cell?.comment!==prior.comment:before!==null||cell?.comment!=null;
   const r={id,before,points:s?.points??null,reason:'等待成绩或人工核对',raw:s?.raw,recovered:s?.recovered};
   rows.push(r);
   if(!cell||changed){r.reason='学校已修改或名单变化，保留';conflicts++;continue;}
   if(intent.student&&intent.student!==id){r.reason='本次未选';continue;}
   if(!s)continue;
   if(op==='undo'){
     const prev=last?.changes.find(v=>v.id===id);
     if(!prev||before!==prev.after||prev.before===null){r.reason='无可恢复的旧分';continue;}
     r.points=prev.before;r.reason='恢复上次登记前的分数';
   }else if(op==='adjust'){
     if(s.missing||!prior||before===null){r.reason='仅调整已登记的有效成绩';continue;}
     r.points=Number(Math.min(config.maximum+config.rule.extra,Math.max(0,before+intent.delta)).toFixed(6));
     r.reason='本次调整，保留以后规则';
   }else{
     if(state.pinned?.[id]){r.reason='保留单次调整';continue;}
     if(s.missing&&prior){r.reason='保留原成绩';continue;}
     r.reason=s.missing?'到期缺交':s.late?'有效补交':'已发布成绩';
   }
   if(r.points===before){r.reason='已一致';continue;}
   if(!intent.confirmed&&(config.rule.mode!=='auto'||(s.missing&&config.rule.missing==='review')||(s.late&&config.rule.late==='review')||
      (before!==null&&r.points<before))){review++;r.reason='等待教师确认';continue;}
   r.write=true;
   writes.push({student_id:id,points:r.points});
 }
 const digest=stamp([config,intent.op||'repair',intent.delta??0,intent.student||'',rows,state.journal?.at(-1)?.request||'']);
 if(intent.digest)assert(digest===intent.digest,'分数、范围或登记记录已变化，请重新预览',409);
 return {rows,writes,digest,conflicts,review};
}
export function recordReceipt(state,pending){
 const changes=pending.body.records.map(r=>({id:String(r.student_id),before:pending.before[r.student_id].points,after:r.points}));
 const entry={at:new Date().toISOString(),request:pending.body.request_id,op:pending.op||'auto',changes};
 state.journal=[...(state.journal||[]).slice(-29),entry];
 if(['adjust','undo'].includes(entry.op)){
   state.pinned||={};
   for(const row of changes)state.pinned[row.id]=true;
 }
}
