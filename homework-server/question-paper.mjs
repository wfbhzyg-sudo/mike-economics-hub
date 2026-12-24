import {embedPaperFont} from './paper-font.mjs';
import {PDFDocument, rgb, StandardFonts} from 'pdf-lib';
import {assert} from './validation.mjs';

const W = 595.28, H = 841.89, M = 46, BOTTOM = 52, TOP = H - 49, WIDTH = W - 2 * M;
const ink = rgb(.07,.14,.21), muted = rgb(.30,.36,.41), rule = rgb(.76,.80,.82);


function publicRows(questions) {
  return questions.map((q, index) => ({
    number: index + 1,
    workbookTag:q.workbookTag,sourceLabel:q.sourceLabel, paperLocation:q.paperLocation,
    sourceNumber: String(q.number || q.id || '').match(/^\d{1,4}(?:[.(）)（-]?[a-z\d]{1,3}[)）]?)?$/i)?.[0] || '',
    prompt: String(q.prompt || ''),
    points: Number.isFinite(q.maxPoints) ? q.maxPoints : null,
    short: q.type === 'short',
    options: (q.options || q.optionLabels || []).map(o => typeof o === 'string'
      ? {label:o, text:q.optionText?.[o] || ''} : {label:o.label, text:o.text || ''}),
    images: q.questionImages || [],
  }));
}

function wrapped(value, size, measure) {
  const lines = [];
  for (const raw of String(value).replace(/\r\n?/g,'\n').replace(/\t/g,'  ').split('\n')) {
    let line = '', width = 0;
    for (const token of raw.replace(/[\u0000-\u001f]/g,'').match(/[\x21-\x7e]+| +|[^]/gu) || []) {
      const tw = measure(token, size);
      if (line && width + tw > WIDTH) {
        lines.push(line.trimEnd()); line = ''; width = 0;
      }
      if (!line && !token.trim()) continue;
      if (tw <= WIDTH) { line += token; width += tw; continue; }
      for (const ch of token) {
        const cw = measure(ch,size);
        if (line && width + cw > WIDTH) { lines.push(line); line = ''; width = 0; }
        line += ch; width += cw;
      }
    }
    lines.push(line.trimEnd());
  }
  return lines;
}

function referenceRows(questions) {
  return questions.map((q,i) => {
    const choice = q.type === 'choice';
    const answer = choice && q.correctOptions?.length ? q.correctOptions.join(', ') : q.answer;
    const details = [];
    if (!choice && q.criteria && q.criteria !== answer) details.push(q.criteria);
    for (const point of q.scoringPoints || []) {
      if (point.criterion) details.push(point.maxPoints+' 分　'+point.criterion);
    }
    const label = q.manualGradingRequired ? '（待核对）' : '';
    return {heading:'第 '+(i+1)+' 题'+label+(choice && answer ? '　'+answer : ''),
      details:[...(!choice && answer ? [answer] : []), ...details], missing:!answer && !details.length};
  });
}

export async function questionPaperPDF({paper, questions = [], readAttachment, answerKey, readAnswerAttachment, onResponseMap}) {
  const references = answerKey ? referenceRows(questions) : [];
  const rows = publicRows(questions);
  const used = new Set(rows.flatMap(q => q.images));
  const extras = [...new Set(paper.questionFiles || [])].filter(id => !used.has(id));
  if (extras.includes(paper.mainQuestionFile)) {
    extras.splice(extras.indexOf(paper.mainQuestionFile),1); extras.unshift(paper.mainQuestionFile);
  }
  assert(rows.length || extras.length || paper.instructions, '这份记录没有可导出的题面', 409);
  const doc = await PDFDocument.create();
  const texts = [paper.title,paper.instructions,paper.readingScope,paper.submissionGuide,
    ...(answerKey ? ['教师版 · 参考答案', '未设置参考答案', '见卷末参考答案', '原始答案附件', answerKey.answerText,
      ...references.flatMap(r=>[r.heading,...r.details])] : []),
    ...rows.flatMap(q => [q.sourceLabel,q.prompt,...q.options.map(o => o.text)])].filter(Boolean);
  const print=paper.print;
  const font = await embedPaperFont(doc,print ? [...texts,print.subject] : texts);
  const small = await doc.embedFont(StandardFonts.Helvetica);
  // A CJK font can substitute alternate digit glyphs in mixed-script text.
  // Keep Latin text and numbers in a PDF-native font with searchable encoding.
  const runs = value => String(value).match(/[ -~]+|[^ -~]+/gu) || [];
  const face = run => /^[ -~]/.test(run) ? small : font;
  const measure = (value,size) => runs(value).reduce((w,r)=>w+face(r).widthOfTextAtSize(r,size),0);
  function write(value,x,y,size,color){
    for(const run of runs(value)){
      const use=face(run);
      page.drawText(run,{x,y,size,font:use,color});
      x+=use.widthOfTextAtSize(run,size);
    }
  }
  doc.setTitle(paper.title); doc.setAuthor('Mike 经济一页通');
  const numbered = [];
  let page, y;
  const start = () => { page = doc.addPage([W,H]); numbered.push(page); y = TOP; };
  const need = h => { if (!page || y - h < BOTTOM) start(); };
  function drawLines(lines, size, color = ink) {
    for (const line of lines) {
      need(size * 1.55);
      if (line) write(line,M,y-size,size,color);
      y -= size * 1.55;
    }
  }
  const block = (text,size,color) => { if(text){drawLines(wrapped(text,size,measure),size,color); y -= 5;} };
  const kit=print ? (await import('./print-pages.mjs')).printPages(doc,print,{font,small,measure}) : null;
  const sheetsOnly=print?.format==='sheets';
  if(kit && !sheetsOnly){
    if(print.cover!=='none'){
      const cover=doc.addPage([W,H]);
      const offset=kit.front(cover);
      if(offset){page=cover;numbered.push(page);y=H-offset;}
    }else{
      start();block(paper.title,18);
    }
    if(answerKey)block('教师版 · 参考答案',11,muted);
  } else if (!kit && !paper.workbook) {
  start();
  page.drawText('MIKE  /  ECONOMICS', {x:M,y:y-8,size:9,font:small,color:muted});
  y -= 24;
  block(paper.title,21);
  if (answerKey) block('教师版 · 参考答案',11,muted);
  if (rows.length) block('共 '+rows.length+' 题',10,muted);
  for (const value of [paper.instructions,paper.readingScope && '本次范围　'+paper.readingScope,paper.submissionGuide && '作答要求　'+paper.submissionGuide]) block(value,11);
  y -= 4;
  }

  const imageCache = new Map();
  // Bound lookahead for bank books, including jobs with 500 items.
  const pending = new Map(), queue = kit && !sheetsOnly ? used.values() : null;
  async function image(id) {
    if (!imageCache.has(id)) {
      while (queue && pending.size < 4) {
        const next=queue.next();
        if (next.done) break;
        pending.set(next.value,Promise.resolve().then(()=>readAttachment(next.value))
          .then(value=>({value}),error=>({error})));
      }
      const result = await pending.get(id);
      pending.delete(id);
      if (result?.error) throw result.error;
      imageCache.set(id,await embedAttachment(result ? result.value : await readAttachment(id)));
    }
    return imageCache.get(id);
  }
  function picture(p,center=false) {
    page.drawImage(p.img,{x:M+(center?(WIDTH-p.width)/2:0),y:y-p.height,width:p.width,height:p.height});
    y -= p.height + 8;
  }
  const sheetImages=new Map();
  for (const q of sheetsOnly?[]:rows) {
    if(paper.workbook)start();
    const source = q.sourceNumber && q.sourceNumber !== String(q.number) ? ' · 原题 '+q.sourceNumber : '';
    const heading = print?.cover==='ap' ? 'Question '+q.number : paper.workbook&&q.workbookTag?q.workbookTag+(q.sourceNumber?' · 原题 '+q.sourceNumber:''):'第 '+q.number+' 题'+source;
    const body = wrapped(q.prompt,11,measure);
    const options = q.options.filter(o=>o.text).flatMap(o=>wrapped(o.label+'.  '+o.text,11,measure));
    const originals = [];
    for (const id of q.images) originals.push(await image(id));
    // A narrow crop of choices or a shared graph belongs at the same print
    // scale as its adjoining stem. Stretching each crop to full width breaks this.
    if(paper.workbook && q.paperLocation && !originals.length){
      const {fileId,page:firstPage,lastPage=firstPage}=q.paperLocation;
      let pdf;
      try{
        for(let n=firstPage;n<=lastPage;n++){
          const key=fileId+'/'+n;
          if(!sheetImages.has(key)){
            const {openPDF,renderPage}=await import('./pdf-pages.mjs');
            if(!pdf){
              const attachment=await readAttachment(fileId);
              if(attachment.mime!=='application/pdf'){sheetImages.set(key,await embedAttachment(attachment));originals.push(sheetImages.get(key));break;}
              pdf=await openPDF(attachment.bytes);
            }
            const raster=await renderPage(pdf,n,{maxHeight:2200});
            const {default:sharp}=await import('sharp');
            sheetImages.set(key,await doc.embedJpg(await sharp(raster.bytes).jpeg({quality:88}).toBuffer()));
          }
          originals.push(sheetImages.get(key));
        }
      }finally{await pdf?.destroy();}
    }
    const scale=Math.min(.75,...originals.map(img=>Math.min(WIDTH/img.width,(TOP-BOTTOM-(paper.workbook?90:55))/img.height)));
    const images=originals.map(img=>({img,width:img.width*scale,height:img.height*scale}));
    const lines = q.prompt ? body : [];
    const writing = q.short && !extras.length && !kit ? 2 : 0;
    const height = 26 + (lines.length+options.length)*17.05 + images.reduce((sum,p)=>sum+p.height+8,0) + 30 + writing*20;
    const first = lines.length ? Math.min(2,lines.length)*17.05 : (images[0]?.height || 18);
    if(!paper.workbook)need(height <= TOP-BOTTOM ? height : 26+first);
    page.drawLine({start:{x:M,y},end:{x:W-M,y},thickness:.7,color:rule});
    y -= 3;
    const header = continued => {
      if(paper.workbook){
        write(paper.workbook+' / '+(q.workbookTag||'Q'+String(q.number).padStart(2,'0'))+' / STEM',M,y-10,10,ink);y-=19;
        for(const line of wrapped(q.sourceLabel||'',9,measure)){write(line,M,y-9,9,muted);y-=13;}
      }
      write(heading+(continued?(print?.cover==='ap'?' (continued)':'（续）'):'')+(print && q.options.length && print.rows[q.number-1].count===2?(print.cover==='ap'?'  /  SELECT 2':'  /  双选'):''),M,y-14,12,ink);
      if (!continued && q.points !== null) {
        const score = q.points+(print?.cover==='ap'?' pts':' 分');
        write(score,W-M-measure(score,10),y-14,10,muted);
      }
      y -= 23;
    };
    header(false);
    const printLines = list => {
      for (const line of list) {
        if(y-17.05 < BOTTOM){ start(); header(true); }
        drawLines([line],11);
      }
    };
    printLines(lines);
    for (const p of images) {
      if (y-p.height < BOTTOM) { start(); header(true); }
      picture(p);
    }
    printLines(options);
    for(let i=0;i<writing;i++){
      if(y-20<BOTTOM){start();header(true);}
      y-=20;page.drawLine({start:{x:M,y},end:{x:W-M,y},thickness:.4,color:rule});
    }
    if (!kit && !q.short && q.options.length) {
      if(y-18<BOTTOM){start();header(true);}
      block('作答　'+q.options.map(o => '○ '+o.label).join('     '),10,muted);
    }
    if(paper.workbook){
      if(y<H*.42+56){start();header(true);}
      const top=H*.42;
      write(paper.workbook+' / '+(q.workbookTag||'Q'+String(q.number).padStart(2,'0'))+' / RESPONSE',M,top+24,10,ink);
      write('在框内写下新答案和理由，拍照时请保留上方题签。',M,top+9,9,muted);
      page.drawRectangle({x:W*.065,y:H*.08,width:W*.87,height:H*.34,borderWidth:.7,borderColor:rule});
    }
    y -= 6;
  }

  // These are separately uploaded student-facing originals. Keep their page boxes,
  // rotations and vector artwork, including landscape tables and diagrams.
  async function appendOriginal(attachment) {
    if (attachment.mime === 'application/pdf') {
      const original = await PDFDocument.load(attachment.bytes);
      for (const p of await doc.copyPages(original,original.getPageIndices())) doc.addPage(p);
    } else {
      const img = await embedAttachment(attachment);
      const scale = Math.min(WIDTH/img.width,(TOP-BOTTOM)/img.height);
      start(); picture({img,width:img.width*scale,height:img.height*scale},true);
    }
  }
  for (const id of extras) await appendOriginal(await readAttachment(id));
  if (answerKey) {
    start();
    block('参考答案',19);
    block(paper.title,11,muted);
    for (const ref of references) {
      need(ref.details.length || ref.missing ? 48 : 23);
      block(ref.heading,12);
      for (const line of ref.details) block(line,10);
      if (ref.missing) block(answerKey.answerText || answerKey.answerFiles?.length ? '见卷末参考答案' : '未设置参考答案',10,muted);
    }
    block(answerKey.answerText,11);
    if (answerKey.answerFiles?.length) {
      block('原始答案附件',12);
      for (const id of new Set(answerKey.answerFiles)) await appendOriginal(await readAnswerAttachment(id));
    }
  }
  async function embedAttachment({mime,bytes}) {
    assert(['image/png','image/jpeg','image/webp'].includes(mime),'题纸附件格式异常',422);
    return mime==='image/jpeg' ? await doc.embedJpg(bytes) : await doc.embedPng(mime==='image/png'?bytes:await (await import('sharp')).default(bytes).png().toBuffer());
  }
  const bookletPages=doc.getPageCount();
  const responseMap=await kit?.finish();
  const pages = doc.getPages(), total = pages.length, generated = new Set(numbered);
  pages.forEach((p,index) => {
    if(!generated.has(p)) return;
    const text = (index+1)+' / '+(kit ? bookletPages : total);
    p.drawLine({start:{x:M,y:35},end:{x:W-M,y:35},thickness:.5,color:rule});
    p.drawText(print ? print.code+(answerKey?'  /  TEACHER':'  /  PAPER') : 'Mike 经济一页通',{x:M,y:20,size:8,font:print?small:font,color:muted});
    p.drawText(text,{x:W-M-small.widthOfTextAtSize(text,9),y:20,size:9,font:small,color:muted});
  });
  const bytes=Buffer.from(await doc.save());
  if(responseMap?.pages.length)await onResponseMap?.(responseMap);
  return bytes;
}
