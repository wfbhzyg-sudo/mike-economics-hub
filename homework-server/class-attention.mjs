import {classKey} from '../homework/course-scope.js';
import {questionLessonReference} from './lesson-reference.mjs';
import {correctionQueue} from './correction-desk.mjs';
import {attentionEvidence} from './attention-signals.mjs';
import {assert} from './validation.mjs';

export async function classAttention(db,user,scope,id,now=Date.now(),all=false){
  const cls=scope.classes.find(c=>c.id===classKey(id));
  assert(cls,'无权访问该班级',403);
  const members=scope.students.filter(s=>s.classIds.includes(cls.id));
  if(!members.length)return {items:[],total:0};
  const names=new Map(members.map(s=>[s.id,s.name]));
  const params=new URLSearchParams({class:cls.id,status:'manual'});
  const groups=[attentionScope(cls,members)];
  const [signals,corrections,rows]=await Promise.all([
    attentionEvidence(db,user.id,groups,now),
    correctionQueue(db,user,{classes:[cls],students:members},params,{onePerStudent:true}),
    attentionReceipts(db,user,groups,now)
  ]);
  return rankAttention(names,cls,signals.get(cls.id)||[],corrections.items,rows,all);
}

const attentionScope=(c,members)=>({cls:c.id,aliases:[c.id,'bookself-class:'+c.id],members:members.map(m=>m.id)});

export async function guideAttention(db,user,scope,now,manual,selected){
  const groups=scope.classes.map(c=>attentionScope(c,scope.students.filter(s=>s.classIds.includes(c.id)))).filter(g=>g.members.length);
  if(!groups.length)return new Map();
  const [signals,receipts,queue]=await Promise.all([
    attentionEvidence(db,user.id,groups,now),attentionReceipts(db,user,groups,now),manual
  ]);
  const byClass=Map.groupBy(receipts,r=>r.cls);
  return new Map(groups.map(({cls})=>{
    const names=new Map(scope.students.filter(s=>s.classIds.includes(cls)).map(s=>[s.id,s.name]));
    const result=rankAttention(names,{id:cls},signals.get(cls)||[],queue.people[cls]||[],byClass.get(cls)||[],false);
    return [cls,cls===selected?result:{total:result.total}];
  }));
}

async function attentionReceipts(db,user,groups,now){
  const {rows}=await db.query(`WITH latest AS (
      SELECT DISTINCT ON (g.cls,a.id,s.data->>'studentId') g.cls,s.id AS sid,a.id AS aid,s.data->>'studentId' AS student,
        coalesce(s.data->>'submittedAt',s.data->>'createdAt','') AS at
      FROM ${db.table} a JOIN ${db.table} s ON s.kind='submission' AND s.data->>'assignmentId'=a.id
      JOIN jsonb_to_recordset($2::jsonb) g(cls text,aliases text[],members text[])
        ON a.data->'classIds' ?| g.aliases AND s.data->>'studentId'=ANY(g.members)
      WHERE a.kind='assignment' AND a.data->>'teacherId'=$1 AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL
        AND (a.data->'individualRecipients'->g.cls IS NULL OR a.data->'individualRecipients'->g.cls ? (s.data->>'studentId'))
        AND (coalesce(jsonb_array_length(s.data->'classIds'),0)=0 OR s.data->'classIds' ?| g.aliases)
        AND s.data->>'status'<>'draft'
      ORDER BY g.cls,a.id,s.data->>'studentId',at DESC,s.id DESC
    ), receipts AS (
      SELECT l.*,a.data->>'title' AS title,s.data->>'status' AS status,
        a.data->>'libraryCourse' AS "libraryCourse",a.data->>'libraryUnit' AS "libraryUnit",a.data->>'course' AS course,
        s.data->'reviewRequests' @> '[{"status":"open"}]' AS requested,
        s.data->'rubricSnapshot' AS rubric,s.data#>'{publishedGrade,questions}' AS scores
      FROM latest l JOIN ${db.table} s ON s.id=l.sid JOIN ${db.table} a ON a.id=l.aid
      WHERE (s.data->>'manualScoreEntry' IS DISTINCT FROM 'true' OR (s.data->>'status'='published' AND jsonb_array_length(s.data#>'{publishedGrade,questions}')>0)) AND (s.data->>'status'='needs_review'
        OR s.data->'reviewRequests' @> '[{"status":"open"}]' OR (l.at >= $3 AND s.data->>'status'='published'
        AND s.data#>>'{publishedGrade,absent}' IS DISTINCT FROM 'true' AND a.data->>'scoreMode' IS DISTINCT FROM 'bonus'
        AND jsonb_array_length(s.data#>'{publishedGrade,questions}')>0))
    ), ranked AS (
      SELECT *,row_number() OVER (PARTITION BY cls,student,status ORDER BY at DESC,sid) AS position FROM receipts
    ) SELECT r.cls,r.student,r.aid,r.sid,r.title,r.at,r.requested,r.status,r."libraryCourse",r."libraryUnit",r.course,
      coalesce(qs.items,'[]'::jsonb) AS questions FROM ranked r LEFT JOIN LATERAL (
        SELECT jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
          'id',q.v->'id','number',q.ord,'bank',q.v->'libraryQuestionId','lessonUnit',q.v->'lessonUnit',
          'identity',md5(concat_ws(' ',NULLIF(lower(trim(q.v->>'prompt')),''),NULLIF((q.v->'questionImages')::text,'[]'))),'lessonTopic',q.v->'lessonTopic','lessonReference',q.v->'lessonReference','topic',q.v->'topic',
          'unitId',q.v->'unitId','knowledge',q.v->'knowledge','passedAt',(SELECT v.data->>'finishedAt' FROM ${db.table} v
            WHERE v.kind='correction-review' AND v.data->>'submissionId'=r.sid AND v.data->>'questionId'=q.v->>'id'
              AND v.data->>'status'='passed' LIMIT 1))) ORDER BY q.ord) items
        FROM jsonb_array_elements(r.scores) score JOIN jsonb_array_elements(r.rubric) WITH ORDINALITY q(v,ord)
          ON q.v->>'id'=score->>'id' WHERE r.position<=2 AND r.status='published' AND jsonb_typeof(score->'score')='number' AND (score->>'score')::numeric<(score->>'maxPoints')::numeric
      ) qs ON TRUE WHERE r.position<=2 OR r.requested OR r.status='needs_review' ORDER BY r.at DESC,r.sid`,
      [user.id,JSON.stringify(groups),new Date(now-14*86400000).toISOString()]);
  return rows;
}

function rankAttention(names,cls,signals,itemsForReview,rows,all){
  const people=new Map();
  function add(student,reason,links,kind,priority,time=0){
    if(!names.has(student))return;
    if(!people.has(student))people.set(student,{id:student,name:names.get(student),labels:[]});
    const labels=people.get(student).labels;
    if(!labels.some(l=>l.kind===kind))labels.push({kind,reason,links,priority,time:Number.isFinite(time)?time:0});
  }
  for(const s of signals)add(s.student,s.label,s.links,s.kind,s.priority,s.time);
  for(const r of itemsForReview){
    const path=['corrections','student',r.studentId,cls.id,r.noteId,r.entryId].map(encodeURIComponent).join('/');
    add(r.studentId,'订正等待核对',[{label:r.title+(r.number?' · 第 '+r.number+' 题':''),path}],'review',7);
  }
  const answer=(r,q)=>({label:r.title+(q?' · 第 '+q.number+' 题':''),path:'work/review/'+encodeURIComponent(r.sid)+(q?'/item-'+encodeURIComponent(q.id):'')});
  for(const r of rows)if(r.requested||r.status==='needs_review')add(r.student,r.requested?'提出了成绩复核请求':'作答等待批阅',[answer(r)],r.requested?'request':'grading',8);
  for(const [student,records] of Map.groupBy(rows.filter(r=>r.status==='published'),r=>r.student)){
    const [newer,older]=records;if(!older)continue;
    for(const q of newer.questions){
      const ref=questionLessonReference(q,newer);
      if(!ref.unit||!ref.topic)continue;
      const match=older.questions.find(p=>{
        const prev=questionLessonReference(p,older);
        return prev.unit===ref.unit&&prev.topic===ref.topic&&!(p.bank&&p.bank===q.bank)&&p.identity!==q.identity;
      });
      if(match){
        const after=Date.parse(match.passedAt)<Date.parse(newer.at);
        add(student,'Topic '+ref.topic+(after?' · 订正后再错':' · 两份作业均有失分'),[answer(newer,q),answer(older,match)],'topic',after?3:6,Date.parse(newer.at));
        break;
      }
    }
  }
  const compare=(a,b)=>a.priority-b.priority||(a.kind==='deadline'&&b.kind==='deadline'?a.time-b.time:b.time-a.time);
  const items=[...people.values()].map(p=>{
    p.labels.sort(compare);
    return {...p,reason:p.labels[0].reason,links:p.labels[0].links};
  }).sort((a,b)=>compare(a.labels[0],b.labels[0])||b.labels.length-a.labels.length||a.id.localeCompare(b.id));
  return {items:all?items:items.slice(0,3),total:items.length};
}
