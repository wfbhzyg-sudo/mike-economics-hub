import test from 'node:test';
import assert from 'node:assert/strict';
import {checkVoice,mediaQuestions,attemptAudio} from '../homework-server/language-response.mjs';
import {phase4Digest} from '../homework-server/phase4-integrity.mjs';
import {inspectReviewed} from '../scripts/ap-bank/confirm-phase4-verified-frqs.mjs';
import {validateSelection} from '../homework-server/library-model.mjs';

test('Phase 4 reviewed identities bind region order, page, answer, track and time windows',()=>{
 const q={id:'ap-art-history-2020-practice-exam-1-frq-1',apBankPhase:4,owner:'a',type:'short',
  status:'ready',surfaceVerified:true,reviewedBy:'t',manualOnly:true,evidenceHash:'old',answerPages:[186],
  questionImages:['plate','text'],regions:[{page:98},{page:64}],languageTask:{track:'one',windows:[[1,20]]}};
 for(const patch of [{answerPages:[191]},{answer:'D'},{questionImages:['text','plate']},{regions:[{page:103},{page:64}]},
  {languageTask:{track:'two',windows:[[1,20]]}},{languageTask:{track:'one',windows:[[2,20]]}}]){
   const altered={...q,...patch};
   assert.notEqual(phase4Digest(q),phase4Digest(altered));
   assert.throws(()=>inspectReviewed([altered]));
   assert.throws(()=>validateSelection([q.id],[altered]));
 }
 assert.equal(phase4Digest(q),phase4Digest(Object.fromEntries(Object.entries(q).reverse())));
});
test('Recorder accepts bounded mono PCM and rejects silence, bad headers and excess duration',()=>{
 const b=Buffer.alloc(32044);
 b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);
 for(const [i,n] of [[16,16],[24,16000],[28,32000],[40,b.length-44]])b.writeUInt32LE(n,i);
 for(const [i,n] of [[20,1],[22,1],[32,2],[34,16]])b.writeUInt16LE(n,i);
 b.write('data',36);
 assert.throws(()=>checkVoice(b,1));b.writeInt16LE(-1300,50);checkVoice(b,1);
 assert.throws(()=>checkVoice(b,.1));
 for(const i of [0,4,8,16,20,22,24,28,32,34,36,40]){
  const bad=Buffer.from(b);bad[i]^=1;
  assert.throws(()=>checkVoice(bad,1));
 }
});
const languageTask={track:'private',sha:'hidden',duration:200,mode:'track',windows:[[180,20]]};
const a={id:'a',version:1,assessmentMode:'exam',rubric:[{id:'1',manualGradingRequired:true,type:'short',languageTask}]};
const existing={studentId:'s',assignmentId:'a',version:1,sequence:2,startedAt:new Date().toISOString(),listening:{1:{run:'r',position:60}}};
test('Student playback state excludes teacher-only identifiers and voice data',()=>{
 const [q]=mediaQuestions([{id:'1'}],a,{spoken:{1:{0:{id:'blob'}}}});
 assert.deepEqual(q.language,{duration:200,mode:'track',windows:[[180,20]],finished:false,recorded:[0]});
});
test('Audio blocks stale attempts, changed tracks, closed exam replay and missing start',async()=>{
 const ctx={method:'GET',user:{id:'s'},a,existing,route:['mcq','attempt','a','language','1','1','2','track'],
   db:{get:async()=>({purpose:'question-audio',mime:'audio/mpeg',originalHash:'changed'}),tx:async f=>f({})}};
 await assert.rejects(attemptAudio(ctx),/音轨已变动/);
 for(const change of [{version:0},{sequence:1},{studentId:'other'},{submittedId:'done'}])
  await assert.rejects(attemptAudio({...ctx,existing:{...existing,...change}}),/版本已变更/);
 await assert.rejects(attemptAudio({...ctx,existing:{...existing,listening:{}}}),/请先开始/);
 const done={...existing,listening:{1:{run:'r',finished:true}}};
 await assert.rejects(attemptAudio({...ctx,method:'POST',route:[...ctx.route.slice(0,-1),'start'],
  body:async()=>({}),requireAssignment:async()=>a,db:{...ctx.db,get:async()=>done}}),/播放完毕/);
});
