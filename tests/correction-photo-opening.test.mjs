import test from 'node:test';
import assert from 'node:assert/strict';
import {prepareCorrectionPhotos} from '../teacher/correction-media.js';

test('correction photos start together, respect data saving, and cancel on departure',t=>{
  const requests=[];
  class BrowserImage {
    set src(value){this.url=value;requests.push(this);}
    removeAttribute(name){assert.equal(name,'src');this.cancelled=true;}
  }
  const connection={saveData:false,effectiveType:'4g'};
  const original=Object.getOwnPropertyDescriptor(globalThis,'Image');
  Object.defineProperty(globalThis,'Image',{configurable:true,value:BrowserImage});
  t.after(()=>{if(original)Object.defineProperty(globalThis,'Image',original);else delete globalThis.Image;});
  Object.defineProperty(navigator,'connection',{configurable:true,value:connection});
  t.after(()=>delete navigator.connection);
  const info={noteId:'note',entryId:'round',correction:{files:['one','two'].map(id=>({id,mime:'image/jpeg',size:100000}))}};
  function run(){requests.length=0;const c=new AbortController();prepareCorrectionPhotos(info,c.signal);c.abort();assert(requests.every(r=>r.cancelled));return requests.map(r=>[new URL(r.url,'https://example.org').pathname.split('/').pop(),r.fetchPriority]);}
  assert.deepEqual(run(),[['two','high'],['one','high']]);
  info.correction.files[0].size=250000;
  assert.deepEqual(run(),[['one','high'],['two','auto']]);
  info.correction.files[0].size=100000;
  for(const id of ['three','four','five','six'])info.correction.files.push({id,mime:'image/jpeg',size:100000});
  assert.deepEqual(run(),[['two','high'],['one','high'],['three','low'],['four','low']]);
  info.correction.files[3].size=512*1024;
  assert.deepEqual(run(),[['two','high'],['one','high'],['three','low']]);
  info.correction.files[2].mime='application/pdf';
  assert.deepEqual(run(),[['two','high'],['one','high']]);
  connection.saveData=true;assert.deepEqual(run(),[['one','high']]);
  connection.saveData=false;connection.effectiveType='2g';assert.deepEqual(run(),[['one','high']]);
  info.correction.missingSource=true;assert.deepEqual(run(),[]);
});
