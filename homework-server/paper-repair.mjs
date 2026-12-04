import {assert} from './validation.mjs';
import {hash} from './store.mjs';
import {validBox,evidencePage} from './correction-books.mjs';

export async function deskPaperPage({db,files,user,detail,index,input}){
  assert(user.role==='teacher'&&Number.isInteger(index)&&index>=0,'未找到原页',404);
  const part=detail.correction.parts[index];
  assert(part&&Number.isInteger(part.page)&&part.page>0,'这项订正没有关联原页',404);
  const note=await db.get(detail.noteId),f=await db.get(part.fileId);
  assert(f?.purpose==='correction-source'&&f.owner===note?.studentId&&part.page<=(f.pages||1),'原页不可用',404);
  if(!input)return (await evidencePage(f,part.page,[0,0,1,1],files)).data;
  assert(validBox(input.box)&&validBox(input.previous),'框选范围无效');
  const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  assert(equal(part.box,input.previous),'切片已更新，请刷新',409);
  const {data,text}=await evidencePage(f,part.page,input.box,files);
  const image=await files.upload(data,{owner:f.owner,purpose:'submission',evidenceKey:'evidence-'+hash(f.owner+':'+hash(data)),name:'订正 · 第 '+detail.number+' 题.jpg'});
  await db.tx(async c=>{
    const {rows}=await c.query('SELECT data FROM '+db.table+' WHERE id=$1 FOR UPDATE',[detail.noteId]);
    const current=rows[0]?.data,entry=current?.corrections?.find(e=>e.id===detail.entryId),p=entry?.paper?.parts?.[index];
    assert(p&&current.studentId===f.owner&&p.fileId===f.id&&p.page===part.page&&equal(p.box,input.previous)&&entry.files?.length===entry.paper.parts.length,'订正记录已变化，请刷新',409);
    entry.paper.initialParts??=entry.paper.parts.map(v=>({...v}));
    p.box=input.box;p.adjustedBy=user.id;p.adjustedAt=new Date().toISOString();
    entry.files[index]=image.id;
    if(input.mergePage===true){
      const keep=entry.paper.parts.map((other,i)=>i===index||other.fileId!==p.fileId||other.page!==p.page);
      entry.paper.parts=entry.paper.parts.filter((_,i)=>keep[i]);
      entry.files=entry.files.filter((_,i)=>keep[i]);
    }
    entry.paper.textInAnswerArea=false;entry.paper.transcript=entry.paper.parts.length===1?text:'';
    await db.put('mistake-note',current,c);
  },detail.noteId);
  return {fileId:image.id,box:input.box};
}
