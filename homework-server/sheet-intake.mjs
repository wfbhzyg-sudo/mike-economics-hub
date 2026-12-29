import {id,hash,now} from './store.mjs';
import {assert} from './validation.mjs';
import {readBody} from './files.mjs';
import {analyzeScan} from './scan-recognition.mjs';
import {engineFor} from './sheet-vision.mjs';
import {validCorners} from '../teacher/scan-geometry.js';

export const preference=owner=>'sheet-preference:'+hash(owner);
export const layoutId=(owner,code)=>'sheet-layout:'+hash(JSON.stringify([owner,code]));
export const batchId=(owner,key)=>'sheet-batch:'+hash(JSON.stringify([owner,key]));
export const meta=b=>({id:'sheet-head:'+b.id,key:b.key,owner:b.owner,code:b.code,classId:b.classId,
  title:b.title,createdAt:b.createdAt,total:b.pages.length,confirmed:b.pages.filter(p=>p.approved).length,
  ...(b.flow?{flow:true,published:b.pages.filter(p=>p.publishedAt).length}:{} )});
export const routingKey=(owner,tag)=>'sheet-tag:'+hash(JSON.stringify([owner,tag]));
export function newBatch(owner,key,k,roster,layout,flow,title){
  const people=[...roster.keys()].map((id,i)=>({id,tag:hash([owner,key,id].join('|')).slice(0,16),n:i+1}));
  return {id:batchId(owner,key),key,owner,classId:k,people,code:layout.map.code,map:layout.map,
    title:layout.spec?.title||title,registered:!!layout.spec,pages:[],createdAt:now(),version:1,...(flow?{flow:true}:{})};
}
export async function preferences(db,owner){
  const [engine,pref]=await Promise.all([engineFor(db),db.get(preference(owner))]);
  return {engine,consent:!!engine&&pref?.engine===engine.key};
}
const receiptKey=(owner,digest)=>'sheet-incoming:'+hash(JSON.stringify([owner,digest]));

// Read an independent, server-decoded page. A roster QR is a reference to
// an already issued sheet, never permission to use another teacher's batch.
export async function receive({db,user,files,req,route,rate,ownsClass,members,respond,dispatch}){
  const owner=user.id,session=route[2];
  assert(/^[a-f0-9-]{36}$/.test(session||''),'请重新选择文件');
  rate(req,'scan-upload',500,owner);
  const bytes=await readBody(req,5*1024*1024);
  const digest=hash(bytes),receipt=receiptKey(owner,digest);
  let k;
  try{k=decodeURIComponent(req.headers['x-sheet-class']||'');}catch{assert(false,'班级信息有误');}
  const append=req.headers['x-sheet-batch'];
  if(append)assert(/^[a-f0-9-]{36}$/.test(append),'请重新选择补交批次');
  // A general form can have identical pixels in different classes. A digest
  // proves the file was seen, not which class this new upload belongs to.
  const requestedClass=k;
  async function existing(c){
    const prior=await db.get(receipt,c);
    if(!prior)return;
    const priorBatch=await db.get(prior.batch,c);
    const page=priorBatch?.pages.find(p=>p.digest===digest);
    if(!page)return;
    assert(priorBatch.owner===owner&&ownsClass(priorBatch.classId)&&priorBatch.flow,'请核对原收卷权限',403);
    if(append&&priorBatch.key!==append)return {need:'mismatch'};
    if(!append&&!page.person){
      if(!requestedClass)return {need:'class',title:priorBatch.title};
      if(priorBatch.classId!==requestedClass)return {need:'other-class'};
    }
    return {key:priorBatch.key,page:page.id,duplicate:true};
  }
  const saved=await existing();
  if(saved)return respond(saved);
  const inspected=await analyzeScan(bytes,null);
  if(inspected.blank)return respond({blank:true});
  let code=inspected.detected?.code||req.headers['x-sheet-layout'];
  let issued;
  if(inspected.tag){
    const ref=await db.get(routingKey(owner,inspected.tag));
    issued=ref&&await db.get(ref.batch);
    if(!issued?.flow||issued.owner!==owner||inspected.detected&&issued.code!==code||!ownsClass(issued.classId))
      return respond({need:'original'});
    k=issued.classId;code=issued.code;
  }
  if(append){
    const target=await db.get(batchId(owner,append));
    assert(target?.flow&&target.owner===owner&&ownsClass(target.classId),'补交批次不可用',403);
    if(code&&target.code!==code||issued&&issued.key!==append)return respond({need:'mismatch'});
    code=target.code;
    issued=target;k=target.classId;
  }
  const layout=/^[0-9A-F]{16}$/.test(code||'')&&await db.get(layoutId(owner,code));
  if(!layout?.spec?.links)return respond({need:inspected.detected?'unknown':'layout'});
  if(!k)return respond({need:'class',title:layout.spec.title});
  assert(ownsClass(k),'所选教学班已变化',403);
  const roster=await members(k);
  assert(roster.size,'班级没有在册学生');
  // A file group is isolated from all pre-existing manual collections.
  const key=issued?.key||hash(JSON.stringify([owner,session,k,code])).slice(0,32).replace(/^(.{8})(.{4})(.{4})(.{4})/,'$1-$2-$3-$4-');
  const template=issued||newBatch(owner,key,k,roster,layout,true);
  const hit=await analyzeScan(bytes,template);
  if(inspected.tag&&!hit.person)return respond({need:'original'});
  if(hit.state==='foreign')return respond({need:'unknown'});
  const page={id:'sheet-page-'+id(),digest,readerVersion:2,...hit,page:hit.index||0,
    student:hit.person||'',candidate:'',adjust:{},approved:false,revision:1,
    ...(!inspected.detected?{verifyLayout:true}:{})};
  await files.saveScan(page.id,bytes);
  let result;
  try{
    // The lock covers only the idempotency receipt and page metadata, never
    // image processing, object storage or calls to the model.
    result=await db.tx(async c=>{
      if(c.query&&db.table)await c.query('SELECT pg_advisory_xact_lock(hashtext($1),hashtext($2))',[db.table,receipt]);
      const duplicate=await existing(c);
      if(duplicate)return duplicate;
      const current=await db.get(template.id,c);
      assert(!issued||current,'原批次已删除',409);
      const b=current||template;
      assert(b.flow&&b.owner===owner&&b.code===code&&b.classId===k&&b.pages.length<500,'批次已变化或超过 500 页',409);
      const found=b.pages.find(p=>p.digest===digest);
      if(found)return {key,page:found.id,duplicate:true};
      const person=inspected.tag&&b.people.find(p=>p.tag===inspected.tag&&p.id===hit.person);
      if(person&&roster.has(person.id)&&hit.state==='read'&&!hit.unmatchedTag&&hit.alignment!=='check'&&
        inspected.detected?.index===hit.index&&validCorners(hit.corners)&&
        !b.pages.some(p=>p.student===person.id&&p.page===page.page)){
        page.approved=true;page.checkedAt=now();page.auto=true;
      }
      b.pages.push(page);b.version++;
      await db.put('sheet-batch',b,c);
      await db.put('sheet-batch-header',meta(b),c);
      await db.put('sheet-incoming',{id:receipt,batch:b.id},c);
      return {key,page:page.id,approved:page.approved};
    },template.id);
  }catch(e){
    if(!(await db.get(template.id))?.pages.some(p=>p.id===page.id))await files.removeScan(page.id);
    throw e;
  }
  if(result.duplicate||result.need)await files.removeScan(page.id);
  if(result.approved)result.started=await dispatch(key,page.student);
  return respond(result);
}
