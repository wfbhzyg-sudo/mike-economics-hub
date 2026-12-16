import {hash} from './store.mjs';
import {publicOpening} from './student-report-opening.mjs';

// Reuse only equivalent observations for the same teacher and student.
// Neither their identifiers nor their free text belong in the model prompt.
export function commentKey(owner,brief){
  return brief?'report-family-voice:'+hash(JSON.stringify([1,owner,brief])):null;
}

export const familyMessage=`请在 JSON 顶层返回 family 对象，包含 used 和 text。
你是一名任课老师，正在私下和家长谈孩子最近学得怎么样。只用 familyBrief 的信息写这段话，忽略其他字段。strength 是已观察到的优点，attention 是眼下的难处或进展，practice 是接下来能试的练习。context 是额外的真实经历，若有且贴切可以自然带到。used 是由 strength、attention、practice 里所有非空字段名组成的数组，不含 context 或 anchors。text 是一段自然中文，约八十到一百五十字，不要小标题、署名或称呼。
按孩子的真实经历组织这段话。可以从改对的错题、最近的变化或拿手的题型说起。说清楚哪里还卡着，给出能直接照做的练习或家长可以问的问题。练习示例仅用于建议，不能写成学生已经发生的错误。改过的题不要催着再交，等老师核对的订正不要说已通过。不要照抄输入，尽量用简短口语，避免套话。保留 anchors 中的关键词和学科归属。有空字段时不要补造相应内容。
不写分数、数字、比例、档位和排名。禁止猜测姓名、性别、性格、课堂表现、努力程度、错因、是否粗心和未来成绩。不引入其他知识点、作业名或时间。`;

export function checkedComment(value,brief){
  if(!brief||!Array.isArray(value?.used)||typeof value.text!=='string')return '';
  const required=['strength','attention','practice'].filter(k=>brief[k]);
  if(value.used.length!==required.length||!required.every(k=>value.used.includes(k)))return '';
  const original=value.text.trim().replace(/\s+/g,' ');
  const text=original.normalize('NFKC');
  const facts=required.map(k=>brief[k]).join('');
  const allowed=facts+(brief.context||[]).join('');
  if(text.length<35||text.length>240||text===facts.normalize('NFKC')||publicOpening(text)!==text)return '';
  if(/[\d%<>#*@{}\[\]]|https?:|百分之|均分|得分率|正确率|第[一二三四五]档|排名|[一二三四五六七八九十百]分|预测|一定能|肯定能|稳拿|粗心|马虎|懒|不认真|不努力|态度|走神|聪明|天赋|课堂上|上课时|同桌|同学们|孩子名|家长您好|孩子[他她]|[他她]的|从来|总是|建议加强|再接再厉|继续加油/.test(text))return '';
  if(!brief.anchors.every(key=>text.includes(key)))return '';
  if(/改对|改正|改过来|订正通过/.test(text)&&!/改对|改正|改过来|订正通过|改过错题/.test(allowed))return '';
  if(/已经掌握|完全掌握|全部正确|毫无问题|全班|班上|其他同学|保证|[男女]孩|[他她]在|进步神速|优秀学生|同学[，,]|平时不|不够用心/.test(text))return '';
  for(const topic of ['货币市场','可贷资金','汇率','垄断','弹性','通货膨胀','总需求','比较优势','财政政策','货币政策','外部性','失业率','博弈论','菲利普斯','完全竞争']){
    if(text.includes(topic)&&!allowed.includes(topic))return '';
  }
  // Reject conflicts with the actual submission, correction and practice state.
  for(const word of ['模考','订正','缺交','补交','没交','未交','迟交','考试','微观','宏观','心理学','IGCSE']){
    if(text.includes(word)&&!allowed.includes(word))return '';
  }
  if(/等老师核对/.test(facts)&&(!/等|待|核对|反馈/.test(text)||/已经?通过|都改对|没交|再交|重新提交/.test(text)))return '';
  if(/还没交|还没收到/.test(facts)&&(!/没交|没收到|未交|漏交|未提交|补交|核对/.test(text)||/都交|全部交|按时交齐/.test(text)))return '';
  if(/改过来|改对/.test(brief.strength)&&!/改对|改过|改正|纠正|订正|修正/.test(text))return '';
  if(/进步|提高|比上次|越来越/.test(text)&&!/进步|提高|比上次|更好|好多了|最初做得好/.test(allowed))return '';
  if(brief.practice&&!/试|挑|找|画|讲|说|问|想|写|做|练|看|换|核对|圈|比较|记|算|列/.test(text))return '';
  return original;
}
