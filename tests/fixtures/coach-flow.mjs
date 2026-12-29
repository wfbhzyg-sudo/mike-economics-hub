import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {setTimeout as wait} from 'node:timers/promises';
import {bankDraftQuestion} from '../../homework/library-draft.js';
import {countsForAverage} from '../../homework/learning-model.js';

export async function checkCoach({teacher,student,outsider,pool,schema,cls,actor}){
 const put=(kind,row)=>pool.query('INSERT INTO '+schema+'.records (id,kind,data) VALUES ($1,$2,$3) ON CONFLICT (id) DO UPDATE SET data=excluded.data',[row.id,kind,row]);
 const studentId=(await student.request('me')).user.id;
 const unit={id:'micro-unit-4',owner:actor.id,title:'U4',topics:[{id:'4.2',title:'Monopoly'}]};
 await put('class',{...cls,teacherId:actor.id,name:'AP Microeconomics',course:'micro'});
 await put('library-unit',unit);
 const questions=[];
 for(let i=0;i<7;i++){
   const q={id:'coach-q-'+i,owner:actor.id,unitId:unit.id,topic:'4.2',source:'U4',number:i+1,type:'choice',status:'ready',version:1,optionLabels:['A','B','C','D'],answer:'A',questionImages:['coach-img-'+i]};
   await put('library-question',q);questions.push(q);
   await put('file',{id:q.questionImages[0],purpose:'question',mime:'image/png',owner:actor.id});
 }
 const rubric=questions.slice(0,2).map((q,n)=>bankDraftQuestion(q,unit,n));
 const at=new Date().toISOString();
 await put('assignment',{id:'coach-paper',title:'Monopoly',published:true,publishedAt:at,version:1,teacherId:actor.id,rubric,classIds:[cls.id]});
 await put('submission',{id:'coach-sub',assignmentId:'coach-paper',studentId,status:'published',submittedAt:at,choices:{1:'B',2:'C'},version:1,publishedGrade:{total:0},rubricSnapshot:rubric});
 await put('settings',{id:'model-settings',cloudConsent:false});
 await student.request('coach','GET',undefined,403);
 let data;
 for(let i=0;i<30;i++){
   data=await teacher.request('coach');
   if(!data.pending)break;
   await wait(80);
 }
 const plan=data.classes.find(c=>c.id===cls.id);
 assert.equal(plan?.total,1);
 const request={action:'send',cls:cls.id,key:randomUUID(),version:plan.version,cycle:plan.cycle,group:'all',due:data.due};
 await teacher.request('coach','POST',request,403,{'X-CSRF-Token':''});
 const {receipt}=await teacher.request('coach','POST',request);
 const aid=receipt.items[0].aid;
 const path='mcq/attempt/'+aid;
 const paper=(await student.request(path)).assignment;
 assert.equal(paper.questions.length,3);
 assert(!paper.questions.some(q=>q.answer||q.correctOptions?.length));
 const denied=await outsider.scanRequest(path,'GET');
 assert([403,404].includes(denied.status));
 const {submittedId}=await student.request(path+'/submit','POST',{revision:0,answers:{1:'A',2:'A',3:'A'}});
 await teacher.request('coach','POST',{action:'undo',id:receipt.id},409);
 const records=await pool.query('SELECT id,data FROM '+schema+'.records WHERE id=ANY($1)',[[aid,submittedId]]);
 const get=id=>records.rows.find(r=>r.id===id).data;
 assert.equal(get(submittedId).publishedGrade.total,3);
 assert.equal(countsForAverage(get(aid)),false);
}
