import {Readable} from 'node:stream';
import sharp from 'sharp';
import {createLibrary} from '../../homework-server/library.mjs';
import {questionPaperPDF} from '../../homework-server/question-paper.mjs';

export const unit={id:'micro-unit-2',title:'Unit 2',topics:[{id:'2.1',title:'Demand'}],type:'library-unit',owner:'test-teacher'};
export const teacher={role:'teacher',id:unit.owner};
export const sample=Array.from({length:22},(_,i)=>({
  id:'test-q-'+i,unitId:unit.id,number:i+1,topic:'2.1',skill:'2.A',version:2,status:'ready',
  questionImages:['image-'+i],searchText:'SearchOnlyText',
  ...(i<16?{type:'choice',answer:'B',optionLabels:[...'ABCDE'.slice(0,2+i%4)],maxPoints:1}:
  {type:'short',maxPoints:i-15,criteria:'PrivateRubric',scoringPoints:[{id:'1',criterion:'PrivateMark',maxPoints:i-15}]})
}));
Object.assign(sample[3],{answer:'AC',multiSelect:true,correctAnswers:['A','C'],surfaceVerified:true,reviewedBy:'test'});
export const request=(format='student',qs=sample)=>({
  title:'综合练习',questionIds:qs.map(q=>q.id),versions:qs.map(q=>q.version),print:{format,cover:'compact'}
});
export async function printFixture(payload,{user=teacher,questions=sample,inspect=()=>{},read}={}){
  let output;
  const db={get:async()=>unit,getMany:async()=>questions};
  const library=createLibrary({db,sendQuestionPaper:async(req,res,user,key,paper,rows,answerKey)=>{
    inspect({paper,rows,answerKey});
    const readAttachment=read|| (async id=>{
      const i=Number(id.split('-')[1]);
      const caption=i<16?'Sample item '+(i+1)+'    /    '+sample[i].optionLabels.join('     '):'Sample written response '+(i-15);
      const bytes=await sharp(Buffer.from('<svg width="1100" height="160"><text x="30" y="78" font-size="31">'+caption+'</text></svg>')).png().toBuffer();
      return {bytes,mime:'image/png'};
    });
    output=await questionPaperPDF({paper,questions:rows,answerKey,readAttachment});
  }});
  const path='library/print-pdf',req=Object.assign(Readable.from([Buffer.from(JSON.stringify(payload))]),{url:'/api/homework/'+path});
  await library.handle({req,res:{},route:path.split('/'),method:'POST',user});
  return output;
}
