import {id,hash,now} from './store.mjs';
import {assert} from './validation.mjs';
import {validateSelection,validatePhaseOneSnapshot,guardPracticeScope} from './library-model.mjs';
import {bankDraftQuestion} from '../homework/library-draft.js';
import {unitCourse,subjectInfo} from '../homework/subject-catalog.js';
import {captureRecipients} from './roster.mjs';
import {capturePaper} from './paper.mjs';
import {publishedResult} from './learning.mjs';
import {questionFingerprint} from './review-links.mjs';

const current=ok=>assert(ok,'试卷或成绩已更新，请重新核对后发布',409);
const sum=values=>values.reduce((n,v)=>n+Math.round(v*100),0)/100;

// Rebuild the paper from the server's print links, never the upload or the browser.
async function paper({db,c,spec,user,canTeach,group,batch,at}){
  const ids=spec.links.map(l=>l.id).filter(Boolean);
  const bank=ids.length?validateSelection(ids,await db.getMany(ids,c,'library-question')):[];
  const originals=new Map(bank.map(q=>[q.id,q]));
  if(spec.saved)current(spec.saved.length===spec.rows.length&&spec.links.length===spec.rows.length);
  const keys=[...new Set(bank.map(q=>q.unitId))];
  const units=await db.getMany(keys,c,'library-unit');
  assert(units.length===keys.length&&units.every(u=>canTeach(u,user)),'课程权限已变化',403);
  const courses=[...new Set(keys.map(key=>unitCourse(key)))];
  const courseId=courses.length===1?courses[0]:!courses.length&&group.managed?group.course:undefined;
  assert(courses.every(id=>id&&(subjectInfo(id)||group.managed&&group.course===id)),'题目学科尚未登记',409);
  assert(!group.managed||courseId&&group.course===courseId,'试卷学科与教学班不一致',409);
  const course=courseId?subjectInfo(courseId)?.full||group.courseName||units[0].courseName||courseId:'跨学科';
  const rubric=(spec.saved||bank).map((q,i)=>{
    if(spec.saved){
      const link=spec.links[i],row=spec.rows[i],source=originals.get(link.id);
      current(link.ref===row.ref&&row.number===i+1&&q.id===String(i+1)&&q.maxPoints===row.points&&
        q.type===(row.labels?'choice':'short')&&(link.id?
          source&&source.type===q.type&&source.id===q.libraryQuestionId&&link.version===q.libraryVersion&&
          link.version===(source.version||1)&&JSON.stringify(source.questionImages)===JSON.stringify(q.questionImages):
          link.manual&&!q.libraryQuestionId&&!q.questionImages?.length&&q.draftKey?.startsWith('custom:')));
      return structuredClone(q);
    }
    const link=spec.links[i],row=spec.rows[i];
    current(link.version===(q.version||1)&&link.ref===row.ref&&row.number===i+1&&
      q.type===(row.labels?'choice':'short')&&Number.isFinite(row.points)&&row.points>0);
    const item=bankDraftQuestion(q,units.find(u=>u.id===q.unitId),i);
    // The public prompt is the printed image. Search text may include private keys.
    return {...item,prompt:'',maxPoints:row.points};
  });
  await validatePhaseOneSnapshot(db,c,rubric);
  const exam=bank.some(q=>q.collection==='exam');
  // practiceOnly keeps a returned paper outside the school auto-registration feed.
  const a={id:id(),type:'assignment',teacherId:user.id,sheetPublication:true,sheetBatchKey:batch.key,practiceOnly:true,
    title:batch.title,assessmentCategory:'homework',assessmentMode:'practice',scoreMode:'average',
    classIds:[group.id],individualRecipients:{[batch.classId]:[]},courseId,courseName:course,course,
    courseRevision:group.courseRevision,libraryCourse:courseId||'mixed',libraryUnits:keys,
    libraryUnit:keys.length===1&&!exam?keys[0]:null,libraryCollection:exam?'exam':'unit',
    rubric,maxPoints:sum(rubric.map(q=>q.maxPoints)),questionFiles:[...new Set(rubric.flatMap(q=>q.questionImages||[]))],
    instructions:'纸笔答题纸 · 教师复核',answerFiles:[],answerText:'',gradingMode:'manual',
    format:rubric.some(q=>q.type==='short')?'mixed':'mcq',status:'ready',published:true,version:1,
    createdAt:at,publishedAt:at,dueAt:at,lateUntil:at,allowLate:false,allowResubmit:false};
  guardPracticeScope(a);
  a.publishedPaper=capturePaper(a);
  return a;
}

function receipt(a,r,student,at,spec){
  const choices={};
  current(r.items.length===a.rubric.length);
  const questions=r.items.map((item,i)=>{
    const q=a.rubric[i],row=r.review[i];
    current(item.number===i+1&&item.ref===spec.rows[i].ref&&item.max===q.maxPoints&&item.type===q.type);
    const score=sum(row.scores);
    current(score>=0&&score<=q.maxPoints);
    const labels=spec.rows[i].labels;
    if(row.selection!==undefined){
      current(item.type==='choice'&&(!row.selection||row.selection.length===spec.rows[i].count&&[...row.selection].every(v=>labels.includes(v))));
      if(row.selection)choices[q.id]=row.selection;
    }else if(item.type==='choice'&&item.marked?.length===spec.rows[i].count&&!item.uncertain?.length&&
       new Set(item.marked).size===item.marked.length&&item.marked.every(v=>labels.includes(v)))
      choices[q.id]=item.marked.slice().sort().join('');
    // Worker point IDs are local ordinals. Restore the frozen rubric labels for corrections.
    const pointResults=item.points?.map((p,k)=>{
      const original=q.scoringPoints?.[k];
      current(original&&original.criterion===p.criterion&&original.maxPoints===p.maxPoints);
      return {id:original.id,earned:row.scores[k],maxPoints:p.maxPoints};
    });
    return {id:q.id,score,maxPoints:q.maxPoints,feedback:row.feedback||'',pointResults};
  });
  const s={id:id(),type:'submission',assignmentId:a.id,version:a.version,studentId:student.id,
    studentName:student.name,classIds:a.classIds,createdAt:at,submittedAt:at,choices,files:[],text:'',
    rubricSnapshot:a.rubric,paperSnapshot:a.publishedPaper,reviewRequests:[]};
  return publishedResult(s,{sheetReviewed:true,questions,total:sum(questions.map(q=>q.score)),maxPoints:a.maxPoints},
    a.teacherId,at,'','teacher','',a);
}

// Called inside the batch lock. One assignment per batch, one receipt per student.
// A retried request for the same confirmed revision is a read, including after a lost response.
export async function publishReviewed(ctx){
  const {db,c,batch,records,roster,user,spec}=ctx;
  const at=now(),pending=records.filter(r=>!r.publication);
  const old=batch.assignmentId&&await db.get(batch.assignmentId,c);
  if(batch.assignmentId)current(old?.sheetPublication&&old.teacherId===user.id&&old.published&&!old.deletedAt&&
    old.version===1&&old.individualRecipients?.[batch.classId]);
  if(!pending.length)return {assignmentId:old.id,added:0};
  const fresh=await paper({...ctx,at});
  const a=old||fresh;
  if(old)current(old.courseId===fresh.courseId&&old.maxPoints===fresh.maxPoints&&old.rubric.length===fresh.rubric.length&&
    old.rubric.every((q,i)=>q.libraryQuestionId===fresh.rubric[i].libraryQuestionId&&q.libraryVersion===fresh.rubric[i].libraryVersion));
  const audience=a.individualRecipients[batch.classId],people=pending.map(r=>roster.get(r.student));
  current(people.every(s=>s&&!audience.includes(s.id)));
  const submissions=pending.map((r,i)=>receipt(a,r,people[i],at,spec));
  audience.push(...people.map(s=>s.id));
  const snapshot=captureRecipients(a.classIds,people,at,a.individualRecipients);
  current(snapshot.students.length===people.length);
  if(old)a.recipients.students.push(...snapshot.students);
  else a.recipients=snapshot;
  a.updatedAt=at;
  await db.put('assignment',a,c);
  if(!old){
    await db.put('answer-version',{id:a.id+':v1',assignmentId:a.id,version:1,rubric:a.rubric,paper:a.publishedPaper,
      answerFiles:[],confirmedBy:user.id,confirmedAt:at},c);
    const questions=a.rubric.filter(q=>q.libraryChapter).map(q=>({id:q.id,fingerprint:questionFingerprint(q),chapters:[q.libraryChapter]}));
    await db.put('review-links',{id:'review-links:'+hash(a.id),assignmentId:a.id,defaults:[],questions,revision:1},c);
  }
  for(const [i,r] of pending.entries()){
    const s=submissions[i];
    await db.put('submission',s,c);
    r.publication={at,submissionId:s.id,actor:user.id};
    await db.put('sheet-grade',r,c);
  }
  batch.assignmentId=a.id;batch.version++;
  const issued=new Set(pending.map(r=>r.student));
  for(const page of batch.pages)if(page.approved&&issued.has(page.student))page.publishedAt=at;
  await db.put('sheet-batch',batch,c);
  await db.audit(user.id,'sheet_publish',a.id,c);
  return {assignmentId:a.id,added:pending.length};
}
