import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID,createHash} from 'node:crypto';
import {PDFDocument} from 'pdf-lib';
import {liveService} from '../homework-server/live.mjs';
import {questionData,material} from '../homework-server/live-materials.mjs';

const teacher={role:'teacher',id:'teacher-a'};
const student=i=>({role:'student',id:'student-'+i,name:'Private name '+i});
const cls={id:'bookself-class:blue',name:'AP 微观 2 班'};
const item={type:'choice',id:'1',prompt:'Price falls. What changes?',options:[{label:'A',text:'Quantity'},{label:'B',text:'Supply'}],correctOptions:['A']};
const work={id:'task',teacherId:teacher.id,courseId:'micro',classIds:[cls.id],published:true,version:1,title:'Review',rubric:[item]};
const ref={kind:'work',document:'task',index:0};
const deck={kind:'slide',unit:'micro-unit-2',file:'slides',page:2};
const slides={id:deck.unit,type:'library-unit',title:'Elasticity',resources:[{kind:'slides',fileId:'slides',pages:2}]};

// Only the store and object storage are doubles. Requests use the production
// controller, serializers, material resolution, grading and PDF page renderer.
async function room(){
  let records=new Map(),pending=Promise.resolve();
  const db={
    table:'records',activeMockScopes:async()=>[],query:async()=>({rows:[]}),
    get:async id=>structuredClone(records.get(id)?.data),
    put:async(kind,data)=>{records.set(data.id,{kind,data:JSON.parse(JSON.stringify(data))});return data},
    getMany:async(ids,c,kind)=>ids.filter(id=>records.has(id)&&(!kind||records.get(id).kind===kind)).map(id=>structuredClone(records.get(id).data)),
    remove:async id=>records.delete(id),
    tx(fn){
      const p=pending.then(async()=>{
        const before=structuredClone(records);
        try{return await fn({query:async()=>({rows:[]})})}
        catch(e){records=before;throw e}
      });
      pending=p.catch(()=>{});return p;
    }
  };
  await db.put('assignment',work);await db.put('library-unit',slides);
  await db.put('file',{id:'slides',purpose:'library',mime:'application/pdf'});
  const objects=new Map(),files={imageBytes:async f=>objects.get(f.id),read:async f=>({transformToByteArray:async()=>{
    if(!objects.has(f.id))throw Error('missing object');
    return objects.get(f.id);
  }})};
  const library={canTeach:()=>true};
  const handler=liveService({db,files,library});
  let sid,version;const remote=randomUUID();
  async function request(user,op,body,extra={},classes=[cls]){
    const url=new URL('http://local/api/homework/live/'+op);
    if(sid)url.searchParams.set('sid',sid);
    for(const [key,value] of Object.entries(extra))url.searchParams.set(key,value);
    let output;
    const res={writeHead(status,headers){output={status,headers};return this},end(data){output.data=data}};
    const board=typeof user==='string';
    await handler({req:{headers:board?{'x-class-display':user}:{'x-class-remote':remote}},res,user:board?undefined:user,classes,
      route:['live',op],url,method:body?'POST':'GET',body:async()=>body,json:(_,x)=>output=JSON.parse(JSON.stringify(x)),rate(){}});
    if(op==='pair')sid=output.sid;
    if(user===teacher&&output.version)version=output.version;
    return output;
  }
  const {secret,code}=await request(null,'pair-code',{});
  const start=await request(teacher,'pair',{code,cls:'blue'});
  const cmd=(action,fields={})=>request(teacher,'command',{sid,version,cls:'blue',action,op:randomUUID(),...fields});
  const join=i=>request(student(i),'join',{sid});
  const vote=(i,round,choice='A')=>request(student(i),'submit',{sid,round,choice});
  return {db,objects,library,request,secret,code,start,sid,cmd,join,vote,view:u=>request(u,'view')};
}

test('pair once, isolate classes, keep teacher data off the display, clear after end',async()=>{
  const {request,code,secret,sid,view,cmd,join,start}=await room();
  await assert.rejects(request(teacher,'pair',{cls:'blue',code}),{status:409});
  await assert.rejects(request(student(2),'join',{sid},{},[{...cls,id:'red'}]),{status:403});
  await assert.rejects(request(student(2),'join',{sid},{},[{...cls,name:'AP 宏观 3 班'}]),{status:403});
  await assert.rejects(view({role:'teacher',id:'other'}),{status:403});
  await assert.rejects(view(student(1)),{status:403});
  await join(1);await join(1);
  assert.equal((await view(secret)).joined,1);
  await cmd('show',{ref});
  for(const u of [secret,student(1)]){
    const x=await view(u);assert.equal(x.content.question.prompt,item.prompt);
    assert.doesNotMatch(JSON.stringify(x),/Private name|student-1|correct|teacher-a|rubric|answers|sourceId|prepared/);
  }
  await assert.rejects(cmd('pause',{version:start.version}),{status:409});
  await cmd('pause');assert.equal((await view(secret)).content,undefined);
  await cmd('end');assert.equal((await view(secret)).ended,true);
  await assert.rejects(request(student(3),'join',{sid}),{status:410});
});

test('single delivery, late join, re-vote, reveal, resume exact PDF page without changing grades',async()=>{
  const {cmd,join,vote,view,secret,request,objects,db}=await room();
  const pdf=await PDFDocument.create();pdf.addPage([300,100]);pdf.addPage([400,200]).drawText('PAGE TWO');
  objects.set('slides',await pdf.save());
  await join(1);const shown=await cmd('show',{ref:deck});
  const image=await request(secret,'image',null,{asset:shown.content.id,part:0});
  assert.equal(image.headers['Content-Type'],'image/png');
  assert.equal(image.data.readUInt32BE(16),800);
  await cmd('prepare',{ref});const a=await cmd('ask',{seconds:60});
  await assert.rejects(request(secret,'image',null,{asset:shown.content.id,part:0}),{status:409});
  assert.equal((await join(2)).eligible,true);
  const one=await vote(1,a.round),two=await vote(1,a.round);
  assert.deepEqual(one.receipt,two.receipt);assert.equal(two.submitted,1);
  assert.equal((await vote(1,a.round,'B')).receipt.choice,'B');const revised=await vote(1,a.round);assert.equal(revised.receipt.choice,'A');
  await cmd('close');assert.deepEqual((await vote(1,a.round)).receipt,revised.receipt);
  await cmd('publish');assert.equal((await view(secret)).counts,undefined);
  const redo=await cmd('again',{seconds:90});assert.equal(redo.total,2);assert.notEqual(redo.round,a.round);
  await assert.rejects(vote(1,a.round),{status:409});
  await vote(2,redo.round,'B');await cmd('close');
  await assert.rejects(vote(1,redo.round),{status:409});
  await cmd('reveal');assert.equal((await view(student(2))).correct,'A');
  const back=await cmd('return');assert.equal(back.content.page,2);assert.equal(back.content.id,shown.content.id);
  assert.equal(back.summary.length,2);assert.deepEqual(await db.get('task'),work);
});

test('four simulated classes with 50 students, simultaneous retries are idempotent',async()=>{
  await Promise.all(Array.from({length:4},async()=>{
    const {cmd,join,vote,view,secret}=await room();
    await Promise.all(Array.from({length:50},(_,i)=>join(i)));
    const q=await cmd('ask',{ref,seconds:120});
    const receipts=await Promise.all(Array.from({length:100},(_,i)=>vote(i%50,q.round,i%2?'B':'A')));
    assert.equal(new Set(receipts.map(x=>x.receipt.id)).size,50);
    const board=await view(secret);assert.equal(board.submitted,50);assert.equal(board.counts,undefined);
    assert.equal((await cmd('close')).submitted,50);await cmd('publish');
    assert.deepEqual((await view(secret)).counts.map(x=>x.count),[25,25]);
  }));
});

test('publish totals from five submissions without disclosing the students behind each choice',async()=>{
  const {cmd,join,vote,view,secret}=await room();
  for(let i=0;i<5;i++)await join(i);
  const a=await cmd('ask',{ref,seconds:60});
  for(let i=0;i<5;i++)await vote(i,a.round,i?'A':'B');
  assert.equal((await cmd('close')).submitted,5);await cmd('publish');
  const publicView=await view(secret);
  assert.deepEqual(publicView.counts.map(x=>x.count),[4,1]);
  assert.doesNotMatch(JSON.stringify(publicView),/Private name|student-\d|answers|receipt/);
  await cmd('reveal');assert.deepEqual((await view(student(0))).counts.map(x=>x.count),[4,1]);
  assert.deepEqual((await view(teacher)).counts.map(x=>x.count),[4,1]);
});

test('decline incomplete visuals and bank items awaiting review for automatic marking',()=>{
  const bank={...item,status:'ready',answer:'A',questionImages:['fig']};
  for(const unsafe of [{questionVisualStatus:'incomplete'},{reviewFlags:['verify']},{choiceMode:'multiple'},{manualGradingRequired:true}]){
    assert.equal(questionData({...bank,...unsafe},true).correct,null,JSON.stringify(unsafe));
  }
  assert.equal(questionData({...bank,options:['A','B'],questionImages:[],optionText:{A:'Up',B:'Down'}},true).correct,'A');
});

test('published class scans are reviewable without broadcasting the release roster or admitting personal work',async()=>{
  const {cmd,join,view,secret,db,request}=await room();
  const scan={...work,sheetPublication:true,sheetBatchKey:randomUUID(),practiceOnly:true,
    title:'U4 Progress Check',individualRecipients:{blue:['student-1']}};
  db.list=async()=>[];
  db.query=async()=>({rows:[{a:await db.get('task'),count:1}]});
  const works=async()=>(await request(teacher,'catalog')).works;
  await db.put('assignment',scan);
  assert.deepEqual(await works(),[{id:work.id,title:scan.title,version:1,count:1}]);
  await join(2);
  await cmd('show',{ref});
  for(const viewer of [secret,student(2)]){
    const x=await view(viewer);
    assert.equal(x.content.question.prompt,item.prompt);
    assert.doesNotMatch(JSON.stringify(x),/individualRecipients|sheetBatchKey|student-1|correct|teacher-a|rubric|answers/);
  }
  assert.deepEqual(await db.get('task'),scan);
  for(const patch of [{sheetPublication:false},{sheetBatchKey:null},{individualRecipients:{blue:[]}},
      {individualRecipients:{red:['s']}},{classIds:['red']},{teacherId:'other'},{courseId:'macro'},
      {closedBook:true},{deletedAt:'today'},{published:false}]){
    await db.put('assignment',{...scan,...patch});
    assert.deepEqual(await works(),[]);
    await assert.rejects(cmd('show',{ref}),{status:403});
  }
});

test('restrict individually assigned work, incomplete question slices and unpublished revisions',async()=>{
  const {db,library,cmd}=await room();
  for(const patch of [{published:false},{deletedAt:'today'},{courseId:'macro'},{individualRecipients:{blue:['student-1']}}]){
    await db.put('assignment',{...work,...patch});
    await assert.rejects(cmd('show',{ref}),{status:403});
  }
  await db.put('assignment',{...work,rubric:[{...item,questionImages:['valid','missing']}]});
  await db.put('file',{id:'valid',purpose:'library',mime:'image/png'});
  await assert.rejects(material({db,library,user:teacher,room:{cls:'blue',course:'micro'}},ref));
});

test('a broken storage object cannot replace a good screen or start an exercise',async()=>{
  const {cmd,db,join,view,secret}=await room();await join(0);
  const good=await cmd('show',{ref});
  await db.put('assignment',{...work,rubric:[{...item,questionImages:['gone']}]});
  await db.put('file',{id:'gone',purpose:'library',mime:'image/png'});
  await assert.rejects(cmd('show',{ref}));
  await assert.rejects(cmd('ask',{ref,seconds:30}));
  assert.equal((await view(secret)).content.id,good.content.id);
});

test('a prepared question must still belong to this class and match the preview',async()=>{
  const {db,cmd,join,secret,view}=await room();
  await join(1);await cmd('prepare',{ref});
  await db.put('assignment',{...work,classIds:['red']});
  await assert.rejects(cmd('ask',{seconds:60}),{status:403});
  await db.put('assignment',{...work,rubric:[{...item,correctOptions:['B']}]});
  await assert.rejects(cmd('ask',{seconds:60}),{status:409});
  assert.equal((await view(secret)).phase,'lobby');
});

test('validate every slice, including the shared diagram, before display',async()=>{
  const {db,objects,cmd,secret,view,request}=await room();
  const {default:sharp}=await import('sharp');
  const ids=['diagram','options'];
  for(const id of ids)await db.put('file',{id,purpose:'library',mime:'image/png'});
  await db.put('assignment',{...work,rubric:[{...item,questionImages:ids}]});
  objects.set('diagram',await sharp({create:{width:32,height:32,channels:3,background:'blue'}}).png().toBuffer());
  objects.set('options',Buffer.from('corrupt'));
  await assert.rejects(cmd('show',{ref}),{status:422});
  assert.equal((await view(secret)).phase,'lobby');
  objects.set('options',await sharp({create:{width:30,height:30,channels:3,background:'red'}}).png().toBuffer());
  const x=await cmd('show',{ref});
  assert.equal(x.content.question.parts,2);
  for(let part=0;part<2;part++){
    const file=await request(secret,'image',null,{asset:x.content.id,part});
    assert.deepEqual(file.data,objects.get(ids[part]));
  }
});

test('rotating and ending a session cannot revoke a recycled code from another room',async()=>{
  const {db,cmd,start,request}=await room();
  const idFor=n=>'live-join:'+createHash('sha256').update(n).digest('hex');
  const next=await cmd('renew');assert.notEqual(next.code,start.code);
  assert.equal((await db.get(idFor(start.code))).target,start.sid);
  await assert.rejects(request(student(0),'join',{code:start.code}),{status:409});
  const other={id:idFor(next.code),target:randomUUID(),until:Date.now()+50000};
  await db.put('live-key',other);
  await cmd('end');assert.deepEqual(await db.get(other.id),other);
});

test('a retry after the deadline returns a receipt but a first submission is refused',async()=>{
  const {join,vote,cmd,db,sid,view,secret}=await room();
  await join(0);await join(1);
  const q=await cmd('ask',{ref,seconds:60});
  const first=await vote(0,q.round);
  const r=await db.get('live-session:'+sid);r.round.deadline=Date.now()-1;
  await db.put('live-session',r);
  assert.deepEqual((await vote(0,q.round)).receipt,first.receipt);
  await assert.rejects(vote(1,q.round),{status:409});
  const s=await view(secret);
  assert.equal(s.phase,'closed');assert.equal(s.submitted,1);assert.equal(s.correct,undefined);
});

test('remote queue is class and list bound; only a current, rendered question advances that list',async()=>{
  const {db,request,secret,sid,view,cmd,join}=await room();
  const id='lecture-desk:'+JSON.stringify([teacher.id,'blue']);
  const row={source:'work',document:'task',version:1,question:'1',key:'k',title:'Private title'};
  const other={id:'main',items:[row],cursor:''};
  const list='student-requests',target={kind:'queue',list,key:'k'};
  const doc={id,revision:1,active:'main',separated:true,lists:[other,{id:list,cursor:'',items:[{...row,requestCount:2,requestGroup:'first'}]}]};
  const save=()=>db.put('lecture-desk',doc);
  await save();await join(1);
  await assert.rejects(cmd('show',{ref:{...target,list:'foreign'}}),{status:409});
  await assert.rejects(cmd('show',{cls:'red',ref:target}),{status:403});
  await request(teacher,'inspect',{sid,cls:'blue',version:(await view(teacher)).version,ref:target});
  assert.deepEqual(await db.get(id),doc);
  const first=await cmd('show',{ref:target});
  const ack=version=>request(secret,'ack',{version});
  await ack(first.version-1);
  assert.deepEqual(await db.get(id),doc);
  // Withdrawal followed by a new request for the same question, before ACK.
  doc.lists[1].items[0].requestGroup='replacement';await save();
  await ack(first.version);assert.deepEqual(await db.get(id),doc);
  const next=await cmd('show',{ref:target});
  await ack(next.version);await ack(next.version);
  const after=await db.get(id);
  assert.equal(after.active,'main');assert.equal(after.revision,2);
  assert.deepEqual(after.lists[0],other);
  assert.equal(after.lists[1].cursor,'k');
  assert.ok(after.lists[1].items[0].explainedAt);
  for(const u of [secret,student(1)])assert.doesNotMatch(JSON.stringify(await view(u)),/requestCount|student-requests|replacement|Private title|explainedAt/);
  const legacy=await cmd('show',{ref:{kind:'queue',key:'k'}});
  assert.equal(legacy.position.ref.list,'main');
  await cmd('end');
});
