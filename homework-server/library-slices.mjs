import {unitCourse} from '../homework/subject-catalog.js';
import {assert} from './validation.mjs';
const ownerKey=value=>String(value||'').replace(/^bookself:/,'');
const titleKey=value=>String(value||'').replace(/^AP (?:Micro|Macro)\s*·\s*/i,'').replace(/\s*·\s*原始题卷$/,'').trim();
export async function resolveQuestionSource(db,user,question){
 const sources=(await db.list('library-source')).filter(s=>ownerKey(s.owner)===ownerKey(user.id));
 const exact=question.sourceId?sources.find(s=>s.id===question.sourceId):null;
 let candidates=exact?[exact]:sources.filter(s=>titleKey(s.title)===titleKey(question.source)&&(s.unitId===question.unitId||(s.collection==='exam'&&s.course===unitCourse(question.unitId))));
 if(!candidates.length){
   const unit=await db.get(question.unitId);
   if(ownerKey(unit?.owner)===ownerKey(user.id)){
     candidates=(unit.resources||[]).filter(r=>r.kind==='bank-original'&&titleKey(r.title)===titleKey(question.source));
     const legacy=/^(micro|macro)-u([1-6])-bank-\d+$/.exec(question.id||'');
     if(!candidates.length&&legacy&&question.unitId===legacy[1]+'-unit-'+legacy[2]&&new RegExp('^'+legacy[1]+' MCQ Practice Unit '+legacy[2]+'$','i').test(question.source||'')){
       candidates=(unit.resources||[]).filter(r=>r.kind==='bank-original'&&new RegExp('^'+legacy[1]+' All Units MCQ(?:\\.pdf)?$','i').test(titleKey(r.title)));
     }
   }
 }
 const ids=[...new Set(candidates.map(s=>s.fileId).filter(Boolean))];
 // Identical titles can describe different editions. Never substitute another PDF.
 if(ids.length!==1)return null;
 const file=await db.get(ids[0]);if(!file||Number(file.pages||0)<Math.max(...(question.sourcePages||[1])))return null;
 return {source:candidates[0],file};
}
// Correct only the displayed material, keeping the version that identifies saved student attempts.
export function attachPublishedFigure(assignment,edition,questionId,before,after){
 const [figure,...originals]=after.questionImages;
 const sameImages=images=>JSON.stringify(images)===JSON.stringify(before.questionImages);
 assert(figure&&sameImages(originals),'补图不能替换原有题面',409);
 function addToRubric(rows){
  const row=rows?.find(q=>q.id===questionId);
  assert(row?.libraryQuestionId===before.id&&sameImages(row.questionImages),'题面已变更，请重新核对',409);
  return rows.map(q=>q!==row?q:{...q,questionImages:[figure,...q.questionImages],sourcePages:after.sourcePages});
 }
 const addFile=record=>({...record,questionFiles:[...new Set([...(record.questionFiles||[]),figure])]});
 assert(assignment.publishedPaper&&edition.paper,'当前发布题纸不可用',409);
 return {assignment:{...addFile(assignment),rubric:addToRubric(assignment.rubric),
   ...(Array.isArray(assignment.draftRubric)?{draftRubric:addToRubric(assignment.draftRubric)}:{}),
   publishedPaper:addFile(assignment.publishedPaper),editRevision:(assignment.editRevision||0)+1,updatedAt:after.updatedAt},
  edition:{...edition,rubric:addToRubric(edition.rubric),paper:addFile(edition.paper)}};
}

export function replaceQuestionSlice(question,{fileId,page,bbox,mode='replace',index=0,at}){
 assert(['replace','append','prepend'].includes(mode),'请选择替换切片或补充图表',400);
 const images=(question.questionImages||[]).slice();
 assert(mode!=='replace'||Number.isInteger(index)&&index>=0&&index<images.length,'当前切片已改变，请重新打开',409);
 const regions=images.map((_,i)=>question.regions?.[i]||{});
 if(mode==='append'){images.push(fileId);regions.push({page,bbox});}
 else if(mode==='prepend'){images.unshift(fileId);regions.unshift({page,bbox});}
 else{images[index]=fileId;regions[index]={...(regions[index]||{}),page,bbox};}
 return {...question,questionImages:images,regions,sourcePages:[...new Set([...(question.sourcePages||[]),page])].sort((a,b)=>a-b),version:Number(question.version||1)+1,updatedAt:at};
}
