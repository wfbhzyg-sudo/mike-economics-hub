import {Readable} from 'node:stream';
import assert from 'node:assert/strict';
import {unit,teacher,sample} from './print-bank.mjs';
import {createLibrary} from '../../homework-server/library.mjs';
import {assignmentRoutes} from '../../homework-server/assignment-routes.mjs';
import {bankDraftQuestion} from '../../homework/library-draft.js';
export const originals=[sample[0],sample[3],sample[16]];
export async function draftFixture(db,sendQuestionPaper){
 const records=new Map();
 db||={
  get:async id=>structuredClone(records.get(id)),
  getMany:async ids=>ids.map(id=>records.get(id)).filter(Boolean),
  put:async(kind,value)=>records.set(value.id,structuredClone(value)),audit:async()=>{},find:async()=>[],
  bankExportPapers:async()=>{const a=records.get('sample-draft');return a.deletedAt?[]:[{id:a.id,title:a.title,published:false,editRevision:a.editRevision}]},
  tx:async fn=>fn({query:async()=>{}}),
 };
 const rubric=originals.map((q,i)=>bankDraftQuestion(q,unit,i));
 const a={id:'sample-draft',type:'assignment',title:'AP 微观经济学 · 单元测验',teacherId:teacher.id,version:0,editRevision:0,
  libraryDraft:true,classIds:[],published:false,format:'mixed',librarySourceUnit:unit.id,libraryUnits:[unit.id],
  questionFiles:rubric.flatMap(q=>q.questionImages),rubric,draftRubric:structuredClone(rubric),createdAt:new Date().toISOString()};
 await db.put('library-unit',unit);
 for(const q of originals)await db.put('library-question',q);
 await db.put('assignment',a);
 const requireAssignment=async(id,user,c)=>{
   const row=await db.get(id,c);
   assert.equal(row.teacherId,user.id);
   return row;
 };
 const lib=createLibrary({db,requireAssignment,sendQuestionPaper});
 async function call(path,method='GET',body,user=teacher){
   let result;
   const req=Object.assign(Readable.from(body?[Buffer.from(JSON.stringify(body))]:[]),{url:'/api/homework/'+path});
   const ctx={db,user,req,res:{},method,route:path.split('?')[0].split('/'),url:new URL(req.url,'http://localhost'),
    teacher:()=>assert.equal(user.role,'teacher'),body:async()=>body,requireAssignment,
    availableClasses:async()=>[],availableStudents:async()=>[],json:(_,r)=>{result=r},respond:r=>{result=r}};
   if(path.startsWith('library/'))await lib.handle(ctx);else await assignmentRoutes(ctx);
   return result;
 }
 return {db,a,call};
}
