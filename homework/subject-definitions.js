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
const mathSkills = [
  { id:1, name:'运算与解法实施', english:'Implementing Mathematical Processes', choice:true, practice:'写出关键公式与代数变形步骤，核对定义域、符号和积分上下限。' },
  { id:2, name:'多表征转化', english:'Connecting Representations', choice:true, practice:'把图像、表格、解析式和文字条件逐一对应，标出斜率、面积或极值含义。' },
  { id:3, name:'推理与论证', english:'Justification', choice:true, practice:'先验证定理前提条件（连续、可导、单调等），再写出完整因果结论。' },
  { id:4, name:'数学表达与记号', english:'Communication and Notation', choice:false, practice:'规范书写极限号、微元 dx、函数自变量与单位，不省略关键连接符号。' }
];
const statsSkills = [
  { id:1, name:'选择统计方法', english:'Selecting Statistical Methods', choice:true, practice:'根据数据类型、抽样或实验设计选定正确的图表、分布或检验方法。' },
  { id:2, name:'数据分析与直观呈现', english:'Data Analysis', choice:true, practice:'结合形状、中心、离散度与异常值解读分布特征并计算关键统计量。' },
  { id:3, name:'概率计算与模拟', english:'Using Probability and Simulation', choice:true, practice:'明确随机变量分布参数、独立性条件与抽样分布均值及标准误。' },
  { id:4, name:'统计推断与论证', english:'Statistical Argumentation', choice:false, practice:'按定义参数、检验条件、计算统计量与 p 值、结合情境下结论四步作答。' }
];
const scienceSkills = [
  { id:1, name:'概念与模型表征', english:'Models and Representations', choice:true, practice:'画出受力图、粒子图、能级图或电路图，说明物理/化学/生物模型假设。' },
  { id:2, name:'定量推导与计算', english:'Mathematical Routines', choice:true, practice:'从基本定律出发完成符号推导或数值计算，核对量纲、有效数字与数量级。' },
  { id:3, name:'实验设计与探究', english:'Scientific Questioning and Methods', choice:true, practice:'明确自变量、因变量、控制变量、测量仪器及减小误差的操作步骤。' },
  { id:4, name:'实验数据与图像分析', english:'Representing and Describing Data', choice:true, practice:'提取图表斜率、截距或趋势线含义，判断数据是否支持原假设。' },
  { id:5, name:'科学论证与解释', english:'Argumentation', choice:false, practice:'用「主张—证据—科学原理解释」三段结构回答，不跳步省略微观或物理机制。' }
];
const csSkills = [
  { id:1, name:'程序设计与算法构思', english:'Program Design and Algorithm Development', choice:true, practice:'拆解输入、循环边界与状态更新，选择合适的数据结构与控制流。' },
  { id:2, name:'代码追踪与结果分析', english:'Code Logic', choice:true, practice:'逐步追踪变量、索引、递归调用栈与对象引用变化，特别注意越界与短路求值。' },
  { id:3, name:'代码编写与实现', english:'Code Implementation', choice:false, practice:'严格遵循方法签名、返回类型与前置条件，不违规访问私有成员或修改只读参数。' },
  { id:4, name:'测试与除错', english:'Code Testing', choice:true, practice:'用空集、单元素、首尾元素和重复值等边界用例检验代码逻辑缺陷。' }
];
const historySkills = [
  { id:1, name:'史实概念与历史演变', english:'Developments and Processes', choice:true, practice:'准确识别特定时空背景下的核心历史事件、制度概念与因果脉络。' },
  { id:2, name:'史料溯源与立场解读', english:'Sourcing and Situation', choice:true, practice:'分析史料作者的历史处境、受众、目的与视角（HIPP）如何影响其表述。' },
  { id:3, name:'论点提取与证据关联', english:'Claims and Evidence in Sources', choice:true, practice:'提炼文本、地图或数据图表的核心主张，识别能支撑或反驳该主张的史实。' },
  { id:4, name:'跨时空比较与背景化', english:'Contextualization and Comparison', choice:true, practice:'将局部事件放入更宏大的时代进程，对比不同地区或时期的异同与延续变迁。' },
  { id:5, name:'历史立论与史料综合', english:'Argumentation', choice:false, practice:'提出具有分析深度的中心论点（Thesis），综合多则史料与外部史实完成严密论证。' }
];
const englishLangSkills = [
  { id:1, name:'修辞情境与受众分析', english:'Rhetorical Situation — Reading', choice:true, practice:'识别作者针对特定受众、场合与写作目的所采取的立场与切入角度。' },
  { id:2, name:'论点与论据结构解读', english:'Claims and Evidence — Reading', choice:true, practice:'梳理段落主旨句与支撑证据之间的逻辑功能，判断论据如何推进核心主张。' },
  { id:3, name:'推理组织与行文修订', english:'Reasoning, Organization and Style', choice:true, practice:'审视句间衔接、过渡词、语气措辞与句式选择，优化语篇连贯性与说服力。' },
  { id:4, name:'综合修辞写作', english:'Rhetorical and Argumentative Composition', choice:false, practice:'确立清晰可辩的中心论点，有机整合多源材料或具体修辞手法展开深度评析。' }
];
const languageSkills = [
  { id:1, name:'理解诠释沟通', english:'Interpretive Communication', choice:true, practice:'抓住真实语料与听力对话中的主旨、细节、语调及文化背景隐含意。' },
  { id:2, name:'人际互动沟通', english:'Interpersonal Communication', choice:false, practice:'按情境得体回应邮件或模拟对话，兼顾语域礼貌度、信息完整度与句式多样性。' },
  { id:3, name:'表达展示与文化比较', english:'Presentational Communication and Culture', choice:false, practice:'围绕主题清晰组织论点与文化实例，准确对比目标语社区与自身文化异同。' }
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
   ]},
  {id:'calculus-ab', bookself:'ap-calculus-ab', label:'AP 微积分 AB', short:'微积分AB', full:'AP 微积分 AB', english:'AP Calc AB', aliases:['calc ab','calculus ab','ap calculus ab','微积分 ab'], units:8,
   unitLabels:['极限与连续','微分：定义与基本法则','微分：复合、隐函数与反函数','导数的情境应用','导数的分析应用','积分与累积变化','微分方程','积分的应用'],
   skills:mathSkills, family:'math', apReference:true, tone:'blue'},
  {id:'calculus-bc', bookself:'ap-calculus-bc', label:'AP 微积分 BC', short:'微积分BC', full:'AP 微积分 BC', english:'AP Calc BC', aliases:['calc bc','calculus bc','ap calculus bc','微积分 bc'], units:10,
   unitLabels:['极限与连续','微分：定义与基本法则','微分：复合、隐函数与反函数','导数的情境应用','导数的分析应用','积分与累积变化','微分方程','积分的应用','参数方程、极坐标与向量值函数','无穷级数'],
   skills:mathSkills, family:'math', apReference:true, tone:'blue'},
  {id:'statistics', bookself:'ap-statistics', label:'AP 统计学', short:'统计学', full:'AP 统计学', english:'AP Stats', aliases:['stats','statistics','ap statistics','ap统计'], units:9,
   unitLabels:['单变量数据探索','双变量数据探索','数据收集与实验设计','概率、随机变量与概率分布','抽样分布','分类数据推断：比例','定量数据推断：均值','分类数据推断：卡方检验','定量数据推断：回归斜率'],
   skills:statsSkills, family:'math', apReference:true, tone:'amber'},
  {id:'precalculus', bookself:'ap-precalculus', label:'AP 预备微积分', short:'预备微积分', full:'AP 预备微积分', english:'AP Precalc', aliases:['precalc','precalculus','ap precalculus','pre-calculus'], units:4,
   unitLabels:['多项式与有理函数','指数与对数函数','三角与极坐标函数','含参、向量与矩阵函数'],
   skills:mathSkills, family:'math', apReference:true, tone:'blue'},
  {id:'chemistry', bookself:'ap-chemistry', label:'AP 化学', short:'化学', full:'AP 化学', english:'AP Chem', aliases:['chem','chemistry','ap chemistry','ap化学'], units:9,
   unitLabels:['原子结构与性质','分子与离子化合物结构及性质','分子间作用力与性质','化学反应','化学动力学','热化学','化学平衡','酸与碱','热力学应用与电化学'],
   skills:scienceSkills, family:'science', apReference:true, tone:'green'},
  {id:'biology', bookself:'ap-biology', label:'AP 生物', short:'生物', full:'AP 生物学', english:'AP Bio', aliases:['bio','biology','ap biology','ap生物'], units:8,
   unitLabels:['生命化学基础','细胞结构与功能','细胞能量学','细胞通讯与细胞周期','遗传学','基因表达与调控','自然选择与进化','生态学'],
   skills:scienceSkills, family:'science', apReference:true, tone:'green'},
  {id:'physics-1', bookself:'ap-physics-1', label:'AP 物理 1', short:'物理1', full:'AP 物理 1：代数基础', english:'AP Physics 1', aliases:['physics 1','physics1','ap物理1','物理 1'], units:8,
   unitLabels:['运动学','力与平动动力学','功、能量与功率','线动量','力矩与转动动力学','转动系统的能量与动量','简谐振动','流体力学'],
   skills:scienceSkills, family:'science', apReference:true, tone:'slate'},
  {id:'physics-2', bookself:'ap-physics-2', label:'AP 物理 2', short:'物理2', full:'AP 物理 2：代数基础', english:'AP Physics 2', aliases:['physics 2','physics2','ap物理2','物理 2'], units:7,
   unitLabels:['热力学','静电力、电场与电势','直流电路','磁场与电磁感应','几何光学','波动、声学与物理光学','近代物理'],
   skills:scienceSkills, family:'science', apReference:true, tone:'slate'},
  {id:'physics-c-mech', bookself:'ap-physics-c-mechanics', label:'AP 物理 C 力学', short:'物理C力学', full:'AP 物理 C：力学', english:'AP Physics C Mech', aliases:['physics c mechanics','physics c mech','ap物理c力学','物理c力'], units:7,
   unitLabels:['运动学','力与平动动力学','功、能量与功率','线动量','力矩与转动动力学','转动系统的能量与动量','简谐振动与万有引力'],
   skills:scienceSkills, family:'science', apReference:true, tone:'slate'},
  {id:'physics-c-em', bookself:'ap-physics-c-em', label:'AP 物理 C 电磁', short:'物理C电磁', full:'AP 物理 C：电磁学', english:'AP Physics C EM', aliases:['physics c em','physics c electricity and magnetism','ap物理c电磁','物理c电磁学'], units:5,
   unitLabels:['静电学','导体、电容器与电介质','电路','磁场','电磁感应'],
   skills:scienceSkills, family:'science', apReference:true, tone:'slate'},
  {id:'csa', bookself:'ap-computer-science-a', label:'AP 计算机 A', short:'CSA', full:'AP 计算机科学 A', english:'AP CSA', aliases:['computer science a','ap computer science a','ap csa','ap计算机a'], units:10,
   unitLabels:['基本类型','对象使用','布尔表达式与分支','循环迭代','类的编写','一维数组','ArrayList 列表','二维数组','继承（旧纲归档）','递归'],
   skills:csSkills, family:'cs', apReference:true, tone:'purple'},
  {id:'csp', bookself:'ap-computer-science-principles', label:'AP 计算机原理', short:'CSP', full:'AP 计算机科学原理', english:'AP CSP', aliases:['computer science principles','ap computer science principles','ap csp','ap计算机原理'], units:5,
   unitLabels:['创意开发','数据表征与分析','算法与程序设计','计算机系统与网络','计算的影响'],
   skills:csSkills, family:'cs', apReference:true, tone:'purple'},
  {id:'world-history', bookself:'ap-world-history', label:'AP 世界历史', short:'世界历史', full:'AP 世界历史：近现代', english:'AP World', aliases:['world history','ap world history','whap','ap世界历史'], units:9,
   unitLabels:['全球格局（1200–1450）','交流与贸易网络（1200–1450）','陆基帝国（1450–1750）','跨洋互联（1450–1750）','革命浪潮（1750–1900）','工业化的后果（1750–1900）','全球冲突（1900至今）','冷战与去殖民化（1900至今）','全球化（1900至今）'],
   skills:historySkills, family:'history', apReference:true, tone:'amber'},
  {id:'us-history', bookself:'ap-us-history', label:'AP 美国历史', short:'美国历史', full:'AP 美国历史', english:'APUSH', aliases:['us history','ap us history','apush','ap美国历史'], units:9,
   unitLabels:['第一时期（1491–1607）','第二时期（1607–1754）','第三时期（1754–1800）','第四时期（1800–1848）','第五时期（1844–1877）','第六时期（1865–1898）','第七时期（1890–1945）','第八时期（1945–1980）','第九时期（1980至今）'],
   skills:historySkills, family:'history', apReference:true, tone:'amber'},
  {id:'euro-history', bookself:'ap-european-history', label:'AP 欧洲历史', short:'欧洲历史', full:'AP 欧洲历史', english:'AP Euro', aliases:['european history','ap european history','ap欧洲历史'], units:9,
   unitLabels:['文艺复兴与地理大发现','宗教改革时代','专制王权与君主立宪','科学革命与启蒙运动','18世纪末冲突、危机与反动','工业化及其社会效应','19世纪政治与民族国家冲突','20世纪全球危机与两次大战','冷战与当代欧洲'],
   skills:historySkills, family:'history', apReference:true, tone:'amber'},
  {id:'human-geography', bookself:'ap-human-geography', label:'AP 人文地理', short:'人文地理', full:'AP 人文地理', english:'AP HuG', aliases:['human geography','ap human geography','aphg','ap人文地理'], units:7,
   unitLabels:['地理思维与空间工具','人口与迁移模式','文化格局与过程','政治地理与空间组织','农业与乡村土地利用','城市与城市土地利用','工业与经济发展'],
   skills:historySkills, family:'history', apReference:true, tone:'amber'},
  {id:'comp-gov', bookself:'ap-comparative-government', label:'AP 比较政府', short:'比较政府', full:'AP 比较政府与政治', english:'AP Comp Gov', aliases:['comparative government','ap comparative government','ap比较政府'], units:5,
   unitLabels:['政治体制、政权与政府','政治机构','政治文化与政治参与','政党、选举制度与公民组织','政治与经济变革及发展'],
   skills:historySkills, family:'history', apReference:true, tone:'amber'},
  {id:'english-lang', bookself:'ap-english-language', label:'AP 英语语言', short:'英语语言', full:'AP 英语语言与写作', english:'AP Lang', aliases:['english language','ap english language','english language and composition','ap英语语言','语言与写作'], units:9,
   unitLabels:['修辞基础与立场','受众策略与证据组织','论证视角与论据推进','引言、结论与论证展开','行文连贯与修辞措辞','立场微调与多源视角','复杂论证与限定修饰','语体风格与句法修辞','综合平衡与深度立论'],
   skills:englishLangSkills, family:'english', apReference:true, tone:'purple'},
  {id:'english-lit', bookself:'ap-english-literature', label:'AP 英语文学', short:'英语文学', full:'AP 英语文学与写作', english:'AP Lit',
   aliases:['english literature','ap english literature','english literature and composition','ap英语文学','英国文学与写作'], units:9,
   unitLabels:['短篇小说 I','诗歌 I','长篇小说与戏剧 I','短篇小说 II','诗歌 II','长篇小说与戏剧 II','短篇小说 III','诗歌 III','长篇小说与戏剧 III'],
   skills:[
    {id:1,name:'人物',english:'Character',choice:true,practice:'用人物的言行和选择解释其动机。'},
    {id:2,name:'背景',english:'Setting',choice:true,practice:'分析时间、地点与社会环境对情节的影响。'},
    {id:3,name:'结构',english:'Structure',choice:true,practice:'分析结构、顺序和转折如何塑造意义。'},
    {id:4,name:'叙述视角',english:'Narration',choice:true,practice:'辨析叙述者的立场及其对读者的影响。'},
    {id:5,name:'措辞与意象',english:'Words and Images',choice:true,practice:'结合语境说明措辞和意象的作用。'},
    {id:6,name:'比喻与象征',english:'Comparison and Symbolism',choice:true,practice:'解释比喻、象征或对照如何传达主题。'},
    {id:7,name:'文学论证',english:'Literary Argumentation',choice:false,practice:'结合具体文本证据展开文学论证。'}
   ], family:'english', apReference:true, tone:'purple'},
  {id:'art-history', bookself:'ap-art-history', label:'AP 艺术史', short:'艺术史', full:'AP 艺术史', english:'AP Art Hist', aliases:['art history','ap art history','ap艺术史'], units:10,
   unitLabels:['全球史前艺术（前30000–前500）','古代地中海艺术（前3500–300）','早期欧洲与殖民时期美洲（200–1750）','近现代欧美艺术（1750–1980）','美洲原住民艺术（前1000–1980）','非洲艺术（1100–1980）','西亚与中亚艺术（前500–1980）','南亚、东亚与东南亚艺术（前300–1980）','太平洋艺术（700–1980）','全球当代艺术（1980至今）'],
   skills:historySkills, family:'arts', apReference:true, tone:'purple'},
  {id:'chinese', bookself:'ap-chinese', label:'AP 中文', short:'中文', full:'AP 中国语言与文化', english:'AP Chinese', aliases:['chinese language','ap chinese language and culture','ap中文'], units:6,
   unitLabels:['家庭与社区','个人与公共身份','美与美学','科学与技术','当代生活','全球挑战'],
   skills:languageSkills, family:'language', apReference:true, tone:'slate'},
  {id:'spanish-lang', bookself:'ap-spanish', label:'AP 西班牙语', short:'西班牙语', full:'AP 西班牙语言与文化', english:'AP Spanish', aliases:['spanish language','ap spanish language and culture','ap西班牙语'], units:6,
   unitLabels:['家庭与社区','个人与公共身份','美与美学','科学与技术','当代生活','全球挑战'],
   skills:languageSkills, family:'language', apReference:true, tone:'slate'},
  {id:'french-lang', bookself:'ap-french', label:'AP 法语', short:'法语', full:'AP 法国语言与文化', english:'AP French', aliases:['french language','ap french language and culture','ap法语'], units:6,
   unitLabels:['家庭与社区','个人与公共身份','美与美学','科学与技术','当代生活','全球挑战'],
   skills:languageSkills, family:'language', apReference:true, tone:'slate'},
  {id:'japanese-lang', bookself:'ap-japanese', label:'AP 日语', short:'日语', full:'AP 日本语言与文化', english:'AP Japanese', aliases:['japanese language','ap japanese language and culture','ap日语'], units:6,
   unitLabels:['家庭与社区','个人与公共身份','美与美学','科学与技术','当代生活','全球挑战'],
   skills:languageSkills, family:'language', apReference:true, tone:'slate'}
];
