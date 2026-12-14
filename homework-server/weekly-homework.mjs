import {weeklyDates} from '../homework/weekly-schedule.js';
import {assert} from './validation.mjs';
import {categoryOf} from '../homework/assessment-category.js';

export function ordinaryHomework(a){
  return a.type==='assignment'&&!a.deletedAt&&!a.offline&&a.format!=='score'&&
    a.assessmentMode!=='exam'&&!a.makeupFor&&!Object.values(a.makeupForByClass||{}).some(Boolean)&&categoryOf(a).id==='homework';
}
export const sundayClose=instant=>weeklyDates(instant).lateUntil;
export async function weeklyEnabled(db,userId,c){
  return (await db.get('weekly-homework:'+userId,c))?.enabled===true;
}

// Only new forms send schedule intent. Never infer that clearing a date means "use default".
export function saveSchedule(a,b){
  if(!Object.hasOwn(b,'weeklySchedule'))return;
  const w=b.weeklySchedule;
  if(!w){delete a.weeklySchedule;return;}
  assert(['autoDue','autoLate','allowLate'].every(k=>typeof w[k]==='boolean'),'请核对作业期限设置');
  const lateUntil=w.allowLate&&!w.autoLate?w.lateUntil:null;
  if(w.allowLate&&!w.autoLate){
    assert(typeof lateUntil==='string'&&Number.isFinite(Date.parse(lateUntil))&&
      new Date(lateUntil).toISOString()===lateUntil,'请选择补交截止时间');
    assert(!a.opensAt||Date.parse(lateUntil)>Date.parse(a.opensAt),'补交截止时间应晚于开放时间');
  }
  a.weeklySchedule={autoDue:w.autoDue,autoLate:w.autoLate,allowLate:w.allowLate,lateUntil};
}

export async function applyWeeklyHomework(db,a,c){
  const schedule=a.weeklySchedule;
  delete a.weeklySchedule;
  if(!ordinaryHomework(a)||a.lateUntil||!a.publishedAt)return;
  if(!await weeklyEnabled(db,a.teacherId,c))return;
  const dates=weeklyDates(a.publishedAt,a.opensAt);
  if(schedule?.autoDue)a.dueAt=dates.dueAt;
  if(schedule&&!schedule.allowLate){a.allowLate=false;return;}
  a.lateUntil=schedule?.lateUntil||dates.lateUntil;
  a.allowLate=true;
}
