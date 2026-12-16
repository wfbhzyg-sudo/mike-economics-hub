import {lessonFocus} from '../homework/lesson-focus.js';
import {categoryOf} from '../homework/assessment-category.js';
import {classKey} from '../homework/course-scope.js';
import {scoreBand} from '../homework/score-bands.js';
import {unitCourse} from '../homework/subject-catalog.js';
import {questionLessonReference} from './lesson-reference.mjs';
import {workDate} from '../homework/grade-journey-model.js';

const round=n=>Math.round(n*10)/10;
const validScore=(v,max)=>Number.isFinite(v)&&Number.isFinite(max)&&max>0&&v>=0;
const valid=(v,max)=>validScore(v,max)&&v<=max;
const order=(a,b)=>a.localeCompare(b,'en',{numeric:true});

export function isReportExam(a){
  return categoryOf(a).id!=='homework';
}

export function chaptersFor(course,cells,units,bank,mistakes,unitFilter=''){
  const topics=new Map(),coverage={unmapped:0,totalOnly:0};
  for(const u of units.filter(u=>unitCourse(u.id)===course&&(!unitFilter||u.id===unitFilter)))
    for(const t of u.topics||[])topics.set(t.id,{id:t.id,name:t.name||t.title||t.id,unit:u.id,earned:0,possible:0,count:0,passed:0,waiting:0,open:0,recovered:0});
  // Compare separate first attempts in submission order, never a regrade or a redo.
  const sessions=new Map();
  const lookup=new Map(mistakes.map(m=>[JSON.stringify([m.submissionId,m.questionId]),m]));
  for(const cell of cells){
    if(cell.status!=='graded')continue;
    const attempts=(cell.record.attempts||[]).filter(s=>s.status!=='returned'&&s.publishedGrade&&!s.publishedGrade.absent);
    const first=attempts.findLast(s=>Number.isFinite(s.publishedGrade.total));
    if(!first)continue;
    const initial=[...(first.gradeHistory||[]),first.publishedGrade].find(g=>g&&!g.absent&&Number.isFinite(g.total));
    const g=initial?.questions?.length?initial:first.offlineEvidence?first.publishedGrade:null;
    if(!g?.questions?.some(q=>validScore(q.score,q.maxPoints))){coverage.totalOnly++;continue;}
    const source=new Map((first.rubricSnapshot||[]).map(q=>[q.id,q]));
    const submitted=Date.parse(first.submittedAt);
    const seen=new Set(),current=cell.record.effective,credits=current.publishedGrade?.scoreSources?.byQuestion||{};
    for(const q of g.questions){
      if(seen.has(q.id)||!validScore(q.score,q.maxPoints))continue;
      seen.add(q.id);
      const meta=source.get(q.id)||{},lib=bank.get(meta.libraryQuestionId);
      const paper=cell.sourceAssignment||cell.assignment;
      let ref=questionLessonReference(meta,paper);
      if(!ref.topic&&lib&&(lib.version||1)===(meta.libraryVersion||1))ref=questionLessonReference(lib,paper);
      const t=topics.get(ref.topic);
      if(!t||ref.unit!==t.unit){coverage.unmapped++;continue;}
      t.earned+=q.score;t.possible+=q.maxPoints;t.count++;
      if(Number.isFinite(submitted)&&first.assignmentId){
        if(!sessions.has(t))sessions.set(t,new Map());
        const attemptsByWork=sessions.get(t);
        if(!attemptsByWork.has(first.assignmentId))attemptsByWork.set(first.assignmentId,{submitted,count:0,earned:0,possible:0});
        const work=attemptsByWork.get(first.assignmentId);
        work.count++;work.earned+=q.score;work.possible+=q.maxPoints;
      }
      // Question identifiers belong to the attempt version. Never attribute a redo's credit to a different paper.
      if(q.score<q.maxPoints){
        const same=current.id===first.id||(first.version!=null&&current.version===first.version);
        const m=same&&lookup.get(JSON.stringify([current.id,q.id]));
        if(m?.verification?.status==='passed')t.passed++;
        else if(['queued','running','manual'].includes(m?.verification?.status))t.waiting++;
        else if(m||current.id===first.id){
          t.open++;
          if(m)t.firstMistake??={assignmentId:m.assignmentId,questionId:m.questionId};
        }
        if(same)t.recovered+=Number(credits[q.id])||0;
      }
    }
  }
  for(const [topic,works] of sessions){
    const [latest,previous]=[...works.values()].sort((a,b)=>b.submitted-a.submitted);
    if(!previous||latest.submitted===previous.submitted||latest.count<2||previous.count<2)continue;
    const now=latest.earned/latest.possible,before=previous.earned/previous.possible;
    if(now>=.8&&before<=.6)topic.change='improved';
    if(now<=.6&&before>=.8)topic.change='revisit';
  }
  const rows=[...topics.values()].sort((a,b)=>order(a.id,b.id)).map(t=>({...t,titleZh:lessonFocus[course+':'+t.id]?.titleZh||'',titleEn:lessonFocus[course+':'+t.id]?.titleEn||t.name,recovered:round(t.recovered),band:scoreBand(t.possible?t.earned/t.possible*100:null)}));
  const weak=rows.filter(t=>t.count>=3&&t.earned/t.possible<.8).sort((a,b)=>a.earned/a.possible-b.earned/b.possible||b.open+b.waiting-a.open-a.waiting||b.count-a.count||order(a.id,b.id)).slice(0,5);
  return {topics:rows,weak,coverage};
}

// Use the same percentage axis for the bins and both markers, even when a
// small class forces adjacent bins to merge or papers use different maxima.
function histogram(rates) {
  if(rates.length<10)return null;
  const axisMax=rates.reduce((max,r)=>Math.max(max,Math.ceil(r/100)*100),100);
  const step=axisMax/5;
  const bins=Array.from({length:5},(_,i)=>({from:i*step,to:(i+1)*step,count:0}));
  for(const rate of rates)bins[Math.max(0,Math.min(4,Math.floor(rate/step)))].count++;
  let i;
  while(bins.length>1&&(i=bins.findIndex(b=>b.count>0&&b.count<3))!==-1){
    const k=i===bins.length-1?i-1:i;
    const [a,b]=bins.splice(k,2);bins.splice(k,0,{from:a.from,to:b.to,count:a.count+b.count});
  }
  return {n:rates.length,meanRate:round(rates.reduce((a,b)=>a+b,0)/rates.length),bins};
}

export function anonymousExam(values,studentId){
  const grades=values.filter(v=>validScore(v.score,v.max));
  const stats=histogram(grades.map(g=>g.score*100/g.max));
  if(!stats)return null;
  const same=grades.every(g=>g.max===grades[0].max),own=grades.find(g=>g.person===studentId);
  return {...stats,mean:same?round(grades.reduce((n,g)=>n+g.score,0)/grades.length):stats.meanRate,max:same?grades[0].max:100,
    student:own?{score:own.score,max:own.max,rate:round(own.score*100/own.max)}:null};
}
function gradeClasses(row,assigned,roster){
  const ids=row.classes?.length?row.classes:assigned.size===1?[...assigned]:roster?.get(row.person);
  return [...new Set((ids||[]).map(classKey))].filter(id=>assigned.has(id));
}

export function examDistributions(assignments,classes,records,studentId,roster){
  const rows=Map.groupBy(records,r=>r.assignment);
  const result=[];
  for(const a of assignments.filter(isReportExam)){
    const assigned=new Set((a.classIds||[]).map(classKey));
    for(const cls of classes.filter(c=>assigned.has(classKey(c.id)))){
      const id=classKey(cls.id),unique=new Map();
      for(const r of rows.get(a.id)||[]){
        if(unique.has(r.person)||!validScore(r.score,r.max))continue;
        if(gradeClasses(r,assigned,roster).includes(id))unique.set(r.person,r);
      }
      const stats=anonymousExam([...unique.values()],studentId);
      if(stats)result.push({assignmentId:a.id,className:cls.name,title:a.title,date:workDate(a),...stats});
    }
  }
  return result.sort((a,b)=>b.date.localeCompare(a.date)||order(a.title,b.title));
}

export function periodDistributions(assignments,classes,records,roster){
  const allowed=new Map(classes.map(c=>[classKey(c.id),c]));
  const audience=new Map(assignments.map(a=>[a.id,new Set((a.classIds||[]).map(classKey))]));
  const totals=new Map();
  for(const r of records){
    const assigned=audience.get(r.assignment);
    if(!assigned||!Number.isFinite(r.score)||r.score<0||!(r.max>0))continue;
    for(const id of gradeClasses(r,assigned,roster)){
      if(!allowed.has(id))continue;
      if(!totals.has(id))totals.set(id,new Map());
      const people=totals.get(id),person=people.get(r.person)||{sum:0,n:0};
      person.sum+=r.score/r.max*100;person.n++;people.set(r.person,person);
    }
  }
  return [...totals].flatMap(([id,people])=>{
    const stats=histogram([...people.values()].map(p=>round(p.sum/p.n)));
    return stats?[{...stats,className:allowed.get(id).name}]:[];
  });
}
export function mockHistoryOf(attempts){
  return attempts.filter(a=>valid(a.result?.total,a.result?.maxPoints)).map(a=>({id:a.id,date:a.submittedAt,rate:round(a.result.total*100/a.result.maxPoints),correct:a.result.total,count:a.result.maxPoints,seconds:a.result.durationSeconds})).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
}
