import {assert} from './validation.mjs';
import {hash} from './store.mjs';
import {validBox,evidencePage} from './correction-books.mjs';

async function bookScope(db,detail){
  const note=await db.get(detail.noteId),entry=note?.corrections?.find(e=>e.id===detail.entryId);
  const book=entry?.paper?.bookId&&await db.get(entry.paper.bookId);
  assert(book?.studentId===note?.studentId&&book?.items?.length&&book.items.every(i=>i.assignmentId===note.assignmentId)&&book.items.some(i=>i.tag===entry.paper.tag&&i.questionId===note.questionId),'本题没有可切换的同作业原页',404);
  return {book,entry,note};
}
export async function setPaperMatch(db,user,detail,input){
  assert(user.role==='teacher'&&typeof input?.missing==='boolean'&&typeof input.previousMissing==='boolean'&&Array.isArray(input.previousParts),'请选择原件状态');
  return db.tx(async c=>{
    const {rows}=await c.query('SELECT data FROM '+db.table+' WHERE id=$1 FOR UPDATE',[detail.noteId]);
    const note=rows[0]?.data,entry=note?.corrections?.find(e=>e.id===detail.entryId),parts=entry?.paper?.parts;
    assert(parts?.length&&Boolean(entry.paper.missingSource)===input.previousMissing&&JSON.stringify(parts.map(({fileId,page,box})=>({fileId,page,box})))===JSON.stringify(input.previousParts),'订正记录已变化，请刷新',409);
    entry.paper.missingSource=input.missing;
    entry.paper.matchCheckedBy=user.id;entry.paper.matchCheckedAt=new Date().toISOString();
    await db.put('mistake-note',note,c);return {missing:input.missing};
  },detail.noteId);
}
const eligible=(p,tag)=>['manual','answer','photo'].includes(p.mode)&&(!p.tag||p.tag===tag);
export async function deskPaperSources(db,detail){
  const {book,entry,note}=await bookScope(db,detail);
  const maps=await db.find('correction-page-map',{studentId:note.studentId});
  return maps.filter(m=>m.bookId===book.id).flatMap(m=>m.pages.filter(p=>eligible(p,entry.paper.tag)).map(p=>({fileId:m.fileId,page:p.page})));
}
export async function deskPaperPage({db,files,user,detail,index,input,source}){
  assert(user.role==='teacher'&&Number.isInteger(index)&&index>=0,'未找到原页',404);
  const part=detail.correction.parts[index];
  assert(part&&Number.isInteger(part.page)&&part.page>0,'这项订正没有关联原页',404);
  const note=await db.get(detail.noteId),target=source||part;
  if(source){
    const {book,entry}=await bookScope(db,detail);
    const map=await db.get('map:'+hash(book.id+':'+target.fileId));
    assert(map?.studentId===note.studentId&&map.bookId===book.id&&map.fileId===target.fileId&&map.pages.some(p=>p.page===target.page&&eligible(p,entry.paper.tag)),'原页不可用',404);
  }
  const f=await db.get(target.fileId);
  assert(f?.purpose==='correction-source'&&f.owner===note?.studentId&&Number.isInteger(target.page)&&target.page>=1&&target.page<=(f.pages||1),'原页不可用',404);
  if(!input)return (await evidencePage(f,target.page,[0,0,1,1],files)).data;
  assert(validBox(input.box)&&validBox(input.previous),'框选范围无效');
  const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  assert(equal(part.box,input.previous),'切片已更新，请刷新',409);
  const {data,text}=await evidencePage(f,target.page,input.box,files);
  const image=await files.upload(data,{owner:f.owner,purpose:'submission',evidenceKey:'evidence-'+hash(f.owner+':'+hash(data)),name:'订正 · 第 '+detail.number+' 题.jpg'});
  await db.tx(async c=>{
    const {rows}=await c.query('SELECT data FROM '+db.table+' WHERE id=$1 FOR UPDATE',[detail.noteId]);
    const current=rows[0]?.data,entry=current?.corrections?.find(e=>e.id===detail.entryId),p=entry?.paper?.parts?.[index];
    assert(p&&current.studentId===f.owner&&p.fileId===part.fileId&&p.page===part.page&&equal(p.box,input.previous)&&entry.files?.length===entry.paper.parts.length,'订正记录已变化，请刷新',409);
    entry.paper.initialParts??=entry.paper.parts.map(v=>({...v}));
    if(input.replaceAll||source)assert(equal(entry.paper.parts.map(({fileId,page,box})=>({fileId,page,box})),input.previousParts),'原页已变化，请刷新',409);
    p.fileId=f.id;p.page=target.page;p.box=input.box;p.adjustedBy=user.id;p.adjustedAt=new Date().toISOString();
    entry.files[index]=image.id;
    if(input.replaceAll===true){
      entry.paper.parts=[p];entry.files=[image.id];
    }else if(input.mergePage===true){
      const keep=entry.paper.parts.map((other,i)=>i===index||other.fileId!==p.fileId||other.page!==p.page);
      entry.paper.parts=entry.paper.parts.filter((_,i)=>keep[i]);
      entry.files=entry.files.filter((_,i)=>keep[i]);
    }
    if(entry.paper.parts.length===1)entry.paper.missingSource=false;
    entry.paper.textInAnswerArea=false;entry.paper.transcript=entry.paper.parts.length===1?text:'';
    await db.put('mistake-note',current,c);
  },detail.noteId);
  return {fileId:image.id,box:input.box};
}
