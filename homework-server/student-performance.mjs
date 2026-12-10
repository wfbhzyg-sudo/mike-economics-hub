import {cambridgeCourse,objectives,taskTypes} from '../homework/cambridge-evidence.js';
import {examColumns,selectedPaper,paperApplies} from '../homework/exam-groups.js';
import {weightedPerformance} from '../homework/weighted-performance.js';
import {categoryOf} from '../homework/assessment-category.js';
import {assignmentRecords,countsForAverage} from '../homework/learning-model.js';
import {questionLessonReference} from './lesson-reference.mjs';
import {subjectIds,subjectInfo} from '../homework/subject-catalog.js';
import {assignmentCourse,enrolledCourses} from '../homework/course-scope.js';
import {scoreBand} from '../homework/score-bands.js';

const recency=28*24*3600*1000;
const round=n=>Math.round(n*10)/10;
const rate=points=>points.possible?100*points.earned/points.possible:null;
const numbers=()=>({earned:0,possible:0,raw:0,count:0});
const add=(point,earned,possible,weight)=>{
  point.earned+=earned*weight;point.possible+=possible*weight;point.raw+=possible;point.count++;
};
const sameSkill=value=>String(value||'').match(/^([1-9]\d*)(?:[A-Z]|\b)/i)?.[1]||'';

function resolveSkill(value,definitions){
  const code=String(value||'').toUpperCase();
  return (code && definitions.find(s=>s.code?.toUpperCase()===code)?.id) || sameSkill(value);
}

function independentGrade(s){
  if(s.publishedGrade?.total===null || s.status==='returned')return null;
  if(s.offlineEvidence && s.publishedGrade?.questions?.length)return s.publishedGrade;
  const history=s.gradeHistory||[];
  return s.publishedGrade?.manualTotal && s.publishedGrade.questions?.length?
    [...history].reverse().find(g=>!g.manualTotal)||s.publishedGrade : s.publishedGrade;
}

export function testsAllSkills(a){
  return categoryOf(a).id!=='homework';
}

export function studentPerformance(submissions,assignments,mistakes,classes=[],library=[],at=Date.now(),gradedSubmissions=submissions){
  const records=new Map(assignmentRecords(gradedSubmissions.filter(s=>s.status!=='returned')).map(r=>[r.assignmentId,r]));
  const grades=new Map([...records].map(([id,r])=>[id,r.grade]));
  const columns=examColumns(assignments);
  const chosen=new Map();
  const applies=p=>paperApplies(p,gradedSubmissions[0]?.studentId,records.get(p.id)?.effective?.classIds);
  for(const col of columns)if(col.examScope&&applies(col))chosen.set(col.id,col.id);
  for(const exam of columns.filter(a=>a.examPapers)){
    const paperIds=exam.examPapers.filter(applies).map(p=>p.id);
    const eligible=paperIds.filter(key=>{const g=grades.get(key);return !g?.absent&&Number.isFinite(g?.total)&&g.maxPoints>0;});
    const source=selectedPaper(exam,gradedSubmissions[0]?.studentId,eligible);
    for(const key of paperIds)chosen.set(key,source);
  }
  assignments=assignments.filter(a=>!chosen.has(a.id)||chosen.get(a.id)===a.id);
  const bank=new Map(library.map(q=>[q.id,q]));
  // For a zero-score redo, the newly graded attempt replaces the earlier evidence.
  const retried=new Set(submissions.filter(s=>s.retryOf && s.status!=='returned' && Number.isFinite(s.publishedGrade?.total)).map(s=>s.assignmentId));
  const evidenceByAssignment=new Map();
  for(const s of submissions){
    const grade=independentGrade(s);
    if(s.status==='draft'||!Number.isFinite(grade?.total)||!(grade.maxPoints>0)||grade.total<0)continue;
    const date=s.submittedAt||s.createdAt||grade.publishedAt;
    const old=evidenceByAssignment.get(s.assignmentId);
    const order=old && (String(date).localeCompare(String(old.date)) || s.id.localeCompare(old.s.id));
    if(!old || (retried.has(s.assignmentId)?order>0:order<0)) evidenceByAssignment.set(s.assignmentId,{s,grade,date});
  }
  const bindings=(q,definitions)=>{
    const item=bank.get(q?.libraryQuestionId);
    const bankSkill=item&&(item.version||1)===(q.libraryVersion||1)?item.skill:null;
    const skill=resolveSkill(q?.skill||bankSkill,definitions);
    return q?.type==='choice'?skill:'';
  };
  const questionSkills=(info,q,definitions)=>{
    const choiceSkill=bindings(info,definitions);
    if(choiceSkill&&definitions[Number(choiceSkill)-1]?.choice)return [{skill:choiceSkill,score:q.score,max:q.maxPoints,pointId:''}];
    if(info?.type!=='short')return [];
    return (info.scoringPoints||[]).flatMap(p=>{
      const skill=resolveSkill(p.skill,definitions),earned=q.pointResults?.find(item=>item.id===p.id)?.earned;
      return skill&&definitions[Number(skill)-1]&&Number.isFinite(earned)&&earned>=0&&earned<=p.maxPoints?[{skill,score:earned,max:p.maxPoints,pointId:p.id}]:[];
    });
  };
  return [...new Set([...subjectIds,...enrolledCourses(classes).map(c=>c.id),...assignments.map(a=>a.courseId).filter(Boolean)])].map(course=>{
    const snapshot=assignments.find(a=>a.courseId===course && a.courseSkills?.length);
    const supplied=classes.find(c=>c.managed&&c.course===course&&Array.isArray(c.courseSkills))?.courseSkills || snapshot?.courseSkills;
    const valid=supplied?.length>0 && supplied.length<=32 && supplied.every((s,i)=>s?.id===i+1&&typeof s.name==='string'&&s.name.length>0&&s.name.length<=100&&typeof s.choice==='boolean');
    const cie=course===cambridgeCourse;
    const definitions=cie?objectives:(valid?supplied:(subjectInfo(course)?.skills||[]));
    const tasks=new Map(), taskKeys=new Set();
    const first=numbers(),transfer=numbers();
    let comprehensiveAssessments=0;
    const skills=Array.from({length:definitions.length},()=>({...numbers(),questions:new Set(),references:[]}));
    const available=assignments.filter(a=>countsForAverage(a)&&a.published&&!a.deletedAt&&assignmentCourse(a,classes)===course);
    const aIds=new Set(available.map(a=>a.id)),verified=new Map();
    for(const m of mistakes){
      if(!aIds.has(m.assignmentId)||m.verification?.status!=='passed')continue;
      const entry=evidenceByAssignment.get(m.assignmentId);
      const q=entry?.s.rubricSnapshot?.find(q=>q.id===m.questionId);
      if(entry?.s.id!==m.submissionId||!q)continue;
      const base=entry.grade.questions.find(q=>q.id===m.questionId);
      if(!base)continue;
      for(const category of new Set(questionSkills(q,base,definitions).filter(p=>p.score<p.max).map(p=>p.skill))){
        const times=verified.get(category)||[];
        times.push({date:m.verification.finishedAt,key:q.libraryQuestionId||q.prompt?.trim(),assignmentId:m.assignmentId});
        verified.set(category,times);
      }
    }
    const usedTransfer=new Set(),usedSkills=new Set();
    const ordered=available.sort((a,b)=>String(evidenceByAssignment.get(a.id)?.date||'').localeCompare(String(evidenceByAssignment.get(b.id)?.date||'')));
    for(const a of ordered){
      const source=evidenceByAssignment.get(a.id);
      if(!source)continue;
      const {s,grade,date}=source,parsed=Date.parse(date),weight=Number.isFinite(parsed)&&at-parsed<recency?2:1;
      if(!cie && testsAllSkills(a))comprehensiveAssessments++;
      const meta=new Map((s.rubricSnapshot||[]).map(q=>[q.id,q]));
      if(!a.performanceTransfer){
        const evidence=s.offlineEvidence;
        if(evidence?.scorePolicy==='cap-raw')add(first,Math.min(evidence.total,grade.maxPoints),grade.maxPoints,weight);
        else {
          const firstTotal=cie?(grade.scoreSources?.first??grade.total):grade.total;
          add(first,evidence?.total??firstTotal,evidence?.maxPoints??grade.maxPoints,weight);
        }
      }
      for(const [i,q] of (grade.questions||[]).entries()){
        if(!Number.isFinite(q.score)||!(q.maxPoints>0)||q.score<0)continue;
        const info=meta.get(q.id),qid=info?.libraryQuestionId||info?.prompt?.trim()||a.id+':'+q.id;
        const samples=questionSkills(info,q,definitions);
        if(cie && !a.performanceTransfer && info?.libraryQuestionId && !taskKeys.has(qid)){
          const catalog=bank.get(qid);
          const item=info.cambridgeItem || (catalog?.unitId?.startsWith(cambridgeCourse+'-unit-') && (catalog.version||1)===(info.libraryVersion||1)?{step:catalog.diagnosticStep,number:String(catalog.number),source:catalog.source,topic:catalog.topic}:null);
          if(item && Object.hasOwn(taskTypes,item.step) && q.score<=q.maxPoints){
            taskKeys.add(qid);
            const group=tasks.get(item.step)||{step:item.step,count:0,earned:0,possible:0,losses:[]};
            group.count++; group.earned+=q.score; group.possible+=q.maxPoints;
            if(q.score<q.maxPoints)group.losses.unshift({submissionId:s.id,questionId:q.id,number:item.number,source:item.source,topic:item.topic,score:q.score,max:q.maxPoints,format:info.type});
            tasks.set(item.step,group);
            // A standalone subquestion can be marked as a total without point-by-point entry.
            if(!samples.length && info.type==='short' && /^\d+[a-h]$/.test(item.number) && /^[123]$/.test(info.skill))
              samples.push({skill:info.skill,score:q.score,max:q.maxPoints,pointId:item.number});
          }
        }
        if(a.performanceTransfer){
          const categories=Map.groupBy(samples,p=>p.skill);
          for(const [skill,items] of categories){
            const evidence=verified.get(skill)||[];
            const uniq=skill+':'+qid;
            if(!usedTransfer.has(uniq)&&evidence.some(e=>e.key&&e.key!==qid&&e.assignmentId!==a.id&&e.date<date)){
              usedTransfer.add(uniq);add(transfer,items.every(p=>p.score>=p.max)?1:0,1,weight);
            }
          }
          continue;
        }
        for(const p of samples){
          const key=JSON.stringify([p.skill,qid,p.pointId]);
          if(usedSkills.has(key))continue;
          usedSkills.add(key);
          const axis=skills[Number(p.skill)-1];
          add(axis,p.score,p.max,weight);axis.questions.add(qid);
          axis.references.unshift({assignmentId:a.id,submissionId:s.id,title:a.title,questionId:q.id,questionNumber:i+1,score:q.score,max:q.maxPoints,
            lessonReference:questionLessonReference(info,a),pointId:p.pointId,pointScore:p.score,pointMax:p.max,recovered:s.publishedGrade?.scoreSources?.byQuestion?.[q.id]||0});
          if(axis.references.length>8)axis.references.pop();
        }
      }
    }
    const a=first.count>=2&&first.raw>=10?rate(first):null;
    const r=transfer.count>=3?rate(transfer):null;
    const {index,weight,breakdown}=cie?{index:a===null?null:scoreBand(a),weight:0,breakdown:null}:subjectInfo(course)?.family==='economics'
      ? weightedPerformance(available,grades)
      : {index:null,weight:0,breakdown:null};
    const axes=skills.map((axis,i)=>{
      const value=axis.raw>=4&&axis.questions.size>=2?scoreBand(rate(axis)):null;
      return {skill:i+1,name:definitions[i].name,comprehensiveAssessments,band:value?.level??null,value:value?.value??null,count:axis.questions.size,references:axis.references};
    });
    const focus=axes.filter(axis=>axis.band!==null).sort((a,b)=>a.value-b.value||b.count-a.count||a.skill-b.skill)[0]?.skill||null;
    return {course,index,weight,breakdown,...(cie?{diagnosticTasks:[...tasks.values()].map(g=>({...g,band:g.count>=2&&g.possible>=4?scoreBand(rate(g)).level:null})).sort((a,b)=>rate(a)-rate(b))}:{}),next:index&&index.level<5?round(index.level*20-index.value):null,first:a===null?null:round(a),
      transfer:r===null?null:round(r),transferCount:transfer.count,works:first.count,points:first.raw,axes,focus,
      corrections:{done:mistakes.filter(m=>aIds.has(m.assignmentId)&&m.verification?.status==='passed').length,total:mistakes.filter(m=>aIds.has(m.assignmentId)).length}};
  });
}

export async function performanceAdvice({db,decrypt,studentId,value}){
  const skill=value?.axes?.find(axis=>axis.skill===value.focus)?.name||subjectInfo(value?.course)?.skills[(value?.focus||0)-1]?.name;
  if(!skill)return {text:'做完更多独立练习后，可以查看各项技能的表现。'};
  const axis=value.axes[value.focus-1];
  const fallback={text:'先打开「'+skill+'」查看失分依据，再独立完成一道同技能的新题。'};
  const evidence={course:value.course,skill,value:axis.value,independentQuestions:axis.count};
  const {hash,now}=await import('./store.mjs');
  const key='performance-advice:'+hash(studentId+':'+value.course);
  const version=hash(JSON.stringify(evidence)),old=await db.get(key);
  if(old?.version===version)return {text:old.text};
  try{
    const {deepseek}=await import('./ai.mjs');
    const result=await deepseek(db,decrypt,[
      {role:'system',content:'根据已汇总的本学科技能证据，生成一句中文练习建议，最多 100 字。只推荐可独立完成的一步，解释做什么。不要推断知识点、评价人格、预测公开考试成绩或给任何题的答案。输出 JSON {"text":"…"}。'},
      {role:'user',content:JSON.stringify(evidence)},
    ],{json:true,maxTokens:200,signal:AbortSignal.timeout(15_000)});
    if(typeof result?.text!=='string'||!result.text.trim()||result.text.length>120)return fallback;
    const text=result.text.trim();
    await db.put('performance-advice',{id:key,studentId,version,text,createdAt:now()});
    return {text};
  }catch{return fallback;}
}
