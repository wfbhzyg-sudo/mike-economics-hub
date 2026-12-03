import {createHash} from 'node:crypto';
import {classKey} from '../homework/course-scope.js';
import {compatibleExam,examTargets,paperApplies,selectedPaper} from '../homework/exam-groups.js';
import {assert} from './validation.mjs';

export function showRosterMakeups(exam,roster,papers,scores){
  const others=new Map(papers.filter(p=>p.id!==exam.id).map(p=>[p.id,p]));
  const rows=Map.groupBy(scores.filter(r=>r.max>0&&Number.isFinite(r.score)),r=>r.person);
  for(const student of roster.rows){
    const available=(rows.get(student.id)||[]).filter(r=>{
      const p=others.get(r.assignment);
      return p&&paperApplies(p,student.id,r.classes,student.classIds);
    });
    if(!available.length)continue;
    const ids=available.map(r=>r.assignment);
    if(student.grade)ids.push(exam.id);
    const picked=selectedPaper(exam,student.id,ids);
    if(picked===exam.id)continue;
    const record=available.find(r=>r.assignment===picked);
    student.examResult=record?{title:others.get(picked).title,submission:record.id,score:record.score,max:record.max}:{conflict:true};
    student.state=record?(exam.offline||exam.format==='score'?'recorded':'madeup'):'exam-conflict';
  }
}

export async function examGroupView(db,paper,targetId,classes,client,scope='') {
  if(!scope&&paper.makeupForByClass&&paper.classIds?.length===1)scope=classKey(paper.classIds[0]);
  assert(!paper.deletedAt,'请先恢复试卷',409);
  assert(!scope||paper.classIds?.some(id=>classKey(id)===scope),'补考班级已变更，请重新打开',409);
  assert(scope||!paper.makeupForByClass||paper.classIds.length<=1,'请逐班设置补考归属',409);
  const linked=scope?examTargets(paper)[scope]||'':paper.makeupFor||'';
  const root=targetId?await db.get(targetId,client):paper;
  if(targetId){
    assert(root?.type==='assignment'&&root.teacherId===paper.teacherId,'找不到这份正考卷',404);
    assert(targetId===linked||compatibleExam(paper,root,classes,scope),'请选同科目、类别、班级范围及题型的正考卷',409);
    assert(!(await db.examGroupMembers(paper.teacherId,paper.id,client)).length,'这份试卷已是正考卷',409);
  }
  const members=await db.examGroupMembers(paper.teacherId,root.id,client);
  const papers=[root,...members.filter(p=>p.id!==paper.id&&(!scope||examTargets(p)[scope]===root.id))];
  if(targetId)papers.push(paper);
  const routed=new Map(papers.map(p=>{
    const allowed=scope?[scope]:p.id!==root.id&&p.makeupForByClass?Object.keys(examTargets(p)).filter(k=>examTargets(p)[k]===root.id):null;
    return [p.id,allowed?{...p,sourceClasses:p.classIds,examScope:allowed}:p];
  }));
  const rows=(await db.reportCurrentRows(papers.map(p=>p.id),client)).filter(r=>r.max>0&&Number.isFinite(r.score)&&paperApplies(routed.get(r.assignment),r.person,r.classes)).sort((a,b)=>a.id.localeCompare(b.id));
  const byStudent=Map.groupBy(rows,r=>r.person);
  const conflicts=[...byStudent].filter(([,scores])=>scores.length>1).map(([studentId,scores])=>({
    studentId, selected:root.examScoreChoices?.[studentId]||'', scores:scores.map(r=>({id:r.assignment,score:r.score,max:r.max}))
  }));
  const counts=new Map();
  for(const r of rows)counts.set(r.assignment,(counts.get(r.assignment)||0)+1);
  const version=createHash('sha256').update(JSON.stringify([examTargets(paper),scope,root.id,root.examScoreChoices||{},papers.map(p=>p.id),rows.map(r=>[r.person,r.assignment,r.score,r.max])])).digest('hex');
  const scores=rows.filter(r=>r.assignment===paper.id).map(r=>({studentId:r.person,score:r.score,max:r.max}));
  return {rootId:root.id,linked,version,people:byStudent.size,papers:papers.map(p=>({id:p.id,title:p.title,count:counts.get(p.id)||0})),scores,conflicts};
}

export async function saveExamGroup(db,paper,input,classes,actor,client) {
  assert(typeof input.target==='string'&&input.target.length<=200,'正考试卷无效');
  const scope=classKey(input.classId)||(paper.makeupForByClass&&paper.classIds?.length===1?classKey(paper.classIds[0]):'');
  const preview=await examGroupView(db,paper,input.target,classes,client,scope);
  assert(preview.version===input.version,'试卷或成绩已有变化，请重新核对',409);
  const root=preview.rootId===paper.id?paper:await db.get(preview.rootId,client);
  const before=preview.linked;
  const picks=input.choices||{};
  assert(typeof picks==='object'&&!Array.isArray(picks),'成绩选择无效');
  const choices=new Map(Object.entries(root.examScoreChoices||{}));
  const changes=[];
  for(const [studentId,choice] of Object.entries(picks)){
    const conflict=preview.conflicts.find(row=>row.studentId===studentId);
    assert(conflict&&(choice===''||conflict.scores.some(s=>s.id===choice)),'请选择该学生已经出分的一份试卷',409);
    if(choices.get(studentId)!==choice){changes.push({studentId,from:choices.get(studentId)||null,to:choice||null});if(choice)choices.set(studentId,choice);else choices.delete(studentId);}
  }
  if(before!==input.target){
    if(scope){
      const targets={...examTargets(paper),[scope]:input.target};
      paper.makeupForByClass=Object.fromEntries(Object.entries(targets).filter(([,value])=>value));
      if(!Object.keys(paper.makeupForByClass).length)delete paper.makeupForByClass;
      paper.makeupFor=null;
    }else{
      delete paper.makeupForByClass;
      paper.makeupFor=input.target||null;
    }
    if(before){
      const old=await db.get(before,client);
      if(old?.examScoreChoices){
        const stillLinked=Object.values(examTargets(paper)).includes(before);
        const moved=new Set(preview.scores.map(s=>s.studentId));
        const remaining=Object.entries(old.examScoreChoices).filter(([student,value])=>value!==paper.id||(stillLinked&&!moved.has(student)));
        if(remaining.length!==Object.keys(old.examScoreChoices).length){
          old.examScoreChoices=Object.fromEntries(remaining);
          await db.put('assignment',old,client);
        }
      }
    }
  }
  if(changes.length)root.examScoreChoices=Object.fromEntries(choices);
  const touched=new Set([...(before!==input.target?[paper]:[]),...(changes.length?[root]:[])]);
  for(const a of touched){
    a.editRevision=(a.editRevision||0)+1;
    a.updatedAt=new Date().toISOString();
    await db.put('assignment',a,client);
  }
  if(touched.size){
    await db.audit(actor,'exam_group',paper.id,client);
    await db.put('exam-group-change',{id:'exam-group:'+crypto.randomUUID(),assignmentId:paper.id,teacherId:actor,classId:scope||null,from:before,to:input.target,choices:changes,at:new Date().toISOString()},client);
  }
  return {target:input.target,makeupFor:paper.makeupFor||null,makeupForByClass:paper.makeupForByClass||null,scoreCount:preview.scores.length,changed:touched.size>0,people:preview.people,unresolved:preview.conflicts.filter(row=>!row.scores.some(s=>s.id===(picks[row.studentId]??row.selected))).length};
}
