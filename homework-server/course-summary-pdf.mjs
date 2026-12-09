import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';

let active=0;
const pending=[];
function run(job){
  active++;
  const worker=new Worker(new URL(import.meta.url),{workerData:job.data});
  let bytes;
  worker.once('message',data=>{bytes=data;});
  worker.once('error',job.reject);
  worker.once('exit',code=>{
    if(code===0&&bytes)job.resolve(Buffer.from(bytes));else job.reject(Error('报告生成失败，请重试'));
    active--;if(pending.length)run(pending.shift());
  });
}
export function summaryPdf(room,students,format='pdf'){
  if(pending.length>=3)throw Object.assign(Error('报告生成中，请稍后重试'),{status:429});
  return new Promise((resolve,reject)=>{
    const job={data:{room,students,format},resolve,reject};
    if(active)pending.push(job);else run(job);
  });
}
if(!isMainThread&&workerData?.format){
  const {PDFDocument,rgb}=await import('pdf-lib');
  const {embedPaperFont}=await import('./paper-font.mjs');
  const {room,students}=workerData,doc=await PDFDocument.create();
  const groups=(students.length?students:[{name:'暂无在册学生',rows:[]}]).map(student=>{
    const lines=[{text:student.name,size:20},{text:room.name+' · '+room.term,size:13}];
    for(const row of student.rows){
      lines.push({text:row.courseName+' · '+row.className,size:14},{text:row.teacherName+'　'+row.publishedAt.slice(0,10)+'　'+(row.period==='4w'?'近四周':'教学班全期'),size:10},
        {text:'已出分 '+row.graded+' 份　均分 '+(row.average==null?'暂无':row.average+'%'),size:12});
      if(row.comment)lines.push({text:row.comment,size:12});
    }
    if(!student.rows.length)lines.push({text:'暂无任课教师发布的分科摘要',size:12});
    return lines;
  });
  if(workerData.format==='png'){
    const {createCanvas,GlobalFonts}=await import('@napi-rs/canvas');
    const {fileURLToPath}=await import('node:url');
    GlobalFonts.registerFromPath(fileURLToPath(new URL('./fonts/NotoSansSC-Regular.ttf',import.meta.url)),'CourseReport');
    const measure=createCanvas(1,1).getContext('2d'),lines=[];
    for(const {text,size} of groups[0]){
      const px=size*2;measure.font=px+'px CourseReport';let line='',width=0;
      for(const ch of text.replace(/\r/g,'')){
        const w=measure.measureText(ch).width;
        if(ch==='\n'||width+w>1000){lines.push({line,px});line='';width=0;}
        if(ch!=='\n'){line+=ch;width+=w;}
      }
      lines.push({line,px});
    }
    const height=100+lines.reduce((n,l)=>n+l.px*1.65,0);
    if(height>16000)throw Error('单人报告过长，请下载 PDF');
    const canvas=createCanvas(1120,Math.ceil(height)),ctx=canvas.getContext('2d');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,1120,height);ctx.fillStyle='#183149';let y=45;
    for(const {line,px} of lines){ctx.font=px+'px CourseReport';y+=px*1.65;ctx.fillText(line,60,y);}
    parentPort.postMessage(await canvas.encode('png'));
  }else{
  const font=await embedPaperFont(doc,groups.flat().map(l=>l.text));
  for(const lines of groups){
    let page=doc.addPage([595,842]),y=786;
    for(const {text,size} of lines){
      const lineHeight=size*1.6;
      let line='',width=0;
      function draw(){
        if(y<54){page=doc.addPage([595,842]);y=786;}
        if(line)page.drawText(line,{x:46,y,size,font,color:rgb(.09,.16,.24)});
        y-=lineHeight;line='';width=0;
      }
      for(const ch of text.replace(/\r/g,'')){
        if(ch==='\n'){draw();continue;}
        const added=font.widthOfTextAtSize(ch,size);
        if(width+added>500&&line)draw();
        line+=ch;width+=added;
      }
      if(line)draw();y-=5;
    }
  }
  const bytes=await doc.save();parentPort.postMessage(bytes,[bytes.buffer]);
  }
}
