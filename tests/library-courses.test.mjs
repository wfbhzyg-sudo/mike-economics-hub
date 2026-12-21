import assert from 'node:assert/strict';
import test from 'node:test';
import {libraryCourses, subjectSwitcher, namedCourse} from '../homework/course-scope.js';
import {subjectInfo,unitIdentity} from '../homework/subject-catalog.js';
import {paperPool,makePaper} from '../teacher/balanced-paper.js';
import {packPickerUnit} from '../homework/library-navigation.js';
import {readBankDraft} from '../teacher/question-bank.js';

test('all five loaded subjects are selectable in the bank and paper builder',()=>{
 const courses=['micro','macro','igcse-0455','psychology','environmental-science'];
 const units=courses.map(id=>({id:id+'-unit-1'})).reverse();
 const labels=libraryCourses(units);
 assert.deepEqual([...labels.keys()],courses);
 const course='environmental-science';
 assert.equal(labels.get(course),'AP 环境科学');
 assert.equal(subjectInfo(course).unitLabels.length,9);
 assert.deepEqual(unitIdentity(course+'-unit-9'),{course,number:9});
 assert.equal(unitIdentity(course+'-unit-10'),null);
 for(const name of ['AP Environmental Science','AP Environmental Sciences','环境科学','APES'])assert.equal(namedCourse(name),course);
 assert.equal(namedCourse('landscapes'),'');
 const qs=Array.from({length:7},(_,i)=>({id:'q'+i,unitId:course+'-unit-9',status:'ready',type:'choice',topic:'9.1',questionImages:['f'],skill:(i+1)+'.A'}));
 const pool=paperPool([...qs,{...qs[0],id:'other',unitId:'psychology-unit-1'}],{course,topics:['9.1']});
 assert.deepEqual(pool.map(r=>r.group),['1','2','3','4','5','6','7']);
 assert.equal(makePaper(pool,{count:7,frq:0}).length,7);
});
test('bank labels and saved filters follow visible units even before static registration',()=>{
 const id='new-class',units=[{id:id+'-unit-1',courseName:'A & B <test>'},{id:id+'-unit-2'},{id:'macro-unit-1',archived:true},{id:'invalid'}];
 const labels=libraryCourses(units);
 assert.deepEqual([...labels.keys()],[id]);
 assert.match(subjectSwitcher([...labels.keys()],id,{labels}),/A &amp; B &lt;test&gt;/);
 const draft={getItem:()=>JSON.stringify({filters:{course:id}})};
 assert.equal(readBankDraft(draft,'teacher',[],labels).course,id);
 assert.equal(readBankDraft(draft,'teacher',[],libraryCourses([{id:'micro-unit-1'}])).course,'all');
});

test('a selected class defaults the pack picker without blocking another authorized subject',()=>{
 const micro={id:'micro-unit-1'},env={id:'environmental-science-unit-9'},units=[env,micro];
 assert.equal(packPickerUnit(units,'',env.id,'micro'),micro);
 assert.equal(packPickerUnit(units,env.id,micro.id,'micro'),env);
 assert.equal(packPickerUnit(units,'',env.id,''),env);
 assert.throws(()=>packPickerUnit([micro],env.id,'','micro'),/单元已不可用/);
});
