import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore} from '../homework-server/store.mjs';
import {studentAgenda} from '../homework-server/desk-task.mjs';
import {classAttention} from '../homework-server/class-attention.mjs';
import {attemptIdFor} from '../homework-server/self-practice-model.mjs';

const url=process.env.TEST_DATABASE_URL;
test('class-scoped evidence and action fallbacks on PostgreSQL',{skip:!url},async()=>{
  assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
  const db=createStore(url,'next_step_'+process.pid+'_'+Date.now());
  await db.init();
  const now=Date.now(),at=offset=>new Date(now+offset*3600000).toISOString();
  const student={id:'s',name:'Student',role:'student',classIds:['A','B']},teacher={id:'owner',role:'teacher'};
  const classes=[{id:'A',course:'micro',name:'Micro'},{id:'B',course:'macro',name:'Macro'}],scope={classes,students:[student]};
  const agenda=async()=>(await studentAgenda(db,student,now,rows=>rows,classes)).tasks;
  const work={id:'paper',type:'assignment',teacherId:'owner',classIds:['A'],libraryCourse:'micro',title:'Micro paper',published:true,version:1,format:'mcq',rubric:[{id:'q',type:'choice',topic:'3.1',prompt:'Micro question',maxPoints:1}]};
  const sub={id:'s1',type:'submission',studentId:'s',assignmentId:'paper',status:'published',submittedAt:at(-24),classIds:['A'],rubricSnapshot:work.rubric,choices:{q:'B'},publishedGrade:{total:1,maxPoints:2,questions:[{id:'q',score:0,maxPoints:1}]}};
  try{
    await db.put('assignment',work);await db.put('submission',sub);
    assert.deepEqual((await agenda()).map(t=>t.target),['mistakes/paper/q']);
    const note={id:'note',type:'mistake-note',assignmentId:'paper',studentId:'s',questionId:'q',corrections:[{id:'round',submissionId:'s1',text:'Reasoning',createdAt:at(-1)}]};
    const review={id:'review',type:'correction-review',assignmentId:'paper',studentId:'s',submissionId:'s1',questionId:'q',noteKey:'note',correctionId:'round',status:'manual'};
    await db.put('mistake-note',note);await db.put('correction-review',review);
    assert.equal((await agenda()).length,0);
    assert.deepEqual((await classAttention(db,teacher,scope,'A',now)).items.map(x=>x.links[0].path),['corrections/student/s/A/note/round']);
    assert.equal((await classAttention(db,teacher,scope,'B',now)).items.length,0);
    await db.put('correction-review',{...review,status:'revise'});assert.equal((await agenda())[0].kind,'correction');
    await db.put('correction-review',{...review,status:'passed'});assert.equal((await agenda()).length,0);
    await db.put('assignment',{...work,id:'second',title:'Another paper'});
    await db.put('submission',{...sub,id:'s2',assignmentId:'second',submittedAt:at(-2)});
    assert.equal((await classAttention(db,teacher,scope,'A',now)).items.length,0,'same question reused across assignments');
    await db.put('submission',{...sub,id:'s2',assignmentId:'second',submittedAt:at(-2),rubricSnapshot:[{...work.rubric[0],prompt:'Different economics question'}]});
    assert.equal((await classAttention(db,teacher,scope,'A',now)).items[0].links.length,2);
    const homework={...work,assessmentCategory:'homework',correctionCredit:true,correctionDueAt:at(12)};
    const snapshot={students:[{id:student.id,classIds:['A']}]};
    for(let n=1;n<=3;n++){
      const d={...homework,id:'grade-'+n,dueAt:at(-180+n),recipients:snapshot};
      await db.put('assignment',d);
      await db.put('submission',{...sub,id:'grade-s'+n,assignmentId:d.id,submittedAt:at(-100+n),publishedGrade:{total:n===1?0:5,maxPoints:10,questions:[{id:'q',score:0,maxPoints:1}]}});
      await db.put('assignment',{...homework,id:'miss-'+n,recipients:snapshot,dueAt:at(-5+n)});
    }
    await db.put('assignment',{...homework,id:'offline',offline:true,dueAt:at(-1)});
    await db.put('assignment',{...homework,id:'future',dueAt:at(6)});
    await db.put('assignment',{...homework,id:'other-recipient',individualRecipients:{A:['other']},dueAt:at(-1)});
    // The two newer existing scores would interrupt the low streak. Scope them to exams.
    await db.put('assignment',{...work,assessmentCategory:'unit-test'});
    await db.put('assignment',{...work,id:'second',assessmentCategory:'unit-test'});
    const reasons=async()=>(await classAttention(db,teacher,scope,'A',now)).items[0].labels;
    let labels=await reasons();
    assert.deepEqual(labels.slice(0,3).map(l=>l.kind),['deadline','missing','low']);
    assert.equal(labels.find(l=>l.kind==='todo').links.length,3);
    assert.deepEqual(labels.find(l=>l.kind==='missing').links.map(l=>l.path),['miss-3','miss-2','miss-1'].map(id=>'work/overview/'+id+'/missing/A'));
    const paper={id:'book',studentId:'s',assignmentId:'grade-1',items:[{tag:'Q01',submissionId:'grade-s1',questionId:'q'}]};
    await db.put('correction-book',paper);
    await db.put('correction-page-map',{id:'upload',studentId:'s',bookId:'book',pages:[{mode:'answer',tag:'Q01'}]});
    labels=await reasons();
    assert.equal(labels.find(l=>l.kind==='deadline').links.length,2);
    assert(!labels.some(l=>l.kind==='todo'));
    await db.put('assignment',{...homework,id:'grade-3',correctionDueAt:at(-1)});
    const revision={...note,id:'grade-note',assignmentId:'grade-2',corrections:[{id:'returned',submissionId:'grade-s2',text:'Attempt',createdAt:at(-95)}]};
    await db.put('mistake-note',revision);
    await db.put('correction-review',{...review,id:'grade-review',noteKey:revision.id,correctionId:'returned',submissionId:'grade-s2',assignmentId:'grade-2',status:'revise',finishedAt:at(-90)});
    labels=await reasons();
    assert(labels.some(l=>l.kind==='revise'));
    await db.put('mistake-note',{...revision,corrections:[...revision.corrections,{id:'new-round',submissionId:'grade-s2',createdAt:at(-1),text:'Revised'}]});
    labels=await reasons();assert(!labels.some(l=>['deadline','revise'].includes(l.kind)));
    await db.put('submission',{...sub,id:'grade-s3',assignmentId:'grade-3',submittedAt:at(-97),publishedGrade:{total:6,maxPoints:10,questions:[]}});
    assert(!(await reasons()).some(l=>l.kind==='low'));
    const mock={id:'assigned',type:'assigned-mock',teacherId:'owner',classId:'B',course:'macro',title:'Assigned practice',questionCount:10,dueAt:at(5),timeLimitMinutes:20};
    await db.put('assigned-mock',mock);let first=(await agenda())[0];assert.equal(first.target,'mock-task/assigned');
    const attempt={id:attemptIdFor('s','assigned/assigned'),status:'active',studentId:'s',taskId:'assigned',index:7,answers:{q:'A'},deadlineAt:at(1)};
    await db.put('self-practice-attempt',attempt);first=(await agenda())[0];
    assert.equal(first.target,'self-practice/attempt/'+encodeURIComponent(attempt.id));assert.equal(first.answered,1);assert.equal(first.action,'继续第 8 题');
    await db.put('self-practice-attempt',{...attempt,status:'submitted'});assert(!(await agenda()).some(t=>t.kind==='mock'));
    await assert.rejects(classAttention(db,teacher,scope,'foreign',now));
  }finally{await db.pool.end();}
});
