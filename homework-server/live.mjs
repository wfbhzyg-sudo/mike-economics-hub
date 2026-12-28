import {separateRequests} from './lecture-requests.mjs';
import {isDeepStrictEqual} from 'node:util';
import {randomInt, randomUUID} from 'node:crypto';
import {assert} from './validation.mjs';
import {notifyLessonChange} from './closed-book.mjs';
import {hash,token} from './store.mjs';
import {classKey,singleClassCourse} from '../homework/course-scope.js';
import {activeExam,attemptRules} from './mcq-model.mjs';
import {catalog,material,displayBytes,serveDeck,reviewOrder,rankedRef,workOptions} from './live-materials.mjs';

const active=r=>r?.type==='live-session'&&!r.ended&&r.until>Date.now();
const link=(type,key)=>'live-'+type+':'+key;
const idOf=s=>link('session',s);
const boardId=t=>link('screen',hash(t));
const codeId=(kind,code)=>link(kind,hash(String(code)));
const classInfo=c=>({cls:classKey(c.id),name:c.name,course:singleClassCourse(c)});
const validateCode=n=>assert(typeof n==='string'&&/^\d{6}$/.test(n),'请输入六位数字');
const ttl=3*3600*1000;
const remaining=r=>r.round&&Math.max(0,r.round.deadline-Date.now());
const isMember=(r,user)=>r.members.some(m=>m.id===user.id);
const ended=()=>({ended:true,now:Date.now()});
const visible=r=>r.phase==='open'?'practice':r.phase;
function checkClass(r,classes){
  assert(classes.some(c=>!c.archived&&classKey(c.id)===r.cls&&singleClassCourse(c)===r.course),'班级或任课权限已改变',403);
}
function stats(round){
  const labels=round.paper.question.options.map(o=>o.label);
  const submitted=Object.values(round.answers);
  const counts=labels.map(label=>({label,count:submitted.filter(a=>a.choice===label).length}));
  return {total:round.audience.length,submitted:submitted.length,counts};
}
function screenContent(m){
  if(!m)return null;
  const {id,caption,number,topic,page,pages,question}=m;
  return {id,...(m.lesson?{lesson:{title:m.lesson.title,slide:m.lesson.slide}}:{}),caption:m.kind==='slide'?caption:'课堂练习',number,topic,page,pages,question,interactive:m.interactive,slide:m.kind==='slide'};
}
export function admit(r,user){
  const joined=isMember(r,user);
  if(!joined)r.members.push({id:user.id,name:user.name,seat:r.members.length+1});
  if(r.phase==='open'&&remaining(r)>0&&!r.round.audience.includes(user.id)){
    r.round.audience.push(user.id);
    return true;
  }
  return !joined;
}
export function pickStudent(r,filter='all'){
  assert(['all','correct','wrong','unsubmitted'].includes(filter),'请选择点名范围');
  const a=r.round;
  const pool=r.members.filter(m=>{
    if(filter==='all')return true;
    if(!a?.audience.includes(m.id))return false;
    const choice=a.answers[m.id]?.choice;
    return filter==='unsubmitted'?!choice:choice&&(choice===a.paper.correct)===(filter==='correct');
  });
  assert(pool.length,'暂无符合条件的学生');
  r.drawn??=[];
  let left=pool.filter(m=>!r.drawn.includes(m.id));
  if(!left.length){r.drawn=r.drawn.filter(id=>!pool.some(m=>m.id===id));left=pool}
  const {id,name,seat}=left[randomInt(left.length)];
  r.drawn.push(id);
  r.pick={name,seat};
}
function projection(r,row){
  if(r.phase!=='review'||r.round||!(row?.graded>=5)||!row.counts)return null;
  const counts=r.position.question.options.map(({label})=>({label,count:row.counts[label]||0}));
  return counts.some(x=>x.count)?{counts,graded:row.graded,rate:row.rate}:null;
}
export function snapshot(r,role,uid,remote){
  if(!active(r))return ended();
  const teacher=role==='teacher',student=role==='student';
  const {sid,cls,name,course,seq,version,paused,round,until}=r;
  const phase=visible(r);
  const s={sid,cls,name,course,seq,version,until,phase,paused,now:Date.now(),joined:r.members.length};
  if(!student&&!paused){
    s.joinOverlay=!!r.joinOverlay;
    if(r.pick)s.pick={name:r.pick.name,seat:r.pick.seat};
    s.showReviewStats=!!r.showReviewStats;
    if(role==='board'&&!round&&r.prepared?.images?.length)s.preload={id:r.prepared.id,parts:r.prepared.images.length};
  }
  if(teacher||phase==='lobby'||s.joinOverlay){
    if(!student){s.code=r.code;s.codeUntil=r.codeUntil}
  }
  if(teacher){
    s.control=!!remote&&r.remote===remote;
    s.ack=r.ack;
    if(!round&&s.control){
      const order=r.reviewOrder,ref=r.position?.lectureRef;
      if(order){
        // The directory needs rates only. Never put distributions in screenContent.
        s.reviewOrder={...order,rows:order.rows.map(({counts,...row})=>row)};
        const current=order.rows[order.cursor];
        if(current.counts)s.optionCounts=current.counts;
      }else if(ref?.source==='work'&&r.position.question?.options?.length){
        s.optionSource={document:ref.document,version:ref.version};
      }
    }
    s.people=r.members.map(m=>({name:m.name,seat:m.seat,submitted:Boolean(round?.answers[m.id]),participating:round?.audience.includes(m.id)}));
    s.position=r.position&&{ref:r.position.ref,page:r.position.page};s.last=r.last;s.summary=r.summary;
    s.prepared=r.prepared&&{...screenContent(r.prepared),caption:r.prepared.caption,correct:r.prepared.correct};
  }
  if(paused&&!teacher)return s;
  if(!round){
    s.content=screenContent(r.position);
    if(role==='board'&&r.showReviewStats&&r.projection?.asset===r.position?.id&&r.projection?.graded>=5)
      s.reviewCounts=r.projection;
    if(role==='board'&&s.content?.interactive)s.content.ticket=hash('project:'+r.screen+':'+r.position.id);
    if(teacher){s.correct=r.position?.correct;if(s.content)s.content.caption=r.position.caption}
    return s;
  }
  const {total,submitted,counts}=stats(round);
  const safe=teacher||submitted>=5;
  const reveal=phase==='revealed';
  Object.assign(s,{round:round.id,deadline:round.deadline,total,submitted,attempt:round.attempt});
  if(phase!=='closed'||teacher||student)s.content=screenContent(round.paper);
  if(teacher&&s.content)s.content.caption=round.paper.caption;
  if(student){
    if(reveal&&round.answers[uid]&&round.answers[uid].choice!==round.paper.correct)s.bookmarkRound=round.id;
    s.eligible=round.audience.includes(uid);
    if(round.answers[uid])s.receipt=round.answers[uid];
  }
  if(teacher||reveal)s.correct=round.paper.correct;
  if(teacher||safe&&['distribution','revealed'].includes(phase))s.counts=counts;
  if(teacher)s.previous=round.previous;
  return s;
}
export function acceptAnswer(r,user,b,now=Date.now()){
  const a=r.round;
  assert(a&&a.id===b.round,'这轮练习已切换',409);
  assert(a.audience.includes(user.id),'你在本轮开始后加入，可参加下一轮',403);
  const prev=a.answers[user.id];
  if(prev?.choice===b.choice)return false;
  assert(r.phase==='open'&&now<a.deadline,'本轮已收题',409);
  assert(a.paper.question.options.some(o=>o.label===b.choice),'请选择有效选项');
  a.answers[user.id]={choice:b.choice,at:now,id:randomUUID()};
  return true;
}

export async function classroomExamLocked(db,user){
  if(user?.role!=='student')return false;
  if((await db.activeMockScopes(user.id)).some(s=>!s.personalPractice))return true;
  const {rows}=await db.query("SELECT data->>'assignmentId' AS id,data->>'startedAt' AS start,data->'version' AS version FROM "+db.table+" WHERE kind='mcq-attempt' AND data->>'studentId'=$1 AND data->>'mode'='exam' AND data->>'startedAt' IS NOT NULL AND nullif(data->>'submittedId','') IS NULL",[user.id]);
  if(!rows.length)return false;
  const works=await db.getMany(rows.map(x=>x.id),undefined,'assignment');
  return rows.some(x=>{
    const a=works.find(w=>w.id===x.id);
    return a&&attemptRules(a,user.id).timeLimitMinutes&&activeExam({mode:'exam',studentId:user.id,startedAt:x.start,version:x.version},a);
  });
}
// Resume is read-only. Never add a member, infer a room from a class, or trust
// a saved snapshot. Invalid / outdated hints fall back to the normal join flow.
export async function studentArrival(db,user,classes,sid){
  if(user.role!=='student'||user.mustChangePassword||!/^[-a-f0-9]{36}$/.test(sid))return null;
  const room=await db.get(idOf(sid));
  if(!active(room)||!isMember(room,user))return null;
  if(room.phase==='open'&&!remaining(room))return null;
  checkClass(room,classes);
  if(await classroomExamLocked(db,user))return null;
  return snapshot(room,'student',user.id);
}
export function liveService({db,files,library}){
  // Events only invalidate views. Fresh snapshots check identity and membership on every request.
  const groups=new Map();
  function notify(sid,teachersAndScreenOnly=false){
    const g=groups.get(sid);
    if(!g)return;
    if(!teachersAndScreenOnly)g.all=true;
    if(g.queued)return;
    g.queued=setTimeout(()=>{g.queued=null;for(const [stream,role] of g.subs)if(g.all||role!=='student')stream.write('data: refresh\n\n');g.all=false},100);
  }
  function subscribe(sid,res,role,seq,since){
    let group=groups.get(sid);
    if(!group){
      group={subs:new Map(),seq};
      group.pulse=setInterval(async()=>{
        try{
          const room=await db.get(idOf(sid));
          if(!active(room)||group.seq!==room.seq||room.phase==='open'&&!remaining(room)){group.seq=room?.seq;notify(sid)}
          for(const client of group.subs.keys())client.write(': pulse\n\n');
        }catch{for(const client of group.subs.keys())client.end()}
      },6500);
      groups.set(sid,group);
    }
    res.writeHead(200,{'Content-Type':'text/event-stream','X-Accel-Buffering':'no','Cache-Control':'no-store, no-transform'});
    // Send a first byte even when this student already has the latest view.
    res.write(role==='student'&&String(seq)===since?': ready\n\n':'data: refresh\n\n');
    group.subs.set(res,role);
    const timeout=setTimeout(()=>res.end(': reconnect\n\n'),110000);
    res.on('close',()=>{clearTimeout(timeout);group.subs.delete(res);if(!group.subs.size){clearTimeout(group.queued);clearInterval(group.pulse);groups.delete(sid)}});
  }
  // Reserve the digits until the same absolute deadline used by the room.
  // The short board pairing code remains separate. Rotation invalidates old codes in the room lock.
  async function assignCode(c,kind,target,until){
    await c.query('SELECT pg_advisory_xact_lock(hashtext($1))',['live-code:'+kind]);
    for(let i=0;i<12;i++){
      const code=String(randomInt(100000,1000000)),id=codeId(kind,code);
      if((await db.get(id,c))?.until>Date.now())continue;
      await db.put('live-key',{id,target,until},c);return {code,until};
    }
    assert(false,'请稍后重试',503);
  }
  async function issue(){
    const secret=token(),id=boardId(secret);
    return db.tx(async c=>{
      const {code,until}=await assignCode(c,'pair',id,Date.now()+120000);
      await db.put('live-screen',{id,until},c);
      await c.query('DELETE FROM '+db.table+" WHERE kind IN ('live-key','live-screen') AND (data->>'until')::bigint<$1",[Date.now()-3600000]);
      return {secret,code,until,now:Date.now()};
    },'live-pair');
  }
  async function pair(user,classes,b,remote){
    assert(remote,"请刷新教师遥控器",403);
    validateCode(b.code);
    const cls=classes.find(x=>classKey(x.id)===b.cls);
    assert(cls&&!cls.archived&&singleClassCourse(cls),'请先为教学班设置学科',403);
    return db.tx(async c=>{
      const pair=await db.get(codeId('pair',b.code),c);
      const device=pair&&await db.get(pair.target,c);
      assert(device&&pair.until>Date.now()&&device.until>Date.now()&&!device.sid,'配对码已失效，请核对大屏',409);
      const teacherKey=link('teacher',user.id),clsKey=link('class',b.cls);
      for(const key of [teacherKey,clsKey]){
        const old=await db.get(key,c);
        assert(!old||!active(await db.get(idOf(old.sid),c)),'有课堂正在进行，请先结束或继续原课堂',409);
      }
      const sid=randomUUID(),until=Date.now()+ttl,join=await assignCode(c,'join',sid,until);
      const room={id:idOf(sid),sid,until,type:'live-session',...classInfo(cls),teacherId:user.id,screen:device.id,remote,
        phase:'lobby',version:1,seq:1,code:join.code,codeUntil:join.until,members:[],summary:[],last:await db.get(link('last',user.id+':'+b.cls),c)||{}};
      if(room.last.course!==room.course)room.last={};
      await db.put('live-session',room,c);
      await db.put('live-screen',{...device,sid,until},c);
      await db.remove(pair.id,c);
      for(const id of [teacherKey,clsKey])await db.put('live-link',{id,sid},c);
      await notifyLessonChange(db,c,room.cls);
      return room;
    },'live-pair');
  }
  async function practiceCursor(r,c,paper){
    const ref=paper.ref||{},bank=paper.lectureRef?.source==='bank'?paper.lectureRef:null;
    const unit=bank?.document||ref.unit||'';
    Object.assign(r.last,{id:link('last',r.teacherId+':'+r.cls),course:r.course,
      practice:{topic:paper.topic||unit,unit,questionId:bank?.question||ref.question||'',number:paper.number||null,at:Date.now()}});
    await db.put('live-cursor',r.last,c);
  }
  async function saveRound(r,c){
    if(!r.round)return;
    const {total,submitted,counts}=stats(r.round),right=counts.find(x=>x.label===r.round.paper.correct).count;
    const record={...r.round,savedAt:Date.now(),revealed:r.phase==='revealed',sid:r.sid,cls:r.cls,teacherId:r.teacherId,course:r.course};
    record.roundId=r.round.id;record.id=link('round',r.round.id);
    await db.put('live-round',record,c);
    await practiceCursor(r,c,record.paper);
    r.summary.push({ref:r.round.paper.lectureRef,cls:r.cls,total,submitted,right,number:r.round.paper.number,caption:r.round.paper.caption});
    r.round=null;
  }
  async function transact(sid,fn,privateUpdate=false){
    const result=await db.tx(async c=>{
      const r=await db.get(idOf(sid),c);assert(active(r),'课堂已结束',410);
      const changed=await fn(r,c);
      if(changed!==false){r.seq++;await db.put('live-session',r,c)}
      return {r,changed};
    },idOf(sid));
    if(result.changed!==false)notify(sid,privateUpdate);
    return result.r;
  }
  // A cursor acknowledgement can advance the desk revision without changing the material.
  const identity=m=>JSON.parse(JSON.stringify({...m,id:null,desk:m.desk&&{id:m.desk.id,list:m.desk.list,group:m.desk.group}}));
  const samePage=(a,b)=>isDeepStrictEqual(identity(a),identity(b));
  async function preflight(room,b,user,remote,order){
    const action=b.action;
    if(!['rank','rankAt','show','prepare','ask','again','return'].includes(action)||b.op&&room.lastOp===b.op)return;
    assert(room.teacherId===user.id&&room.cls===b.cls,'请返回当前教学班',403);
    assert(remote&&remote===room.remote&&room.version===b.version,'课堂内容已变化，请确认当前画面',409);
    const existing=action==='again'?room.round?.paper:action==='return'?room.position:
      action==='ask'&&!b.ref?(b.current?room.position:room.prepared):null;
    if(action==='return'&&!existing)return;
    const ref=action==='rank'?rankedRef(order,0):action==='rankAt'?rankedRef(room.reviewOrder,b.cursor):existing?.ref||b.ref;
    if(!existing&&action==='show'&&ref?.kind==='slide'&&String(ref.file).startsWith('interactive:'))return;
    const m=await material({db,library,room,user},ref);
    if(existing)assert(samePage(existing,m),'原材料已更新，请重新选题',409);
    if(['ask','again','prepare'].includes(action))assert(m.correct,'请选择已核对的单选题');
    // Fetch and decode before taking the room lock. Recheck authorization in the transaction.
    try{
      for(let i=0;i<m.images.length;i++){
        const {data}=await displayBytes(db,files,m,i);
        if(m.kind!=='slide'){
          const {default:sharp}=await import('sharp');
          await sharp(data,{limitInputPixels:30000000,failOn:'error'}).resize(1,1).toBuffer();
        }
      }
    }catch{
      assert(false,m.kind==='slide'?'无法读取第 '+m.page+' 页，原画面已保留':'题面图片不可用，原画面已保留',422);
    }
    return m;
  }
  async function command(r,c,b,user,remote,order,ready){
    assert(r.teacherId===user.id&&b.cls===r.cls,'请返回当前教学班',403);
    assert(remote&&(remote===r.remote||b.action==='takeover'),'控制权已移交，请重新接管',409);
    if(b.op&&r.lastOp===b.op)return false;
    assert(b.version===r.version,'课堂内容已变化，请确认当前画面',409);
    const ctx={db,library,room:r,user};
    const latest=ready&&await material(ctx,ready.ref,c);
    if(ready)assert(samePage(ready,latest),'原材料已更新，请重新选题',409);
    const action=b.action;
    if(['show','rank','rankAt','lobby','ask','again','end','return'].includes(action)){
      r.showReviewStats=false;delete r.projection;delete r.pick;
    }
    if(action==='toggleReviewStats'){
      if(r.showReviewStats){r.showReviewStats=false;delete r.projection}
      else{
        const data=projection(r,order);
        assert(data,'至少需要 5 份已评分作答及有效选项记录');
        r.showReviewStats=true;r.projection={...data,asset:r.position.id};
      }
    }else if(action==='pickStudent'){
      pickStudent(r,b.filter);
    }else if(action==='clearPick'){
      delete r.pick;
    }else if(action==='toggleJoinOverlay'){
      r.joinOverlay=!r.joinOverlay;
      if(r.joinOverlay&&r.codeUntil<=Date.now()){
        const key=await assignCode(c,'join',r.sid,r.until);r.code=key.code;r.codeUntil=key.until;
      }
    }else if(action==='takeover'){
      r.remote=remote;
    }else if(action==='end'){
      await saveRound(r,c);delete r.reviewOrder;r.ended=Date.now();
      await notifyLessonChange(db,c,r.cls);
    }else if(action==='pause'){
      assert(!r.round&&r.position,'作答时不能息屏');r.paused=!r.paused;
    }else if(action==='lobby'&&!r.round){
      r.phase='lobby';delete r.reviewOrder;r.position=null;r.paused=false;
      if(r.codeUntil<=Date.now()){
        const key=await assignCode(c,'join',r.sid,r.until);r.code=key.code;r.codeUntil=key.until;
      }
    }else if(action==='renew'){
      const key=await assignCode(c,'join',r.sid,r.until);
      r.code=key.code;r.codeUntil=key.until;
    }else if(action==='rank'||action==='rankAt'){
      assert(!r.round,'请先结束当前随堂练',409);
      const plan=action==='rank'?order:r.reviewOrder;
      const cursor=action==='rank'?0:b.cursor;
      const ref=rankedRef(plan,cursor);
      r.position=latest||await material(ctx,ref,c);
      r.reviewOrder={...plan,cursor};
      r.phase='review';r.paused=false;
    }else if(action==='show'||action==='prepare'){
      assert(!r.round,'请先结束当前随堂练',409);
      const m=latest||await material(ctx,b.ref,c);
      if(action==='prepare'){
        assert(m.correct,'请选择有可靠答案的单选题');r.prepared=m;await practiceCursor(r,c,m);
      }else{
        delete r.reviewOrder;
        r.position=m;r.phase=m.kind==='slide'?'slides':'review';r.paused=false;

      }
    }else if(action==='ask'||action==='again'){
      let paper,previous,attempt=1;
      if(action==='again'){
        assert(r.round&&['closed','distribution'].includes(r.phase),'本轮不能重投',409);
        paper=r.round.paper;attempt=r.round.attempt+1;await saveRound(r,c);previous=r.summary.at(-1);
      }else{
        assert(!r.round&&!r.paused,'请先返回讲授画面');
        paper=b.ref?latest:b.current?r.position:r.prepared;
        assert(paper?.correct,'请选择已核对的单选题');
        r.prepared=null;
      }
      assert(r.members.length,'等待学生加入后再发题');
      assert(Number.isInteger(b.seconds)&&b.seconds>=15&&b.seconds<=1800,'时长应在 15 秒到 30 分钟之间');
      await practiceCursor(r,c,paper);
      r.round={id:randomUUID(),paper,attempt,previous,deadline:Date.now()+b.seconds*1000,audience:r.members.map(x=>x.id),answers:{}};
      r.phase='open';
    }else if(action==='return'&&r.round&&r.phase!=='open'){
      await saveRound(r,c);
      r.phase=!r.position?'lobby':r.position.kind==='slide'?'slides':'review';
    }else if(action==='extend'&&r.phase==='open'&&remaining(r))r.round.deadline+=30000;
    else if(action==='close'&&r.phase==='open')r.phase='closed';
    else if(action==='publish'&&r.phase==='closed')r.phase='distribution';
    else if(action==='reveal'&&['closed','distribution'].includes(r.phase))r.phase='revealed';
    else assert(false,'本环节已变化，请刷新',409);
    r.lastOp=b.op;r.version++;
  }
  return async function handle({req,res,route,url,method,body,json,rate,user,availableStudents,classes=[]}){
    const [_,op]=route,send=value=>{json(res,value);return true};
    const post=method==='POST';
    assert(post||method==='GET','请求方式无效',405);
    const b=post?await body(req,10000):{};
    assert(b&&typeof b==='object'&&!Array.isArray(b),'请检查课堂请求');
    const secret=req.headers['x-class-display'];
    const client=req.headers['x-class-remote'];
    const remote=typeof client==='string'&&/^[0-9a-f-]{36}$/i.test(client)?hash(client):null;
    const role=user?.role||'board',uid=user?.id;
    if(op==='pair-code'&&post){
      rate(req,'display',90);return send(await issue());
    }
    if(op==='bootstrap'&&user&&!post){
      const entries=classes.filter(x=>!x.archived).map(classInfo).filter(x=>x.course);
      const links=await db.getMany(entries.map(x=>link('class',x.cls)));
      const rooms=(await db.getMany(links.map(x=>idOf(x.sid)))).filter(active);
      if(rooms.length&&await classroomExamLocked(db,user))return send({classes:[],role,locked:true});
      const last=role==='teacher'?await db.getMany(entries.map(x=>link('last',uid+':'+x.cls))):[];
      for(const entry of entries){
        const previous=last.find(x=>x.id===link('last',uid+':'+entry.cls)&&x.course===entry.course);
        if(previous)entry.previous=previous.info;
        const r=rooms.find(r=>r.cls===entry.cls&&r.course===entry.course&&(role==='student'||r.teacherId===uid));
        if(r){entry.sid=r.sid;entry.joined=isMember(r,user)}
      }
      return send({classes:entries,role,...(role==='student'?{viewer:uid}:{})});
    }
    if(role==='student'&&await classroomExamLocked(db,user))assert(false,'请先完成当前闭卷测验',423);
    if(op==='check'&&role==='teacher'&&post){
      rate(req,'pair-check',40,uid);validateCode(b.code);
      const key=await db.get(codeId('pair',b.code));
      assert(key&&key.until>Date.now(),'配对码已失效，请核对大屏',409);
      return send({until:key.until,now:Date.now()});
    }
    if(op==='bookmark'&&role==='student'&&post){
      const r=await db.get(idOf(b.sid));
      assert(r?.type==='live-session'&&isMember(r,user),'无权查看课堂',403);
      checkClass(r,classes);
      const round=r.round?.id===b.round&&r.phase==='revealed'?r.round:await db.get(link('round',b.round));
      assert(round&&(round===r.round||round.sid===r.sid&&round.revealed)&&round.answers[uid]&&round.answers[uid].choice!==round.paper.correct,'暂无可收藏错题',403);
      const p=round.paper,ref=p.lectureRef;
      const id='bookmark:live:'+hash(JSON.stringify([uid,r.course,ref]));
      await db.tx(async c=>{
        if(await db.get(id,c))return;
        await db.put('question-bookmark',{id,kind:'question-bookmark',studentId:uid,source:'live',cls:r.cls,
          assignmentId:r.sid,questionId:ref.question,version:String(ref.version),number:p.number,
          title:'随堂练 · '+p.caption,label:p.topic,course:r.course,updatedAt:new Date().toISOString(),
          item:{...p.question,images:p.images,format:'live',correct:p.correct,choice:round.answers[uid].choice}},c);
      },'question-bookmarks:'+uid);
      return send({saved:true});
    }
    if(op==='history'&&role==='student'&&!post){
      const sid=url.searchParams.get('sid');
      assert(sid?.length===36,'请重新进入课堂',400);
      const r=await db.get(idOf(sid));
      assert(r?.type==='live-session'&&r.ended&&isMember(r,user),'无权查看该课堂记录',403);
      checkClass(r,classes);
      const rows=await db.query("SELECT data FROM "+db.table+" WHERE kind='live-round' AND data->>'sid'=$1 AND data->>'revealed'='true' AND data->'answers' ? $2 ORDER BY created",[sid,uid]);
      return send({records:rows.rows.map(({data:x})=>({bookmarkRound:x.roundId,caption:x.paper.caption,number:x.paper.number,correct:x.paper.correct,choice:x.answers[uid].choice,attempt:x.attempt}))});
    }
    if(op==='history'&&role==='teacher'&&!post){
      const cls=url.searchParams.get('cls'),entry=classes.map(classInfo).find(x=>x.cls===cls);
      assert(entry?.course,'无权查看此班',403);
      const rows=await db.query("SELECT data FROM "+db.table+" WHERE kind='live-round' AND data->>'teacherId'=$1 AND data->>'cls'=$2 AND data->>'course'=$3 ORDER BY created DESC LIMIT 100",[uid,cls,entry.course]);
      return send({name:entry.name,records:rows.rows.map(({data:x})=>({...stats(x),at:x.savedAt,caption:x.paper.caption,number:x.paper.number,ref:x.paper.lectureRef,correct:x.paper.correct,attempt:x.attempt,revealed:x.revealed}))});
    }
    if(op==='pair'&&post&&role==='teacher'){
      rate(req,'pair',40,uid);return send(snapshot(await pair(user,classes,b,remote),role,uid,remote));
    }
    if(op==='join'&&post&&role==='student'){
      rate(req,'join-class',90,uid);
      let sid=b.sid;
      if(b.code){validateCode(b.code);sid=(await db.get(codeId('join',b.code)))?.target}
      assert(typeof sid==='string'&&sid.length===36,'课堂码无效',404);
      const r=await transact(sid,r=>{
        checkClass(r,classes);
        if(b.code){
          assert(b.code===r.code,'课堂码已更换，请使用新码',409);
          assert(r.codeUntil>Date.now(),'课堂码已过期，请从本班课堂加入',409);
        }
        return admit(r,user);
      },true); // Attendance is only shown on the teacher remote and board.
      return send(snapshot(r,role,uid,remote));
    }
    let sid=post?b.sid:url.searchParams.get('sid');
    // An iframe cannot send the display header. Its read-only ticket expires on
    // every material change. Never put the display's actual session secret in URLs.
    if(op==='project'&&!post){
      assert(typeof sid==='string'&&sid.length===36,'课堂已结束',403);
      const r=await db.get(idOf(sid));
      assert(active(r)&&!r.paused&&!r.round&&r.position?.interactive&&
        url.searchParams.get('ticket')===hash('project:'+r.screen+':'+r.position.id),'画面已切换',403);
      return serveDeck(res,r.course,r.position);
    }
    if(role==='board'){
      assert(typeof secret==='string'&&secret.length===43,'请重新连接大屏',401);
      const board=await db.get(boardId(secret));
      if(!board||board.until<=Date.now())return send(ended());
      if(!board.sid)return send({waiting:true,until:board.until,now:Date.now()});
      sid=board.sid;
    }
    assert(typeof sid==='string'&&sid.length===36,'请重新进入课堂',400);
    let room=await db.get(idOf(sid));
    if(!active(room)){assert(op!=='events','课堂已结束',410);return send(ended())}
    if(role==='board')assert(room.screen===boardId(secret),'大屏连接失效',403);
    else{
      checkClass(room,classes);
      assert(role==='teacher'?room.teacherId===uid:isMember(room,user),'无权查看该课堂',403);
    }
    if(room.phase==='open'&&!remaining(room)){
      room=await transact(sid,r=>{if(r.phase!=='open'||remaining(r))return false;r.phase='closed';r.version++});
    }
    if(op==='events'&&!post){subscribe(sid,res,role,room.seq,url.searchParams.get('since'));return true}
    if(op==='view'&&!post)return send(snapshot(room,role,uid,remote));
    if(op==='roster'&&!post){
      assert(role==='teacher','仅任课教师可查看',403);
      const absent=(await availableStudents()).filter(x=>x.classIds?.some(k=>classKey(k)===room.cls)&&!isMember(room,x)).map(x=>({name:x.name}));
      return send({joined:snapshot(room,role,uid,remote).people,absent});
    }
    if(op==='options'&&!post){
      assert(role==='teacher'&&remote&&room.remote===remote,'仅当前教师遥控器可见',403);
      const ref=room.position?.lectureRef;
      assert(!room.round&&!room.reviewOrder&&ref?.source==='work'&&ref.document===url.searchParams.get('document')&&
        String(ref.version)===url.searchParams.get('version'),'当前讲评作业已更换',409);
      return send({rows:await workOptions({db,user,room},availableStudents)});
    }
    if(op==='ack'&&post&&role==='board'){
      const r=await transact(sid,async (r,c)=>{
        if(r.version!==b.version||r.ack===r.version)return false;
        r.ack=r.version;
        const m=r.position;
        if(!m||r.round||r.paused||r.last.asset===m.id)return;
        // Only a rendered page advances the shared cursor. Never overwrite a teacher's later edit.
        if(m.desk?.id){
          await c.query('SELECT pg_advisory_xact_lock(hashtext($1),hashtext($2))',[db.table.split('.')[0],m.desk.id]);
          const desk=separateRequests(await db.get(m.desk.id,c));
          const list=desk?.lists?.find(x=>x.id===m.desk.list);
          const row=list?.items.find(x=>x.key===m.ref.key);
          if(!row||desk.revision!==m.desk.revision||row.requestGroup!==m.desk.group)return;
          if(list.cursor!==row.key||!row.explainedAt){
            row.explainedAt??=Date.now();
            list.cursor=row.key;desk.revision++;
            await db.put('lecture-desk',desk,c);
          }
        }
        if(m.lesson)return;
        if(m.kind==='slide'){
          r.last.slides??={};
          r.last.slides[m.ref.file]={...m.ref,topic:m.topic,at:Date.now()};
        }
        Object.assign(r.last,{id:link('last',r.teacherId+':'+r.cls),[m.kind]:m.ref,asset:m.id,course:r.course,
          info:{caption:m.caption,topic:m.topic,page:m.page,number:m.number}});
        await db.put('live-cursor',r.last,c);
      },true);
      return send({ack:r.ack});
    }
    if(op==='inspect'&&post&&role==='teacher'){
      const r=await transact(sid,async (r,c)=>{
        assert(b.cls===r.cls&&remote&&r.remote===remote&&!r.round&&r.version===b.version,'当前课堂已变化',409);
        r.preview=await material({db,user,library,room:r},b.ref,c);
      },true);
      return send({...screenContent(r.preview),caption:r.preview.caption,correct:r.preview.correct,ref:r.preview.ref});
    }
    if((op==='image'||op==='deck')&&!post){
      const m=role==='teacher'&&room.preview?.id===url.searchParams.get('asset')?room.preview:(role==='teacher'||role==='board'&&!room.round&&op==='image')&&room.prepared?.id===url.searchParams.get('asset')?room.prepared:room.round?.paper||room.position;
      assert(m&&m.id===url.searchParams.get('asset')&&(!room.paused||role==='teacher')&&
        (role!=='board'||!room.round||['open','distribution','revealed'].includes(room.phase)),'已切换画面',409);
      if(op==='deck'){
        assert(user&&m.interactive,'课件不可用',403);
        return serveDeck(res,room.course,m);
      }
      const image=await displayBytes(db,files,m,Number(url.searchParams.get('part')));
      res.writeHead(200,{'Cache-Control':'private, no-store','Content-Type':image.mime,'Content-Length':image.data.length,'X-Content-Type-Options':'nosniff'});res.end(image.data);return true;
    }
    if(op==='catalog'&&!post&&role==='teacher'){
      const picker=url.searchParams.get('queues')==='1';
      if(picker)assert(remote&&remote===room.remote,'请先接管课堂遥控',409);
      return send(await catalog({db,user,room,library,picker,listId:picker?url.searchParams.get('manual'):undefined,
        bankOnly:!picker&&url.searchParams.get('bank')==='1'}));
    }
    if(op==='command'&&post&&role==='teacher'){
      // Read once outside the session lock. command rechecks the class,
      // controller and version before advancing the display.
      let order;
      if(b.action==='toggleReviewStats'&&!room.showReviewStats){
        assert(remote&&remote===room.remote&&room.phase==='review'&&room.version===b.version,'请返回当前课堂重试',409);
        const plan=room.reviewOrder;
        if(plan)order=plan.rows[plan.cursor];
        else if(room.position?.lectureRef?.source==='work')order=(await workOptions({db,user,room},availableStudents))[room.position.number-1];
      }
      if(b.action==='rank'){
        assert(b.cls===room.cls&&remote&&room.remote===remote&&!room.round&&room.version===b.version,'请返回当前课堂重试',409);
        order=await reviewOrder({db,user,library,room},b.ref,b.limit??null,availableStudents);
      }
      const ready=await preflight(room,b,user,remote,order);
      const r=await transact(sid,(r,c)=>command(r,c,b,user,remote,order,ready));
      return send(r.ended?{...ended(),summary:r.summary}:snapshot(r,role,uid,remote));
    }
    if(op==='submit'&&post&&role==='student'){
      const r=await transact(sid,r=>acceptAnswer(r,user,b),true);
      return send(snapshot(r,role,uid,remote));
    }
    assert(false,'没有这项课堂操作',403);
  };
}
