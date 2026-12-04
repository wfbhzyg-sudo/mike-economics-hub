import {drawPaper,shuffle} from './self-practice-model.mjs';
import {questionHasTopic} from '../homework/library-packs.js';

export const practiceLevels = ['review','balanced','challenge'];

// Project the student's own recent answers inside PostgreSQL. No rubrics or
// other students' records cross the database connection.
export async function personalEvidence(db, studentId, questions, client=db) {
  if(!questions.length)return [];
  const {rows}=await client.query(`WITH recent AS MATERIALIZED (
    SELECT kind,data FROM ${db.table}
    WHERE kind IN ('submission','self-practice-attempt') AND data->>'studentId'=$1
      AND ((kind='submission' AND data->>'status'='published' AND data#>'{publishedGrade,absent}' IS DISTINCT FROM 'true'::jsonb)
        OR (kind='self-practice-attempt' AND data->>'status'='submitted'))
    ORDER BY created DESC LIMIT 80
  ), answers AS (
    SELECT CASE WHEN kind='submission' THEN q->>'libraryQuestionId' ELSE q->>'id' END id,
      coalesce(CASE WHEN kind='submission' THEN q->>'libraryVersion' ELSE q->>'version' END,'1') version,
      coalesce(data->>'submittedAt',data->>'createdAt') stamp,
      CASE WHEN kind='submission' THEN data->'choices'->>(q->>'id') ELSE data->'answers'->>(q->>'id') END choice,
      coalesce(q#>>'{correctOptions,0}',q->>'answer') key
    FROM recent CROSS JOIN LATERAL jsonb_array_elements(CASE
      WHEN kind='submission' AND jsonb_typeof(data->'rubricSnapshot')='array' THEN data->'rubricSnapshot'
      WHEN kind='self-practice-attempt' AND jsonb_typeof(data->'questions')='array' THEN data->'questions'
      ELSE '[]'::jsonb END) q
    WHERE q->>'libraryVariant' IS DISTINCT FROM 'true' AND q->>'manualGradingRequired' IS DISTINCT FROM 'true'
      AND coalesce(q->>'choiceMode','single')='single'
  ) SELECT DISTINCT ON (id,version) id,version,stamp,choice=key correct FROM answers
    WHERE id=ANY($2::text[]) AND choice ~ '^[A-E]$' AND key ~ '^[A-E]$'
    ORDER BY id,version,stamp DESC`,[studentId,questions.map(q=>q.id)]);
  return rows;
}

export function personalPaper(questions, topicIds, count, level, evidence, random=Math.random) {
  const history=new Map(evidence.map(r=>[r.id,r]));
  const seen=new Set(),wrong=new Set(),topics=new Map();
  for(const q of questions){
    const row=history.get(q.id);
    if(!row || String(row.version)!==String(q.version||1))continue;
    seen.add(q.id);
    if(!row.correct)wrong.add(q.id);
    for(const t of topicIds.filter(t=>questionHasTopic(q,t))){
      const s=topics.get(t)||{wrong:0,total:0};
      s.total++;if(!row.correct)s.wrong++;topics.set(t,s);
    }
  }
  const weak=[...topics].filter(([,s])=>s.wrong).sort((a,b)=>(b[1].wrong/(b[1].total+2))-(a[1].wrong/(a[1].total+2))).map(([t])=>t);
  const chosen=[],ids=new Set();
  function add(pool,n,scope=topicIds){
    const remaining=pool.filter(q=>!ids.has(q.id));
    const take=Math.min(n,remaining.length,count-chosen.length);
    if(take>0)for(const q of drawPaper({questions:remaining,topicIds:scope,count:take,random})){ids.add(q.id);chosen.push(q);}
  }
  const [repeat,transfer]={review:[.4,.4],balanced:[.2,.5],challenge:[.1,.6]}[level];
  const fresh=questions.filter(q=>!seen.has(q.id));
  add(questions.filter(q=>wrong.has(q.id)&&Date.parse(history.get(q.id).stamp)<Date.now()-86400000),Math.round(count*repeat));
  const focus=weak.slice(0,Math.max(1,Math.ceil(weak.length/2)));
  const targeted=fresh.filter(q=>focus.some(t=>questionHasTopic(q,t)));
  add(targeted,Math.round(count*transfer),focus);
  add(fresh.filter(q=>!focus.some(t=>questionHasTopic(q,t))),count);
  add(fresh,count);add(questions,count);
  if(chosen.length<count)return drawPaper({questions,topicIds,count,random});
  return shuffle(chosen,random);
}
