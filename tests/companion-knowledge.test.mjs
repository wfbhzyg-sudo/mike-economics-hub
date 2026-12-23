import {conceptNote} from '../homework-server/companion-economics.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {listInteractiveSlideTopics} from '../homework/interactive-slides-map.js';
import {retrieveLesson,standaloneTerm} from '../homework-server/companion-knowledge.mjs';
import {companionCourse} from '../homework-server/companion-course.mjs';
import readings from '../homework-server/economics-readings.json' with {type:'json'};

const user={id:'student',role:'student',classIds:['bookself-class:c','foreign']};
function fixture(course='macro'){
  const rows=[],releases=[],calls=[];
  for(const [id,topic] of Object.entries(readings[course].topics)){
    const unit=course+'-unit-'+id[0];
    if(!rows.some(r=>r.id===unit)){
      rows.push({id:unit,owner:'owner',type:'library-unit',topics:[],resources:[
        {kind:'slides',audience:'class'},{kind:'textbook',audience:'class',fileId:'course-file-'+readings[course].book},
        {kind:'key-original',audience:'teacher',content:'SECRET'}]});
      releases.push({unitId:unit,owner:'sharing-teacher',libraryOwner:'owner',classIds:['c']});
    }
    rows.at(-1).topics.push({id,textbook:topic.pages,chapterKey:'ap-'+course+'economics:'+topic.chapter,teacherNotes:'SECRET',focus:{examples:['SECRET']}});
  }
  const db={
    getMany:async(ids,client,kind)=>{calls.push(kind);return rows.filter(u=>ids.includes(u.id));},
    find:async(kind,{unitId})=>{calls.push(kind);return releases.filter(r=>unitId.includes(r.unitId));}
  };
  const ask=(message,extra={})=>retrieveLesson({db,user,course:{id:course,classes:['c']},message,...extra});
  return {db,rows,releases,calls,ask};
}

test('all 78 topics bind real student slides, released books and teaching concepts without exercises',async()=>{
 const pilots={macro:fixture('macro'),micro:fixture('micro')};
 const slides=listInteractiveSlideTopics();
 assert.equal(slides.length,78);
 for(const {course,topicId:id,file} of slides){
   const {ask}=pilots[course];
   const [hit]=await ask('Topic '+id);
   assert.equal(hit.topic,id);
   for(const key of ['slides','handout','bookself','focus'])assert.ok(hit[key],course+id+' '+key);
   const page=readings[course].topics[id].slide;
   const html=readFileSync(new URL('../assets/interactive-slides/'+file,import.meta.url),'utf8');
   const slide=JSON.parse(html.match(/^const SLIDES = (.*);$/m)[1])[page-1];
   assert.ok(slide.html.includes(hit.slides),file+" "+hit.slides);
   assert.doesNotMatch(slide.badgeZh,/真题|练习|简答|自测|考题/);
   assert.doesNotMatch(JSON.stringify(hit),/SECRET|correctOptions|scoringPoints|teacherNotes/);
   const [guarded]=await ask('Topic '+id,{practice:true});
   assert.ok(guarded.handout&&!guarded.focus&&!guarded.slides&&!guarded.bookself);
 }
});
test('tag ambiguity, current question, bilingual lookup and recent follow-ups stay within a course',async()=>{
 const {ask,calls}=fixture();
 assert.deepEqual((await ask('货币市场和可贷资金市场的纵轴有什么区别')).map(x=>x.topic).sort(),['4.5','4.7']);
 assert.deepEqual(calls,['library-unit','library-release']);
 for(const [message,id] of [['interest rate 怎么影响bond price','4.1'],['interest rate 怎么影响MD','4.5'],['fiscal policy','3.8']])
   assert.equal((await ask(message,{practice:true}))[0].topic,id);
 assert.equal((await ask('再举个例子',{history:[{role:'user',content:'MD'}]}))[0].topic,'4.5');
 assert.deepEqual(await ask('command'),[]);
 assert.ok(standaloneTerm({id:'macro'},'Fiscal policy?'));
 assert.ok(!standaloneTerm({id:'macro'},'Fiscal policy 是不是选 A'));
 const md='interest rate 怎么影响MD';
 assert.match(conceptNote('macro',await ask(md),md),/货币需求量.*沿货币需求曲线/);
 assert.equal(conceptNote('macro',await ask(md),md+'和债券'),'');
 const micro=fixture('micro');
 for(const [q,key] of [['负外部性和社会成本图怎么读？',/MSC 高于 MSB/],['短期生产中价格低于ATC就一定要停产吗？',/等于 min AVC 时，生产与停产的亏损相同/]]){
   assert.match(conceptNote('micro',await micro.ask(q),q),key);
   assert.equal(conceptNote('micro',[],q),'');
 }
 const compare='比较优势和绝对优势的区别？';
 const refs=await micro.ask(compare);
 assert.match(conceptNote('micro',refs,compare),/双方都没有严格/);
 assert.equal(conceptNote('macro',refs,compare),'');
 assert.equal(conceptNote('micro',[],compare),'');
 assert.equal(conceptNote('micro',refs,compare+'请举例'),'');
 assert.match((await micro.ask('Topic 4.5'))[0].title,/寡头/);
 assert.match((await ask('Topic 4.5'))[0].title,/货币/);
 assert.equal((await micro.ask('需求弹性和斜率的单位怎么区别'))[0].topic,'2.3');
 assert.equal((await micro.ask('短期停产和退出的区别'))[0].topic,'3.6');
});
test('release revocation, owner change, class scope, resource visibility and nonpilot isolation',async()=>{
 const {rows,releases,ask}=fixture();
 const r=releases[3],u=rows[3];
 assert.ok((await ask('MD'))[0].handout);
 u.resources.forEach(s=>s.audience='teacher');
 const [hit]=await ask('MD');
 assert.ok(hit.focus&&!hit.slides&&!hit.handout&&!hit.bookself);
 r.classIds=['foreign'];assert.deepEqual(await ask('MD'),[]);
 r.classIds=['c'];r.libraryOwner='other';assert.deepEqual(await ask('MD'),[]);
 r.libraryOwner='owner';assert.deepEqual(await ask('MD',{user:{...user,classCourses:{c:'micro'}}}),[]);
 assert.deepEqual(await ask('MD',{course:{id:'psychology',classes:['c']}}),[]);
 assert.deepEqual(await ask('MD',{user:{...user,role:'teacher'}}),[]);
 releases.length=0;assert.deepEqual(await ask('MD'),[]);
});
test('server binds an image-only question, ignores a forged class or topic, and protects original data',async()=>{
 const {ask,db}=fixture();
 db.get=async()=>({published:true,courseId:'macro',classIds:['c'],rubric:[{id:'1',lessonUnit:'macro-unit-4',lessonTopic:'4.5',answer:'SECRET',questionImages:['PRIVATE']}]});
 const ctx={user,db,assessment:'work:example',requested:'micro',libraryTopic:'2.1',questionId:'1',availableClasses:async()=>[{id:'c',course:'macro',courseName:'Macro',managed:true}]};
 const course=await companionCourse(ctx);
 assert.deepEqual(course.lesson,{unit:'macro-unit-4',topic:'4.5'});
 assert.doesNotMatch(JSON.stringify(course),/SECRET|PRIVATE/);
 assert.equal((await ask('这一节的重点是什么',{course,practice:true}))[0].topic,'4.5');
 await assert.rejects(companionCourse({...ctx,user:{...user,classIds:['foreign']}}),e=>e.status===403);
});
