import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdirSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {basename,extname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
import {PDFDocument} from 'pdf-lib';

const digest = data => createHash('sha256').update(data).digest('hex');
const types = {ppt:'application/vnd.ms-powerpoint',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation'};
export async function presentationPair({unit,topic='',title,name,source,pdf}) {
  const format=extname(name).slice(1).toLowerCase();
  if(!Object.hasOwn(types,format)||!unit||!title?.trim()||!source?.length) throw Error('需要课程单元、课件标题与 PPT/PPTX 原件');
  const pages=(await PDFDocument.load(pdf,{updateMetadata:false})).getPageCount();
  if(!pages)throw Error('放映版没有可见页');
  const deckId='deck-'+digest(JSON.stringify([unit,topic,digest(source)])).slice(0,24);
  const file=(bytes,mime,name)=>{
    const sha256=digest(bytes),id=deckId+'-'+sha256;
    return {id,name,mime,size:bytes.length,sha256,pages,purpose:'library',originalKey:id,originalSize:bytes.length,originalMime:mime};
  };
  const preview=file(pdf,'application/pdf',basename(name,extname(name))+'.pdf');
  const original=file(source,types[format],basename(name));
  const common={deckId,title:title.trim(),pages,...(topic?{topicId:topic}:{})};
  // Never attach a teacher file via sourceFileId or originalKey on a class PDF.
  return {unit,files:[preview,original],resources:[
    {...common,kind:'slides',audience:'class',fileId:preview.id},
    {...common,kind:'presentation-original',audience:'teacher',format,fileId:original.id}
  ]};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const {values:v}=parseArgs({options:Object.fromEntries(['source','unit','out','topic','title','pdf','office'].map(k=>[k,{type:'string'}]))});
  if(!v.source||!v.unit||!v.out||!v.title||!/[.]pptx?$/i.test(v.source))throw Error('需要 --source PPT/PPTX --unit --title --out，选填 --topic --pdf --office');
  const dir=mkdtempSync(join(tmpdir(),'slides-'));
  try{
    const name=basename(v.source),source=readFileSync(v.source);
    if(!v.pdf)execFileSync(v.office||'soffice',['-env:UserInstallation='+pathToFileURL(join(dir,'profile')).href,'--headless','--norestore','--convert-to',
      'pdf:impress_pdf_Export:{"ExportHiddenSlides":{"type":"boolean","value":"false"},"Quality":{"type":"long","value":"92"}}',
      '--outdir',dir,resolve(v.source)],{timeout:180000});
    const pdf=readFileSync(v.pdf||join(dir,basename(name,extname(name))+'.pdf'));
    const manifest=await presentationPair({...v,name,source,pdf});
    mkdirSync(v.out,{mode:0o700});
    for(const [i,f] of manifest.files.entries())writeFileSync(join(v.out,f.id),[pdf,source][i],{flag:'wx',mode:0o600});
    writeFileSync(join(v.out,'manifest.json'),JSON.stringify(manifest,null,2),{flag:'wx',mode:0o600});
    console.log(manifest.resources[0].pages,'pages');
  }finally{rmSync(dir,{recursive:true,force:true});}
}
