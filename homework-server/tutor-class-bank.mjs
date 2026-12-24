import {inDemoClass,demoQuestions,demoTeacher} from './demo-access.mjs';
import {candidates,tags,imagesOK} from './tutor-practice.mjs';

// Reuse the released practice pool. Exclude the entire class's assigned and
// scheduled papers, including individual work and unrevealed mock pools.
export async function recommend(db,bank,topics,priorities,keys,course){
 const unitFor=topic=>bank.get(topics.find(t=>t.id===topic).unit);
 const [held,items]=await Promise.all([
   db.query(`WITH reserved AS (
     SELECT COALESCE(data->'rubric','[]') || COALESCE(data->'draftRubric','[]') items
     FROM ${db.table} WHERE kind='assignment' AND data->>'deletedAt' IS NULL
       AND data->'classIds' ?| $1::text[] AND (data->>'published'='true' OR data->>'opensAt' IS NOT NULL)
     UNION ALL
     SELECT p.data->'items' FROM ${db.table} a JOIN ${db.table} p ON p.kind='assigned-mock-pool' AND p.id=a.id||':pool'
     WHERE a.kind='assigned-mock' AND a.data->>'classId'=ANY($1::text[])
       AND a.data->>'course'=$2 AND a.data->>'deletedAt' IS NULL
   ) SELECT DISTINCT COALESCE(q->>'libraryQuestionId',q->>'id') id,q->>'source' source,
     q->>'number' number,q->>'unitId' AS "unitId",q->'questionImages' AS "questionImages"
     FROM reserved CROSS JOIN LATERAL jsonb_array_elements(CASE WHEN jsonb_typeof(items)='array' THEN items ELSE '[]' END) q`,[keys,course]),
   db.query(`SELECT data FROM ${db.table} WHERE kind='library-question' AND data->>'unitId'=ANY($1::text[])
     AND data->>'topic'=ANY($2::text[]) AND data->>'status'='ready' AND data->>'type'='choice'`,
     [priorities.map(p=>unitFor(p.topic).id),priorities.map(p=>p.topic)])
 ]);
 const seen=new Set(held.rows.flatMap(tags)),rows=demoQuestions(keys.some(inDemoClass)?{id:demoTeacher}:null,items.rows.map(x=>x.data));
 const files=new Set((await db.getMany(rows.flatMap(q=>q.questionImages||[]),undefined,'file')).filter(imagesOK).map(f=>f.id));
 return priorities.map(({target,...item})=>{
   const exercises=[];
   for(const q of candidates(rows,unitFor(item.topic),item.topic,target,seen)){
     if(tags(q).some(k=>seen.has(k))||!q.questionImages.every(k=>files.has(k)))continue;
     exercises.push({source:String(q.source||'题库'),number:String(q.number||''),skill:String(q.skill||''),images:q.questionImages});
     tags(q).forEach(k=>seen.add(k));
     if(exercises.length===2)break;
   }
   return {...item,exercises};
 });
}
