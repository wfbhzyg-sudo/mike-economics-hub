import {classKey} from '../homework/course-scope.js';
import {assert} from './validation.mjs';
import {teacherPending} from './desk-task.mjs';
import {correctionQueue} from './correction-desk.mjs';
import {deskId,lectureSummary} from './lecture-desk.mjs';

// Use the same latest-attempt rule for the class count and the linked queue.
// A captured membership takes precedence over a later transfer.
async function pendingByClass(db,user,scope){
  const table=db.table;
  const {rows}=await db.query(`${teacherPending(table)}
    SELECT s.id,p.status,p.requested,s.data->>'assignmentId' AS "assignmentId",
      s.data->>'studentId' AS student,s.data->>'studentName' AS name,
      s.data->>'submittedAt' AS "submittedAt",s.data->'classIds' AS snapshot,
      a.data->>'title' AS "assignmentTitle",a.data->>'course' AS "assignmentCourse",
      a.data->'classIds' AS classes,a.data->'individualRecipients' AS targets,recipient.ids AS captured
    FROM pending p JOIN ${table} s ON s.id=p.id
    JOIN ${table} a ON a.id=s.data->>'assignmentId'
    LEFT JOIN LATERAL (SELECT v->'classIds' ids FROM jsonb_array_elements(a.data->'recipients'->'students') r(v)
      WHERE v->>'id'=s.data->>'studentId' LIMIT 1) recipient ON true
    WHERE p.requested OR p.status='needs_review'
    ORDER BY s.data->>'submittedAt' DESC NULLS LAST,s.id`,[user.id]);
  const members=new Map(scope.students.map(s=>[s.id,s]));
  const queues=new Map(scope.classes.map(c=>[c.id,[]]));
  for(const {student,name,classes,snapshot,captured,targets,...row} of rows){
    const member=members.get(student);
    const ids=new Set((snapshot?.length?snapshot:captured||member?.classIds||[]).map(classKey));
    for(const id of new Set((classes||[]).map(classKey))){
      if(ids.has(id)&&(!targets?.[id]||targets[id].includes(student)))queues.get(id)?.push({...row,studentName:member?.name||name||'学生'});
    }
  }
  return queues;
}

export async function guideReviews(db,user,scope,id){
  const cls=scope.classes.find(c=>c.id===id);
  assert(cls,'无权访问该班级',403);
  return {className:cls.name,submissions:(await pendingByClass(db,user,scope)).get(id)};
}

async function lectures(db,user,scope){
  const keys=scope.classes.map(c=>deskId(user.id,c.id));
  const {rows}=await db.query(`SELECT d.id,l->>'name' AS name,l->>'cursor' AS cursor,
    (SELECT jsonb_agg(item->>'key' ORDER BY ord) FROM jsonb_array_elements(l->'items') WITH ORDINALITY q(item,ord)) AS keys
    FROM ${db.table} d CROSS JOIN LATERAL jsonb_array_elements(d.data->'lists') lists(l)
    WHERE d.kind='lecture-desk' AND d.id=ANY($1::text[]) AND l->>'id'=d.data->>'active'`,[keys]);
  return new Map(rows.map(({id,name,cursor,keys})=>[id,lectureSummary({
    active:'list',lists:[{id:'list',name,cursor,items:(keys||[]).map(key=>({key}))}]
  })]));
}

export async function guideOverview(db,user,scope){
  if(!scope.classes.length)return {classes:[],memberships:[]};
  const [pending,manual,desks]=await Promise.allSettled([
    pendingByClass(db,user,scope),
    correctionQueue(db,user,scope,new URLSearchParams('summary=1'),{byClass:true}),
    lectures(db,user,scope)
  ]);
  const classes=scope.classes.map(({id})=>{
    const rows=pending.value?.get(id);
    return {id,reviews:rows?.length??null,requests:rows?.filter(s=>s.requested).length??null,
      corrections:manual.value?(manual.value[id]||0):null,
      lecture:desks.value?(desks.value.get(deskId(user.id,id))||{count:0,position:0}):null};
  });
  // Count unique people across an arbitrary combination of non-archived classes.
  const ids=new Set(classes.map(c=>c.id)),groups=new Map();
  for(const s of scope.students){
    const key=JSON.stringify(s.classIds.filter(id=>ids.has(id)).sort());
    groups.set(key,(groups.get(key)||0)+1);
  }
  return {classes,memberships:Array.from(groups,([key,count])=>({ids:JSON.parse(key),count}))};
}
