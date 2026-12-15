import {subjectInfo} from '../homework/subject-catalog.js';
import {submissionCloseTime} from '../homework/late-window.js';
import {correctionProgress} from '../homework/correction-progress.js';
export function recoveryLift(c){
  const {gain}=correctionProgress(c.cells.filter(c=>c.status==='graded').map(c=>c.record),[]);
  return gain===null?null:Math.round(gain*10)/10;
}

export const round=n=>Math.round(n*10)/10;
export const signed=n=>(n>0?'+':'')+n;
const clock=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
export const timeLabel=value=>Number.isFinite(Date.parse(value))?clock.format(Date.parse(value)):'';
export const shortTitle=text=>Array.from(String(text||'未命名作业')).slice(0,48).join('');
export const isOpenWork=cell=>cell.status!=='unassigned'&&cell.label!=='尚未开放'&&cell.status!=='absent'&&
  (!['missing','todo'].includes(cell.status)||online(cell));
export const online=cell=>!cell.assignment.offline&&cell.assignment.format!=='score';
export const missingWork=cell=>cell.status==='missing'&&online(cell)&&isOpenWork(cell);
export const pendingWork=cell=>cell.status==='todo'&&online(cell)&&isOpenWork(cell);
export const topicName=t=>[t.titleZh||t.name,t.titleEn].filter((x,i,a)=>x&&a.indexOf(x)===i).join(' · ');
export function canMakeUp(a,at){
  return a.allowLate&&Date.parse(at)<=submissionCloseTime(a);
}
export function workCounts(c){
  const rows=c.cells.filter(x=>online(x)&&isOpenWork(x));
  const submitted=rows.filter(x=>['graded','pending','attention'].includes(x.status));
  return {total:rows.length,submitted:submitted.length,late:submitted.filter(x=>x.late||x.record?.latest?.late).length,missing:rows.filter(missingWork)};
}
export function mockDelta(c){
  const rows=c.mockHistory||[];
  return rows.length>=2&&Number.isFinite(rows[0].rate)&&Number.isFinite(rows.at(-1).rate)?round(rows[0].rate-rows.at(-1).rate):null;
}
export function describe(c,includeMock=true){
  const {missing,submitted,total}=workCounts(c),lift=recoveryLift(c),delta=mockDelta(c);
  const details=[];
  if(total)details.push('已交 '+submitted+' / '+total+' 份');
  if(Number.isFinite(c.average))details.push('当前均分 '+c.average+'%');
  if(lift>0)details.push('订正使均分提高 '+lift+' 个百分点');
  if(includeMock&&delta===null&&Number.isFinite(c.mockHistory?.[0]?.rate))details.push('最近一次自主模考正确率 '+c.mockHistory[0].rate+'%');
  if(includeMock&&delta!==null)details.push('最近一次模考较首次'+(delta===0?'持平':(delta>0?'提高 ':'下降 ')+Math.abs(delta)+' 个百分点'));
  if(missing.length)details.push(missing.length+' 份逾期未交');
  const weakest=c.evidence?.axes?.filter(x=>x.band&&x.band<=2).sort((a,b)=>a.value-b.value)[0];
  const topic=c.chapters?.weak?.[0];
  const skill=weakest&&(subjectInfo(c.course)?.skills?.[weakest.skill-1]?.name||weakest.name);
  const focus=[skill,topic&&(topic.titleZh||topic.name)].filter(Boolean).join('和');
  return {details,focus,missing};
}
export function placement(c){
  const level=c.evidence?.index?.level;
  if(!Number.isInteger(level)||level<1||level>5)return '';
  const ap=subjectInfo(c.course)?.apReference&&['micro','macro'].includes(c.course);
  const target=level===5?'掌握扎实，下一步可加强限时练习和复盘':level===4?'已有较好的基础，可向第 5 档冲刺':level===3?'已建立基本框架，先逐个补齐薄弱环节，争取达到第 4 档':'处于基础搭建阶段，先落实按时提交和核心概念练习，再逐步提高';
  return (ap?'AP ':'')+'课堂参考 '+level+' 档，'+target+'。';
}
export function stageOpening(report){
  return report.courses.map(c=>{
    const {details,focus}=describe(c,report.includeMock!==false),level=placement(c);
    if(!details.length&&!level&&!focus)return '';
    return c.label+' · '+(details.length?details.join('，')+'。':'')+(focus?'建议优先巩固'+focus+'。':'')+level;
  }).filter(Boolean).join('\n');
}
export function buildWechatSummary(report,actionCount){
  const facts=report.courses.map(c=>{
    const {details,focus,missing}=describe(c,report.includeMock!==false);
    const key=details.filter(x=>!x.includes('逾期')&&!x.includes('已交'));
    if(c.evidence?.index?.level)key.unshift('课堂参考 '+c.evidence.index.level+' 档');
    if(!key.length&&details[0])key.push(details[0]);
    if(missing.length)key.push(missing.length+' 份逾期未交（《'+shortTitle(missing[0].assignment.title)+'》'+(missing.length>1?'等':'')+'）');
    if(focus)key.push('建议重点复习'+focus);
    return key.length?c.label+' · '+key.join('，')+'。':'';
  }).filter(Boolean);
  return ['家长您好，附上'+report.name+'的学习报告（'+report.period+'）。',facts.join(' ')||'目前可供评价的学习记录还较少，后续会随学习进度更新。',actionCount?'本周列出了 '+actionCount+' 项具体建议，欢迎和孩子一起选一项先完成。':'欢迎和孩子一起查看，有疑问可随时和老师沟通。'].join('\n');
}
