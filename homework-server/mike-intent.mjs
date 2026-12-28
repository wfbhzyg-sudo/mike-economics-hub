import {classKey,singleClassCourse,namedCourse} from '../homework/course-scope.js';
import {assert} from './validation.mjs';

const bank='/teacher/#bank';
export const gradeLink=['学校连接与规则','/assets/course-center/index.html?grade=1&from=teacher'];
export function guidance(text,t,a){
 const cls=t.classId&&encodeURIComponent(t.classId);
 if(/登分|成绩册|学校连接|上传成绩/.test(text))return ['在这里说出计分、缺交和迟交规则即可试算。正式登记还需要学校连接与独立授权。',gradeLink];
 if(/题单|课堂讲评/.test(text))return ['说“把最近一周正确率低于 40% 的选择题收到新题单”，即可按当前班作业首答整理。',['课堂讲评','/teacher/#lecture']];
 if(/批阅|批改|打分/.test(text))return ['在批阅里选择本班作业，复核答案和评语，再单独发布成绩。',['查看待批作业','/teacher/#work/reviews'+(cls?'/class/'+cls:'')]];
 if(/订正/.test(text))return ['在订正里逐条查看原答、订正与审核意见。',['查看待审订正','/teacher/#corrections/todo'+(cls?'/guide/'+cls:'')]];
 if(/学情|分析|错题|进步/.test(text))return ['直接告诉我班级和作业，我会按有效首答统计。也可以查看班级矩阵。',['查看班级学情','/teacher/#analytics/matrix']];
 if(/看到|找到|在哪|哪里/.test(text)&&/作业|试卷/.test(text))return [a?'可从作业管理查看「'+a.title+'」，也可以在当前对话里继续处理。':'在作业管理选择教学班，查看草稿与已发布作业。',a?paperLink(a):['作业管理','/teacher/#work/assignments']];
 if(/发|布置/.test(text))return ['告诉我发给哪个班和截止时间，核对范围、份数和时间后确认一次。未确认不会发送。',paperLink(a)];
 if(/换|替/.test(text))return ['展开题单，点对应题目的“换题”。也可以说“换第 12 题”。共用材料需整组核对。',paperLink(a)];
 return [a?'当前是「'+a.title+'」。可在这里继续调整，或打开原界面。':'告诉我学科、单元和题数即可组卷。备课时补充主题和时长。',paperLink(a)];
}
export function paperLink(a){
 return a?[a.published?'查看作业管理':'手动编辑这份作业',a.published?'/teacher/#work/assignments':'/teacher/#work/edit/'+encodeURIComponent(a.id)]:['打开题库',bank];
}
const digits='零一二三四五六七八九十';
export function numberOf(s){
 if(/^\d+$/.test(s))return Number(s);
 if(s==='两')return 2;
 if(s.includes('十')){const [l,r]=s.split('十');return (l?digits.indexOf(l):1)*10+(r?digits.indexOf(r):0)}
 return digits.indexOf(s);
}
const normalize=s=>s.toLowerCase().replace(/\s/g,'').replace(/[一二三四五六七八九十两]+(?=班|道|题|分钟|单元|点)/g,numberOf);
export function resolveClass(classes,origin,input,text){
 const s=normalize(text),course=namedCourse(text);
 if(!input.classId&&/(?:\d+班.{0,6}\d+班|\d+[、和及与]\d+班)/.test(s))return {choose:true,matches:classes};
 // A prefix of a different class, Topic number or question count is not a class.
 const explicit=s.match(/(\d+)班/)?.[1]||s.match(/(?:发给|发到|布置给|微观|宏观)(\d+)(?![\d.．道题分钟点单元人]|mcq|frq)/u)?.[1];
 const named=classes.filter(c=>{
   const name=normalize(c.name||'');
   if(!name)return false;
   for(let i=s.indexOf(name);i!==-1;i=s.indexOf(name,i+1)){
     if(/^\d/.test(name)&&/\d/.test(s[i-1]))continue;
     if(/\d$/.test(name)&&/^(?:[\d.．道题分钟点单元人]|mcq|frq)/.test(s.slice(i+name.length)))continue;
     if(explicit&&/\d+(?:班|$)/.test(name)&&name.match(/(\d+)(?:班|$)/)[1]!==explicit)continue;
     return true;
   }
   return false;
 });
 const target=input.classId||origin;
 if(input.classId){
  const selected=classes.find(c=>c.id===input.classId);
  assert(selected,'请选择本人班级',403);return selected;
 }
 if(course==='mixed')return {choose:true,matches:classes};
 let matches=named.length?named:classes.filter(c=>(!course||course==='mixed'||singleClassCourse(c)===course)&&
   (!explicit||normalize(c.name).match(/(\d+)(?:班|$)/)?.[1]===explicit));
 if(!explicit&&!named.length){
   if(!course&&!target&&!/本班|当前班/.test(s)&&/布置|发布|发给|错在|未交|学情|分析/.test(s)&&matches.length>1)return {choose:true,matches};
   if(!course&&!target&&!/本班|当前班/.test(s)&&matches.length>1)return null;
   const prior=matches.find(c=>c.id===target)||matches.find(c=>classKey(c.id)===classKey(input.hint));
   if(prior)return prior;
 }
 if(explicit&&!matches.length)return {choose:true,matches:classes.filter(c=>!course||singleClassCourse(c)===course)};
 if(matches.length===1)return matches[0];
 if(explicit||named.length||matches.length>1&&/昨天|分析|发给|布置|未交|批阅|订正|学情/.test(text))return {choose:true,matches};
 return null;
}
export const commandText=text=>text.trim().replace(/[。.!！]+$/u,'').trimEnd();
export function intent(raw,t={}){
 const s=normalize(commandText(raw));
 if(/(?:修改|改|删|添加|替换).*(?:平台原题|题库|底层|源码)|源码|平台.*(?:改|答案)|替另|别的老师|其他老师|给自己开通/.test(s))return 'deny';
 if(/^(?:确认|取消)(?:发布|布置|定时)?.*(?:吗|么|嘛|[？?])$/.test(s))return 'help';
 if(/先别发|不要发|别发|不发了|不要布置|别布置|不发布|取消(?:发布|布置|确认|定时)?$|停止发送/.test(s)&&!/换|减到/.test(s))return 'cancel';
 if(/题单|讲评单/.test(s)&&/正确率|答对率/.test(s)){
   if(/怎么|如何|不要|别|不想|不用|无需|能否|可不可以|能不能|先看|假如|如果|只看|不建|不生成|不创建|[吗么嘛？?]$/.test(s))return 'help';
   if(/收录|新建|建一|收进|整理|生成|加入|收到|放进|加到|放到|做一|建个|帮我/.test(s))return 'lecture';
 }
 if(/备课|备一节|帮我备/.test(s)&&/错在哪里|错在哪|错在什么|哪里错/.test(s)&&!/怎么备|如何备|不要备/.test(s))return 'lesson';
 if(/怎么(?:样|了)|谁没交|谁还没交|有哪些同学没交|上次作业|昨天的作业/.test(s)&&!/备|组|出|发|换|如何|在哪|不要/.test(s))return 'analyze';
 if(/怎么(?:发|换|操作|布置|查看|打开|给|把|用|改|登|上传|找)|如何(?:发|换|操作|布置|查看|打开|给|把|用|改|登|上传|找)|在哪|哪里|打开|入口|可不可以|能不能|能否|如果|模拟一下|只看看|会怎样|先别|不要|别给|不想/.test(s)&&!/(先别发|不要发).{0,8}换/.test(s))return 'help';
 if(/^(?:确认发布|确认布置)(?:至|到|给)?[^，。？！?!]*$/.test(s))return 'confirmText';
 if(/资料|课件|答疑/.test(s)&&/撤回|取消开放|停止开放/.test(s))return 'unshare';
 if(/资料|课件|答疑/.test(s)&&/开放|分享|发布到|发给/.test(s))return 'share';
 if(/投屏|开始投|投到|开始放映/.test(s))return 'project';
 if(/撤销|回到上一版|恢复上一版/.test(s))return 'undo';
 if(/登分|补登|漏登|上传成绩|同步成绩|学校成绩册|成绩同步|自动记分/.test(s))return 'grade';
 if(/暂停.*(?:计划|每周|周练)|停掉周练/.test(s))return 'pause';
 if(/每周|每星期/.test(s))return 'schedule';
 if(/以后.*分钟|清除.*偏好/.test(s))return 'preference';
 if(/撤回|下架/.test(s))return 'withdraw';
 if(/勘误|有错|切错/.test(s))return 'issue';
 if(/换|替掉/.test(s)&&/题|最后/.test(s))return 'swap';
 if(/减少到|减到|缩到|缩减至/.test(s)&&/题|道/.test(s))return 'reduce';
 if(t.lesson&&/\d+分钟/.test(s)&&/改成|缩短|压缩|只有|调整为/.test(s))return 'retime';
 if(/备课|备一|备.{0,12}课|备.{0,8}节|讲稿|教案|备下|准备下节|上节课|备明天|上.{0,16}课|设计.{0,10}课|课件|投影片|帮我备|讲评课/.test(s))return 'lesson';
 if(/复测|变式|补练/.test(s))return 'retest';
 if(/(?:发给|发到|布置|发布).{0,15}(?:本班|全班|答错|错答|这些|这\d+人)|^发给/.test(s)&&!/组卷|出题|出\d+道/.test(s))return 'preview';
 if(/组卷|出题|出.{0,16}(题|卷)|\d+(道|题|mcq|frq)|套.{0,6}卷|生成.*练习/.test(s))return 'draw';
 if(/布置|发给|发到|发布|发吧|发这|照旧发|安排作业/.test(s))return 'preview';
 if(/分析|上次|昨天|表现|正确率|未交|哪题|错得|错在|讲什么|重讲|学情|怎么样|订正|批阅|进步|好了吗|反馈|家长|退出题|漏批|复盘/.test(s))return 'analyze';
 if(t.lesson&&/\d+分钟/.test(s))return 'retime';
 return 'help';
}
export function parseText(raw){
 const text=raw.replace(/[一二三四五六七八九十两]+(?=\s*(?:分钟|道|题|单元|点))/g,numberOf);
 return {text,minutes:Number(text.match(/(\d+)\s*分钟/)?.[1]),count:Number(text.match(/(\d+)\s*(?:题|道)/)?.[1]),
   topic:text.match(/(?:topic\s*)?(\d+\.\d+)/i)?.[1]};
}
export function when(text){
 const times={},offset=28800000;
 const today=new Date(Date.now()+offset);
 let plus=0;
 assert(!/(?:\d+月\d+[日号]|\d{4}[-/]\d{1,2}[-/]\d{1,2})/.test(text),'请用今天、明天、后天或星期说明时间，或手动指定日期');
 const normalized=text.replaceAll('星期','周').replace(/([今明])([早晚])/g,(_,day,period)=>day+'天'+(period==='晚'?'晚上':'早上'));
 for(const m of normalized.matchAll(/(今天|明天|后天|下?周[一二三四五六日天])?\s*(下午|晚上|上午|早上|凌晨|中午)?\s*(?<![\d.])(\d{1,2})(?:点(半|\d{1,2}分?)?|[:：](\d{2}))(?!\d)\s*(截止|收|开放|发布|发给|发|布置)?/g)){
   const [,date,period,hour,part,colon,label]=m;
   if(!date&&!period&&!label)continue;
   const minute=part==='半'?30:Number(colon||part?.replace('分','')||0);
   let h=Number(hour);
   assert(h<24&&minute<60&&!(period==='凌晨'&&h>12),'请核对时间');
   if(h<12&&(['下午','晚上'].includes(period)||period==='中午'&&h<6))h+=12;
   if(period==='凌晨'&&h===12)h=0;
   if(date?.includes('周')){
     const day='日一二三四五六天'.indexOf(date.at(-1))%7;
     const dow=today.getUTCDay();
     plus=date.startsWith('下')?7+(day||7)-(dow||7):(day-dow+7)%7;
   }else if(date)plus=({今天:0,明天:1,后天:2})[date];
   const d=new Date(today);
   d.setUTCDate(d.getUTCDate()+plus);d.setUTCHours(h,minute,0,0);
   const key=/截止|收/.test(label||'')?'dueAt':'opensAt';
   assert(!times[key],'请分别注明一个开放时间和一个截止时间');
   times[key]=new Date(d-offset).toISOString();
 }
 return times;
}
