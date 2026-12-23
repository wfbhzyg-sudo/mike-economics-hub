// Server-only teaching excerpts. Indexed against the released student handout
// (content digest + page range), Bookself chapter and interactive deck, not the keys.
import {discussion} from './economics-discussion.mjs';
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
    '2.4':['PES'],'2.5':['XED','YED'],'2.8':['price ceiling','price floor','限价','价格上限','价格下限','税负'],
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
    const locations={handout:'学生教材 · 第 '+[...new Set(source.pages)].join('–')+' 页',
      slides:'互动课件 · 第 '+source.slide+' 页',bookself:'Bookself · '+source.chapter,focus:'学习重点',definitions:'核心术语'};
    return {unit,id,title,terms,keywords,tags,locations,discussion:discussion[course]?.[id],materials(topic,resources,practice){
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
// AP charts conventionally put price on the vertical axis. In particular,
// do not improvise a slope formula while explaining a dimensionless ratio.
const elasticityChecks={
 contrast:'把斜率和弹性的式子并排写下，分别检查最后剩下哪些单位。',
 transfer:'把电影票价从元换成角，分别检查价格变化量和价格变化率有何不同。',
 recall:'遮住公式，用一句话说出分子和分母各在比较什么，再核对单位。',
 revisit:'把商品的计量单位从千克改成克，检查同一笔销量变化的百分比。',
 extend:'在同一条直线需求曲线上取两个点，比较起始价格和数量不同会怎样影响百分比。'
};
export function economicsCheck(course,plan){
 return course==='micro'&&plan?.topic==='2.3'?elasticityChecks[plan.style]:'';
}
export function conceptNote(course,snippets,message){
  if(course==='micro'&&snippets.some(s=>s.topic==='2.3')&&message.length<=65&&
    /需求价格弹性|需求弹性|\bPED\b|price elasticity of demand/i.test(message)&&/单位|量纲/.test(message)&&
    !/斜率|交叉|供给|收入|计算|举例|点弹性|中点|slope|[0-9]/i.test(message.replace(/topic\s*2\.3/i,''))){
    return '需求价格弹性（price elasticity of demand, PED）没有单位。它用需求量变动的百分比除以价格变动的百分比。计算百分比时，数量变化与原数量的单位相消，价格变化与原价格的单位也相消，所以两者的比值是纯数。';
  }
  if(course==='macro'&&snippets.some(s=>s.topic==='4.5')&&message.length<=60&&
    /名义利率|利率|持有货币的机会成本|持币机会成本|interest rate/i.test(message)&&/货币需求|\bMD\b|money demand/i.test(message)&&
    /怎么影响|如何影响|怎样影响|影响.*吗|怎么变|移动|平移|how.*affect/i.test(message)&&
    !/实际利率|real interest|债券|bond|收入|供给|举例|计算|[0-9]/i.test(message)){
    return '名义利率（nominal interest rate）是持有不生息货币的机会成本。其他条件不变时，利率越高，持有现金放弃的利息越多，货币需求量（quantity of money demanded）越少。在纵轴为名义利率、横轴为货币量的图上，利率上升时沿货币需求曲线（money demand，MD）向左上方移动，利率下降时向右下方移动。收入或物价水平变化才可能使整条 MD 曲线移动。';
  }
  if(course!=='micro'||message.length>60||/[0-9]|举例|计算|表格|给定|选项/.test(message))return '';
  if(snippets.some(s=>s.topic==='6.2')&&/负外部性|负生产外部性/.test(message)&&
     /社会成本|MSC/i.test(message)&&/读|画|怎么看/.test(message)&&!/消费|补贴|征税|矫正/.test(message)){
    return '以生产造成污染、消费没有外部性为例。边际社会成本 MSC 等于边际私人成本 MPC 加上边际外部成本 MEC，两条成本曲线的垂直距离就是 MEC。需求曲线代表边际社会收益 MSB。\n\n先找需求与 MPC 的交点，读出市场产量；再找需求与 MSC 的交点，读出社会最优产量。市场多生产的这段数量上，MSC 高于 MSB，两者之间的面积才是无谓损失（deadweight loss）。';
  }
  if(snippets.some(s=>['3.2','3.6'].includes(s.topic))&&/短期|完全竞争/.test(message)&&
     /停产/.test(message)&&/亏损|ATC|平均总成本/i.test(message)&&!/垄断|退出|长期|沉没/.test(message)){
    return '完全竞争企业短期亏损不一定停产。价格 P 低于平均总成本（ATC）说明亏损，是否停产要比较价格与最低平均可变成本（min AVC）。\n\nP 高于 min AVC 时，生产能覆盖全部可变成本并分担部分固定成本。P 等于 min AVC 时，生产与停产的亏损相同。P 低于 min AVC 时，生产收入连可变成本也无法覆盖，应当停产。';
  }
  if(!snippets.some(s=>s.topic==='1.4'))return '';
  if(!/比较优势/.test(message)||!/绝对优势/.test(message)||!/区[别分]|不同|差别/.test(message))return '';
  if(/[0-9]|举例|例子|计算|表格|为什么|证明|图|给定|分析/.test(message))return '';
  return '绝对优势（absolute advantage）看生产效率，同样投入下能生产更多的一方有绝对优势。比较优势（comparative advantage）看生产一单位该商品的机会成本，放弃另一种商品较少的一方有比较优势。即使一方两种商品都生产得更多，也要分别比较机会成本。若双方机会成本相同，双方都没有严格的比较优势。';
}
