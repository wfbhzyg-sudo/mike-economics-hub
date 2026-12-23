import test from 'node:test';
import assert from 'node:assert/strict';
import {companionCourse,scopeDecision} from '../homework-server/companion-course.mjs';

const courses=['micro','psychology','human-geography'];
const classes=courses.map(course=>({id:'class-'+course,managed:true,course,courseName:course}));
const user={id:'student',role:'student',classIds:classes.map(c=>c.id)};
const records=new Map([
 ['paper',{published:true,libraryCourse:'psychology',classIds:['class-psychology'],rubric:[{id:'q1',prompt:'Visible prompt',answer:'private answer'}]}],
 ['mock',{type:'self-practice-attempt',studentId:'student',course:'human-geography',questions:[{id:'q1',prompt:'Visible mock',answer:'secret'}]}]
]);
const resolve=(params,actor=user)=>companionCourse({user:actor,db:{get:id=>records.get(id)},availableClasses:async()=>classes,...params});
test('exercise identity supplies the teaching subject and only the student stem',async()=>{
 for(const [assessment,expected,stem] of [['work:paper','psychology','Visible prompt'],['mock:mock','human-geography','Visible mock']]){
   const result=await resolve({assessment,requested:'micro',questionId:'q1'});
   assert.equal(result.id,expected);assert.equal(result.stem,stem);assert(!/private answer|secret/.test(JSON.stringify(result)));
 }
 await assert.rejects(resolve({assessment:'work:paper',questionId:'missing'}));
 await assert.rejects(resolve({assessment:'mock:mock'},{...user,id:'other'}));
 await assert.rejects(resolve({assessment:'work:paper'},{...user,classIds:[]}));
 await assert.rejects(resolve({requested:'biology'}));assert.equal((await resolve({})).id,'@general');
});

test('scope alias is boolean, course-specific and never overrides a denial',()=>{
 const raw={topic:'subject',allow:true,answerOnly:false,exercise:true,target:'a prompt'};
 assert.deepEqual(scopeDecision(raw,'subject'),{...raw,allowed:true});
 assert.equal(scopeDecision({...raw,topic:'platform'},'economics').allowed,true);
 assert.equal(scopeDecision({...raw,topic:'other',allow:false},'subject').allowed,false);
 for(const patch of [{allowed:false},{allowed:'false'},{allow:'true'},{topic:'other'},{topic:'economics'},{exercise:undefined},{answerOnly:'false'}]){
  assert.throws(()=>scopeDecision({...raw,...patch},'subject'),e=>e.status===503);
 }
});
