import test from 'node:test';
import assert from 'node:assert/strict';
import {createStudentAssignmentCards} from '../homework/student-assignment-cards.js';
import {assignmentState} from '../homework/learning-model.js';
const now=Date.parse('2026-11-10T12:00:00Z');
const assignment={id:'a',dueAt:'2026-11-10T11:00:00Z'};
test('Closed unsubmitted work does not compete with actionable tasks; explicit late permission restores it',()=>{
 assert.equal(assignmentState(assignment,[],now).key,'closed');
 assert.equal(assignmentState({...assignment,allowLate:true},[],now).label,'可补交');
 const returned={id:'r',assignmentId:'a',status:'returned',submittedAt:'2026-11-09'};
 assert(assignmentState(assignment,[returned],now).canSubmit);
 assert.equal(assignmentState(assignment,[returned],now).key,'todo');
});
test('A newer allowed draft is resumable without hiding a previous effective grade',()=>{
 const submitted={id:'s',assignmentId:'a',status:'published',submittedAt:'2026-11-09T12:00:00Z'};
 const draft={id:'d',assignmentId:'a',status:'draft',updatedAt:'2026-11-10T12:00:00Z'};
 const open={id:'a',allowResubmit:true};
 const state=assignmentState(open,[submitted,draft],now);
 assert.equal(state.key,'done');
 assert.equal(state.latest.id,submitted.id);
 assert.equal(state.draft.id,draft.id);
 assert.equal(state.canSubmit,true);
 assert.equal(assignmentState(open,[submitted,{...draft,updatedAt:'2026-11-08'}],now).key,'done');
 assert.equal(assignmentState({...open,allowResubmit:false},[submitted,draft],now).key,'done');
 assert.equal(assignmentState(assignment,[submitted,draft],now).key,'done');
});
test('Assignment dots distinguish stages within a single queue and keep the mock phase on retakes',()=>{
 const state={submissions:[],assignmentSearch:'',assignmentFilter:'todo'};
 const blank=()=>'';
 const {studentCard,mockCard}=createStudentAssignmentCards({
   state,h:String,date:blank,link:blank,publicationLabel:blank
 });
 const past='2020-01-01T00:00:00Z',future='2099-01-01T00:00:00Z';
 const card=opts=>studentCard({id:'a',title:'A',format:'mcq',dueAt:future,...opts},new Map());
 assert.match(card({}),/data-stage="todo">待完成</);
 assert.match(card({attemptProgress:{started:true,index:0}}),/data-stage="active">进行中</);
 assert.match(card({dueAt:past,allowLate:true}),/data-stage="makeup">可补交</);
 assert.match(card({dueAt:past}),/data-stage="closed">已截止</);
 assert.match(card({opensAt:future}),/data-stage="waiting">尚未开放</);
 const retake={id:'b',title:'B',course:'micro',retake:true,dueAt:past};
 assert.match(mockCard(retake),/data-stage="closed">个人补考 · 未开考已截止</);
 assert.match(mockCard({...retake,progress:{deadlineAt:future}}),/data-stage="active">个人补考 · 进行中</);
 state.assignmentFilter='done';
 assert.match(mockCard({...retake,gradedAttemptId:'s'}),/data-stage="done">已出分</);
});

test('Student cards use one label pair, keep their deadlines and preserve the right action',()=>{
 const {studentCard,mockCard}=createStudentAssignmentCards({
   state:{submissions:[],assignmentSearch:'',assignmentFilter:'todo'},h:String,date:()=> '12/31',
   link:(route,text)=>'<a href="#'+route+'">'+text+'</a>',publicationLabel:()=>'<time>布置 12/15</time>'
 });
 const common={id:'a',title:'A',course:'micro',dueAt:'2099-12-31'};
 for(const [format,label] of [['mcq','作业'],['mixed','作业'],['upload','作业'],['score','线下成绩'],['mock','闭卷模考']]){
   const html=format==='mock'?mockCard(common):studentCard({...common,format},new Map());
   assert.match(html,/class="subject-tag" data-subject="micro" data-subject-tone="blue">AP 微观<\/span><span class="assessment-badge"/);
   assert.equal(html.match(/class="assessment-badge"/g).length,1);
   assert(html.includes('>'+label+'</span>'));
   assert(html.includes('<span>截止 12/31</span>'));
   assert.equal(html.includes('布置 12/15'),format!=='mock');
   if(format==='score')assert(!html.includes('<a '));
   if(format==='mock')assert(html.includes('href="#mock-task/a"'));
 }
 const late=studentCard({...common,dueAt:'2020-01-01',format:'mcq'},new Map());
 assert.match(late,/href="#submit\/a\?view=questions">查看题目/);
});
