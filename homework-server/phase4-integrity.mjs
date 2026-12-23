import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {assert} from './validation.mjs';

export const LOCAL_REVIEW_OWNER='adcf3de6-5a8a-4df1-8764-ecac93ac5702';
const pinned=JSON.parse(readFileSync(new URL('./phase4-reviewed.json',import.meta.url),'utf8'));
const fields=['id','owner','sourceId','number','course','apBankPhase','type','unitId','topic','sourcePages','questionImages','regions','sharedMaterial','searchText','answerFileId','answerPages','answerSource','answer','optionLabels','options','maxPoints','manualOnly','requiresAudio','requiresSpokenResponse','audioMeta','audioFileIds','languageTask','practiceOnly','rubricProvenance','version','reviewedBy','evidenceHash','status','surfaceVerified','publicationHold','reviewFlags'];
function canonical(value){
  if(Array.isArray(value))return value.map(canonical);
  if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));
  return value;
}
export function deriveOwnedFileId(targetOwner,canonicalFileId){
  if(!canonicalFileId||targetOwner===LOCAL_REVIEW_OWNER)return canonicalFileId;
  return 'ap-own-'+createHash('sha256').update(String(targetOwner)+':'+String(canonicalFileId)).digest('hex');
}
export function phase4Digest(q){
  return createHash('sha256').update(JSON.stringify(canonical(Object.fromEntries(fields.map(k=>[k,q[k]]))))).digest('hex');
}
function matchesPinnedPhase4(q){
  if(!q?.owner||q.owner===LOCAL_REVIEW_OWNER||!q.canonicalFileRefs)return pinned[q.id]===phase4Digest(q);
  const refs=q.canonicalFileRefs;
  if(q.supplementFileId||refs.supplementFileId)return false;
  if(q.audioFileIds&&!Array.isArray(q.audioFileIds))return false;
  if(!Array.isArray(refs.questionImages)||refs.questionImages.length!==q.questionImages?.length)return false;
  if(!refs.questionImages.every((cid,i)=>typeof cid==='string'&&deriveOwnedFileId(q.owner,cid)===q.questionImages[i]))return false;
  if(Boolean(q.answerFileId)!==Boolean(refs.answerFileId))return false;
  if(refs.answerFileId&&deriveOwnedFileId(q.owner,refs.answerFileId)!==q.answerFileId)return false;
  if(Boolean(q.audioFileIds?.length)!==Boolean(refs.audioFileIds?.length))return false;
  if(refs.audioFileIds){
    if(!Array.isArray(refs.audioFileIds)||refs.audioFileIds.length!==q.audioFileIds.length)return false;
    if(!refs.audioFileIds.every((cid,i)=>typeof cid==='string'&&deriveOwnedFileId(q.owner,cid)===q.audioFileIds[i]&&deriveOwnedFileId(q.owner,cid)===q.audioMeta?.[i]?.fileId))return false;
  }
  if(Boolean(q.languageTask?.track)!==Boolean(refs.track))return false;
  if(refs.track&&deriveOwnedFileId(q.owner,refs.track)!==q.languageTask.track)return false;
  const restored={
    ...q,
    owner:LOCAL_REVIEW_OWNER,
    questionImages:refs.questionImages,
    ...(refs.answerFileId?{answerFileId:refs.answerFileId}:{}),
    ...(refs.audioFileIds?{
      audioFileIds:refs.audioFileIds,
      audioMeta:q.audioMeta.map((m,i)=>({...m,fileId:refs.audioFileIds[i]})),
    }:{}),
    ...(refs.track?{languageTask:{...q.languageTask,track:refs.track}}:{}),
  };
  return pinned[q.id]===phase4Digest(restored);
}
export function verifyPhase4(q){
  assert(q.apBankPhase===4 && q.evidenceHash && !q.deletedAt && !q.supplementFileId &&
    matchesPinnedPhase4(q),'题面、音轨或评分依据已变化，须重新逐题审核',409);
  if(q.type==='short')assert(q.answerFileId&&q.answerPages?.length,'缺少题目评分文件',409);
  if(q.status==='ready'&&(q.requiresAudio||q.requiresSpokenResponse)){
    const m=q.languageTask;
    assert(m && q.type==='short' && q.manualOnly &&
      (q.requiresAudio ? m.track && m.track===q.audioFileIds?.[0] && m.track===q.audioMeta?.[0]?.fileId : m.mode==='timer') &&
      (!q.requiresSpokenResponse || m.windows.length>0),'本题未核准听说作答方式',409);
  }
}
export function phase4Binding(q){
  return Object.hasOwn(pinned,q.id)||q.apBankPhase===4;
}
