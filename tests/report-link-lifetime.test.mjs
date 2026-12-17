import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {manageShares,readShare} from '../homework-server/homeroom-share.mjs';
import {courseReports} from '../homework-server/course-reports.mjs';
import {reportLinkActive} from '../homework-server/report-link-lifetime.mjs';

function fixture(){
  const rows=new Map();
  const db={
    get:id=>rows.get(id),
    getMany:ids=>ids.map(id=>rows.get(id)).filter(Boolean),
    put:(kind,data)=>rows.set(data.id,data),
    remove:id=>rows.delete(id),
    tx:fn=>fn({}),
    find:(kind,where)=>[...rows.values()].filter(x=>x.type===kind&&x.teacherId===where.teacherId)
  };
  const students=['A','B'].map(id=>({id,name:id}));
  for(const {id} of students)db.put('student-homeroom',{type:'student-homeroom',id:'homeroom:'+id,studentId:id,homeroom:'room'+id});
  const manage=(permanent,input,teacherId='owner')=>manageShares({db,teacherId,availableStudents:async()=>students,
    method:input?'POST':'GET',permanent,input,encrypt:s=>Buffer.from(s).toString('hex'),decrypt:s=>Buffer.from(s,'hex').toString()});
  const view=(key,input={action:'roster'})=>readShare({db,authorization:'Bearer '+key,input,reportAccess:async()=>({roster:students})});
  return {db,manage,view};
}

test('long-term requires an explicit marker, never an absent or invalid expiry',()=>{
  for(const value of [null,{}, {expires:null}, {permanent:true}, {permanent:1,expires:null}, {expires:Date.now()-1}, {expires:0}, {permanent:true,expires:1}]){
    assert.equal(reportLinkActive(value),false);
  }
  assert.equal(reportLinkActive({permanent:true,expires:null}),true);
});

test('permanent links survive time and bulk copying, scoped to the current roster and revocable',async t=>{
  t.mock.timers.enable({apis:['Date'],now:Date.UTC(2026,11,17)});
  const {db,manage,view}=fixture();
  const batch=await manage(true,{action:'ensure-all'});
  assert.equal(batch.created,2);
  const [a,b]=batch.rooms;
  assert(batch.rooms.every(r=>r.permanent&&r.expires===null&&r.key));
  const other=await manage(false,{action:'issue',room:a.name,permanent:true,expires:null});
  assert.equal(other.permanent,false);
  assert.equal(other.expires,Date.now()+14*86400000);
  t.mock.timers.tick(3650*86400000);
  await assert.rejects(view(other.key),{status:403});
  assert.deepEqual((await view(b.key)).students.map(s=>s.id),['B']);
  assert.equal((await manage(true,{action:'ensure',room:b.name})).key,b.key);
  await assert.rejects(view(b.key,{action:'report',student:'A',period:'all'}),{status:403});
  db.remove('homeroom:B');
  assert.deepEqual((await view(b.key)).students,[]);
  assert.equal((await manage(true)).rooms[1].key,null);
  await manage(true,{action:'revoke',room:b.name});
  await assert.rejects(view(b.key),{status:403});
});

test('explicit conversion preserves both legacy and copyable credentials until replacement',async()=>{
  const {db,manage,view}=fixture();
  const {key}=await manage(false,{action:'issue',room:'roomA'});
  const id='homeroom-share:'+key.split('.')[0],grant=db.get(id);
  const legacy='b'.repeat(43),old=key.split('.')[0]+'.'+legacy;
  db.put(grant.type,{...grant,expires:1,managedHash:grant.secretHash,secretHash:createHash('sha256').update(legacy).digest('hex')});
  await assert.rejects(view(old),{status:403});
  db.put(grant.type,{...db.get(id),expires:null,permanent:true});
  const ready=await manage(true,{action:'ensure-all'});
  assert.equal(ready.rooms[0].key,key);
  assert.equal((await manage(true,{action:'ensure-all'})).created,0);
  for(const url of [old,key])assert.equal((await view(url)).room,'roomA');
  const replacement=await manage(true,{action:'issue',room:'roomA'});
  assert.equal(replacement.permanent,true);
  for(const url of [old,key])await assert.rejects(view(url),{status:403});
  assert.equal((await view(replacement.key)).room,'roomA');
  await manage(true,{action:'revoke',room:'roomA'});
  await assert.rejects(view(replacement.key),{status:403});
});

test('cross-course invitations require an active appointment and the right login even after conversion',async t=>{
  t.mock.timers.enable({apis:['Date'],now:Date.UTC(2026,11,17)});
  const {db}=fixture();
  let appointed=true;
  const request=async (name,action,invite)=>{
    const url=new URL('https://local.test/?room=R');
    if(invite)url.searchParams.set('invite',invite);
    let data;
    await courseReports({db,route:['course-reports',action],method:action==='room'?'GET':'POST',url,
      user:{role:'teacher',id:'bookself:'+name},auth:{signed:{username:name}},
      body:async()=>({room:'R',username:'adviser',permanent:true}),json:(_,d)=>{data=d;},
      externalAuth:{platformOwner:u=>u.username==='owner',roomAdviser:async()=>({id:'adviser',grant:'G',room:'R'}),
        adviserRooms:async()=>appointed?[{id:'R',grant:'G'}]:[],adviserStudents:async()=>[]}});
    return data;
  };
  const issue=async who=>new URL((await request(who,'invite')).path,'https://local.test/').searchParams.get('invite');
  const limited=await issue('adviser');
  t.mock.timers.tick(15*86400000);
  await assert.rejects(request('adviser','room',limited),{status:403});
  const link=await issue('owner');
  t.mock.timers.tick(365*86400000);
  assert.deepEqual((await request('adviser','room',link)).students,[]);
  await assert.rejects(request('other','room',link),{status:403});
  appointed=false;
  await assert.rejects(request('adviser','room',link),{status:403});
  appointed=true;
  await request('owner','revoke-invite');
  await assert.rejects(request('adviser','room',link),{status:403});
});
