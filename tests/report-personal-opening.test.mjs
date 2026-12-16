import test from 'node:test';
import assert from 'node:assert/strict';
import {stageOpening} from '../homework-server/student-report-opening.mjs';
import {buildReportAnalysis,personalizeReport} from '../homework-server/student-report-analysis.mjs';
import {renderStudentReport} from '../homework-server/student-report-view.mjs';
import {chaptersFor} from '../homework-server/report-progress.mjs';

const course='macro',unit='macro-unit-4';
function work(id,topic,scores,day){
  const questions=scores.map((score,i)=>({id:id+i,score,maxPoints:1}));
  const grade={questions,total:scores.reduce((n,x)=>n+x,0),maxPoints:questions.length};
  const effective={id:'s'+id,assignmentId:id,submittedAt:'2026-12-'+day+'T10:00:00Z',publishedGrade:grade,
    rubricSnapshot:questions.map(q=>({id:q.id,lessonTopic:topic,lessonUnit:unit}))};
  return {assignment:{id,course,title:'私有标题'},status:'graded',record:{grade,effective,attempts:[effective]}};
}
function report(cells,corrections=[],axes=[]){
  const topics=['4.4','4.5','4.7'].map(id=>({id}));
  const chapters=chaptersFor(course,cells,[{id:unit,topics}],new Map(),corrections);
  return {name:'私有姓名',classNames:['私有班级'],at:'2026-12-16',period:'本学期',courses:[{course,label:'宏观',cells,chapters,evidence:{axes}}]};
}
const intro=(...args)=>stageOpening(report(...args));

test('different work on the same skill leads to different explanations without names, raw scores or assignment titles',async()=>{
  const a=work('a','4.4',[0,1,0],'11'),b=work('b','4.5',[0,1,0],'11');
  const axes=[{skill:3,count:4,band:2,value:30,references:[]}];
  const p=intro([a],[],axes),q=intro([b],[],axes);
  assert.match(p,/存款.*银行/);assert.match(q,/货币市场.*现金/);
  assert.doesNotMatch(p+q,/私有|[0-9%％]|档|粗心|前因后果/);
  const r=report([a],[],axes),f=buildReportAnalysis(r);
  for(const readOnly of [false,true]){
    const page=await renderStudentReport(r,f,{}, {readOnly});
    assert(page.includes(p));
    const edited=await renderStudentReport(r,f,{openingText:'教师写的评语'}, {readOnly});
    assert(edited.includes('id="opening-text">教师写的评语</p>'));
  }
  const db={get:async()=>null,put:async()=>{}};
  await personalizeReport(db,null,'example',f,async(_db,_key,messages)=>{
    assert.doesNotMatch(messages[1].content,/私有|submissionId|assignmentId|questionId|rubricSnapshot|references/);
    assert.match(JSON.parse(messages[1].content).familyBrief.practice,/存款/);
    return {W:{ref:f.candidates.W[0].ref,advice:'回看错题。'}};
  });
});

test('correction state changes advice without calling a pending correction a success',()=>{
  const cells=[work('a','4.4',[0,1,0],'11')];
  const remarks=status=>['a0','a2'].map(questionId=>({questionId,submissionId:'sa',verification:{status}}));
  const waiting=intro(cells,remarks('queued')),passed=intro(cells,remarks('passed'));
  assert.match(waiting,/已经交了.*核对/);assert.doesNotMatch(waiting,/改过来|补交|重做/);
  assert.match(passed,/改过来.*换个问法/);assert.doesNotMatch(passed,/没改完|还在核对/);
  assert.notEqual(buildReportAnalysis(report(cells,remarks('passed'))).version,buildReportAnalysis(report(cells,remarks('queued'))).version);
});

test('improvement compares first attempts for the same topic on separate assignments in actual submission order',()=>{
  const earlier=work('a','4.4',[0,0,1],'11'),later=work('b','4.4',[1,1,1],'13');
  assert.match(intro([earlier,later]),/最近这次比上次/);
  assert.match(intro([later,earlier]),/最近这次比上次/);
  assert.match(intro([later,work('x','4.4',[0,0,1],'14')]),/上次做得不错/);
  for(const other of [work('a','4.4',[1,1,1],'12'),work('b','4.4',[1],'12'),work('b','4.4',[1,1,1],'11'),work('b','4.5',[1,1,1],'13')]){
    assert.doesNotMatch(intro([earlier,other]),/最近这次比上次/);
  }
  earlier.record.attempts.unshift(later.record.effective);
  assert.doesNotMatch(intro([earlier]),/最近这次比上次/);
});

test('a skill and topic must share distinct rubric examples, with different subjects isolated',()=>{
  const cells=[work('a','4.4',[0,1,0],'11')];
  const ref={pointScore:0,pointMax:1,submissionId:'sa',questionId:'a0',lessonReference:{unit,topic:'4.4'}};
  const text=second=>intro(cells,[],[{skill:3,count:3,band:2,value:30,references:[ref,second]}]);
  assert.match(text({...ref,questionId:'a2'}),/前因后果/);
  assert.doesNotMatch(text({...ref,pointId:'different'}),/前因后果/);
  assert.doesNotMatch(text({...ref,questionId:'a2',lessonReference:{unit:'micro-unit-4',topic:'4.4'}}),/前因后果/);
  assert.doesNotMatch(intro([work('b','4.4',[0,0],'10')]),/存款/);
});
