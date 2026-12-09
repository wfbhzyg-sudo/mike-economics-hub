import {categoryOf} from '../homework/assessment-category.js';

export function ordinaryHomework(a){
  return a.type==='assignment'&&!a.deletedAt&&!a.offline&&a.format!=='score'&&
    a.assessmentMode!=='exam'&&!a.makeupFor&&!Object.values(a.makeupForByClass||{}).some(Boolean)&&categoryOf(a).id==='homework';
}
export function sundayClose(instant){
  const offset=8*3600000;
  const local=new Date(Date.parse(instant)+offset);
  local.setUTCDate(local.getUTCDate()+(7-local.getUTCDay())%7);
  local.setUTCHours(23,59,59,999);
  return new Date(local.getTime()-offset).toISOString();
}
export async function applyWeeklyHomework(db,a,c){
  if(!ordinaryHomework(a)||a.lateUntil||!a.publishedAt)return;
  const pref=await db.get('weekly-homework:'+a.teacherId,c);
  if(pref?.enabled!==true)return;
  // A scheduled assignment is first available on the later of publication and opening.
  a.lateUntil=sundayClose(a.opensAt&&Date.parse(a.opensAt)>Date.parse(a.publishedAt)?a.opensAt:a.publishedAt);
  a.allowLate=true;
}
