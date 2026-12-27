import {assert} from './validation.mjs';
import {hash} from './store.mjs';
import {libraryCourses} from '../homework/course-scope.js';
import {subjectInfo} from '../homework/subject-catalog.js';

const formats = ['student','book','sheets','teacher'];
const covers = ['compact','formal','ap','none'];
const templates = ['auto','brief','explain','calculate','graph','combined','essay'];
const sizes = ['auto','quarter','half','full','double'];
const allowed = (value, values) => {
  assert(values.includes(value),'请检查打印设置');
  return value;
};

// A page has four vertical slots. Keep a block intact, even if that leaves
// unused space on the preceding page. Never infer content from a scoring key.
function writtenLayout(q, override = {}) {
  const requested = allowed(override.template ?? 'auto', templates);
  const size = allowed(override.size ?? 'auto', sizes);
  const points = q.maxPoints;
  const style = requested !== 'auto' ? requested :
    /\b(draw|sketch)\b.{0,80}\b(graph|diagram|curve)\b|绘制.{0,12}图|画出.{0,12}图/i.test(q.prompt) ? 'combined' :
    /\b(calculate|compute)\b|计算出|列式计算/i.test(q.prompt) ? 'calculate' :
    points <= 2 ? 'brief' : points <= 5 ? 'explain' : 'essay';
  const slots = size !== 'auto' ? {quarter:1,half:2,full:4,double:8}[size]
    : {brief:1,explain:2,calculate:2,graph:2,combined:4,essay:4}[style];
  return {style,slots};
}

export function printPlan(raw, questions, units, title, edition) {
  assert(raw && typeof raw === 'object' && !Array.isArray(raw),'缺少打印设置');
  const format=allowed(raw.format,formats), cover=allowed(raw.cover,covers);
  const calculator=allowed(raw.calculator ?? 'auto',['auto','basic','graphing','none']);
  const {minutes=null,duplex=true,overrides={},qr=true}=raw;
  assert(typeof duplex==='boolean' && typeof qr==='boolean','打印选项无效');
  assert(minutes===null || (Number.isInteger(minutes)&&minutes>0&&minutes<=1440),'请填写 1–1440 分钟');
  assert(overrides && typeof overrides==='object' && !Array.isArray(overrides),'请核对简答题设置');
  for(const [key,v] of Object.entries(overrides)){
    assert(/^[1-9]\d*$/.test(key) && questions[Number(key)-1]?.type==='short' &&
      v && typeof v==='object' && !Array.isArray(v),'简答题题号已变化，请重新组卷',409);
  }
  const courses=libraryCourses(units);
  const [course,label]=courses.size===1 ? [...courses][0] : ['',courses.size?'跨学科':'综合练习'];
  const subject=(cover==='ap' ? subjectInfo(course)?.english : '') || label;
  const rows=questions.map((q,i)=>{
    const number=i+1;
    assert(Number.isFinite(q.maxPoints)&&q.maxPoints>0&&q.maxPoints===Math.round(q.maxPoints*100)/100,
      '第 '+number+' 题满分必须为正数，最多两位小数',409);
    if(q.type==='choice'&&q.answer&&q.choiceCount!==2)
      assert(q.options?.some(o=>o.label===q.answer),'请核对第 '+number+' 题的答案和选项',409);
    const row={number,points:q.maxPoints,ref:hash(JSON.stringify(edition?[edition,number,q.draftKey||q.libraryQuestionId,q.libraryVersion]:[q.libraryQuestionId,q.libraryVersion])).slice(0,24)};
    if(q.type==='short')return {...row,...writtenLayout(q,overrides[number])};
    const labels=(q.options||[]).map(o=>o.label);
    assert(labels.length>=2 && labels.length<=5 && labels.every(x=>/^[A-E]$/.test(x)) &&
      new Set(labels).size===labels.length,'请先核对第 '+number+' 题的选项',409);
    return {...row,labels,count:q.choiceCount===2?2:1};
  });
  const choices=rows.filter(q=>q.labels), written=rows.filter(q=>!q.labels);
  const sheets=[];
  for(let i=0;i<choices.length;i+=60){
    const items=choices.slice(i,i+60);
    sheets.push({type:'choice',items,columns:items.length<=10?1:items.length<=40?2:3});
  }
  let current;
  for(const row of written){
    for(let offset=0;offset<row.slots;offset+=4){
      const slots=Math.min(4,row.slots-offset);
      if(!current || current.used+slots>4){
        current={type:'written',used:0,items:[]};
        sheets.push(current);
      }
      current.items.push({...row,slots,start:current.used,continued:offset>0});
      current.used+=slots;
    }
  }
  const spec={version:1,title,subject,cover,minutes,duplex,calculator,qr,rows};
  const code=hash(JSON.stringify(spec)).slice(0,16).toUpperCase();
  return {...spec,format,code,sheets};
}
