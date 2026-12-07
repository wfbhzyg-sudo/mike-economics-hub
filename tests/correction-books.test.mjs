import test from 'node:test';
import assert from 'node:assert/strict';
import {paperTag,correctionBooks} from '../homework-server/correction-books.mjs';
import {questionPaperPDF} from '../homework-server/question-paper.mjs';
import {openPDF} from '../homework-server/pdf-pages.mjs';
import {applyRecovery} from '../homework-server/correction-review.mjs';
const code='W-A123BC456D',book={code,items:[{tag:'Q01'},{tag:'Q02'}]};
test('paper matching uses the book AND item, accepts continuation headers and never guesses page order',()=>{
 assert.deepEqual(paperTag(code+' / Q02 / STEM '+code+' / Q02 / RESPONSE',book),{tag:'Q02',mode:'answer'});
 assert.equal(paperTag(code+' / Q01 / STEM',book).mode,'stem');
 assert.equal(paperTag(code+' / Q03 / RESPONSE',book).mode,'foreign');
 assert.equal(paperTag('W-0123456789 / Q01 / RESPONSE',book).mode,'foreign');
 assert.equal(paperTag('W-0123456789',book).mode,'foreign');
 assert.equal(paperTag('Q02',book).mode,'manual');
 assert.equal(paperTag(code+' / Q01 / RESPONSE '+code+' / Q02 / RESPONSE',book).mode,'manual');
});
test('a 30-item workbook preserves tags on long questions and has exactly one labeled answer area per question',async()=>{
 const questions=Array.from({length:30},(_,i)=>({id:String(i+1),type:'short',sourceLabel:'Topic 2.3 / Original '+(100+i),prompt:i===9?'Evaluate the evidence. '.repeat(700):'Draw and label both curves.'}));
 const bytes=await questionPaperPDF({paper:{title:'Workbook',workbook:code},questions,readAttachment:()=>assert.fail()});
 const doc=await openPDF(bytes),seen=[];
 const manifest={code,items:questions.map((q,i)=>({tag:'Q'+String(i+1).padStart(2,'0')}))};
 try{assert(doc.numPages>30);
 for(let n=1;n<=doc.numPages;n++){const content=(await (await doc.getPage(n)).getTextContent()).items.map(x=>x.str).join(' ');
 const {mode,tag}=paperTag(content,manifest);assert(['answer','stem'].includes(mode),'every page has a tag');if(mode==='answer')seen.push(tag);}
 assert.deepEqual(seen,manifest.items.map(i=>i.tag));}finally{await doc.destroy();}
});
test('creation enforces the server limit, checks each occurrence and deduplicates a shared bank question',async()=>{
 const user={id:'student',role:'student'},ctx={user,route:['correction-books'],method:'POST',rate(){},db:{get:()=>({type:'assignment',published:true,correctionCredit:true}),put:async()=>{}},
 correctionRows:async(u,a)=>a==='unknown'?[]:[{assignmentId:a,submissionId:'s'+a,questionId:'1',source:'assignment',prompt:'Example',libraryQuestionId:'shared',options:[],questionImages:[],questionNumber:1}],json:(_,v)=>v};
 const call=items=>correctionBooks({...ctx,body:async()=>({items})});
 await assert.rejects(call(Array(31).fill({})),/30/);
 await assert.rejects(call([{assignmentId:'unknown',questionId:'1'}]),/刷新/);
 await assert.rejects(call(['a','b'].map(assignmentId=>({assignmentId,questionId:'1'}))),/同一题/);
 await assert.rejects(correctionBooks({...ctx,user:{role:'teacher'}}),/学生/);
});
test('practice-only workbook verification cannot add class credit',()=>{
 const s=[{id:'s',assignmentId:'a',publishedGrade:{total:2,maxPoints:3}}];
 assert.deepEqual(applyRecovery(s,[{submissionId:'s',questionId:'1',status:'passed',practiceOnly:true}],[{id:'a'}]),s);
});

test('editing a book preserves printed tags, rejects stale writes and protects receipts and ownership',async()=>{
 const user={id:'test-student',role:'student'},records=new Map(),receipts=[],reviewed=new Set();
 const db={get:async k=>records.get(k),tx:async fn=>fn(null),put:async(k,b)=>{records.set(b.id,b);return b;},remove:async k=>records.delete(k),
   find:async kind=>kind==='correction-book-receipt'?receipts:[...records.values()].filter(b=>b.code),correctionDeadlines:async()=>new Map()};
 records.set('work',{published:true,correctionCredit:true,type:'assignment'});
 const rows=['a','b','c','d'].map(questionId=>({assignmentId:'work',submissionId:'sub',questionId,source:'assignment',prompt:'Example '+questionId,libraryQuestionId:questionId,options:[],questionImages:[],questionNumber:1}));
 const ref=questionId=>({questionId,assignmentId:'work'});
 const request=async(method,route,params={},who=user)=>{
   let result;
   await correctionBooks({user:who,method,route:['correction-books',...route],body:async()=>params,db,rate(){},json:(_,v)=>result=v,
     correctionRows:async()=>rows,correctionReview:{get:async(_,q)=>reviewed.has(q)?{status:'passed'}:null}});
   return result;
 };
 const {book}=await request('POST',[],{items:[ref('a'),ref('b')]});
 assert.equal(book.title,'我的错题册');
 let revision=book.revision;
 const edit=async changes=>{const {book:b}=await request('PATCH',[book.id],{revision,...changes});revision=b.revision;return b;};
 assert.equal((await edit({title:'复习'})).title,'复习');
 assert.deepEqual((await edit({addItems:[ref('c')]})).items.map(i=>i.tag),['Q01','Q02','Q03']);
 await assert.rejects(edit({revision:1,title:'stale'}),/另一处/);
 await assert.rejects(edit({addItems:[ref('a')]}),/已经/);
 reviewed.add('b');await assert.rejects(edit({removeTags:['Q02']}),/已提交/);
 await edit({removeTags:['Q01']});
 const b=await edit({reorderTags:['Q03','Q02']});
 assert.deepEqual(b.items.map(i=>i.questionId),['c','b']);
 assert.equal((await edit({addItems:[ref('d')]})).items.at(-1).tag,'Q04');
 await assert.rejects(request('DELETE',[book.id],{revision},{id:'other',role:'student'}),/找不到/);
 receipts.push({bookId:book.id,tag:'Q02',studentId:user.id});
 assert.equal((await request('DELETE',[book.id],{revision})).archived,true);
 assert.equal((await request('GET',[])).books.length,0);
 const empty=(await request('POST',[],{title:'第二册',items:[ref('a')]})).book;
 assert.equal((await request('DELETE',[empty.id],{revision:empty.revision})).deleted,true);
 assert(!records.has(empty.id));
});

test('a reordered workbook prints stable two- and three-digit tags on both stem and response pages',async()=>{
 const tags=['Q120','Q02'];
 const bytes=await questionPaperPDF({paper:{title:'Reordered',workbook:code},questions:tags.map(workbookTag=>({workbookTag,prompt:'Example',number:8})),readAttachment:()=>assert.fail()});
 const doc=await openPDF(bytes),seen=[],stems=[];
 try{for(let i=1;i<=doc.numPages;i++){
   const page=await doc.getPage(i),text=(await page.getTextContent()).items.map(w=>w.str).join(' ');
   for(const tag of tags)if(text.includes(code+' / '+tag+' / STEM'))stems.push(tag);
   seen.push(paperTag(text,{code,items:tags.map(tag=>({tag}))}));
 }assert.deepEqual(seen.filter(x=>x.mode==='answer').map(x=>x.tag),tags);
 assert.deepEqual(stems,tags);
 }finally{await doc.destroy();}
});
