import test from 'node:test';
import assert from 'node:assert/strict';
import {buildReportAnalysis,personalizeReport,reportScope,representativeWorks,selectedItems,editReport,teacherTasks} from '../homework-server/student-report-analysis.mjs';

const at='2026-11-23T08:00:00Z';
function grade(course,i,recovered=0) {
  const grade={total:7+recovered,maxPoints:10,scoreSources:{original:7,recovered}};
  return {status:'graded',assignment:{id:course+i,title:'私人名称'+i,createdAt:at},record:{grade,effective:{id:'s'+i},attempts:[]}};
}
function report(){
  return {at,courses:['micro','macro'].map(course=>({course,label:course,graded:5,
    cells:[...Array.from({length:5},(_,i)=>grade(course,i,i===2?1:0)),{assignment:{id:course+'due',title:'未公布姓名',dueAt:'2026-11-24T07:00:00Z'},status:'todo'}],
    practiceItems:[],evidence:{axes:[]}}))};
}
test('representative evidence covers both courses and preserves all graded denominators',()=>{
  const r=report(),f=buildReportAnalysis(r),items=selectedItems(f);
  assert.equal(buildReportAnalysis({...r,at:"2026-11-23T08:00:04Z"}).version,f.version);
  const rows=representativeWorks(r,items);
  assert(rows.length<=3);
  assert.deepEqual(new Set(rows.map(r=>r.course)),new Set(['micro','macro']));
  assert.equal(rows.filter(r=>r.cell.assignment.id.endsWith('2')).length,2);
  assert.equal(r.courses.reduce((n,c)=>n+c.graded,0),10);
  const empty=report();for(const c of empty.courses)c.cells.at(-1).assignment.dueAt=null;
  const open=selectedItems(buildReportAnalysis(empty));assert.equal(open.now,null);assert.equal(open.T,null);
  assert(items.now&&items.T);assert.equal(items.quick,null);
});
test('AI uses opaque references, rejects invented evidence and shares a single in-flight request',async()=>{
  const r=report(),f=buildReportAnalysis(r),rows=new Map();
  const db={get:async k=>rows.get(k),put:async(_,v)=>rows.set(v.id,v)};
  let calls=0;
  const ask=async(d,k,msgs)=>{
    calls++;assert(!msgs[1].content.includes('私人名称'));assert(!msgs[1].content.includes('未公布姓名'));
    await new Promise(resolve=>setTimeout(resolve,8));
    return {opening:'不应使用旧总评 88%',S:{ref:f.candidates.S[0].ref,advice:'请回看改动的那一步。'},now:{ref:'invented',advice:'假的'},T:{ref:f.candidates.T[0].ref,advice:'一定能得到100分'}};
  };
  const both=await Promise.all([personalizeReport(db,null,'scope',f,ask),personalizeReport(db,null,'scope',f,ask)]);
  assert.equal(calls,1);assert.equal(both[0].S.advice,'请回看改动的那一步。');assert(!both[0].now);assert.equal(both[0].T.advice,'');
  await personalizeReport(db,null,'scope',f,ask);assert.equal(calls,1);
  assert.notEqual(reportScope('a',new URLSearchParams({student:'1'})),reportScope('b',new URLSearchParams({student:'1'})));
});
test('teacher reminders require real time to be urgent and edits retain optimistic concurrency',async()=>{
  const r=report(),f=buildReportAnalysis(r),rows=new Map();
  const db={get:async k=>rows.get(k),put:async(_,v)=>rows.set(v.id,v),tx:async fn=>fn({})};
  const body={action:'task',title:'带方格纸',text:'试画坐标轴',due:'2026-11-24T00:00:00Z',course:'macro',important:false,revision:0,version:f.version};
  await editReport(db,'scope',f,body,r);
  const tasks=rows.get('report-bento-edit:scope').tasks;
  assert(teacherTasks(tasks,r.at).quick);assert.deepEqual(teacherTasks(tasks,'2026-11-25'),{});
  assert(teacherTasks([{...tasks[0],due:''}],r.at).later);
  await assert.rejects(editReport(db,'scope',f,body,r));
  await assert.rejects(editReport(db,'scope',f,{...body,revision:1,version:'stale'},r));
  await editReport(db,'scope',f,{action:'remove-task',ref:tasks[0].id,revision:1,version:f.version},r);
  assert.equal(rows.get('report-bento-edit:scope').tasks.length,0);
});

test('overview-only grades and mock-only results support an opening without inventing first-attempt or skill evidence',async()=>{
  const {renderStudentReport}=await import('../homework-server/student-report-view.mjs');
  const r={name:'私人姓名',classNames:['私人班名'],period:'最近四周',at,includeMock:true,courses:[
    {course:'micro',label:'AP 微观',average:0,graded:1,cells:[{...grade('micro',1),assignment:{id:'private',title:'隐私题目',offline:true}}]},
    {course:'macro',label:'AP 宏观',average:null,graded:0,cells:[],mockHistory:[{rate:75}]}]};
  const f=buildReportAnalysis(r);
  assert(Object.values(f.candidates).every(v=>!v.length));
  assert.match(f.opening,/宏观.*模考.*微观.*吃力/);
  assert.doesNotMatch(f.opening,/私人|隐私|首答|绘图|独立|[0-9%档]/);
  assert.match(buildReportAnalysis({...r,courses:[]}).opening,/还得再看看/);
  const db={get:async()=>null,put:async()=>assert.fail('unused model')};
  assert.deepEqual(await personalizeReport(db,null,'scope',f,async(_db,_key,messages)=>{
    const input=JSON.parse(messages[1].content);
    assert(!/私人|隐私|首答|绘图|独立|[0-9%档]/.test(JSON.stringify(input.familyBrief)));
    return {family:{used:[],text:'编造的数据 88%'}};
  }), {});
  assert.deepEqual(await personalizeReport(db,null,'empty',buildReportAnalysis({...r,courses:[]}),async()=>assert.fail('no evidence')),{});
  const page=await renderStudentReport(r,f,{opening:'旧评语 75%'});
  assert(page.includes(f.opening));
  assert.doesNotMatch(page,/旧评语|data-analysis="available"/);
  assert(page.indexOf('id="opening-title"')<page.indexOf('<section class="report-course"'));
});

test('report strips automated authorship in cached comments while preserving ordinary English words',async()=>{
  const {publicOpening}=await import('../homework-server/student-report-opening.mjs');
  for(const source of ['AI 分析：','ＡＩ建议：','人工智能提示：','DeepSeek 分析：']){
    assert.equal(publicOpening(source+'先画出均衡点。'),'先画出均衡点。');
  }
  assert.equal(publicOpening('先画图，再询问 AI。你已经找对方向。'),'你已经找对方向。');
  assert.equal(publicOpening('Compare gains from trade.'),'Compare gains from trade.');
});

test('all bands retain plain language, ignore legacy model text and preserve explicit teacher wording',async()=>{
  const {reportPanels,renderStudentReport}=await import('../homework-server/student-report-view.mjs');
  const r={...report(),name:'示例学生',period:'最近四周',classNames:[]};
  const [micro,macro]=r.courses;
  const axis=(skill,band)=>({skill,band,count:5,value:band*20-10,references:[]});
  micro.evidence.axes=[axis(4,5)];
  macro.evidence.axes=[axis(3,2)];
  for(const level of [1,2,3,4,5]){
    micro.evidence.index={level,value:level*20-10};
    const f=buildReportAnalysis(r);
    assert.match(f.opening,/微观.*用图.*宏观.*前因后果.*讲一遍/);
    assert.doesNotMatch(f.opening,/[0-9０-９%％]|档|均分|百分点|实考|预测|私人名称/);
    const cached={opening:'旧的自动评语 85%'};
    for(const readOnly of [true,false]){
      const page=await renderStudentReport(r,f,cached,{readOnly});
      assert(page.includes(f.opening));assert(!page.includes(cached.opening));
      const text='老师亲笔写下的 2 个建议';
      assert.equal(reportPanels(r,f,{...cached,openingText:text},readOnly).opening,text);
      assert.equal(reportPanels(r,f,{...cached,openingText:''},readOnly).opening,f.opening);
    }
  }
  const f=buildReportAnalysis(r);
  const db={get:async()=>null,put:async(_,v)=>assert(!Object.hasOwn(v,'opening'))};
  await personalizeReport(db,null,'scope',f,async(_db,_key,messages)=>{
    assert(!Object.hasOwn(JSON.parse(messages[1].content),'openingEvidence'));
    assert(!messages[1].content.includes(f.opening));
    return {S:{ref:f.candidates.S[0].ref,advice:'继续练习。'},opening:'实考预测 99%'};
  });
});

test('coaching distinguishes missing work, sparse evidence, strong performance and subject-specific practice',()=>{
  const comment=c=>buildReportAnalysis({at,courses:[{course:'micro',cells:[],...c}]}).opening;
  const skill=(n,count=5)=>({axes:[{skill:n,count,band:2,value:35,references:[]}]});
  assert.match(comment({verified:1,evidence:skill(4)}),/改过来.*画图.*横轴/);
  assert.doesNotMatch(comment({average:45,evidence:skill(4,1)}),/画图|强项|粗心/);
  assert.match(comment({course:'psychology',evidence:skill(2)}),/研究者/);
  assert.match(comment({course:'igcse-0455',evidence:skill(3)}),/谁会受益/);
  assert.match(comment({average:98}),/掌握得挺扎实.*条件改一改/);
  const a={title:'私人练习 4.3',id:'late',dueAt:'2026-11-19',allowLate:true};
  const late=lateUntil=>comment({cells:[{status:'missing',assignment:{...a,lateUntil}}]});
  assert.match(late('2026-11-24'),/还可以补交/);
  assert.match(late('2026-11-22'),/和老师核对/);
  assert.doesNotMatch(late('2026-11-22'),/私人|\d|懒|态度/);
});
