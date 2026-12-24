import qrCode from 'qrcode-generator';
import {rgb} from 'pdf-lib';

const ink=rgb(.08,.16,.22), secondary=rgb(.24,.32,.37), light=rgb(.62,.68,.72);
const W=595.28,H=841.89,L=44,R=W-L, span=R-L;
const sum=rows=>Number(rows.reduce((s,r)=>s+r.points,0).toFixed(4));

// Layout geometry is expressed in PDF points from the top left, like a raster scan.
// The embedded index has no answers, grading notes, student data or file URLs.
export function printPages(doc, spec, {font,small,measure}) {
  const {code,rows,sheets,format,cover,subject,title,calculator,minutes,duplex}=spec;
  const en=cover==='ap', teacher=format==='teacher';
  const choices=rows.filter(q=>q.labels), written=rows.filter(q=>!q.labels);
  const hasSheets=format==='student'||format==='sheets';
  const manifest={schema:'mike.paper/1',code,units:'pt',origin:'top-left',width:W,height:H,pages:[]};
  const policy={
    auto:en?'Basic calculator only':'默认仅可用四则计算器',
    basic:en?'Basic calculator only':'仅可用四则计算器',
    graphing:en?'Graphing calculator allowed':'可用图形计算器',
    none:en?'No calculator':'不可用计算器',
  }[calculator];
  let page;
  function text(s,x,y,size=11,color=ink,width=span){
    const value=String(s);
    size=Math.min(size,size*width/Math.max(1,measure(value,size)));
    for(const run of value.match(/[ -~]+|[^ -~]+/gu)||[]){
      const use=/^[ -~]/.test(run)?small:font;
      page.drawText(run,{x,y:H-y,size,font:use,color});
      x+=use.widthOfTextAtSize(run,size);
    }
  }
  function line(x,y,end,thickness=.6,color=light){
    page.drawLine({start:{x,y:H-y},end:{x:end,y:H-y},thickness,color});
  }
  function rect(x,y,width,height,fill){
    page.drawRectangle({x,y:H-y-height,width,height,...(fill?{color:fill}:{borderColor:light,borderWidth:.7})});
  }
  function centered(value,y,size){
    text(value,(W-measure(value,size))/2,y,size,secondary);
  }
  function identity(y){
    const fields=en?['Name','Class','Student ID']:['姓名','班级','学号'];
    fields.forEach((s,i)=>{
      const x=L+i*174;
      text(s,x,y,10);
      line(x+measure(s,10)+7,y+2,x+155);
    });
  }
  function label(y,heading){
    line(L,y,R,2,ink);
    text(heading,L,y+19,11,ink,345);
    text(code,R-102,y+19,9,secondary);
  }
  function front(first){
    page=first;
    if(cover==='none')return 0;
    const full=cover!=='compact';
    label(43,(teacher?(en?'TEACHER  /  ':'教师参考卷  /  '):'')+subject);
    const lines=[];
    const titleSize=full?Math.min(21,21*span*3.8/Math.max(1,measure(title,21))):15;
    let part='';
    for(const c of title){
      if(measure(part+c,titleSize)>span){lines.push(part);part='';}
      part+=c;
    }
    lines.push(part);
    let y=full?138:89;
    for(const str of lines){text(str,L,y,titleSize);y+=full?30:20;}
    const summary=[en?rows.length+' questions':rows.length+' 题',sum(rows)+(en?' points':' 分'),
      minutes?minutes+(en?' min':' 分钟'):'',policy,
      hasSheets?(en?'Answer sheets: '+sheets.length:'答题纸 '+sheets.length+' 页'):''].filter(Boolean);
    text(summary.join('    /    '),L,y+5,11);
    identity(y+(full?67:37));
    if(!full){line(L,y+54,R,1,ink);return y+70;}
    y+=128;
    const columns=en?['Section','Questions','Points','Response']:['题型','题数','分值','作答位置'];
    const groups=[choices,written].filter(g=>g.length);
    const tableRow=values=>values.forEach((s,i)=>text(s,L+[9,170,265,350][i],y,11));
    rect(L,y-20,span,30,rgb(.92,.94,.95));tableRow(columns);
    for(const group of groups){
      y+=41;
      const key=group===choices?'choice':'written';
      const indices=sheets.flatMap((s,i)=>s.type===key?[i+1]:[]);
      const range=indices.length===1?indices[0]:indices[0]+'-'+indices.at(-1);
      tableRow([key==='choice'?'MCQ  /  '+(en?'Multiple choice':'选择题'):'FRQ  /  '+(en?'Free response':'简答题'),
        group.length,sum(group),teacher?(en?'Answer key':'参考答案'):(!hasSheets?(en?'Separate sheets':'另附答题纸'):(en?'Sheet ':'答题纸 ')+range)]);
      line(L,y+12,R);
    }
    y+=68;
    text(en?'Instructions':'作答说明',L,y,14);
    const notes=en?['Check the paper code. Write your name and class on every answer sheet.',
      choices.length?'Choose one response unless the question is marked SELECT 2.':'',
      written.length?'Label each part and show your reasoning where required.':'',
      'Follow the question numbers printed on the paper.']:
      ['核对卷号，在每张答题纸上填写姓名、班级和学号。',
       choices.length?'选择题每题选一项，标明双选的题目请选两项。':'',
       written.length?'简答题请标注小问编号，按题目要求写出必要过程。':'',
       '请按卷面题号作答，交卷时按页码整理答题纸。'];
    notes.filter(Boolean).forEach((s,i)=>text((i+1)+'.  '+s,L,y+=26,11));
    text(en?'Score':'教师评分',R-166,743,11);line(R-108,745,R);
    return 0;
  }
  function marks(index,person){
    const anchors=[[26,26],[W-26,26],[26,H-26],[W-26,H-26]];
    anchors.forEach(([x,y])=>rect(x-4,y-4,8,8,ink));
    function symbol(value,left){
      const qr=qrCode(0,'M');
      qr.addData(value);qr.make();
      const n=qr.getModuleCount(), path=[];
      for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))path.push('M'+x+' '+y+'h1v1h-1z');
      page.drawSvgPath(path.join(''),{x:left,y:H-45,scale:43/n,color:ink});
    }
    if(spec.qr||person)symbol('MP1:'+code+':'+index,R-43);
    if(person)symbol('MS1:'+person.tag,R-103);
    return anchors;
  }
  function choicePage(sheet,entry){
    const {items,columns}=sheet;
    const n=Math.ceil(items.length/columns),colWidth=span/columns;
    const pitch=Math.min(34,615/n);
    const dual=items.some(q=>q.count===2);
    text(en?'Multiple choice':'选择题',L,127,16);
    text(en?'Fill one circle per item. '+(dual?'* = SELECT 2':''):'按题号从上到下填写，每题选一项。'+(dual?'带 * 号的题目选两项。':''),L,148,10);
    items.forEach((q,i)=>{
      const x=L+Math.floor(i/n)*colWidth,y=164+i%n*pitch,cy=y+pitch/2;
      line(x,y,x+colWidth-9,i%n%5===0?1.1:.4,i%n%5===0?secondary:light);
      text(q.number+(q.count===2?' *':''),x+2,cy+4,10);
      const row={number:q.number,ref:q.ref,count:q.count,box:[x,y,colWidth-9,pitch],bubbles:[]};
      const step=Math.min(55,(colWidth-43)/q.labels.length);
      q.labels.forEach((s,k)=>{
        const cx=x+31+step*(k+.5);
        page.drawCircle({x:cx,y:H-cy,size:8,borderColor:secondary,borderWidth:.75});
        text(s,cx-measure(s,9)/2,cy+3,9);
        row.bubbles.push({label:s,center:[cx,cy],radius:8});
      });
      entry.regions.push(row);
    });
    const end=164+n*pitch;
    if(end<687){
      text(en?'Scratch work  /  Not scored':'草稿区  /  不计分',L,end+28,10,secondary);
      rect(L,end+38,span,777-end-38);
    }
  }
  function writtenPage(sheet,entry){
    for(const q of sheet.items){
      const y=111+q.start*169,h=q.slots*169-35;
      const heading=(en?'Question ':'第 ')+q.number+(en?'':' 题')+(q.continued?(en?' (continued)':'（续）'):'');
      line(L,y,R,.9,secondary);text(heading,L,y+19,13);
      text(q.points+(en?' pts':' 分'),R-56,y+19,11);
      const region={number:q.number,ref:q.ref,style:q.style,continued:q.continued,box:[L,y+28,span,h],areas:[]};
      const block=(type,top,height)=>{
        const box=[L,top,span,height];region.areas.push({type,box});
        if(type==='lines'){
          for(let i=top+22;i<=top+height;i+=22)line(L,i,R,.5);
        }else rect(...box);
      };
      const top=y+28;
      if(q.style==='combined'){
        const plot=Math.floor(h*.54);
        block('graph',top,plot);block('lines',top+plot+4,h-plot-4);
      }else if(q.style==='calculate'){
        block('work',top,h-37);text(en?'Result':'计算结果',L,top+h-6,10,secondary);
        line(L+52,top+h-4,R);region.areas.push({type:'result',box:[L+52,top+h-36,span-52,34]});
      }else block(q.style==='graph'?'graph':'lines',top,h);
      entry.regions.push(region);
    }
  }
  function pad(){
    if(!duplex||doc.getPageCount()%2===0)return;
    page=doc.addPage([W,H]);
    centered(en?'Intentionally blank / Duplex printing':'双面打印留白页，请勿作答',H/2,11);
  }
  async function finish(copies=[null]){
    if(hasSheets){
      for(const person of copies){
      pad();
      sheets.forEach((sheet,i)=>{
        page=doc.addPage([W,H]);
        const entry={index:i+1,pdfPage:doc.getPageCount(),type:sheet.type,anchors:marks(i+1,person),regions:[]};
        if(!person)manifest.pages.push(entry);
        text(title,L,57,13,ink,person?span-120:span-72);
        text(code+'     /     '+(en?'Sheet ':'答题纸 ')+(i+1)+' / '+sheets.length,L,76,10,secondary);
        identity(94);
        if(person)text(person.label,L+44,93,11,ink,109);
        if(sheet.type==='choice')choicePage(sheet,entry);else writtenPage(sheet,entry);
        line(L,795,R);text(subject,L,812,9,secondary,span-180);
        text(code+'    '+(i+1)+' / '+sheets.length,R-134,812,9,secondary);
      });
      }
      if(manifest.pages.length)await doc.attach(Buffer.from(JSON.stringify(manifest)),'response-map.json',{mimeType:'application/json'});
    }
    pad();
    return manifest;
  }
  return {front,finish};
}
