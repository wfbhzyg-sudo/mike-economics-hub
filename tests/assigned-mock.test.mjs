import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore} from '../homework-server/store.mjs';
import {createSelfPractice} from '../homework-server/self-practice.mjs';
import {mockDeadline} from '../homework-server/mock-tasks.mjs';
import {personalPaper,personalEvidence} from '../homework-server/personal-paper.mjs';

const topics=['1.1','1.2','1.3'];
const pool=Array.from({length:45},(_,i)=>({id:'q'+i,source:'demo',number:i+1,topic:topics[i%3],unitId:'micro-unit-1',version:1,type:'choice',status:'ready',options:['A','B'],answer:'A',questionImages:['image']}));
test('balanced practice reserves original mistakes, unseen transfer and other topics',()=>{
  const evidence=pool.filter((q,i)=>q.topic==='1.1'&&i<12).map(q=>({id:q.id,version:'1',stamp:'2025-01-01',correct:false}));
  const drawn=personalPaper(pool,topics,20,'balanced',evidence);
  assert.equal(new Set(drawn.map(q=>q.id)).size,20);
  assert.equal(drawn.filter(q=>evidence.some(e=>e.id===q.id)).length,4);
  assert.equal(drawn.filter(q=>q.topic==='1.1').length,14);
  assert.equal(new Set(personalPaper(pool,topics,20,'review',[]).map(q=>q.topic)).size,3);
});
test('opening with only ten minutes left follows the selected close policy',()=>{
  const task={timeLimitMinutes:25,dueAt:'2026-12-04T13:00:00Z'},at=Date.parse('2026-12-04T12:50:00Z');
  assert.equal(mockDeadline({...task,deadlineRule:'hard'},at),'2026-12-04T13:00:00.000Z');
  assert.equal(mockDeadline({...task,deadlineRule:'latest'},at),'2026-12-04T13:15:00.000Z');
});
const url=process.env.CAPACITY_TEST_DATABASE_URL;
test('assigned exam publish, authorization, concurrent start, expiry and roster use local PostgreSQL',{skip:!url},async()=>{
  assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
  const db=createStore(url,'assigned_mock_'+process.pid+'_'+Date.now());
  const teacher={id:'teacher',role:'teacher'},classId='bookself-class:demo';
  const a={id:'alice',name:'Alice',role:'student',classIds:[classId]},b={...a,id:'bob',name:'Bob'},outsider={...a,id:'other',classIds:['another']};
  try{
    await db.init();const service=createSelfPractice({db});
    const call=async(user,route,method='GET',payload={})=>{
      let result;await service.handle({user,req:{url:'/api/homework/'+route},route:route.split('?')[0].split('/'),method,
        body:async()=>payload,json:(_,data)=>result=data,availableClasses:async()=>[{id:classId,name:'示例班'}],availableStudents:async()=>[a,b]});return result;
    };
    await db.put('library-unit',{id:'micro-unit-1',topics:topics.map(id=>({id})),title:'Unit 1'});
    await db.put('library-release',{id:'release',unitId:'micro-unit-1',classIds:[classId]});
    await db.put('file',{id:'image',mime:'image/png',purpose:'question'});
    for(const q of pool)await db.put('library-question',q);
    const path='self-practice/tasks',draft={clientId:'example-one',classId,course:'micro',title:'模拟考试',topicIds:[],mode:'common',level:'balanced',questionCount:20,timeLimitMinutes:25,deadlineRule:'latest',dueAt:new Date(Date.now()+600000).toISOString(),extensions:{alice:35}};
    await assert.rejects(call(a,path,'POST',draft),/仅教师/);
    await assert.rejects(call(teacher,path,'POST',{...draft,classId:'wrong'}),/教学班/);
    await assert.rejects(call(teacher,path,'POST',{...draft,topicIds:['unreleased']}),/未对该班开放/);
    await assert.rejects(call(teacher,path,'POST',{...draft,questionCount:60}),/45 题/);
    const {id}=await call(teacher,path,'POST',draft);assert.equal((await call(teacher,path,'POST',draft)).id,id);
    const task=path+'/'+id;
    assert.deepEqual((await call(teacher,path)).tasks[0].summary,{submitted:0,missing:2,published:0});
    const brief=await call(a,task);assert.equal(brief.task.timeLimitMinutes,35);assert(!JSON.stringify(brief).includes('questionImages'));assert.equal(brief.progress,null);
    assert.equal((await call(outsider,path)).tasks.length,0);
    await assert.rejects(call(outsider,task+'/open','POST'),/找不到/);
    await assert.rejects(call({...teacher,id:'otherteacher'},task),/找不到/);
    const [one,two]=await Promise.all([call(a,task+'/open','POST'),call(a,task+'/open','POST')]);
    assert.equal(one.attempt.id,two.attempt.id);
    const first=await service.get(a,one.attempt.id);const second=await service.get(b,(await call(b,task+'/open','POST')).attempt.id);
    assert.deepEqual(first.questions.map(q=>q.id),second.questions.map(q=>q.id));
    assert.equal(Date.parse(first.deadlineAt)-Date.parse(first.startedAt),35*60000);
    await service.saveAnswers(a,first.id,{revision:0,answers:{[first.questions[0].id]:'B'}});
    const rec=await db.get(first.id);await db.put('self-practice-attempt',{...rec,deadlineAt:new Date(Date.now()-1000).toISOString()});
    await service.sweep();const done=await service.get(a,first.id);assert.equal(done.status,'submitted');assert(done.result.autoSubmitted);assert.equal(done.answers[first.questions[0].id],'B');
    assert((await service.submit(a,first.id,{})).deduplicated);assert.equal((await db.list('self-practice-receipt')).length,1);
    assert.deepEqual((await call(teacher,path)).tasks[0].summary,{submitted:1,missing:1,published:1});
    const report=await call(teacher,task);assert.deepEqual(report.students.map(s=>s.progress.status),['submitted','active']);
    assert.equal((await call(a,path)).tasks[0].progress.status,'submitted');
    await db.put('submission',{id:'homework',studentId:'alice',status:'published',createdAt:'2025-01-01',choices:{local:'B'},rubricSnapshot:[{id:'local',libraryQuestionId:'q0',libraryVersion:1,correctOptions:['A']}]});
    const evidence=await personalEvidence(db,a.id,pool);assert(evidence.some(q=>q.id==='q0'&&!q.correct));
    assert.equal((await personalEvidence(db,b.id,pool)).length,0);
    const personal=await call(teacher,path,'POST',{...draft,clientId:'example-two',mode:'personal',deadlineRule:'hard'});
    const own=await call(a,path+'/'+personal.id+'/open','POST');assert.equal((await service.get(a,own.attempt.id)).deadlineAt,draft.dueAt);
    const closed=await db.get(personal.id);await db.put('assigned-mock',{...closed,dueAt:new Date(Date.now()-1000).toISOString()});
    await assert.rejects(call(b,path+'/'+personal.id+'/open','POST'),/可开卷时间/);
  }finally{await db.pool.end();}
});
