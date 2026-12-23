// Newest first. Roles determine which illustrated improvements each reader sees.
export const releases = [{
  id:'2026-12-23-class-coach',date:'2026-12-23',title:'班级教学建议',
  items:[{audience:'teacher',art:'book',title:'班级诊断',text:'在 Mike 中选择「班级诊断」，查看本班反复出错的章节、教学建议与练习题。仅供备课，不会布置作业。'},
    {audience:'student',art:'book',title:'班级汇总',text:'开启学情记忆时，任课教师可查看班级汇总。多人问过的章节可提示教师讲解，不显示个人提问或聊天内容。'}]
},{
  id:'2026-12-23-companion-practice',date:'2026-12-23',title:'针对练习',
  items:[{audience:'student',art:'book',title:'按薄弱点练一题',text:'在 AP 微观和宏观经济学中，打开 Mike 查看建议，点击「练一题」完成不计分自测。作答后建议会更新。'}]
},{
  id:'2026-12-23-companion-memory',date:'2026-12-23',title:'个性化答疑',
  items:[{audience:'student',art:'book',title:'学情记忆',text:'在 AP 微观、宏观经济学中，Mike 可以按你的学习记录调整讲法。打开对话菜单的「学情记忆」查看复习建议或关闭本科学情记忆。'}]
},{
  id:'2026-12-23-companion-sources',date:'2026-12-23',title:'课程资料与来源',
  items:[{audience:'student',art:'book',title:'查看答疑来源',text:'参考了课程资料的回答下方会显示章节和资料位置。'},
    {audience:'teacher',art:'book',title:'上传 AI 答疑资料',text:'在 AP 微观、宏观教学包的「资料开放」中选择「AI 资料」，预览并按班发布。'}]
},{
  id:'2026-12-23-companion-lessons',date:'2026-12-23',title:'Mike 课程答疑试点',
  items:[{audience:'student',art:'book',title:'结合课程讲解概念',text:'在 AP 微观和宏观经济学中，Mike 可以结合已开放的学习重点、教材和互动课件讲解知识点。做作业时可以问方法，原题留给你独立判断。'}]
},{
  id:'2026-12-23-companion-scope',date:'2026-12-23',title:'学习伙伴提问修复',
  items:[{audience:'student',art:'book',title:'可以直接问中英文概念',text:'修复部分课程问题被误判为无关内容的情况。可以直接输入 fiscal policy，也可以用中英文混合追问。做练习时，Mike 会讲解概念和方法，选项留给你判断。'}]
},{
  id:'2026-12-14-ap-interactive-slides',date:'2026-12-14',title:'AP 宏微观全部 78 节互动课件上线',
  items:[{audience:'teacher',art:'book',title:'全章节互动演示与独立投影同步',text:'AP 微观 36 节与 AP 宏观 42 节「课件」均已升级为全互动 HTML 演示课件，支持分步动画、拖拽画图、中英切换、白板画笔与独立投影窗口同步翻页；原版 PDF 仍可在右上角菜单查看或下载。'},
    {audience:'student',art:'book',title:'边学边练的互动课堂课件',text:'在课程教学包打开 AP 微观或 AP 宏观任意章节的「课件」，即可逐步演示核心图表与公式，支持「专注浏览」与中英双语切换，自动记住上次浏览页码。'}]
},{
  id:'2026-12-09-ced-study-focus',date:'2026-12-09',title:'课程包学习重点与自测题全面升级',
  items:[{audience:'student',art:'book',title:'中英对照、LaTeX 公式与标准图解',text:'宏微观全部 78 节学习重点已按最新 AP CED 大纲重写：配有中英核心词汇、LaTeX 排版公式、分步标准图解与每节 3 道即选即评自测题。'},
    {audience:'teacher',art:'book',title:'紧贴最新 CED 考纲与排除范围',text:'教学包各 Topic 均与最新 AP 宏微观考纲对齐（含充足准备金框架与洛伦兹曲线考纲边界），学生在做题与订正侧栏也可随时查看并固定重点。'}]
},{
  id:'2026-12-04-assigned-mock',date:'2026-12-04',title:'自主模考作业',
  items:[{audience:'teacher',art:'roster',title:'布置限时自主模考',text:'在新建作业中选择自主模考，设置教学班、范围和时长，发布后可查看提交名单。'},
    {audience:'student',art:'book',title:'从我的作业打开模考',text:'看清收卷时间，点击开卷才开始计时。自由模考现在可以按自己的错题和薄弱知识点选题。'}]
},{
  id:'2026-11-30-inline-feedback',date:'2026-11-30',title:'简答题同页批阅',
  items:[{audience:'teacher',art:'roster',title:'边看作答，边打分和批注',text:'在原题或作答上点勾叉，写下评语，草稿会自动保存。整份改完后点「发布成绩与批注」；只改了评语时点「发布批注」。'},
    {audience:'student',art:'book',title:'在作答上看老师的反馈',text:'老师发布后，从作业回顾打开「查看老师批注」，点勾叉即可查看对应评语。'}]
},{
  id:'2026-11-29-correction-desk',date:'2026-11-29',title:'教师工作台新增订正记录',
  items:[{audience:'teacher',art:'roster',title:'直接核对学生订正',text:'从主菜单打开「订正记录」，同屏对照原题、改选、理由和附件。也可以从作业或学生档案进入，只看对应记录。'}]
},{
  id:'2026-11-29-frq-feedback',date:'2026-11-29',title:'简答题逐点批注',
  items:[{audience:'teacher',art:'roster',title:'把评语留在具体位置',text:'在简答题批阅页点「批注」，在原题或学生作答上标记正确或有误，写好后发布本题评语。'},
    {audience:'student',art:'book',title:'点开老师的勾叉',text:'在作业回顾点「查看老师批注」。点卷面标记读评语，点右侧评语回到对应位置。手机点「评语」可展开或收起。'}]
},{
  id:'2026-11-29-first-answer-practice',date:'2026-11-29',title:'按首答正确率选题',
  items:[{audience:'teacher',art:'roster',title:'从难题开始组卷',text:'在题库选择学科和起止 Topic，按正确率排序。点「按顺序选题」可一次加入多道题。'},
    {audience:'student',art:'book',title:'按章节练难题',text:'在自主模考选择章节，再选低于 20%、40% 或 60%。可练题数会随门槛更新。'}]
},{
  id:'2026-11-27-report-chapters',date:'2026-11-27',title:'学习报告可以按章节查看并保存长图',
  items:[{audience:'teacher',art:'roster',title:'查看整班考试分布',text:'从学生档案打开学习报告，可查看章节得分、薄弱知识点、模考走势和匿名班均。点「保存长图」即可带走整份报告。'},
    {audience:'student',art:'book',title:'看看下一步练哪一章',text:'在「成绩」点开优先复习的 Topic，查看首次得分和订正补分，再回到本章继续练习。'}]
},{
  id:'2026-11-25-topic-correction-books',date:'2026-11-25',title:'按 Topic 整理错题，纸笔订正也可交回',
  items:[{audience:'student',art:'book',title:'制作自己的错题册',text:'在「错题」按章节勾选最多 30 道题，下载 PDF。写好后从「我的错题册」交回照片或 PDF，核对每道题的题签。'},{audience:'teacher',art:'roster',title:'核对纸笔订正与补分',text:'在作业的订正验收中查看每道题的学生作答。开启补分的作业会同步更新成绩，首次得分单独保留。'}]
},{
  id:'2026-11-20-profile-evidence',date:'2026-11-20',title:'学生档案中的学习表现',
  items:[{audience:'teacher',art:'book',title:'在学生档案看四项技能',text:'从班级名单或成绩与学情打开学生档案，按学科查看五档表现、技能分布和题目依据。'},{audience:'student',art:'book',title:'筛选成绩保留展开位置',text:'查看某一技能的依据后，筛选作业记录时可继续阅读，已展开的内容不会收起。'}]
},{
  id:'2026-11-20-workspace-tools',date:'2026-11-20',title:'作业工具重新排版',
  items:[{audience:'student',art:'book',title:'看题、做题与下载',text:'打开作业后，从下载图标导出整卷 PDF。在交卷回执中，题纸和自己的作答分开放置。'},{audience:'teacher',art:'book',title:'在学生提交中处理订正',text:'打开作业详情的「学生提交」，展开「订正验收」查看补分设置、原题与处理记录。'}]
},{
  id:'2026-11-20-printable-papers',date:'2026-11-20',title:'作业与模考可以整卷导出',
  items:[{audience:'all',art:'book',title:'带走一份完整的题纸',text:'在作业题纸、答题卡或模考成绩中点「导出整卷 PDF」。题图与选项按本次题序排好，可以打印重做。'}]
},{
  id:'2026-11-20-companion-graph-and-delivery',date:'2026-11-20',title:'读图提问与回复找回',
  items:[{audience:'student',art:'book',title:'让 Mike 读出图上的点',text:'做作业或模考时，可以引用题面、发截图，问图上标了哪些点以及坐标轴怎样读。如果网络中断，伙伴会尝试取回已经写好的回复。'}]
},{
  id:'2026-11-20-companion-question-reference',date:'2026-11-20',title:'把当前题面带给 Mike',
  items:[{audience:'student',art:'book',title:'引用原题图',text:'在作业或自主模考中，打开「附件与引用」并勾选「引用当前题面」，可以预览题图再发问。Mike 可解释图表和公式，最终答案留给你。'}]
},{
  id:'2026-11-20-companion-direct-explanations',date:'2026-11-20',title:'问 Mike，直接听讲解',
  items:[{audience:'all',art:'news',title:'经济问题可以直接问',text:'问定义、公式或政策影响时，Mike 会直接解释。遇到具体练习，可以问解题方法，或让 Mike 用另一道例题演示。'}]
},{
  id:'2026-11-20-assignment-list-refresh',date:'2026-11-20',title:'查看刚发布的作业',
  items:[{audience:'student',art:'book',title:'重新点「作业」',text:'老师刚布置了新作业时，再点一次导航里的「作业」即可刷新当前列表，已选的筛选条件会保留。'}]
},{
  id:'2026-11-20-classroom-workflow',date:'2026-11-20',title:'备课、作答与订正',
  items:[
    {audience:'teacher',art:'book',title:'选题可续，原题可查',text:'刷新后可继续上次选题。点开题目查看完整题图和共用材料，再决定是否加入。'},
    {audience:'student',art:'book',title:'边查重点，边做题',text:'打开学习重点后，键盘只操作资料。平板可直接切到上传作答，订正保存后可留在当前题。'},
    {audience:'all',art:'news',title:'键盘翻书也可折返',text:'翻页中按相反方向键可折返。更新日志加载失败时，可以在书签旁重试。'}
  ]
},{
  id:'2026-11-19-review-paper',date:'2026-11-19',title:'逐题复核线上作业',
  items:[{audience:'teacher',art:'book',title:'从总分打开原作答',text:'从班级提交名单打开已出分的线上作业，即可查看原题、逐题分数与作答。线下录入的成绩继续使用总分编辑。'}]
},{
  id:'2026-11-19-desk-index',date:'2026-11-19',title:'桌边目录与课堂回顾',
  items:[{audience:'all',art:'news',title:'桌边的纸签',text:'点右上角「目录」查看账户和经典视图。在手机上翻页时，反向滑动可以把正在翻动的书页拉回来。'},
    {audience:'teacher',art:'book',title:'核对后发布',text:'确认窗直接显示作业名称。逐项补齐必填内容时，错误计数同步减少。'},
    {audience:'student',art:'book',title:'回看整份作业',text:'可以一次展开各题。进入错题订正后再返回，继续查看原题的位置。'}]
},{
  id:'2026-11-19-classroom-motion',date:'2026-11-19',title:'课堂工作台与互动需求图',
  items:[{audience:'teacher',art:'book',title:'直接返回发布步骤',text:'核对答案和确认发布时可返回题纸。班级成绩矩阵支持悬停或键盘查看原始分数。'},
    {audience:'student',art:'book',title:'移动需求曲线',text:'在微观 Unit 2 的需求与均衡课中移动曲线，观察价格与数量。订正结果会同时标明保存状态。'}]
},{
  id:'2026-11-19-notebook-task-return',date:'2026-11-19',title:'办完待办，回到书桌原页',
  items:[{audience:'student',art:'book',title:'交卷后看下一份',text:'从书桌点进作业，交卷后点「返回书桌」就能看到下一份待交作业。全部完成后，纸面留白。'},
    {audience:'teacher',art:'book',title:'批阅进度同步到书桌',text:'从书桌进入批阅或复核，发布成绩后可继续处理同组提交，也可返回书桌查看最新数量。'}]
},{
  id:'2026-11-19-notebook-task-links',date:'2026-11-19',title:'从书桌直接处理待办',
  items:[{audience:'student',art:'book',title:'直达待交作业',text:'轻点书桌纸件上带下划线的作业名称，直接进入作答页。'},
    {audience:'teacher',art:'book',title:'分别查看批阅与复核',text:'点纸件上的待办可打开相应的学生提交列表。点纸件其他位置，仍会进入教师工作台。'}]
},{
  id:'2026-11-19-notebook-task-light',date:'2026-11-19',title:'书桌上的待办',
  items:[{audience:'student',art:'book',title:'下一份作业',text:'作业入口会写上最近待交的作业和截止时间。手机上的台灯已移到书页外。'},
    {audience:'teacher',art:'book',title:'待批阅与复核',text:'教师入口会显示需要你处理的提交数量。没有待办时，纸面留白。'}]
},{
  id:'2026-11-19-notebook-paper-goods',date:'2026-11-19',title:'书桌上的四份纸件',
  items:[{audience:'all',art:'book',title:'资料与竞赛',text:'翻到资料页，可从档案夹进入资料库，从行情单进入 NEBS 比赛。右页的供需方格纸和趋势图分别通往微观与宏观学习材料。'}]
},{
  id:'2026-11-19-notebook-rapid-swipe',date:'2026-11-19',title:'快速滑动也能继续翻页',
  items:[
    {audience:'all',art:'book',title:'连续滑动与反向翻页',text:'翻页动画还在进行时，可以继续滑动。笔记本翻完当前页后会接着处理下一次滑动。'}
  ]
},{
  id:'2026-11-19-notebook-motion',date:'2026-11-19',title:'换页时，书签留在纸页之间',
  items:[
    {audience:'all',art:'book',title:'手机翻页与合书',text:'横向滑动书页可翻页。在第一页向右滑动即可合上笔记本。'},
    {audience:'all',art:'news',title:'阅读更新后回到原页',text:'从书签打开更新日志，点「返回原页」回到阅读位置。发布新的更新时，便签上的红点会重新亮起。'}
  ]
},{
  id:'2026-11-19-notebook-journal',date:'2026-11-19',title:'夹在笔记本里的更新日志',
  items:[
    {audience:'all',art:'book',title:'从页角翻开与合上',text:'点封面右下角的箭头打开笔记本。在第一页再往前翻，就会合上封面。'},
    {audience:'all',art:'news',title:'最新变化',text:'点露在书边的便签查看本次更新。向右翻可读到以往的记录，再点便签可回到刚才的位置。'}
  ]
},{
  id:'2026-11-19-correction',date:'2026-11-19',title:'订正后即可核对答案',
  items:[
    {audience:'all',art:'book',title:'保留原成绩与订正记录',text:'选择题保存订正后显示本次对错及正确选项。简答题有参考答案时可对照，没有可靠答案时显示待核对。'},
    {audience:'teacher',art:'news',title:'两种布置方式',text:'新建作业时可直接选择在线作答或上传作答。'}
  ]
},{
  id:'2026-11-18-shared-question-view',date:'2026-11-18',title:'作业和模考使用同一套答题界面',
  items:[
    {audience:'all',art:'book',title:'书架与游戏大厅可直接返回一页通',text:'进入 Bookself 书架或 EconQuest 探险大厅后，可在首页点击「返回一页通」。'},
    {audience:'student',art:'news',title:'跨页材料、题号与答题结果',text:'作业和模考使用同一套题面工具。图片加载失败时可原地重试，交卷后用颜色和符号区分满分与失分。'},
    {audience:'student',art:'news',title:'模考可向 Mike 提问',text:'自主模考中可以使用 Mike，经济关键词会用中英双语呈现。'},
    {audience:'teacher',art:'roster',title:'查看模考次数与成绩趋势',text:'「自主模考统计」按名册显示交卷次数和最近成绩走势，点击数字可查看记录。章节方块的填充高度表示参与覆盖率，填充颜色表示正确率。'}
  ]
},{
  id:'2026-11-18-paper-tools',date:'2026-11-18',title:'整份作业连续回看',
  items:[
    {audience:'all',art:'book',title:'原题和成绩排在一起',text:'在学生成绩里打开「作业回顾」，可以从第一题连续看到最后一题，也可以只看失分题。'},
    {audience:'student',art:'news',title:'在题面上做记号',text:'点「高亮」后拖过文字或题图，点「撤销」可移除最近一笔。标注保存在当前设备。同伴思路从右侧打开。'}
  ]
},{
  id:'2026-11-18-live-wardrobe',date:'2026-11-18',title:'伙伴手册与保存的穿搭',
  items:[
    {audience:'all',art:'book',title:'在原有菜单中返回一页通',text:'在 Bookself 的账号或阅读目录、EconQuest 的账号或闯关暂停菜单里，选择「返回经济一页通」。'},
    {audience:'student',art:'news',title:'同步你在 EconQuest 保存的穿搭',text:'打开 Mike 后，点聊天标题下的「伙伴手册」即可查看当前来源、好感度和其他装扮。'}
  ]
},{
  id:'2026-11-18-reader-quest',date:'2026-11-18',title:'书架、闯关与伙伴装扮',
  items:[
    {audience:'all',art:'book',title:'从书架和探险返回一页通',text:'在书架或探险首页点「← 一页通」。闯关中也可以暂停后返回。'},
    {audience:'student',art:'news',title:'Mike 的探险装扮',text:'在伙伴手册中换上 EconQuest 装扮。闯关时向 Mike 提问，聊天按键只用于对话。'}
  ]
},{
  id:'2026-11-18-peer-review',date:'2026-11-18',title:'同伴思路与对话工具更新',
  items:[
    {audience:'student',art:'book',title:'同伴思路先审核再发表',text:'分享或修改的正文经 DeepSeek 审核通过后，同班同学才会看到。退回后可以继续修改。'},
    {audience:'teacher',art:'roster',title:'题目诊断表更紧凑',text:'直接点题号查看原题，列表集中显示得分表现、样本与选项分布。'},
    {audience:'all',art:'news',title:'对话工具收进菜单',text:'在 Mike 的输入框旁添加截图或页面引用，在右上角对话菜单中查看历史。'}
  ]
},{
  id:'2026-11-18-class-scope',date:'2026-11-18',title:'按班查看教学数据',
  items:[
    {audience:'teacher',art:'subjects',title:'选班即可查看',text:'选择宏观班或微观班后，作业列表、模考统计与拓展学习记录自动使用该班范围。'},
    {audience:'teacher',art:'roster',title:'提交人数对应班级名单',text:'点多班作业的提交或录分人数，直接打开这个班的名单。班级报告和历史记录集中在「学情报告」。'}
  ]
},{
  id:'2026-11-18-shared-teaching',date:'2026-11-18',title:'教师共用教学资源',
  items:[
    {audience:'teacher',art:'book',title:'教学包与题库对教师开放',text:'所有教师可查看共用教学资料、选题组卷，以及向自己的班级开放资料。'},
    {audience:'teacher',art:'roster',title:'线下作业显示录分状态',text:'作业管理和成绩名单按已录分与待录分显示，0 分计为已录分。'}
  ]
},{
  id:'2026-11-18-study-workflow', date:'2026-11-18', title:'逐题收藏、交流与复习',
  items:[
    {audience:'student',art:'book',title:'书签与模考错题',text:'作答时可逐题收藏。从错题本回看书签和正式作业、模考的失分记录。同一道题合并为一张卡片。'},
    {audience:'student',art:'news',title:'同伴思路',text:'在允许交流的作业里保存自己的尝试，再打开「同伴思路」，查看本班的解题方法。'},
    {audience:'teacher',art:'roster',title:'自主模考统计与学情报告',text:'查看独立的模考统计。在新版学情报告里核对依据、编辑文案并发布。'}
  ]
},{
  id:'2026-11-18-workspace-colors', date:'2026-11-18', title:'工作台换上了新的阅读配色',
  items:[
    {audience:'teacher',art:'roster',title:'导航与教学内容分区',text:'深蓝色区域用于导航，当前入口反白。作业、名单和报告使用白底，成绩分档与交未交仍沿用原来的颜色。'},
    {audience:'student',art:'book',title:'更容易看清当前选择',text:'从深蓝色导航切换课程与作业。答题时，选中的选项会变为深蓝底白字，排除项仍有删除线。'}
  ]
},{
  id:'2026-11-18-companion', date:'2026-11-18', title:'伙伴手册与班级提交',
  items:[
    {audience:'student',art:'book',title:'和 Mike 一起学经济',text:'每次完成经济学提问或相关追问可累积好感度。点聊天标题下的称号查看进度、换头像。'},
    {audience:'student',art:'subjects',title:'作业卡片标明学科',text:'绿色是 AP 宏观，蓝色是 AP 微观。离开不限时自主模考后，也可以继续向 Mike 学经济。'},
    {audience:'teacher',art:'roster',title:'按班级查看提交',text:'打开作业的学生提交页，选择班级。已交、未交、已出分人数与下方名单会一起更新。'},
    {audience:'all',art:'news',title:'随时回看更新',text:'在任意工作台点 Mike，再点「更新」。同一账号读过的更新在其他入口也会同步。'}
  ]
}];
export const stages=[
  {at:0,name:'初识',prop:'经典课堂'}, {at:20,name:'好奇同桌',prop:'图书馆学者'},
  {at:40,name:'学习搭档',prop:'峡谷探险家'}, {at:65,name:'研究伙伴',prop:'星空观测者'},
  {at:85,name:'经济学挚友',prop:'地底寻宝者'}
];
export function profileView(profile={},role){
  const points=profile.points||0, level=stages.filter(s=>points>=s.at).length-1;
  const editions=releases.map(r=>({...r,items:r.items.filter(i=>i.audience==='all'||i.audience===role)})).filter(r=>r.items.length);
  return {appearanceKey:profile.id,student:role==='student',points,level,equipped:profile.equipped||0,appearanceSource:profile.appearanceSource==='partner'?'partner':'quest',stages,editions,unread:editions.some(r=>!(profile.read||[]).includes(r.id))};
}
export function awardPoint(profile,at=new Date()){
  const day=new Date(at.getTime()+8*3600000).toISOString().slice(0,10);
  if(profile.day!==day){profile.day=day;profile.daily=0;}
  if((profile.daily||0)<5&&(profile.points||0)<100){profile.points=(profile.points||0)+1;profile.daily=(profile.daily||0)+1;}
}
