import {randomUUID} from 'node:crypto';
import {assert,boundedText} from './validation.mjs';
import {classKey} from '../homework/course-scope.js';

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
export async function lectureDesk({db,library,publicAssignment,user,classes,route,url,method,readBody}){
  const cls=classKey(route[1]);
  assert(cls&&classes.some(c=>classKey(c.id)===cls),'无权查看该班讲评',403);
  const id='lecture-desk:'+JSON.stringify([user.id,cls]);
  const toClient=doc=>({revision:doc.revision,lists:doc.lists,active:doc.active});
  const view=doc=>{const l=doc.lists.find(x=>x.id===doc.active);return {name:l.name,count:l.items.length,position:l.cursor?l.items.findIndex(x=>x.key===l.cursor)+1:0};};
  async function workFor(workId,c){
    const a=await db.get(workId,c);assert(inClass(a,user.id,cls),'原作业已移出本班，或当前无权打开',404);return publicAssignment(a);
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
      const a=await workFor(route[3]);return {questions:(a.questions||[]).map((q,i)=>({id:String(q.id),number:/^\d+$/.test(q.id)?q.id:i+1,prompt:q.prompt,topic:q.knowledge})),version:a.version||1};
    }
    const doc=await db.get(id)||fresh();
    if(route[2]==='original'){
      const l=doc.lists.find(l=>l.id===url.searchParams.get('list')),row=l?.items.find(q=>q.key===url.searchParams.get('key'));assert(row,'题目已移出',404);
      const {a,q,number}=await resolve(row);return {a,q,number};
    }
    assert(!route[2],'未知的讲评页面',404);
    return url.searchParams.has('summary')?view(doc):toClient(doc);
  }
  assert(method==='POST'&&!route[2],'未知的讲评操作',405);
  const b=await readBody();
  return db.tx(async c=>{
    const doc=await db.get(id,c)||{id,...fresh()};
    assert(b.revision===doc.revision,'题单已在另一处更新，请重新打开',409);
    const entry=['add','replace'].includes(b.action)?(await resolve(b.ref,c)).item:null;
    updateLecture(doc,b,entry);
    await db.put('lecture-desk',doc,c);
    return toClient(doc);
  },id);
}
