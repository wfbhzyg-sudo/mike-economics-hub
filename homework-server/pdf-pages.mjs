import fs from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import sharp from 'sharp';
import {pageLayout} from './mcq-layout.mjs';
import {createCanvas,DOMMatrix,ImageData,Path2D} from '@napi-rs/canvas';
globalThis.DOMMatrix??=DOMMatrix;globalThis.ImageData??=ImageData;globalThis.Path2D??=Path2D;
const execFileAsync=promisify(execFile);
const PDFTOPPM_BIN=existsSync('/opt/homebrew/bin/pdftoppm')?'/opt/homebrew/bin/pdftoppm':'pdftoppm';
const {getDocument}=await import('pdfjs-dist/legacy/build/pdf.mjs');
export async function openPDF(bytes){
  const raw=Buffer.isBuffer(bytes)?bytes:Buffer.from(bytes);
  const doc=await getDocument({data:new Uint8Array(raw),useSystemFonts:true,isEvalSupported:false,disableFontFace:true}).promise;
  if(raw.includes(Buffer.from('/JPXDecode')))doc._jpxBytes=raw;
  return doc;
}
export async function renderPage(pdf,number,{maxHeight=Infinity}={}){
  const page=await pdf.getPage(number),dim=page.getViewport({scale:1}),scale=Math.min(2,1800/dim.width,maxHeight/dim.height),v=page.getViewport({scale});
  const items=(await page.getTextContent()).items,base=page.getViewport({scale:1}),rows=items.map(x=>({text:x.str,x:x.transform[4],y:base.height-x.transform[5],w:x.width,h:x.height}));
  const text=items.map(x=>x.str).join(' ');
  if(pdf._jpxBytes){
    const stamp=`/tmp/ap-jpx-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
    try{
      await fs.writeFile(`${stamp}.pdf`,pdf._jpxBytes);
      await execFileAsync(PDFTOPPM_BIN,['-png','-r',String(Math.max(72,Math.round(72*scale))),'-singlefile','-f',String(number),'-l',String(number),`${stamp}.pdf`,stamp],{timeout:20000});
      const ppmBytes=await fs.readFile(`${stamp}.png`);
      const meta=await sharp(ppmBytes).metadata();
      page.cleanup();
      return {bytes:ppmBytes,text,layout:pageLayout(rows,base.width,base.height),width:meta.width||Math.ceil(v.width),height:meta.height||Math.ceil(v.height),baseWidth:base.width,baseHeight:base.height};
    }catch{}finally{
      await fs.unlink(`${stamp}.pdf`).catch(()=>{});
      await fs.unlink(`${stamp}.png`).catch(()=>{});
    }
  }
  const canvas=createCanvas(Math.ceil(v.width),Math.ceil(v.height));
  await page.render({canvasContext:canvas.getContext('2d'),viewport:v}).promise;
  page.cleanup();
  return {bytes:canvas.toBuffer('image/png'),text,layout:pageLayout(rows,base.width,base.height),width:canvas.width,height:canvas.height,baseWidth:base.width,baseHeight:base.height};
}
