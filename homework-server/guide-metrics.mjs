import {classKey} from '../homework/course-scope.js';
import {effectiveMockAttempts} from './self-practice-model.mjs';
import {visibleStudentMock} from './study-workflow.mjs';
import {personalTiming} from './individual-deadlines.mjs';
import {windowClosed} from '../homework/late-window.js';

const week=7*86400000;
const index=(scope,init)=>new Map(scope.classes.map(c=>[c.id,init(c)]));
const since=(now,age)=>new Date(now-age).toISOString();
const membersOf=scope=>new Map(scope.students.map(s=>[s.id,s]));

export async function mockCounts(db,scope,now){
  const members=membersOf(scope);
  const {rows}=await db.query(`SELECT id,data->>'studentId' AS "studentId",data->>'course' AS course,
    data->'classIds' AS "classIds",data->>'status' AS status,data->>'replacesAttemptId' AS "replacesAttemptId",
    jsonb_array_length(data#>'{result,questions}') AS questions
    FROM ${db.table} WHERE kind='self-practice-attempt' AND data->>'studentId'=ANY($1)
      AND data->>'status'='submitted' AND data->>'submittedAt' BETWEEN $2 AND $3`,
    [[...members.keys()],since(now,week),since(now,0)]);
  const active=effectiveMockAttempts(rows).filter(a=>a.questions>0);
  return index(scope,c=>active.filter(a=>visibleStudentMock(a,members.get(a.studentId),[c])).length);
}

// One final decision per correction round. The latest event preserves completed
// rounds after the current review has been replaced, including manual reversals.
export async function passRates(db,user,scope,now){
  const {rows}=await db.query(`WITH decisions AS (
    SELECT id,data->>'assignmentId' aid,data->>'studentId' student,data->>'correctionId' entry,
      data->>'submissionId' sid,data->>'status' status,data->>'finishedAt' AS at,1 priority,id AS decision
      FROM ${db.table} WHERE kind='correction-review' AND data->>'finishedAt' BETWEEN $2 AND $3
    UNION ALL
    SELECT id,data->>'assignmentId',data->>'studentId',data->>'correctionId',null,data->>'status',data->>'at',0,coalesce(data->>'reviewId',data->>'correctionId')
      FROM ${db.table} WHERE kind='correction-review-event' AND data->>'at' BETWEEN $2 AND $3
    ), final AS (SELECT DISTINCT ON(aid,student,decision) * FROM decisions WHERE entry IS NOT NULL
       ORDER BY aid,student,decision,at DESC,priority DESC,id DESC)
    SELECT f.student,f.status,a.data->'classIds' AS classes,coalesce(s.data->'classIds',n.ids) AS snapshot,
      a.kind,a.data->>'course' AS course
    FROM final f JOIN ${db.table} a ON a.id=f.aid
    LEFT JOIN ${db.table} s ON s.kind='submission' AND s.id=f.sid AND s.data->>'studentId'=f.student AND s.data->>'assignmentId'=f.aid
    LEFT JOIN LATERAL (SELECT original.data->'classIds' ids FROM ${db.table} note
      CROSS JOIN LATERAL jsonb_array_elements(note.data->'corrections') e
      JOIN ${db.table} original ON original.kind='submission' AND original.id=e->>'submissionId'
      WHERE f.sid IS NULL AND note.kind='mistake-note' AND note.data->>'studentId'=f.student
        AND note.data->>'assignmentId'=f.aid AND e->>'id'=f.entry LIMIT 1) n ON true
    WHERE f.status IN ('passed','revise') AND ((a.kind='assignment' AND a.data->>'teacherId'=$1
      AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL) OR (a.kind='self-practice-attempt'
      AND a.data->>'status'='submitted' AND a.data->>'studentId'=f.student AND f.student=ANY($4)))`,
    [user.id,since(now,week),since(now,0),scope.students.map(s=>s.id)]);
  const members=membersOf(scope);
  return index(scope,c=>{
    const samples=rows.filter(r=>r.classes?.some(id=>classKey(id)===c.id)
      &&(r.snapshot||members.get(r.student)?.classIds)?.some(id=>classKey(id)===c.id)
      &&(r.kind==='assignment'||!c.course||r.course===c.course));
    return {rounds:samples.length,passRate:samples.length?Math.round(100*samples.filter(r=>r.status==='passed').length/samples.length):null};
  });
}

export async function workCounts(db,user,scope,now){
  const {rows}=await db.query(`SELECT data->'classIds' AS "classIds",data->'published' AS published,
    data->>'opensAt' AS "opensAt",data->>'dueAt' AS "dueAt",data->>'lateUntil' AS "lateUntil",
    data->'allowLate' AS "allowLate",data->'accommodations' AS accommodations,data->'individualRecipients' AS targets,
    data->>'libraryUnit' AS unit,data->'offline' AS offline,data->>'format' AS format
    FROM ${db.table} WHERE kind='assignment' AND data->>'teacherId'=$1 AND data->>'deletedAt' IS NULL
    ORDER BY coalesce(data->>'publishedAt',data->>'createdAt','') DESC,id`,[user.id]);
  return index(scope,c=>{
    const members=scope.students.filter(s=>s.classIds.includes(c.id));
    const works=rows.filter(a=>a.classIds?.some(id=>classKey(id)===c.id));
    const open=works.filter(a=>a.published&&!a.offline&&a.format!=='score'&&members.some(s=>{
      if(a.targets?.[c.id]&&!a.targets[c.id].includes(s.id))return false;
      const w=personalTiming(a,s.id);
      return !(Date.parse(w.opensAt)>now||(!w.allowLate&&Date.parse(w.dueAt)<now)||windowClosed(w,now));
    }));
    const last=works.find(a=>a.published&&a.unit&&!(Date.parse(a.opensAt)>now));
    return {active:open.length,drafts:works.filter(a=>!a.published).length,
      dueSoon:open.filter(a=>Date.parse(a.dueAt)>=now&&Date.parse(a.dueAt)<=now+48*3600000).length,
      unit:last?.unit?.replace(/^.*-unit-/,'Unit ')||null};
  });
}

export async function gradeTrends(db,user,scope,now){
  // Select the effective published grade even when a newer attempt is pending.
  const {rows}=await db.query(`WITH graded AS (
    SELECT DISTINCT ON (a.id,s.data->>'studentId') a.id aid,s.id sid,
      s.data->>'studentId' student,a.data->'classIds' classes,s.data->'classIds' snapshot,
      a.data->'individualRecipients' targets,
      coalesce(s.data#>>'{publishedGrade,publishedAt}',s.data->>'submittedAt',s.data->>'createdAt') AS at
    FROM ${db.table} a JOIN ${db.table} s ON s.kind='submission' AND s.data->>'assignmentId'=a.id
    WHERE a.kind='assignment' AND a.data->>'teacherId'=$1 AND a.data->>'deletedAt' IS NULL
      AND a.data->>'published'='true' AND a.data->>'scoreMode' IS DISTINCT FROM 'bonus'
      AND s.data->>'status'<>'draft' AND jsonb_typeof(s.data->'publishedGrade')='object'
    ORDER BY a.id,s.data->>'studentId',coalesce(s.data->>'submittedAt',s.data->>'createdAt','') DESC,s.id DESC)
    SELECT g.*,s.data#>'{publishedGrade,total}' AS total,s.data#>'{publishedGrade,maxPoints}' AS max,
      (SELECT jsonb_agg(jsonb_build_object('num',num,'score',q->'score','max',q->'maxPoints') ORDER BY num)
        FROM jsonb_array_elements(s.data#>'{publishedGrade,questions}') WITH ORDINALITY question(q,num)) questions
    FROM graded g JOIN ${db.table} s ON s.id=g.sid WHERE g.at BETWEEN $2 AND $3
      AND s.data#>>'{publishedGrade,absent}' IS DISTINCT FROM 'true'`,[user.id,since(now,60*86400000),since(now,0)]);
  const members=membersOf(scope);
  return index(scope,c=>{
    const groups=new Map();
    for(const r of rows){
      if(!r.classes?.some(id=>classKey(id)===c.id)||!members.get(r.student)?.classIds.includes(c.id)
          ||r.snapshot?.length&&!r.snapshot.some(id=>classKey(id)===c.id)
          ||r.targets?.[c.id]&&!r.targets[c.id].includes(r.student))continue;
      const max=r.max??r.questions?.reduce((n,q)=>n+Number(q.max||0),0);
      if(!(max>0&&Number.isFinite(r.total)))continue;
      if(!groups.has(r.aid))groups.set(r.aid,{at:r.at,total:0,count:0,losses:new Map()});
      const g=groups.get(r.aid);
      if(r.at>g.at)g.at=r.at;
      g.total+=100*r.total/max;g.count++;
      for(const q of r.questions||[])if(Number.isFinite(q.score)&&q.score<q.max)g.losses.set(q.num,(g.losses.get(q.num)||0)+1);
    }
    const recent=[...groups.values()].sort((a,b)=>b.at.localeCompare(a.at)).slice(0,5);
    const common=[...(recent[0]?.losses||[])].filter(([,n])=>n>=2).sort((a,b)=>b[1]-a[1]||a[0]-b[0])[0];
    return {grades:recent.reverse().map(g=>Math.round(g.total/g.count*10)/10),weak:common?{number:common[0],count:common[1]}:null};
  });
}
