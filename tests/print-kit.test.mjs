import assert from 'node:assert/strict';
import test from 'node:test';
import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs';
import {printPlan} from '../homework-server/print-plan.mjs';
import {bankDraftQuestion} from '../homework/library-draft.js';
import {sample,unit,request,printFixture} from './fixtures/print-bank.mjs';
import {readFileSync} from 'node:fs';
import fontkit from '@pdf-lib/fontkit';

async function inspect(bytes){
  const pdf=await getDocument({data:new Uint8Array(bytes),useSystemFonts:true}).promise;
  try{
    const pages=[];
    for(let i=1;i<=pdf.numPages;i++){
      const page=await pdf.getPage(i);
      assert(Math.abs(page.view[2]-595.28)<.1&&Math.abs(page.view[3]-841.89)<.1);
      pages.push((await page.getTextContent()).items.map(x=>x.str).join(''));
    }
    const map=(await pdf.getAttachments())?.['response-map.json'];
    return {pages,map:map&&JSON.parse(new TextDecoder().decode(map.content))};
  }finally{await pdf.destroy();}
}

test('print selection checks ownership, versions, valid options, points and order',async()=>{
  for(const user of [{id:unit.owner,role:'student'},{id:'other',role:'teacher'}])
    await assert.rejects(printFixture(request(),{user}),e=>e.status===403);
  const base=request('student',[sample[0]]);
  for(const body of [{versions:[]},{versions:[3]},{print:{format:'unknown'}},{print:{...base.print,minutes:-1}},
    {print:{...base.print,overrides:{1:{template:'essay'}}}}])
    await assert.rejects(printFixture({...base,...body}));
  const q={...sample.at(-1),status:'pending',maxPoints:null};
  await assert.rejects(printFixture(request('student',[q]),{questions:[q]}),/满分/);
  await assert.rejects(printFixture(base,{questions:[{...sample[0],optionLabels:['A','A']}]}),/选项/);
  const manual=request('sheets',[q]);
  await printFixture({...manual,maxPointsByQuestion:{[q.id]:3}},{questions:[q],inspect:({rows})=>assert.equal(rows[0].maxPoints,3)});
});

test('student materials contain no key, OCR or grading notes, and answer sheets do not read any stems',async()=>{
  const qs=[sample[3],sample[16],sample[0]];
  const ids=[];
  for(const format of ['student','book','sheets','teacher']){
    const body=request(format,qs);
    body.print.cover='formal';
    const {pages,map}=await inspect(await printFixture(body,{
      read:format==='sheets'?()=>assert.fail('unnecessary image read'):undefined,
      inspect:({paper,rows,answerKey})=>{
        ids.push(paper.print.code);
        if(format!=='teacher'){
          assert.equal(answerKey,undefined);
          assert(!/answer|correctOptions|criteria|scoringPoints|Private|SearchOnly/.test(JSON.stringify({paper,rows})));
        }
      }
    }));
    assert.equal(pages.length%2,0);
    if(format==='teacher')assert.match(pages.join(''),/PrivateRubric/);
    else assert.doesNotMatch(JSON.stringify({pages,map}),/PrivateRubric|PrivateMark|SearchOnly|test-q-|image-|参考答案/);
    if(format==='student'||format==='sheets'){
      assert.equal(map.schema,'mike.paper/1');
      assert.equal(map.pages[0].pdfPage%2,1);
      assert.deepEqual(map.pages[0].regions.map(q=>[q.number,q.count,q.bubbles.length]),[[1,2,5],[3,1,2]]);
      assert.equal(map.pages[1].regions[0].number,2);
      for(const p of map.pages)assert.equal(p.anchors.length,4);
    }else assert(!map);
  }
  assert.equal(new Set(ids).size,1);
});

test('four cover options, odd and even booklet lengths, no fillers in simplex',async()=>{
  for(const cover of ['compact','ap','none','formal'])for(const duplex of [false,true]){
    const req=request('student',sample.slice(0,1));
    Object.assign(req.print,{cover,duplex,qr:false,calculator:'none'});
    req.title='综合学科'.repeat(30);
    const {map,pages}=await inspect(await printFixture(req));
    assert.equal(map.pages[0].pdfPage,duplex||['formal','ap'].includes(cover)?3:2);
    assert.equal(pages.length,duplex?4:map.pages[0].pdfPage);
    assert.equal(pages.filter(s=>/留白页|Intentionally blank/.test(s)).length,duplex?(['formal','ap'].includes(cover)?1:2):0);
  }
});

test('all written templates, continuation, slot geometry, layout hash and subject registry',async()=>{
  const req=request('sheets',sample.slice(16));
  const types=['brief','explain','graph','combined','calculate','essay'];
  req.print.overrides=Object.fromEntries(types.map((template,i)=>[i+1,{template,size:i===5?'double':'auto'}]));
  const {map}=await inspect(await printFixture(req));
  const regions=map.pages.flatMap(p=>p.regions);
  assert.deepEqual(regions.map(r=>r.style),[...types,'essay']);
  assert.equal(regions.at(-1).continued,true);
  assert.deepEqual(regions[3].areas.map(a=>a.type),['graph','lines']);
  assert.deepEqual(regions[4].areas.map(a=>a.type),['work','result']);
  for(const p of map.pages){
    let bottom=100;
    for(const {box:[x,y,w,h],areas} of p.regions){
      assert(y>bottom&&y+h<795&&x+w<map.width);
      for(const {box:[l,t,width,height]} of areas)assert(l>=x&&t>=y&&l+width<=x+w+.01&&t+height<=y+h+.01);
      bottom=y+h;
    }
  }
  const qs=sample.slice(16).map((q,i)=>bankDraftQuestion(q,unit,i));
  const plan=printPlan(req.print,qs,[{id:'chemistry-unit-1'}],req.title);
  assert.notEqual(map.code,plan.code);
  assert.match(plan.subject,/化学|Chem/i);
  assert.notEqual(printPlan(req.print,qs.reverse(),[unit],req.title).code,map.code);
});

test('large choice paper splits at 60, keeps bubble centers in the correct cells and has a stable page number',async()=>{
  const questions=Array.from({length:500},(_,i)=>({...sample[3],id:'q'+i}));
  const {map}=await inspect(await printFixture(request('sheets',questions),{questions}));
  assert.equal(map.pages.length,9);assert.equal(map.pages.at(-1).regions.at(-1).number,500);
  for(const p of map.pages)for(const {box:[x,y,w,h],bubbles} of p.regions){
    let last=x;
    for(const {center:[cx,cy],radius:r} of bubbles){
      assert(cx-r>last&&cx+r<x+w&&cy-r>y&&cy+r<y+h);last=cx+r;
    }
  }
});

test('every fixed print label is available in the compact CJK font',()=>{
  const font=fontkit.create(readFileSync(new URL('../homework-server/fonts/PaperText.ttf',import.meta.url)));
  for(const c of readFileSync(new URL('../homework-server/print-pages.mjs',import.meta.url),'utf8'))
    if(c.codePointAt(0)>127)assert(font.hasGlyphForCodePoint(c.codePointAt(0)),c);
});

test('bank image lookahead is bounded, skips duplicates and propagates read errors',async()=>{
  const {default:sharp}=await import('sharp');
  const bytes=await sharp({create:{width:200,height:60,channels:3,background:'#fff'}}).png().toBuffer();
  let active=0,peak=0,reads=0;
  const questions=sample.slice(0,10).map(q=>({...q,questionImages:['shared',...q.questionImages]}));
  const req=request('book',questions);
  await printFixture(req,{questions,read:async()=>{
    reads++;peak=Math.max(peak,++active);
    await new Promise(done=>setTimeout(done,6));active--;
    return {mime:'image/png',bytes};
  }});
  assert.equal(peak,4);assert.equal(reads,11);
  await assert.rejects(printFixture(req,{questions,read:async()=>{throw Error('read failed');}}),/read failed/);
  await assert.rejects(printFixture(req,{questions:questions.map((q,i)=>i===0?{...q,reviewFlags:['answer-key-visible']}:q)}),/切片/);
});
