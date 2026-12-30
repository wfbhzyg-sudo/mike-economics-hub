import test from 'node:test';import assert from 'node:assert/strict';
import {captureRecipients,assignmentRoster} from '../homework-server/roster.mjs';
import {textIndex,findText,highlightText} from '../homework/search-text.js';
const students=[{id:'a',name:'同名',classIds:['c']},{id:'b',name:'同名',classIds:['c']}];
test('Roster counts people by stable ID; drafts excluded, repeat submissions deduplicated',()=>{const a={id:'task',classIds:['c'],published:true,recipients:captureRecipients(['c'],students)},data=assignmentRoster(a,students,[{id:'1',studentId:'a',assignmentId:'task',status:'published',submittedAt:'2026-01-01'},{id:'2',studentId:'a',assignmentId:'task',status:'needs_review',submittedAt:'2026-01-02'},{id:'3',studentId:'b',assignmentId:'task',status:'draft'}]);assert.deepEqual(data.counts,{submitted:1,missing:1,review:1,published:0,ungraded:1,unconfirmed:0,expected:2});assert.equal(data.rows.find(u=>u.id==='b').grade,null);assert.equal(data.rows.find(u=>u.id==='a').scoreReady,false);});
test('Legacy obligations remain required, later joiners with a snapshot are optional',()=>{const a={id:'task',classIds:['c'],published:true};assert.equal(assignmentRoster(a,students,[]).counts.missing,2);a.recipients=captureRecipients(['c'],students.slice(0,1));assert.equal(assignmentRoster(a,students,[]).rows.find(u=>u.id==='b').state,'unassigned');a.published=false;assert.equal(assignmentRoster(a,students,[]).counts.missing,0);});
test('Transferred students retain recorded obligation and historical submissions remain visible',()=>{const a={id:'task',classIds:['c'],published:true,recipients:captureRecipients(['c'],students)};const data=assignmentRoster(a,[],[{id:'s',studentId:'old',assignmentId:'task',status:'published'}]);assert.equal(data.counts.missing,2);assert.equal(data.counts.submitted,1);assert(data.rows.find(u=>u.id==='old').historical);});
test('PDF normalization maps ligatures, split spans, line breaks and non-BMP offsets precisely',()=>{const index=textIndex([{str:'The efﬁ',hasEOL:false},{str:'cient mar-',hasEOL:true},{str:'ket',hasEOL:true},{str:'供需',hasEOL:true},{str:'均衡 😀',hasEOL:false}]);const match=findText(index,'efficient market')[0];assert(match);assert.deepEqual(match.ranges,[{item:0,start:4,end:7},{item:1,start:0,end:9},{item:2,start:0,end:3}]);assert(findText(index,'供需均衡')[0]);assert.deepEqual(findText(index,'😀')[0].ranges,[{item:4,start:3,end:5}]);});
test('Multiple literal matches, empty query and escaped UI snippets',()=>{const index=textIndex([{str:'Market market MARKET',hasEOL:false}]);assert.equal(findText(index,'market').length,3);assert.equal(findText(index,'   ').length,0);assert.equal(highlightText('<img onerror="bad">','img'), '&lt;<mark class="search-hit">img</mark> onerror=&quot;bad&quot;&gt;');});
test('A pending replacement keeps the earlier published grade visible',()=>{const a={id:'task',classIds:['c'],published:true,recipients:captureRecipients(['c'],students)};const data=assignmentRoster(a,students,[{id:'1',studentId:'a',assignmentId:'task',status:'published',submittedAt:'2026-01-01',publishedGrade:{total:4,maxPoints:5}},{id:'2',studentId:'a',assignmentId:'task',status:'queued',submittedAt:'2026-01-02'}]);assert.deepEqual(data.rows.find(r=>r.id==='a').grade,{total:4,maxPoints:5});assert(data.rows.find(r=>r.id==='a').pendingUpdate);});

test('three-class roster keeps assigned historical memberships and counts a shared student once',()=>{
 const students=[{id:'s',name:'A',classIds:['b','outside']},{id:'z',name:'Z',classIds:['bookself-class:c']}];
 const a={id:'work',published:true,classIds:['bookself-class:a','bookself-class:b','bookself-class:c'],recipients:{students:[{id:'s',name:'A',classIds:['a']}]}};
 const result=assignmentRoster(a,students,[{id:'sub',assignmentId:'work',studentId:'s',status:'published'}]);
 assert.equal(result.rows.length,2);assert.deepEqual(result.rows[0].classIds,a.classIds.slice(0,2));
 assert.equal(result.counts.missing,1);assert.equal(result.counts.submitted,1);
});

test('Offline rosters count imported zero scores as recorded and ungraded rows as waiting',()=>{
 const assignment={id:'offline',classIds:['c'],published:true,format:'score'};
 const roster=assignmentRoster(assignment,students,[
   {id:'zero',studentId:'a',assignmentId:'offline',status:'published',manualScoreEntry:true,publishedGrade:{total:0,maxPoints:20}},
   {id:'blank',studentId:'b',assignmentId:'offline',status:'published',manualScoreEntry:true,publishedGrade:{total:null,maxPoints:20}}
 ]);
 assert.equal(roster.counts.recorded,1);
 assert.equal(roster.counts.unrecorded,1);
 assert.equal(roster.counts.missing,0);
 assert.equal(roster.rows.find(row=>row.id==='a').grade.total,0);
 assert.equal(roster.rows.find(row=>row.id==='b').state,'unrecorded');
});
