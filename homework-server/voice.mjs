import {assert} from './validation.mjs';
export const MAX_AUDIO_FILE=8*1024*1024;
const extensions={'audio/mp4':'m4a','audio/webm':'webm','audio/ogg':'ogg','audio/mpeg':'mp3','audio/wav':'wav'};
export function audioMeta(bytes,durationSec){
  assert(bytes.length<=MAX_AUDIO_FILE,'单条语音最多 8 MB',413);
  assert(Number.isInteger(durationSec)&&durationSec>=1&&durationSec<=125,'录音时长无效');
  const prefix=bytes.subarray(0,12).toString('latin1');
  let mime;
  if(prefix.slice(4,8)==='ftyp')mime='audio/mp4';
  else if(bytes.length>=4&&bytes.readUInt32BE()===0x1a45dfa3)mime='audio/webm';
  else if(prefix.startsWith('OggS'))mime='audio/ogg';
  else if(prefix.startsWith('ID3')||bytes[0]===255&&(bytes[1]&224)===224)mime='audio/mpeg';
  else if(prefix.startsWith('RIFF')&&prefix.slice(8)==='WAVE')mime='audio/wav';
  assert(mime,'无法识别录音格式，请重新录音');
  return {durationSec,mime,name:'订正录音.'+extensions[mime]};
}
export async function audioFields(db,user,input,c,purpose='correction-audio'){
  if(input===undefined)return {};
  assert(Array.isArray(input)&&input.length<=3,'每题最多 3 条语音');
  const ids=new Set();
  const audioClips=[];
  for(const clip of input){
    const {fileId,durationSec,mime,transcript='',waveform=[]}=clip||{};
    assert(typeof fileId==='string'&&fileId.length<=120&&!ids.has(fileId),'无效或重复的录音');
    ids.add(fileId);
    const [file]=await db.getMany([fileId],c,'file');
    assert(file?.owner===user.id&&file.purpose===purpose,'无权使用该录音',403);
    assert(mime===file.mime&&Object.hasOwn(extensions,mime)&&durationSec===Math.min(120,file.durationSec)&&Number.isInteger(durationSec)&&durationSec>=1,'录音信息不符');
    assert(typeof transcript==='string'&&transcript.length<=4000,'语音转写最多 4000 字');
    assert(Array.isArray(waveform)&&waveform.length<=32&&waveform.every(x=>Number.isInteger(x)&&x>=0&&x<=100),'波形信息无效');
    audioClips.push({fileId,durationSec,mime,transcript,waveform});
  }
  return {audioClips};
}
export async function transcribe(file,user,files,env=process.env,request=fetch){
  assert(user.role==='student'&&file?.owner===user.id&&file.purpose==='correction-audio','无权转写该录音',403);
  const fallback={transcript:'',source:'unavailable'};
  if(!env.SPEECH_API_URL||!env.SPEECH_API_KEY)return fallback;
  try{
    const form=new FormData();
    const bytes=await (await files.read(file)).transformToByteArray();
    form.append('file',new Blob([bytes],{type:file.mime}),'clip.'+extensions[file.mime]);
    form.append('model',env.SPEECH_MODEL||'whisper-1');
    form.append('prompt','中英双语经济学：AP Economics, IGCSE Economics, excise tax, DWL, deadweight loss, consumer surplus, producer surplus, SRAS, LRAS, AD-AS, price ceiling, elasticity, opportunity cost, PPC');
    const res=await request(env.SPEECH_API_URL,{method:'POST',body:form,redirect:'error',headers:{Authorization:'Bearer '+env.SPEECH_API_KEY},signal:AbortSignal.timeout(20000)});
    if(!res.ok)return fallback;
    const {text}=await res.json();
    return typeof text==='string'&&text.trim()?{transcript:text.trim().slice(0,4000),source:'cloud'}:fallback;
  }catch{return fallback}
}
