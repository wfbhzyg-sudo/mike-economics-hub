import {REQUESTS,separateRequests,requestList,removeRequest,sortRequests} from './lecture-requests.mjs';
import {lectureBoard} from './lecture-board.mjs';
import {hash} from './store.mjs';
import {audienceClasses} from '../homework/assignment-audience.js';
import {personalTiming} from './individual-deadlines.mjs';
import {randomUUID} from 'node:crypto';
import {requireStudent,assert,boundedText} from './validation.mjs';
import {classKey} from '../homework/course-scope.js';
import {lectureStatistics,lectureLimits,lectureBelow,sortLectureItems} from './lecture-stats.mjs';

export const fresh=()=>({revision:0,active:'main',lists:[{id:'main',name:'课堂题单',cursor:'',items:[]}]});
const inClass=(work,teacher,cls)=>work?.teacherId===teacher&&!work.deletedAt&&work.classIds?.some(id=>classKey(id)===cls);
const label=(value,max)=>boundedText(value,max).trim();
export const lectureKey=ref=>JSON.stringify([ref.source,ref.document,ref.version,ref.question]);

export const lectureSummary=doc=>{const l=doc.lists.find(x=>x.id===doc.active);return {name:l.name,count:l.items.length,position:l.cursor?l.items.findIndex(x=>x.key===l.cursor)+1:0};};
export const deskId=(teacher,cls)=>'lecture-desk:'+JSON.stringify([teacher,cls]);
const receiptId=(a,cls,user)=>'lecture-receipt:'+hash(JSON.stringify([a.teacherId,cls,a.id,a.version||1,user.id]));
export function lectureItem(ref,title,number){
  const {source,document,version,question}=ref;
  const original=String(title+' · 第 '+number+' 题').slice(0,160);
  return {source,document,version,question,key:lectureKey(ref),original,title:original,note:''};
}
function workQuestion(questions,id){
  const i=(questions||[]).findIndex(q=>String(q.id)===id);
  assert(i>=0,'原作业中找不到该题',404);
  return {q:questions[i],number:/^\d+$/.test(id)?id:i+1};
}

// One private receipt per student, teaching class and paper version. Never expose
// student identities on the desk or let a retry resurrect a teacher-removed item.
export async function lectureReceipts(db,a,user){
  const classes=audienceClasses(a,user).map(classKey);
  const records=await Promise.all(classes.map(cls=>db.get(receiptId(a,cls,user))));
  return records.flatMap((r,i)=>r?[{classId:classes[i],questions:r.questions}]:[]);
}

export async function requestLecture({db,a,user,input,requireAssignment}){
  requireStudent(user,'仅学生可申请讲解');
  const cls=classKey(input?.classId),teacher=a.teacherId;
  const eligible=work=>teacher&&teacher===work.teacherId&&work.published&&!work.deletedAt&&
    audienceClasses(work,user).some(id=>classKey(id)===cls);
  assert(cls&&eligible(a),'无法在这个教学班申请讲解',403);
  const id=deskId(teacher,cls);
  return db.tx(async c=>{
    const work=await requireAssignment(a.id,user,c);
    assert(eligible(work),'作业范围已变化，请重新打开',403);
    const {opensAt}=personalTiming(work,user.id);
    assert(!opensAt||Date.parse(opensAt)<=Date.now(),'作业尚未开放',409);
    const version=work.version||1,question=input.questionId;
    assert(input.version===version,'作业已更新，请重新打开',409);
    assert(typeof question==='string'&&question,'请选择作业中的题目');
    const {number}=workQuestion(work.rubric,question);
    const rid=receiptId(work,cls,user);
    const receipt=await db.get(rid,c)||{id:rid,questions:[]};
    // Bind each receipt to a particular incarnation of the row. A teacher may
    // switch lists, delete a row and re-add the very same question.
    const ref={source:'work',document:work.id,version,question};
    const key=lectureKey(ref);
    if(input.withdraw===true){
      if(!receipt.questions.includes(question))return {requested:false};
      const doc=separateRequests(await db.get(id,c));
      const binding=receipt.targets?.find(t=>t.question===question);
      const candidates=[...(doc?.lists||[]),...(doc?.deletedLists||[])].flatMap(list=>
        list.items.filter(row=>row.key===key && row.requestCount>0 &&
          (binding?row.requestGroup===binding.group||row.previousGroups?.includes(binding.group):row.legacyRequests>0||(!row.requestGroup&&!row.previousGroups?.length))).map(row=>({list,row})));
      // Pre-upgrade receipts did not store a list. Do not guess between duplicates.
      if(candidates.length===1){
        const {list,row}=candidates[0];
        removeRequest(list,row,binding);
        doc.requestRevision=(doc.requestRevision||0)+1;
        await db.put('lecture-desk',doc,c);
      }
      receipt.questions=receipt.questions.filter(q=>q!==question);
      receipt.targets=receipt.targets?.filter(t=>t.question!==question)||[];
      await db.put('lecture-receipt',receipt,c);
      return {requested:false};
    }
    if(!receipt.questions.includes(question)){
      const doc=separateRequests(await db.get(id,c)||{id,...fresh()});
      const list=requestList(doc);
      let row=list.items.find(r=>r.key===key);
      if(!row){
        assert(list.items.length<300,'本班学生点题已满，请提醒老师清理已讲的题目');
        row={...lectureItem(ref,work.title,number),requestCount:0};
        list.items.push(row);
      }
      const at=Date.now();
      row.requestCount++;
      row.lastRequestAt=at;
      (row.times??=[]).push(at);
      row.requestGroup ||= randomUUID();
      (receipt.targets ||= []).push({question,group:row.requestGroup,at});
      sortRequests(list);
      doc.requestRevision=(doc.requestRevision||0)+1;
      receipt.questions.push(question);
      await db.put('lecture-desk',doc,c);
      await db.put('lecture-receipt',receipt,c);
    }
    return {requested:true};
  },id);
}

function select(list,key){
  const i=list.items.findIndex(q=>q.key===key);
  assert(i>=0,'题单已变化，请刷新后重试',409);
  return i;
}
export function updateLecture(doc,b,source){
  const list=doc.lists.find(l=>l.id===(b.list||doc.active));
  assert(list,'讲评单已变化',409);
  if(list.id===REQUESTS){
    assert(['activate','present','remove','sort'].includes(b.action),'学生点题由学生申请，请在自建题单中操作',409);
    if(b.action==='remove'||b.action==='sort')doc.requestRevision=(doc.requestRevision||0)+1;
    if(b.action==='sort'){
      assert(['popular','recent'].includes(b.direction),'请选择按人数或最新请求排序');
      list.order=b.direction;
      sortRequests(list);
      doc.revision++;
      return doc;
    }
    if(b.action==='activate'&&doc.active!==REQUESTS)doc.manual=doc.active;
  }
  if(b.action==='create'){
    const name=label(b.name,80);assert(name,'请填写题单名称');assert(doc.lists.filter(l=>l.id!==REQUESTS).length<100,'本班题单过多');
    doc.active=randomUUID();doc.lists.push({id:doc.active,name,cursor:'',items:[]});
  }else if(b.action==='activate')doc.active=list.id;
  else if(b.action==='delete'){
    doc.deletedLists||=[];doc.deletedLists.push({...list,deletedAt:new Date().toISOString()});
    doc.lists=doc.lists.filter(l=>l.id!==list.id);
    if(!doc.lists.some(l=>l.id!==REQUESTS))doc.lists.push({id:randomUUID(),name:'新题单',cursor:'',items:[]});
    const fallback=doc.lists.find(l=>l.id!==REQUESTS).id;
    if(doc.active===list.id)doc.active=fallback;
    if(doc.manual===list.id)doc.manual=fallback;
  }else if(b.action==='restore'){
    const index=(doc.deletedLists||[]).findIndex(l=>l.id===b.deleted);assert(index>=0,'该题单已恢复或不存在',409);assert(doc.lists.filter(l=>l.id!==REQUESTS).length<100,'本班题单过多');
    const restored=doc.deletedLists.splice(index,1)[0];delete restored.deletedAt;doc.lists.push(restored);doc.active=restored.id;doc.separated=false;separateRequests(doc);doc.requestRevision=(doc.requestRevision||0)+1;
  }else if(b.action==='sort')list.items=sortLectureItems(list.items,source,b.direction);
  else if(b.action==='add-below'){
    const fresh=source.filter(q=>!list.items.some(x=>x.key===q.key));assert(list.items.length+fresh.length<=300,'加入后超过 300 题，请另建题单');list.items.push(...fresh);
  }
  else if(b.action==='rename'){const name=label(b.name,80);assert(name,'请填写题单名称');list.name=name;}
  else if(b.action==='add'){
    const kept=list.items.find(q=>q.key===source.key);
    if(kept)delete kept.studentAdded;
    else{assert(list.items.length<300,'每份讲评单最多容纳 300 题');list.items.push(source);}
  }else{
    const index=select(list,b.key),row=list.items[index];
    if(['present','move','edit'].includes(b.action))delete row.studentAdded;
    if(b.action==='present')list.cursor=row.key;
    else if(b.action==='remove'){list.items.splice(index,1);if(list.cursor===row.key)list.cursor=(list.items[index]||list.items.at(-1))?.key||'';}
    else if(b.action==='move'){
      assert(b.step===1||b.step===-1,'顺序无效');
      const to=index+b.step;if(to>=0&&to<list.items.length){list.items.splice(index,1);list.items.splice(to,0,row);}
    }else if(b.action==='edit'){row.title=label(b.title,160)||row.original;row.note=label(b.note,3000);}
    else if(b.action==='replace'){
      assert(!list.items.some((x,i)=>i!==index&&x.key===source.key),'这道题已在题单内',409);
      list.items[index]=source;if(list.cursor===row.key)list.cursor=source.key;
    }else assert(false,'未知的讲评操作');
  }
  doc.revision++;return doc;
}

// Teacher-owned references only. Source questions and papers are resolved again on read.
export async function lectureDesk({db,library,publicAssignment,user,classes,availableStudents=async()=>[],route,url,method,readBody}){
  const cls=classKey(route[1]);
  assert(cls&&classes.some(c=>classKey(c.id)===cls),'无权查看该班讲评',403);
  const id=deskId(user.id,cls);
  if(route[2]==='board')return lectureBoard({db,deskId:id,user,cls,url,method,readBody});
  const toClient=doc=>({revision:doc.revision,requestRevision:doc.requestRevision||0,lists:doc.lists.map(l=>l.id!==REQUESTS?l:{...l,items:l.items.map(({times,previousGroups,requestGroup,legacyRequests,...row})=>row)}),
    manual:doc.active===REQUESTS?doc.manual:doc.active,active:doc.active,deletedLists:(doc.deletedLists||[]).map(l=>({id:l.id,name:l.name,count:l.items.length,deletedAt:l.deletedAt}))});
  const workCache=new Map();let members;
  const statsFor=async(refs,c)=>{
    if(!refs.some(r=>r.source==='work'))return {};
    members??=(await availableStudents()).filter(s=>s.classIds?.some(id=>classKey(id)===cls)).map(s=>s.id);
    return lectureStatistics({db,teacherId:user.id,classId:cls,studentIds:members,refs},c);
  };
  const withStats=async doc=>({...toClient(doc),stats:await statsFor(doc.lists.find(l=>l.id===doc.active).items)});

  async function workFor(workId,c){
    if(!workCache.has(workId)){const a=await db.get(workId,c);assert(inClass(a,user.id,cls),'原作业已移出本班，或当前无权打开',404);workCache.set(workId,publicAssignment(a));}return workCache.get(workId);
  }
  async function resolve(ref,c){
    assert(ref&&['work','bank'].includes(ref.source)&&typeof ref.document==='string'&&typeof ref.question==='string','题目引用无效');
    let a,q,number;
    if(ref.source==='work'){
      a=await workFor(ref.document,c);assert((a.version||1)===ref.version,'原作业版本已更新，请重新选题',409);
      ({q,number}=workQuestion(a.questions,ref.question));
    }else{
      const bank=await library.lectureQuestion(user,ref.question,c);assert(bank.unitId===ref.document&&ref.version===0,'题库引用无效');
      a={title:bank.source||bank.unitId,questionFiles:[]};q={id:bank.id,type:bank.type,prompt:bank.stem||bank.prompt||bank.searchText||'',questionImages:bank.questionImages||[],options:(bank.options||[]).filter(x=>typeof x==='object'),maxPoints:bank.maxPoints,knowledge:bank.topic};number=bank.number||'—';
    }
    return {item:lectureItem(ref,a.title,number),a:{title:a.title,questionFiles:a.questionFiles||[]},q,number};
  }
  if(method==='GET'){
    if(route[2]==='works'){
      // Populate the picker with titles only, without transferring rubrics or recipient snapshots.
      const {rows:works}=await db.query(`SELECT id,data->>'title' AS title FROM ${db.table}
        WHERE kind='assignment' AND data->>'teacherId'=$1 AND nullif(data->>'deletedAt','') IS NULL
        AND (data->'classIds') ?| $2::text[] AND jsonb_typeof(data->'rubric')='array' AND data->'rubric'->0 IS NOT NULL
        ORDER BY coalesce(data->>'publishedAt',data->>'createdAt') DESC NULLS LAST,id`,[user.id,[cls,'bookself-class:'+cls]]);
      return {works};
    }
    if(route[2]==='questions'){
      const a=await workFor(route[3]),version=a.version||1,refs=(a.questions||[]).map(q=>({source:'work',document:a.id,version,question:String(q.id)})),stats=await statsFor(refs);
      return {questions:(a.questions||[]).map((q,i)=>({id:String(q.id),number:/^\d+$/.test(q.id)?q.id:i+1,prompt:q.prompt,topic:q.knowledge,type:q.type,stats:stats[lectureKey(refs[i])]||null})),version};
    }
    if(!route[2]&&url.searchParams.has('requestsSince')){
      const {rows}=await db.query(`SELECT data->>'requestRevision' AS token FROM ${db.table} WHERE id=$1`,[id]);
      if((rows[0]?.token||'0')===url.searchParams.get('requestsSince'))return {unchanged:true};
    }
    const doc=separateRequests(await db.get(id)||fresh());
    if(route[2]==='original'){
      const l=doc.lists.find(l=>l.id===url.searchParams.get('list')),row=l?.items.find(q=>q.key===url.searchParams.get('key'));assert(row,'题目已移出',404);
      const {a,q,number}=await resolve(row);return {a,q,number};
    }
    assert(!route[2],'未知的讲评页面',404);
    if(url.searchParams.get('source')==='manual'&&doc.active===REQUESTS)doc.active=doc.manual;
    if(url.searchParams.has('summary'))return lectureSummary(doc);
    return url.searchParams.get('view')==='paper'?toClient(doc):withStats(doc);
  }
  assert(method==='POST'&&!route[2],'未知的讲评操作',405);
  const b=await readBody();
  let added=0;
  const result=await db.tx(async c=>{
    const doc=separateRequests(await db.get(id,c)||{id,...fresh()});
    assert(b.revision===doc.revision,'题单已在另一处更新，请重新打开',409);
    if(b.action==='activate'&&b.list===REQUESTS)requestList(doc);
    let entry=['add','replace'].includes(b.action)?(await resolve(b.ref,c)).item:null;
    const list=doc.lists.find(l=>l.id===(b.list||doc.active));assert(list,'讲评单已变化',409);
    if(b.action==='sort'&&list.id!==REQUESTS){assert(['asc','desc'].includes(b.direction),'排序方式无效');entry=await statsFor(list.items,c);}
    if(b.action==='add-below'){
      assert(lectureLimits.includes(b.limit),'请选择 80%、60%、40% 或 20%');
      const a=await workFor(b.document,c);assert((a.version||1)===b.version,'原作业版本已更新，请重新选题',409);
      const refs=(a.questions||[]).map(q=>({source:'work',document:a.id,version:b.version,question:String(q.id)})),stats=await statsFor(refs,c);
      const picked=refs.filter(r=>lectureBelow(stats[lectureKey(r)],b.limit));
      entry=sortLectureItems(await Promise.all(picked.map(async r=>(await resolve(r,c)).item)),stats);
      added=entry.filter(q=>!list.items.some(x=>x.key===q.key)).length;
    }
    if(doc.active===REQUESTS&&list.id!==REQUESTS&&['add','add-below','present'].includes(b.action))doc.active=list.id;
    updateLecture(doc,b,entry);
    await db.put('lecture-desk',doc,c);
    return doc;
  },id);
  const response=['add','replace','activate','create','delete','restore','sort','add-below'].includes(b.action)?await withStats(result):toClient(result);
  return b.action==='add-below'?{...response,added}:response;
}
