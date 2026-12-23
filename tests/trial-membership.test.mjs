import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import pg from 'pg';
import {createPortalAuth} from '../auth/portal.mjs';
import {audienceClasses} from '../homework/assignment-audience.js';
import {assignmentRoster,gradedWork} from '../homework-server/roster.mjs';
import {questionAccuracy} from '../homework-server/question-accuracy.mjs';
import {lectureStatistics} from '../homework-server/lecture-stats.mjs';
import {learningSummary} from '../homework-server/learning-routes.mjs';

test('test membership is class-wide only and never revives through historical grade snapshots',async()=>{
  const students=['trial','trial1','real'].map((id,i)=>({id,name:id,classIds:['c'],username:i===2?'trial-student':id}));
  const a={id:'work',published:true,classIds:['c'],recipients:{students},rubric:[]};
  const submissions=students.map(({id})=>({id:'s'+id,assignmentId:'work',status:'published',studentId:id,classIds:['c'],publishedGrade:{total:1,maxPoints:1,questions:[]}}));
  const work={assignments:[a],submissions};
  const roster=assignmentRoster(a,[],submissions,'trial');
  assert.equal(roster.counts.expected,2);
  assert.equal(roster.counts.published,2);
  assert.equal(gradedWork(work,'trial').assignments[0].recipients.students.length,2);
  assert.equal(gradedWork(work,null),work);
  assert.deepEqual(audienceClasses(a,students[0]),['c']);
  assert.deepEqual(audienceClasses({...a,individualRecipients:{c:['real']}},students[0]),[]);
  const result=await learningSummary({user:{role:'teacher'},url:new URL('http://localhost/learning'),
    db:{excludedStudentId:'trial',find:async()=>[],list:async()=>[]},accessibleWork:async()=>work,
    availableClasses:async()=>[],correctionReview:{reviews:async()=>[]},addHomerooms:async()=>{},
    publicAssignment:()=>({}),publicSubmission:()=>({})});
  for(const ids of [result.students.map(x=>x.id),result.submissions.map(x=>x.studentId),result.assignments[0].audience.students.map(x=>x.id)])
    assert.deepEqual(ids,['trial1','real']);
  assert.equal(a.recipients.students.length,3);
  assert.equal(submissions.length,3);
});

const url=process.env.TEST_DATABASE_URL;
test('anonymous first attempts and classroom distribution drop only the pinned test account',{skip:!url},async()=>{
  assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-')||new URL(url).pathname.endsWith('_test'));
  const client=new pg.Client({connectionString:url});
  await client.connect();
  try {
    await client.query('CREATE TEMP TABLE samples (id text,kind text,data jsonb)');
    const add=(id,kind,data)=>client.query('INSERT INTO samples VALUES ($1,$2,$3)',[id,kind,data]);
    const db={table:'samples',query:client.query.bind(client),excludedStudentId:'trial'};
    const question={id:'q',type:'choice',libraryQuestionId:'q',answer:'A'};
    await add('q','library-question',question);
    await add('a','assignment',{teacherId:'teacher',classIds:['c'],recipients:{students:[{id:'trial',classIds:['c']}]},rubric:[question]});
    for(const studentId of ['one','two','three','trial1','trial']){
      await add(studentId,'submission',{assignmentId:'a',studentId,status:'published',submittedAt:new Date().toISOString(),choices:{q:'A'},rubricSnapshot:[question],
        publishedGrade:{questions:[{id:'q',score:1,maxPoints:1}]}});
    }
    assert.equal((await questionAccuracy(db)).size,0);
    await add('mock','self-practice-attempt',{studentId:'five',status:'submitted',submittedAt:new Date().toISOString(),answers:{q:'B'},questions:[question]});
    const row=(await questionAccuracy({...db})).get('q');
    assert.deepEqual([row.total,row.correct],[5,4]);
    const stats=await lectureStatistics({db,teacherId:'teacher',classId:'c',studentIds:['one','trial1'],refs:[{source:'work',document:'a',version:1,question:'q'}]});
    assert.equal(Object.values(stats)[0].graded,2);
  } finally { await client.end(); }
});

// Create disposable schemas in a private database exclusively for this fixture.
const socket=process.env.TRIAL_QA_SOCKET;
test('managed and legacy classroom creation grant only the designated observer access',{skip:!socket},async()=>{
  assert.match(socket,/^\/tmp\/mike-hw-qa-[a-zA-Z0-9]+$/);
  const dbName='trial_'+randomUUID().replaceAll('-','');
  const base='postgres://postgres@localhost:56498/';
  const connect=name=>base+name+'?host='+socket;
  const admin=new pg.Client({connectionString:connect('postgres')});
  await admin.connect();
  await admin.query('CREATE DATABASE '+dbName);
  const client=new pg.Client({connectionString:connect(dbName)});
  const teacher=randomUUID(),student=randomUUID(),numbered=randomUUID();
  const env={IDENTITY_DATABASE_URL:connect(dbName),HOMEWORK_OWNER_UNIVERSAL_ID:teacher,
    PORTAL_ORIGIN:'http://localhost',CORE_PUBLIC_ORIGIN:'http://localhost',SSO_SIGNING_KEY:randomUUID()+randomUUID()};
  let auth;
  try {
    await client.connect();
    auth=await createPortalAuth(env);
    assert.equal(auth.excludedStudentId,null);
    await auth.close();auth=null;
    await client.query(`CREATE SCHEMA econquest; SET search_path=econquest;
      CREATE TABLE users(id uuid PRIMARY KEY,username text,role text,teacher_id uuid,class_ids uuid[],name text);
      CREATE TABLE classes(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),name text,teacher_id uuid,code text,created_at timestamptz);
      CREATE TABLE ap_legacy_course(class_id uuid,course text,term text);
      CREATE TABLE ap_courses(id text,name text,active boolean,curriculum jsonb,revision int);
      CREATE TABLE ap_classes(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),name text,course text,teacher_id uuid,term text);
      CREATE TABLE ap_enrollments(class_id uuid,student_id uuid);
      INSERT INTO ap_courses VALUES ('chemistry','Chem',true),('draft','Draft',false);`);
    await client.query("INSERT INTO users VALUES ($1,'owner','teacher',NULL),($2,'trial','student',$1),($3,'trial1','student',$1)",[teacher,student,numbered]);
    await client.query("INSERT INTO ap_classes(name,course,teacher_id) VALUES ('Older','chemistry',$1)",[teacher]);
    const schema=await readFile(new URL('../scripts/trial-membership.sql',import.meta.url),'utf8');
    await client.query(schema);
    await client.query(schema);
    await client.query('INSERT INTO portal_sso.trial_account(student_id,owner_id) VALUES ($1,$2)',[student,teacher]);
    auth=await createPortalAuth(env);
    assert.equal(auth.excludedStudentId,'bookself:'+student);
    const viewer={id:student,role:'student',username:'trial',teacher_id:teacher};
    assert.equal((await auth.classrooms(viewer)).length,0);
    await client.query("INSERT INTO classes(name,teacher_id) VALUES ('Macro',$1),('测试班',$1),('QA 01',$1)",[teacher]);
    await client.query("INSERT INTO ap_classes(name,course,teacher_id) VALUES ('Chem','chemistry',$1),('AP 演示班','chemistry',$1),('Draft','draft',$1)",[teacher]);
    assert.deepEqual((await auth.classrooms(viewer)).map(c=>c.name).sort(),['Chem','Macro']);
    assert.deepEqual(await auth.classrooms({...viewer,teacher_id:null}),[]);
    assert.deepEqual(await auth.classrooms({...viewer,id:numbered,username:'trial1'}),[]);
    await client.query("INSERT INTO ap_enrollments SELECT id,$1 FROM ap_classes WHERE name='Chem'",[numbered]);
    assert.deepEqual((await auth.students({role:'teacher',id:teacher})).map(s=>s.username),['trial1']);
    await client.query("DELETE FROM classes WHERE name='Macro'");
    assert.deepEqual((await auth.classrooms(viewer)).map(c=>c.name),['Chem']);
  } finally {
    await auth?.close();await client.end();
    await admin.query('DROP DATABASE '+dbName);await admin.end();
  }
});
