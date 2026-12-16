import test from 'node:test';
import assert from 'node:assert/strict';
import {buildReportAnalysis,personalizeReport,reportState,reportShareId,reportScope,homeroomState} from '../homework-server/student-report-analysis.mjs';
import {checkedComment} from '../homework-server/report-family-voice.mjs';
import {reportPanels} from '../homework-server/student-report-view.mjs';
import {readShare,manageShares} from '../homework-server/homeroom-share.mjs';
import {createStore} from '../homework-server/store.mjs';

const unit='macro-unit-4';
const report={at:'2026-12-16',name:'私有姓名',period:'本学期',classNames:['私有班级'],courses:[{
  course:'macro',label:'宏观',cells:[],chapters:{topics:[
    {unit,id:'4.5',count:6,earned:6,possible:6},
    {unit,id:'4.4',count:6,earned:2,possible:6,open:4}
  ]}}]};
const facts=buildReportAnalysis(report);
const family={used:['strength','attention','practice'],text:'孩子做货币市场的题很有把握。银行怎样创造存款这块还可以多练练。可以请孩子把一笔钱存进银行之后的过程画出来，边画边讲哪部分能贷出去，哪部分得留下。'};
const dbForTest=()=>{
  const data=new Map();
  return {get:async id=>data.get(id),put:async(kind,row)=>data.set(row.id,row)};
};
test('teacher and authorized homeroom reuse a validated comment only for the same student, teacher and evidence',async()=>{
  const db=dbForTest(),owner=reportShareId('teacher','student'),scope='class:all';
  let calls=0;
  const request=async(d,k,msgs)=>{
    calls++;
    const input=JSON.parse(msgs[1].content);
    assert.deepEqual(input.familyBrief,facts.brief);
    assert(!/私有|teacher|student|class:all|家庭姓名/.test(msgs[1].content));
    return {family};
  };
  await personalizeReport(db,null,scope,facts,request,{owner});
  const state=await reportState(db,scope,facts,owner);
  assert.equal(reportPanels(report,facts,state).opening,family.text);
  assert.equal(reportPanels(report,facts,{...state,openingText:'老师亲笔'}).opening,'老师亲笔');
  const query=new URLSearchParams({student:'student',period:'term'});
  const shared=await homeroomState(db,'teacher',query,facts,report);
  assert.equal(reportPanels(report,facts,shared,true).opening,family.text);
  await personalizeReport(db,null,reportScope('teacher',query),facts,request,{owner,familyOnly:true});
  assert.equal(calls,1);
  for(const other of [reportShareId('teacher','other'),reportShareId('other','student')])
    assert(!((await reportState(db,scope,facts,other)).familyText));
  const changed=buildReportAnalysis({...report,courses:[{...report.courses[0],chapters:{topics:[report.courses[0].chapters.topics[0]]}}]});
  assert(!(await reportState(db,scope,changed,owner)).familyText);
});

test('no model for a manual-only report, failures back off and an explicit retry can recover',async()=>{
  const db=dbForTest(),owner='manual',scope='qa';
  let calls=0;
  const broken=async()=>{calls++;throw Error('timeout')};
  await personalizeReport(db,null,scope,facts,broken,{owner,manual:true});
  assert.equal(calls,0);
  await assert.rejects(personalizeReport(db,null,scope,facts,broken,{owner}),/timeout/);
  await personalizeReport(db,null,scope,facts,broken,{owner});
  assert.equal(calls,1);
  assert.equal(reportPanels(report,facts,await reportState(db,scope,facts,owner)).opening,facts.opening);
  await personalizeReport(db,null,scope,facts,async()=>({family}),{owner,retry:true});
  assert.equal((await reportState(db,scope,facts,owner)).familyText,family.text);
});

test('reject invented evidence, grades, labels, markup, topic changes and unsupported claims',()=>{
  assert.equal(checkedComment(family,facts.brief),family.text);
  assert(!checkedComment({...family,used:['invented']},facts.brief));
  for(const text of ['成绩８５％','粗心','是班级第一名，排名靠前','<script>','考试稳拿高分','上课时常常走神','还没交作业','自主模考','进步很大','AI 建议']){
    assert(!checkedComment({...family,text:family.text+text},facts.brief),text);
  }
  assert(!checkedComment({...family,text:family.text.replace('货币市场','外汇市场')},facts.brief));
});

const url=process.env.TEST_DATABASE_URL;
test('share-first request uses only the approved brief, respects revocation even during inference and falls back offline',{skip:!url},async()=>{
  const db=createStore(url,'personal_voice_'+process.pid+'_'+Date.now());await db.init();
  const teacherId='t',room='r',roster=[{id:'s',name:'私有学生',classIds:['c']}],classes=[{id:'c',course:'macro',name:'私有班级'}];
  const shares={db,teacherId,availableStudents:async()=>roster,method:'POST',encrypt:s=>s,decrypt:s=>s};
  try{
    await db.put('student-homeroom',{id:'homeroom:s',studentId:'s',type:'student-homeroom',homeroom:room});
    await db.put('assignment',{id:'a',teacherId,type:'assignment',course:'macro',published:true,classIds:['c'],title:'私有作业',createdAt:'2026-12-10',dueAt:'2026-12-11',allowLate:false});
    const {key}=await manageShares({...shares,input:{action:'issue',room}});
    const view=request=>readShare({db,authorization:'Bearer '+key,input:{action:'report',student:'s',period:'all'},reportAccess:async()=>({roster,classes}),correctionReview:{reviews:async()=>[]},decrypt:s=>s,request});
    let input;
    const res=await view(async(d,k,msgs)=>{input=JSON.parse(msgs[1].content);throw Error('offline')});
    assert.deepEqual(Object.keys(input),['familyBrief']);assert(!JSON.stringify(input).includes('私有'));
    assert.match(res.html,/和老师核对/);assert.doesNotMatch(res.html,/<script/);
    const assignment=await db.get('a');
    await db.put('assignment',{...assignment,allowLate:true,lateUntil:'2099-01-01'});
    await assert.rejects(view(async()=>{
      await manageShares({...shares,input:{action:'revoke',room}});
      return {};
    }),/链接已失效/);
  }finally{await db.pool.end();}
});
