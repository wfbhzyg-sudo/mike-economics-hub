import sharp from 'sharp';
import {projector,validCorners} from '../teacher/scan-geometry.js';
import {assert} from './validation.mjs';
import {hash} from './store.mjs';

export async function scanPixels(files,batch,slice){
  const page=batch.pages.find(p=>p.id===slice.source);
  assert(page?.approved && page.revision===slice.revision && validCorners(slice.corners),'请重新核对切片',409);
  const bytes=Buffer.from(await (await files.read({id:page.id})).transformToByteArray());
  assert(hash(bytes)===page.digest,'扫描件校验失败',409);
  const {data,info:{width,height}}=await sharp(bytes,{limitInputPixels:6000000}).greyscale().raw().toBuffer({resolveWithObject:true});
  const project=projector(slice.corners,width,height),xy=[];
  return (x,y)=>{
    project(x,y,xy);
    const l=Math.floor(xy[0]),t=Math.floor(xy[1]);
    return l>=0&&t>=0&&l<width&&t<height?data[t*width+l]:-1;
  };
}

// Use nearby paper as the reference. A white annulus inside the circle
// distinguishes the printed letter from a filled bubble.
export function readMarks(sample,{bubbles,box},count){
  const marked=[],uncertain=[];
  for(const {label,center:[cx,cy],radius:r} of bubbles){
    const inside=[],paper=[],ring=[];
    for(let y=-21;y<=21;y++)for(let x=-21;x<=21;x++){
      const d=(x*x+y*y)/(4*r*r);
      if(d>1.72)continue;
      const gray=sample(cx+x/2,cy+y/2);
      if(d<.58)inside.push(gray);
      if(d>.26&&d<.58)ring.push(gray);
      if(d>1.37)paper.push(gray);
    }
    const light=paper.sort((a,b)=>a-b)[Math.floor(paper.length*.8)];
    const coverage=(values,cut)=>values.filter(v=>v<light*cut).length/values.length;
    if(light<100||inside.includes(-1)||cy-r<box[1]||cy+r>box[1]+box[3])uncertain.push(label);
    else if(coverage(inside,.68)>.64&&coverage(ring,.68)>.43)marked.push(label);
    else if(coverage(inside,.81)>.285||coverage(ring,.81)>.18)uncertain.push(label);
  }
  const reason=uncertain.length?'填涂不清':marked.length===0?'未检测到填涂':marked.length>count?'多涂':marked.length<count?'少涂':'';
  return {marked,uncertain,reason};
}

// Re-encode only the confirmed answer region, never the page header, EXIF or roster.
export async function answerCrop(files,batch,slice){
  const [x,y,w,h]=slice.box;
  assert(y>=110&&y+h<=812&&!slice.bubbles,'作答区域异常',409);
  const sample=await scanPixels(files,batch,slice);
  const width=Math.round(w*2),height=Math.round(h*2);
  const raw=Buffer.alloc(width*height);
  for(let j=0,i=0;j<height;j++)for(let k=0;k<width;k++,i++){
    const value=sample(x+(k+.5)/2,y+(j+.5)/2);
    if(value<0)assert(false,'作答区域不完整',409);
    raw[i]=value;
  }
  return sharp(raw,{raw:{width,height,channels:1}}).jpeg({quality:92}).toBuffer();
}

// Exclude the printed frame, ruling and the fixed Result caption. Sparse
// evidence is deliberately held for a human, never inferred from the key.
export function hasWriting(sample,{box,areas}){
  const [x,y,w,h]=box;
  const result=areas?.find(a=>a.type==='result');
  let ink=0,columns=new Set(),rows=new Set();
  for(let j=4;j<h-4;j++)for(let i=5;i<w-5;i++){
    if(result&&i<55&&y+j>=result.box[1]-4)continue;
    const value=sample(x+i,y+j);
    if(value<0)return false;
    if(value<148&&Math.max(sample(x+i+3,y+j),sample(x+i-3,y+j),sample(x+i,y+j-3),sample(x+i,y+j+3))>value+60){
      ink++;columns.add(i);rows.add(j);
      if(ink>=95&&columns.size>=24&&rows.size>=7)return true;
    }
  }
  return false;
}

// Look for ink extending outside the printed ring or unusually heavy strokes
// between the letter and ring. A guess without matching ink cannot earn points.
export function inkCandidates(sample,{bubbles,box}){
  return bubbles.filter(({center:[cx,cy],radius:r},k)=>{
    const gap=Math.min(cx-(bubbles[k-1]?.center[0]??box[0]),(bubbles[k+1]?.center[0]??box[0]+box[2])-cx);
    let outside=0,inside=0;
    const reach=Math.min(2*r,gap/2);
    for(let x=-reach;x<reach;x+=.5)for(let y=-box[3]/2+2;y<box[3]/2-2;y+=.5){
      const d=(x*x+y*y)/(r*r);
      if(d<.28||d>.6&&d<1.6)continue;
      const light=sample(cx+x,cy+y);
      if(light>=0&&light<150){if(d>=1.6)outside++;else inside++;}
    }
    return outside>=17||inside>=55;
  }).map(b=>b.label);
}
