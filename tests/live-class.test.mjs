import test from 'node:test';
import assert from 'node:assert/strict';
import {snapshot,acceptAnswer} from '../homework-server/live.mjs';
import {questionData,rankedQuestions,rankedRef,optionCounts} from '../homework-server/live-materials.mjs';

function fixture(){
 const paper={id:'q',kind:'work',...questionData({type:'choice',options:['A','B'],questionImages:['a','b'],correctOptions:['B'],criteria:'private',explanation:'private'})};
 const members=Array.from({length:6},(_,i)=>({id:'s'+i,seat:i+1,name:'private'}));
 return {type:'live-session',screen:'private',remote:'private',teacherId:'private',members,until:Date.now()+10000,
  prepared:paper,phase:'open',round:{id:'one',paper,deadline:1000,answers:{},audience:members.slice(0,5).map(m=>m.id)}};
}
test('课堂题面按原顺序保留共用材料，无答案或多选不可自动判分',()=>{
 const paper=fixture().round.paper;
 assert.deepEqual(paper.images,['a','b']);
 assert.equal(paper.question.parts,2);
 assert.equal(paper.correct,'B');
 for(const key of [[],['A','B'],['D']])assert.equal(questionData({type:'choice',questionImages:['x'],options:['A','B'],correctOptions:key}).correct,null);
 assert.equal(questionData({type:'choice',status:'draft',answer:'B',questionImages:['x']},true).correct,null);
});
test('同一轮重复提交幂等，未入场、超时改选、旧轮次和超时提交不覆盖回答',()=>{
 const r=fixture(),answer=(id,choice='A',round='one',now=900)=>acceptAnswer(r,{id},{choice,round},now);
 assert.ok(answer('s0'));const receipt=r.round.answers.s0;
 assert.equal(answer('s0','A','one',1001),false);
 assert.throws(()=>answer('s5'));assert.throws(()=>answer('s0','B','one',1000));assert.throws(()=>answer('s1','A','another'));assert.throws(()=>answer('s1','A','one',1000));
 assert.deepEqual(r.round.answers,{s0:receipt});
});
test('课堂大屏与学生只收到公用题面，未收题不泄露答案及人数分布',()=>{
 const r=fixture();
 for(const m of r.members.slice(0,4))acceptAnswer(r,m,{choice:'B',round:'one'},999);
 for(const role of ['student','board']){
  const s=snapshot(r,role,'s4');
  assert.equal(s.correct,undefined);assert.equal(s.receipt,undefined);assert.equal(s.counts,undefined);assert.equal(s.prepared,undefined);
  assert.ok(!JSON.stringify(s).includes('private'));
 }
 assert.equal(snapshot(r,'teacher','t','x').control,false);
 assert.equal(snapshot(r,'teacher','t','private').control,true);
 assert.equal(snapshot(r,'student','s2').receipt.choice,'B');
 r.phase='distribution';assert.equal(snapshot(r,'board').counts,undefined);
 r.phase='open';acceptAnswer(r,r.members[4],{choice:'A',round:'one'},990);
 assert.equal(snapshot(r,'board').counts,undefined);
 r.phase='distribution';assert.equal(snapshot(r,'board').counts[1].count,4);assert.equal(snapshot(r,'board').correct,undefined);
 r.phase='revealed';assert.equal(snapshot(r,'student','s0').correct,'B');
 r.ended=1;assert.equal(snapshot(r,'board').content,undefined);
});

test('私人备课、材料标题、班级游标和评分不进入大屏或学生题面',()=>{
 const r=fixture();
 r.position={...r.round.paper,caption:'private'};
 r.preview=r.position;r.last={info:'private'};r.round=null;r.phase='review';
 for(const role of ['board','student']){
   const value=snapshot(r,role,'s2');
   assert(!value.preview&&!value.last&&!value.correct);
   assert(!JSON.stringify(value).includes('private'));
 }
 assert.equal(snapshot(r,'teacher','t').content.caption,'private');
});
test('闭卷模考或计时测验阻止入课，普通练习与已交测验不影响入课',async()=>{
 const {classroomExamLocked}=await import('../homework-server/live.mjs');
 const user={role:'student',id:'s1'};
 const scope={personalPractice:false};
 const db={activeMockScopes:async()=>[scope],query:async()=>({rows:[]})};
 assert.equal(await classroomExamLocked(db,user),true);
 assert.equal(await classroomExamLocked(db,{role:'teacher'}),false);
 scope.personalPractice=true;
 assert.equal(await classroomExamLocked(db,user),false);
 const work={id:'a',version:1,timeLimitMinutes:10};
 db.query=async()=>({rows:[{id:'a',version:1,start:new Date().toISOString()}]});
 db.getMany=async()=>[work];
 assert.equal(await classroomExamLocked(db,user),true);
 work.deletedAt='now';assert.equal(await classroomExamLocked(db,user),false);
});

test('互动课件按本班 Topic 映射独立课件，限制页码和演示步数，原 PDF 仍可引用',async()=>{
 const {liveDecks,material}=await import('../homework-server/live-materials.mjs');
 const {default:steps}=await import('../homework-server/live-deck-steps.json',{with:{type:'json'}});
 const unit={type:'library-unit',id:'micro-unit-2',version:4,topics:[{id:'2.4',title:'Supply'}],resources:[{fileId:'pdf',kind:'slides',pages:2}]};
 const ctx={db:{get:async id=>id==='pdf'?{mime:'application/pdf',id,purpose:'library'}:unit},room:{course:'micro'},user:{},library:{canTeach:()=>true}};
 const [deck]=liveDecks(unit,'micro');
 const expectedPages=steps['micro/2.4.html'].length,firstSteps=steps['micro/2.4.html'][0];
 assert.equal(deck.pages,expectedPages);assert.deepEqual(liveDecks(unit,'igcse-0455'),[]);
 const ref={kind:'slide',file:deck.ref,unit:unit.id,page:1,step:2,lang:'zh'};
 const m=await material(ctx,ref);
 assert.deepEqual(m.interactive,{slide:1,step:2,steps:firstSteps,lang:'zh'});
 assert.equal((await material(ctx,{...ref,file:'pdf'})).images[0],'pdf');
 for(const change of [{file:'interactive:macro:2.4'},{page:expectedPages+1},{step:firstSteps+1},{step:0},{version:5},{file:'interactive:micro:2.3'}]){
   await assert.rejects(material(ctx,{...ref,...change}));
 }
 await assert.rejects(material({...ctx,room:{course:'macro'}},ref));
 const r={...fixture(),position:m,round:null,phase:'slides'};
 const board=snapshot(r,'board');
 assert(board.content.ticket&&!snapshot(r,'student','s0').content.ticket);
 r.position=await material(ctx,{...ref,step:1});
 assert.notEqual(snapshot(r,'board').content.ticket,board.content.ticket);
 r.paused=true;
 assert.equal(snapshot(r,'board').content,undefined);
});

test('所有互动课件均有演示步骤，合辑页码不越界',async()=>{
 const {listInteractiveSlideTopics}=await import('../homework/interactive-slides-map.js');
 const {default:steps}=await import('../homework-server/live-deck-steps.json',{with:{type:'json'}});
 for(const d of listInteractiveSlideTopics()){
  const pages=steps[d.file];
  assert(pages.length>0&&pages.every(n=>Number.isSafeInteger(n)&&n>0),d.file);
  if(d.totalSlides)assert.equal(pages.length,d.totalSlides);
  assert((d.endSlide||d.startSlide)<=pages.length);
 }
});

test('课堂正确率排序保留同分原序，未评分置末，只有教师控制端可见',()=>{
 const stats={a:{type:'choice',correct:2,graded:5,rate:40},b:{type:'short',points:1,possible:5,graded:1,rate:20},c:{type:'choice',correct:1,graded:5,rate:20}};
 const refs=['a','d','b','c'].map((key,index)=>({key,index}));
 const rows=rankedQuestions(refs,stats,null);
 assert.deepEqual(rows.map(x=>x.index),[2,3,0,1]);
 assert.equal(rows[0].frq,true);
 assert.deepEqual(rankedQuestions(refs,stats,20),rows.slice(0,2));
 assert.throws(()=>rankedQuestions(refs,stats,30),/范围/);
 assert.throws(()=>rankedQuestions(refs,{},null),/暂无/);
 assert.throws(()=>rankedQuestions(refs,{a:stats.a},20),/没有符合/);
 const r=fixture();r.round=null;r.phase='review';r.reviewOrder={rows,cursor:1,source:{kind:'work',document:'w',version:1}};
 assert.throws(()=>rankedRef(r.reviewOrder,4),/位置/);
 for(const role of ['board','student','teacher'])assert(!snapshot(r,role,'s1','other').reviewOrder);
 assert.deepEqual(snapshot(r,'teacher','private','private').reviewOrder,r.reviewOrder);
});

test('课堂遥控器按选项计数，多选去重，缺失和空白不混入选项',()=>{
 const counts=optionCounts([{label:'D',count:3},{label:'AA',count:1},{label:'AD',count:2},
  {label:'B、D',count:1},{label:'未作答',count:2},{label:'未记录选项',count:1}]);
 assert.deepEqual(counts,{A:3,D:6,B:1,multi:3,blank:2,unknown:1});
});
test('选项分布只随当前讲评题到遥控器，非控制端、学生、大屏和随堂练不接收',()=>{
 const r=fixture(),round=r.round;
 r.position={...round.paper,lectureRef:{source:'work',document:'w',version:1}};
 r.round=null;r.phase='review';
 const remote=()=>snapshot(r,'teacher','private','private');
 const hidden=()=>{for(const s of [snapshot(r,'teacher','private','other'),snapshot(r,'board'),snapshot(r,'student','s1')]){
  assert(!s.reviewOrder&&!s.optionSource&&!s.optionCounts&&!s.content?.optionCounts);
 }};
 assert.deepEqual(remote().optionSource,{document:'w',version:1});hidden();
 r.reviewOrder={cursor:1,rows:[{index:1,counts:{A:1}},{index:0,counts:{B:2}}]};
 assert.deepEqual(remote().optionCounts,{B:2});
 assert.deepEqual(remote().reviewOrder.rows,[{index:1},{index:0}]);hidden();
 r.round=round;r.phase='open';
 assert(!remote().optionSource&&!remote().optionCounts&&!remote().reviewOrder);
});

test('互动放映前进和后退完全可逆，跨页还原上页最后一步且不跨 Topic',async()=>{
 const {slideTarget}=await import('../assets/live/deck.js');
 const {material,liveDecks}=await import('../homework-server/live-materials.mjs');
 const {listInteractiveSlideTopics}=await import('../homework/interactive-slides-map.js');
 const {default:steps}=await import('../homework-server/live-deck-steps.json',{with:{type:'json'}});
 for(const d of listInteractiveSlideTopics()){
   const unit={type:'library-unit',id:d.course+'-unit-'+d.topicId.split('.')[0],topics:[{id:d.topicId}]};
   const ctx={db:{get:async()=>unit},room:{course:d.course},user:{},library:{canTeach:()=>true}};
   const [deck]=liveDecks(unit,d.course);
   const timeline=steps[d.file].slice(d.startSlide-1,d.endSlide||steps[d.file].length)
     .flatMap((count,i)=>Array.from({length:count},(_,j)=>[i+1,j+1]));
   let current=await material(ctx,{kind:'slide',unit:unit.id,file:deck.ref,page:1,lang:'zh'});
   for(const direction of [1,-1]){
     assert.equal(slideTarget(current,-direction),null);
     for(const [page,step] of timeline){
       assert.deepEqual([current.page,current.interactive.step],[page,step],d.file);
       assert.equal(current.ref.step,step);
       assert.equal(current.ref.lang,'zh');
       const target=slideTarget(current,direction);
       if(target)current=await material(ctx,{...current.ref,...target});
     }
     assert.equal(slideTarget(current,direction),null);
     timeline.reverse();
   }
 }
 assert.deepEqual(slideTarget({page:2,pages:3},-1),{page:1,step:1});
 assert.equal(slideTarget({page:3,pages:3},1),null);
});

test('课堂首屏再次验证当前学籍、入班记录和考试状态，只交付本人可见内容',async()=>{
 const {studentArrival}=await import('../homework-server/live.mjs');
 const sid='12345678-1234-1234-1234-123456789abc';
 const r={...fixture(),sid,course:'micro',cls:'m1',seq:9};
 r.round.deadline=Date.now()+30000;
 acceptAnswer(r,r.members[1],{round:r.round.id,choice:'B'});
 const user={id:'s0',role:'student'},classes=[{id:'bookself-class:m1',course:'micro'}];
 const db={get:async id=>id==='live-session:'+sid?r:null,activeMockScopes:async()=>[],query:async()=>({rows:[]})};
 const read=(u=user,c=classes)=>studentArrival(db,u,c,sid);
 const data=await read();
 assert.equal(data.sid,sid);assert.equal(data.seq,9);assert.equal(data.eligible,true);
 assert(!data.receipt&&!data.correct&&!data.people&&!data.counts&&!data.code);
 assert(!JSON.stringify(data).includes('private'));
 assert.equal(await read({...user,id:'outsider'}),null);
 assert.equal(await read({...user,mustChangePassword:true}),null);
 assert.equal(await read({...user,role:'teacher'}),null);
 await assert.rejects(read(user,[]),{status:403});
 await assert.rejects(read(user,[{id:'m1',course:'macro'}]),{status:403});
 await assert.rejects(read(user,[{...classes[0],archived:true}]),{status:403});
 db.activeMockScopes=async()=>[{personalPractice:false}];
 assert.equal(await read(),null);
 db.activeMockScopes=async()=>[];
 r.round.deadline=1;assert.equal(await read(),null);
 r.ended=true;r.phase='closed';assert.equal(await read(),null);
});

test('只有已看到同一版本的学生可省略首条刷新，课间切换和重连不会漏掉新题',async()=>{
 const {liveService}=await import('../homework-server/live.mjs');
 const {EventEmitter}=await import('node:events');
 const sid='12345678-1234-1234-1234-123456789abc';
 const room={...fixture(),sid,cls:'c',course:'macro',seq:5,phase:'lobby',round:null};
 const db={get:async()=>room,activeMockScopes:async()=>[],query:async()=>({rows:[]})};
 const service=liveService({db});
 async function first(since,id='s0'){
   const url=new URL('https://local/api/homework/live/events?sid='+sid+since);
   const res=new EventEmitter();let text='';
   res.writeHead=status=>assert.equal(status,200);res.write=s=>{text+=s};
   try{
     await service({req:{headers:{}},res,route:['live','events'],method:'GET',url,user:{role:'student',id},classes:[{id:'c',course:'macro'}]});
     return text;
   }finally{res.emit('close')}
 }
 assert.equal(await first('&since=5'),': ready\n\n');
 assert.match(await first(''),/data: refresh/);
 room.seq++;assert.match(await first('&since=5'),/data: refresh/);
 await assert.rejects(first('&since=6','not-joined'),{status:403});
 room.ended=true;await assert.rejects(first('&since=6'),{status:410});
});

test('学生码覆盖整节课，先 20 人再过六分钟加入 16 人，换码、跨班、下课仍受限',async t=>{
 const {liveService}=await import('../homework-server/live.mjs');
 const start=Date.now();
 t.mock.timers.enable({apis:['Date'],now:start});
 const records=new Map(),client={query:async()=>({rows:[]})};
 const db={
  tx:fn=>fn(client),get:async key=>structuredClone(records.get(key)),
  put:async (kind,r)=>records.set(r.id,structuredClone({...r,type:kind})),
  remove:async key=>records.delete(key),activeMockScopes:async()=>[],query:client.query
 };
 const handle=liveService({db}),teacher={role:'teacher',id:'teacher'},remote='12345678-1234-1234-1234-123456789abc';
 async function request(op,user,data,cls='one'){
  let result;
  await handle({req:{headers:{'x-class-remote':remote}},res:{},route:['live',op],method:'POST',user,
   classes:[{id:cls,course:'micro'}],rate:()=>{},body:async()=>data,json:(_,s)=>{result=s}});
  return result;
 }
 const screen=await request('pair-code',null,{});
 assert.equal(screen.until,start+120000);
 const room=await request('pair',teacher,{cls:'one',code:screen.code});
 assert.equal(room.codeUntil,room.until);
 const key=()=>[...records.values()].find(x=>x.type==='live-key'&&x.target===room.sid&&x.until===room.until);
 assert.ok(key());
 const join=(i,code=room.code,cls)=>request('join',{role:'student',id:'s'+i,name:'student '+i},{code},cls);
 for(let i=0;i<36;i++){
  if(i===20)t.mock.timers.tick(360000);
  const v=await join(i);assert.equal(v.joined,i+1);assert(!v.code&&!v.people);
 }
 assert.equal((await join(25)).joined,36);
 await assert.rejects(join(36,room.code,'other'),{status:403});
 const command=(action,version)=>request('command',teacher,{action,sid:room.sid,cls:'one',version});
 const fresh=await command('renew',room.version);
 assert.notEqual(fresh.code,room.code);assert.equal(fresh.codeUntil,room.until);
 await assert.rejects(join(36),{status:409});
 t.mock.timers.tick(360000);
 assert.equal((await join(36,fresh.code)).joined,37);
 await command('end',fresh.version);
 await assert.rejects(join(37,fresh.code),{status:410});
});

test('课件目录按数字排序，单元复习在专题之后且不混入原版 PDF 和教师文件',async()=>{
 const {catalogDecks}=await import('../homework-server/live-materials.mjs');
 const resource=(fileId,topicId,deckId)=>({fileId,deckId,topicId,kind:'slides',pages:8,title:topicId?topicId+' 专题复习':'单元复习'});
 const units=[{id:'macro-unit-10',resources:[resource('later','10.1','ten')]},
  {id:'macro-unit-2',topics:[{id:'2.2',title:'GDP'}],resources:[
    resource('all','','unit'),resource('ten','2.10','t'),resource('two','2.2','s'),
    resource('original'),{...resource('private'),audience:'teacher'},
    {kind:'presentation-original',fileId:'ppt',deckId:'s',audience:'teacher'}
  ]}];
 const decks=catalogDecks(units,'macro');
 assert.deepEqual(decks.filter(d=>d.review).map(d=>d.ref),['two','ten','all','later']);
 assert.deepEqual(decks.filter(d=>!d.review&&!d.interactive).map(d=>d.ref),['original']);
 assert.equal(decks.find(d=>d.ref==='two').title,'2.2 · GDP');
 assert.ok(!JSON.stringify(decks).includes('private'));
 assert.ok(!JSON.stringify(decks).includes('ppt'));
});
