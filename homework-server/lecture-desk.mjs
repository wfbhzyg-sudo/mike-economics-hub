import {lectureBoard} from './lecture-board.mjs';
import {randomUUID} from 'node:crypto';
import {assert,boundedText} from './validation.mjs';
import {classKey} from '../homework/course-scope.js';
import {lectureStatistics,lectureLimits,lectureBelow,sortLectureItems} from './lecture-stats.mjs';

const fresh=()=>({revision:0,active:'main',lists:[{id:'main',name:'课堂题单',cursor:'',items:[]}]});
const inClass=(work,teacher,cls)=>work?.teacherId===teacher&&!work.deletedAt&&work.classIds?.some(id=>classKey(id)===cls);
const label=(value,max)=>boundedText(value,max).trim();
export const lectureKey=ref=>JSON.stringify([ref.source,ref.document,ref.version,ref.question]);

function select(list,key){
  const i=list.items.findIndex(q=>q.key===key);
  assert(i>=0,'题单已变化，请刷新后重试',409);
  return i;
}
export function updateLecture(doc,b,source){
  const list=doc.lists.find(l=>l.id===(b.list||doc.active));
  assert(list,'讲评单已变化',409);
  if(b.action==='create'){
    const name=label(b.name,80);assert(name,'请填写题单名称');assert(doc.lists.length<100,'本班题单过多');
    doc.active=randomUUID();doc.lists.push({id:doc.active,name,cursor:'',items:[]});
  }else if(b.action==='activate')doc.active=list.id;
  else if(b.action==='delete'){
    doc.deletedLists||=[];doc.deletedLists.push({...list,deletedAt:new Date().toISOString()});
    doc.lists=doc.lists.filter(l=>l.id!==list.id);
    if(!doc.lists.length)doc.lists.push({id:randomUUID(),name:'新题单',cursor:'',items:[]});
    if(doc.active===list.id)doc.active=doc.lists[0].id;
  }else if(b.action==='restore'){
    const index=(doc.deletedLists||[]).findIndex(l=>l.id===b.deleted);assert(index>=0,'该题单已恢复或不存在',409);assert(doc.lists.length<100,'本班题单过多');
    const restored=doc.deletedLists.splice(index,1)[0];delete restored.deletedAt;doc.lists.push(restored);doc.active=restored.id;
  }else if(b.action==='sort')list.items=sortLectureItems(list.items,source,b.direction);
  else if(b.action==='add-below'){
    const fresh=source.filter(q=>!list.items.some(x=>x.key===q.key));assert(list.items.length+fresh.length<=300,'加入后超过 300 题，请另建题单');list.items.push(...fresh);
  }
  else if(b.action==='rename'){const name=label(b.name,80);assert(name,'请填写题单名称');list.name=name;}
  else if(b.action==='add'){
    if(!list.items.some(q=>q.key===source.key)){assert(list.items.length<300,'每份讲评单最多容纳 300 题');list.items.push(source);}
  }else{
    const index=select(list,b.key),row=list.items[index];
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
  const id='lecture-desk:'+JSON.stringify([user.id,cls]);
  if(route[2]==='board')return lectureBoard({db,deskId:id,user,cls,url,method,readBody});
  const toClient=doc=>({revision:doc.revision,lists:doc.lists,active:doc.active,deletedLists:(doc.deletedLists||[]).map(l=>({id:l.id,name:l.name,count:l.items.length,deletedAt:l.deletedAt}))});
  const workCache=new Map();let members;
  const statsFor=async(refs,c)=>{
    if(!refs.some(r=>r.source==='work'))return {};
    members??=(await availableStudents()).filter(s=>s.classIds?.some(id=>classKey(id)===cls)).map(s=>s.id);
    return lectureStatistics({db,teacherId:user.id,classId:cls,studentIds:members,refs},c);
  };
  const withStats=async doc=>({...toClient(doc),stats:await statsFor(doc.lists.find(l=>l.id===doc.active).items)});
  const view=doc=>{const l=doc.lists.find(x=>x.id===doc.active);return {name:l.name,count:l.items.length,position:l.cursor?l.items.findIndex(x=>x.key===l.cursor)+1:0};};
  async function workFor(workId,c){
    if(!workCache.has(workId)){const a=await db.get(workId,c);assert(inClass(a,user.id,cls),'原作业已移出本班，或当前无权打开',404);workCache.set(workId,publicAssignment(a));}return workCache.get(workId);
  }
  async function resolve(ref,c){
    assert(ref&&['work','bank'].includes(ref.source)&&typeof ref.document==='string'&&typeof ref.question==='string','题目引用无效');
    let a,q,number;
    if(ref.source==='work'){
      a=await workFor(ref.document,c);assert((a.version||1)===ref.version,'原作业版本已更新，请重新选题',409);
      const i=(a.questions||[]).findIndex(q=>String(q.id)===ref.question);assert(i>=0,'原作业中找不到该题',404);q=a.questions[i];number=/^\d+$/.test(q.id)?q.id:i+1;
    }else{
      const bank=await library.lectureQuestion(user,ref.question,c);assert(bank.unitId===ref.document&&ref.version===0,'题库引用无效');
      a={title:bank.source||bank.unitId,questionFiles:[]};q={id:bank.id,type:bank.type,prompt:bank.stem||bank.prompt||bank.searchText||'',questionImages:bank.questionImages||[],options:(bank.options||[]).filter(x=>typeof x==='object'),maxPoints:bank.maxPoints,knowledge:bank.topic};number=bank.number||'—';
    }
    const {source,document,version,question}=ref;
    const original=String(a.title+' · 第 '+number+' 题').slice(0,160);
    return {item:{source,document,version,question,key:lectureKey(ref),original,title:original,note:''},a:{title:a.title,questionFiles:a.questionFiles||[]},q,number};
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
    const doc=await db.get(id)||fresh();
    if(route[2]==='original'){
      const l=doc.lists.find(l=>l.id===url.searchParams.get('list')),row=l?.items.find(q=>q.key===url.searchParams.get('key'));assert(row,'题目已移出',404);
      const {a,q,number}=await resolve(row);return {a,q,number};
    }
    assert(!route[2],'未知的讲评页面',404);
    if(url.searchParams.has('summary'))return view(doc);
    return url.searchParams.get('view')==='paper'?toClient(doc):withStats(doc);
  }
  assert(method==='POST'&&!route[2],'未知的讲评操作',405);
  const b=await readBody();
  let added=0;
  const result=await db.tx(async c=>{
    const doc=await db.get(id,c)||{id,...fresh()};
    assert(b.revision===doc.revision,'题单已在另一处更新，请重新打开',409);
    let entry=['add','replace'].includes(b.action)?(await resolve(b.ref,c)).item:null;
    const list=doc.lists.find(l=>l.id===(b.list||doc.active));assert(list,'讲评单已变化',409);
    if(b.action==='sort'){assert(['asc','desc'].includes(b.direction),'排序方式无效');entry=await statsFor(list.items,c);}
    if(b.action==='add-below'){
      assert(lectureLimits.includes(b.limit),'请选择 80%、60%、40% 或 20%');
      const a=await workFor(b.document,c);assert((a.version||1)===b.version,'原作业版本已更新，请重新选题',409);
      const refs=(a.questions||[]).map(q=>({source:'work',document:a.id,version:b.version,question:String(q.id)})),stats=await statsFor(refs,c);
      const picked=refs.filter(r=>lectureBelow(stats[lectureKey(r)],b.limit));
      entry=sortLectureItems(await Promise.all(picked.map(async r=>(await resolve(r,c)).item)),stats);
      added=entry.filter(q=>!list.items.some(x=>x.key===q.key)).length;
    }
    updateLecture(doc,b,entry);
    await db.put('lecture-desk',doc,c);
    return doc;
  },id);
  const response=['add','replace','activate','create','delete','restore','sort','add-below'].includes(b.action)?await withStats(result):toClient(result);
  return b.action==='add-below'?{...response,added}:response;
}
