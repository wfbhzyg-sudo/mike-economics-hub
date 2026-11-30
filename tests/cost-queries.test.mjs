import test from 'node:test';import assert from 'node:assert/strict';
import {createStore} from '../homework-server/store.mjs';
import {createSelfPractice} from '../homework-server/self-practice.mjs';
import {canReadReferencedFile} from '../homework-server/file-references.mjs';
import {studentCanAccessAssignment} from '../homework-server/assignment-audience.mjs';
import {paperOf} from '../homework-server/paper.mjs';
const url=process.env.CAPACITY_TEST_DATABASE_URL;
async function fixture(name,fn){assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'),'Isolated local DB only');const db=createStore(url,`${name}_${process.pid}_${Date.now()}`);try{await db.init();await fn(db);}finally{await db.pool.end();}}
const attempt=(id,studentId,extra={})=>({id,type:'self-practice-attempt',studentId,course:'micro',topicIds:['1.1'],questionCount:1,timerMode:'countdown',timeLimitMinutes:1,
 status:'active',createdAt:'2026-01-01T00:00:00.000Z',startedAt:'2026-01-01T00:00:00.000Z',deadlineAt:'2026-01-01T00:01:00.000Z',revision:1,questions:[{id:'q',type:'choice',prompt:'A synthetic question',topic:'1.1',answer:'A',options:['A','B'],maxPoints:1,questionImages:['crop']}],answers:{q:'A'},...extra});
test('PostgreSQL returns bounded due IDs and private student summaries without historical paper bodies',{skip:!url},()=>fixture('cost_query_test',async db=>{
 for(let i=0;i<45;i++)await db.put('self-practice-attempt',attempt('history-'+String(i).padStart(3,'0'),'student-a',{status:'submitted',createdAt:new Date(Date.UTC(2026,0,i+1)).toISOString(),questions:[{prompt:'private'.repeat(20000)}],result:{total:1,maxPoints:1,percent:100,questions:[{correctOption:'A',prompt:'answer secret'}]}}));
 await db.put('self-practice-attempt',attempt('due','student-b'));
 for(const [id,extra] of [['future',{deadlineAt:'2099-01-01T00:00:00.000Z'}],['untimed',{deadlineAt:null,timerMode:'countup'}],['bad',{deadlineAt:'not-a-date'}],['bad-day',{deadlineAt:'2026-99-99T00:01:00Z'}],['created',{status:'created'}],['relative',{deadlineAt:'now'}]])await db.put('self-practice-attempt',attempt(id,'student-a',extra));
 assert.deepEqual(await db.overduePracticeIds('2026-11-30T00:00:00Z'),[{id:'due',studentId:'student-b'}]);
 assert.deepEqual(await db.overduePracticeIds('2026-11-30T00:00:00Z','due'),[]);
 const summaries=await db.practiceSummaries('student-a');assert.equal(summaries.length,30);assert(summaries.every(a=>!('questions' in a)&&!('answers' in a)&&!a.result?.questions));
 assert.equal(summaries[0].id,'history-044');assert(!JSON.stringify(summaries).includes('secret'));
 const absent=await db.practiceSummaries('unrelated');assert.deepEqual(absent,[]);
 assert.equal(await db.practiceReferencesFile('student-b','crop'),true);assert.equal(await db.practiceReferencesFile('unrelated','crop'),false);
}));

test('two sweepers plus a foreground read settle a classroom once and ignore untimed/future/history rows',{skip:!url},()=>fixture('cost_sweep_test',async db=>{
 for(let i=0;i<220;i++)await db.put('self-practice-attempt',attempt('due-'+String(i).padStart(3,'0'),'student-'+i));
 for(const [id,extra] of [['untimed',{deadlineAt:null}],['future',{deadlineAt:'2099-01-01T00:00:00Z'}],['history',{status:'submitted',result:{total:0}}]])await db.put('self-practice-attempt',attempt(id,'other',extra));
 const before=await db.get('untimed');const a=createSelfPractice({db}),b=createSelfPractice({db});
 // A full-kind read would fail this scenario immediately.
 const originalList=db.list;db.list=async kind=>{if(kind==='self-practice-attempt')throw Error('Full practice scan forbidden');return originalList(kind);};
 await Promise.all([a.sweep(),a.sweep(),b.sweep(),a.get({id:'student-0'},'due-000')]);
 const results=await db.query(`SELECT kind,count(*)::int n FROM ${db.table} WHERE kind IN ('self-practice-receipt','audit') GROUP BY kind`);
 assert.equal(results.rows.find(r=>r.kind==='self-practice-receipt').n,220);
 assert.equal((await db.query(`SELECT count(*)::int n FROM ${db.table} WHERE kind='audit' AND data->>'action'='self_practice_auto_submit'`)).rows[0].n,220);
 assert.deepEqual(await db.get('untimed'),before);assert.equal((await db.get('future')).status,'active');
 const ended=await db.get('due-000');assert.equal(ended.result.total,1);assert.equal(ended.submittedAt,'2026-01-01T00:01:00.000Z');
 await a.sweep();assert.equal((await db.query(`SELECT count(*)::int n FROM ${db.table} WHERE kind='self-practice-receipt'`)).rows[0].n,220);
}));

test('sweep bounds large backlogs and revisits a transient failure without starving later students',{skip:!url},()=>fixture('cost_backlog_test',async db=>{
 const items=Array.from({length:1030},(_,i)=>attempt('due-'+String(i).padStart(4,'0'),'student-'+i));
 await db.query(`INSERT INTO ${db.table}(id,kind,data) SELECT value->>'id','self-practice-attempt',value FROM jsonb_array_elements($1::jsonb)`,[JSON.stringify(items)]);
 const originalGet=db.get,originalTx=db.tx;let failOnce=true,inFlight=0,maxConcurrent=0;
 db.get=async(id,c)=>{if(id==='due-0000'&&failOnce){failOnce=false;throw Error('Transient synthetic read error');}return originalGet(id,c);};
 db.tx=async(fn,scope)=>{inFlight++;maxConcurrent=Math.max(maxConcurrent,inFlight);try{return await originalTx(fn,scope);}finally{inFlight--;}};
 const api=createSelfPractice({db});const count=async()=>Number((await db.query(`SELECT count(*) n FROM ${db.table} WHERE kind='self-practice-receipt'`)).rows[0].n);
 await api.sweep();assert((await count())<=999,'At most five pages per run');
 for(let i=0;i<12&&await count()<1030;i++)await api.sweep();
 assert.equal(await count(),1030);assert(maxConcurrent<=4);assert.equal((await db.get('due-0000')).status,'submitted');
}));

test('SQL file authorization preserves assignment, original paper, submission and correction scope',{skip:!url},()=>fixture('cost_files_test',async db=>{
 const assignments=[
  {id:'a',teacherId:'t1',published:true,classIds:['bookself-class:c1'],individualRecipients:{c1:['s1']},questionFiles:['old-paper'],publishedPaper:{questionFiles:['paper']},rubric:[{questionImages:['slice']}]},
  {id:'deleted',teacherId:'t1',published:true,deletedAt:'2026-01-01',classIds:['c1'],questionFiles:['withdrawn']},
  {id:'draft',teacherId:'t1',published:false,classIds:['c1'],questionFiles:['draft-paper']},
  {id:'other',teacherId:'t2',published:true,classIds:['c2'],questionFiles:['other-paper']},
 ];
 const submissions=[{id:'s',assignmentId:'deleted',studentId:'s1',files:['answer'],responses:{q:{files:['response']}},paperSnapshot:{questionFiles:['historical-paper']},rubricSnapshot:[{questionImages:['historical-slice']}]}];
 const notes=[{id:'n',assignmentId:'a',studentId:'s1',corrections:[{files:['correction']}]}];
 for(const a of assignments)await db.put('assignment',a);for(const s of submissions)await db.put('submission',s);for(const n of notes)await db.put('mistake-note',n);
 const users=[{id:'t1',role:'teacher'},{id:'t2',role:'teacher'},{id:'s1',role:'student',classIds:['c1']},{id:'s2',role:'student',classIds:['bookself-class:c1']},{id:'s3',role:'student',classIds:['c2']},{id:'s4',role:'student',classIds:[]}];
 const old=(file,user)=>{const slice=qs=>['question','library'].includes(file.purpose)&&qs?.some(q=>q.questionImages?.includes(file.id));
  if(assignments.some(a=>((paperOf(a).questionFiles||[]).includes(file.id)||slice(a.rubric))&&(user.role==='teacher'?a.teacherId===user.id:studentCanAccessAssignment(a,user))))return true;
  const attached=s=>file.purpose==='submission'&&(s.files?.includes(file.id)||Object.values(s.responses||{}).some(r=>r.files?.includes(file.id)));
  if(submissions.some(s=>(s.studentId===user.id||user.role==='teacher'&&assignments.find(a=>a.id===s.assignmentId)?.teacherId===user.id)&&(attached(s)||s.paperSnapshot?.questionFiles?.includes(file.id)||slice(s.rubricSnapshot))))return true;
  return user.role==='teacher'&&notes.some(n=>n.corrections?.some(c=>c.files?.includes(file.id))&&assignments.find(a=>a.id===n.assignmentId)?.teacherId===user.id);
 };
 for(const id of ['paper','old-paper','slice','withdrawn','draft-paper','other-paper','answer','response','historical-paper','historical-slice','correction','unrelated'])
  for(const purpose of ['question','library','submission','answer'])for(const user of users){const file={id,purpose};assert.equal(await canReadReferencedFile(db,file,user),Boolean(old(file,user)),`${id}/${purpose}/${user.id}`);}
}));
