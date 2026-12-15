import test from 'node:test';
import assert from 'node:assert/strict';
import {readStudentReport,resultParts} from '../homework-server/student-report.mjs';
import {renderStudentReport} from '../homework-server/student-report-view.mjs';
import {studentReportUrl} from '../homework/student-report-link.js';

function cell(grade,previous=[],assignment={}) {
  const effective={id:'new',publishedGrade:grade};
  return {status:'graded',assignment,record:{grade,effective,attempts:[effective,...previous]}};
}
test('student report keeps a valid zero and reconciles resubmission, recovery and adjustment',()=>{
  const grade={total:8,maxPoints:10,scoreSources:{original:4,first:5,recovered:2,adjustment:1}};
  const before={id:'old',publishedGrade:{total:0,maxPoints:10}};
  assert.deepEqual(resultParts(cell(grade,[before])),{first:0,resubmission:4,recovered:2,adjustment:2,total:8,max:10});
  assert.equal(resultParts(cell(grade,[{...before,publishedGrade:{total:0,maxPoints:6}}])).first,null);
  assert.equal(resultParts(cell({total:0,maxPoints:10},[],{offline:true})).first,null);
  assert.equal(resultParts({status:'missing'}),null);
});
test('offline report carries a labelled identity, compact offline styling and escaped student text',async()=>{
  const name='小林 <练习>', cls='A & B 班';
  const html=await renderStudentReport({name,homeroom:'G10C2',classNames:[cls],at:'2026-11-22',period:'全部时间',courses:[]});
  assert.match(html,/小林 &lt;练习&gt;/);assert.match(html,/A &amp; B 班/);assert.match(html,/行政班 G10C2/);
  assert.match(html,/经济学学习报告/);// The approved 8×8 missing-data hatch is the sole embedded asset.
  const tile='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAO0lEQVR4nGO8fveGuLAwAwZgfPfhNaboy7dvmbCKigsLo0tARBkYGFAk4KIoEsiiCAk0UagEpigDAwMA9QMaZNhzfzMAAAAASUVORK5CYII=';
  assert.doesNotMatch(html.replace(tile,''),/data:image|data:font/);
  assert.doesNotMatch(html,/生成/);
  assert(Buffer.byteLength(html)<22_000);assert.doesNotMatch(html,/<练习>/);
  const url=new URL(studentReportUrl('a&b',{classId:'m&n',period:'term',assignmentId:'x#y'}),'http://localhost');
  assert.equal(url.searchParams.get('student'),'a&b');assert.equal(url.searchParams.get('class'),'m&n');
  assert.equal(url.searchParams.get('assignment'),'x#y');
});

test('trend preserves internal gaps and distinguishes zero from missing in skill bars',async()=>{
  const {skillBars}=await import('../homework-server/report-charts.mjs');
  const {trendFigure}=await import('../homework-server/student-report-figures.mjs');
  const c={course:'macro',cells:[
    cell({total:6,maxPoints:10},[],{title:'最近',offline:true}),
    {status:'missing',assignment:{title:'未交'}},
    cell({total:0,maxPoints:10},[],{title:'最早'})
  ],evidence:{axes:[{skill:1,band:2},{skill:3,band:4}]}};
  const trend=trendFigure(c,2),bars=skillBars(c);
  assert.match(trend,/class="final-line" d="M[^"]+ M/);
  assert.equal((trend.match(/class="final-dot"/g)||[]).length,2);
  assert.equal((trend.match(/class="first-dot"/g)||[]).length,1);
  assert.match(trend,/最早 · 首答 0%/);assert.match(trend,/最近 · 最终 60%/);
  assert.doesNotMatch(trend,/class="gap final-line"/);
  assert.match(trend,/× 表示逾期未交/);
  assert.doesNotMatch(trendFigure({cells:[{status:"pending",assignment:{title:"待批"}}]}),/× 表示逾期未交/);
  assert.doesNotMatch(trend,/class="gap first-line"/);
  assert.equal((bars.match(/class="rr-skill"/g)||[]).length,4);
  assert.equal((bars.match(/待积累/g)||[]).length,2);
  assert.match(trendFigure({cells:[]},2),/还没有已公布成绩/);
});

test('the editorial report keeps the teacher’s words and shows empty states only where useful',async()=>{
  const course={course:'micro',label:'AP 微观',average:0,trend:null,cells:[],graded:0,pending:0,errors:0,mockHistory:[],advice:[]};
  const report={name:'测试',classNames:['A'],period:'本学期',courses:[course],at:'2026-11-22',includeMock:true,
    latestNote:{headline:'明天一起看看 <曲线>。',publishedAt:'2026-11-22',nextSteps:[]}};
  const body=await renderStudentReport(report);
  assert.match(body,/明天一起看看 &lt;曲线&gt;。/);
  assert.match(body,/<strong class="average">0%/);
  assert.doesNotMatch(body,/近期变化¹|<h3>下一次练习|本期观察/);
  assert.equal((body.match(/<figure /g)||[]).length,0);
  assert.match(body,/本期尚无作业或模考记录/);
  assert.match(body,/<details class="evidence-note report-unavailable"><summary>本期暂无可展示数据/);
  assert.doesNotMatch(body,/<section class="rr-card exam-panel">/);
  assert.match(body,/保存微信长图/);assert.doesNotMatch(body,/代表性作业|class="radar"/);
  const active=await renderStudentReport({...report,courses:[{...course,trend:0,mockHistory:[{date:'2026-11-20',rate:0,seconds:60}]}]});
  assert.match(active,/近期变化按最近三份/);assert.match(active,/正确率 0%，用时 1 分 0 秒/);
});


test('grade overview reads only the requested subject and skips full-report data sources', async()=>{
  const student={id:'student',name:'Student',classIds:['micro','macro']};
  const units=['micro','macro'].map(course=>({id:course+'-unit-2',topics:[{id:'2.1',name:course}]}));
  const db={
    submissionsForTeacherStudent:async(_,id)=>{assert.equal(id,student.id);return [];},
    reportAssignments:async()=>[],find:async type=>{assert.equal(type,'mistake-note');return [];},
    reportQuestionRefs:async()=>[],reportCatalog:async()=>units,
    reportSubmittedMocks:()=>assert.fail('compact view requested mock history'),
    reportExamRows:()=>assert.fail('compact view requested a class distribution')
  };
  const result=await readStudentReport({
    db,personal:true,chaptersOnly:true,teacherId:null,query:new URLSearchParams({student:student.id,course:'micro'}),
    availableStudents:async()=>[student],availableClasses:async()=>[],correctionReview:{reviews:async()=>[]}
  });
  assert.deepEqual(result.courses.map(item=>item.course),['micro']);
  const {topics,weak}=result.courses[0].chapters;
  assert.deepEqual(topics.map(item=>[item.name,item.count,item.band]),[['micro',0,null]]);
  assert.deepEqual(weak,[]);
});

test('homeroom intersects teaching class and scopes insight counts and versions',async()=>{
  const {scopedStudents}=await import('../homework/learning-analytics-model.js');
  const {buildInsightFacts,insightScope,insightVersion}=await import('../homework-server/insights.mjs');
  const students=[{id:'a',homeroom:'G10C2',classIds:['micro']},{id:'b',homeroom:'G10C1',classIds:['micro']},{id:'c',homeroom:'G10C2',classIds:['macro']}];
  const work={id:'w',title:'W',published:true,classIds:['micro'],audience:{students},createdAt:'2026-11-24'};
  const data={students,assignments:[work],submissions:[],mistakes:[]};
  const scope=insightScope({classId:'micro',homeroom:'G10C2',period:'all'});
  assert.deepEqual(scopedStudents(data,{...scope,assignments:[work]}).map(s=>s.id),['a']);
  assert.equal(buildInsightFacts({data,scope}).stats.students,1);
  assert.equal(buildInsightFacts({data,scope:{...scope,classId:''}}).stats.students,2);
  assert.notEqual(insightVersion({data,scope}),insightVersion({data,scope:{...scope,homeroom:'G10C1'}}));
});
