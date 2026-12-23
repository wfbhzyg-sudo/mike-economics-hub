import {classKey,singleClassCourse,courseLabel} from '../homework/course-scope.js';
import {subjectInfo} from '../homework/subject-catalog.js';
import {courseTopics,supportsLessons} from './companion-knowledge.mjs';
import {memoryScope,summarize} from './tutor-memory.mjs';
import {readSignals} from './tutor-memory-query.mjs';
import {studentCanReadUnit} from './library-model.mjs';
import {assert,requireTeacher} from './validation.mjs';
import {recommend} from './tutor-class-bank.mjs';

const minimum=5;
export function pilotClasses(user,classes){
 if(user.role!=='teacher')return [];
 return classes.flatMap(c=>{
   const course=singleClassCourse(c);
   if(c.teacherId!==user.id||!classKey(c.id)||!supportsLessons(course)||c.archivedAt||c.deletedAt||
      c.active===false||user.managedCourseIds&&!user.managedCourseIds.includes(course))return [];
   return [{id:c.id,course,name:c.name,subject:courseLabel(course)}];
 });
}

// One vote per current member per topic. Questions can guide teaching but never
// increase the number of learners with observed errors.
export function classPriorities(course,topics,learners){
 const counts=new Map(topics.map(t=>[t.id,{t,n:0,focus:0,check:0,retry:0,asked:0,skills:new Map()}]));
 for(const {plans,asked} of learners){
   for(const topic of asked)if(counts.has(topic))counts.get(topic).asked++;
   for(const {topic,diagnosis:d} of plans){
     if(!d||!counts.has(topic))continue;
     const r=counts.get(topic);
     r.n++;
     if(d.stage==='focus'){
       r.focus++;
       if(d.skill)r.skills.set(d.skill,(r.skills.get(d.skill)||0)+1);
     }else if(d.stage==='check')r.check++;
     else if(['transfer','improving'].includes(d.stage))r.retry++;
   }
 }
 const rows=[];
 for(const {t,n,focus,check,retry,asked,skills} of counts.values()){
   if(n<minimum)continue;
   const common=x=>x>=3&&x*3>=n;
   const stage=common(focus)?'focus':common(focus+check)?'check':common(retry)?'transfer':null;
   if(!stage)continue;
   const affected=stage==='focus'?focus:stage==='check'?focus+check:retry;
   const [code,votes]=[...skills].sort((a,b)=>b[1]-a[1])[0]||[];
   const skill=votes>=3&&stage==='focus'?subjectInfo(course)?.skills?.find(s=>s.id===Number(String(code).split('.')[0])):null;
   const frequent=asked>=minimum;
   const anchor=t.discussion||'请用一个生活情境解释「'+t.title+'」，并指出适用条件。';
   const lead=stage==='transfer'?'换一个情境，先让学生独立解释，再对照原条件。':
     stage==='check'?'先用一道新题独立作答，核对是读题失误还是概念混淆。':
     frequent?'先匿名收集两种不同的回答，请全班核对各自的假设。':'先让学生写下判断依据，再对照定义找出缺少的条件。';
   const tip=skill?skill.practice:'只改变一个条件，请学生说出结论是否改变及理由。';
   rows.push({topic:t.id,title:t.title,stage,n,affected,frequent,skill:skill?.name||'',
     target:skill?code:null,anchor,advice:lead+tip,
     followup:stage==='transfer'?'下节课再换一道题，检查能否独立迁移。':'课末再测一道同章新题，收集理由，下一课复看反复出错人数。'});
 }
 const rank={focus:3,check:2,transfer:1};
 return rows.sort((a,b)=>rank[b.stage]-rank[a.stage]||b.affected-a.affected||
   b.affected/b.n-a.affected/a.n||Number(b.frequent)-Number(a.frequent)).slice(0,3);
}

export async function classCoach({db,user,availableClasses,availableStudents,canTeach,classId}){
 requireTeacher(user);
 const selected=pilotClasses(user,await availableClasses()).find(c=>c.id===classId);
 assert(selected,'该教学班不可用，请重新打开学习伙伴',403);
 const {course}=selected,key=classKey(classId),keys=[key,'bookself-class:'+key];
 const roster=new Map();
 for(const s of await availableStudents()){
   if(!s.id||s.id===db.excludedStudentId||s.role&&s.role!=='student'||!s.classIds?.some(c=>classKey(c)===key))continue;
   roster.set(s.id,memoryScope({id:s.id,role:'student',classIds:[key]},{id:course,classes:[key]}));
 }
 const result={classId,course,size:roster.size,items:[]};
 if(roster.size<minimum)return result;
 const catalog=courseTopics(course),ids=[...new Set(catalog.map(t=>t.unit))];
 const [units,releases,records]=await Promise.all([
   db.getMany(ids,undefined,'library-unit'),db.find('library-release',{unitId:ids}),
   db.getMany([...roster.values()].map(s=>s.id),undefined,'tutor-memory')
 ]);
 const bank=new Map(units.filter(u=>u.type==='library-unit'&&!u.deletedAt&&!u.draft&&canTeach(u,user)&&
   studentCanReadUnit(u,{classIds:[key]},releases)).map(u=>[u.id,u]));
 const topics=catalog.filter(t=>bank.get(t.unit)?.topics?.some(x=>x.id===t.id));
 const saved=new Map(records.map(r=>[r.id,r]));
 const members=new Map();
 for(const [id,scope] of roster){
   const state=saved.get(scope.id);
   if(state?.enabled===false)continue;
   // A course-wide memory spanning multiple sections cannot be attributed to
   // just this section. Never look up raw chats or backfill another roster.
   members.set(id,{scope,history:state?.roster===scope.roster?state:null,papers:[]});
 }
 if(!topics.length||members.size<minimum)return result;
 const since=new Date(Date.now()-180*86400000).toISOString();
 const papers=await readSignals(db,[...members.keys()],course,since,true,{teacherId:user.id,keys});
 for(const p of papers)members.get(p.learner)?.papers.push(p);
 const learners=[];
 for(const {scope,papers,history} of members.values()){
   const asked=new Set((history?.events||[]).filter(e=>e.at>=since).map(e=>e.topic));
   const practice=(history?.practice||[]).filter(p=>p.at>=since&&p.question&&typeof p.correct==='boolean');
   learners.push({asked,plans:summarize(scope,papers,[],topics,'',practice)});
 }
 const priorities=classPriorities(course,topics,learners);
 if(priorities.length)result.items=await recommend(db,bank,topics,priorities,keys,course);
 return result;
}
