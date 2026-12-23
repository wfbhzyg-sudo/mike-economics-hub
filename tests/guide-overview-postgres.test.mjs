import test from 'node:test';
import assert from 'node:assert/strict';
import {createStore} from '../homework-server/store.mjs';
import {guideOverview,guideReviews} from '../homework-server/guide-overview.mjs';
import {correctionQueue} from '../homework-server/correction-desk.mjs';
import {deskId} from '../homework-server/lecture-desk.mjs';

const url=process.env.TEST_DATABASE_URL;
test('class queues use captured audience, latest attempts and all correction pages',{skip:!url},async()=>{
  assert(new URL(url).searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'));
  const db=createStore(url,'guide_'+process.pid+'_'+Date.now());
  const user={id:'owner'},cls=id=>({id,name:id,course:'micro'});
  const scope={classes:[cls('A'),cls('B')],students:[
    {id:'s',name:'Student',classIds:['B']},{id:'t',name:'Other',classIds:['A','B']}
  ]};
  const work={id:'paper',teacherId:user.id,classIds:['bookself-class:A','B'],published:true,title:'Quiz'};
  const sub={id:'s1',studentId:'s',status:'needs_review',assignmentId:'paper',classIds:['A'],submittedAt:'2026-05-01'};
  try{
    await db.init();
    await db.put('assignment',work);
    await db.put('submission',sub);
    await db.put('submission',{...sub,id:'s2',studentId:'t',classIds:['A','B'],status:'published',reviewRequests:[{status:'open'}]});
    await db.put('submission',{...sub,id:'private',status:'draft',submittedAt:'2026-05-02',studentName:'secret'});
    await db.put('lecture-desk',{id:deskId(user.id,'B'),active:'l',lists:[{id:'l',name:'Topic',cursor:'k',items:[{key:'j'},{key:'auto',studentAdded:true,requestCount:2,title:'Q',original:'Q'},{key:'k'}]}]});
    const view=()=>guideOverview(db,user,scope);
    const first=await view();
    for(const row of first.classes){
      assert(row.attention);
      assert.deepEqual(row.grades,[]);
      assert.equal(row.active,1);
      assert.equal(row.weeklyAttempts,0);
      assert.equal(row.rounds,0);
      assert.equal(row.passRate,null);
    }
    assert.deepEqual(first.classes.map(c=>c.reviews),[2,1]);
    assert.equal(first.classes[1].lecture.position,2);
    assert.equal(first.classes[1].lecture.count,2);
    assert.equal(first.classes[0].requests,1);
    assert.equal((await guideReviews(db,user,null)).submissions.length,2);
    assert.equal(first.memberships.reduce((n,m)=>n+m.count,0),2);
    assert.equal(JSON.stringify(first).includes('secret'),false);
    assert.equal((await guideReviews(db,user,scope,'A')).submissions.length,2);
    await assert.rejects(guideReviews(db,user,scope,'X'),e=>e.status===403);
    assert.deepEqual((await guideOverview(db,{id:'foreign'},scope)).classes.map(c=>c.reviews),[0,0]);
    await db.put('assignment',{...work,individualRecipients:{A:['s']}});
    assert.deepEqual((await view()).classes.map(c=>c.reviews),[1,1]);
    await db.put('submission',{...sub,id:'latest',status:'published',submittedAt:'2026-05-03'});
    assert.deepEqual((await view()).classes.map(c=>c.reviews),[0,1]);
    for(let i=0;i<36;i++){
      const studentId=i<31?'s':'t',submissionId=i<31?'latest':'s2',questionId='q'+i,noteKey='note'+i;
      await db.put('mistake-note',{id:noteKey,assignmentId:'paper',studentId,questionId,corrections:[{id:'round',submissionId,text:'Reason'}]});
      await db.put('correction-review',{id:'r'+i,assignmentId:'paper',studentId,submissionId,questionId,noteKey,correctionId:'round',status:'manual'});
    }
    const page=await correctionQueue(db,user,scope,new URLSearchParams('class=A'));
    assert.equal(page.items.length,30);
    const final=await view();
    assert.deepEqual(final.classes.map(c=>c.corrections),[36,5]);
    assert.equal(page.total,final.classes[0].corrections);
    const now=Date.now(),at=new Date(now-3600000).toISOString();
    for(let i=0;i<10;i++){
      await db.put('correction-review',{id:'r'+i,assignmentId:'paper',studentId:'s',submissionId:'latest',
        questionId:'q'+i,noteKey:'note'+i,correctionId:'round',status:i<8?'passed':'revise',finishedAt:at});
    }
    await db.put('correction-review-event',{id:'event',reviewId:'r0',assignmentId:'paper',studentId:'s',correctionId:'round',status:'revise',at:new Date(now-7200000).toISOString()});
    const mock={id:'m',studentId:'t',classIds:['B'],course:'micro',status:'submitted',result:{questions:[{}]},submittedAt:at};
    for(const m of [mock,{...mock,id:'replacement',replacesAttemptId:'m'},{...mock,id:'other',course:'macro'}])await db.put('self-practice-attempt',m);
    const graded={...sub,id:'grade',studentId:'t',classIds:['B'],submittedAt:at,status:'published',publishedGrade:{total:7,maxPoints:10,publishedAt:at}};
    await db.put('submission',graded);
    await db.put('submission',{...graded,id:'pending',status:'needs_review',submittedAt:new Date(now).toISOString(),publishedGrade:null});
    const [a,b]=(await view()).classes;
    assert.equal(a.rounds,10);assert.equal(a.passRate,80);assert.equal(b.passRate,null);
    assert.equal(a.weeklyAttempts,0);assert.equal(b.weeklyAttempts,1);
    assert.deepEqual(b.grades,[70]);assert.deepEqual(a.grades,[]);
    const {classAttention}=await import('../homework-server/class-attention.mjs');
    for(const row of [a,b])assert.equal(row.attention.total,(await classAttention(db,user,scope,row.id)).total);
    const broken={table:db.table,query:(sql,args)=>sql.includes('WITH decisions')?Promise.reject(Error('offline')):db.query(sql,args)};
    const value=await guideOverview(broken,user,scope);
    assert.equal(value.classes[0].rounds,undefined);
    assert.equal(value.classes[0].corrections,a.corrections);
  }finally{await db.pool.end();}
});
