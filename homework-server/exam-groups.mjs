import {createHash} from 'node:crypto';
import {compatibleExam} from '../homework/exam-groups.js';
import {assert} from './validation.mjs';

export async function examGroupView(db,paper,targetId,classes,client) {
  assert(!paper.deletedAt,'请先恢复试卷',409);
  const root=targetId?await db.get(targetId,client):paper;
  if(targetId){
    assert(root?.type==='assignment'&&root.teacherId===paper.teacherId,'找不到这份正考卷',404);
    assert(targetId===paper.makeupFor||compatibleExam(paper,root,classes),'请选同科目、类别、班级范围及题型的正考卷',409);
    assert(!(await db.examGroupMembers(paper.teacherId,paper.id,client)).length,'这份试卷已是正考卷',409);
  }
  const members=await db.examGroupMembers(paper.teacherId,root.id,client);
  const papers=[{id:root.id,title:root.title},...members.map(({id,title})=>({id,title}))];
  if(targetId&&!papers.some(p=>p.id===paper.id))papers.push({id:paper.id,title:paper.title});
  const rows=(await db.reportCurrentRows(papers.map(p=>p.id),client)).filter(r=>r.max>0&&Number.isFinite(r.score)).sort((a,b)=>a.id.localeCompare(b.id));
  const byStudent=Map.groupBy(rows,r=>r.person);
  const conflicts=[...byStudent].filter(([,scores])=>scores.length>1).map(([studentId,scores])=>({
    studentId, selected:root.examScoreChoices?.[studentId]||'', scores:scores.map(r=>({id:r.assignment,score:r.score,max:r.max}))
  }));
  const counts=new Map();
  for(const r of rows)counts.set(r.assignment,(counts.get(r.assignment)||0)+1);
  const version=createHash('sha256').update(JSON.stringify([paper.makeupFor||'',root.id,root.examScoreChoices||{},papers.map(p=>p.id),rows.map(r=>[r.person,r.assignment,r.score,r.max])])).digest('hex');
  return {rootId:root.id,linked:paper.makeupFor||'',version,people:byStudent.size,papers:papers.map(p=>({...p,count:counts.get(p.id)||0})),conflicts};
}

export async function saveExamGroup(db,paper,input,classes,actor,client) {
  assert(typeof input.target==='string'&&input.target.length<=200,'正考试卷无效');
  const preview=await examGroupView(db,paper,input.target,classes,client);
  assert(preview.version===input.version,'试卷或成绩已有变化，请重新核对',409);
  const root=preview.rootId===paper.id?paper:await db.get(preview.rootId,client);
  const before=paper.makeupFor||'';
  const picks=input.choices||{};
  assert(typeof picks==='object'&&!Array.isArray(picks),'成绩选择无效');
  const choices=new Map(Object.entries(root.examScoreChoices||{}));
  const changes=[];
  for(const [studentId,choice] of Object.entries(picks)){
    const conflict=preview.conflicts.find(row=>row.studentId===studentId);
    assert(conflict&&conflict.scores.some(s=>s.id===choice),'请选择该学生已经出分的一份试卷',409);
    if(choices.get(studentId)!==choice){changes.push({studentId,from:choices.get(studentId)||null,to:choice});choices.set(studentId,choice);}
  }
  if(before!==input.target){
    if(before){
      const old=await db.get(before,client);
      if(old?.examScoreChoices){
        const remaining=Object.entries(old.examScoreChoices).filter(([,value])=>value!==paper.id);
        if(remaining.length!==Object.keys(old.examScoreChoices).length){
          old.examScoreChoices=Object.fromEntries(remaining);
          await db.put('assignment',old,client);
        }
      }
    }
    paper.makeupFor=input.target||null;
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
    await db.put('exam-group-change',{id:'exam-group:'+crypto.randomUUID(),assignmentId:paper.id,teacherId:actor,from:before,to:input.target,choices:changes,at:new Date().toISOString()},client);
  }
  return {target:input.target,changed:touched.size>0,people:preview.people,unresolved:preview.conflicts.filter(row=>!row.scores.some(s=>s.id===(picks[row.studentId]||row.selected))).length};
}
