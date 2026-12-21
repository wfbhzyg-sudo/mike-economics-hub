// Public curriculum metadata. IDs are permanent; labels may be renamed.
const economicsSkills = [
  { id:1, name:'原理与模型', english:'Principles and Models', choice:true, practice:'用自己的话说明原理，再换一个条件检验判断。' },
  { id:2, name:'解读', english:'Interpretation', choice:true, practice:'圈出发生变化的量，说明图表怎样支持你的判断。' },
  { id:3, name:'分析推演', english:'Manipulation', choice:true, practice:'写清变化的起点、中间环节和最后的结果。' },
  { id:4, name:'绘图', english:'Graphing and Visuals', choice:false, practice:'重画图形，依次核对轴名、曲线和均衡点。' }
];
const igcseSkills = [
  { id:1, name:'知识与理解', english:'AO1 Knowledge and understanding', choice:true, practice:'精准记忆并写出官方经济定义、公式与术语，避免口语化替代。' },
  { id:2, name:'分析与解读', english:'AO2 Analysis', choice:true, practice:'结合文字、表格或图形数据，清晰写出从原因到结果的因果传导链。' },
  { id:3, name:'评价与权衡', english:'AO3 Evaluation', choice:false, practice:'围绕 Discuss 题型展开正反双面分析，结合弹性、时间跨度或国情权衡利弊。' }
];
export const subjects = [
  {id:'micro', bookself:'ap-microeconomics', label:'AP 微观', short:'微观', full:'AP 微观经济学', english:'AP Micro', aliases:['micro','微观'], units:6, skills:economicsSkills, family:'economics', apReference:true, tone:'blue'},
  {id:'macro', bookself:'ap-macroeconomics', label:'AP 宏观', short:'宏观', full:'AP 宏观经济学', english:'AP Macro', aliases:['macro','宏观'], units:6, skills:economicsSkills, family:'economics', apReference:true, tone:'green'},
  {id:'igcse-0455', label:'IGCSE 经济', short:'IGCSE', full:'CIE IGCSE 经济 (0455)', english:'IG 0455', aliases:['igcse','ig','0455','cie','cie 0455','cie igcse 0455','ig 经济','igcse 0455','cambridge igcse economics (0455)'], units:6, skills:igcseSkills, family:'economics', apReference:false, tone:'amber'},
  {id:'psychology', bookself:'ap-psychology', label:'AP 心理学', short:'心理学', full:'AP 心理学', english:'AP Psychology', aliases:['心理','psychology'], units:5,
   family:'psychology', tone:'purple', apReference:false, ced:'https://apcentral.collegeboard.org/media/pdf/ap-psychology-course-and-exam-description.pdf',
   unitLabels:['行为的生物基础','认知','发展与学习','社会心理与人格','身心健康'],
   skills:[
     {id:1,name:'概念应用',english:'Concept Application',choice:true,practice:'用一个新的情境解释概念。'},
     {id:2,name:'研究方法与设计',english:'Research Methods and Design',choice:true,practice:'核对变量、取样与研究设计。'},
     {id:3,name:'数据解读',english:'Data Interpretation',choice:true,practice:'联系研究问题解释数据。'},
     {id:4,name:'论证',english:'Argumentation',choice:false,practice:'用研究证据支持论点。'}
   ]},
  {id:'environmental-science', label:'AP 环境科学', short:'环境科学', full:'AP 环境科学', english:'AP Environmental Science',
   aliases:['环境科学','Environmental Science','AP 环科'], units:9, family:'environmental-science', tone:'green', apReference:false,
   unitLabels:['生态系统','生物多样性','种群','地球系统与资源','土地和水资源利用','能源与消耗','大气污染','水域与陆地污染','全球变化'],
   skills:[
     {id:1,name:'概念解释',english:'Concept Explanation',choice:true,practice:'说明环境过程的原因与结果。'},
     {id:2,name:'图示解读',english:'Visual Representations',choice:true,practice:'根据图例和箭头解释图中的过程。'},
     {id:3,name:'文本分析',english:'Text Analysis',choice:true,practice:'区分作者的主张、证据和假设。'},
     {id:4,name:'科学实验',english:'Scientific Experiments',choice:true,practice:'识别实验变量与对照组。'},
     {id:5,name:'数据分析',english:'Data Analysis',choice:true,practice:'引用数据说明趋势与例外。'},
     {id:6,name:'数学运算',english:'Mathematical Routines',choice:true,practice:'写出计算步骤并核对单位。'},
     {id:7,name:'环境解决方案',english:'Environmental Solutions',choice:true,practice:'结合证据解释方案的效果与局限。'}
   ]}
];
