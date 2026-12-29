import { letters, report } from './lesson.js';

const desk=(file,label,x=50,y=50)=>({file,label,type:'desk',x,y});
const phone=(file,label='教师手机')=>({file,label,type:'phone'});

// Captures use the same ticket price and vote across the two chapters.
export function classroom(state){
  const {q, pick}=state, choice=letters[pick], key=q.price+choice;
  const {votes}=report(state);
  const board=file=>({file,label:'教室大屏',type:'board'});
  return [
    ['手机翻课件','手机配对教室大屏，选好班级，打开供需图。',phone('remote'),board('first')],
    ['走到后排，翻到下一页',`老师翻到第 2 页，全班一起看 ${q.price} 元这条限价线。`,phone(q.price+'-remote-phone'),board(q.price+'-second')],
    ['发题前，自己先看一眼','老师手机上有参考答案，教室大屏只显示题面。',phone(q.price+'-peek'),board(q.price+'-second')],
    ['还差一份',`小禾选了 ${choice}，还没点提交。老师已经能看到另外 27 人的选择。`,phone('wait'),phone(key+'-student','学生手机')],
    ['28 人交齐了',`小禾提交后，${choice} 变成 ${votes[pick]} 票。老师先收题，大屏暂时保密。`,phone(choice+'-collected'),phone(choice+'-closed','收题后')],
    ['展示分布，先不说答案',`A 有 ${votes[0]} 票，B 有 ${votes[1]} 票，C 有 ${votes[2]} 票。先请两边的同学说说理由。`,phone(choice+'-published'),board(key+'-board')],
    ['揭晓答案',`最多成交 ${q.supply} 张。全班 ${votes[0]} 人答对，小禾${pick?'第一次选了 '+choice:'也答对了'}。`,phone(choice+'-teacher'),board(key+'-answer')],
    ['下课，留好下次要讲的题','课堂小结里能把这道题加入讲评题单。课后再用同一道题留作业。',phone(choice+'-summary','课堂小结')]
  ];
}

// x/y mark the centre of interest for narrow screens. Keep the original
// capture intact so the reader can pan or switch back to the full page.
export function correction({q,pick}){
  const letter=letters[pick];
  const frame=(part,x,y,label='学生端')=>desk(q.price+letter+'-'+part,label,x,y);
  const shots=[
    ['接到同一道课后练习',`限价 ${q.price} 元，有人想买 ${q.demand} 张票，卖家能提供 ${q.supply} 张。最多能卖出多少张？`,desk(q.price+'-try','学生端',24,26)],
    ['小禾选好答案',`小禾选了 ${letter}，也就是 ${q.options[pick]} 张。切换选项，可以换一种答法。`,frame('choice',72,28)],
    ['交卷前，检查有没有漏题','答题卡上已答 1 题、未答 0 题。确认后交卷。',frame('confirm',50,48)],
    pick?['这题得了 0 分','成绩单里保留首次得分。跟着「去订正」回到这道错题。',frame('receipt',27,35)]:
      ['第一次就答对了',`A · ${q.supply} 张，得 1 分。没有错题，小禾可以直接结束这次练习。`,frame('receipt',27,35)]
  ];
  if(pick)shots.push(
    ['对着原答找原因',`小禾第一次选了 ${letter}。原题和原答留在左边，右边可以手写、打字、拍照或录音。`,frame('correct',35,31)],
    ['改选 A，写下理由',`想买票的人再多，也只能买到卖家拿出来的 ${q.supply} 张。`,frame('student-after',69,33)],
    ['老师核对两次作答','老师看到原答、改选的答案和理由，可以通过，也可以退回请学生补充。',frame('verify',68,39,'教师端')],
    ['通过后保留订正记录','老师仍然能在全部记录里查到小禾第一次的选择和这次的解释。',frame('teacher-after',67,37,'教师端')],
    ['小禾看到补回的 1 分','这份作业开启了订正补分。首次得分仍是 0，订正加 1 分，当前得分 1/1。',frame('credit',27,34)]
  );
  return shots;
}

const teacher=(file,x,y)=>desk('teacher-'+file,'教师端',x,y);
const student=(file,x,y)=>desk('student-'+file,'学生端',x,y);
const prep=(file,x,y)=>desk('prep-'+file,'教师端',x,y);
const scan=(a,b,labelA,labelB)=>[phone('scan-'+a,labelA),phone('scan-'+b,labelB)];
const mock=(file,x,y)=>desk('mock-'+file,'学生端',x,y);
export const slides=[
  ['先看这节课要讲什么','在 AP 微观的第二单元选 2.1 Demand，翻看学习重点和教学目标。',teacher('guide',64,34)],
  ['用一杯冰咖啡开场','单价从 6 美元降到 3 美元，销量从 100 杯涨到 250 杯。下一周又遇到热浪。',teacher('showdeck',64,66)],
  ['先把问题留给学生','降价和高温，哪一个让我们沿着曲线移动？哪一个让整条曲线移动？',teacher('step2',64,72)],
  ['再往前一步，看分析','价格变化引起需求量变化。天气变化改变人们的购买意愿，需求曲线向右移。',teacher('step3',64,78)],
  ['切换中文，停在同一步','切换语言，仍在第一页的第三步。师生可以对照刚才的英文术语。',teacher('bilingual',64,67)]
];
export const assignment=[
  ['从题库找题','在 AP 微观题库里找到供给与需求的练习，点题号旁的加号。',prep('bank',28,32)],
  ['把第一题放进试卷','右边出现已选题目。摊主愿意卖 180 杯，顾客只想买 150 杯，价格会怎样变化？',prep('single',77,28)],
  ['再加一道供给题','黄豆降价对豆浆供给有什么影响？第二题选好，两道题的顺序也能调整。',prep('two',77,35)],
  ['选班，给练习起名','选中微观演示班，填好标题「微观随堂练习 · 供给与需求」。',prep('namepaper',48,42)],
  ['发出前，用学生视角验卷','核对题面和选项，再检查接收班级与人数。',prep('studentcheck',35,38)],
  ['学生收到了两道题','发出练习后，小禾在待完成列表里看到了同一个标题，作答进度为 0/2。',desk('prep-received','学生端',31,32)]
];
export const paper=[
  ['跟 Mike 说一句，上传扫描件','“帮我收卷并批阅，空白卷先放着。”对话里就能选择 PDF 或照片。',...scan('mike','intake','告诉 Mike','上传答卷')],
  ['6 页扫描件，有 2 题待核','老师从待核列表打开题目，直接看学生写下的算式。空白卷先保留。',...scan('hold','answer','整理结果','原始作答')],
  ['老师确认这一题给几分','输入「第 2 题给 1 分」，核对原图后保存。两题复核完，甲同学得了 3/9。',...scan('score','passed','核对分数','复核完成')],
  ['只发布核实过的那一份','先看发布名单，再确认。甲同学收到站内成绩，疑似空白和未匹配的两份暂缓。',...scan('send','issued','发布前确认','发布结果')]
];
const frq=(file,x,y,teacher=false)=>desk('frq-'+file,teacher?'教师端':'学生端',x,y);
export const grading=[
  ['奶茶店的成本变了','牛奶涨价，奶茶的供给与均衡怎么变？小禾一边看题，一边在右侧答题纸作答。',frq('start',26,26)],
  ['把判断和图画在同一张纸上','先写出成本上升的影响，再画出供给曲线从 S0 向左移到 S1。',frq('paper',74,61)],
  ['提交后先收到回执','原件已保存，老师还没有给分。小禾能看到提交状态和交上去的那一页。',frq('sent',33,36)],
  ['老师收到这一份作答','在批阅列表里看到小禾的名字和作业标题，打开待复核的简答题。',frq('list',34,22,true)],
  ['对着原题读作答','一边看小禾的解释和供需图，一边对照题目。右侧的分数栏还空着。',frq('review',48,29,true)],
  ['在供给曲线旁标出评语','老师给出 3 分，点到图上写评语。此时批注只对老师可见。',frq('note',59,74,true)],
  ['发布成绩与批注','这份作答已从待复核列表移走，老师收到发布成功的提示。',frq('post',41,35,true)],
  ['小禾收到 3/3 和一处批注','回到同一份作业，分数和老师的批注入口都在成绩单上。',frq('return',30,37)],
  ['老师的评语落在图上','“从成本上升推到供给左移，图与结论一致。”小禾能看出老师指的是哪一条线。',frq('read',80,23)],
  ['回到整页检查图和文字','切到整页，原答和批注一起保留。',frq('whole',44,46)]
];
export const feedback=[
  ['查看班里的市场均衡练习','一行一位学生，一列一份作业。打开「校园午餐」这一列，查看全班表现。',teacher('gradebook',78,34)],
  ['把第 5 题留给下节课','全班 10 人作答，作业均分 72%。第 5 题正确率只有 50%，值得再讲一次。',teacher('pupil',61,52)],
  ['学生看到自己的变化','演示学生做完 4 次练习，平均得分率 91.7%，订正补回了 2 分。',student('progress',44,33)],
  ['点开这份 5/5 的成绩单','在「校园午餐」的成绩明细里，逐题查看得分。',student('receipt',79,30)],
  ['回到薄弱章节','从学情里的薄弱章节进入专项模考，选中 2.1 Demand。',student('plan',35,36)],
  ['为自己定个时间','选 10 道题，切换到倒计时，按自己的节奏安排练习。',student('settime',79,35)],
  ['翻看上一次模考','这是之前一份覆盖两个章节的试卷，成绩 7/10。',student('exams',50,49)]
];
export const exam=[
  ['给小禾选 5 个知识点','从老师开放的章节里，选需求、供给、市场均衡等 5 个知识点。',mock('ready',36,43)],
  ['10 道题，倒计时 25 分钟','检查范围、题量和计时方式，开始这次自主模考。',mock('clock',78,45)],
  ['从鲜花市场的变化开始','左边读题，右边作答。考试期间，计时和保存状态一直在顶部。',mock('begin',26,29)],
  ['先排除 A，再选 D','小禾把第一题标记起来，准备交卷前再核一次。',mock('picked',73,28)],
  ['答题卡上查漏补缺','10 题已答，0 题未答，1 题有标记。点题号就能回看。',mock('card',50,50)],
  ['最后一次确认','可以返回继续作答，也可以确认交卷。',mock('mockconfirm',50,55)],
  ['得了 8 分，看看丢在哪儿','成绩页按知识点展开这份卷子的表现，标记过的那道题答对了。',mock('mockresult',32,30)],
  ['两道错题接着改','对照原来的选择和正确选项，回看学习重点，也可以直接去订正。',mock('mockwrong',67,37)]
];
