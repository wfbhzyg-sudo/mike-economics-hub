import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {deskPaperSources,deskPaperPage,setPaperMatch} from '../homework-server/paper-repair.mjs';
import {verifyPaperRegions} from '../homework-server/paper-verification.mjs';
import {hash} from '../homework-server/store.mjs';

test('only matching original pages in the same student workbook and assignment can replace a slice',async()=>{
  const old={fileId:'bad',page:1,box:[0,0,1,1]},entry={id:'e',paper:{bookId:'b',tag:'Q01',parts:[structuredClone(old)]},files:['old'],choice:'B',review:'passed'};
  const note={id:'n',studentId:'s',assignmentId:'a',questionId:'q',corrections:[entry]};
  const map={studentId:'s',bookId:'b',fileId:'good',pages:[{page:1,mode:'manual'},{page:2,mode:'foreign'}]};
  const items=[{assignmentId:'a',tag:'Q01',questionId:'q'}],records={n:note,b:{id:'b',studentId:'s',items},good:{id:'good',owner:'s',purpose:'correction-source'},['map:'+hash('b:good')]:map};
  const db={get:async k=>records[k],find:async()=>[map,{...map,bookId:'other'}],table:'notes',tx:async fn=>fn({query:async()=>({rows:[{data:note}]})}),put:async()=>{}};
  const detail={noteId:'n',entryId:'e',correction:{parts:[old]}},source={fileId:'good',page:1},user={role:'teacher',id:'t'};
  assert.deepEqual(await deskPaperSources(db,detail),[source]);
  const bytes=await sharp({create:{width:100,height:120,channels:3,background:'white'}}).png().toBuffer();
  const files={read:async()=>({transformToByteArray:()=>bytes}),upload:async()=>({id:'cropped'})},ctx={db,detail,source,index:0,files,user},input={previous:old.box,previousParts:[old],box:[0,.1,.9,.7],replaceAll:true};
  await setPaperMatch(db,user,detail,{missing:true,previousMissing:false,previousParts:[old]});
  assert.equal(entry.paper.missingSource,true);assert.deepEqual(entry.files,['old']);assert.equal(entry.review,'passed');
  await assert.rejects(setPaperMatch(db,user,detail,{missing:false,previousMissing:false,previousParts:[old]}),{status:409});
  await assert.rejects(deskPaperPage({...ctx,source:{...source,page:2},input}),{status:404});
  await assert.rejects(deskPaperPage({...ctx,input:{...input,previousParts:[]}}),{status:409});
  await deskPaperPage({...ctx,input});
  assert.equal(entry.paper.missingSource,false);assert.deepEqual(entry.files,['cropped']);assert.deepEqual(entry.paper.initialParts,[old]);assert.equal(entry.paper.parts[0].fileId,'good');assert.equal(entry.review,'passed');assert.equal(entry.choice,'B');
  items.push({assignmentId:'another'});await assert.rejects(deskPaperSources(db,detail),{status:404});
});

test('numeric agreement alone cannot confirm a proposed photo crop',async()=>{
  const image=await sharp({create:{width:200,height:300,channels:3,background:'white'}}).jpeg().toBuffer();
  const items=[{tag:'Q01',question:{prompt:'A particular apple producer opens a second orchard.'}},{tag:'Q02',question:{}}],proposed=items.map(i=>({tag:i.tag,box:[0,0,1,1]}));
  const verify=confirmed=>verifyPaperRegions({image,items,proposed,model:async()=>({confirmed})});
  assert.deepEqual(await verify(['Q02']),[]);assert.deepEqual(await verify(['Q01']),[proposed[0]]);
});

test('paper recognition only suggests valid, clearly transcribed choices on confirmed crops',async()=>{
  const image=await sharp({create:{width:200,height:300,channels:3,background:'white'}}).jpeg().toBuffer();
  const items=['single','multiple','single','single'].map((choiceMode,i)=>({tag:'Q0'+(i+1),
    question:{type:'choice',choiceMode,prompt:'A particular apple producer opens a second orchard.',options:[{label:'A'},{label:'B'}]}}));
  const proposed=items.map(({tag})=>({tag,box:[0,0,1,1]}));
  const run=choices=>verifyPaperRegions({items,image,proposed,model:async()=>({confirmed:['Q01','Q02','Q03'],choices})});
  assert.deepEqual(await run({Q01:'b',Q02:'BA',Q03:'C',Q04:'B'}),[
    {...proposed[0],suggestedChoice:'B'},{...proposed[1],suggestedChoice:'AB'},proposed[2]]);
  assert.deepEqual(await run({Q01:'AB',Q02:'AA',Q03:['B']}),proposed.slice(0,3));
});
