import {test} from 'node:test';
import assert from 'node:assert/strict';
import {submittedCorrections} from '../homework-server/correction-evidence.mjs';

test('teacher reader returns each submitted version once and keeps originals separate from feedback',()=>{
  const note={id:'n',studentId:'s',questionId:'3',note:'private',corrections:[
    {id:'1',text:'old',submissionId:'earlier',createdAt:'2025-01-01'},
    {id:'2',choice:'C',createdAt:'2025-01-02'},
    {id:'3',files:['crop'],paper:{parts:[{page:2,box:[0,0,1,1]}]},submissionId:'current',createdAt:'2025-01-03'}]};
  const reviews=[{id:'r',noteKey:'n',correctionId:'3',questionId:'3',submissionId:'current',studentId:'s',status:'passed',feedback:'checked'}];
  const result=submittedCorrections(reviews,[note],{question:'3',submission:'current'});
  assert.deepEqual(result.map(x=>x.id),['r','2']);assert.deepEqual(result[0].pages,[2]);assert.equal(result[0].feedback,'checked');
  assert.deepEqual(result[0].files,['crop']);assert.equal(result[1].choice,'C');assert.equal(result[1].submissionId,null);
  assert(!JSON.stringify(result).includes('private'));assert.deepEqual(submittedCorrections(reviews,[note],{question:'7'}),[]);
});
