import test from 'node:test';
import assert from 'node:assert/strict';
import {snapshot,acceptAnswer} from '../homework-server/live.mjs';
import {questionData} from '../homework-server/live-materials.mjs';

function fixture(){
 const paper={id:'q',kind:'work',...questionData({type:'choice',options:['A','B'],questionImages:['a','b'],correctOptions:['B'],criteria:'private',explanation:'private'})};
 const members=Array.from({length:6},(_,i)=>({id:'s'+i,seat:i+1,name:'private'}));
 return {type:'live-session',screen:'private',remote:'private',teacherId:'private',members,until:Date.now()+10000,
  prepared:paper,phase:'open',round:{id:'one',paper,deadline:1000,answers:{},audience:members.slice(0,5).map(m=>m.id)}};
}
test('课堂题面按原顺序保留共用材料，无答案或多选不可自动判分',()=>{
 const paper=fixture().round.paper;
 assert.deepEqual(paper.images,['a','b']);
 assert.equal(paper.question.parts,2);
 assert.equal(paper.correct,'B');
 for(const key of [[],['A','B'],['D']])assert.equal(questionData({type:'choice',questionImages:['x'],options:['A','B'],correctOptions:key}).correct,null);
 assert.equal(questionData({type:'choice',status:'draft',answer:'B',questionImages:['x']},true).correct,null);
});
test('同一轮重复提交幂等，迟到、重复改选、旧轮次和超时提交不覆盖回答',()=>{
 const r=fixture(),answer=(id,choice='A',round='one',now=900)=>acceptAnswer(r,{id},{choice,round},now);
 assert.ok(answer('s0'));const receipt=r.round.answers.s0;
 assert.equal(answer('s0','A','one',1001),false);
 assert.throws(()=>answer('s5'));assert.throws(()=>answer('s0','B'));assert.throws(()=>answer('s1','A','another'));assert.throws(()=>answer('s1','A','one',1000));
 assert.deepEqual(r.round.answers,{s0:receipt});
});
test('课堂大屏与学生只收到公用题面，未收题不泄露答案及人数分布',()=>{
 const r=fixture();
 for(const m of r.members.slice(0,4))acceptAnswer(r,m,{choice:'B',round:'one'},999);
 for(const role of ['student','board']){
  const s=snapshot(r,role,'s4');
  assert.equal(s.correct,undefined);assert.equal(s.receipt,undefined);assert.equal(s.counts,undefined);assert.equal(s.prepared,undefined);
  assert.ok(!JSON.stringify(s).includes('private'));
 }
 assert.equal(snapshot(r,'teacher','t','x').control,false);
 assert.equal(snapshot(r,'teacher','t','private').control,true);
 assert.equal(snapshot(r,'student','s2').receipt.choice,'B');
 r.phase='distribution';assert.equal(snapshot(r,'board').counts,undefined);
 r.phase='open';acceptAnswer(r,r.members[4],{choice:'A',round:'one'},990);
 assert.equal(snapshot(r,'board').counts,undefined);
 r.phase='distribution';assert.equal(snapshot(r,'board').counts[1].count,4);assert.equal(snapshot(r,'board').correct,undefined);
 r.phase='revealed';assert.equal(snapshot(r,'student','s0').correct,'B');
 r.ended=1;assert.equal(snapshot(r,'board').content,undefined);
});

test('私人备课、材料标题、班级游标和评分不进入大屏或学生题面',()=>{
 const r=fixture();
 r.position={...r.round.paper,caption:'private'};
 r.preview=r.position;r.last={info:'private'};r.round=null;r.phase='review';
 for(const role of ['board','student']){
   const value=snapshot(r,role,'s2');
   assert(!value.preview&&!value.last&&!value.correct);
   assert(!JSON.stringify(value).includes('private'));
 }
 assert.equal(snapshot(r,'teacher','t').content.caption,'private');
});
test('闭卷模考或计时测验阻止入课，普通练习与已交测验不影响入课',async()=>{
 const {classroomExamLocked}=await import('../homework-server/live.mjs');
 const user={role:'student',id:'s1'};
 const scope={personalPractice:false};
 const db={activeMockScopes:async()=>[scope],query:async()=>({rows:[]})};
 assert.equal(await classroomExamLocked(db,user),true);
 assert.equal(await classroomExamLocked(db,{role:'teacher'}),false);
 scope.personalPractice=true;
 assert.equal(await classroomExamLocked(db,user),false);
 const work={id:'a',version:1,timeLimitMinutes:10};
 db.query=async()=>({rows:[{id:'a',version:1,start:new Date().toISOString()}]});
 db.getMany=async()=>[work];
 assert.equal(await classroomExamLocked(db,user),true);
 work.deletedAt='now';assert.equal(await classroomExamLocked(db,user),false);
});
