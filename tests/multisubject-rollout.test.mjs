import test from 'node:test';
import assert from 'node:assert/strict';
import {checkContent} from '../scripts/check-curriculum.mjs';
import {assignmentCourse,conflictingCourse} from '../homework/course-scope.js';
import {reportScope} from '../homework-server/student-report-analysis.mjs';
import {matchedChapterKeys} from '../homework-server/review-links.mjs';
import {summaryPdf} from '../homework-server/course-summary-pdf.mjs';

test('管理端课程目录可以核对非数字技能和第十二单元，无须加入前端静态课程表',()=>{
  const id='igcse-geography',unitId=id+'-unit-12';
  const catalog=[{id,curriculum:{skillDefinitions:[{id:1,code:'AO1',name:'读图',choice:true}]}}];
  const question={id:'Q1',unitId,topic:'12.1',skill:'AO1',type:'choice',answer:'A',status:'ready',questionImages:['diagram']};
  const batch={units:[{id:unitId,topics:[{id:'12.1'}]}],files:[{id:'diagram'}],questions:[question]};
  assert.equal(checkContent(batch,{},catalog).questions,1);
  assert.throws(()=>checkContent(batch,{}),/Q1/);
  assert.throws(()=>checkContent({...batch,questions:[{...question,skill:'AO2'}]}, {},catalog),/Q1/);
  assert.throws(()=>checkContent({...batch,files:[]},{},catalog),/Q1/);
});
test('显式学科冲突与未配置学科回跳独立于显示名称',()=>{
  const a={courseId:'igcse-geography',libraryUnit:'micro-unit-1'};
  assert.equal(conflictingCourse(a),true);assert.equal(assignmentCourse(a),'unknown');
  assert.deepEqual(matchedChapterKeys({knowledge:'elasticity'},'igcse-geography'),[]);
});
test('同班同生的报告缓存按学科区分，空学科复用旧链接的缓存',()=>{
  const old=new URLSearchParams({student:'a',class:'c',period:'4w'}),newScope=course=>{
    const query=new URLSearchParams(old);query.set('course',course);return reportScope('teacher',query);
  };
  assert.equal(newScope(''),reportScope('teacher',old));assert.notEqual(newScope('micro'),newScope('geography'));
});
test('班主任中文报告可以导出为 PDF 和单人 PNG',async()=>{
  const room={term:'2026 秋',name:'行政班甲'},roster=[{name:'测试学生',rows:[{
    teacherName:'任课教师',courseName:'地理',className:'教学一班',period:'4w',publishedAt:'2026-12-09',graded:1,average:0,comment:'已有一份记录。'
  }]}];
  const pdf=await summaryPdf(room,roster);assert.equal(pdf.subarray(0,4).toString(),'%PDF');
  const png=await summaryPdf(room,roster,'png');assert.equal(png.subarray(1,4).toString(),'PNG');
});
