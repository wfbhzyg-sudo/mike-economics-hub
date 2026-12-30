// Synthetic records for narrow and wide report layout regression checks.
import {renderStudentReport} from '../../homework-server/student-report-view.mjs';

export function renderSample({readOnly=true,subjects=1}={}){
  const at='2026-12-30T04:30:00Z';
  const date=n=>new Date(Date.parse(at)-n*86400000).toISOString();
  const name='示例同学 Alexandra Chen';
  const homeroom='高二（3）班';
  const classNames=['微观经济学 A 班','AP Economics · 周三提高班'];
  const scores=[null,100,91.5,89,72,0,90,88,99,100,100,100,100];
  const cells=scores.map((total,i)=>({
    status:i===0?'todo':i===6?'missing':'graded',
    assignment:{id:'a'+i,title:['第 4 单元 · 不完全竞争 FRQ','微观经济学阶段检测','生产成本与利润最大化 · Production, Cost and Perfect Competition','完全竞争市场','厂商短期供给曲线','市场结构','弹性与税收归宿'][i]||'概念辨析 '+i,
      dueAt:date(i-1),assessmentCategory:i===1?'midterm':i>8?'unit-test':'homework',allowLate:true,lateUntil:date(-4)},
    record:{grade:{total,maxPoints:100,scoreSources:{original:i===2?72.5:total,recovered:i===2?19:0}},effective:{},attempts:[]}
  }));
  const topics=[13,5,11,4,8].flatMap((n,j)=>Array.from({length:n},(_,i)=>({
    unit:'micro-unit-'+(j+1),id:(j+1)+'.'+(i+1),band:{value:25+i*5,level:i%5+1},earned:2,possible:5,count:5,
    titleZh:['生产可能性曲线','市场均衡与公共政策','短期和长期成本'][i]||'供给与需求',
    titleEn:['Production Possibilities Curve','Market Equilibrium and Public Policy','Short-Run and Long-Run Costs'][i]||'Supply and Demand'
  })));
  const bins=[3,4,6,5,9].map((count,i)=>({count,from:20*i,to:20*i+20}));
  const course={course:'micro',label:'AP 微观经济学',classNames,average:85,trend:5.2,graded:11,verified:12,waiting:3,cells,
    latestExam:{title:'AP 微观经济学阶段检测 · 第四单元综合应用',score:100,max:100},
    mockHistory:[100,98.5,91.7,0,98.5,100,87.5].map((rate,i)=>({id:'m'+i,rate,date:date(i),seconds:840})),
    chapters:{topics,weak:topics.slice(0,3),coverage:{}},
    evidence:{index:{value:85,level:4},axes:[5,4,3,2].map((band,i)=>({skill:i+1,band,value:band*18,count:10})),breakdown:[{count:4,label:'作业',average:85,weight:'60%'}]},
    exams:[{n:27,title:'综合练习 · Market Structures',className:classNames[0],date:date(1),student:{rate:100,score:100,max:100},bins,meanRate:69,mean:69,max:100}],
    averages:[{n:27,className:classNames[0],bins,meanRate:83.8}]};
  const more=[['macro','AP 宏观经济学'],['psychology','AP 心理学'],['custom','跨学科学习与综合研究']];
  const report={at,name,homeroom,classNames,courses:[course,...more.map(([course,label])=>({course,label,average:86,cells:[],mockHistory:[],evidence:{index:{level:4,value:86}}}))].slice(0,subjects),period:'本学期',
    latestNote:{headline:'画图时先标好坐标轴，再用阴影标出利润区域。',nextSteps:[]}};
  const state={hasAI:true,openingText:'能用图形说明市场变化，近期答题步骤更完整了。复习时建议先辨别短期和长期条件，再说明成本曲线如何移动。',
    tasks:[{id:'demo',important:true,title:'复习厂商短期决策',text:'回看停产点与盈亏平衡点，分别用一句话解释两者的区别。',subject:course.label,due:date(-2)}]};
  return renderStudentReport(report,undefined,state,{readOnly});
}
