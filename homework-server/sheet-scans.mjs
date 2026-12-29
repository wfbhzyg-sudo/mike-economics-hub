import {hash,id,now} from './store.mjs';
import {assert,requireTeacher,text} from './validation.mjs';
import {isDemo} from './demo-access.mjs';
import {classKey} from '../homework/course-scope.js';
import {W,H,validCorners,cropBox} from '../teacher/scan-geometry.js';

import {layoutId,batchId,newBatch,meta,preference,preferences,routingKey,receive} from './sheet-intake.mjs';
const uuid=value=>typeof value==='string'&&/^[a-f0-9-]{36}$/.test(value);
const validCode=code=>typeof code==='string'&&/^[A-F0-9]{16}$/.test(code);
export async function rememberLayout(db,user,spec,map){
  if(user.role!=='teacher'||isDemo(user))return;
  const owner=user.id,code=spec.code,key=layoutId(owner,code);
  if(await db.get('header:'+key))return;
  await db.tx(async c=>{
    await db.put('sheet-layout',{id:key,owner,code,spec,map},c);
    await db.put('sheet-layout-header',{id:'header:'+key,owner,code,title:spec.title,count:map.pages.length,createdAt:now()},c);
  },key);
}

// Earlier PDFs carried the template, but no server-side registry. A local legacy
// import can supply crop coordinates only, never bank permissions or a grading key.
function legacyMap(raw){
  assert(raw?.schema==='mike.paper/1'&&validCode(raw.code)&&raw.width===W&&raw.height===H&&
    raw.origin==='top-left'&&raw.units==='pt'&&Array.isArray(raw.pages)&&raw.pages.length&&raw.pages.length<=1000,'请使用原始学生卷或答题纸 PDF');
  let count=0;
  const pages=raw.pages.map((p,i)=>{
    assert(p?.index===i+1&&['choice','written'].includes(p.type)&&Array.isArray(p.regions)&&p.regions.length&&p.regions.length<=60,'答题纸页序无效');
    const regions=p.regions.map(r=>{
      assert(++count<=1000&&Number.isInteger(r?.number)&&r.number>0&&r.number<=500&&
        typeof r.ref==='string'&&/^[a-f0-9]{24}$/.test(r.ref)&&Array.isArray(r.box)&&r.box.length===4&&r.box.every(Number.isFinite),'题号或区域无效');
      const [x,y,w,h]=r.box;
      assert(x>=20&&x+w<=W-20&&y>=100&&y+h<=H-30&&w>20&&h>10,'题目区域超出纸面');
      return {number:r.number,ref:r.ref,box:r.box,continued:r.continued===true};
    });
    return {index:i+1,type:p.type,regions};
  });
  return {schema:raw.schema,code:raw.code,width:W,height:H,units:'pt',origin:'top-left',pages};
}

function checkReview(b,p,input,members){
  const {index,person,adjust={},approve}=input;
  assert(typeof approve==='boolean'&&typeof person==='string'&&(!person||members.has(person)),'请核对本班学生');
  assert(Number.isInteger(index)&&index>=0&&index<=b.map.pages.length,'页码无效');
  assert(!p.index||index===p.index,'请按识别页码核对',409);
  assert(!p.person||person===p.person,'专属码与学生不一致，请核对原页',409);
  assert(adjust&&typeof adjust==='object'&&!Array.isArray(adjust),'切片调整无效');
  const regions=b.map.pages[index-1]?.regions;
  const changes={};
  for(const [i,delta] of Object.entries(adjust)){
    const r=regions?.[i];
    assert(/^(0|[1-9]\d*)$/.test(i)&&r?.box&&Array.isArray(delta)&&delta.length===2&&
      delta.every(x=>Number.isInteger(x)&&Math.abs(x)<=24),'切片范围无效');
    const [,y,,h]=cropBox(r,delta);
    assert(y>=100&&y+h<=H-25&&h>=10,'切片范围超出作答区');
    changes[i]=delta;
  }
  if(approve){
    assert(index&&person&&validCorners(p.corners)&&p.state!=='foreign'&&!p.unmatchedTag,'请先核对卷号、学生及四角');
    assert(p.state==='read'&&!p.verifyLayout||input.manual===true,'请人工核对原卷号与页码');
    assert(p.alignment!=='check'||input.manual===true,'请核对题区位置或手动定位');
    assert(!b.pages.some(other=>other!==p&&other.approved&&other.student===person&&other.page===index),
      '这名学生的该页已核对，请先撤销原页确认',409);
  }
  Object.assign(p,{student:person,page:index,adjust:changes,approved:approve,checkedAt:approve?now():null});
}

// Read-only contract for later grading. Incomplete sets are deliberately excluded.
export function confirmedSlices(batch,student){
  const pages=batch.map.pages.map(template=>batch.pages.find(p=>p.student===student&&p.page===template.index&&p.approved));
  if(!student||pages.some(p=>!p))return [];
  return pages.flatMap((page,i)=>batch.map.pages[i].regions.map((r,j)=>({
    source:page.id,code:batch.code,revision:page.revision,index:i+1,corners:page.corners,
    ref:r.ref,number:r.number,continued:!!r.continued,box:cropBox(r,page.adjust[j]),areas:r.areas,bubbles:r.bubbles
  })));
}

async function printNames(spec,people){
  const {PDFDocument,StandardFonts}=await import('pdf-lib');
  const {embedPaperFont}=await import('./paper-font.mjs');
  const {printPages}=await import('./print-pages.mjs');
  const doc=await PDFDocument.create(),small=await doc.embedFont(StandardFonts.Helvetica);
  const font=await embedPaperFont(doc,[spec.title,spec.subject,...people.map(p=>p.label)]);
  const measure=(s,size)=>(s.match(/[ -~]+|[^ -~]+/gu)||[]).reduce((w,r)=>w+(/^[ -~]/.test(r)?small:font).widthOfTextAtSize(r,size),0);
  await printPages(doc,{...spec,format:'sheets',duplex:true},{font,small,measure}).finish(people);
  return Buffer.from(await doc.save());
}

let printing=0;
function retryable(p){
  return !p.approved&&!p.publishedAt&&!p.student&&!p.nameTask&&!p.person&&!p.unmatchedTag&&
    (p.state!=='foreign'||!p.detected)&&!p.checkedAt&&!p.manualReview&&!Object.keys(p.adjust||{}).length&&
    (p.revision===1||p.rechecked)&&(p.state!=='read'||!p.alignment&&!p.readerVersion||p.alignment==='check');
}
async function cancelNames(db,c,b,pages){
  const ids=pages.map(p=>p.nameTask).filter(Boolean);
  if(ids.length)await c.query('DELETE FROM '+db.jobs+' WHERE id=ANY($1::text[]) AND target=$2',[ids,b.id]);
  for(const p of pages)delete p.nameTask;
}

export async function scanRoutes({db,files,user,req,res,route,method,respond,body,rate,canTeach,availableClasses,availableStudents}){
  requireTeacher(user);
  assert(!isDemo(user),'体验账号不开放真实答题纸收取',403);
  const [,key,action,pageId]=route,owner=user.id;
  const classes=(await availableClasses()).filter(c=>!c.archived&&!c.archivedAt&&!c.deletedAt&&c.active!==false);
  const ownsClass=k=>classes.some(c=>classKey(c.id)===k);
  const members=async k=>new Map((await availableStudents()).filter(s=>s.classIds?.some(v=>classKey(v)===k)).map(s=>[s.id,s]));
  async function dispatch(batchKey,student){
    try{
      const get=async c=>{
        const b=await db.get(batchId(owner,batchKey),c);
        assert(b?.flow&&b.owner===owner&&ownsClass(b.classId),'请重新打开收卷',409);
        return b;
      };
      const b=await get();
      const person=b.people.find(p=>p.id===student);
      if(!person||!confirmedSlices(b,student).length)return false;
      const {gradeRoutes}=await import('./sheet-grading.mjs');
      await gradeRoutes({db,files,user,req,method:'POST',respond:()=>{},body:async()=>({}),rate,
        batch:b,read:get,members,layout:await db.get(layoutId(owner,b.code)),canTeach,
        group:classes.find(c=>classKey(c.id)===b.classId),n:String(person.n)});
      return true;
    }catch{return false;} // The page receipt survives a failed dispatch. Resume from its batch.
  }
  if(key==='intake'&&method==='POST')return receive({db,user,files,req,route,rate,ownsClass,members,respond,dispatch});
  if(key==='preference'&&method==='POST'){
    const input=await body(req,2048),{engine}=await preferences(db,owner);
    assert(input.enabled===false||input.enabled===true&&engine&&input.engine===engine.key,'服务已变化，请重新确认',409);
    await db.put('sheet-preference',{id:preference(owner),owner,engine:input.enabled?engine.key:null,at:now()});
    return respond({consent:input.enabled});
  }
  if(!key&&method==='GET'){
    const [layouts,batches,flow]=await Promise.all([db.find('sheet-layout-header',{owner}),db.find('sheet-batch-header',{owner}),preferences(db,owner)]);
    return respond({flow,layouts:layouts.map(({code,title,count})=>({code,title,count})),
      batches:batches.filter(b=>ownsClass(b.classId)),classes:classes.map(c=>({id:classKey(c.id),teachingId:c.id,name:c.name}))});
  }
  if(!key&&method==='POST'){
    rate(req,'scan-create',60,owner);
    const input=await body(req,1500000),k=classKey(input.classId);
    assert(ownsClass(k),'班级不可用',403);
    assert(uuid(input.key)&&validCode(input.code),'批次或卷号无效');
    const layout=await db.get(layoutId(owner,input.code));
    const map=layout?.map||legacyMap(input.map);
    assert(map.code===input.code,'模板卷号不一致');
    const roster=await members(k);
    assert(roster.size,'该班还没有可匹配的学生');
    const record=newBatch(owner,input.key,k,roster,layout||{map},!!layout&&input.flow===true,text(input.title,120)||'导入答题纸');
    await db.tx(async c=>{
      const old=await db.get(record.id,c);
      if(old){assert(old.code===record.code&&old.classId===k,'请重新创建批次',409);return;}
      await db.put('sheet-batch',record,c);
      await db.put('sheet-batch-header',meta(record),c);
    },record.id);
    return respond({key:record.key});
  }
  assert(uuid(key),'批次不存在',404);
  const bid=batchId(owner,key);
  const read=async c=>{
    const b=await db.get(bid,c);
    assert(b&&b.owner===owner&&ownsClass(b.classId),'批次不存在或班级权限已变化',404);
    return b;
  };
  const batch=await read();
  const update=fn=>db.tx(async c=>{
    const b=await read(c),result=await fn(b,c);
    b.version++;
    await db.put('sheet-batch',b,c);
    await db.put('sheet-batch-header',meta(b),c);
    return {version:b.version,...result};
  },bid);
  if(action==='grades'){
    const {gradeRoutes}=await import('./sheet-grading.mjs');
    const layout=await db.get(layoutId(owner,batch.code));
    return gradeRoutes({db,files,user,req,method,respond,body,rate,batch,read,members,layout,canTeach,group:classes.find(c=>classKey(c.id)===batch.classId),n:pageId});
  }
  if(!action&&method==='GET'){
    const students=await members(batch.classId);
    const people=batch.people.flatMap(({id,n})=>{
      const s=students.get(id);return s?[{id,n,name:s.name,username:s.username}]:[];
    });
    const {addHints,engineFor,canIdentify}=await import('./sheet-vision.mjs');
    const vision=batch.registered?await engineFor(db):null;
    await addHints(db,batch,people);
    const pages=batch.pages.map(p=>({...p,retryable:retryable(p),canIdentify:batch.registered&&canIdentify(p)}));
    return respond({batch:{...batch,people,pages,vision}});
  }
  if(action==='names'&&!pageId&&method==='GET'){
    const roster=await members(batch.classId);
    const {addHints}=await import('./sheet-vision.mjs');
    await addHints(db,batch,batch.people.flatMap(p=>roster.has(p.id)?[roster.get(p.id)]:[]));
    const pages=batch.pages.filter(p=>p.nameTask).map(({id,revision,nameStatus,nameHint})=>({id,revision,nameStatus,nameHint}));
    return respond({version:batch.version,pages});
  }
  if(action==='names'&&!pageId&&method==='POST'){
    rate(req,'scan-names',20,owner);
    const input=await body(req,2048);
    const {engineFor,canIdentify,visionPayload,addHints}=await import('./sheet-vision.mjs');
    assert(batch.registered&&input.consent===true,'请先确认姓名栏识别范围');
    const students=await members(batch.classId);
    const people=batch.people.flatMap(p=>students.has(p.id)?[students.get(p.id)]:[]);
    assert(people.length,'名单已变化',409);
    const engine=await engineFor(db);
    assert(engine&&engine.key===input.engine,'识别服务已变化，请重新确认',409);
    await addHints(db,batch,people);
    const ids=new Set(batch.pages.filter(p=>canIdentify(p)&&(!p.nameTask||p.nameStatus==='failed')).slice(0,50).map(p=>p.id));
    if(!ids.size)return respond({queued:0,version:batch.version});
    return respond(await update(async(b,c)=>{
      assert(b.version===input.version&&b.version===batch.version,'收卷有更新，请刷新后重试',409);
      const pages=b.pages.filter(p=>ids.has(p.id)&&canIdentify(p));
      await cancelNames(db,c,b,pages);
      for(const p of pages)p.nameTask=await db.enqueue('sheet-vision',b.id,visionPayload(engine,'signature',1),c);
      return {queued:pages.length};
    }));
  }
  if(action==='recheck'&&method==='POST'){
    rate(req,'scan-recheck',500,owner);
    const input=await body(req,2048);
    const page=batch.pages.find(p=>p.id===pageId);
    assert(page&&page.revision===input.revision&&retryable(page),'本页已有核对记录或识别结果，请刷新',409);
    const bytes=Buffer.from(await(await files.read({id:page.id})).transformToByteArray());
    assert(hash(bytes)===page.digest,'扫描件校验失败',409);
    const hit=await (await import('./scan-recognition.mjs')).analyzeScan(bytes,batch);
    if(hit.state!=='read'||hit.unmatchedTag||page.index&&page.index!==hit.index||
       page.state==='read'&&hit.alignment!=='grid')return respond({changed:false});
    return respond(await update(b=>{
      const p=b.pages.find(p=>p.id===pageId);
      assert(p&&p.revision===input.revision&&retryable(p),'页面已变化，请刷新',409);
      Object.assign(p,hit,{page:hit.index,student:hit.person||'',rechecked:true,readerVersion:2,revision:p.revision+1});
      return {changed:true};
    }));
  }
  if(!action&&method==='DELETE'){
    const input=await body(req);
    await db.tx(async c=>{
      const b=await read(c);assert(b.version===batch.version&&b.version===input.version,'批次已更新，请刷新后再删除',409);
      assert(!b.assignmentId,'已发布成绩的收卷批次需保留',409);
      await cancelNames(db,c,b,b.pages);
      if(b.hasGrades)await (await import('./sheet-grading.mjs')).purgeGrades(db,c,b);
      await db.remove(meta(b).id,c);await db.remove(bid,c);
    },bid);
    for(let i=0;i<batch.pages.length;i+=5)
      await Promise.all(batch.pages.slice(i,i+5).map(p=>files.removeScan(p.id)));
    return respond({deleted:true});
  }
  if(action==='copies'&&method==='POST'){
    rate(req,'scan-print',20,owner);
    const students=await members(batch.classId),layout=await db.get(layoutId(owner,batch.code));
    assert(batch.registered&&layout,'旧模板请使用原通用答题纸');
    const {ids}=await body(req);
    assert(Array.isArray(ids)&&ids.length>0&&new Set(ids).size===ids.length&&ids.length*batch.map.pages.length<=200,'每次可生成最多 200 页，请分组打印');
    const selected=batch.people.filter(p=>ids.includes(p.id)&&students.has(p.id));
    assert(selected.length===ids.length,'学生名单有变，请重新核对',409);
    assert(printing<2,'正在打印，请稍后重试',503);printing++;
    try{
      const bytes=await printNames(layout.spec,selected.map(p=>({tag:p.tag,label:p.n+' '+students.get(p.id).name})));
      if(batch.flow)await db.tx(async c=>{
        const current=await read(c);
        assert(current.flow&&current.code===batch.code,'请重新核对试卷',409);
        for(const person of selected)await db.put('sheet-tag',{id:routingKey(owner,person.tag),batch:batch.id},c);
      },bid);
      res.writeHead(200,{'Cache-Control':'private, no-store','Content-Type':'application/pdf','Content-Disposition':'attachment; filename="class-sheets.pdf"'}).end(bytes);
      return true;
    }finally{printing--;}
  }
  if(action==='pages'&&!pageId&&method==='POST'){
    rate(req,'scan-upload',500,owner);
    const {readBody}=await import('./files.mjs');
    const {analyzeScan}=await import('./scan-recognition.mjs');
    const bytes=await readBody(req,5*1024*1024),digest=hash(bytes);
    const existing=batch.pages.find(p=>p.digest===digest);
    if(existing)return respond({duplicate:true,page:existing,version:batch.version});
    assert(batch.pages.length<500,'每个批次最多 500 页');
    const result=await analyzeScan(bytes,batch);
    if(result.blank)return respond({blank:true});
    const guess=batch.people.find(p=>encodeURIComponent(p.id)===req.headers?.['x-sheet-candidate'])?.id;
    const candidate=!result.person&&!result.unmatchedTag&&batch.people.some(p=>p.id===guess)?guess:'';
    const page={id:'sheet-page-'+id(),digest,readerVersion:2,...result,page:result.index||0,student:result.person||candidate,candidate,adjust:{},approved:false,revision:1};
    await files.saveScan(page.id,bytes);
    let value;
    try{
      value=await update(b=>{
        const previous=b.pages.find(p=>p.digest===digest);
        if(previous)return {duplicate:true,page:previous};
        assert(b.pages.length<500,'每个批次最多 500 页');
        b.pages.push(page);return {page};
      });
    }catch(e){
      const saved=await db.get(bid);
      if(!saved?.pages.some(p=>p.id===page.id))await files.removeScan(page.id);
      throw e;
    }
    if(value.duplicate)await files.removeScan(page.id);
    return respond(value);
  }
  const row=batch.pages.find(p=>p.id===pageId);
  assert(action==='pages'&&row,'找不到本页',404);
  const bytes=async()=>Buffer.from(await (await files.read({id:row.id})).transformToByteArray());
  if(method==='GET'){
    const image=await bytes();
    res.writeHead(200,{'Cache-Control':'private, no-store','Content-Type':'image/jpeg','X-Content-Type-Options':'nosniff'}).end(image);
    return true;
  }
  assert(method==='PATCH'||method==='DELETE','操作无效',405);
  const input=await body(req,16000);
  if(input.corners)rate(req,'scan-align',300,owner);
  const review=method==='PATCH'&&!input.corners;
  const students=review?await members(batch.classId):null;
  const eligible=review?new Set(batch.people.filter(p=>students.has(p.id)).map(p=>p.id)):null;
  const result=input.corners&&method==='PATCH'?
    await (await import('./scan-recognition.mjs')).analyzeScan(await bytes(),batch,input.corners):null;
  const value=await update(async(b,c)=>{
    const p=b.pages.find(v=>v.id===row.id);
    assert(p&&p.revision===input.revision,'该页已更新，请重新打开批次',409);
    assert(!p.publishedAt,'已发布的原页已锁定',409);
    if(p.approved&&b.hasGrades){
      assert(input.batchVersion===b.version,'批阅记录已变，请重新打开批次',409);
      await (await import('./sheet-grading.mjs')).purgeGrades(db,c,b,p.student);
    }
    await cancelNames(db,c,b,[p]);
    if(method==='DELETE'){b.pages.splice(b.pages.indexOf(p),1);return {deleted:true};}
    if(result){
      assert(!p.unmatchedTag||result.person,'名单码与当前批次不一致');
      assert(!p.person||result.person===p.person,'重新定位后专属码变化，请重新标记');
      assert(p.state!=='read'||result.index===p.index,'重新定位后识别码丢失，请重新标记');
      assert(p.state!=='foreign'||result.state==='read','请移除错卷或重新准确定位');
      delete p.alignment;
      if(result.state==='read')delete p.verifyLayout;
      Object.assign(p,result,{page:result.index||0,student:result.person||p.candidate||'',adjust:{},approved:false,checkedAt:null});
    }else checkReview(b,p,input,eligible);
    if(p.approved)delete p.verifyLayout;
    p.manualReview=true;p.revision++;
    return {page:p};
  });
  if(value.deleted)await files.removeScan(row.id);
  if(batch.flow&&value.page?.approved)value.started=await dispatch(key,value.page.student);
  return respond(value);
}
