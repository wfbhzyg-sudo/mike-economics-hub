import {examColumns,selectedPaper,paperApplies} from './exam-groups.js';
import {classKey} from './course-scope.js';
import {audienceClasses,optionalHistory} from './assignment-audience.js';
import {submissionLabel} from './ui-labels.js';
import {assignmentRecords,gradeSummary} from './learning-model.js';
export const rateOf=g=>g?.maxPoints>0&&Number.isFinite(g.total)?Math.round(g.total/g.maxPoints*1000)/10:null;
export const workDate=a=>a.dueAt||a.createdAt||'';
export function visibleAssignments(data,papers=false){const used=new Set(data.submissions.filter(s=>s.status!=='draft').map(s=>s.assignmentId));const visible=data.assignments.filter(a=>(a.published!==false&&!a.deletedAt)||used.has(a.id)).sort((a,b)=>workDate(a).localeCompare(workDate(b))||a.id.localeCompare(b.id));return papers?visible:examColumns(visible);}
export function cellFor(a,student,record,time=Date.now(),scopeClass=''){
 if(!paperApplies(a,student.id,record?.effective?.classIds||record?.latest?.classIds,student.classIds)){
   return {assignment:a,student,rate:null,status:'unassigned',label:'—',required:false};
 }
 const scoped=scopeClass&&Object.keys(a.individualRecipients||{}).length>0;
 const matches=id=>!scoped||classKey(id)===classKey(scopeClass);
 if(scoped&&record&&!a.examScope&&!(record.effective?.classIds||record.latest.classIds)?.some(matches))record=undefined;
 const rate=record?.grade?.absent?null:rateOf(record?.grade),latest=record?.latest,inClass=audienceClasses(a,student).some(matches),required=a.published!==false&&(Boolean(latest)||!optionalHistory(a,student.id))&&(inClass||a.audience?.required||a.audience?.students?.some(u=>u.id===student.id&&(!scoped||u.classIds?.some(matches)))),known=a.audience?.confirmedAt;
 let status,label;if(record?.grade?.absent){status='absent';label='留空';}else if(rate!==null){status='graded';label=rate+'%';}
 else if(latest){status=['needs_review','returned','failed'].includes(latest.status)?'attention':'pending';label=submissionLabel(latest.status);}
 else if(required&&a.opensAt&&Date.parse(a.opensAt)>time){status='todo';label='尚未开放';}
 else if(required){status=a.dueAt&&Date.parse(a.dueAt)<time?'missing':'todo';label=status==='missing'?'未交':'待完成';}
 else{status='unassigned';label='—';}
 return {assignment:a,student,record,rate,status,label,required:Boolean(required),audienceKnown:Boolean(known),pendingUpdate:Boolean(record?.pendingUpdate),late:Boolean(latest?.late)};
}
export function cellsFor(data,student,assignments=visibleAssignments(data),scopeClass=''){const map=new Map(assignmentRecords(data.submissions.filter(s=>s.studentId===student.id),data.assignments).map(r=>[r.assignmentId,r]));const time=Date.now();
 return assignments.map(exam=>{
   const cell=paper=>cellFor(paper,student,map.get(paper.id),time,scopeClass);
   if(!exam.examPapers)return cell(exam);
   const papers=exam.examPapers.map(p=>scopeClass&&p.examScope&&!p.examScope.includes(classKey(scopeClass))?{assignment:p,student,rate:null,status:'unassigned',label:'—',required:false}:cell(p));
   const scored=papers.filter(p=>p.status==='graded');
   const choice=selectedPaper(exam,student.id,scored.map(p=>p.assignment.id));
   if(choice===null)return {...papers[0],assignment:exam,record:null,status:'conflict',label:'待选定成绩',rate:null,pendingUpdate:false};
   const selected=scored.find(p=>p.assignment.id===choice)||papers.find(p=>p.record&&!p.record.grade?.absent)||papers.slice(1).find(p=>p.required)||papers[0];
   return {...selected,assignment:exam,sourceAssignment:selected.assignment};
 });}
export function cellSummary(cells){return gradeSummary(cells.map(c=>c.record).filter(Boolean));}
export function progressChange(cells){const rates=cells.filter(c=>c.rate!==null).map(c=>c.rate);if(rates.length<6)return null;return Math.round((rates.slice(-3).reduce((a,b)=>a+b,0)-rates.slice(-6,-3).reduce((a,b)=>a+b,0))/3*10)/10;}
export function timeRange(mode,from='',to='',now=new Date()){
 const y=now.getFullYear(),m=now.getMonth()+1,iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 if(mode==='term')return m>=8?{from:`${y}-08-01`,to:`${y+1}-01-31`}:m===1?{from:`${y-1}-08-01`,to:`${y}-01-31`}:{from:`${y}-02-01`,to:`${y}-07-31`};
 if(mode==='month'){const d=new Date(now);d.setDate(d.getDate()-29);return {from:iso(d),to:iso(now)};}
 return mode==='custom'?{from,to}:{from:'',to:''};
}
export function inRange(a,range){const stamp=Date.parse(workDate(a));if(!Number.isFinite(stamp))return !range.from&&!range.to;return (!range.from||stamp>=Date.parse(range.from+'T00:00:00'))&&(!range.to||stamp<=Date.parse(range.to+'T23:59:59.999'));}
export function csvValue(v){let s=String(v??'');if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}
export function gradeCSV(rows,assignments,data){const header=['学号/账号','姓名','作业ID','作业','状态','得分','满分','得分率','课堂AP参考','成绩版本','发布时间','首次得分','订正补回','教师调整'];const records=[header];for(const student of rows)for(const cell of cellsFor(data,student,assignments)){const g=cell.record?.grade;records.push([student.username||'',student.name,(cell.sourceAssignment||cell.assignment).id,(cell.sourceAssignment||cell.assignment).title,cell.status==='graded'?(cell.pendingUpdate?'已出分，新版本待更新':'已出分'):cell.label,g?.total??'',g?.maxPoints??'',cell.rate??'',cell.rate===null?'':Math.min(5,Math.floor(cell.rate/20)+1),g?(g.revision||1):'',g?.publishedAt||'',g?.scoreSources?.first??g?.total??'',g?.scoreSources?.recovered??(Number.isFinite(g?.total)?0:''),g?.scoreSources?.adjustment??'']);}return '\uFEFF'+records.map(r=>r.map(csvValue).join(',')).join('\r\n');}

export function latestPublishedCell(cells) {
  let latest = null, latestTime = -Infinity;
  for (const cell of cells) {
    if (cell.status !== 'graded') continue;
    const submission = cell.record.effective;
    const time = [submission.publishedGrade.publishedAt, submission.submittedAt, cell.assignment.createdAt]
      .map(Date.parse).find(Number.isFinite) ?? -Infinity;
    if (!latest || time > latestTime || (time === latestTime && submission.id > latest.record.effective.id)) {
      latest = cell;
      latestTime = time;
    }
  }
  return latest;
}
