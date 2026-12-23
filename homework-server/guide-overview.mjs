import {guideAttention} from './class-attention.mjs';
import {gradeTrends,workCounts,passRates,mockCounts} from './guide-metrics.mjs';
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
      s.data->>'studentId' AS student,coalesce(s.data->>'studentName',u.data->>'name') AS name,
      s.data->>'submittedAt' AS "submittedAt",s.data->'classIds' AS snapshot,
      a.data->>'title' AS "assignmentTitle",a.data->>'course' AS "assignmentCourse",
      a.data->'classIds' AS classes,a.data->'individualRecipients' AS targets,recipient.ids AS captured
    FROM pending p JOIN ${table} s ON s.id=p.id
    JOIN ${table} a ON a.id=s.data->>'assignmentId'
    LEFT JOIN ${table} u ON u.kind='user' AND u.id=s.data->>'studentId'
    LEFT JOIN LATERAL (SELECT v->'classIds' ids FROM jsonb_array_elements(a.data->'recipients'->'students') r(v)
      WHERE v->>'id'=s.data->>'studentId' LIMIT 1) recipient ON true
    WHERE p.requested OR p.status='needs_review'
    ORDER BY s.data->>'submittedAt' DESC NULLS LAST,s.id`,[user.id]);
  if(!scope)return rows.map(({id,assignmentId,assignmentTitle,assignmentCourse,submittedAt,name,status,requested})=>({
    id,assignmentId,assignmentTitle,assignmentCourse,submittedAt,studentName:name||'学生',status,requested
  }));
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
  if(!scope)return {submissions:await pendingByClass(db,user,null)};
  const cls=scope.classes.find(c=>c.id===id);
  assert(cls,'无权访问该班级',403);
  return {className:cls.name,submissions:(await pendingByClass(db,user,scope)).get(id)};
}

async function lectures(db,user,scope){
  const keys=scope.classes.map(c=>deskId(user.id,c.id));
  const {rows}=await db.query(`SELECT d.id,l->>'name' AS name,l->>'cursor' AS cursor,
    (SELECT jsonb_agg(item->>'key' ORDER BY ord) FROM jsonb_array_elements(l->'items') WITH ORDINALITY q(item,ord)
      WHERE NOT (item @> '{"studentAdded":true}' AND item ? 'requestCount' AND coalesce(item->>'note','')=''
        AND item->>'title' IS NOT DISTINCT FROM item->>'original')) AS keys
    FROM ${db.table} d CROSS JOIN LATERAL jsonb_array_elements(d.data->'lists') lists(l)
    WHERE d.kind='lecture-desk' AND d.id=ANY($1::text[]) AND l->>'id'=d.data->>'active'`,[keys]);
  return new Map(rows.map(({id,name,cursor,keys})=>[id,lectureSummary({
    active:'list',lists:[{id:'list',name,cursor,items:(keys||[]).map(key=>({key}))}]
  })]));
}

export async function guideOverview(db,user,scope,selected='',now=Date.now()){
  if(!scope.classes.length)return {classes:[],memberships:[]};
  const queue=correctionQueue(db,user,scope,new URLSearchParams('summary=1'),{byClass:true});
  const [pending,manual,desks,attention,passes,grades,work,mocks]=await Promise.allSettled([
    pendingByClass(db,user,scope),queue,lectures(db,user,scope),
    guideAttention(db,user,scope,now,queue,selected||scope.classes[0].id),
    passRates(db,user,scope,now),gradeTrends(db,user,scope,now),
    workCounts(db,user,scope,now),mockCounts(db,scope,now)
  ]);
  const classes=scope.classes.map(({id})=>{
    const rows=pending.value?.get(id);
    return {id,reviews:rows?.length??null,requests:rows?.filter(s=>s.requested).length??null,
      corrections:manual.value?(manual.value.counts[id]||0):null,
      ...passes.value?.get(id),...grades.value?.get(id),...work.value?.get(id),
      weeklyAttempts:mocks.value?.get(id)??null,
      attention:attention.value?(attention.value.get(id)||{total:0,items:[]}):null,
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
