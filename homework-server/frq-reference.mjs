import {assert} from './validation.mjs';

// Keep teacher originals out of the published feedback manifest, pin hash and
// student question payloads. The caller authorizes the submission first.
export async function frqReference(db,user,submission,question,canRead){
  assert(user.role==='teacher','仅教师可查看评分原件',403);
  const q=submission.rubricSnapshot?.find(row=>String(row.id)===question&&row.type==='short');
  assert(q,'未找到这道简答题',404);
  const read=async(ids,scope,selected)=>{
    const unique=[...new Set(ids.filter(Boolean))];
    const records=await db.getMany(unique,undefined,'file');
    const byId=new Map(records.map(f=>[f.id,f]));
    const files=[];
    for(const id of unique){
      const f=byId.get(id);
      if(!['library','answer','question'].includes(f?.purpose)||
        !(f.mime==='application/pdf'||f.mime?.startsWith('image/'))||!await canRead(f))continue;
      const pages=f.mime==='application/pdf'?Math.max(1,f.pages||1):1;
      if(selected?.length && !selected.every(n=>Number.isInteger(n)&&n>0&&n<=pages))return null;
      files.push({id,mime:f.mime,size:f.size,pages,name:f.name});
    }
    if(files.length!==unique.length||!files.length)return null;
    return {files,scope,...(selected?.length?{selected:[...new Set(selected)]}:{})};
  };
  const edition=submission.version&&await db.get(submission.assignmentId+':v'+submission.version);
  const assignment=edition||await db.get(submission.assignmentId);
  if(assignment?.answerFiles?.length&&(edition||(submission.version&&assignment.version===submission.version&&assignment.status!=='draft'))){
    const result=await read(assignment.answerFiles,'paper');
    if(result)return result;
  }
  if(!q.libraryQuestionId||q.libraryVariant)return {files:[]};
  const [bank]=await db.getMany([q.libraryQuestionId],undefined,'library-question');
  if(bank?.type!=='short'||(q.lessonUnit&&bank.unitId!==q.lessonUnit)||
    (q.libraryVersion&&q.libraryVersion!==(bank.version||1)&&
     (!q.questionImages?.length||JSON.stringify(bank.questionImages)!==JSON.stringify(q.questionImages))))return {files:[]};
  if(bank.apBankPhase){
    if(!bank.answerFileId||!bank.answerPages?.length)return {files:[]};
    return await read([bank.answerFileId],'question',bank.answerPages)||{files:[]};
  }
  if(bank.answerFileId){
    const result=await read([bank.answerFileId],'question');
    if(result)return result;
  }
  if(bank.sourceId){
    const [source]=await db.getMany([bank.sourceId],undefined,'library-source');
    const pages=Array.isArray(bank.answerPages)?bank.answerPages:[];
    // Archived sections can keep both the question and the key in the same PDF.
    // Only use it when these pages are explicitly marked as scoring pages.
    const inPaper=bank.answerSource==='source-page-key'&&pages.length&&
      Number.isInteger(source?.keyPage)&&pages.every(n=>n>=source.keyPage);
    const fileId=inPaper?source.fileId:source?.answerFileId;
    if(fileId&&fileId!==bank.answerFileId){
      const result=await read([fileId],pages.length?'question':'paper',pages);
      if(result)return result;
    }
  }
  return {files:[]};
}
