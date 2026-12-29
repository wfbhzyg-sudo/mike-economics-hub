import {workspaceFileResolver} from '../../auth/workspace-assets.mjs';
// Development-only server. API responses are generated in memory from test fixtures.
import {mistakeView} from '../../homework-server/mistakes-query.mjs';
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildData, FIXTURE_CLASSES} from '../../tests/fixtures/learning-overview-data.js';
import {lessonFocus} from '../../homework-server/lesson-focus.mjs';
import {igcseLessonFocus} from '../../homework-server/igcse-lesson-focus.mjs';
import {psychLessonFocus} from '../../homework-server/psych-lesson-focus.mjs';
import {chemLessonFocus} from '../../homework-server/chem-lesson-focus.mjs';
import {apesLessonFocus} from '../../homework-server/apes-lesson-focus.mjs';
import {topicLesson} from '../../homework-server/lesson-content.mjs';

const root=fileURLToPath(new URL('../../',import.meta.url));
const data=buildData();
const student=data.students[0];
const demoClasses=FIXTURE_CLASSES.map((c,i)=>({...c,code:'DEMO'+(i+1),students:i?0:data.students.length}));
const classes=()=>demoClasses.map(c=>({...c,id:'bookself-class:'+c.id}));
const studentMemberships=data.students.map(s=>({...s,id:'bookself:'+s.id,classIds:['bookself-class:c1'],homeroom:'示例高二 3 班'}));
const assignments=data.assignments.map(a=>({...a,answerFiles:[],answerText:'示例：说明供给、需求变化及因果关系。',rubric:a.questions,classIds:a.classIds.map(id=>'bookself-class:'+id)}));
const UNIT_TITLES={
  'micro-unit-1':'Unit 1 · Basic Economic Concepts 基本经济概念',
  'micro-unit-2':'Unit 2 · Supply and Demand 供给与需求',
  'micro-unit-3':'Unit 3 · Production, Cost & Perfect Competition 生产、成本与完全竞争',
  'micro-unit-4':'Unit 4 · Imperfect Competition 不完全竞争',
  'micro-unit-5':'Unit 5 · Factor Markets 要素市场',
  'micro-unit-6':'Unit 6 · Market Failure & Role of Government 市场失灵与政府角色',
  'macro-unit-1':'Unit 1 · Basic Economic Concepts 宏观基本经济概念',
  'macro-unit-2':'Unit 2 · Economic Indicators & Business Cycle 经济指标与经济周期',
  'macro-unit-3':'Unit 3 · National Income & Price Determination 国民收入与价格决定',
  'macro-unit-4':'Unit 4 · Financial Sector 金融部门与货币政策',
  'macro-unit-5':'Unit 5 · Long-Run Consequences of Stabilization Policies 稳定政策的长期影响',
  'macro-unit-6':'Unit 6 · Open Economy—International Trade & Finance 开放经济与国际金融',
  'igcse-0455-unit-1':'Section 1 · The basic economic problem 基本经济问题',
  'igcse-0455-unit-2':'Section 2 · The allocation of resources 资源配置',
  'igcse-0455-unit-3':'Section 3 · Microeconomic decision-makers 微观经济决策者',
  'igcse-0455-unit-4':'Section 4 · Government and the macroeconomy 政府与宏观经济',
  'igcse-0455-unit-5':'Section 5 · Economic development 经济发展',
  'igcse-0455-unit-6':'Section 6 · International trade and globalisation 国际贸易与全球化',
  'psychology-unit-1':'Unit 1 · Biological Bases of Behavior 行为的生物基础',
  'psychology-unit-2':'Unit 2 · Cognition 认知',
  'psychology-unit-3':'Unit 3 · Development and Learning 发展与学习',
  'psychology-unit-4':'Unit 4 · Social Psychology and Personality 社会心理与人格',
  'psychology-unit-5':'Unit 5 · Mental and Physical Health 身心健康',
  'chemistry-unit-1':'Unit 1 · Atomic Structure and Properties 原子结构与性质',
  'chemistry-unit-2':'Unit 2 · Compound Structure and Properties 分子与离子化合物结构及性质',
  'chemistry-unit-3':'Unit 3 · Properties of Substances and Mixtures 分子间作用力与性质',
  'chemistry-unit-4':'Unit 4 · Chemical Reactions 化学反应',
  'chemistry-unit-5':'Unit 5 · Kinetics 化学动力学',
  'chemistry-unit-6':'Unit 6 · Thermochemistry 热化学',
  'chemistry-unit-7':'Unit 7 · Equilibrium 化学平衡',
  'chemistry-unit-8':'Unit 8 · Acids and Bases 酸与碱',
  'chemistry-unit-9':'Unit 9 · Thermodynamics and Electrochemistry 热力学应用与电化学',
  'environmental-science-unit-1':'Unit 1 · The Living World: Ecosystems 生态系统',
  'environmental-science-unit-2':'Unit 2 · The Living World: Biodiversity 生物多样性',
  'environmental-science-unit-3':'Unit 3 · Populations 种群',
  'environmental-science-unit-4':'Unit 4 · Earth Systems and Resources 地球系统与资源',
  'environmental-science-unit-5':'Unit 5 · Land and Water Use 土地和水资源利用',
  'environmental-science-unit-6':'Unit 6 · Energy Resources and Consumption 能源与消耗',
  'environmental-science-unit-7':'Unit 7 · Atmospheric Pollution 大气污染',
  'environmental-science-unit-8':'Unit 8 · Aquatic and Terrestrial Pollution 水域与陆地污染',
  'environmental-science-unit-9':'Unit 9 · Global Change 全球变化',
};
const allLessonFocus={...lessonFocus,...igcseLessonFocus,...psychLessonFocus,...chemLessonFocus,...apesLessonFocus};
const bankUnits=Object.entries(UNIT_TITLES).map(([unitId,title])=>{
  const m=/^(.+)-unit-(\d+)$/.exec(unitId);
  const course=m[1], num=m[2], keyPrefix=course==='igcse-0455'?'igcse':course;
  const topics=Object.entries(allLessonFocus)
    .filter(([k])=>k.startsWith(`${keyPrefix}:${num}.`) || (unitId==='psychology-unit-1' && k.startsWith('psychology:0.')))
    .map(([k,v])=>{
      const id=k.split(':')[1];
      const name=[v.titleEn,v.titleZh].filter(Boolean).join(' · ')||v.terms?.[0]?.join(' ')||id;
      const reading=course==='igcse-0455'?[{title:`${id}.1 · ${v.titleEn}`,lead:v.titleEn,steps:['syllabus outline']}]:undefined;
      return {id,name,title:name,...(reading?{reading}:{})};
    });
  return {id:unitId,course,title,draft:course==='igcse-0455',courseName:course==='igcse-0455'?'Cambridge IGCSE Economics (0455)':undefined,resources:unitId==='micro-unit-2'?[{kind:'pptx',fileId:'demo-pptx',topicId:'2.1'}]:[],topics};
}).filter(u=>u.topics.length);
const bankQuestions=assignments.slice(0,4).flatMap((a,x)=>a.questions.slice(0,4).map((q,i)=>({...q,id:'bank-'+x+'-'+i,unitId:'micro-unit-2',unitTitle:UNIT_TITLES['micro-unit-2'],course:'micro',status:i%3?'ready':'needs_review',number:i+1,topic:['2.1','2.2','2.3'][i%3],questionImages:['demo-graph']})));
const reviewBase=data.submissions.find(s=>s.status==='published'&&s.studentId===student.id);
const work=assignments.find(a=>a.id===reviewBase.assignmentId);
const reviewFixture={...reviewBase,assignment:work,studentName:student.name,jobId:'demo-job',
  rubricSnapshot:work.questions,questions:work.questions,
  publishedGrade:{...reviewBase.publishedGrade,questions:reviewBase.publishedGrade.questions.map((q,i)=>({...q,evidence:i===0?'示例历史依据：首次作答标出了需求曲线。':q.evidence}))},
  reviewRequests:[{status:'open',questionId:work.questions[0].id,reason:'我在第二步写了弹性的计算过程，想请老师看一下。'}]};
const correctionRows=studentMemberships.slice(0,3).map((s,i)=>({noteId:'demo-note-'+i,entryId:'demo-entry',name:s.name,
  workId:work.id,paperVersion:work.version,questionId:work.questions[0].id,number:1,title:work.title,status:'manual',at:new Date().toISOString()}));
const rooms=[
  {name:'示例高二 3 班',students:28,expires:Date.now()+2*86400000,key:'demo.homeroom-link',status:'active'},
  {name:'示例高二 4 班',students:26,expires:Date.now()-86400000,status:'expired'},
];
const currentWork={...work,id:'demo-current',title:'供求与弹性 · 课堂练习',format:'mixed',assessmentMode:'homework',
  libraryUnit:'micro-unit-2',opensAt:new Date(Date.now()-7200000).toISOString(),dueAt:new Date(Date.now()+36*3600000).toISOString(),
  questions:[{...bankQuestions[0],id:'q1',prompt:'如果需求增加，均衡价格如何变化？',questionImages:['demo-graph'],promptSupplement:true,options:[{label:'A',text:'上升'},{label:'B',text:'下降'},{label:'C',text:'不变'},{label:'D',text:'无法判断'}]},
    {id:'q2',type:'short',maxPoints:3,prompt:'使用供给和需求曲线解释市场均衡。',options:[],questionImages:[]}]};
const chemWork={...currentWork,id:'demo-chem',title:'AP 化学 · 热力学与化学计量练习',course:'chemistry',courseId:'chemistry',libraryCourse:'chemistry',libraryUnit:'chemistry-unit-4',classIds:[],
  questions:[
    {id:'cq1',type:'choice',maxPoints:1,prompt:'Calculate the molar mass of Fe₂O₃ and determine how many moles are in 31.94 g of Fe₂O₃.',questionImages:[],options:[{label:'A',text:'0.100 mol'},{label:'B',text:'0.200 mol'},{label:'C',text:'0.400 mol'},{label:'D',text:'0.500 mol'}]},
    {id:'cq2',type:'short',maxPoints:4,prompt:'Using PV = nRT, calculate the pressure (in atm) exerted by 0.250 mol of N₂ gas in a 5.00 L rigid vessel at 298 K.',options:[],questionImages:[]},
  ]};
const chemExamWork={...chemWork,id:'demo-chem-exam',title:'AP 化学 · 锁屏计时模考',assessmentMode:'exam',timeLimitMinutes:30};
const physWork={...currentWork,id:'demo-phys',title:'AP 物理 1 · 转动与流体力学练习',course:'physics-1',courseId:'physics-1',libraryCourse:'physics-1',libraryUnit:'physics-1-unit-8',classIds:[],
  questions:[
    {id:'pq1',type:'choice',maxPoints:1,prompt:'A solid cylinder of mass 2.0 kg and radius 0.15 m rolls without slipping at 3.0 m/s. Find its translational kinetic energy.',questionImages:[],options:[{label:'A',text:'4.5 J'},{label:'B',text:'9.0 J'},{label:'C',text:'13.5 J'},{label:'D',text:'18.0 J'}]},
    {id:'pq2',type:'short',maxPoints:4,prompt:'Use Bernoulli’s equation to derive the exit speed of water flowing from an open tank at depth h.',options:[],questionImages:[]},
  ]};
const calcWork={...currentWork,id:'demo-calc',title:'AP 微积分 AB · 导数与定积分练习',course:'calculus-ab',courseId:'calculus-ab',libraryCourse:'calculus-ab',libraryUnit:'calculus-ab-unit-6',classIds:[],
  questions:[
    {id:'mq1',type:'choice',maxPoints:1,prompt:'Evaluate ∫₀^π sin(x) dx.',questionImages:[],options:[{label:'A',text:'0'},{label:'B',text:'1'},{label:'C',text:'2'},{label:'D',text:'π'}]},
  ]};
const extraDemoWorks=new Map([['demo-chem',chemWork],['demo-chem-exam',chemExamWork],['demo-phys',physWork],['demo-calc',calcWork]]);
const extraAttempts=new Map([...extraDemoWorks.keys()].map(k=>[k,{version:currentWork.version,revision:1,startedAt:new Date().toISOString(),updatedAt:new Date().toISOString(),index:0,answers:{},flags:[],excluded:{},files:[],responses:{}}]));
assignments.unshift(calcWork,physWork,chemWork,currentWork);
let draftWork={...currentWork,id:'demo-paper-draft',title:'供求 · 参考答案草稿',published:false,sourceRevision:0,rubric:currentWork.questions};
let currentAttempt={version:currentWork.version,revision:1,startedAt:new Date().toISOString(),updatedAt:new Date().toISOString(),
  index:0,answers:{},flags:[],excluded:{},files:[],responses:{}};
const notes=new Map(),correctionDrafts=new Map();
const diagram='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 250"><rect width="440" height="250" fill="#fff"/><path d="M64 30v172h323" fill="none" stroke="#172b3e" stroke-width="2"/><path d="M101 60l235 124" stroke="#17639e" stroke-width="4"/><path d="M109 188l222-127" stroke="#a56123" stroke-width="4"/><g font-family="sans-serif" font-size="14" fill="#172b3e"><text x="38" y="26">Price</text><text x="334" y="226">Quantity</text><text x="339" y="187">D</text><text x="340" y="65">S</text></g></svg>';
const mockBook={id:'demo-bookmark',creationId:'demo-bookmark-created',assignmentId:work.id,questionId:work.questions[0].id,
  title:work.title,number:1,source:'assignment',course:'micro',at:new Date().toISOString()};
let hasBookmark=true;
let gradingPaused=false, blockedStudents=[{id:'demo-block',alias:'同学 C'}];
const ideas=[
  {id:'demo-idea-1',mine:true,body:'我先标出需求和供给曲线，再找交点。',up:2,down:0,revision:1},
  {id:'demo-idea-2',alias:'同学 B',body:'先判断曲线移动还是沿曲线移动。',up:3,down:0,revision:1},
].map(idea=>({...idea,createdAt:new Date().toISOString()}));
const teacher={id:'preview-teacher',name:'预览教师',role:'teacher'};
const types={'.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.jpg':'image/jpeg'};
const workspaceFile=workspaceFileResolver(root);
const allowedRoots=new Set(['teacher','homework','assets']);
const allowedFiles=new Set(['companion.js','companion.css','motion.js','portal-nav.js']);
function fixture(url,role){
  const path=url.pathname;
  const user=role==='teacher'?teacher:{...student,role:'student',unified:true};
  const submissions=role==='teacher'?data.submissions:data.submissions.filter(s=>s.studentId===student.id);
  if(['/api/portal/session','/api/homework/me'].includes(path))return {user,csrf:'local-fixture',teacherWorkspace:true};
  if(path==='/api/teacher-portal/core/teacher/workspace' && role==='teacher')return {classes:demoClasses,books:[{id:'ap-microeconomics',title:'微观经济学'}],capabilities:{admin:true,reviewContent:false}};
  if(path==='/api/teacher-portal/core/teacher/performance'&&role==='teacher')return {students:url.searchParams.get('class')==='c1'?data.students:[]};
  if(path==='/api/teacher-portal/core/teacher/inbox'&&role==='teacher')return url.searchParams.get('summary')==='1'?{open:0}:{records:[]};
  if(path==='/api/teacher-portal/core/quest/learning/cooperation'&&role==='teacher')return {activity:null};
  if(path==='/api/teacher-portal/core/teacher/workspace/routes'&&role==='teacher')return {routes:[{id:'demand',title:'需求与价格',unit:'Unit 2',steps:3,difficulty:'basic'}]};
  if(path==='/api/teacher-portal/core/quest/learning/diagnostics'&&role==='teacher')return {groups:[],drafts:[],assignments:[],attempted:0,total:data.students.length};
  if(path==='/api/homework/coach'&&role==='teacher')return {classes:[],at:Date.now(),due:new Date(Date.now()+86400000).toISOString()};
  if(path==='/api/homework/assignment-defaults'&&role==='teacher')return {weekly:true};
  if(path==='/api/homework/desk-task')return {task:role==='teacher'?{grading:4,requests:1}:{id:'demo-current',title:'供求与弹性 · 课堂练习'}};
  if(path.startsWith('/api/homework/desk-task/'))return {submissions:[{id:reviewFixture.id,title:work.title,name:student.name}]};
  if(path==='/api/homework/question-issues')return url.searchParams.get('summary')==='1'?{open:0}:{groups:[]};
  if(path==='/api/homework/library/catalog')return {units:bankUnits};
  if(path==='/api/homework/library/assessment-packs'){
    const u=url.searchParams.get('unit')||'';
    if(!u.startsWith('igcse-0455-unit-'))return {packs:[]};
    const sec=u.split('-unit-')[1];
    return {packs:[
      {id:`${u}-p1`,title:`0455 · Section ${sec} 单元小测`,topic:'',ao:'',questionIds:bankQuestions.slice(0,4).map(q=>q.id),maxPoints:12},
      {id:`${u}-p2`,title:`0455 · Topic ${sec}.1 · AO1 · 选择题`,topic:`${sec}.1`,ao:'1',questionIds:bankQuestions.slice(0,2).map(q=>q.id),maxPoints:2},
    ]};
  }
  if(path==='/api/homework/library/unit'){
    const unit=bankUnits.find(u=>u.id===url.searchParams.get('unit'))||bankUnits[0];
    return {unit,releases:[{id:'demo-rel',unitId:unit.id,classIds:['bookself-class:c1']}]};
  }
  if(path==='/api/homework/library/focus'){
    const unit=bankUnits.find(u=>u.id===url.searchParams.get('unit'))||bankUnits[1];
    const topicId=url.searchParams.get('topic')||'';
    const found=unit.topics.find(t=>t.id===topicId)||null;
    return {unit:{id:unit.id,title:unit.title},topics:unit.topics.map(t=>({id:t.id,title:t.title||t.name})),topic:found?{id:found.id,title:found.title||found.name}:null,focus:found?topicLesson(unit.id,found):null,hasTextbook:false};
  }
  if(path==='/api/homework/library/board')return {notes:[],counts:{},total:0};
  if(path.startsWith('/api/homework/mistakes/')&&path.endsWith('/draft'))return {draft:correctionDrafts.get(path)||null};
  if(path.startsWith('/api/homework/mistakes/')&&path.endsWith('/history')){
    const draft=correctionDrafts.get(path.replace(/history$/,'draft'));
    return {entries:[{round:1,status:'manual',files:draft?.files||[],audioClips:draft?.audioClips||[],text:draft?.correction||'重新核对了题意，写下我的推理。',createdAt:new Date().toISOString()}]};
  }
  if(path.startsWith('/api/homework/mistakes/')&&path.endsWith('/verification'))return {review:null};
  if(path==='/api/homework/library/questions')return {questions:bankQuestions,revision:'local-rev-1'};
  if(path==='/api/homework/library/sources')return {sources:[]};
  if(path==='/api/homework/library/assembled-papers'&&role==='teacher')return {papers:[currentWork]};
  if(path==='/api/homework/companion/settings'&&role==='teacher')return {studentDaily:20,teacherDaily:40};
  if(path==='/api/homework/companion/exam-policy')return {student:role==='student',scopes:[]};
  if(path==='/api/homework/device'&&role==='teacher')return {device:{online:true,modelReady:true,revoked:gradingPaused},settings:{execution:'cloud',model:'示例模型',hasApiKey:true}};
  if(path==='/api/homework/question-blocks'&&role==='student')return {items:blockedStudents};
  if(path.startsWith('/api/homework/question-discussion/'))return {items:ideas,allowedPolicies:['attempt','open','review','closed'],policy:'review',revision:'demo-discussion'};
  if(path==='/api/homework/library/question-accuracy')return {rates:Object.fromEntries(bankQuestions.map(q=>[q.id,{correct:4,total:10}]))};
  if(path==='/api/homework/homeroom-links'&&role==='teacher')return {rooms};
  if(path==='/api/homework/correction-desk'&&role==='teacher'){
    const items=['c2','bookself-class:c2'].includes(url.searchParams.get('class'))?[]:correctionRows;
    return {classes:demoClasses,items,total:items.length,limit:30,pending:items.length};
  }
  if(path.startsWith('/api/homework/correction-desk/')&&role==='teacher'){
    const row=correctionRows.find(r=>r.noteId===path.split('/').at(-2));
    if(row)return {...row,classes:[demoClasses[0].name],kind:'choice',round:1,question:{text:work.questions[0].prompt,options:work.questions[0].options,files:[]},
      first:{choice:'B',text:'',files:[]},correction:{choice:'A',text:'曲线移动和沿曲线移动要区分。',files:[]},decision:{id:row.noteId,revision:1}};
  }
  if(path==='/api/homework/mcq/attempt/demo-current'&&role==='student')return {assignment:currentWork,attempt:currentAttempt};
  if(path.startsWith('/api/homework/mcq/attempt/demo-')&&role==='student'){
    const key=path.split('/').pop();
    if(extraDemoWorks.has(key))return {assignment:extraDemoWorks.get(key),attempt:extraAttempts.get(key)};
  }
  if(path==='/api/homework/submissions/'+reviewFixture.id)return {submission:reviewFixture};
  if(path.startsWith('/api/homework/submissions/')){
    const submission=submissions.find(x=>x.id===path.split('/').at(-1));
    const assignment=submission&&assignments.find(a=>a.id===submission.assignmentId);
    if(assignment)return {submission:{...submission,assignment,questions:assignment.questions,rubricSnapshot:assignment.questions}};
  }
  if(path==='/api/homework/library/notes')return {note:notes.get(url.searchParams.get('questionId'))||{revision:0,pages:[[]],text:'',annotations:[]}};
  if(path==='/api/homework/question-bookmarks')return {items:hasBookmark?[mockBook]:[]};
  if(path==='/api/homework/learning/my-report')return {topics:[{unit:'micro-unit-2',id:'2.3',name:'弹性',rate:64}],sampled:1,chapters:[],records:[],advice:[]};
  if(path==='/api/homework/correction-books/topics')return {topics:{micro:['2.1','2.2','2.3','2.4','3.1']}};
  if(path==='/api/homework/experiment-discussion')return {items:[]};
  if(path==='/api/homework/students'&&role==='teacher')return {students:studentMemberships};
  if(path==='/api/homework/assignments/roster-summary'&&role==='teacher'){
    const summaries=Object.fromEntries(assignments.map(assignment=>{
      const latest=new Map();
      for(const record of submissions){
        if(record.assignmentId===assignment.id&&record.status!=='draft')latest.set(record.studentId,record);
      }
      const rows=[...latest.values()];
      return [assignment.id,{submitted:latest.size,missing:data.students.length-latest.size,
        review:rows.filter(row=>row.status==='needs_review').length,
        published:rows.filter(row=>row.status==='published').length}];
    }));
    return {summaries,byClass:{'bookself-class:c1':summaries,'bookself-class:c2':{}}};
  }
  if(path==='/api/homework/mock-stats'&&role==='teacher'){
    const weeks=Array.from({length:16},(_,index)=>new Date(Date.now()-(15-index)*7*86400000).toISOString().slice(0,10));
    const students=studentMemberships.slice(0,6);
    const rows=students.map((s,i)=>({id:s.id,name:s.name,count:i+1,last:new Date().toISOString(),score:3,max:5,
      weeks:{[weeks.at(-1)]:i+1,[weeks.at(-3)]:1},trends:{}}));
    return {classes:classes(),students,stats:{participants:6,roster:6,attempts:21,correct:18,points:30,durationSamples:6,median:550},
      rows,weeks,chapters:[]};
  }
  if(/^\/api\/homework\/assignments\/[^/]+\/roster$/.test(path)&&role==='teacher'){
    const assignmentId=path.split('/').at(-2);
    const rows=studentMemberships.slice(0,6).map(s=>{
      const attempt=data.submissions.find(x=>x.assignmentId===assignmentId&&'bookself:'+x.studentId===s.id);
      return {...s,state:attempt?'submitted':'missing',grade:attempt?.publishedGrade,submittedAt:attempt?.submittedAt,submissionId:attempt?.id};
    });
    return {rows,classes:classes()};
  }
  if(/^\/api\/homework\/assignments\/[^/]+$/.test(path)){
    const assignment=assignments.find(a=>a.id===path.split('/').at(-1));
    if(path.endsWith('/demo-paper-draft')&&role==='teacher')return {assignment:draftWork};
    if(assignment)return {assignment,submissions:submissions.filter(s=>s.assignmentId===assignment.id)};
  }
  if(path.startsWith('/api/homework/lecture-desk/') && role==='teacher'){
    if(path.endsWith('/original'))return {assignment:currentWork,question:{...currentWork.questions[0],questionImages:[]}};
    return path.includes('/c1')?{count:12,position:3,name:'供需与弹性',active:'l1',revision:1,stats:{k1:{type:'choice',rate:62.5,graded:24,distribution:[{label:'A',count:15},{label:'B',count:6},{label:'C',count:2},{label:'D',count:1}]}},lists:[{id:'l1',name:'供需与弹性',cursor:'k1',items:[{key:'k1',title:'供求与弹性 · 第 1 题',question:'q1',ref:{source:'work',document:'demo-current',version:1,question:'q1'}},{key:'k2',title:'价格上限与无谓损失 · 第 2 题',question:'q2',ref:{source:'work',document:'demo-current',version:1,question:'q2'}}]}]}:{count:0,active:'l0',revision:1,lists:[{id:'l0',name:'默认讲评单',items:[]}]};
  }
  if(path==='/api/homework/live/bootstrap')return {role,viewer:user.id,classes:[]};
  if(path==='/api/homework/guide-overview')return {classes:demoClasses.map((c,i)=>({id:c.id,active:i?0:1,grades:[],weeklyAttempts:0,rounds:0,attention:{total:0},reviews:i?0:1,requests:0,corrections:i?0:1,lecture:i?{count:0,position:0}:{count:12,position:3,name:'供需与弹性'}})),memberships:[{ids:['c1'],count:data.students.length}]};
  if(path==='/api/homework/guide-reviews')return {submissions:[reviewFixture]};
  if(path.startsWith('/api/homework/guide-reviews/'))return {className:demoClasses.find(c=>path.endsWith('/'+c.id))?.name,submissions:path.endsWith('/c1')?[{...reviewFixture,status:'needs_review',assignmentTitle:work.title}]:[]};
  if(path.startsWith('/api/homework/class-attention/')&&path.endsWith('/report'))return {items:[],summary:null};
  if(path.startsWith('/api/homework/class-attention/'))return {items:[],total:0,generatedAt:new Date().toISOString(),className:demoClasses[0].name,totalStudents:data.students.length,groups:{follow:[],teach:[],review:[]},topics:[],summary:{text:'本班整体提交稳定，建议优先讲评弹性与税负归宿相关错题。'}};
  if(path==='/api/homework/sheet-scans'&&role==='teacher')return {layouts:[],batches:[],classes:classes().map(({id,name})=>({id:id.replace(/^bookself-class:/,''),name}))};
  if(path==='/api/homework/self-practice/tasks')return {tasks:[]};
  if(path==='/api/homework/self-practice/tasks/topics')return {topics:{micro:['2.1','2.2','2.3']}};
  if(path==='/api/homework/student-agenda')return {tasks:[{kind:'assignment',id:'demo-current',target:'mcq/demo-current',action:'继续作答',title:currentWork.title,course:'micro',dueAt:currentWork.dueAt,answered:0,total:2,rank:1}]};
  if(path==='/api/quest/companion-outfit')return {outfit:null};
  if(path==='/api/homework/companion/position')return {position:null};
  if(path==='/api/homework/self-practice/recall/agenda')return {items:[]};
  if(path==='/api/homework/learning'){
    const payload={assignments,submissions:role==='teacher'?submissions.map(s=>({...s,studentId:'bookself:'+s.studentId})):submissions,classes:role==='teacher'?classes():classes().slice(0,1),students:role==='teacher'?studentMemberships:[student],
    mistakes:data.mistakes.filter(m=>role==='teacher'||m.studentId===student.id).map(m=>({...m,topic:m.libraryUnit||'2.3',lessonReference:{unit:'micro-unit-2',topic:m.libraryUnit||'2.3'}})),insights:[]};
    return role!=='teacher'&&url.searchParams.get('view')==='mistakes'&&url.searchParams.get('mistakeBook')==='1'
      ?mistakeView(payload,{...student,role:'student'}):payload;
  }
  if(path==='/api/homework/assignments')return {assignments};
  if(path==='/api/homework/submissions')return {submissions};
  if(path==='/api/homework/classes')return {classes:role==='teacher'?classes():classes().slice(0,1)};
}
const port=Number(process.argv[2]||18836);
http.createServer(async(req,res)=>{
  const respond=(status,type,body)=>{res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; connect-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self' data:; frame-src 'self' blob: https://cg50promax.up.railway.app; form-action 'self'; base-uri 'none'"});res.end(body)};
  try{
    if(req.headers.host!=='127.0.0.1:'+port)return respond(403,'text/plain','Local preview only');
    const url=new URL(req.url,'http://127.0.0.1');
    const path=decodeURIComponent(url.pathname);
    // Closing this stream invalidates the simulated exam policy and hides the lesson.
    if(req.method==='GET'&&['/api/homework/companion/exam-events','/api/homework/companion/exam-watch'].includes(path)){
      res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store'});
      if(path.endsWith('/exam-watch'))res.write('event: policy\ndata: {"student":true,"scopes":[]}\n\n');
      else res.write(': connected\n\n');
      return;
    }
    if(req.method==='GET'&&(path==='/api/homework/library/board/stream'||path.startsWith('/api/homework/question-discussion/')&&path.endsWith('/events')))return respond(200,'text/event-stream','retry: 60000\n\n');
    // WebKit can fetch downloads outside page interception. Exercise the attachment response locally.
    if(path==='/api/homework/files/demo-pptx'&&req.method==='GET'&&url.searchParams.get('download')==='1'){
      res.setHeader('Content-Disposition',"attachment; filename*=UTF-8''slides.pptx");
      return respond(200,'application/vnd.openxmlformats-officedocument.presentationml.presentation','UI preview download fixture');
    }
    if(path==='/api/homework/files/demo-graph'&&req.method==='GET')return respond(200,'image/svg+xml',diagram);
    if(req.method!=='GET'&&req.method!=='HEAD'){
      if(req.headers['x-csrf-token']==='local-fixture'&&(
        path==='/api/homework/mcq/attempt/demo-current'||path.startsWith('/api/homework/mcq/attempt/demo-')||path==='/api/homework/library/notes'||path==='/api/homework/library/notes/export'||path==='/api/homework/question-bookmarks/demo-bookmark'||path==='/api/homework/question-blocks/demo-block'||path==='/api/homework/device/pause'||path==='/api/homework/assignments/demo-paper-draft/source'||path.startsWith('/api/homework/mistakes/')&&path.endsWith('/draft'))){
        let body='';
        for await(const chunk of req){body+=chunk;if(body.length>100000)return respond(413,'application/json','{}');}
        const payload=body?JSON.parse(body):{};
        if(path.endsWith('/demo-paper-draft/source')&&req.method==='PUT'){
          if(payload.sourceRevision!==draftWork.sourceRevision)return respond(409,'application/json',JSON.stringify({error:'草稿有更新'}));
          const {answerText, draftRubric}=payload;
          draftWork={...draftWork,answerText,draftRubric,sourceRevision:draftWork.sourceRevision+1};
          return respond(200,'application/json',JSON.stringify({assignment:draftWork}));
        }
        if(path==='/api/homework/device/pause'&&req.method==='POST'&&req.headers.referer?.startsWith('http://127.0.0.1:'+port+'/teacher/')){
          gradingPaused=payload.paused===true;
          return respond(200,'application/json','{}');
        }
        if(path==='/api/homework/question-blocks/demo-block'&&req.method==='DELETE'){
          blockedStudents=[];
          return respond(200,'application/json','{}');
        }
        if(path.startsWith('/api/homework/mcq/attempt/demo-')&&!path.endsWith('/demo-current')&&req.method==='POST'){
          const key=path.split('/').pop();
          const cur=extraAttempts.get(key)||{revision:1};
          const next={...cur,...payload,revision:cur.revision+1,updatedAt:new Date().toISOString()};
          extraAttempts.set(key,next);
          return respond(200,'application/json',JSON.stringify({attempt:next}));
        }
        if(path.endsWith('/demo-current')&&req.method==='POST'){
          if(payload.revision!==currentAttempt.revision)return respond(409,'application/json',JSON.stringify({error:'作答有更新'}));
          currentAttempt={...currentAttempt,...payload,revision:currentAttempt.revision+1,updatedAt:new Date().toISOString()};
          return respond(200,'application/json',JSON.stringify({attempt:currentAttempt}));
        }
        if(path.endsWith('/notes')&&req.method==='PUT'){
          const note={...payload,revision:(notes.get(payload.questionId)?.revision||0)+1};
          notes.set(payload.questionId,note);
          return respond(200,'application/json',JSON.stringify({note}));
        }
        if(path.endsWith('/export')&&req.method==='POST'){
          const note=notes.get(payload.questionId);
          if(note)return respond(200,'application/json',JSON.stringify({note,file:{id:'demo-ink-pdf',name:'示例手写'}}));
        }
        if(path.startsWith('/api/homework/mistakes/')&&path.endsWith('/draft')&&req.method==='PUT'){
          const draft={...payload,revision:(correctionDrafts.get(path)?.revision||0)+1};
          correctionDrafts.set(path,draft);
          return respond(200,'application/json',JSON.stringify({draft}));
        }
        if(path.endsWith('/demo-bookmark')&&req.method==='DELETE'){
          hasBookmark=false;return respond(200,'application/json','{}');
        }
      }
      if(req.method==='PATCH'&&req.headers['x-csrf-token']==='local-fixture'&&
        ['/api/teacher-portal/core/teacher/classes','/api/teacher-portal/core/teacher/workspace/class'].includes(path)){
        let text='';
        for await(const chunk of req){text+=chunk;if(text.length>4096)return respond(413,'application/json','{}');}
        const {id,classId,name,archived}=JSON.parse(text);
        const cls=demoClasses.find(c=>c.id===(id||classId));
        if(!cls)return respond(404,'application/json','{}');
        if(id&&typeof name==='string'&&name.trim())cls.name=name.trim();
        if(classId&&typeof archived==='boolean')cls.archived=archived;
        return respond(200,'application/json',JSON.stringify({class:cls}));
      }
      return respond(405,'application/json',JSON.stringify({error:'此操作尚未配置本地模拟写入'}));
    }
    if(path.startsWith('/api/')){
      const referrer=req.headers.referer;
      const role=(referrer?new URL(referrer).pathname.startsWith('/teacher/'):req.headers.cookie?.includes('preview-role=teacher'))?'teacher':'student';
      if(path==='/api/homework/library/questions'&&url.searchParams.get('view')==='bank'&&role==='teacher'){
        const {bankQuery}=await import('../../homework-server/bank-query.mjs');
        const db={list:async kind=>kind==='library-unit'?bankUnits:[],find:async()=>bankQuestions,
          query:async()=>({rows:bankQuestions.map(q=>({id:q.id,unitId:q.unitId,version:String(q.version||1),correct:4,total:10}))})};
        const data=await bankQuery({db,user:teacher,query:url.searchParams,canTeach:()=>true,canEdit:()=>true,forTeacher:q=>q});
        return respond(200,'application/json',JSON.stringify(data));
      }
      const value=fixture(url,role);
      return respond(value?200:404,'application/json',JSON.stringify(value??{error:'此功能尚未配置预览样本'}));
    }
    let relative=path.endsWith('/')?path.slice(1)+'index.html':path.slice(1);
    if(path==='/')relative='scripts/ui-preview/index.html';
    else if(path==='/implementation')return respond(200,'text/plain; charset=utf-8',await readFile(resolve(root,'scripts/ui-preview/IMPLEMENTATION.md')));
    else if(!allowedRoots.has(relative.split('/')[0])&&!allowedFiles.has(relative))return respond(404,'text/plain','Not found');
    const file=workspaceFile(relative);
    const type=types[extname(file)];
    if(!file.startsWith(resolve(root)+sep)||!type||relative.split('/').some(p=>p.startsWith('.')))return respond(404,'text/plain','Not found');
    if(path==='/teacher/homeroom-links.html')res.setHeader('Set-Cookie','preview-role=teacher; Path=/; SameSite=Strict');
    respond(200,type,await readFile(file));
  }catch{return respond(404,'text/plain','Not found')}
}).listen(port,'127.0.0.1',()=>console.log('Preview http://127.0.0.1:'+port+'/'));
