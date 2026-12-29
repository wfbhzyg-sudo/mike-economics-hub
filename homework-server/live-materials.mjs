import {isDemo,permitsQuestion} from './demo-access.mjs';
import {REQUESTS,separateRequests} from './lecture-requests.mjs';
import {lectureStatistics,lectureLimits,lectureBelow,sortLectureItems} from './lecture-stats.mjs';
import {assert} from './validation.mjs';
import {classKey,assignmentCourse} from '../homework/course-scope.js';
import {unitCourse} from '../homework/subject-catalog.js';
import {automaticGradeReady,libraryOptions} from '../homework/library-grading.js';
import {interactiveSlideForTopic} from '../homework/interactive-slides-map.js';
import steps from './live-deck-steps.json' with {type:'json'};
import {readFile} from 'node:fs/promises';
import {gzip} from 'node:zlib';
import {promisify} from 'node:util';
import {randomUUID} from 'node:crypto';

const supportedImage=/^image\/(png|webp|jpeg)$/;
const title=x=>String(x||'').slice(0,130);
// A sheet batch issues private receipts only to students whose scans were
// confirmed. The printed questions belong to the class, unlike personal tasks.
// Keep the release list intact for homework visibility and lectureStatistics.
function classPaper(work,cls){
  const recipients=work.individualRecipients;
  if(work.sheetPublication===true){
    return !!work.sheetBatchKey && work.classIds?.length===1 &&
      Array.isArray(recipients?.[cls]) && recipients[cls].length>0;
  }
  return !Object.keys(recipients||{}).some(k=>classKey(k)===cls);
}
const inClass=(work,user,room)=>work?.teacherId===user.id && work.published && !work.deletedAt && !work.closedBook &&
  classPaper(work,room.cls) &&
  work.classIds?.some(c=>classKey(c)===room.cls) &&
  assignmentCourse(work,[{id:room.cls,name:room.name,course:room.course}])===room.course;
const validUnit=(u,room,user,library)=>u?.type==='library-unit'&&!u.draft&&unitCourse(u)===room.course&&library.canTeach(u,user);
const slides=u=>(u.resources||[]).filter(r=>r.kind==='slides'&&r.fileId&&r.audience!=='teacher'&&r.pages>0);

// Only the signed-in teacher's authorised course topics can become live decks.
// The local page number is relative to the topic, even in a combined HTML file.
export function liveDecks(u,course){
  return (u.topics||[]).flatMap(t=>{
    const deck=interactiveSlideForTopic(course,t.id);
    if(!deck)return [];
    const start=deck.startSlide,all=steps[deck.file],end=deck.endSlide||all.length;
    return [{unit:u.id,ref:'interactive:'+course+':'+t.id,version:u.version||1,topic:t.id,
      title:title(t.id+' · '+(t.title||t.name||u.title)),interactive:true,pages:end-start+1}];
  });
}

// A review presentation uses a PDF for display. Only the paired deck marker
// distinguishes it from the original unit PDF. Keep private file ids out.
function slideTitle(unit,r){
  if(r.deckId&&r.topicId&&r.title===r.topicId+' 专题复习'){
    const topic=unit.topics?.find(t=>t.id===r.topicId);
    if(topic?.title||topic?.name)return title(r.topicId+' · '+(topic.title||topic.name));
  }
  return title(r.title||r.name||unit.title);
}
export function catalogDecks(units,course){
  const compare=(a,b)=>String(a).localeCompare(String(b),'en',{numeric:true});
  const sorted=[...units].sort((a,b)=>compare(a.id,b.id));
  const byTopic=(a,b)=>Number(!a.topic)-Number(!b.topic)||compare(a.topic,b.topic);
  const interactive=sorted.flatMap(u=>liveDecks(u,course).sort(byTopic));
  const files=sorted.flatMap(u=>slides(u).map(r=>({
    unit:u.id,ref:r.fileId,version:u.version||1,pages:r.pages,title:slideTitle(u,r),
    topic:r.topicId||'',...(r.deckId?{review:true}:{})
  })).sort(byTopic));
  return [...interactive,...files.filter(d=>!d.review),...files.filter(d=>d.review)];
}

// Coalesce the class's initial burst of reads, not the session checks.
// Only cache public-to-the-class static bytes, never a room, URL or ticket.
const compressed=new Map();
function deckBytes(file){
  if(!compressed.has(file)){
    const task=readFile(new URL('../assets/interactive-slides/'+file,import.meta.url),'utf8')
      .then(html=>promisify(gzip)(html.replace(/<\/body>/i,'<script src="/assets/live/project.js"></script></body>'),{level:3}))
      .catch(e=>{if(compressed.get(file)===task)compressed.delete(file);throw e});
    compressed.set(file,task);
    if(compressed.size>8)compressed.delete(compressed.keys().next().value);
  }
  return compressed.get(file);
}

export async function serveDeck(res,course,m){
  const deck=interactiveSlideForTopic(course,m.topic);
  assert(deck&&m.interactive,'互动课件不可用',404);
  // Never use a client-supplied path. Only serve the reviewed, self-contained HTML assets.
  const bytes=await deckBytes(deck.file);
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Length':bytes.length,'Content-Encoding':'gzip',
    'Content-Security-Policy':"default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; img-src blob: data:; font-src data:; connect-src 'none'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'",
    'X-Frame-Options':'SAMEORIGIN','Referrer-Policy':'no-referrer','Cache-Control':'private, no-store'});
  res.end(bytes);
  return true;
}

export function questionData(q,bank=false){
  const images=(q.questionImages||[]).map(x=>typeof x==='string'?x:x?.fileId||x?.id).filter(Boolean);
  const prompt=String(q.stem||q.prompt||'').trim().slice(0,14000);
  const labels=bank?libraryOptions(q):(q.options||[]).map(o=>typeof o==='string'?o:o.label);
  const options=q.type!=='choice'?[]:labels.filter(k=>/^[A-J]$/.test(k)).map(label=>({
    label,text:String((q.options||[]).find(o=>o.label===label)?.text||q.optionText?.[label]||'').trim().slice(0,4000)
  }));
  const key=bank?automaticGradeReady(q)&&q.answer:!q.manualGradingRequired&&q.choiceMode!=='multiple'&&q.correctOptions?.length===1&&q.correctOptions[0];
  const complete=(images.length||prompt&&options.every(o=>o.text))&&images.length===(q.questionImages||[]).length&&
    q.questionVisualStatus!=='incomplete'&&!q.reviewFlags?.length&&!q.manualGradingRequired&&q.choiceMode!=='multiple';
  const correct=complete&&options.length>=2&&new Set(labels).size===options.length&&options.some(o=>o.label===key)?key:null;
  return {images,correct,question:{prompt:images.length&&!q.promptSupplement?'':prompt,options,parts:images.length}};
}

export async function catalog({db,user,room,library,bankOnly=false,queueOnly=false,listId,picker=false}){
  const desk=separateRequests(await db.get('lecture-desk:'+JSON.stringify([user.id,room.cls])));
  const lists=desk?.lists||[];
  const requests=lists.find(l=>l.id===REQUESTS);
  const manual=lists.filter(l=>l.id!==REQUESTS);
  const selected=manual.find(l=>l.id===listId)||manual.find(l=>l.id===desk.active)||
    manual.find(l=>l.id===desk.manual)||manual[0];
  // The phone needs at most two lists. Avoid reloading all course materials on refresh.
  const wanted=picker?[...(selected?.items||[]),...(requests?.items||[])]:[];
  const documents=source=>[...new Set(wanted.filter(r=>r.source===source).map(r=>r.document))];
  const unitRows=picker?await db.getMany(documents('bank'),undefined,'library-unit'):await db.list('library-unit');
  const units=unitRows.filter(u=>validUnit(u,room,user,library)).sort((a,b)=>a.id.localeCompare(b.id,undefined,{numeric:true}));
  if(bankOnly){
    const demo=isDemo(user);
    const records=units.length?(await db.query("SELECT id,data->>'unitId' AS unit,"+(demo?"data->'relatedTopics' AS related,":"")+"data->>'topic' AS topic,data->>'number' AS num,left(coalesce(data->>'stem',data->>'prompt',data->>'source'),70) AS title FROM "+db.table+
    " WHERE kind='library-question' AND data->>'unitId'=ANY($1) AND data->>'type'='choice' AND data->>'status'='ready'"+
    " AND data->>'questionVisualStatus' IS DISTINCT FROM 'incomplete' AND data->>'choiceMode' IS DISTINCT FROM 'multiple'"+
    " AND data->>'manualGradingRequired' IS DISTINCT FROM 'true' AND COALESCE(data->'reviewFlags','[]'::jsonb)='[]'::jsonb AND data->>'answer' ~ '^[A-E]$' AND nullif(data->>'deletedAt','') IS NULL ORDER BY data->>'unitId',data->>'topic',created,id",
    [units.map(u=>u.id)])).rows.sort((a,b)=>String(a.topic).localeCompare(String(b.topic),undefined,{numeric:true})): [];
    const bank=demo?records.filter(q=>permitsQuestion(user,{unitId:q.unit,topic:q.topic,relatedTopics:q.related})).map(({related,...row})=>row):records;
    const practiced=await db.query(`SELECT DISTINCT data->'paper'->'lectureRef'->>'question' AS id FROM ${db.table}
      WHERE kind='live-round' AND data->>'cls'=$1 AND data->>'course'=$2
      AND created>=now()-interval '180 days' AND data->'paper'->'lectureRef'->>'source'='bank'`,[room.cls,room.course]);
    const allowed=new Set(bank.map(x=>x.id));
    return {bank,practicedIds:practiced.rows.map(x=>x.id).filter(id=>allowed.has(id))};
  }
  const ids=documents('work');
  const works=picker&&!ids.length?[]:(await db.query('SELECT data - ARRAY[\'rubric\',\'draftRubric\',\'paper\']::text[] AS a,jsonb_array_length(data->\'rubric\') AS count FROM '+db.table+
    " WHERE kind='assignment' AND data->>'teacherId'=$1 AND data->'classIds' ?| $2::text[] AND data->>'published'='true' AND data->'rubric'->0 IS NOT NULL"+
    (picker?" AND id=ANY($3::text[])":" ORDER BY created DESC"),
    [user.id,[room.cls,'bookself-class:'+room.cls],...(picker?[ids]:[])])).rows.filter(({a})=>inClass(a,user,room)).map(({a,count})=>({id:a.id,title:title(a.title),version:a.version||1,count}));
  const activeId=listId??room.position?.ref?.list??room.last?.queue?.list??desk?.active;
  const list=lists.find(l=>l.id===activeId)??(listId==null?lists.find(l=>l.id===desk?.active):null);
  const allowedUnits=new Set(units.map(u=>u.id)),versions=new Map(works.map(w=>[w.id,w.version]));
  const eligible=r=>r.source==='bank'?allowedUnits.has(r.document):
    versions.has(r.document)&&(!r.version||r.version===versions.get(r.document));
  if(queueOnly)return (list?.items||[]).filter(eligible);
  const votes=new Map(requests?.items.map(r=>[r.key,r]));
  // Share only the projection indicator across identical refs, never membership or order.
  const seen=new Set();
  if(picker)for(const l of lists)for(const r of l.items)if(r.explainedAt)seen.add(r.key);
  function compact(l){
    const queue=(l?.items||[]).filter(eligible).map(({key,title})=>{
      const vote=votes.get(key);
      return {key,title,...(picker?{explained:seen.has(key)}:{}),
        ...(picker||l.id===REQUESTS?{count:vote?.requestCount||0}:{}),
        ...(l.id===REQUESTS?{at:vote?.lastRequestAt||0}:{})};
    });
    return {listId:l?.id,listName:l?.name,queue,cursor:Math.max(0,queue.findIndex(r=>r.key===l?.cursor)),order:l?.order};
  }
  if(picker){
    return {manual:compact(selected),requests:compact(requests||{id:REQUESTS,name:'学生点题',items:[]}),
      lists:manual.map(({id,name})=>({id,name}))};
  }
  return {decks:catalogDecks(units,room.course),works,...compact(list)};
}
// Compact, anonymous counts only. Multiple marks count once per option per
// student, while the denominator is always the number of graded papers.
export function optionCounts(distribution){
  const counts={};
  for(const {label,count} of distribution||[]){
    const raw=String(label).trim().toUpperCase();
    const labels=/^[A-J](?:[、, ]?[A-J])*$/.test(raw)
      ?new Set(raw.match(/[A-J]/g)):[raw==='未作答'?'blank':'unknown'];
    for(const k of labels)counts[k]=(counts[k]||0)+count;
    if(labels.size>1)counts.multi=(counts.multi||0)+count;
  }
  return counts;
}

function summary(stat){
  const frq=stat.type!=='choice';
  return {rate:stat.rate,graded:stat.graded,frq,...(frq||!stat.distribution?.length?{}:{counts:optionCounts(stat.distribution)})};
}

// Freeze the order for this explanation only. It never replaces the original
// rubric or the teacher's saved list, even if grades change during the lesson.
export function rankedQuestions(refs,stats,limit){
  assert(limit===null||lectureLimits.includes(limit),'请选择正确率范围');
  assert(refs.some(r=>Number.isFinite(stats[r.key]?.rate)),'本班暂无已评分题目，请按原顺序讲评');
  const picked=limit===null?refs:refs.filter(r=>lectureBelow(stats[r.key],limit));
  assert(picked.length,'本班没有符合该范围的题目，请扩大范围');
  return sortLectureItems(picked,stats).map(q=>{
    const stat=stats[q.key];
    const target=q.index===undefined?{key:q.key}:{index:q.index};
    return stat?{...target,...summary(stat)}:target;
  });
}

async function classStats(ctx,refs,availableStudents){
  const {db,user,room}=ctx;
  const studentIds=(await availableStudents()).filter(s=>s.classIds?.some(k=>classKey(k)===room.cls)).map(s=>s.id);
  return lectureStatistics({db,teacherId:user.id,classId:room.cls,studentIds,refs});
}

async function workStats(ctx,ref,availableStudents){
  const {db,user,room}=ctx;
  const [a]=await db.getMany([ref.document],undefined,'assignment');
  assert(inClass(a,user,room),'作业不属于当前班级',403);
  const version=a.version||1;
  assert(version===ref.version,'作业已更新，请刷新本班资料',409);
  const source={kind:'work',document:a.id,version};
  const refs=(a.rubric||[]).map((q,index)=>({
    source:'work',document:a.id,version,index,question:String(q.id),
    key:JSON.stringify(['work',a.id,version,String(q.id)])
  }));
  const stats=await classStats(ctx,refs,availableStudents);
  return {source,refs,stats};
}

export async function reviewOrder(ctx,ref,limit,availableStudents){
  if(ref?.kind==='work'){
    const {source,refs,stats}=await workStats(ctx,ref,availableStudents);
    return {source,limit,rows:rankedQuestions(refs,stats,limit),cursor:0};
  }
  assert(ref?.kind==='queue','请选择本班作业或讲评题单');
  const refs=await catalog({...ctx,queueOnly:true,listId:ref.list});
  assert(refs.some(r=>r.source==='work'),'题单暂无本班作业，请按原顺序讲评');
  const stats=await classStats(ctx,refs,availableStudents);
  return {source:ref.list?{kind:'queue',list:ref.list}:{kind:'queue'},limit,rows:rankedQuestions(refs,stats,limit),cursor:0};
}

// Unsorted review: the remote fetches once per active work, off the board path.
export async function workOptions(ctx,availableStudents){
  const {refs,stats}=await workStats(ctx,ctx.room.position.lectureRef,availableStudents);
  return refs.map(r=>{
    const stat=stats[r.key];
    return stat?.type==='choice'?summary(stat):null;
  });
}
export function rankedRef(order,cursor){
  assert(Number.isInteger(cursor)&&order?.rows[cursor],'讲评位置已变动，请重新选择',409);
  const item=order.rows[cursor];
  return order.source.kind==='work'?{...order.source,index:item.index}:{...order.source,key:item.key};
}

export async function material({db,user,library,room},ref,c){
  assert(ref&&typeof ref==='object','请选择教学内容');
  const base={id:randomUUID(),ref:Object.fromEntries(['kind','unit','file','page','key','document','index','version','question'].filter(k=>['number','string'].includes(typeof ref[k])).map(k=>[k,ref[k]])),kind:ref.kind};
  if(ref.kind==='slide'){
    if(typeof ref.file==='string'&&/^lesson:[a-f0-9-]{36}$/.test(ref.file)){
      const {checkTool}=await import('./teacher-tools.mjs');
      const grant=await checkTool(db,user,'publish',c);
      assert((!grant.course||grant.course===room.course)&&(!grant.classId||classKey(grant.classId)===room.cls),'超出授权范围',403);
      const task=await db.get('mike-task:'+user.id+':'+ref.file.slice(7),c);
      assert(task?.type==='mike-task'&&task.teacherId===user.id&&task.course===room.course&&
        task.classId&&classKey(task.classId)===room.cls,'这份教案不属于当前课堂',403);
      assert(task.version===ref.version&&task.lesson&&Number.isInteger(ref.page),'教案已变化，请重新预览',409);
      const page=task.lesson.pages[ref.page-1];assert(page,'请核对放映页码');
      return {...base,images:[],caption:page.title,page:ref.page,pages:task.lesson.pages.length,
        lesson:{title:page.title,slide:page.slide}};
    }
    const unit=await db.get(ref.unit,c);
    assert(validUnit(unit,room,user,library),'本班不能使用该课件',403);
    assert(!ref.version||ref.version===(unit.version||1),'课件已更新，请重新选择',409);
    base.ref.version=unit.version||1;
    if(String(ref.file).startsWith('interactive:')){
      const d=liveDecks(unit,room.course).find(x=>x.ref===ref.file);
      assert(d&&Number.isInteger(ref.page)&&ref.page>=1&&ref.page<=d.pages,'本节互动课件页码无效');
      const deck=interactiveSlideForTopic(room.course,d.topic),slide=deck.startSlide+ref.page-1;
      const count=steps[deck.file][slide-1],step=ref.step==='last'?count:(ref.step??1);
      assert(Number.isInteger(step)&&step>=1&&step<=count,'演示步骤无效');
      const lang=ref.lang==='zh'?'zh':'en';
      Object.assign(base.ref,{step,lang});
      return {...base,caption:d.title,topic:d.topic,page:ref.page,pages:d.pages,images:[],
        interactive:{slide,step,steps:count,lang}};
    }
    const r=slides(unit).find(x=>x.fileId===ref.file);
    assert(r&&Number.isInteger(ref.page)&&ref.page>=1&&ref.page<=r.pages,'课件页码无效');
    const file=await db.get(r.fileId,c);
    assert(file?.mime==='application/pdf'&&file.purpose==='library','未找到可放映的课件',404);
    return {...base,caption:slideTitle(unit,r),topic:r.topicId||'',page:ref.page,pages:r.pages,images:[file.id]};
  }
  let r=ref,q,number,caption;
  if(ref.kind==='queue'){
    const desk=separateRequests(await db.get('lecture-desk:'+JSON.stringify([user.id,room.cls]),c));
    const list=desk?.lists?.find(l=>l.id===(ref.list??desk.active));
    base.desk={id:desk?.id,list:list?.id,revision:desk?.revision};
    r=list?.items?.find(x=>x.key===ref.key);
    assert(r,'讲评题单已更新，请重新选择',409);
    base.ref.list=list.id;
    if(list.id===REQUESTS&&['recent','popular'].includes(ref.order))base.ref.order=ref.order;
    if(r.requestGroup)base.desk.group=r.requestGroup;
  }else assert(ref.kind==='work'||ref.kind==='bank','来源无效');
  const bank=(ref.kind==='queue'?r.source:ref.kind)==='bank';
  if(bank){
    q=await db.get(r.question,c);
    const unit=q?.unitId&&await db.get(q.unitId,c);
    assert(validUnit(unit,room,user,library)&&permitsQuestion(user,q)&&!q.deletedAt&&!q.draft&&(!r.document||q.unitId===r.document),'无权引用该题',403);
    assert((await db.getMany([q.id],c,'library-question')).length,'题目来源错误',403);
    if(ref.kind==='bank'){
      assert(!ref.version||ref.version===(q.version||1),'题目已更新，请重新选择',409);
      base.ref.version=q.version||1;
    }
    if(ref.kind==='bank')base.ref.unit=q.unitId;
    number=q.number||1;caption=unit.title;
  }else{
    const [work]=await db.getMany([r.document],c,'assignment');
    assert(inClass(work,user,room),'作业不属于本班或未发布',403);
    assert(!r.version||r.version===(work.version||1),'作业版本已更新',409);
    const index=ref.kind==='queue'||r.question?work.rubric.findIndex(x=>String(x.id)===r.question):ref.index;
    assert(Number.isInteger(index)&&work.rubric?.[index],'作业题号错误');
    if(ref.kind==='work'){base.ref.version=work.version||1;base.ref.index=index;delete base.ref.question}
    q=work.rubric[index];number=index+1;caption=work.title;
  }
  const data=questionData(q,bank);
  if(bank&&q.status!=='ready')data.correct=null;
  base.lectureRef=bank?{source:'bank',document:q.unitId,question:q.id,version:0}:{source:'work',document:r.document,question:String(q.id),version:base.ref.version||r.version||1};
  assert(data.images.length===(q.questionImages||[]).length&&q.questionVisualStatus!=='incomplete'&&(data.images.length||data.question.prompt),'原题缺少切片，暂不能展示');
  const files=await db.getMany(data.images,c,'file');
  assert(data.images.every(id=>files.some(f=>f.id===id&&supportedImage.test(f.mime)&&['library','question'].includes(f.purpose))),'题面图片缺失或无权展示');
  return {...base,...data,caption:title(caption),number,topic:title(q.topic||q.knowledge),sourceId:q.id};
}

// Render one authorized page, never forward a whole deck or a storage URL to the board.
const cache=new Map();
let running=Promise.resolve();
async function cached(key,produce){
  if(cache.has(key))return cache.get(key);
  const promise=running.then(produce);
  running=promise.catch(()=>{});
  cache.set(key,promise);
  try{return await promise} catch(e){cache.delete(key);throw e}
  finally{while(cache.size>12)cache.delete(cache.keys().next().value)}
}
export async function displayBytes(db,files,asset,index){
  assert(asset&&Number.isInteger(index)&&index>=0&&index<asset.images.length&&asset.images[index],'画面已切换',409);
  const file=await db.get(asset.images[index]);
  assert(file,'找不到材料',404);
  if(asset.kind!=='slide'){
    assert(supportedImage.test(file.mime),'不支持的图片类型');
    return {mime:file.mime,data:await files.imageBytes(file,file.id,false)||Buffer.from(await(await files.read(file)).transformToByteArray())};
  }
  const data=await cached(file.id+':'+asset.page,async()=>{
    const {openPDF,renderPage}=await import('./pdf-pages.mjs');
    const pdf=await openPDF(Buffer.from(await(await files.read(file)).transformToByteArray()));
    try{return (await renderPage(pdf,asset.page,{maxHeight:1600})).bytes}finally{await pdf.destroy()}
  });
  return {mime:'image/png',data};
}
