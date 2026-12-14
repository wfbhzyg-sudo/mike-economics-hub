import test from 'node:test';
import assert from 'node:assert/strict';
import {changeDeadlines,deadlineRoster} from '../homework-server/individual-deadlines.mjs';
import {attemptRules} from '../homework-server/mcq-model.mjs';
import {correctionIntakeFor,correctionDeadlineFor,requireCorrectionSubmissionsOpen} from '../homework-server/correction-intake.mjs';
import {assignmentState} from '../homework/learning-model.js';
import {mistakeRows} from '../homework-server/learning.mjs';
import {weekFrom} from '../homework/individual-deadlines.js';
import {createStore} from '../homework-server/store.mjs';

const old='2025-01-05T15:59:59.999Z',later='2090-01-08T15:59:59.999Z';
const classes=[{id:'bookself-class:a',name:'A'},{id:'b',name:'B'}];
const students=['one','two','outside'].map((id,i)=>({id,name:'同名测试',classIds:[i===2?'b':'a']}));
function fixture(patch={}){
  const user={id:'owner',role:'teacher'};
  const a={id:'paper',type:'assignment',teacherId:user.id,version:3,published:true,format:'mcq',classIds:['bookself-class:a'],
    dueAt:'2025-01-03T00:00:00Z',allowLate:true,lateUntil:old,correctionDueAt:old,allowResubmit:false,...patch};
  const logs=[];
  const db={tx:fn=>fn({}),put:async(k,d)=>logs.push([k,d]),audit:async(...v)=>logs.push(v)};
  const list=()=>deadlineRoster(a,students,classes).students;
  const save=(changes,studentId='one',revision=list().find(x=>x.id===studentId)?.revision,actor=user)=>
    changeDeadlines({db,user:actor,id:a.id,students,classes,requireAssignment:async()=>a,input:{studentId,changes,revision}});
  return {a,logs,list,save};
}
test('late window from the actual Sunday in Shanghai, including on Monday',()=>{
  const monday=Date.parse('2026-12-14T03:00Z');
  assert.equal(weekFrom('2026-12-13T15:59:59.999Z',monday),'2026-12-20T23:59');
  assert.equal(weekFrom(old,monday),'2026-12-21T11:00');
});
test('extend both windows for just one assigned student, revoke separately and preserve draft, score and timing',async()=>{
  const prior=[{studentId:'one',dueAt:'2025-01-04T10:00:00Z'},{studentId:'two',correctionIntake:null,timeLimitMinutes:40}];
  const {a,save,logs}=fixture({accommodations:structuredClone(prior)});
  const peer=attemptRules(a,'two');
  await save({extraLateUntil:later,extraCorrectionUntil:later});
  assert.equal(logs.length,3);
  const one=attemptRules(a,'one');
  assert.equal(one.dueAt,prior[0].dueAt);
  assert.equal(one.lateUntil,later);
  assert.equal(assignmentState(one,[],Date.parse(later)).canSubmit,true);
  assert.equal(assignmentState(one,[],Date.parse(later)+1).canSubmit,false);
  assert.equal(assignmentState(one,[{assignmentId:'paper',status:'published'}]).canSubmit,false);
  assert.equal(assignmentState(peer,[]).canSubmit,false);
  assert.equal(attemptRules(a,'two').lateUntil,old);
  const subs=students.slice(0,2).map(({id})=>({id,studentId:id,assignmentId:a.id,status:'published',publishedGrade:{questions:[{id:'1',score:0,maxPoints:1}]}}));
  const rows=mistakeRows(subs,[a]);
  for(const r of rows)assert.equal(r.correctionDueAt,r.studentId==='one'?later:old);
  requireCorrectionSubmissionsOpen(correctionDeadlineFor(a,'one'));
  assert.throws(()=>requireCorrectionSubmissionsOpen(correctionDeadlineFor(a,'two')),e=>e.status===423);
  await save({extraLateUntil:null});
  assert.equal(attemptRules(a,'one').lateUntil,old);
  assert.equal(correctionDeadlineFor(a,'one'),later);
  await save({extraCorrectionUntil:null});
  assert.deepEqual(a.accommodations,prior);
  assert.equal(a.version,3);
});
test('unassigned, individually excluded, deleted, stale and malformed changes never write',async()=>{
  const {a,list,save,logs}=fixture({individualRecipients:{a:['one']}});
  assert.deepEqual(list().map(s=>s.id),['one']);
  for(const id of ['two','outside'])await assert.rejects(save({extraLateUntil:later},id,'bad'),e=>e.status===403);
  for(const u of [{role:'teacher',id:'other'},{role:'student',id:'one'}])
    await assert.rejects(save({extraLateUntil:later},'one','bad',u),e=>e.status===403);
  for(const b of [{},{allowLate:true},{extraLateUntil:old},{extraLateUntil:'2099-02-31T01:00:00.000Z'},{extraCorrectionUntil:null}])
    await assert.rejects(save(b));
  const revision=list()[0].revision;
  a.lateUntil='2095-05-02T00:00:00Z';
  await assert.rejects(save({extraLateUntil:later},'one',revision),e=>e.status===409);
  await assert.rejects(save({extraLateUntil:later,extraCorrectionUntil:later}));
  a.deletedAt=old;
  await assert.rejects(save({extraLateUntil:later},'one',revision));
  assert.equal(logs.length,0);
});
test('honor existing individual and later class deadlines without changing exam clocks or closing unlimited work',async()=>{
  const f=fixture({accommodations:[{studentId:'one',lateUntil:later}]});
  assert.equal(f.list()[0].rules.extraLateUntil.value,later);
  await f.save({extraLateUntil:null});
  assert.equal(attemptRules(f.a,'one').lateUntil,old);
  await f.save({extraLateUntil:later,extraCorrectionUntil:later});
  f.a.lateUntil=f.a.correctionDueAt='2095-01-01T00:00:00.000Z';
  assert.equal(attemptRules(f.a,'one').lateUntil,f.a.lateUntil);
  assert.equal(correctionDeadlineFor(f.a,'one'),f.a.correctionDueAt);
  f.a.correctionDueAt=f.a.lateUntil=null;
  assert.equal(attemptRules(f.a,'one').lateUntil,null);
  assert.equal(correctionDeadlineFor(f.a,'one'),null);
  for(const opts of [{assessmentMode:'exam'},{timeLimitMinutes:15},{offline:true},{lateUntil:null}]){
    await assert.rejects(fixture(opts).save({extraLateUntil:later}));
  }
  const closed=fixture({allowLate:false,lateUntil:null});
  await closed.save({extraLateUntil:later});
  assert.equal(attemptRules(closed.a,'one').allowLate,true);
  assert.equal(attemptRules(closed.a,'two').allowLate,false);
});
test('older individual windows cannot shorten subsequent class extensions or reopen a timer',async()=>{
  const {a,save}=fixture({accommodations:[{studentId:'one',lateUntil:later,timeLimitMinutes:null}]});
  a.lateUntil='2095-01-01T00:00:00.000Z';
  assert.equal(attemptRules(a,'one').lateUntil,a.lateUntil);
  a.lateUntil=null;
  assert.equal(attemptRules(a,'one').lateUntil,null);
  a.lateUntil=old;
  a.timeLimitMinutes=45;
  await assert.rejects(save({extraLateUntil:'2095-02-01T00:00:00.000Z'}));
});
test('returned-only exception expires and can be withdrawn without revoking a legacy exception',async()=>{
  const {a,save}=fixture({correctionDueAt:null,correctionIntake:'returned-only',accommodations:[{studentId:'two',correctionIntake:null}]});
  await save({extraCorrectionUntil:later});
  assert.equal(correctionIntakeFor(a,'one'),null);
  assert.equal(correctionIntakeFor(a,'outside'),'returned-only');
  assert.equal(correctionDeadlineFor(a,'one'),later);
  a.accommodations.find(p=>p.studentId==='one').extraCorrectionUntil=old;
  assert.equal(correctionIntakeFor(a,'one'),'returned-only');
  assert.equal(correctionDeadlineFor(a,'one'),null);
  await save({extraCorrectionUntil:null});
  assert.equal(correctionIntakeFor(a,'two'),null);
});
const url=process.env.TEST_DATABASE_URL;
test('paper correction book projects owner-specific deadlines only',{skip:!url},async()=>{
  const u=new URL(url);
  assert(u.pathname.endsWith('_test')||u.searchParams.get('host')?.startsWith('/tmp/mike-hw-qa-'),'Use an isolated test database');
  const schema='personal_limits_'+Date.now()+'_'+process.pid;
  const db=createStore(url,schema);
  try{
    await db.init();
    const {a,save}=fixture();
    await save({extraCorrectionUntil:later});
    await db.put('assignment',a);
    for(const id of ['one','two']){
      const p=(await db.correctionPolicies([a.id],id)).get(a.id);
      assert.equal(p.deadline,id==='one'?later:old);
      assert.equal(p.accommodations,undefined);
    }
  }finally{await db.query('DROP SCHEMA '+schema+' CASCADE');await db.pool.end();}
});
