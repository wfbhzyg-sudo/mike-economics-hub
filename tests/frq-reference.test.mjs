import test from 'node:test';
import assert from 'node:assert/strict';
import {frqReference} from '../homework-server/frq-reference.mjs';

function fixture(){
  const row={id:'1',type:'short',libraryQuestionId:'item',libraryVersion:1,lessonUnit:'unit',questionImages:['x']};
  const submission={assignmentId:'a',version:2,rubricSnapshot:[row,{id:'2',type:'choice'}]};
  const teacher={role:'teacher'};
  const objects={
    item:{id:'item',unitId:'unit',type:'short',sourceId:'src',answerPages:[3,4],answerFileId:'slice'},
    src:{id:'src',answerFileId:'guide',fileId:'original'},
    ...Object.fromEntries(['slice','guide','original','old','new'].map(id=>[id,{id,purpose:'answer',mime:'application/pdf',pages:6,objectKey:'private'}]))
  };
  const db={get:async id=>objects[id],getMany:async ids=>ids.map(id=>objects[id]).filter(Boolean)};
  return {read:(q='1',user=teacher,allowed=()=>true)=>frqReference(db,user,submission,q,allowed),objects,row};
}

test('FRQ originals require a teacher, the right rubric row, and attachment access',async()=>{
  const {read}=fixture();
  await assert.rejects(read('1',{role:'student'}),{status:403});
  await assert.rejects(read('2'),{status:404});
  assert.deepEqual(await read('1',undefined,async()=>false),{files:[]});
  const result=await read();
  assert.deepEqual(result.files.map(x=>x.id),['slice']);
  assert.equal(result.files[0].objectKey,undefined);
  assert.equal(result.selected,undefined);
});
test('FRQ selection respects archived versions and does not use a newer assignment',async()=>{
  const {read,objects}=fixture();
  objects.a={version:3,answerFiles:['new']};
  assert.equal((await read()).files[0].id,'slice');
  objects['a:v2']={answerFiles:['old']};
  const result=await read();
  assert.equal(result.files[0].id,'old');
  assert.equal(result.scope,'paper');
});
test('FRQ shared guide and original-paper scoring pages are bounded and ordered',async()=>{
  const {read,objects}=fixture();
  delete objects.item.answerFileId;
  assert.deepEqual((await read()).selected,[3,4]);
  assert.equal((await read()).files[0].id,'guide');
  delete objects.src.answerFileId;
  assert.deepEqual(await read(),{files:[]});
  objects.item.answerSource='source-page-key';
  objects.src.keyPage=3;
  assert.equal((await read()).files[0].id,'original');
  for(const n of [2,7,3.5]){
    objects.item.answerPages=[n];assert.deepEqual(await read(),{files:[]});
  }
});
test('FRQ variants, cross-unit mismatches and changed prompts do not borrow a foreign key',async()=>{
  const {read,objects,row}=fixture();
  row.libraryVariant=true;
  assert.deepEqual(await read(),{files:[]});
  delete row.libraryVariant;
  objects.item.unitId='other';
  assert.deepEqual(await read(),{files:[]});
  objects.item.unitId='unit';objects.item.version=3;objects.item.questionImages=['y'];
  assert.deepEqual(await read(),{files:[]});
});
