import {hash,now} from './store.mjs';
import {assert} from './validation.mjs';
import {paperOf} from './paper.mjs';

const key=id=>'frq-feedback:'+id;
const short=q=>q.type==='short';

// Resolve only student-visible material from the submitted version. Answer keys
// and teacher scoring points never enter this manifest.
export async function paperFor(db,s,c) {
  if(s.paperSnapshot)return s.paperSnapshot;
  if(!s.version)return {};
  const archived=await db.get(s.assignmentId+':v'+s.version,c);
  if(archived?.paper)return archived.paper;
  const a=await db.get(s.assignmentId,c);
  return a?.version===s.version?paperOf(a):{};
}

export function sourcesFor(s,q,paper) {
  const response=s.responses?.[q.id];
  const shared=!Object.keys(s.responses||{}).length && !Object.keys(s.choices||{}).length;
  const location=paper.locations?.find(v=>String(v.id)===String(q.id));
  const images=q.questionImages||[];
  return {
    question:{ids:images.length?images:paper.questionFiles||[],text:q.prompt||'',start:images.length?null:location||null},
    answer:{ids:[...new Set([...(response?.files||(shared?s.files||[]:[])),...(s.sharedAnswer?.files||[])])],text:[response?.text||(shared?s.text||'':''),s.sharedAnswer?.text].filter(Boolean).join('\n\n')},
  };
}

function versionOf(s,q,sources){
  return hash(JSON.stringify([s.id,s.version,String(q.id),sources]));
}
function findEntry(record,id,version){return record?.questions.find(e=>e.id===id&&e.version===version);}
export async function publishedCounts(db,s,c,only) {
  const questions=s.rubricSnapshot?.filter(short)||[];
  if(!questions.length)return [];
  const record=await db.get(key(s.id),c);if(!record)return [];
  const paper=await paperFor(db,s,c);
  return questions.flatMap(q=>{
    if(only!=null&&String(q.id)!==String(only))return [];
    const n=findEntry(record,String(q.id),versionOf(s,q,sourcesFor(s,q,paper)))?.published?.length;
    return n?[{id:String(q.id),count:n}]:[];
  });
}
// Only current-version drafts may be released. Comparing receipts inside the
// grade transaction prevents an unseen edit in a second tab from being sent.
async function pendingEntries(db,s,record,c){
  if(!record)return [];
  const paper=await paperFor(db,s,c);
  return (s.rubricSnapshot||[]).filter(short).map(q=>findEntry(record,String(q.id),versionOf(s,q,sourcesFor(s,q,paper))))
    .filter(e=>e&&JSON.stringify(e.draft)!==JSON.stringify(e.published));
}
const receipt=({id,version,revision})=>({id,version,revision});
export async function feedbackDrafts(db,s){
  if(!s.rubricSnapshot?.some(short))return [];
  return (await pendingEntries(db,s,await db.get(key(s.id)))).map(receipt);
}
export async function publishFeedbackDrafts(db,s,expected,user,c){
  assert(Array.isArray(expected),'请核对待发布批注');
  const record=await db.get(key(s.id),c);
  const pending=await pendingEntries(db,s,record,c);
  assert(expected.length===pending.length&&pending.every(e=>expected.some(v=>v?.id===e.id&&v.version===e.version&&v.revision===e.revision)),
    '批注草稿已变更，请重新打开核对后发布',409);
  if(!pending.length)return;
  const time=now();
  for(const entry of pending){
    entry.published=entry.draft;entry.publishedAt=time;entry.revision++;
    delete entry.mutation;delete entry.digest;
  }
  await db.put('frq-feedback',record,c);
  await db.audit(user.id,'frq_feedback_publish',s.id,c);
}
export function validatePins(pins,documents) {
  assert(Array.isArray(pins)&&pins.length<=160,'每题最多保存 160 处批注');
  const ids=new Set();
  return pins.map(p=>{
    assert(p&&typeof p.id==='string'&&/^[a-z0-9-]{8,64}$/i.test(p.id)&&!ids.has(p.id),'标记编号无效或重复');ids.add(p.id);
    assert(['good','bad'].includes(p.kind)&&['answer','question'].includes(p.source),'无效的批注类型或来源');
    assert(typeof p.comment==='string'&&p.comment.length<=600,'评语最多 600 字');
    const source=documents[p.source];
    const base={id:p.id,kind:p.kind,source:p.source,comment:p.comment.trim()};
    if(p.fileId==null){
      assert(source.text && Number.isInteger(p.offset)&&p.offset>=0&&p.offset<source.text.length,'文字批注位置已改变');
      return {...base,fileId:null,offset:p.offset};
    }
    const f=source.files.find(v=>v.id===p.fileId);
    assert(f&&Number.isInteger(p.page)&&p.page>=1&&p.page<=f.pages,'所选原件或页码无效');
    assert([p.x,p.y].every(v=>Number.isFinite(v)&&v>=0&&v<=1),'批注位置超出页面');
    return {...base,fileId:f.id,page:p.page,x:p.x,y:p.y};
  });
}

export async function frqAnnotations({db,s,user,question,method,body,requireSubmission}){
  const teacher=user.role==='teacher';
  assert(method==='GET'||method==='PUT','不支持的操作',405);
  if(method==='PUT')assert(teacher,'仅教师可写批注',403);
  const run=async c=>{
    const current=c?await requireSubmission(s.id,user,c):s;
    const q=current.rubricSnapshot?.find(item=>short(item)&&String(item.id)===question);
    assert(q,'未找到这道简答题',404);
    const sources=sourcesFor(current,q,await paperFor(db,current,c));
    const version=versionOf(current,q,sources),id=key(current.id);
    const record=await db.get(id,c)||{id,submissionId:current.id,assignmentId:current.assignmentId,studentId:current.studentId,questions:[]};
    let entry=findEntry(record,question,version);
    if(!teacher)assert(entry?.published?.length,'本题暂无已发布评语',404);
    const ids=[...new Set(Object.values(sources).flatMap(source=>source.ids))];
    const meta=new Map(await Promise.all(ids.map(async id=>[id,await db.get(id,c)])));
    const documents=Object.fromEntries(Object.entries(sources).map(([k,source])=>[k,{
      text:source.text,start:source.start||null,files:source.ids.map(id=>meta.get(id)).filter(f=>f?.mime && (k==='answer'?f.purpose==='submission':['question','library'].includes(f.purpose))).map(f=>({id:f.id,mime:f.mime,name:f.name,size:f.size,pages:f.mime==='application/pdf'?Math.max(1,f.pages||1):1}))
    }]));
    if(method==='PUT'){
      assert(current.status!=='draft'&&current.status!=='returned','此作答已变更，请重新打开',409);
      assert(body.version===version,'原件版本已改变，请重新打开',409);
      assert(['save','publish'].includes(body.action),'请选择保存或发布');
      assert(typeof body.mutation==='string'&&/^[a-z0-9-]{8,64}$/i.test(body.mutation),'保存凭证无效');
      const pins=validatePins(body.pins,documents);
      const digest=hash(JSON.stringify([body.action,pins,body.revision]));
      if(entry?.mutation===body.mutation)assert(entry.digest===digest,'保存凭证已使用',409);
      else {
        assert(body.revision===(entry?.revision||0),'另一窗口已更新批注，请重新打开后核对',409);
        if(!entry){entry={id:question,version,revision:0,published:[]};record.questions.push(entry);}
        Object.assign(entry,{savedAt:now(),draft:pins,revision:entry.revision+1,mutation:body.mutation,digest});
        if(body.action==='publish'){entry.published=pins;entry.publishedAt=now();}
        await db.put('frq-feedback',record,c);
        await db.audit(user.id,'frq_feedback_'+body.action,current.id,c);
      }
    }
    return {documents,version,...(q.questionImages?.length>1?{questionSlices:true}:{}),marks:teacher?(entry?.draft||[]):entry.published,publishedAt:entry?.publishedAt||null,
      ...(teacher?{savedAt:entry?.savedAt||null,revision:entry?.revision||0,lastMutation:entry?.mutation||null,unpublished:JSON.stringify(entry?.draft||[])!==JSON.stringify(entry?.published||[])}:{})};
  };
  return method==='PUT'?db.tx(run,key(s.id)):run();
}
