import test from 'node:test';
import assert from 'node:assert/strict';
import {shapePoints,dashedSegments,touches,erasePartialStrokes} from '../homework/ink-geometry.js';
import {cleanDrawing,PEN_TEXT_COLORS,HIGHLIGHT_COLORS} from '../homework-server/library-model.mjs';
import {platformFeedback} from '../homework-server/platform-feedback.mjs';

test('shape and sticky note survive the existing ink storage format; eraser hits the middle of a line',()=>{
  for(const tool of ['ellipse','line']){
    const points=shapePoints(tool,[.05,.1,.5],[.9,.8,.5]);
    const data={revision:0,pages:[[{tool:'pen',color:'#132941',width:.003,points}]],annotations:[{id:'a-note-123',kind:'sticky',page:0,x:.1,y:.1,width:.2,text:'Note',color:'#132941'}]};
    const saved=cleanDrawing(data);
    assert.deepEqual(saved.pages,data.pages);assert.deepEqual(saved.annotations,data.annotations);
    assert.equal(touches(saved.pages[0][0],[.475,.45],800,1100),tool==='line');
  }
});
test('same feedback retry writes once; student and ordinary teacher cannot read or mark another entry',async()=>{
  const records=new Map(),db={questionIssuesBetween:async()=>[],tx:fn=>fn(),get:id=>records.get(id),put:(_,v)=>records.set(v.id,v),find:(_,f)=>[...records.values()].filter(x=>x.day===f.day)};
  const student={id:'test-student',unified:true,role:'student'},owner={id:'test-owner',role:'teacher',unified:true,canManageGrading:true};
  const base={db,user:student,route:['platform-feedback'],url:new URL('https://test.invalid'),input:{clientId:crypto.randomUUID(),text:'无法翻页',category:'功能异常',source:'mcq'}};
  const {id}=await platformFeedback({...base,method:'POST'});assert.equal((await platformFeedback({...base,method:'POST'})).id,id);assert.equal(records.size,1);
  for(const user of [student,{...owner,canManageGrading:false}]){
    await assert.rejects(platformFeedback({...base,user,method:'GET'}),e=>e.status===403);
    await assert.rejects(platformFeedback({...base,user,method:'PATCH',route:[...base.route,id],input:{status:'closed'}}),e=>e.status===403);
  }
  const inbox=await platformFeedback({...base,user:owner,method:'GET'});assert.equal(inbox.rows.length,1);
  await platformFeedback({...base,user:owner,method:'PATCH',route:[...base.route,id],input:{status:'closed'}});
  assert.equal(records.get(id).handledBy,owner.id);
});

test('writing desk binds the submitted run only, retains uploads and excludes private notes',async()=>{
  const {bindWriting,deskScope}=await import('../homework-server/writing-paper.mjs');
  const {hash}=await import('../homework-server/store.mjs');
  const owner='qa',a={id:'a',version:2,rubric:[{id:'1',type:'short'},{id:'2',type:'short'}]},run='attempt-1';
  const key=(q,r=run)=>'library-note:'+hash(owner+':'+deskScope('assignment:a:v2:'+q,r));
  const stroke={tool:'pen',color:'#132941',width:.005,points:shapePoints('arrow',[.2,.1,.5],[.8,.6,.5],.72)};
  const records=[{id:key(1),owner,pages:[[stroke]],revision:2,text:'private memo'},
    {id:key(2),owner,pages:[[]],revision:4,answerText:'second answer'},
    {id:key(2,'attempt-0'),owner,pages:[[stroke]],revision:4,answerText:'old answer'}];
  const db={getMany:async keys=>records.filter(n=>keys.includes(n.id))},files={upload:async(bytes,f)=>{
    assert.equal(bytes.subarray(0,5).toString(),'%PDF-');assert.equal(f.owner,owner);return {id:f.evidenceKey};}};
  const responses={'1':{text:'first answer',files:['old-upload']}};
  const bind=()=>bindWriting({db,files,a,user:{id:owner},run,responses});
  await bind();await bind();assert.equal(responses['1'].text,'first answer');
  assert.equal(responses['1'].files.length,2);assert.equal(responses['1'].files[0],'old-upload');
  assert.deepEqual(responses['2'],{text:'second answer',files:[]});
});

test('a late acknowledgement of the same write survives JSONB key order and text normalization',async()=>{
 const {sameAnswerSheet}=await import('../homework/ink-geometry.js');
 const stroke={points:[[.1,.1,.5]],width:.002,color:'#132941',tool:'pen'};
 const local={pages:[[stroke]],answerText:'Explanation. '},remote={pages:[[{tool:'pen',color:stroke.color,width:stroke.width,points:stroke.points}]],answerText:'Explanation.',revision:1};
 assert.ok(sameAnswerSheet(local,remote));assert.equal(sameAnswerSheet(local,{...remote,pages:[[]]}),false);
});

test('positioned answers preserve geometry and size, omit deleted text and private notes',async()=>{
  const {positionedAnswerText,sameAnswerSheet}=await import('../homework/ink-geometry.js');
  const a={id:'first-text',kind:'answer-text',page:0,x:.13,y:.24,width:.52,color:'#132941',size:18,text:'One'};
  const b={...a,id:'second-text',page:1,y:.05,text:'Two'};
  const note={pages:[[],[]],annotations:[b,{...b,id:'sticky-001',kind:'sticky',text:'Old note'},a],text:'Private'};
  const saved=cleanDrawing(note);
  assert.deepEqual(saved.annotations,note.annotations);
  assert.equal(positionedAnswerText(saved.annotations),'One\nTwo');
  assert.equal(positionedAnswerText(saved.annotations.slice(0,2)),'Two');
  assert.ok(!sameAnswerSheet(note,{...note,annotations:[b,note.annotations[1],{...a,size:20}]}));
  assert.throws(()=>cleanDrawing({...note,annotations:[{...a,size:37}]}));
});
test('deleting the last answer object clears the old transcript and keeps the uploaded file',async()=>{
  const {bindWriting,deskScope}=await import('../homework-server/writing-paper.mjs');
  const {hash}=await import('../homework-server/store.mjs');const id='library-note:'+hash('u:'+deskScope('assignment:a:v1:1','r'));
  const responses={'1':{text:'Old text',files:['student-file']}};
  await bindWriting({db:{getMany:async()=>[{id,owner:'u',pages:[[]],positionedText:true,annotations:[],answerText:''}]},a:{id:'a',version:1,rubric:[{id:'1',type:'short'}]},user:{id:'u'},run:'r',responses});
  assert.deepEqual(responses['1'],{text:'',files:['student-file']});
});

test('Notability pen, highlighter, dashed line, partial eraser and colored text survive server validation and PDF export',async()=>{
  const {writingPDF}=await import('../homework-server/writing-paper.mjs');
  const penStrokes=PEN_TEXT_COLORS.map((color,i)=>({
    tool:'pen',color,width:0.0018+i*0.001,points:[[.1,.1+i*.08,.5],[.8,.1+i*.08,.5]]
  }));
  const hiStrokes=HIGHLIGHT_COLORS.map((color,i)=>({
    tool:'highlight',color,width:0.013+i*0.003,points:[[.1,.5+i*.05,.5],[.8,.5+i*.05,.5]]
  }));
  const dashes=dashedSegments([.15,.2,.5],[.75,.75,.5],.72).map(points=>({
    tool:'pen',color:'#1d4ed8',width:0.0034,points
  }));
  const annotations=PEN_TEXT_COLORS.map((color,i)=>({
    id:`nb-text-item-${i}`,kind:'answer-text',page:0,x:.1,y:.05+i*.08,width:.6,size:12+i*2,color,text:`Equilibrium P* ${i}`
  }));
  const saved=cleanDrawing({revision:1,pages:[[...penStrokes,...hiStrokes,...dashes]],annotations});
  assert.equal(saved.pages[0].length,penStrokes.length+hiStrokes.length+dashes.length);
  assert.deepEqual(saved.annotations.map(a=>a.color),PEN_TEXT_COLORS);

  // Partial eraser splits a single horizontal line through its center into two outer segments
  const split=erasePartialStrokes([penStrokes[0]],[.45,.1,.5],800,1100,14);
  assert.equal(split.length,2);
  assert.ok(split[0].points.at(-1)[0]<.45 && split[1].points[0][0]>.45);

  let pdfBytes=null;
  await writingPDF({upload:async bytes=>{pdfBytes=bytes;return {id:'pdf-1'};}},saved,'u','q1','ev-1');
  assert.equal(pdfBytes.subarray(0,5).toString(),'%PDF-');
});

test('handwritten PDFs preserve subscripts, charges and adjacent digits in compact and CJK text',async()=>{
  const {writingPDF}=await import('../homework-server/writing-paper.mjs');
  const {getDocument}=await import('pdfjs-dist/legacy/build/pdf.mjs');
  const fontkit=(await import('@pdf-lib/fontkit')).default;
  const {readFile}=await import('node:fs/promises');
  const sample='S₀→S₁ Q₁=28 H₂O SO₄²⁻ Pₓ Qₛ 10⁻⁴';
  for(const [name,prefix] of [['PaperText',''],['NotoSansSC-Regular','醛：']]){
    const face=fontkit.create(await readFile(new URL('../homework-server/fonts/'+name+'.ttf',import.meta.url)));
    for(const ch of '₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾'){
      const glyph=face.glyphForCodePoint(ch.codePointAt(0));
      assert(glyph.id && glyph.bbox.maxX>glyph.bbox.minX,name+' '+ch);
    }
    assert(face.glyphForCodePoint(0x2081).bbox.minY<0);
    const note={pages:[[]],annotations:[{page:0,x:.1,y:.1,width:.8,size:15,kind:'answer-text',text:prefix+sample}]};
    const data=await writingPDF({upload:bytes=>new Uint8Array(bytes)},note,'u','1','pdf');
    if(!prefix)assert(data.length<500000,'common science labels must stay on the compact path');
    const pdf=await getDocument({data,useSystemFonts:true}).promise;
    try{
      assert.equal(pdf.numPages,1);
      const content=await (await pdf.getPage(1)).getTextContent({disableNormalization:true});
      const text=content.items.map(item=>item.str).join('').replaceAll(' ','');
      assert(text.endsWith((prefix+sample).replaceAll(' ','')),text);
    }finally{await pdf.destroy()}
  }
});
