import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {runCloudCycle} from '../scripts/school-gpa/cloud.mjs';
import {bonusFor} from '../scripts/school-gpa/correction-bonus.mjs';
import {origin} from '../scripts/school-gpa/grades.mjs';

export async function testBonus(db,put){
  for(let n=0;n<=22;n++)assert.equal(bonusFor(n),[1,5,9,14,18].filter(x=>n>=x).length);
  const teacherId='Bonus',classId='B',courseId='27';
  const rubric=Array.from({length:22},(_,i)=>({id:String(i+1),type:'choice',maxPoints:1}));
  const work={teacherId,classIds:[classId],published:true,version:1,rubric,dueAt:'2025-01-01T00:00:00Z'};
  await put('assignment',{...work,id:'part2',title:'Part 2'});
  await put('assignment',{...work,id:'part1',title:'Part 1'});
  await db.query("INSERT INTO homework.school_score_policy VALUES($1,now(),true)",[teacherId]);
  const plan={teacher:teacherId,classId,course:courseId,term:1,instructor:'teacher',type:8,source:'part2',sourceTitle:'Part 2',
    target:'part1',title:'Part 1',item:77,removed:78,version:1,questions:rubric.map(q=>q.id),members:[],enabled:true,nextAt:0};
  const item={course_offered_id:27,title:'Part 1',id:77,type_id:8,max_points:22,weight:1,etag:'start'};
  const ledger={types:[{id:8,name:'Homework'}],course_offered:{id:27,term_id:1,instructor_id:'teacher'},items:[item],rows:[]};
  for(const [index,base] of [22,null,0,0].entries()){
    const studentId='bonus'+index,schoolId='sch'+index,submissionId='absent'+index;
    await put('submission',{id:submissionId,teacherId,assignmentId:'part2',studentId,manualScoreEntry:true,status:'published',publishedGrade:{total:0}});
    const m={studentId,submissionId,base,paid:0};
    plan.members.push(m);
    if(index===3)continue;
    Object.assign(m,{schoolId,enrollment:index,nameHash:createHash('sha256').update(studentId).digest('hex')});
    await put('school-enrollment-link',{id:'bLink'+index,teacherId,studentId,classId,schoolOrigin:origin,
      schoolCourseId:courseId,schoolStudentId:schoolId,audience:'class'});
    ledger.rows.push({student_id:schoolId,student_name:studentId,enrollment_id:index,records:[{score_item_id:77,points:base}]});
  }
  for(const [assignmentId,intakeMode,id] of [['part1','new',77],['part2','history-held',78]]){
    const config={teacherId,classId,courseId,maximum:22,assignmentId,audience:'class',intakeMode};
    const state={config:{...config,title:id===77?'Part 1':'Part 2'},item:id};
    if(id===77)state.correctionBonus=plan;
    await db.query('INSERT INTO homework.school_score_sync(id,config,state) VALUES($1,$2,$3)',[assignmentId,config,state]);
  }
  let writes=0,drop=false;
  const api={verify:async()=>{},book:async()=>structuredClone(ledger),put:async(id,b)=>{
    assert.equal(id,77);assert.equal(item.etag,b.etag);writes++;item.etag+='x';
    for(const r of b.records)ledger.rows.find(s=>s.student_id===r.student_id).records[0].points=r.points;
    if(drop){drop=false;throw Error('response lost');}
  }};
  const run=async(force=false)=>{
    if(force)await db.query("UPDATE homework.school_score_sync SET state=jsonb_set(state,'{correctionBonus,nextAt}','0') WHERE id='part1'");
    await db.query('SET ROLE homework_app');
    try{await runCloudCycle(db,api,teacherId);}finally{await db.query('RESET ROLE');}
    const {rows:[r]}=await db.query("SELECT state->'correctionBonus' AS plan,result FROM homework.school_score_sync WHERE id='part1'");
    return r;
  };
  const pass=(index,n,extra={})=>put('correction-review',{id:'pass'+index+'-'+n,teacherId,assignmentId:'part2',
    submissionId:'absent'+index,studentId:'bonus'+index,questionId:String(n),status:'passed',practiceOnly:true,...extra});
  const initial=await run();
  assert.equal(initial.plan.last?.checked,4,JSON.stringify(initial.result));
  assert.equal(initial.plan.nextAt-initial.plan.last.at,21600000);
  await pass(0,1);await pass(0,1,{id:'duplicate'});await pass(0,2,{status:'manual'});await pass(0,3,{teacherId:'other'});
  await pass(0,4,{submissionId:'old'});await pass(0,23);await pass(1,1);await pass(2,1);await pass(3,1);
  ledger.rows[2].records[0].points=9;
  await run();assert.equal(writes,0);
  const first=await run(true);
  assert.equal(first.plan.last.conflicts,1);assert.equal(first.plan.last.unlinked,1);
  assert.equal(first.plan.last.passed,4);assert.equal(writes,1);
  const points=()=>ledger.rows.map(s=>s.records[0].points);
  assert.deepEqual(points(),[23,1,9]);
  for(let i=2;i<=18;i++)await pass(0,i);
  drop=true;
  assert.ok((await run(true)).plan.pending);
  assert.deepEqual(points(),[27,1,9]);
  const recovered=await run();
  assert.equal(recovered.plan.pending,undefined);assert.equal(recovered.plan.members[0].paid,5);
  await run(true);assert.equal(writes,2);
  await db.query("UPDATE homework.school_score_sync SET enabled=true WHERE id='part2'");
  assert.equal((await run(true)).result.status,'待核对');
  assert.equal(writes,2);
  console.log('Correction bonus: six-hour gate, held source, duplicate reviews, blanks, manual edits and lost response recovered.');
}
