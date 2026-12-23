import {topicUnitNumber} from '../homework/subject-catalog.js';
import {lessonFocus} from '../homework/lesson-focus.js';
import {igcseLessonFocus} from '../homework/igcse-lesson-focus.js';
import {psychLessonFocus} from '../homework/psych-lesson-focus.js';
import {chemLessonFocus} from '../homework/chem-lesson-focus.js';
import {apesLessonFocus} from '../homework/apes-lesson-focus.js';

// These are practice prompts, never assertions about the student's mistake.
// Only the course catalog supplies names. No assignment titles or student answers.
const practice={
  'micro:1.3':['生产可能性曲线','把资源闲置和技术进步分别画出来，说说什么时候是点在动，什么时候是整条线在动。'],
  'micro:1.4':['比较优势','让孩子举个分工的例子，讲清楚各自放弃了什么，再决定谁更适合做哪件事。'],
  'micro:1.5':['沉没成本','想想买了电影票却不想去看时，哪些钱已经拿不回来，哪些时间还可以省下来。'],
  'micro:1.6':['边际分析','试着拿买饮料举例，讲清楚再买一杯能多得到什么，又得多花什么。'],
  'micro:2.1':['需求曲线','把奶茶降价和零花钱增加分别画出来，说说哪种情况要移动整条需求曲线。'],
  'micro:2.2':['供给曲线','拿面包店举例，分别画出面包涨价和面粉涨价时，店家愿意卖多少面包。'],
  'micro:2.3':['需求价格弹性','想想商店降价后，销量要怎么变，总收入才会上升。试着举个反例。'],
  'micro:2.6':['市场均衡与剩余','在供求图上找出成交价，再用不同颜色涂出买家和卖家各自得到的好处。'],
  'micro:2.7':['市场均衡的变化','先只改变需求，画出新均衡，再把供给的变化加进去，看看哪些结论还能确定。'],
  'micro:2.8':['政府干预市场','在供求图上加一条价格上限，看它放在均衡价的上方和下方时，结果有什么不同。'],
  'micro:3.2':['短期生产成本','先画出边际成本和平均成本，再解释为什么边际成本低于平均成本时，平均成本还会下降。'],
  'micro:3.4':['会计利润和经济利润','拿自己开店举例，算完房租和进货成本，再想想放弃的工资该算在哪里。'],
  'micro:3.5':['利润最大化','多生产一件商品时，把多赚的钱和多花的钱放在一起比，再判断要不要继续生产。'],
  'micro:3.6':['企业停产与退出','拿一家暂时亏损的店举例，分别列出开门和关门时要付的钱，再决定今天要不要营业。'],
  'micro:3.7':['完全竞争','把市场和单个厂商的图并排画，先看市场价格怎么变，再看厂商会怎样调整产量。'],
  'micro:4.2':['垄断市场','先在图上找出企业想生产的数量，再回到需求曲线上找售价，把这两步讲清楚。'],
  'micro:4.4':['垄断竞争','先画出企业盈利时的情形，再想想新店加入后，老店面对的需求会怎么变。'],
  'micro:4.5':['博弈论','先固定对方的选择，圈出自己最划算的做法，再换到对方的角度看，找出双方都不想改主意的位置。'],
  'micro:6.2':['外部性','拿工厂排污举例，把工厂自己承担的成本和周围居民承担的成本分别画在图上。'],
  'macro:2.1':['国内生产总值','拿新车、二手车和卖车服务举例，说说哪些算进当年的生产，为什么。'],
  'macro:2.3':['就业和失业','可以问孩子，假如有人一直没找到工作，后来干脆不找了，他还算失业吗？再让孩子讲讲这会怎样影响失业率。'],
  'macro:2.4':['物价与通胀','试着用同一篮商品比较前后两年的花费，再说说物价涨得慢了和物价下降有什么不同。'],
  'macro:2.6':['名义和实际产出','把价格固定在原来的水平，再算一次产出，看看增长有多少来自产量变化。'],
  'macro:3.1':['总需求','假设家庭打算少花钱，先想想哪项支出会变，再把这个变化画在图上。'],
  'macro:3.2':['乘数效应','从政府购买增加开始，顺着谁收到钱、又花出去多少，往下讲几轮。'],
  'macro:3.3':['短期总供给','假设油价上涨，先说说企业成本受什么影响，再画出短期总供给的变化。'],
  'macro:3.5':['总供求与产出缺口','在图上标出实际产出和充分就业时的产出，再讲清楚两者之间的距离意味着什么。'],
  'macro:3.8':['财政政策','假设经济不景气，分别想想政府增加支出和减税会怎样影响家庭消费和总需求。'],
  'macro:4.1':['债券价格与利率','假设新发行的债券利息更高，想想老债券要卖得出去，价格会怎样调整。'],
  'macro:4.2':['名义利率和实际利率','用银行存款举例，想想拿到利息后，物价也涨了，能买到的东西究竟多了还是少了。'],
  'macro:4.3':['货币与货币供应量','拿现金、活期存款和信用卡举例，讲清楚哪些是已有的钱，哪些只是借钱的方式。'],
  'macro:4.4':['银行怎样创造存款','拿一笔存款举例，让孩子画出银行的账，讲讲哪些钱得留下，哪些可以贷出去。贷款又存进另一家银行后，会发生什么？'],
  'macro:4.5':['货币市场','假设大家都想多留些现金，先画出货币需求怎么变，再解释货币供给不变时利率为什么会跟着变。'],
  'macro:4.6':['货币政策','把准备金充足和有限的情况分开，分别说说央行想降低利率时会怎么做。'],
  'macro:4.7':['可贷资金市场','假设家庭愿意多储蓄，画出可贷资金市场的变化，再讲讲企业借钱的成本会怎么变。'],
  'macro:5.2':['菲利普斯曲线','把总需求变化和生产成本变化分别画出来，看看通胀和失业在这两种情形下怎样变化。'],
  'macro:5.5':['挤出效应','从政府借款增加讲起，顺着利率变化，讲到企业为什么可能减少投资。'],
  'macro:6.3':['外汇市场','拿出国旅行换钱举例，先说清楚卖出哪种货币、买进哪种货币，再动笔画图。'],
  'macro:6.5':['汇率与净出口','假设本币升值，用外国买家的钱算一遍本国产品的价格，再想想出口会受到什么影响。']
};
const equivalents={
  'macro:1.3':'micro:1.4','macro:1.4':'micro:2.1','macro:1.5':'micro:2.2','macro:1.6':'micro:2.7',
  'igcse-0455:1.4':'micro:1.3','igcse-0455:2.2':'micro:2.1','igcse-0455:2.3':'micro:2.2',
  'igcse-0455:2.6':'micro:2.3'
};

function describeTopic(course,t){
  const key=course+':'+t.id;
  const lesson=course==='igcse-0455'?igcseLessonFocus['igcse:'+t.id]:(lessonFocus[key]||psychLessonFocus[key]||chemLessonFocus[key]||apesLessonFocus[key]);
  const [label,exercise]=practice[equivalents[key]||key]||[];
  const name=label||lesson?.titleZh?.split(/[：:（(]/)[0].trim();
  if(!name||/[0-9０-９%％]/.test(name))return null;
  return {...t,name,exercise,rate:t.earned/t.possible};
}

export function topicEvidence(c){
  const topics=(c.chapters?.topics||[]).filter(t=>typeof t.id==='string'&&t.count>=3&&t.possible>0&&Number.isFinite(t.earned)&&t.unit===c.course+'-unit-'+topicUnitNumber(t.id,c.course))
    .map(t=>describeTopic(c.course,t)).filter(Boolean);
  const improved=topics.find(t=>t.change==='improved');
  const strong=topics.filter(t=>t.rate>=.8&&t.change!=='revisit').sort((a,b)=>b.rate-a.rate||b.count-a.count)[0];
  const weak=topics.filter(t=>t.rate<.8).sort((a,b)=>a.rate-b.rate||b.count-a.count);
  const unresolved=topics.find(t=>t.change==='revisit'&&t.open>0)||weak.find(t=>t.open>0&&t.change!=='improved');
  const waiting=weak.find(t=>!t.open&&t.waiting>0);
  const corrected=weak.find(t=>!t.open&&!t.waiting&&t.passed>0);
  return {strong,unresolved,waiting,corrected,improved};
}

// A course-wide skill does not prove the same performance in every chapter.
// Check individual rubric points and collapse repeated points on one question.
export function topicSkill(c,t,success){
  if(!t)return '';
  const axes=c.evidence?.axes||[];
  const rows=[];
  for(const a of axes){
    const items=new Map();
    for(const r of a.references||[]){
      if(r.lessonReference?.unit!==t.unit||r.lessonReference.topic!==t.id)continue;
      if(!r.questionId||!r.submissionId||!Number.isFinite(r.pointScore)||!(r.pointMax>0))continue;
      const key=JSON.stringify([r.submissionId,r.questionId]);
      items.set(key,items.get(key)!==false&&r.pointScore>=r.pointMax);
    }
    const hits=[...items.values()].filter(ok=>ok===success).length;
    if(hits>=2&&hits/items.size>=.6)rows.push({skill:a.skill,hits});
  }
  return rows.sort((a,b)=>b.hits-a.hits)[0]?.skill;
}

export function topicPraise(c,strong){
  const name=strong.name;
  if(['micro','macro'].includes(c.course)){
    const strengths={
      1:'学到“'+name+'”时，孩子对里面的基本原理理解得不错。',
      2:'做“'+name+'”这部分练习时，孩子能读懂题目给的线索。',
      3:'在“'+name+'”这部分，孩子能把前因后果理清楚。',
      4:'从“'+name+'”的练习看，孩子很会用图来回答问题。'
    };
    const skill=topicSkill(c,strong,true);
    if(skill===4&&c.course==='macro'){
      const drawing={
        '3.1':'画总需求曲线，孩子挺有把握。',
        '4.5':'货币市场的图，孩子画得挺好。',
        '4.7':'可贷资金市场的题，孩子能用图把自己的想法表达出来。'
      };
      if(drawing[strong.id])return drawing[strong.id];
    }
    const text=strengths[skill];
    if(text)return text;
  }
  return '“'+name+'”这部分，孩子头一遍做就答得挺好。';
}

export function topicPractice(c,t){
  const skill=['micro','macro'].includes(c.course)&&topicSkill(c,t,false);
  const reasoning={
    'macro:2.3':'做失业率的题时，孩子还不太能说清就业情况变了，统计结果会怎么变。',
    'macro:4.4':'讲到银行怎样创造存款，孩子还不太容易把前因后果串起来。',
    'macro:4.5':'货币市场的题，还需要练习把图上的变化用自己的话讲明白。',
    'micro:4.2':'碰到垄断企业的题，孩子还需要练一练怎样把定价和产量之间的关系讲清楚。',
    'micro:4.5':'分析企业怎样互相影响时，孩子还需要练练怎么把自己的判断讲清楚。'
  };
  const lead={
    1:'换到“'+t.name+'”，孩子有时还拿不准该用哪个原理。',
    2:'做“'+t.name+'”的题时，从题目里找出关键线索还需要练练。',
    3:reasoning[c.course+':'+t.id]||'讲到“'+t.name+'”时，要把前因后果串起来还有些难。',
    4:'碰到“'+t.name+'”的画图题，孩子还有些地方没画对。'
  }[skill]||'“'+t.name+'”这部分还有错题，值得回头看看。';
  const plan=t.exercise||({
    1:'找道做过的题，先说说它考的是哪个原理，再解释题里哪句话给了提示。',
    2:'试着先把题目里的条件圈出来，用自己的话讲清楚题目问什么，再动笔。',
    3:'先把答案盖住，试着把“什么变了、为什么会变、接着会怎样”连起来讲一遍。',
    4:'盖住答案重新画一遍，边画边讲每条线代表什么，最后再对照原图找差别。'
  }[skill]||'挑一道当时拿不准的题，让孩子先说说当时是怎么想的，再对照答案找出从哪一步开始想岔了。');
  return {lead:t.change==='revisit'?'“'+t.name+'”上次做得不错，这次又碰到了难题。':lead,plan};
}
