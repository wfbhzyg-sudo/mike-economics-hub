import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import pg from 'pg';
import {runCloudCycle} from '../scripts/school-gpa/cloud.mjs';
import {schoolClient} from '../scripts/school-gpa/api.mjs';
assert(process.env.PGHOST.includes('/gpa-smoke.') && process.env.PGDATABASE==='postgres' && !process.env.DATABASE_URL);
const db = new pg.Client();
const ops=[],origin='https://nebs.nekko.cn:12345';
const book={types:[{id:1,name:'Homework'}],items:[],rows:['f1','f2','f3'].map(student_id=>({student_id,records:[]}))};
globalThis.fetch=async (url,opt)=>{
 assert.equal(new URL(url).origin,origin);
 if(url.endsWith('/docs/scores')) return new Response('Contract-Version: 1\n');
 assert.equal(opt.headers.Authorization,'Bearer fixture-only');
 if(opt.method==='GET')return Response.json(book);
 const b=JSON.parse(opt.body);ops.push(opt.method);
 if(opt.method==='POST'){book.items.push({...b,id:1,etag:'v0'});return Response.json({id:1});}
 assert.equal(b.etag,book.items[0].etag);book.items[0].etag+=1;
 for(const row of b.records){assert.deepEqual(Object.keys(row).sort(),['points','student_id']);book.rows.find(s=>s.student_id===row.student_id).records=[{score_item_id:1,points:row.points}];}
 return Response.json({saved:b.records});
};
const api=schoolClient('fixture-only');
await db.connect();
try {
 await db.query('CREATE SCHEMA homework;CREATE TABLE homework.records (id text PRIMARY KEY,kind text,data jsonb)');
 await db.query('CREATE ROLE homework_app');
 await db.query(await fs.readFile(new URL('../scripts/school-gpa/schema.sql',import.meta.url),'utf8'));
 const {rows:[access]}=await db.query("SELECT has_table_privilege('homework_app','homework.school_score_sync','SELECT') AS readable, has_column_privilege('homework_app','homework.school_score_sync','checked_at','UPDATE') AS receipt, has_column_privilege('homework_app','homework.school_score_sync','enabled','UPDATE') AS settings");
 assert.deepEqual(access,{readable:true,receipt:true,settings:false});
 const put=(kind,obj)=>db.query('INSERT INTO homework.records VALUES($1,$2,$3) ON CONFLICT(id) DO UPDATE SET data=excluded.data',[obj.id,kind,obj]);
 const rubric=Array.from({length:10},(_,i)=>({id:'Q'+i,type:'choice',maxPoints:1}));
 const a={id:'A',teacherId:'T',classIds:['C'],published:true,title:'New homework',dueAt:'2099-01-01T00:00:00Z',correctionCredit:true,rubric};
 await put('assignment',a);
 for(const k of ['1','2','3']) await put('school-enrollment-link',{id:'L'+k,studentId:'S'+k,schoolStudentId:'f'+k,teacherId:'T',classId:'C',schoolCourseId:'12',audience:'class',schoolOrigin:origin});
 const sub=(n,score)=>({id:'sub'+n,assignmentId:'A',studentId:'S'+n,status:'published',rubricSnapshot:rubric,publishedGrade:{total:score,maxPoints:10,questions:rubric.map((q,i)=>({...q,score:Number(i<score)}))}});
 await put('submission',sub(1,7));
 await put('submission',{...sub(2,0),status:'submitted',publishedGrade:null});
 await db.query('INSERT INTO homework.school_score_sync(id,config,enabled) VALUES($1,$2,true)',['pilot',{teacherId:'T',classId:'C',assignmentId:'A',courseId:'12',maximum:10}]);
 const step=async(expected)=>{await runCloudCycle(db,api,'T');const {rows:[r]}=await db.query('SELECT result FROM homework.school_score_sync');assert.notEqual(r.result.status,'待核对',r.result.reason);assert.deepEqual(book.rows.map(s=>s.records[0]?.points??null),expected);};
 await step([null,null,null]);assert.equal(book.items.length,0);
 await put('assignment',{...a,dueAt:'2025-01-01T00:00:00Z'});await step([8,null,null]);
 await put('submission',sub(2,0));await step([8,0,null]);
 for(const q of rubric.slice(7))await put('correction-review',{id:'R'+q.id,submissionId:'sub1',questionId:q.id,rubricHash:createHash('sha256').update(JSON.stringify(q)).digest('hex'),status:'passed'});
 await step([12,0,null]);await step([12,0,null]);assert.deepEqual(ops,['POST','PUT','PUT','PUT']);
 console.log('Isolated cloud worker + PostgreSQL + school request adapter: 5 cycles verified, 1 item created, 3 writes');
}finally{await db.end();}
