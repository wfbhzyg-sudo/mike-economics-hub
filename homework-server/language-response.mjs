import {assert} from './validation.mjs';
import {readBody} from './files.mjs';
import {byteRange} from './file-range.mjs';
import {hash,id} from './store.mjs';
import {windowClosed} from '../homework/late-window.js';

// Accept only the recorder's fixed 16 kHz mono linear PCM representation.
export function checkVoice(b,seconds){
  const n=b.length;
  assert(n>=8044 && n<=44+32000*(seconds+0.5) &&
    b.toString('latin1',0,4)==='RIFF' && b.readUInt32LE(4)===n-8 &&
    b.toString('latin1',8,16)==='WAVEfmt ' && b.readUInt32LE(16)===16 &&
    b.readUInt16LE(20)===1 && b.readUInt16LE(22)===1 &&
    b.readUInt32LE(24)===16000 && b.readUInt32LE(28)===32000 &&
    b.readUInt16LE(32)===2 && b.readUInt16LE(34)===16 && n%2===0 &&
    b.toString('latin1',36,40)==='data' && b.readUInt32LE(40)===n-44,'录音格式或时长无效',400);
  let peak=0;
  for(let i=44;i<n;i+=2)peak=Math.max(peak,Math.abs(b.readInt16LE(i)));
  assert(peak>20,'没有检测到声音，请检查麦克风',400);
}
async function stream(req,res,files,f){
  const range=byteRange(req.headers.range,f.size);
  if(range===false){res.writeHead(416,{'Content-Range':'bytes */'+f.size}).end();return true;}
  const body=req.method==='HEAD'?null:await files.read(f,range);
  res.writeHead(range?206:200,{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',
    'Content-Type':f.mime,'Accept-Ranges':'bytes','Content-Length':range?.length||f.size,
    ...(range?{'Content-Range':'bytes '+range.start+'-'+range.end+'/'+f.size}:{})});
  if(body){res.on('close',()=>body.destroy());body.on('error',()=>res.destroy()).pipe(res);}
  else res.end();
  return true;
}
export async function voiceForReview({db,files,req,res,s,qid,turn}){
  if(turn==='prompt'){
    const m=s.rubricSnapshot?.find(row=>row.id===qid)?.languageTask;
    const f=m?.track&&await db.get(m.track);
    assert(f?.purpose==='question-audio'&&f.originalHash===m.sha&&f.mime==='audio/mpeg','缺少对应题目原声',404);
    return stream(req,res,files,f);
  }
  const ref=s.spoken?.[qid]?.[turn];
  const f=ref?.id&&await db.get(ref.id);
  assert(f&&f.purpose==='oral-response'&&f.owner===s.studentId&&f.originalHash===ref.sha,'未找到本题录音',404);
  return stream(req,res,files,f);
}
export function mediaQuestions(items,a,t){
  return items.map((item,i)=>{
    const m=a.rubric[i].languageTask;
    if(!m)return item;
    const {track,sha,...visible}=m;
    return {...item,language:{...visible,finished:!!t?.listening?.[item.id]?.finished,recorded:Object.keys(t?.spoken?.[item.id]||{}).map(Number)}};
  });
}
export async function attemptAudio({req,res,db,files,route,method,user,json,body,requireAssignment,a,key,existing}){
  const [,,,_,qid,rev,seq,action,turn]=route;
  const q=a.rubric.find(row=>row.id===qid),m=q?.languageTask;
  assert(m && q.type==='short' && q.manualGradingRequired,'无此听说任务',404);
  function active(t){
    assert(t&&t.studentId===user.id&&t.assignmentId===a.id&&!t.submittedId&&t.startedAt&&
      t.version===a.version&&String(t.version)===rev&&String(t.sequence||0)===seq,'作答版本已变更',409);
    assert(!windowClosed(a)&&(!a.timeLimitMinutes||Date.now()<Date.parse(t.startedAt)+60000*a.timeLimitMinutes),'作答时间已结束',409);
    return t.listening?.[qid];
  }
  const current=active(existing);
  if(method==='GET'||method==='HEAD'){
    if(action==='voice'&&/^\d$/.test(turn))return voiceForReview({db,files,req,res,s:existing,qid,turn});
    assert(action==='track' && m.track && current && !current.finished,'请先开始本题',409);
    const f=await db.get(m.track);
    assert(f?.purpose==='question-audio'&&f.originalHash===m.sha&&f.mime==='audio/mpeg','题目音轨已变动',409);
    return stream(req,res,files,f);
  }
  assert(method==='POST','不支持此操作',405);
  const voice=action==='voice',i=Number(turn);
  assert(voice ? /^\d$/.test(turn)&&m.windows[i] : ['start','position','finish'].includes(action),'任务参数无效',400);
  const bytes=voice?await readBody(req,3900000):null;
  const b=voice?null:await body(req);
  if(voice)checkVoice(bytes,m.windows[i][1]);
  let staged;
  try{
    const result=await db.tx(async c=>{
      const t=await db.get(key,c),state=active(t);
      assert((await requireAssignment(a.id,user,c)).version===a.version,'请重新打开作业',409);
      t.listening??={};
      if(action==='start'){
        assert(!state?.finished||a.assessmentMode!=='exam','本题音轨已播放完毕',409);
        if(!state||state.finished){
          t.listening[qid]={position:0,run:id()};
          if(t.spoken)delete t.spoken[qid];
        }
      }else{
        assert(state&&!state.finished&&state.run===(voice?req.headers['x-audio-run']:b.run),'录音轮次已变化',409);
        if(voice){
          t.spoken??={};const records=t.spoken[qid]??={};
          const sha=hash(bytes);
          if(records[i]?.sha===sha)return {saved:true};
          assert(!records[i]||a.assessmentMode!=='exam','本轮录音已交',409);
          staged='voice-'+id();
          const f=await files.saveVoice(staged,user.id,bytes,c);
          records[i]={id:f.id,sha,seconds:(bytes.length-44)/32000,run:state.run};
        }else{
          assert(Number.isFinite(b.position)&&b.position>=0&&b.position<=m.duration+2,'进度不符',400);
          state.position=Math.max(state.position,b.position);
          if(action==='finish'){
            assert(b.position>=m.duration-1,'尚未播放结束',409);
            state.finished=true;
          }
        }
      }
      await db.put('mcq-attempt',t,c);
      return voice?{saved:true}:t.listening[qid];
    },'submission:'+user.id+':'+a.id);
    json(res,result);return true;
  }catch(error){
    if(staged&&!(await db.get(staged)))await files.discardUncommitted([staged]);
    throw error;
  }
}
