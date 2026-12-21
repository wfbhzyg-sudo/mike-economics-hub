import test from 'node:test';
import assert from 'node:assert/strict';
import {detailShell,detailTable} from '../homework/assignment-shell.js';
import {categoryTag,profileCourseTag,statusChip,rosterStatus,managementCardModel,learnerCardModel,renderAssignmentCard} from '../homework/assignment-card-template.js';

const escape=s=>String(s).replaceAll('<','&lt;').replaceAll('"','&quot;');
test('card and detail labels escape historical names and keep tone separate from copy',()=>{
 const label='A"<img>';
 for(const html of [categoryTag({id:label,label},escape),profileCourseTag({tone:label,label},escape),
    statusChip(label,label,escape),rosterStatus(label,label,escape)]){
   assert(!html.includes('<img>'));
   assert.equal(html.match(/&quot;&lt;img>/g).length,2);
 }
 assert.match(rosterStatus('已录分','submitted',escape),/is-submitted">已录分</);
 assert.match(statusChip('部分得分','warn',escape),/data-tone="warn">部分得分</);
});
test('assignment adapters keep one ordered set of slots for both roles and all paper kinds',()=>{
 const structures=new Set();
 for(const kind of ['mock','mixed','mcq','upload','offline']){
   const base={kind,id:'a"b',title:'Name'};
   for(const model of [
    managementCardModel({...base,subject:'micro',badges:'category',meta:'due',stats:'counts',actions:'open'},escape),
    learnerCardModel({...base,subjectBadge:'subject',categoryBadge:'category',scheduleMeta:'due',detail:'counts',action:'open',key:'done'})
   ]){
    const html=renderAssignmentCard(model,escape);
    assert.match(html,/a&quot;b/);
    assert.match(html,/category.*due.*Name.*counts.*open/);
    structures.add(html.match(/<(article|header|h3|footer)\b/g).join(' '));
   }
 }
 assert.equal(structures.size,1);
});
test('shared roster tabs render one panel for two entry modes, keep unique controls and escape labels',()=>{
 const html=detailShell({h:escape,head:()=>'',title:'t',meta:[],initial:'entry',tabs:[
  {key:'roster',panel:'all',label:'名单',content:'students'},
  {key:'entry',panel:'all',label:'录入'},
  {key:'paper',label:'<paper>'}
 ]});
 assert.equal(html.match(/role="tabpanel"/g).length,2);
 assert.equal(html.match(/aria-selected="true"/g).length,1);
 assert.match(html,/aria-labelledby="detail-entry">students/);
 assert.match(html,/&lt;paper>/);
 assert.doesNotMatch(detailTable(['姓名'],[['<name>']],escape),/<name>/);
});
