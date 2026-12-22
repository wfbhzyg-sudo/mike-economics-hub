import assert from 'node:assert/strict';
import {createHash,randomUUID} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import {origin} from './grades.mjs';
import {column} from './sync.mjs';

const interval=6*60*60*1000;
export function bonusFor(count){
  assert(Number.isInteger(count)&&count>=0&&count<=22);
  return count===0?0:Math.min(5,1+Math.floor(count*5/22));
}

// Only count approved questions on the original teacher-entered zero, including
// practice-only corrections. Do not load answers, explanations or drafts.
async function counts(db,config,plan){
  const ids=plan.members.map(m=>m.submissionId);
  const {rows}=await db.query(`
    SELECT s.id, s.data->>'studentId' AS student, count(DISTINCT r.data->>'questionId')::int AS passed
    FROM homework.school_score_sync h
    JOIN homework.records a ON a.kind='assignment' AND a.id=$1
    JOIN homework.records s ON s.kind='submission' AND s.id=ANY($5::text[]) AND s.data->>'assignmentId'=a.id
    LEFT JOIN homework.records r ON r.kind='correction-review' AND r.data->>'assignmentId'=a.id
      AND r.data->>'submissionId'=s.id AND r.data->>'studentId'=s.data->>'studentId'
      AND r.data->>'teacherId'=$2 AND r.data->>'status'='passed' AND r.data->>'mock' IS DISTINCT FROM 'true'
      AND r.data->>'questionId'=ANY($6::text[])
    WHERE h.config->>'assignmentId'=a.id AND h.config->>'teacherId'=$2 AND h.config->>'courseId'=$3
      AND h.config->>'classId'=$4 AND NOT h.enabled AND h.config->>'intakeMode'='history-held'
      AND h.state#>>'{config,intakeMode}'='history-held' AND h.state->>'item'=$7
      AND a.data->>'teacherId'=$2 AND a.data->>'published'='true' AND a.data->>'deletedAt' IS NULL
      AND a.data->>'title'=$8 AND a.data->>'version'=$9
      AND ARRAY(SELECT q->>'id' FROM jsonb_array_elements(a.data->'rubric') q)=$6::text[]
      AND s.data->>'manualScoreEntry'='true' AND s.data->>'submittedAt' IS NULL AND s.data->>'deletedAt' IS NULL
      AND s.data->>'status'='published' AND s.data#>>'{publishedGrade,total}'='0'
    GROUP BY s.id`,[plan.source,config.teacherId,config.courseId,config.classId,ids,plan.questions,
      String(plan.removed),plan.sourceTitle,String(plan.version)]);
  const byId=new Map(rows.map(row=>[row.id,row]));
  assert(rows.length===ids.length&&plan.members.every(m=>byId.get(m.submissionId)?.student===m.studentId),
    '订正来源、停用状态或原名单变化');
  return byId;
}

function checkedBook(book,plan){
  const {course_offered:course}=book;
  const item=book.items.find(i=>i.id===plan.item);
  assert(String(course.id)===plan.course&&course.instructor_id===plan.instructor&&course.term_id===plan.term&&
    item?.etag&&!item.deleted_at&&String(item.course_offered_id)===plan.course&&item.title===plan.title&&
    item.type_id===plan.type&&Number(item.max_points)===22&&Number(item.weight)===1&&
    item.record_date===plan.date&&item.due_date===plan.due&&
    !book.items.some(i=>!i.deleted_at&&(i.id===plan.removed||i.title===plan.sourceTitle)),
    '补奖课程、学校列或满分变化');
  const roster=new Map(book.rows.map(r=>[r.student_id,r]));
  assert(roster.size===book.rows.length,'学校学号重复');
  const live=column(book,plan.item);
  const valid=m=>{
    const row=roster.get(m.schoolId);
    return row&&row.enrollment_id===m.enrollment&&
      createHash('sha256').update(row.student_name).digest('hex')===m.nameHash&&live[m.schoolId]?.comment===null;
  };
  return {item,live,valid};
}

const points=(m,paid)=>paid?Number(((m.base??0)+paid).toFixed(2)):m.base;

// Called under the existing binding and course locks. This opt-in ledger is
// separate from ordinary score receipts and can never create a school column.
export async function reconcileBonus({db,config,source,state,api,save,now}){
  const p=state.correctionBonus;
  if(!p||!p.enabled||(!p.pending&&now<p.nextAt))return;
  assert(!state.pending&&!state.create&&!state.blocked&&p.item===state.item&&config.maximum===22&&
    isDeepStrictEqual(state.config,{...config,title:p.title})&&
    p.target===config.assignmentId&&p.target!==p.source&&p.title===source.assignment.title&&
    p.teacher===config.teacherId&&p.course===config.courseId&&p.classId===config.classId&&
    p.questions.length===22&&new Set(p.questions).size===22&&p.members.length>0,'补奖目标变化');
  const school=p.members.filter(m=>m.schoolId);
  assert(new Set(school.map(m=>m.schoolId)).size===school.length&&
    new Set(p.members.map(m=>m.studentId)).size===p.members.length&&
    new Set(p.members.map(m=>m.submissionId)).size===p.members.length,'补奖名单重复');
  const byId=await counts(db,config,p);
  const changes=new Map();
  let conflicts=0,unlinked=0;
  for(const m of p.members){
    const tier=bonusFor(byId.get(m.submissionId).passed);
    assert(Number.isInteger(m.paid)&&m.paid>=0&&m.paid<=5);
    if(tier<=m.paid)continue;
    if(!m.schoolId){unlinked++;continue;}
    const links=source.links.filter(l=>l.schoolCourseId===p.course&&(l.studentId===m.studentId||l.schoolStudentId===m.schoolId));
    const l=links[0];
    if(links.length!==1||l.studentId!==m.studentId||l.schoolStudentId!==m.schoolId||l.teacherId!==p.teacher||
      l.classId!==p.classId||l.audience!=='class'||l.schoolOrigin!==origin){conflicts++;continue;}
    assert(m.base===null||Number.isFinite(m.base));
    changes.set(m.schoolId,{m,tier});
  }
  let verified=0;
  if(changes.size||p.pending){
    await api.verify();
    const read=async()=>checkedBook(await api.book(p.course),p);
    let book=await read();
    if(!p.pending){
      const records=[];
      for(const [student_id,{m,tier}] of changes){
        if(!book.valid(m)||book.live[student_id].points!==points(m,m.paid)){conflicts++;continue;}
        records.push({student_id,points:points(m,tier)});
      }
      if(records.length){
        p.pending={at:now,body:{request_id:randomUUID(),etag:book.item.etag,records}};
        await save(state);
      }
    }
    if(p.pending){
      const {at,body}=p.pending;
      const batch=body.records.map(r=>{
        const change=changes.get(r.student_id);
        assert(change&&book.valid(change.m),'补奖待回读的身份或订正变化');
        const {m,tier}=change,award=Math.round(r.points-(m.base??0));
        assert(award>m.paid&&award<=tier&&points(m,award)===r.points,'补奖档位变化');
        return {m,award};
      });
      const reached=()=>batch.every(({m,award})=>book.valid(m)&&book.live[m.schoolId].points===points(m,award));
      if(!reached()){
        assert(now-at<86400000&&book.item.etag===body.etag&&
          batch.every(({m})=>book.live[m.schoolId].points===points(m,m.paid)),'补奖待回读请求与学校现值不一致');
        await api.put(p.item,body);
        book=await read();
        assert(reached(),'补奖写入后回读不一致');
      }
      for(const {m,award} of batch)m.paid=award;
      verified=batch.length;
      p.lastReceipt={at:now,requestId:body.request_id,verified};
      delete p.pending;
    }
  }
  const passed=[...byId.values()].reduce((sum,row)=>sum+row.passed,0);
  p.last={at:now,passed,verified,unlinked,conflicts,checked:p.members.length};
  // Keep the six-hour cadence across polling jitter and skip missed slots after downtime.
  const anchor=p.nextAt||now;
  p.nextAt=anchor+(Math.floor((now-anchor)/interval)+1)*interval;
  if(p.members.every(m=>m.paid===5))p.enabled=false;
  await save(state);
  if(conflicts||unlinked)console.warn('Correction bonus needs review',{conflicts,unlinked});
}
