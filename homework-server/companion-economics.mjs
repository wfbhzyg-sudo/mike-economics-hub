// Server-only teaching excerpts. Indexed against the released student handout
// (content digest + page range), Bookself chapter and interactive deck, not the keys.
import readings from './economics-readings.json' with {type:'json'};
import {topicLesson} from './lesson-content.mjs';

const aliases={
  macro:{
    '2.1':['GDP'], '2.4':['CPI','通货膨胀','通胀','inflation'], '3.1':['AD'], '3.2':['MPC','MPS','乘数','multiplier'],
    '3.8':['fiscal policy','财政政策'],'4.1':['债券','bond price','bond prices','bond yield'],
    '4.5':['MD','MS','货币需求','money demand','money supply','货币市场'],
    '4.6':['monetary policy','货币政策'], '4.7':['loanable funds','可贷资金'],
    '5.2':['SRPC','LRPC'],'6.3':['forex']
  },
  micro:{
    '1.3':['PPC','PPF'],'2.3':['PED','弹性和斜率','需求弹性','elastic','total revenue'],
    '2.4':['PES'],'2.5':['XED','YED'],'2.8':['price ceiling','price floor','税负'],
    '3.2':['ATC','AVC','AFC','边际成本'],'3.6':['停产','shut down','shutdown'],
    '4.5':['payoff matrix','博弈论','Nash equilibrium'],'5.3':['MRP','MRC'],'6.2':['负外部性','正外部性','社会成本']
  }
};

export function economicsTopics(course){
  const {topics,book}=readings[course];
  return Object.entries(topics).map(([id,source])=>{
    const unit=course+'-unit-'+id.split('.')[0];
    const lesson=topicLesson(unit,{id});
    const terms=lesson.terms.map(([en,zh,definition])=>({en,zh,definition}));
    // Use only concept labels from the self-check metadata. Never index items,
    // worked solutions, example explanations, mechanism chains or scoring rules.
    const tags=lesson.examples.flatMap(e=>[e.term,e.translation]).filter(Boolean);
    const title=lesson.titleZh.split(/[：:]/)[0];
    const keywords=[lesson.titleEn,title,...(aliases[course][id]||[])];
    return {unit,id,title,terms,keywords,tags,materials(topic,resources,practice){
      const data={};
      const available=kind=>resources.filter(r=>r.kind===kind&&r.audience==='class'&&(!r.topicId||r.topicId===id));
      const textbook=available('textbook').some(r=>['course-file-'+book,'unit2-file-'+book].includes(r.fileId));
      if(textbook&&topic.textbook?.length===2&&source.pages.every((p,i)=>p===topic.textbook[i]))
        data.handout=source.summary;
      const key='ap-'+course+'economics';
      if(textbook&&(topic.chapterKey?topic.chapterKey===key+':'+source.chapter:topic.bookself==='/enter/bookself?book='+key+'&chapter='+source.chapter))
        data.bookself=practice?source.reading.split(/(?<=\.)\s/)[0]:source.reading;
      if(available('slides').length)data.slides=source.teaching;
      // Current exercises get only a concept-level reference, never a walkthrough.
      if(!practice)data.focus=lesson.conceptZh;
      else data.focus=lesson.terms[0][2];
      return data;
    }};
  });
}

// Short reviewed explanations for common misconceptions, subject to the same exercise review.
export function conceptNote(course,snippets,message){
  if(course==='macro'&&snippets.some(s=>s.topic==='4.5')&&message.length<=60&&
    /名义利率|利率|interest rate/i.test(message)&&/货币需求|\bMD\b|money demand/i.test(message)&&
    /怎么影响|如何影响|怎样影响|影响.*吗|怎么变|how.*affect/i.test(message)&&
    !/实际利率|real interest|债券|bond|收入|供给|举例|计算|[0-9]/i.test(message)){
    return '名义利率（nominal interest rate）是持有不生息货币的机会成本。其他条件不变时，利率越高，持有现金放弃的利息越多，货币需求量（quantity of money demanded）越少。这是沿货币需求曲线（money demand，MD）移动。收入或物价水平变化才可能使整条 MD 曲线移动。';
  }
  if(course!=='micro'||!snippets.some(s=>s.topic==='1.4')||message.length>60)return '';
  if(!/比较优势/.test(message)||!/绝对优势/.test(message)||!/区[别分]|不同|差别/.test(message))return '';
  if(/[0-9]|举例|例子|计算|表格|为什么|证明|图|给定|分析/.test(message))return '';
  return '绝对优势（absolute advantage）看生产效率，同样投入下能生产更多的一方有绝对优势。比较优势（comparative advantage）看生产一单位该商品的机会成本，放弃另一种商品较少的一方有比较优势。即使一方两种商品都生产得更多，也要分别比较机会成本。若双方机会成本相同，双方都没有严格的比较优势。';
}
