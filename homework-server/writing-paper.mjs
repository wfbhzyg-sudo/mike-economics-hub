import {embedPaperFont} from './paper-font.mjs';
import {PDFDocument,rgb} from 'pdf-lib';
import {hash} from './store.mjs';
import {drawTypedAnnotations} from './typed-annotations.mjs';

export const deskScope=(scope,run)=>scope+':desk:'+run;
export async function writingPDF(files,n,owner,questionId,evidenceKey,client){
  const pdf=await PDFDocument.create();
  for(const [i,strokes] of n.pages.entries()){
    const page=pdf.addPage([595,842]);
    page.drawText('Question '+String(questionId).replace(/[^\x20-\x7e]/g,'?')+' | Handwritten answer | Page '+(i+1),{x:25,y:818,size:10});
    for(const s of strokes){
      const color=rgb(...s.color.slice(1).match(/../g).map(v=>parseInt(v,16)/255));
      for(const [k,p] of s.points.entries()){
        const prev=s.points[Math.max(0,k-1)];
        page.drawLine({start:{x:25+prev[0]*545,y:790-prev[1]*755},end:{x:25+p[0]*545+.001,y:790-p[1]*755},thickness:Math.max(.4,s.width*545*(.5+p[2]/2)),color,opacity:s.tool==='highlight'?.35:1});
      }
    }
  }
  const labels=(n.annotations||[]).filter(a=>a.text.trim());
  if(labels.length){
    const font=await embedPaperFont(pdf,labels.map(a=>a.text),{literalDigits:true});
    drawTypedAnnotations(pdf,font,labels);
  }
  return files.upload(Buffer.from(await pdf.save()),{owner,purpose:'submission',name:'第 '+questionId+' 题手写作答.pdf',evidenceKey},client);
}

// Collect only this student's answer sheets for the submitted version and attempt.
export async function bindWriting({db,files,c,a,user,run,responses}){
  const questions=(a.rubric||[]).filter(q=>q.type==='short');
  const keys=new Map(questions.map(q=>['library-note:'+hash(user.id+':'+deskScope('assignment:'+a.id+':v'+a.version+':'+q.id,run)),q.id]));
  const notes=await db.getMany([...keys.keys()],c,'library-note');
  for(const n of notes){
    const q=keys.get(n.id);
    if(!q||n.owner!==user.id)continue;
    const ink=n.pages.some(p=>p.length)||n.annotations?.some(a=>a.text.trim());
    if(n.positionedText&&!ink&&!n.answerText){if(responses[q])responses[q].text='';continue;}
    if(!ink&&!n.answerText)continue;
    const r=responses[q]||={text:'',files:[]};
    if(n.positionedText||n.answerText)r.text=n.answerText||'';
    if(!ink)continue;
    const file=await writingPDF(files,n,user.id,q,'ink-'+hash(n.id+':'+n.revision),c);
    if(!r.files.includes(file.id))r.files.push(file.id);
  }
}
