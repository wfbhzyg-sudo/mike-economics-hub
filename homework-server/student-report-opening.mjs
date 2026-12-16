import {topicEvidence,topicPraise,topicPractice} from './report-topic-coaching.mjs';
import {subjectInfo} from '../homework/subject-catalog.js';
import {workCounts,canMakeUp,mockDelta,recoveryLift} from './report-highlights.mjs';

// Describe the kind of work the student did. Never infer motivation, attention
// or a particular misconception from a score.
const coaching={
  '原理与模型':['孩子对课上讲的基本原理掌握得不错。','碰到具体的例子，孩子有时还拿不准该用哪个原理。','挑道做错的题，先用自己的话说说题里发生了什么，再解释为什么能用这个原理。'],
  '解读':['孩子读题、理解题意这方面做得挺好。','从题目里找出有用的线索，对孩子来说还有点难。','下次读完题，先圈出发生变化的地方，再用自己的话说说题目到底在问什么，最后再看选项。'],
  '分析推演':['孩子能顺着题里的条件，把事情的前因后果理清楚。','遇到要解释前因后果的题，孩子还容易卡住。','找道做错的题，试着把“什么变了、为什么会变、接着会怎样”连起来讲一遍。哪里讲不通，就回去看哪一步。'],
  '绘图':['用图来回答问题是孩子的强项。','需要自己画图的题，孩子做起来还有些吃力。','找道做过的画图题，盖住答案，先标好横轴和纵轴，再画出变化前后的图，边画边讲哪里变了、为什么变。'],
  '知识与理解':['孩子对学过的经济学概念理解得不错。','有些经济学概念，孩子用起来还不太熟。','从错题里挑个容易混淆的概念，用生活里的例子讲给家里人听，再回头做原题。'],
  '分析与解读':['读懂材料、分析经济现象是孩子做得比较好的地方。','遇到需要结合材料解释原因的题，孩子还不太有把握。','先从材料里找出能支持答案的那句话，再接着写“这会导致什么，为什么”。'],
  '评价与权衡':['需要比较不同做法、作出判断的题，孩子答得不错。','碰到要权衡利弊的题，孩子还需要多练练。','选个学过的例子，分别说说谁会受益、谁会吃亏，最后讲清楚自己更看重哪一点。'],
  '概念应用':['把心理学概念用到具体情境里，孩子做得挺好。','给出一段情境让孩子判断用哪个概念时，还容易出错。','选道情境题，先圈出人物的行为，再解释这个行为为什么符合所选概念。'],
  '研究方法与设计':['分析心理学研究怎么做的这类题，孩子答得不错。','读懂一项研究是怎么做的，对孩子来说还有点难。','找道研究题，试着讲清楚研究者想知道什么、比较了什么、最后又记录了什么。'],
  '数据解读':['从图表里看出研究结果是孩子的强项。','从图表里读出研究结果，孩子还需要多练。','拿一道做过的图表题，先说清楚图里在比较什么，再指着图解释自己的结论。'],
  '论证':['用证据来说明自己的观点，孩子做得挺好。','要用证据把观点讲清楚，孩子还有些吃力。','选一道写过的题，先写下自己的看法，再从材料里找出证据，补上它为什么能支持这个看法。']
};
const start='先挑一道刚学过的基础题，让孩子边做边讲。哪一步说不下去了，就从那里开始一起看。';
const retry='挑一道做错的题，先盖住答案重做，再对照原来的做法，找出从哪一步开始想岔了。隔天换道类似的题试试。';

function observations(c,report){
  const {submitted,total,late,missing}=workCounts(c);
  const evidence=c.evidence||{};
  const {strong,unresolved,waiting,corrected,improved}=topicEvidence(c);
  const axes=(evidence.axes||[]).filter(a=>a.band&&a.count>=2&&Number.isFinite(a.value))
    .map(a=>({...a,words:coaching[subjectInfo(c.course)?.skills[a.skill-1]?.name]}))
    .filter(a=>a.words).sort((a,b)=>a.value-b.value);
  const best=axes.at(-1),weak=axes[0];
  const mock=report.includeMock!==false&&c.mockHistory?.some(m=>Number.isFinite(m.rate));
  const grade=Number.isFinite(c.average);
  const name=subjectInfo(c.course)?.short||'这门课';
  const subject=/[0-9０-９%％]/.test(name)?'这门课':name;
  let praise,focus;
  const good=(priority,text)=>({priority,text,subject});
  const next=(priority,text,plan)=>({priority,text,plan,subject});

  if(improved)
    praise=good(12,'“'+improved.name+'”这部分，孩子最近这次比上次答得好多了。');
  else if(corrected)
    praise=good(11,'“'+corrected.name+'”这部分，孩子已经把原来做错的题改过来了。');
  else if(strong)
    praise=good(10,topicPraise(c,strong));
  else if(evidence.transferCount>=3&&evidence.transfer>=80)
    praise=good(9,'孩子改过错题以后，碰到类似的新题也能做对，这点很可贵。');
  else if(best?.band>=4)praise=good(8+best.value/1000,best.words[0]);
  else if(c.verified>0||recoveryLift(c)>0)
    praise=good(7,'孩子能把之前没做对的题改过来，这一点值得肯定。');
  else if(c.trend>=5)praise=good(6,'最近的练习比前段时间做得更好了，孩子的进步看得出来。');
  else if(mock&&mockDelta(c)>0)praise=good(5,'跟刚开始做模考时比，孩子最近这次做得更好了。');
  else if(grade&&c.average>=80)praise=good(4,'从做过的题来看，孩子对这部分内容掌握得挺扎实。');
  else if(total&&submitted===total&&!late)praise=good(3,'孩子把该交的作业都按时交了，这个习惯值得保持。');
  else if(mock)praise=good(2,'孩子已经做完了模考，接下来复习就有了方向。');
  else if(submitted)praise=good(1,'孩子已经交了练习，接下来正好可以顺着做过的题往下学。');

  if(unresolved){
    const {lead,plan}=topicPractice(c,unresolved);
    focus=next(10,lead,plan);
  }else if(waiting){
    focus=next(9,'“'+waiting.name+'”的订正已经交了，还在等老师核对。','现在可以先把当时最拿不准的地方记下来，等反馈回来，再看看自己的想法和老师的讲解差在哪儿。');
  }else if(improved){
    focus=next(6,'可以趁现在让孩子讲讲，上次卡在哪里，这次是怎么想通的。',improved.exercise||'隔几天再找道类似的题，看看孩子能不能自己讲明白。');
  }else if(corrected){
    const transfer=c.course==='macro'&&corrected.id==='4.4'
      ?'假如银行这次决定多留些钱，能贷出去的钱会怎样变？让孩子接着说说，这对下一家银行又有什么影响。'
      :corrected.exercise||'找一道条件稍有不同的题，让孩子先说说哪里变了，再独立做一遍。';
    focus=next(6,'接下来可以换个问法。',transfer);
  }else if(weak?.band<=3){
    focus=next(10-weak.band,weak.words[1],weak.words[2]);
  }else if(c.pending>0){
    focus=next(5,'还有些错题没改完，放久了就很难想起当时是怎么想的。',retry);
  }else if(c.trend<=-5){
    focus=next(4,'最近做题没有前段时间那么顺了。','把最近做错的题放在一起看看，有没有几道题卡在同一个地方。先把这个地方弄懂，再换道题试试。');
  }else if(mock&&mockDelta(c)<0){
    focus=next(4,'最近这次模考，孩子做起来没有刚开始时那么顺。','把模考里没把握的题挑出来，不看时间再做一遍。还是做不出的，再带着具体问题来问老师。');
  }else if(grade&&c.average<60){
    focus=next(3,'从练习看，这部分内容学起来还有些吃力。',start);
  }else if((grade&&c.average<80)||(mock&&c.mockHistory[0].rate<80)){
    focus=next(2,'有些题孩子还没完全弄懂。',retry);
  }
  if(!focus&&strong&&strong.exercise)focus=next(1,'可以换个问法，看看孩子能不能把道理讲清楚。',strong.exercise);
  if(missing.length){
    const open=missing.some(x=>canMakeUp(x.assignment,report.at));
    const todo=open?'有作业还没交，趁现在还可以补交，先把它补上。':'有作业过了截止时间还没收到，建议和老师核对一下，看看能不能补做。';
    focus=focus?.priority>=6?next(12,focus.text,focus.plan+'另外，'+todo):next(12,todo,'');
  }
  // Anchors must refer to the selected observation, not an unrelated chapter.
  if(praise)praise.topic=(improved||corrected||strong)?.name;
  if(focus){
    const t=unresolved||waiting||improved||corrected;
    if(t&&focus.text.includes(t.name))focus.topic=t.name;
  }
  // Offer a second independent observation when it helps distinguish similar skill profiles.
  const context=[];
  if(c.verified>0&&!corrected)context.push('有错题已经订正通过');
  if(evidence.transferCount>=3&&evidence.transfer>=80)context.push('订正后遇到考查同项技能的新题也能答对');
  if(mock&&mockDelta(c)>0)context.push('最近一次自主模考比最初做得好');
  if(c.trend>=5)context.push('最近的作业和考试整体比前段时间有进步');
  if(submitted>=3&&submitted===total&&!late)context.push('已开放的线上作业都按时交了');
  return {praise,focus,subject,grade,mock,submitted,context};
}

// One comment for the whole report. Choose a concrete strength and a single
// next step, naming the subject when the two come from different courses.
export function openingPlan(report){
  const rows=report.courses.map(c=>observations(c,report));
  const pick=key=>rows.map(r=>r[key]).filter(Boolean).sort((a,b)=>b.priority-a.priority)[0];
  const best=pick('praise'),focus=pick('focus');
  const intro=item=>rows.length>1&&item?.subject?item.subject+'方面，':'';
  const praise=best?intro(best)+best.text:'';
  const transition=!focus||best?.subject===focus.subject?'':best&&focus.subject?'再看'+focus.subject+'，':intro(focus);
  const attention=focus?transition+focus.text:'';
  let practice=focus?.plan||'';
  if(!focus){
    if(rows.some(r=>r.grade||r.mock))practice='接下来可以挑一道做对的题，试着讲给别人听。再把题里的条件改一改，看看原来的答案还成不成立。';
    else if(rows.some(r=>r.submitted))practice='等老师批完，先把做的时候拿不准的题找出来，看看当时的想法和老师的讲解差在哪儿。';
  }
  if(!best&&!focus)return {text:'目前能看到的练习还不多，孩子擅长什么、哪里需要帮忙，还得再看看。'+start,brief:null};
  const anchors=[best?.topic,focus?.topic];
  if(rows.length>1)anchors.push(best?.subject,focus?.subject);
  const brief={strength:praise,attention,practice,anchors:[...new Set(anchors.filter(Boolean))]};
  if(rows.length===1&&rows[0].context.length)brief.context=rows[0].context.slice(0,2);
  return {text:praise+attention+practice,brief};
}

export function stageOpening(report){
  return openingPlan(report).text;
}

// Reports may reopen a cached comment created before the wording changed.
export function publicOpening(text) {
  const tool = String.raw`(?:deep[\s-]*seek|深度求索|人工智[能慧]|大语言模型|语言模型|(?:生成式)?(?:[AaＡａ][.．\s]*[IiＩｉ])(?![a-zA-Zａ-ｚＡ-Ｚ])|artificial intelligence|ChatGPT)`;
  const provider = new RegExp('(?<![a-zA-Zａ-ｚＡ-Ｚ])'+tool,'i');
  if (!text || !provider.test(text)) return text;
  const attribution = new RegExp(String.raw`^\s*(?:根据\s*)?${tool}\s*(?:的)?(?:辅助分析|分析认为|分析|建议|评语|认为|提示)?\s*(?:[：:，,]\s*|(?=你|先|可以|从|试着|继续))`,'i');
  return (text.match(/[^。！？!?\n]+[。！？!?]*|\n+/gu) || [])
    .map(sentence => sentence.replace(attribution, ''))
    .filter(sentence => !provider.test(sentence))
    .join('').trim().replace(/^[。！？!?\s]+/u,'');
}
