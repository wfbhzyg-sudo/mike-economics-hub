import test from 'node:test';
import assert from 'node:assert/strict';
import {PDFDocument} from 'pdf-lib';
import {presentationPair} from '../tools/prepare-presentation.mjs';
import {lessonDecks,topicResource} from '../homework/library-navigation.js';
import {createLibrary} from '../homework-server/library.mjs';
import {publicUnit} from '../homework-server/library-model.mjs';

test('supplemental decks do not replace an existing lesson or appear under another topic',()=>{
  const original={kind:'slides',fileId:'existing'};
  const all={kind:'slides',fileId:'a',pages:1,deckId:'a'};
  const lesson={...all,fileId:'b',deckId:'b',topicId:'3.1'};
  const resources=[all,lesson,original];
  assert.equal(topicResource(resources,'slides','3.1'),original);
  assert.deepEqual(lessonDecks(resources,'3.1'),[lesson,all]);
  assert.deepEqual(lessonDecks(resources,'3.2'),[all]);
});

test('review files keep independent downloads and honor releases and exam scopes',async()=>{
  const doc=await PDFDocument.create();doc.addPage();doc.addPage();
  const pdf=await doc.save(),id='macro-unit-3',owner='teacher';
  const opts={unit:id,title:'Unit 3',source:Buffer.from('test'),name:'example.ppt',pdf};
  const {resources,files:[preview,source]}=await presentationPair(opts);
  const topic=await presentationPair({...opts,topic:'3.1',name:'example.pptx'});
  assert.notEqual(preview.id,topic.files[0].id);
  assert.equal(preview.originalKey,preview.id);
  assert.equal(preview.pages,2);
  assert.equal(source.mime,'application/vnd.ms-powerpoint');
  const unit={id,owner,resources:[...resources,...topic.resources],topics:[{id:'3.1'},{id:'3.2'}]};
  const release={unitId:id,owner,classIds:['a']},student={role:'student',classIds:['a']};
  let scopes=[];
  const db={list:async kind=>kind==='library-unit'?[unit]:[release],activeMockScopes:async()=>scopes};
  const {canReadFile}=createLibrary({db});
  assert.ok(!JSON.stringify(publicUnit(unit)).includes(source.id));
  assert.ok(await canReadFile(source,{role:'teacher',id:owner}));
  assert.ok(!await canReadFile(source,student));
  assert.ok(!await canReadFile(preview,{...student,classIds:['b']}));
  assert.ok(await canReadFile(preview,student));
  scopes=[{course:'macro',topics:['2.1']}];
  assert.ok(await canReadFile(preview,student));
  scopes=[{course:'macro',topics:['3.2']}];
  assert.ok(!await canReadFile(preview,student));
  assert.ok(await canReadFile(topic.files[0],student));
  scopes=[{course:'macro',topics:[]}];
  assert.ok(!await canReadFile(topic.files[0],student));
});

test('small review requests use only the preview, large or unknown files keep range loading',async()=>{
  const {reviewBytes,openReviewPDF}=await import('../homework/pdf-reader.js');
  const data=await reviewBytes('deck-a',url=>{
    assert.equal(url,'/api/homework/files/deck-a');
    return new Response('pdf',{headers:{'content-length':'3'}});
  });
  const lib={getDocument:o=>o};
  const opts=openReviewPDF('deck-a',lib,data);
  assert.equal(opts.data.byteLength,3);
  assert.equal(opts.isEvalSupported,false);
  assert.equal(opts.url,undefined);
  for(const headers of [{},{'content-length':String(8*1024*1024)}]){
    const r=new Response('large',{headers});
    assert.equal(await reviewBytes('deck-a',()=>r),null);
    assert.equal(r.bodyUsed,true);
  }
  assert.equal(openReviewPDF('deck-a',lib,null).disableAutoFetch,true);
  await assert.rejects(reviewBytes('deck-a',()=>new Response(null,{status:404})),/权限/);
});
