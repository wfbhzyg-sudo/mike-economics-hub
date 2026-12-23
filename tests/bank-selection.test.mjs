import test from 'node:test';
import assert from 'node:assert/strict';
import {bankSkills,matchesBankSkill} from '../homework/search-text.js';
import {bankAdditions, readBankDraft, writeBankDraft} from '../teacher/question-bank.js';
import {markBankAvailability, validateSelection} from '../homework-server/library-model.mjs';

const item=(id,attrs={})=>({id,course:'biology',type:'choice',questionImages:[id],skill:'2.A',...attrs});
test('bank skill groups and exact codes stay course-specific and include secondary skills',()=>{
 const rows=[item('one',{type:'short',cedSkills:['2.A','4.c']}),item('two',{course:'micro'}),item('three',{skill:null}),item('four',{skill:'2.B'}),item('five',{skill:'20'})];
 const index=bankSkills(rows);
 const match=s=>rows.filter(q=>matchesBankSkill(q,s,index)).map(q=>q.id);
 assert.deepEqual(match('biology|2'),['one','four']);
 assert.deepEqual(match('biology|2.A'),['one']);
 assert.deepEqual(match('biology|4.C'),['one']);
 assert.deepEqual(match('biology|4'),['one']);
 assert.deepEqual(match('unmapped'),['three']);
 assert.deepEqual(match('micro|2.A'),['two']);
 assert.equal(match('').length,5);
});
test('bulk selection keeps the filtered order across pages, excluding missing, blocked, duplicate and previously selected items',()=>{
 const rows=Array.from({length:105},(_,n)=>item('q'+n));
 const phase={apBankPhase:1,answer:'B',status:'ready',surfaceVerified:true,questionImages:['copy']};
 rows.push(item('old',phase),item('same',{...phase,course:'calculus-bc'}),item('absent',{questionImages:[]}),
  item('held',{...phase,publicationHold:true}),item('pending',{...phase,status:'needs_review'}),
  item('invalid',{multiSelect:true}),item('deleted',{deletedAt:'then'}),item('q3'));
 const orig=item('orig');
 const selected=new Map([[orig.id,orig],['q4',rows[4]]]);
 const marked=markBankAvailability(rows);
 assert(!rows.some(q=>q.bankBlocked||q.bankCopyOf));
 const add=bankAdditions(marked,selected);
 assert.equal(add.length,105);
 assert.equal(add.at(-1).id,'old');
 assert.equal(selected.size,2);
 for(const q of add)selected.set(q.id,q);
 assert.deepEqual(bankAdditions(marked,selected),[]);
 assert.equal(validateSelection([...selected.keys()],[...selected.values()]).length,107);
 assert.deepEqual(bankAdditions([marked[105]],new Map([['same',marked[106]]])),[]);
});
test('teacher draft restores the skill and cart in order and isolates other users',()=>{
 const cache=new Map(),storage={getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v)};
 const rows=[item('a'),item('b')];
 writeBankDraft(storage,'t',{course:'biology',skill:'biology|2.A',selected:new Map(rows.map(q=>[q.id,q]))});
 const restored=readBankDraft(storage,'t',rows);
 assert.equal(restored.skill,'biology|2.A');
 assert.deepEqual([...restored.selected.keys()],['a','b']);
 assert.equal(readBankDraft(storage,'t2',rows).skill,'');
});
