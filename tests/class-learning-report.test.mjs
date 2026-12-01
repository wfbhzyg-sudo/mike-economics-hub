import test from 'node:test';
import assert from 'node:assert/strict';
import {classLearningReport,topicMatrix,renderClassReport} from '../homework/class-learning-report.js';
import {classTopicMarks} from '../homework-server/class-topic-marks.mjs';
import {createStore} from '../homework-server/store.mjs';

test('the first graded attempt supplies topic evidence while current work supplies student averages',()=>{
  const assignment={id:'a',title:'作业'},grade={total:3,maxPoints:4};
  const attempts=[{id:'redo',publishedGrade:grade},{id:'first',publishedGrade:{total:0}},{id:'returned',status:'returned',publishedGrade:{total:2}}];
  const people=[{id:'s',name:'S'},{id:'n',name:'N'}];
  const rows=people.map((student,i)=>({student,cells:i?[]:[{assignment,record:{attempts,grade},status:'graded'}],missing:0,needsReview:0,openCorrections:0}));
  const r=classLearningReport({assignments:[assignment],rows,diagnoses:[]},{name:'C'});
  assert.deepEqual(r.firstIds,['first']);assert.equal(r.average,75);assert.equal(r.graded,1);
  const topics=['micro','macro'].map(subject=>({key:subject+'-unit-1/1.2',topic:'1.2',unit:subject+'-unit-1',name:'Topic'}));
  const [a,b]=topics.map(t=>t.key);
  r.matrix=topicMatrix(people,[{topics,cells:[['s',a,0,1,1],['s',b,1,2,1]]},{topics:[],cells:[['s',a,3,4,1]]}]);
  assert.deepEqual(r.matrix.columns.map(t=>t.key),[a,b]);
  assert.deepEqual(r.matrix.people[0].cells.get(a),{earned:3,max:5,n:2});
  assert.equal(r.matrix.people[1].cells.size,0);
  assert.match(renderClassReport(r),/无逐题成绩/);
});

test('topic numbering is numeric and the lowest-scoring topic stays independently identified',()=>{
  const people=[{id:'s',name:'Student'}];
  const topics=['2.1','1.10','1.2'].map(topic=>({topic,key:topic,name:topic,unit:'micro-unit-'+topic.split('.')[0]}));
  const matrix=topicMatrix(people,[{topics,cells:[['s','1.10',0,1,1],['s','2.1',1,1,1],['s','1.2',1,1,1]]}]);
  assert.deepEqual(matrix.columns.map(t=>t.topic),['1.2','1.10','2.1']);
  const r=classLearningReport({rows:[],assignments:[],diagnoses:[]},{name:'Class'});
  assert.match(renderClassReport({...r,matrix}),/当前最低\s+Topic 1\.10/);
});

const url=process.env.TEST_DATABASE_URL;
test('class topic query respects class and teacher boundaries, original grade and versioned question mappings',{skip:!url},async()=>{
  const schema='topic_marks_'+process.pid+'_'+Date.now(),db=createStore(url,schema);
  try{
    await db.init();
    await db.put('assignment',{id:'a',teacherId:'t',classIds:['bookself-class:C','D'],course:'micro',published:true});
    await db.put('library-unit',{id:'micro-unit-2',topics:[{id:'2.1',name:'Demand'}]});
    await db.put('library-question',{id:'bank',version:2,unitId:'micro-unit-2',topic:'2.1'});
    const first={total:2,questions:[{id:'1',score:0,maxPoints:1},{id:'1',score:1,maxPoints:1},{id:'2',score:2,maxPoints:4},{id:'stale',score:1,maxPoints:1}]};
    const sub={id:'grade',studentId:'s',assignmentId:'a',classIds:['C'],status:'published',gradeHistory:[first],publishedGrade:{total:3,questions:[{id:'1',score:1,maxPoints:1}]},
      rubricSnapshot:[{id:'1',lessonUnit:'micro-unit-2',lessonTopic:'2.1'},{id:'2',libraryQuestionId:'bank',libraryVersion:2},{id:'stale',libraryQuestionId:'bank',libraryVersion:1}]};
    await db.put('submission',sub);await db.put('submission',{...sub,id:'other',studentId:'x',classIds:['D']});
    await db.put('submission',{...sub,id:'absent',publishedGrade:{absent:true,total:0}});
    const marks=await classTopicMarks(db,'t','C',['grade','other','absent','grade']);
    assert.deepEqual(marks.cells,[['s','micro-unit-2/2.1',2,5,2]]);assert.equal(marks.topics[0].name,'Demand');
    assert.deepEqual((await classTopicMarks(db,'other-teacher','C',['grade'])).cells,[]);
  }finally{await db.query('DROP SCHEMA IF EXISTS '+schema+' CASCADE');await db.pool.end();}
});
