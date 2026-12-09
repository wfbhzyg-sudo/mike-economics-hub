// Public curriculum metadata. IDs are permanent; labels may be renamed.
const economicsSkills = [
  { id:1, name:'原理与模型', english:'Principles and Models', choice:true, practice:'用自己的话说明原理，再换一个条件检验判断。' },
  { id:2, name:'解读', english:'Interpretation', choice:true, practice:'圈出发生变化的量，说明图表怎样支持你的判断。' },
  { id:3, name:'分析推演', english:'Manipulation', choice:true, practice:'写清变化的起点、中间环节和最后的结果。' },
  { id:4, name:'绘图', english:'Graphing and Visuals', choice:false, practice:'重画图形，依次核对轴名、曲线和均衡点。' }
];
export const subjects = [
  {id:'micro', bookself:'ap-microeconomics', label:'AP 微观', short:'微观', full:'AP 微观经济学', english:'AP Micro', aliases:['micro','微观'], units:6, skills:economicsSkills, family:'economics', apReference:true, tone:'blue'},
  {id:'macro', bookself:'ap-macroeconomics', label:'AP 宏观', short:'宏观', full:'AP 宏观经济学', english:'AP Macro', aliases:['macro','宏观'], units:6, skills:economicsSkills, family:'economics', apReference:true, tone:'green'},
  {id:'psychology', bookself:'ap-psychology', label:'AP 心理学', short:'心理学', full:'AP 心理学', english:'AP Psychology', aliases:['心理','psychology'], units:5,
   family:'psychology', tone:'purple', apReference:false, ced:'https://apcentral.collegeboard.org/media/pdf/ap-psychology-course-and-exam-description.pdf',
   unitLabels:['行为的生物基础','认知','发展与学习','社会心理与人格','身心健康'],
   skills:[
     {id:1,name:'概念应用',english:'Concept Application',choice:true,practice:'用一个新的情境解释概念。'},
     {id:2,name:'研究方法与设计',english:'Research Methods and Design',choice:true,practice:'核对变量、取样与研究设计。'},
     {id:3,name:'数据解读',english:'Data Interpretation',choice:true,practice:'联系研究问题解释数据。'},
     {id:4,name:'论证',english:'Argumentation',choice:false,practice:'用研究证据支持论点。'}
   ]}
];
