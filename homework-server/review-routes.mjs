import { correctionDeadlineFor, requireCorrectionSubmissionsOpen } from './correction-intake.mjs';
import { validCorrectionChoice, splitChoiceCorrection } from '../homework/choice-correction.js';
import { studentCorrectionHistory } from './student-correction-history.mjs';
import { deskScope, correctionQueue, correctionDetail, canSeeMock } from './correction-desk.mjs';
import { submittedCorrections } from './correction-evidence.mjs';
import { reviewView } from './correction-review.mjs';
import { audioFields } from './voice.mjs';
import { mockMistakes } from './study-workflow.mjs';
import { id, hash, now } from './store.mjs';
import { requireStudent, assert, boundedText } from './validation.mjs';
import { publishedCounts } from './frq-annotations.mjs';
import { mistakeRows } from './learning.mjs';

export async function reviewRoutes({
availableClasses, availableStudents, body, correctionReview, db, decrypt, files, json, method,
  rate, recover, req, requireAssignment, res, respond, route, sendQuestionPaper, teacher, url,
  user
}) {
  if(route[0]==='correction-desk'){
    teacher();
    const scope=await deskScope(availableClasses,availableStudents);
    if(method==='GET'&&!route[1]){
      const params=url.searchParams;
      const page=await correctionQueue(db,user,scope,params);
      const note=params.get('openNote'),entry=params.get('openEntry');
      if(note&&entry&&params.get('class')&&(params.get('student')||params.get('work'))&&params.get('status')==='manual'){
        // Reuse this request's fresh roster. Read the detail only while
        // the exact round is on the requested class and student's page.
        const inQueue=page.items?.some(row=>row.noteId===note&&row.entryId===entry);
        const focus=inQueue?await correctionDetail(db,user,scope,note,entry)
          .catch(e=>{if(e.status===404)return null;throw e;}):null;
        return respond({...page,focus});
      }
      return respond(page);
    }
    if(route.length===4&&route[3]==='paper-match'&&method==='PUT'){
      const detail=await correctionDetail(db,user,scope,route[1],route[2]);
      const {setPaperMatch}=await import('./paper-repair.mjs');
      return respond(await setPaperMatch(db,user,detail,await body(req)));
    }
    if(route.length===4&&route[3]==='paper-sources'&&method==='GET'){
      const detail=await correctionDetail(db,user,scope,route[1],route[2]);
      const {deskPaperSources}=await import('./paper-repair.mjs');
      return respond({pages:await deskPaperSources(db,detail)});
    }
    if(route.length===5&&route[3]==='paper'&&/^\d+$/.test(route[4])&&['GET','PUT'].includes(method)){
      const detail=await correctionDetail(db,user,scope,route[1],route[2]);
      const {deskPaperPage}=await import('./paper-repair.mjs');
      const result=await deskPaperPage({db,files,user,detail,index:Number(route[4]),input:method==='PUT'?await body(req):null,source:url.searchParams.has('source')?{fileId:url.searchParams.get('source'),page:Number(url.searchParams.get('page'))}:null});
      if(method==='PUT')return respond(result);
      res.writeHead(200,{'Content-Type':'image/jpeg','Content-Length':result.length,'Cache-Control':'private, no-store'});res.end(result);return true;
    }
    assert(route.length===3&&['GET','PUT'].includes(method),'未知的订正操作',404);
    const detail=await correctionDetail(db,user,scope,route[1],route[2]);
    if(method==='GET')return respond(detail);
    const b=await body(req);
    assert(detail.decision&&detail.decision.id===b.id,'这条记录已归档，请刷新后核对',409);
    const saved=await correctionReview.teacherDecision(b.id,user.id,b,async(r,c)=>canSeeMock(await db.get(r.assignmentId,c),r.studentId,scope),route[2]);
    return respond({review:saved});
  }
  if(route[0]==='correction-reviews'){
    teacher();
    if(method==='GET'&&route[1]){
      const a=await requireAssignment(route[1],user);
      const studentId=url.searchParams.get('student')||'',question=url.searchParams.get('question')||'';
      const filters={assignmentId:a.id,...(studentId?{studentId}:{})};
      const [reviews,notes]=await Promise.all([
        correctionReview.reviews({...filters,teacherId:user.id}),
        studentId && question ? db.get('mistake:'+hash(studentId+':'+a.id+':'+question)).then(n=>n?[n]:[]) : db.find('mistake-note',filters),
      ]);
      const items=submittedCorrections(reviews,notes,{question,submission:url.searchParams.get('submission')||''});
      return respond({items,enabled:a.correctionCredit===true});
    }
    if(method==='PUT'&&route[1]&&route[2]==='settings'){
      const b=await body(req);
      await db.tx(async c=>{
        const a=await requireAssignment(route[1],user,c);
        assert(a.offlineEdition || (!a.offline&&a.format!=='score'),'仅有总分的线下成绩不支持自动订正补分');
        await db.put('assignment',{...a,correctionCredit:b.enabled===true,...(typeof b.transfer==='boolean'?{performanceTransfer:b.transfer}:{})},c);
        await db.audit(user.id,'correction_credit_setting',a.id,c);
      });
      return respond({enabled:b.enabled===true});
    }
    if(method==='PUT'&&route[1]&&!route[2])return respond({review:await correctionReview.teacherDecision(route[1],user.id,await body(req))});
    return respond({error:'未知的订正操作'},404);
  }
  async function correctionRows(user,assignmentId,c,notes=[],capture){
    const attempt=await db.get(assignmentId,c);
    if(attempt?.type==='self-practice-attempt'){
      assert(attempt.studentId===user.id,'找不到错题',404);
      return mockMistakes([attempt],notes,[]);
    }
    if(attempt?.type!=='assignment')return [];
    const attempts=await db.find('submission',{assignmentId,studentId:user.id},c);
    capture?.(attempts);
    return mistakeRows(attempts,[attempt],notes);
  }
  if(route[0]==='correction-books'){
    const {correctionBooks}=await import('./correction-books.mjs');
    return await correctionBooks({user,route,method,db,files,body,req,res,json,correctionRows,correctionReview,sendQuestionPaper,rate,decrypt});
  }
  if(route[0]==='mistakes'&&route[1]&&route[2]&&route.length===4&&route[3]==='history'&&method==='GET'){
    requireStudent(user);
    return respond({entries:await studentCorrectionHistory(db,user.id,route[1],route[2],url.searchParams.get('submission'))});
  }
  if(route[0]==='mistakes'&&route[1]&&route[2]&&route[3]==='verification'&&method==='GET'){
    requireStudent(user);
    const note=await db.get('mistake:'+hash(user.id+':'+route[1]+':'+route[2]));
    const row=(await correctionRows(user,route[1],undefined,note?[note]:[])).find(r=>r.assignmentId===route[1]&&r.questionId===route[2]);
    assert(row,'该题不在你的当前错题集中',404);
    const review=await correctionReview.get(row.submissionId||row.assignmentId,row.questionId);
    assert(!review||review.studentId===user.id,'找不到订正记录',404);
    const a=await db.get(row.assignmentId);
    const current=row.submissionId?await recover(await db.find('submission',{studentId:user.id,assignmentId:row.assignmentId}),{studentId:user.id,assignmentId:row.assignmentId},[a]):[];
    return respond({enabled:true,review:reviewView(review,current.find(s=>s.id===row.submissionId)?.publishedGrade),feedback:review?.status==='passed'?row.correctionFeedback:null});
  }
  if(route[0]==='mistakes'&&route[1]&&route[2]&&route[3]==='draft'&&['GET','PUT'].includes(method)){
    requireStudent(user);
    const key='mistake-draft:'+hash(user.id+':'+route[1]+':'+route[2]);
    const b=method==='PUT'?await body(req):null;
    let frq;
    const draft=await db.tx(async c=>{
      let attempts;
      const rows=await correctionRows(user,route[1],c,[],list=>{attempts=list;});
      const row=rows.find(r=>r.assignmentId===route[1]&&r.questionId===route[2]);
      assert(row,'该题不在你的当前错题集中',404);
      const old=await db.get(key,c);
      if(method==='GET'){
        // Reuse this exact authorized attempt. Only the selected FRQ needs a count.
        const s=row.type==='short'&&attempts?.find(v=>v.id===row.submissionId);
        if(s&&s.studentId===user.id&&s.publishedGrade){
          const [item]=await publishedCounts(db,s,c,row.questionId);
          if(item)frq={...item,submissionId:s.id};
        }
        return old||null;
      }
      const mutationId=boundedText(b.mutationId,120,'草稿标识');assert(mutationId,'缺少草稿标识');
      if(old?.mutationId===mutationId)return old;
      assert(Number(b.revision||0)===(old?.revision||0),'草稿已在另一处更新，请选择要保留的版本',409);
      await files.validate(b.files||[],user.id,'submission',c);
      const entry={id:key,studentId:user.id,assignmentId:route[1],questionId:route[2],correction:boundedText(b.correction,10000,'订正'),note:boundedText(b.note,5000,'笔记'),status:['todo','review','mastered'].includes(b.status)?b.status:'todo',files:b.files||[],...await audioFields(db,user,b.audioClips,c),revision:(old?.revision||0)+1,mutationId,updatedAt:now(),cleared:false};
      await db.put('mistake-draft',entry,c);return entry;
    });return respond({draft,...(frq?{frq}:{})});
  }
  if(route[0]==='mistakes'&&route[1]&&route[2]&&!route[3]&&method==='PUT'){
    assert(user.role==='student','请使用学生账号');const b=await body(req);
    const submitting=!!(boundedText(b.correction,10000,'订正')||b.files?.length||b.audioClips?.length);
    if(submitting) requireCorrectionSubmissionsOpen();
    const key='mistake:'+hash(user.id+':'+route[1]+':'+route[2]);
    const saved=await db.tx(async c=>{
      const correction={id:id(),text:boundedText(b.correction,10000,'订正'),files:b.files||[],...await audioFields(db,user,b.audioClips,c),createdAt:now()};
      const note={studentId:user.id,assignmentId:route[1],questionId:route[2],corrections:[correction]};
      const rows=await correctionRows(user,route[1],c,[note]);
      const row=rows.find(r=>r.assignmentId===route[1]&&r.questionId===route[2]);
      assert(row,'该题不在你的当前错题集中',404);
      if(row.submissionId)correction.submissionId=row.submissionId;
      const old=await db.get(key,c);
      const mutationId=boundedText(b.mutationId,120,'订正标识');
      const mutationHash=hash(JSON.stringify({correction:b.correction||'',note:b.note||'',status:b.status||'todo',files:b.files||[],...(correction.audioClips?.length?{audioClips:correction.audioClips,choice:b.choice}:{})}));
      if(mutationId&&old?.lastMutationId===mutationId){assert(!old.lastMutationHash||old.lastMutationHash===mutationHash,'这次保存凭证对应另一份内容，请刷新后继续编辑',409);return {note:old,feedback:row.correctionFeedback,verification:reviewView(await correctionReview.get(row.submissionId||row.assignmentId,row.questionId,c))};}
      const draftKey='mistake-draft:'+hash(user.id+':'+route[1]+':'+route[2]),draft=await db.get(draftKey,c);
      if(b.draftRevision!==undefined)assert(Number(b.draftRevision)===(draft?.revision||0),'草稿已在另一处更新，请选择要保留的版本',409);
      assert(Number(b.revision||0)===(old?.revision||0),'订正已在另一处更新，请刷新后重试',409);
      const entry={...old,id:key,studentId:user.id,assignmentId:route[1],questionId:route[2],note:boundedText(b.note,5000,'笔记'),status:['todo','review','mastered'].includes(b.status)?b.status:'todo',revision:(old?.revision||0)+1,updatedAt:now(),corrections:old?.corrections||[]};
      if(submitting){
        requireCorrectionSubmissionsOpen(row.correctionDueAt);
        if(row.type==='choice'){
          correction.choice=b.choice;
          if(!correction.text&&correction.audioClips?.length)correction.text='新答案：'+b.choice;
          assert(validCorrectionChoice(row,correction.choice)&&splitChoiceCorrection(correction.text).choice===correction.choice,'请先选择本题有效的订正选项');
        }
        await files.validate(b.files||[],user.id,'submission',c);entry.corrections.push(correction);entry.status=b.status==='mastered'?'mastered':'review';}
      let verification=null;
      if(submitting){
        const assignment=row.source==='mock'?null:await db.get(row.assignmentId,c);
        requireCorrectionSubmissionsOpen(correctionDeadlineFor(assignment,user.id));
        verification=await correctionReview.queue(row,correction,c,assignment);
      }
      entry.lastMutationId=mutationId||null;entry.lastMutationHash=mutationHash;await db.put('mistake-note',entry,c);if(b.draftRevision!==undefined)await db.put('mistake-draft',{id:draftKey,studentId:user.id,assignmentId:route[1],questionId:route[2],revision:(draft?.revision||0)+1,updatedAt:now(),cleared:true},c);return {note:entry,feedback:verification?null:row.correctionFeedback,verification};
    });return respond(saved);
  }
}
