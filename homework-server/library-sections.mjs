import {assert} from './validation.mjs';
import {hash,now} from './store.mjs';
import {subjectInfo,unitCourse,unitIdentity} from '../homework/subject-catalog.js';

function validCourseSkill(course, type, skill) {
  if (skill === '' || skill === null || skill === undefined) return true;
  const m = /^([1-9])(?:\.[A-Z]|\.\d+)?$/i.exec(String(skill).trim());
  if (!m) return false;
  const defs = subjectInfo(course)?.skills || [];
  const def = defs.find(s => s.id === Number(m[1]));
  return Boolean(def && (type !== 'choice' || def.choice));
}

// A section shares the parent PDF. Page numbers always refer to that PDF.
export async function archiveSection(db,user,sourceId,unit,body){
 const course=unitCourse(unit),{first,last,keyPage,title,items}=body;
 assert(unit.owner===user.id&&user.role==='teacher','仅课程维护教师可归档',403);
 assert(Boolean(subjectInfo(course))&&typeof title==='string'&&title.trim()&&title.length<=160,'请核对专题和学科');
 assert([first,last,keyPage].every(Number.isSafeInteger)&&first>=1&&last>=first&&keyPage>last,'专题或答案页码无效');
 assert(Array.isArray(items)&&items.length<=100,'每个专题最多录入 100 道题');
 return db.tx(async c=>{
  const [parent]=await db.getMany([sourceId],c,'library-source');
  assert(parent?.owner===user.id&&parent.collection==='exam'&&!parent.parentSourceId,'原卷不可编辑',403);
  assert((parent.course||unitCourse(parent.unitId))===course,'原卷与目标单元学科不一致',400);
  assert(keyPage<=parent.pages,'页码超出原卷');
  const isRoot=body.existingSection===true;
  const id=isRoot?parent.id:'lib-section-'+hash(parent.id+'|'+first).slice(0,24);
  const signature=hash(JSON.stringify({sourceId,unit:unit.id,title,first,last,keyPage,items}));
  const previous=await db.get(id,c);
  if(previous?.sectionImport===signature)return {sourceId:id,count:previous.questionCount};
  assert(isRoot?!parent.sectionImport:!previous,'专题已存在，请核对最新记录',409);
  let count;
  if(isRoot){
   const members=await db.find('library-question',{sourceId},c);
   assert(!items.length&&parent.unitId===unit.id&&parent.title===title&&members.length&&members.every(q=>q.sourcePages?.length&&q.sourcePages.every(p=>p>=first&&p<=last)),'已有题目超出专题范围',409);
   count=members.length;
  }else{
   assert(items.length>0&&new Set(items.map(i=>i.number)).size===items.length,'题号缺失或重复');
   const fileIds=items.flatMap(i=>i.slices?.map(s=>s.fileId)||[]);
   const images=new Map((await db.getMany(fileIds,c,'file')).map(f=>[f.id,f]));
   const topics=new Map((await db.list('library-unit',c)).filter(u=>u.owner===user.id&&unitCourse(u)===course).flatMap(u=>(u.topics||[]).map(t=>[t.id,t])));
   for(const item of items){
    const {type,number,topic,skill='',relatedTopics=[],searchText,slices,answer,optionLabels}=item;
    assert(['choice','short'].includes(type)&&Number.isSafeInteger(number)&&number>=1&&number<=200&&(unit.topics||[]).some(t=>t.id===topic)&&(!parent.apBankPhase||!!skill)&&validCourseSkill(course,type,skill),'题型、题号、技能或考点无效');
    assert(Array.isArray(relatedTopics)&&relatedTopics.length<=12&&relatedTopics.every(t=>topics.has(t)),'相关考点无效');
    assert(typeof searchText==='string'&&searchText.trim()&&searchText.length<=16000&&Array.isArray(slices)&&slices.length>0&&slices.length<=12,'请提供题面和完整切片');
    for(const s of slices){
     const file=images.get(s.fileId);
     assert(file?.owner===user.id&&file.purpose==='question'&&file.mime?.startsWith('image/'),'切片不可用',403);
     assert(Number.isInteger(s.page)&&s.page>=first&&s.page<=last&&Array.isArray(s.bbox)&&s.bbox.length===4&&s.bbox.every(v=>Number.isFinite(v)&&v>=0)&&s.bbox[2]>s.bbox[0]&&s.bbox[3]>s.bbox[1],'切片范围无效');
     const dims=parent.pageSizes?.[s.page-1];
     if(dims)assert(s.bbox[2]<=dims[0]+.01&&s.bbox[3]<=dims[1]+.01,'切片超过 PDF 页尺寸');
     if(parent.apBankPhase)assert(dims,'缺少原卷尺寸，请重新核验');

    }
    assert(item.answerPage===undefined||(Number.isSafeInteger(item.answerPage)&&item.answerPage>=keyPage&&item.answerPage<=parent.pages),'评分页码无效');
    if(type==='choice')assert(Array.isArray(optionLabels)&&optionLabels.length>=2&&optionLabels.length<=5&&optionLabels.join('')==='ABCDE'.slice(0,optionLabels.length)&&optionLabels.includes(answer),'答案须对应题面选项');
    if(item.canonicalId){
     const canonical=await db.get(item.canonicalId,c);
     assert(canonical?.type===type&&!canonical.canonicalQuestionId&&!canonical.deletedAt&&unitCourse(canonical.unitId)===course&&canonical.answer===answer&&JSON.stringify(canonical.optionLabels?.length?canonical.optionLabels:['A','B','C','D','E'])===JSON.stringify(optionLabels),'同题原件与选项不匹配',409);
     const catalogUnit=await db.get(canonical.unitId,c);assert(catalogUnit?.owner===user.id,'同题原件不可编辑',403);
    }
    assert(item.reviewNote===undefined||(typeof item.reviewNote==='string'&&item.reviewNote.length<=300),'核对说明过长');
    const qid=id+'-'+type+'-'+number;
    assert(!await db.get(qid,c),'题目已存在',409);
    await db.put('library-question',{id:qid,...(item.canonicalId?{canonicalQuestionId:item.canonicalId}:{}),number,type,course,unitId:unit.id,sourceId:id,source:title,collection:'exam',topic,relatedTopics,skill,chapterKey:topics.get(topic).chapterKey||null,searchText,
     questionImages:slices.map(s=>s.fileId),sourcePages:[...new Set(slices.map(s=>s.page))],regions:slices.map(({page,bbox,shared})=>({page,bbox,shared:!!shared})),sharedMaterial:slices.some(s=>s.shared),
     answer:type==='choice'?answer:'',optionLabels:type==='choice'?optionLabels:[],answerPages:[item.answerPage||keyPage],answerSource:'source-page-key',status:parent.apBankPhase?'needs_review':type==='choice'&&!item.reviewNote?'ready':'review',...(parent.apBankPhase?{apBankPhase:parent.apBankPhase,surfaceVerified:false}:{}),maxPoints:type==='choice'?1:null,
     reviewFlags:item.reviewNote?[item.reviewNote]:type==='choice'?[]:['布置前请确认简答题满分与评分点'],version:1,updatedAt:now()},c);
   }
   count=items.length;
  }
  const source=isRoot?parent:{id,owner:user.id,fileId:parent.fileId,pages:parent.pages,course,unitId:unit.id,unitNumber:unitIdentity(unit).number,collection:'exam',parentSourceId:sourceId,...(parent.apBankPhase?{apBankPhase:parent.apBankPhase,pageSizes:parent.pageSizes}:{})};
  await db.put('library-source',{...source,title,sectionPages:[first,last],keyPage,questionCount:count,sectionImport:signature},c);
  await db.audit(user.id,'library_archive_section',id,c);return {sourceId:id,count};
 });
}

