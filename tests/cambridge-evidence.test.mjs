import test from 'node:test';
import assert from 'node:assert/strict';
import {studentPerformance} from '../homework-server/student-performance.mjs';
import {cambridgeCourse,cambridgeEvidenceMarkup} from '../homework/cambridge-evidence.js';

test('0455 keeps the original mark, links a standalone subquestion and excludes AP submissions',()=>{
  const classes=[{id:'c',managed:true,course:cambridgeCourse,courseName:'IGCSE Economics'}];
  const works=['a','b','ap'].map(id=>({id,title:id,published:true,libraryCourse:id==='ap'?'micro':cambridgeCourse,classIds:id==='ap'?['micro']:['c']}));
  const subs=works.map(({id},i)=>({
    id:'submission-'+id,assignmentId:id,studentId:'student',submittedAt:'2026-12-09',status:'published',
    rubricSnapshot:[{id:'1',type:'short',libraryQuestionId:'q'+id,skill:'2',cambridgeItem:{step:'reasoning',source:'Paper 2',number:(i+1)+'d',topic:'2.1'}}],
    publishedGrade:{total:5,maxPoints:5,scoreSources:{first:i===0?1:5},questions:[{id:'1',score:i===0?1:5,maxPoints:5}]}
  }));
  const both=studentPerformance(subs,works,[],classes);
  const cie=both.find(p=>p.course===cambridgeCourse);
  assert.equal(cie.index.value,60);
  assert.equal(cie.index.level,4);
  assert.deepEqual(cie.diagnosticTasks.map(g=>[g.count,g.earned,g.possible]),[[2,6,10]]);
  assert.deepEqual(cie.diagnosticTasks[0].losses.map(x=>[x.submissionId,x.number]),[['submission-a','1d']]);
  assert.equal(cie.axes[1].count,2);
  assert.match(cambridgeEvidenceMarkup(cie,String),/#result\/submission-a\/1/);
  assert.equal(cambridgeEvidenceMarkup(both.find(p=>p.course==='micro'),String),'');
  const single=studentPerformance(subs.slice(0,1),works,[],classes).find(p=>p.course===cambridgeCourse);
  assert.equal(single.index,null);
  assert.equal(single.diagnosticTasks[0].band,null);
});
