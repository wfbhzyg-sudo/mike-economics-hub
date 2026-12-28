import {assert} from './validation.mjs';
import {classKey} from '../homework/course-scope.js';
import {lectureItem,deskId,updateLecture,fresh} from './lecture-desk.mjs';
import {REQUESTS,separateRequests} from './lecture-requests.mjs';
import {aggregate,memberOf} from './mike-evidence.mjs';
import {hash} from './store.mjs';

const day=86400000;
const date=v=>new Date(v+8*3600000).toISOString().slice(5,10);
export function lectureFilter(raw,at=Date.now()){
 const s=raw.replace(/\s/g,'').replaceAll('％','%');
 const limit=s.match(/(低于|不到|小于|不满|<|不超过|至多|≤|<=)(\d{1,3}(?:\.\d+)?)%/);
 assert(limit&&Number(limit[2])>0&&Number(limit[2])<=100,'请说明正确率门槛，例如“低于 40%”。');
 const recent=s.match(/(?:最近|近|过去)(?:的)?(一|两|二|三|四|\d+)?(天|周|星期|个月)/);
 const multiplier={天:1,周:7,星期:7,个月:30};
 const n=recent?.[1]||1;
 const days=/今天/.test(s)?1:recent?(({一:1,两:2,二:2,三:3,四:4}[n]||Number(n))*multiplier[recent[2]]):0;
 assert(days>=1&&days<=90,'请注明最近几天或几周，最长 90 天。');
 const since=/今天/.test(s)?Math.floor((at+28800000)/day)*day-28800000:at-days*day;
 const inclusive=['不超过','至多','≤','<='].includes(limit[1]);
 return {at,since,days,limit:Number(limit[2]),inclusive,label:(/今天/.test(s)?'今天':'近 '+days+' 天')+' · 选择题正确率'+(inclusive?' ≤ ':' < ')+limit[2]+'%'};
}

export function lectureRows(work,cls,roster,subs,filter){
 const {items}=aggregate(work,cls,roster,subs,[],filter);
 return items.filter(o=>o.total>0&&(filter.inclusive?o.right*100<=filter.limit*o.total:o.right*100<filter.limit*o.total)).map(o=>{
   const q=work.rubric[o.n-1];
   const item=lectureItem({source:'work',document:work.id,version:work.version||1,question:String(q.id)},work.title,/^\d+$/.test(q.id)?q.id:o.n);
   const rate=100*o.right/o.total;
   const shown=Number.isInteger(rate)?rate:Math.floor(rate*100)/100;
   item.firstRate=shown+'%';
   item.note=filter.label+' · 有效首答 '+o.right+' / '+o.total+' 正确（'+shown+'%）'+(o.topic?' · '+o.topic:'');
   return {item,rate,n:o.n,correct:o.right,total:o.total,topic:o.topic};
 });
}

// Narrow by teacher, active class, exact published version, and submission time.
// Only transfer answer metadata. No student work, ink or files enter the model.
export async function collectLectures(ctx,classes,filter){
 const {db,user}=ctx;
 const ids=classes.map(c=>classKey(c.id));
 const roster=await ctx.availableStudents();
 const since=new Date(filter.since).toISOString(),until=new Date(filter.at).toISOString();
 const {rows}=await db.query('WITH eligible AS MATERIALIZED ('+
  ' SELECT id,data FROM '+db.table+" WHERE kind='assignment' AND data->>'teacherId'=$1 AND data->>'published'='true'"+
  " AND nullif(data->>'deletedAt','') IS NULL AND data->'classIds' ?| $2::text[]) "+
  "SELECT a.id, a.data->>'title' title, a.data->'classIds' AS \"classIds\", a.data->'individualRecipients' AS \"individualRecipients\","+
  " a.data->'version' AS version, jsonb_build_object('students',a.data#>'{recipients,students}') AS recipients, a.data->'rubric' AS rubric FROM eligible a WHERE EXISTS ("+
  'SELECT 1 FROM '+db.table+" s WHERE s.kind='submission' AND s.data->>'assignmentId'=a.id AND s.data->>'status'<>'draft'"+
  " AND coalesce(s.data->>'submittedAt',s.data->>'createdAt') BETWEEN $3 AND $4) ORDER BY a.id",
  [user.id,ids.flatMap(k=>[k,'bookself-class:'+k]),since,until]);
 const work=new Map(rows.map(a=>[a.id,{...a,version:a.version||1,subs:[]}]));
 if(rows.length){
   const r=await db.query("SELECT id, data->>'studentId' AS \"studentId\",data->>'assignmentId' AS \"assignmentId\",data->>'status' status,"+
   " data->'version' AS version,data->'choices' AS choices, data->>'submittedAt' AS \"submittedAt\",data->>'createdAt' AS \"createdAt\", "+
   " data->'manualScoreEntry' AS \"manualScoreEntry\",data->'publishedGrade' AS \"publishedGrade\" FROM "+db.table+
   " WHERE kind='submission' AND data->>'assignmentId'=ANY($1::text[]) AND data->>'status'<>'draft' AND data->>'studentId' IS DISTINCT FROM $2",
   [[...work.keys()],db.excludedStudentId||null]);
   for(const sub of r.rows)work.get(sub.assignmentId).subs.push(sub);
 }
 return classes.map(c=>{
   const chosen=Array.from(work.values()).filter(a=>memberOf(a,c.id));
   const items=chosen.flatMap(a=>lectureRows(a,c.id,roster,a.subs,filter)).sort((a,b)=>a.rate-b.rate||b.total-a.total||a.n-b.n);
   return {classId:c.id,name:c.name,items,works:chosen.length};
 });
}

// The caller holds the global transaction used by publishing. Do not switch a
// teacher's currently projected list, overwrite a manual edit or touch requests.
export async function saveLectures(ctx,batches,filter,c){
 const {db,user}=ctx;
 const receipts=[];
 const refs=new Map(batches.flatMap(b=>b.items.map(({item})=>[item.document,item.version])));
 if(refs.size){
   const {rows}=await c.query("SELECT id,data->'classIds' AS classes,coalesce(data->>'version','1') AS version FROM "+db.table+
    " WHERE kind='assignment' AND id=ANY($1::text[]) AND data->>'teacherId'=$2 AND data->>'published'='true' AND nullif(data->>'deletedAt','') IS NULL",[[...refs.keys()],user.id]);
   const verified=new Map(rows.map(a=>[a.id,a]));
   for(const b of batches)for(const {item} of b.items){
     const a=verified.get(item.document);
     assert(a&&Number(a.version)===item.version&&a.classes.some(k=>classKey(k)===classKey(b.classId)),'作业版本或班级已变，请重新收录',409);
   }
 }
 for(const b of batches){
   if(!b.items.length)continue;
   const cls=classKey(b.classId),id=deskId(user.id,cls);
   const doc=separateRequests(await db.get(id,c)||{id,...fresh()});
   const active=doc.active;
   assert(b.items.length<=300,'超出单份题单 300 题的上限，请缩短时间范围。');
   {
     const rows=b.items,items=rows.map(o=>o.item);
     const name=date(filter.at)+' · '+filter.label;
     const signature=(name,items)=>hash(JSON.stringify([name,items.map(q=>[q.key,q.title,q.note])]));
     const digest=signature(name,items);
     let list=doc.lists.find(l=>l.mikeDigest===digest&&signature(l.name,l.items)===digest);
     const reused=!!list;
     if(!list){
       updateLecture(doc,{action:'create',name,list:doc.lists.find(l=>l.id==='main')?.id||doc.lists.find(l=>l.id!==REQUESTS).id});
       updateLecture(doc,{action:'add-below'},items);
       list=doc.lists.find(l=>l.id===doc.active);list.mikeDigest=digest;
     }
     receipts.push({classId:b.classId,className:b.name,id:list.id,name:list.name,count:list.items.length,reused,
       items:rows.map(({item,correct,total})=>({title:item.original,correct,total})),
       link:['打开'+b.name+'讲评题单','/teacher/#lecture/list/'+encodeURIComponent(cls)+'/'+list.id]});
   }
   doc.active=active;
   await db.put('lecture-desk',doc,c);
   const check=await db.get(id,c);
   for(const r of receipts.filter(r=>r.classId===b.classId))assert(check.lists.some(l=>l.id===r.id&&l.items.length===r.count),'题单未保存，请重试',409);
 }
 return {receipts,since:filter.since,at:filter.at,label:filter.label,classes:batches.length,works:batches.reduce((n,b)=>n+b.works,0)};
}
