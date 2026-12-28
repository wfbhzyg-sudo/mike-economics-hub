import {pdfLibrary,openReviewPDF} from '../homework/pdf-reader.js';

export function candidate(name,people){
  const stem=name.replace(/\.[^.]+$/,'').trim().normalize().toLowerCase();
  const match=value=>people.filter(p=>[p.name,p.username].some(x=>x&&x.trim().normalize().toLowerCase()===value));
  const exact=match(stem);
  const hits=exact.length?exact:match(stem.replace(/[-_ ](?:p|第)?\d{1,4}页?$/,''));
  return hits.length===1?hits[0].id:'';
}

const jpg=canvas=>new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('页面转换失败')),'image/jpeg',.92));

async function withPDF(file,run){
  if(file.size>120*1024*1024)throw Error('单份 PDF 最多 120 MB，请分卷上传');
  const [lib,data]=await Promise.all([pdfLibrary(),file.arrayBuffer()]);
  const task=openReviewPDF('',lib,data);
  task.onPassword=()=>task.destroy().catch(()=>{});
  try{return await run(await task.promise);}
  finally{await task.destroy().catch(()=>{});}
}

export async function importMap(file){
  return withPDF(file,async pdf=>{
    // Browser PDF.js 6 lists metadata in a Map and loads file bytes lazily.
    const key='response-map.json',attachments=await pdf.getAttachments();
    const bytes=attachments?.has?.(key)?await pdf.getAttachmentContent(key):attachments?.[key]?.content;
    if(!bytes||bytes.length>1400000)throw Error('没有找到答题纸坐标，请选择一期导出的原始学生卷或答题纸');
    const map=JSON.parse(new TextDecoder().decode(bytes));
    if(map?.schema!=='mike.paper/1'||!/^[A-F0-9]{16}$/.test(map.code))throw Error('答题纸模板无效');
    return map;
  });
}

// One image in flight per batch. No file names or untouched PDF attachments leave the browser.
export async function readSheets(file,signal,consume,expected){
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false});
  try{
    if(file.type==='application/pdf'||/\.pdf$/i.test(file.name)){
      await withPDF(file,async pdf=>{
        if(pdf.numPages>500)throw Error('单份最多 500 页，请分批处理');
        let single=pdf.numPages<=expected;
        // A printer-added duplex spacer is not a second student's page.
        if(!single&&expected%2===1&&pdf.numPages===expected+1){
          const last=await pdf.getPage(pdf.numPages);
          const label=(await last.getTextContent().catch(()=>null))?.items.map(t=>t.str).join('').replace(/\s+/g,'');
          single=['双面打印留白页，请勿作答','Intentionallyblank/Duplexprinting'].includes(label);
        }
        for(let i=1;i<=pdf.numPages;i++){
          signal.throwIfAborted();
          const page=await pdf.getPage(i),size=page.getViewport({scale:1});
          const viewport=page.getViewport({scale:1800/Math.max(size.width,size.height)});
          canvas.width=Math.round(viewport.width);canvas.height=Math.round(viewport.height);
          await page.render({viewport,canvasContext:ctx}).promise;
          page.cleanup();
          await consume(await jpg(canvas),i,pdf.numPages,single&&i<=expected);
        }
      });
    }else{
      if(file.size>30*1024*1024)throw Error('照片超过 30 MB');
      const img=new Image(),url=URL.createObjectURL(file);
      try{
        img.src=url;await img.decode();
        const k=Math.min(1,1800/Math.max(img.naturalWidth,img.naturalHeight));
        canvas.width=Math.round(img.naturalWidth*k);canvas.height=Math.round(img.naturalHeight*k);
        ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(img,0,0,canvas.width,canvas.height);
        await consume(await jpg(canvas),1,1,true);
      }finally{URL.revokeObjectURL(url);}
    }
  }finally{canvas.width=1;}
}
