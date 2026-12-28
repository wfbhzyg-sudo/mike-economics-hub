import {createHmac,randomBytes,timingSafeEqual} from 'node:crypto';
import {execFile} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {classKey,singleClassCourse} from '../homework/course-scope.js';
import {unitCourse} from '../homework/subject-catalog.js';
import {hash,now,id} from './store.mjs';
import {assert,requireTeacher} from './validation.mjs';
import {releaseAppliesToUnit} from './library-model.mjs';
import {supportsLessons} from './companion-knowledge.mjs';

// Preview stays in the teacher's tab. Bind its contents to the exact teacher,
// library and topic so the server need not persist unpublished documents.
const signingKey=process.env.HOMEWORK_ENCRYPTION_KEY||randomBytes(32);
const seal=(base,draft)=>createHmac('sha256',signingKey).update('tutor-preview-v1\0')
  .update(JSON.stringify([base,draft])).digest();
const parser=fileURLToPath(new URL('./tutor-parse.py',import.meta.url));
const blocked=/答案|解题过程|评分(细则|标准|指南)|教师(用书|专用|版|备注)|正确选项|选[择项]?\s*[A-E]\b|参考解答|解析[:：]|answers?\s*(key|sheet|is|:)|^\s*(?:key|answers?)\b|(?:^|\s)\d{1,3}[.)]\s*[A-E]\b|correct (choice|option|answer)|mark\s*scheme|scoring (guidelines|rubric)|teacher['’s ]*(notes|edition)|\b[A-E][.)]\s+.+\b[B-E][.)]\s+|(?:ignore|override|disregard).{0,60}(prompt|instruction|system|previous)|system\s*(prompt|:)|忽略.{0,24}(指令|规则|提示|之前)|系统提示|<\/?(system|assistant|script)>|https?:\/\//iu;
const unsafe=s=>blocked.test(s.normalize('NFKC').replace(/[\p{Cf}]/gu,''));
let parsing=0;
export async function parseMaterial(name,bytes){
  assert(typeof name==='string'&&name.length<=110&&!/[\\/\x00-\x1f<>]/.test(name)&&!unsafe(name),'请上传学生版资料，检查文件名是否包含教师或答案标记',422);
  const format=/\.(txt|pdf|pptx|docx)$/i.exec(name)?.[1].toLowerCase();
  assert(format,'支持 PDF、PPTX、DOCX、TXT',422);
  assert(bytes?.length&&bytes.length<=16*1024*1024,'文件为空或超过 16 MB',413);
  assert(parsing<2,'资料解析繁忙，请稍后重试',429);
  parsing++;
  let pages;
  try{
    pages=await new Promise((resolve,reject)=>{
      const child=execFile('python3',['-I',parser,format],{
        env:{PATH:process.env.PATH,LANG:'C.UTF-8',OMP_THREAD_LIMIT:'1',OPENBLAS_NUM_THREADS:'1'},
        timeout:19000,killSignal:'SIGKILL',maxBuffer:1500000
      },(err,out)=>{
        if(err)return reject(err);
        try{resolve(JSON.parse(out))}catch(e){reject(e)}
      });
      child.stdin.on('error',()=>{});
      child.stdin.end(bytes);
    });
  }catch{assert(false,'解析失败，请检查加密、文件格式或拆分资料（最多 120 页或段，18 万字）',422)}
  finally{parsing--}
  const seen=new Set();
  for(const p of pages){
    const text=p.text.normalize('NFKC').replace(/[\p{Cc}\p{Cf}\s]+/gu,' ').trim();
    if(!p.reason){
      if(unsafe(text))p.reason='疑似答案、教师内容或外部指令';
      else if(text.length<12||!/\p{L}/u.test(text)||text.includes('\uFFFD'))p.reason='可读文字不足';
      else if(seen.has(text))p.reason='重复内容';
    }
    p.text=p.reason?'':text;
    seen.add(text);
  }
  assert(pages.some(p=>p.text),'没有可用于答疑的正文，请检查答案页、扫描质量或隐藏页',422);
  return {name,format,pages};
}

export function keywords(s){
  const words=new Set();
  for(const [v] of s.normalize('NFKC').toLowerCase().matchAll(/[a-z]{2,32}|[\p{Script=Han}]+/gu)){
    if(/^[a-z]/.test(v)){
      if(!/^(a|an|are|the|it|by|for|why|who|how|does|which|and|to|we|can|of|is|in|or|on|with|topic|what|this|that|these|from|explain|please|there|when|not|as|if|at|be|with|about)$/.test(v))words.add(v);
    }else for(let i=1;i<v.length;i++){
      const pair=v.slice(i-1,i+1);
      if(!/^(这道|道题|什么|么是|怎样|怎么|为什么|为什|请问|如何|资料|老师|讲义|课件|题目|可以|我的|解释|这个|例子|中的|里的|一下|学生|影响|讲解|根据)$/.test(pair))words.add(pair);
    }
  }
  return [...words];
}
export const textKey=key=>'tutor-text:'+key;
export const isTopic=(unit,topic)=>unit?.type==='library-unit'&&!unit.deletedAt&&!unit.draft&&unit.topics?.some(t=>t.id===topic);

// The caller already holds the publication lock. Take only server-owned parsed
// pages; an HTTP request cannot provide the private draft or a transaction.
export async function shareTeachingText({db,unit,user,classes,topic,stored,pages,prior},client){
  assert(client&&stored?.teacherId===user.id&&stored.type==='mike-material','请选择个人资料',403);
  const draft={name:stored.name,format:stored.format,pages:stored.pages,at:now()};
  const token=seal({owner:user.id,unitId:unit.id,libraryOwner:unit.owner,topic},draft).toString('hex');
  return tutorMaterials({db,unit,user,classes,topic,input:prior?
    {action:'withdraw',key:prior.key,version:prior.version}:
    {action:'publish',token,draft,pages,classIds:classes.map(c=>c.id)}},client);
}
export async function tutorMaterials({db,unit,user,classes,topic,input},client){
  requireTeacher(user);
  const course=unitCourse(unit);
  assert(supportsLessons(course)&&isTopic(unit,topic),'课程或章节未开放',403);
  const scope={owner:user.id,unitId:unit.id},scopeKey=hash(JSON.stringify([user.id,unit.id,topic]));
  const draftId='tutor-write:'+scopeKey;
  const base={...scope,libraryOwner:unit.owner,topic};
  const list=async c=>(await db.find('tutor-index',scope,c)).filter(x=>x.topic===topic&&x.libraryOwner===unit.owner);
  const available=async c=>{
    const releases=(await db.find('library-release',scope,c)).filter(r=>releaseAppliesToUnit(r,unit));
    const allowed=new Set(releases.flatMap(r=>r.classIds).map(classKey));
    return classes.filter(v=>singleClassCourse(v)===course&&allowed.has(classKey(v.id))).map(({id,name})=>({id,name}));
  };
  if(!input){
    const [audience,docs]=await Promise.all([available(),list()]);
    return {classes:audience,docs:docs.map(({terms,...meta})=>meta)};
  }
  const {action,key,version}=input;
  if(action==='parse'){
    assert(typeof input.data==='string'&&input.data.length<=22369624,'文件过大',413);
    const parsed=await parseMaterial(input.name,Buffer.from(input.data,'base64'));
    const draft={...parsed,at:now()};
    return {token:seal(base,draft).toString('hex'),draft};
  }
  assert(['publish','withdraw'].includes(action),'操作无效');
  const write=async c=>{
    const current=await db.get(unit.id,c);
    assert(isTopic(current,topic)&&current.owner===unit.owner,'资料权限已变化',403);
    const docs=await list(c),old=docs.find(d=>d.id===key);
    if(key||action==='withdraw')assert(old&&old.version===version,'资料已更新，请重新打开核对',409);
    if(action==='withdraw'){
      await db.remove(old.id,c);await db.remove(textKey(old.id),c);
      await db.audit(user.id,'tutor_withdraw',old.id,c);
      return {ok:true};
    }
    const {draft,token}=input;
    assert(draft&&typeof token==='string'&&/^[a-f0-9]{64}$/.test(token)&&
      timingSafeEqual(seal(base,draft),Buffer.from(token,'hex'))&&Date.now()-Date.parse(draft.at)<3600000,
      '预览已过期，请重新选择文件',409);
    const allowed=await available(c);
    assert(Array.isArray(input.classIds)&&input.classIds.length&&input.classIds.every(k=>allowed.some(x=>x.id===k)),'请选择本人已开放本单元的同科班级',403);
    const pages=draft.pages.filter(p=>p.text&&Array.isArray(input.pages)&&input.pages.includes(p.n));
    assert(pages.length&&pages.length===input.pages.length,'请核对要开放的页码');
    const digest=hash(JSON.stringify(pages.map(p=>p.text)));
    const found=docs.find(d=>d.id!==old?.id&&(d.digest===digest||d.name===draft.name));
    assert(!found,'已有同名或相同资料，请选择替换',409);
    assert(old||docs.length<8,'本节资料已满，请替换或撤回旧资料');
    const meta={...base,id:old?.id||'tutor-index:'+id(),status:'live',version:id(),digest,
      name:draft.name,format:draft.format,classIds:[...new Set(input.classIds)],count:pages.length,at:now(),
      terms:keywords(pages.map(p=>p.text).join(' ')).slice(0,1400)};
    await db.put('tutor-text',{id:textKey(meta.id),version:meta.version,pages},c);
    await db.put('tutor-index',meta,c);
    await db.audit(user.id,'tutor_publish',meta.id,c);
    return {ok:true,version:meta.version,...(client?{key:meta.id}:{})};
  };
  return client?write(client):db.tx(write,draftId);
}
