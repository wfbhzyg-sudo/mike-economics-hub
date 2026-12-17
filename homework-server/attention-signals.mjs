import {correctionIntakeFor,correctionDeadlineFor} from './correction-intake.mjs';
import {categoryOf} from '../homework/assessment-category.js';
import {correctionSubmissionsPaused} from './correction-intake.mjs';

const day=86400000;
const latest=(a,b)=>b.time-a.time||a.link.path.localeCompare(b.link.path);
const enc=encodeURIComponent;

// scopes contains only authorized classes and current members. Each query is
// shared by the single-class report and the multi-class overview.
export async function attentionEvidence(db,teacher,scopes,now){
  const table=db.table,students=[...new Set(scopes.flatMap(c=>c.members))];
  const groups=JSON.stringify(scopes);
  const {rows:works}=await db.query(`SELECT g.cls,id,data->>'title' title,(SELECT cid FROM jsonb_array_elements_text(data->'classIds') cid WHERE cid=ANY(g.aliases) LIMIT 1) AS scope,data->>'format' format,data->'offline' offline,
    data->>'dueAt' AS "dueAt",data->>'correctionIntake' AS "correctionIntake",data->>'correctionDueAt' AS "correctionDueAt",data->'correctionCredit' AS credit,
    data->>'assessmentCategory' AS "assessmentCategory",data->>'assessmentType' AS "assessmentType",data->>'assessmentMode' AS "assessmentMode",
    data->>'offlineType' AS "offlineType",data->>'libraryCollection' AS "libraryCollection",
    data->'accommodations' accommodations,data->'individualRecipients'->g.cls AS audience,
    CASE WHEN jsonb_typeof(data#>'{recipients,students}')='array' THEN ARRAY(SELECT p->>'id' FROM jsonb_array_elements(data#>'{recipients,students}') p WHERE p->'classIds' ?| g.aliases) END AS recipients,
    coalesce(data->'makeupForByClass'->>g.cls,data->>'makeupFor') AS makeup
    FROM ${table} JOIN jsonb_to_recordset($2::jsonb) g(cls text,aliases text[]) ON data->'classIds' ?| g.aliases
    WHERE kind='assignment' AND data->>'teacherId'=$1
      AND data->>'published'='true' AND data->>'deletedAt' IS NULL AND data->>'scoreMode' IS DISTINCT FROM 'bonus'`,[teacher,groups]);
  if(!works.length)return new Map();
  const ids=works.map(w=>w.id);
  const [sub,notes,paper]=await Promise.all([
    db.query(`WITH latest AS (
      SELECT DISTINCT ON (g.cls,data->>'assignmentId',data->>'studentId') g.cls,id,data FROM ${table}
      JOIN jsonb_to_recordset($3::jsonb) g(cls text,aliases text[],members text[]) ON data->>'studentId'=ANY(g.members)
      WHERE kind='submission' AND data->>'assignmentId'=ANY($1) AND data->>'studentId'=ANY($2)
        AND data->>'status'<>'draft' AND (coalesce(jsonb_array_length(data->'classIds'),0)=0 OR data->'classIds' ?| g.aliases)
      ORDER BY g.cls,data->>'assignmentId',data->>'studentId',coalesce(data->>'submittedAt',data->>'createdAt','') DESC,id DESC)
      SELECT cls,id,data->>'assignmentId' aid,data->>'studentId' student,data->>'status' status,data->>'submittedAt' submitted,
        coalesce(first_grade->>'publishedAt',data#>>'{publishedGrade,publishedAt}',data->>'submittedAt',data->>'createdAt') AS published,
        CASE WHEN jsonb_typeof(data#>'{publishedGrade,total}')='number' THEN coalesce(first_grade->'total',data#>'{publishedGrade,total}') END AS total,coalesce(first_grade->'maxPoints',data#>'{publishedGrade,maxPoints}') AS max,data#>'{publishedGrade,absent}' absent,
        (SELECT jsonb_object_agg(q.v->>'id',q.num) FROM jsonb_array_elements(data#>'{publishedGrade,questions}') WITH ORDINALITY q(v,num)
          WHERE q.v->>'id' IS NOT NULL AND jsonb_typeof(q.v->'score')='number' AND jsonb_typeof(q.v->'maxPoints')='number' AND q.v->'score'<q.v->'maxPoints') AS losses
        FROM latest LEFT JOIN LATERAL (SELECT g AS first_grade FROM jsonb_array_elements(data->'gradeHistory') WITH ORDINALITY history(g,ord)
          WHERE jsonb_typeof(g->'total')='number' AND (g->>'maxPoints')::numeric>0 AND g->>'absent' IS DISTINCT FROM 'true'
          ORDER BY ord LIMIT 1) first_published ON true`,[ids,students,groups]),
    db.query(`SELECT n.data->>'assignmentId' aid,n.data->>'studentId' student,n.data->>'questionId' qid,
      n.id note,e->>'id' entry,e->>'submissionId' sid,e->>'createdAt' AS at,r.data->>'status' status,r.data->>'finishedAt' finished
      FROM ${table} n CROSS JOIN LATERAL (SELECT n.data->'corrections'->-1 AS e) last
      LEFT JOIN ${table} r ON r.kind='correction-review' AND r.data->>'assignmentId'=n.data->>'assignmentId' AND r.data->>'studentId'=n.data->>'studentId' AND r.data->>'noteKey'=n.id AND r.data->>'correctionId'=e->>'id'
      WHERE n.kind='mistake-note' AND n.data->>'assignmentId'=ANY($1) AND n.data->>'studentId'=ANY($2) AND e IS NOT NULL`,[ids,students]),
    db.query(`SELECT DISTINCT b.data->>'studentId' student,i->>'submissionId' sid,i->>'questionId' qid
      FROM ${table} b JOIN ${table} p ON p.kind='correction-page-map' AND p.data->>'bookId'=b.id
      CROSS JOIN LATERAL jsonb_array_elements(b.data->'items') i
      WHERE b.kind='correction-book' AND b.data->>'assignmentId'=ANY($1) AND b.data->>'studentId'=ANY($2)
      AND p.created >= $3 AND EXISTS (SELECT 1 FROM jsonb_array_elements(p.data->'pages') page
        WHERE (page->>'mode' IN ('answer','photo') AND page->>'tag'=i->>'tag')
          OR (page->>'mode'='manual' AND (page->'segments' IS NULL OR
            EXISTS (SELECT 1 FROM jsonb_array_elements(page->'segments') seg WHERE seg->>'tag'=i->>'tag'))))`,[ids,students,new Date(now-day).toISOString()])
  ]);
  const perClass=Map.groupBy(works,w=>w.cls),attempts=Map.groupBy(sub.rows,s=>s.cls);
  return new Map(scopes.map(({cls,members})=>[cls,studentSignals(perClass.get(cls)||[],attempts.get(cls)||[],notes.rows,paper.rows,members,cls,now)]));
}

export function studentSignals(works,submissions,notes,paper,students,cls,now){
  const key=(...parts)=>JSON.stringify(parts);
  const receipts=new Map(submissions.map(s=>[key(s.student,s.aid),s]));
  const decisions=new Map(notes.map(n=>[key(n.student,n.aid,n.qid),n]));
  const processing=new Set(paper.map(p=>key(p.student,p.sid,p.qid)));
  const prepared=works.map(w=>({...w,homework:categoryOf(w).id==='homework'&&!w.makeup,
    target:w.audience&&new Set(w.audience),snapshot:w.recipients&&new Set(w.recipients)}));
  const signals=[],paused=correctionSubmissionsPaused();
  for(const student of students){
    const due=[],grades=[],untouched=[],returned=[],soon=[];
    const emit=(kind,label,priority,records)=>signals.push({student,kind,label,priority,time:records[0].time,links:records.map(r=>r.link)});
    for(const w of prepared){
      if(w.target&&!w.target.has(student))continue;
      const s=receipts.get(key(student,w.id));
      const override=w.accommodations?.find(x=>x.studentId===student);
      const deadline=Date.parse(override&&Object.hasOwn(override,'dueAt')?override.dueAt:w.dueAt);
      if(w.homework&&!w.offline&&w.format!=='score'&&deadline<=now&&deadline>=now-28*day&&(!w.snapshot||w.snapshot.has(student)||s)){
        due.push({time:deadline,missing:!s,link:{label:w.title,path:'work/overview/'+enc(w.id)+'/missing/'+enc(w.scope||cls)}});
      }
      if(s?.status!=='published'||s.absent)continue;
      const time=Date.parse(s.published),path='work/review/'+enc(s.id);
      if(w.homework&&Number.isFinite(s.total)&&s.max>0&&time>=now-28*day&&time<=now){
        const pct=100*s.total/s.max;
        grades.push({time,pct,link:{label:w.title+' · '+Number(pct.toFixed(1))+'%',path}});
      }
      const end=Date.parse(correctionDeadlineFor(w,student,override));
      if(paused||end<=now)continue;
      const intake=correctionIntakeFor(w,student,override);
      for(const [q,number] of Object.entries(s.losses||{})){
        if(processing.has(key(student,s.id,q)))continue;
        const n=decisions.get(key(student,w.id,q));
        const active=n&&(n.sid?n.sid===s.id:Date.parse(n.at)>=Date.parse(s.submitted));
        if(active&&n.status!=='revise'||!active&&intake==='returned-only')continue;
        // Without a deadline or correction credit, untouched practice is optional.
        if(!active&&!w.credit&&!Number.isFinite(end))continue;
        const item={time:active?Date.parse(n.finished):time,link:{label:w.title+' · 第 '+number+' 题',
          path:active&&n.entry?['corrections','student',student,cls,n.note,n.entry].map(enc).join('/'):path+'/item-'+enc(q)}};
        if(active){if(item.time<=now-3*day)returned.push(item);}
        else untouched.push(item);
        if(end<=now+day)soon.push({...item,time:end});
      }
    }
    const lastDue=due.sort(latest).slice(0,3),lastGrades=grades.sort(latest).slice(0,3);
    if(soon.length)emit('deadline',soon.length+' 题 24 小时内截止',0,soon.sort((a,b)=>a.time-b.time));
    if(lastDue.length===3&&lastDue.every(r=>r.missing))emit('missing','连续 3 次缺交',1,lastDue);
    if(lastGrades.length===3&&lastGrades.every(r=>r.pct<60))emit('low','连续 3 次低于 60%',2,lastGrades);
    if(returned.length)emit('revise',returned.length+' 题退回满 3 天未重交',3,returned.sort(latest));
    if(untouched.length>=3&&untouched.some(r=>r.time<=now-3*day))emit('todo',untouched.length+' 题未交订正',4,untouched.sort(latest));
  }
  return signals;
}
