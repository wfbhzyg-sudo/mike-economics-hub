// Only references on a published paper establish that a teacher used a bank question.
export async function publishedQuestionUses(db,teacherId){
 if(db.query&&db.table){
  const {rows}=await db.query(`SELECT a.id,a.data->>'title' AS title, COALESCE(a.data->'classIds','[]'::jsonb) AS "classIds",
     COALESCE(a.data->>'publishedAt',a.data->>'createdAt','') AS date,
     array_agg(DISTINCT q->>'libraryQuestionId' ORDER BY q->>'libraryQuestionId') AS ids
    FROM ${db.table} a
    CROSS JOIN LATERAL generate_series(1,GREATEST(1,(a.data->>'version')::int)) AS version(n)
    LEFT JOIN ${db.table} v ON v.id=a.id||':v'||version.n AND v.kind='answer-version'
    CROSS JOIN LATERAL jsonb_array_elements(COALESCE(NULLIF(v.data->'rubric','null'::jsonb),NULLIF(a.data->'rubric','null'::jsonb),'[]'::jsonb)) q
    WHERE a.kind='assignment' AND a.data->>'teacherId'=$1 AND a.data->>'published'='true'
     AND a.data->>'deletedAt' IS NULL AND q->>'libraryQuestionId' IS NOT NULL
    GROUP BY a.id,a.data->>'title',a.data->'classIds',COALESCE(a.data->>'publishedAt',a.data->>'createdAt','')
    ORDER BY date DESC,a.id`,[teacherId]);
  return rows;
 }
 const rows=[];
 for(const a of await db.list('assignment')){
  if(a.teacherId!==teacherId||!a.published||a.deletedAt)continue;
  const ids=new Set((a.rubric||[]).map(q=>q.libraryQuestionId).filter(Boolean));
  for(let i=1;i<=Number(a.version||0);i++){
   const v=await db.get(a.id+':v'+i);
   for(const q of v?.rubric||[])if(q.libraryQuestionId)ids.add(q.libraryQuestionId);
  }
  if(ids.size)rows.push({id:a.id,title:a.title,classIds:a.classIds||[],date:a.publishedAt||a.createdAt||'',ids:[...ids]});
 }
 return rows.sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id));
}

export function attachQuestionUses(questions,uses,aliases=[]){
 const parents=new Map();
 function root(id){
  let node=id;
  while(parents.has(node))node=parents.get(node);
  if(node!==id)parents.set(id,node);
  return node;
 }
 for(const q of [...aliases,...questions]){
  for(const id of [q.canonicalQuestionId,...(q.status==='ready'?q.supersedes||[]:[])].filter(Boolean)){
   const a=root(q.id),b=root(id);if(a!==b)parents.set(b,a);
  }
 }
 const byQuestion=new Map();
 for(const {ids,...paper} of uses){
  for(const id of new Set(ids.map(root))){
   if(!byQuestion.has(id))byQuestion.set(id,[]);
   byQuestion.get(id).push(paper);
  }
 }
 for(const q of questions)q.assignmentHistory=byQuestion.get(root(q.id))||[];
 return questions;
}
