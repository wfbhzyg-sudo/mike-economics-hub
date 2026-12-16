import test from 'node:test';
import assert from 'node:assert/strict';
import {audioMeta,audioFields,transcribe,MAX_AUDIO_FILE} from '../homework-server/voice.mjs';
import {canReadDeskFile} from '../homework-server/correction-desk.mjs';
const user={id:'student',role:'student'};
const file={owner:user.id,id:'clip',purpose:'correction-audio',mime:'audio/mp4',durationSec:10};
const db={getMany:async()=>[file]};
const clip={fileId:'clip',durationSec:10,mime:file.mime,transcript:'供给减少',waveform:[40,10]};
test('audio upload trusts magic, checks duration and enforces 8 MiB',()=>{
 for(const [input,kind] of [['0000ftyp','mp4'],['\x1aE\xdf\xa3','webm'],['OggS','ogg'],['ID3','mpeg'],['\xff\xfb','mpeg'],['RIFF1234WAVE','wav']]){
   assert.equal(audioMeta(Buffer.from(input,'latin1'),1).mime,'audio/'+kind);
 }
 for(const bytes of [Buffer.from('fake.mp4'),Buffer.from('RIFF1234AVI '),Buffer.alloc(MAX_AUDIO_FILE+1)])assert.throws(()=>audioMeta(bytes,20));
 for(const n of [-1,0,1.5,126,NaN])assert.throws(()=>audioMeta(Buffer.from('ID3'),n));
});
test('draft and submission enforce ownership, purpose, uniqueness and bounded samples',async()=>{
 assert.deepEqual(await audioFields(db,user,[clip]),{audioClips:[clip]});
 for(const v of [[clip,clip],[clip,clip,clip,clip],[{...clip,waveform:[101]}],[{...clip,transcript:'a'.repeat(4001)}],[{...clip,durationSec:30}],[{...clip,mime:'audio/ogg'}]])await assert.rejects(audioFields(db,user,v));
 await assert.rejects(audioFields(db,{id:'other'},[clip]));
 await assert.rejects(audioFields({getMany:()=>[{...file,purpose:'submission'}]},user,[clip]));
});
test('assigned teacher hears only the clip attached to this round',async()=>{
 const note={id:'mistake:1',studentId:user.id,assignmentId:'a',corrections:[{id:'r',audioClips:[clip]}]};
 const work={published:true,teacherId:'teacher'};
 const read=(id,key)=>canReadDeskFile({get:k=>k==='a'?work:note},{id,role:'teacher'},note.id,key,file);
 assert.ok(await read('teacher','r'));assert.ok(!await read('other','r'));assert.ok(!await read('teacher','x'));
});
test('transcribe is optional, private and passes only original recording plus terms',async()=>{
 assert.deepEqual(await transcribe(file,user,null,{}),{source:'unavailable',transcript:''});
 await assert.rejects(transcribe(file,{...user,id:'other'},null,{}));
 const result=await transcribe(file,user,{read:()=>({transformToByteArray:()=>Buffer.from('voice')})},{SPEECH_API_KEY:'local',SPEECH_API_URL:'http://localhost'},async(url,o)=>{
   assert.equal(o.headers.Authorization,'Bearer local');assert.equal(o.body.get('model'),'whisper-1');
   assert.match(o.body.get('prompt'),/SRAS/);assert.equal(o.body.get('file').size,5);
   return Response.json({text:'供给减少'});
 });
 assert.deepEqual(result,{transcript:'供给减少',source:'cloud'});
});
