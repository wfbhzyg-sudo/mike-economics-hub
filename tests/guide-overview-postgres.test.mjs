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
    await db.put('lecture-desk',{id:deskId(user.id,'B'),active:'l',lists:[{id:'l',name:'Topic',cursor:'k',items:[{key:'j'},{key:'k'}]}]});
    const view=()=>guideOverview(db,user,scope);
    const first=await view();
    assert.deepEqual(first.classes.map(c=>c.reviews),[2,1]);
    assert.equal(first.classes[1].lecture.position,2);
    assert.equal(first.classes[0].requests,1);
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
  }finally{await db.pool.end();}
});
