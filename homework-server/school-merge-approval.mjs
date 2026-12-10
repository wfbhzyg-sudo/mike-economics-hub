import {assert,boundedText} from './validation.mjs';
export const mergeKind='school-merge-approval';
export const mergeKey=binding=>'merge-approval:'+binding;
export function approvalCurrent(r,scope){
  return !!r && r.scope===scope && Date.parse(r.expiresAt)>Date.now();
}
export async function reviewMerge({db,user,admin,action,method,input,res,json,checkCurrent}){
  assert(admin,'仅平台管理员可审批合列',403);
  if(action==='requests'&&method==='GET'){
    const {rows}=await db.query(`SELECT id,(data->>'version')::integer AS version,data->>'expiresAt' AS "expiresAt",(data->'summary')-'members' AS summary FROM ${db.table} WHERE kind=$1 AND data->>'status'='pending' AND data->>'expiresAt'>$2 ORDER BY created,id LIMIT 50`,[mergeKind,new Date().toISOString()]);
    json(res,{requests:rows.map(({id,version,expiresAt,summary})=>({id,version,expiresAt,...summary}))});return true;
  }
  assert(typeof input.id==='string'&&/^merge-approval:school-binding:[a-f0-9]{64}$/.test(input.id),'请选择待审批申请');
  if(action==='inspect'&&method==='POST'){
    const request=await db.get(input.id);
    assert(request?.status==='pending'&&request.version===input.version&&Date.parse(request.expiresAt)>Date.now(),'申请已更新或过期，请刷新',409);
    json(res,{members:request.summary.members});return true;
  }
  assert(action==='decide'&&method==='POST'&&['approved','rejected'].includes(input.decision),'无效审批');
  const validate=r=>{
    assert(r?.status==='pending'&&r.version===input.version&&Date.parse(r.expiresAt)>Date.now(),'申请已更新或过期，请刷新',409);
    assert(r.teacherId!==user.id,'须由申请者以外的管理员复核',403);
  };
  const prior=await db.get(input.id);validate(prior);
  if(input.decision==='approved')await checkCurrent(prior);
  await db.tx(async c=>{
    const r=await db.get(input.id,c);validate(r);
    const note=boundedText(input.note||'',400,'审批意见');
    const decision={...r,status:input.decision,reviewer:user.id,reviewedAt:new Date().toISOString(),note};
    await db.put(mergeKind,decision,c);
    await db.put('school-merge-decision',{...decision,id:r.id+':v'+r.version,requestId:r.id},c);
    await db.audit(user.id,'school_merge_'+input.decision,r.id,c);
  },input.id);
  json(res,{ok:true});return true;
}
