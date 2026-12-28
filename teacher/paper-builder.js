import {removeClosedDialog} from '../homework/workspace-dialogs.js';
import {subjectInfo,unitCourse} from '../homework/subject-catalog.js';
import {escapeHTML as h} from '../homework/search-text.js';
import {automaticGradeReady} from '../homework/library-grading.js';
import {libraryCourses} from '../homework/course-scope.js';
import {bankStem} from './question-bank.js';
import {makePaper,paperPool,replacement} from './balanced-paper.js';

const topicLabel=t=>t.startsWith('unit:')?'Unit '+t.slice(5)+'（未标 Topic）':'Topic '+t;
const skillLabel=k=>k==='unclassified'?'未标 Skill':'Skill '+k;
const sorted=(a,b)=>a.localeCompare(b,'en',{numeric:true});
const tally=(rows,field)=>rows.reduce((m,row)=>m.set(row[field],(m.get(row[field])||0)+1),new Map());

export function openPaperBuilder({catalog,hw,owner,questions,loadPool,loadQuestions,initial,trigger,csrf,arrange}){
  const units=catalog.units.filter(u=>!u.archived&&unitCourse(u));
  const labels=libraryCourses(units),courses=[...labels.keys()];
  const dlg=document.createElement('dialog');dlg.className='tw-dialog paper-builder';
  dlg.setAttribute('aria-labelledby','builder-title');
  dlg.innerHTML=`<header><h2 id="builder-title">一键组卷</h2><button type="button" class="tw-button tw-small" data-advisor hidden>AI 组卷</button><button type="button" class="tw-button tw-small" data-close>关闭</button></header>
    <form data-config><div class="pb-scroll"><div class="pb-settings">
    <label>学科<select name="course">${courses.map(c=>`<option value="${h(c)}">${h(labels.get(c))}</option>`).join('')}</select></label>
    <label>题型<select name="kind"><option value="choice">MCQ 选择题</option><option value="short">FRQ 简答题</option><option value="mixed">MCQ + FRQ</option></select></label>
    <label>总题数<input name="total" type="number" min="1" step="1" required value="20" inputmode="numeric"></label>
    <label data-mix hidden>其中 FRQ<input name="frq" type="number" min="1" step="1" value="2" inputmode="numeric"></label></div>
    <fieldset class="pb-topic-field"><legend>Topic <span data-topic-count></span></legend><div data-units></div></fieldset>
    <fieldset data-skills><legend>MCQ 技能分布</legend><label class="pb-check"><input type="checkbox" name="custom">自定 Skill 占比</label><div data-weights></div><p data-weight-summary></p></fieldset>
    <label class="pb-check" data-unit-frq hidden><input type="checkbox" name="fallback" checked>FRQ 可选同单元未标 Topic 的题</label>
    <label class="pb-check"><input type="checkbox" name="pending">纳入待核对题</label></div>
    <footer><span data-error role="alert"></span><button class="tw-button tw-primary" type="submit">生成试卷</button></footer></form>
    <section data-preview hidden><div class="pb-scroll"><div class="pb-lead"><strong data-paper-total></strong><button type="button" class="tw-button tw-small" data-redraw>重新抽取</button></div><div data-distribution></div>
    <ol data-list></ol><p data-notice role="status"></p></div><footer><button type="button" class="tw-button" data-back>调整条件</button><button type="button" class="tw-button" data-print>打印导出</button><button type="button" class="tw-button tw-primary" data-use>保存或布置</button></footer></section>`;
  const $=s=>dlg.querySelector(s),form=$('[data-config]'),preview=$('[data-preview]'),f=form.elements;
  let pool=[],paper=[],spec,selected=new Set(),lastCourse='';
  f.course.value=courses.includes(initial.course)?initial.course:unitCourse(initial.unit)||unitCourse(initial.topic?.split('|')[0])||courses[0]||'';
  f.kind.value=initial.type==='short'?'short':'choice';
  const courseUnits=()=>units.filter(u=>unitCourse(u)===f.course.value);
  function topics(reset){
    const all=courseUnits();if(reset)selected=new Set();
    if(!lastCourse){
      const [unitId,start]=String(initial.topic||'').split('|');
      const unit=all.find(u=>u.id===(unitId||initial.unit));
      if(unit){
        const ids=unit.topics.map(t=>t.id),i=ids.indexOf(start);
        for(const id of i>=0?ids.slice(i,Math.max(i,ids.indexOf(initial.topicEnd))+1):ids)selected.add(id);
      }
    }
    lastCourse=f.course.value;
    $('[data-units]').innerHTML=all.map((u,i)=>`<details ${u.topics.some(t=>selected.has(t.id))||(!selected.size&&i===0)?'open':''}><summary>${h(u.title)}</summary><div class="pb-unit"><label class="pb-check"><input type="checkbox" data-whole>全选本单元</label><div class="pb-topic-grid">${u.topics.map(t=>`<label class="pb-topic" title="${h(t.name||t.title||'')}"><input type="checkbox" data-topic="${h(t.id)}" ${selected.has(t.id)?'checked':''}><span>${h(t.id)}</span><small>${h(t.title||t.name||'')}</small></label>`).join('')}</div></div></details>`).join('');
    updateTopics();
    const skills=subjectInfo(f.course.value)?.skills.filter(s=>s.choice)||[];
    const base=skills.length?Math.floor(100/skills.length):0;
    $('[data-weights]').innerHTML=skills.map((s,i)=>`<label>Skill ${s.id} · ${h(s.name)}<span><input type="number" min="0" max="100" step="1" inputmode="numeric" data-weight="${s.id}" value="${base+(i<100-base*skills.length?1:0)}">%</span></label>`).join('');
  }
  function updateTopics(){
    $('[data-topic-count]').textContent='已选 '+selected.size;
    for(const d of dlg.querySelectorAll('[data-units] details')){
      const inputs=[...d.querySelectorAll('[data-topic]')],n=inputs.filter(i=>i.checked).length;
      const all=d.querySelector('[data-whole]');all.checked=!!n&&n===inputs.length;all.indeterminate=!!n&&n<inputs.length;
    }
  }
  function settings(){
    const hasSkills=!!$('[data-weight]');
    if(!hasSkills)f.custom.checked=false;
    const mixed=f.kind.value==='mixed',mcq=f.kind.value!=='short',custom=mcq&&f.custom.checked;
    $('[data-mix]').hidden=!mixed;f.frq.disabled=!mixed;f.frq.max=String(Math.max(1,f.total.valueAsNumber-1));
    f.total.min=mixed?'2':'1';$('[data-unit-frq]').hidden=f.kind.value==='choice';
    $('[data-skills]').hidden=!mcq||!hasSkills;$('[data-weights]').hidden=!custom;
    const inputs=[...dlg.querySelectorAll('[data-weight]')];for(const i of inputs){i.disabled=!custom;i.required=custom;}
    const summary=$('[data-weight-summary]');
    summary.textContent=custom?'合计 '+inputs.reduce((n,i)=>n+(i.valueAsNumber||0),0)+'%':'自动均衡 · 优先选有 Skill 标记的题';
    $('[data-error]').textContent='';
  }
  topics(false);settings();
  form.oninput=settings;
  f.course.onchange=()=>{topics(true);settings();};
  $('[data-units]').onchange=e=>{
    const input=e.target;
    const inputs=input.matches('[data-whole]')?[...input.closest('details').querySelectorAll('[data-topic]')]:[input];
    for(const i of inputs){i.checked=input.checked;if(i.checked)selected.add(i.dataset.topic);else selected.delete(i.dataset.topic);}
    updateTopics();
  };
  const chipSummary=(rows,label,ordered)=>ordered.map(k=>`<span>${h(label(k))} <b>${rows.get(k)||0}</b></span>`).join('');
  function previewPaper(){
    const mcq=paper.filter(r=>r.q.type==='choice'),pending=paper.filter(r=>!automaticGradeReady(r.q)).length;
    $('[data-paper-total]').textContent=paper.length+' 题 · MCQ '+mcq.length+' / FRQ '+(paper.length-mcq.length)+(pending?' · '+pending+' 待核对':'');
    const counts=tally(paper,'topic'),skills=tally(mcq,'group');
    const topicKeys=[...new Set([...selected,...counts.keys()])].sort(sorted);
    const skillKeys=(subjectInfo(f.course.value)?.skills||[]).filter(s=>s.choice).map(s=>String(s.id));
    if(skills.has('unclassified'))skillKeys.push('unclassified');
    $('[data-distribution]').innerHTML='<div class="pb-chips">'+chipSummary(counts,topicLabel,topicKeys)+'</div>'+(mcq.length?'<div class="pb-chips pb-skill-chips">'+chipSummary(skills,skillLabel,skillKeys)+'</div>':'');
    $('[data-list]').innerHTML=paper.map((row,i)=>`<li><details><summary><b>${i+1}</b><span>${h(topicLabel(row.topic))} · ${row.q.type==='short'?'FRQ':h(skillLabel(row.group))}<small>${h(bankStem(row.q).slice(0,100)||row.q.source||'原题')} · 原题 ${h(row.q.number||'')}${automaticGradeReady(row.q)?'':' · 待核对'}</small></span></summary><div data-images="${i}"></div></details><button type="button" class="tw-button tw-small" data-swap="${i}" aria-label="换第 ${i+1} 题">换题</button></li>`).join('');
    $('[data-notice]').textContent='';
  }
  async function hydrate(rows){
    if(!loadQuestions)return rows;
    const full=await loadQuestions(rows.map(row=>row.q.id));
    if(full.length!==rows.length)throw Error('题库已更新，请重新生成试卷');
    return rows.map((row,i)=>({...row,q:full[i]}));
  }
  let busy=false;
  async function run(task){
    if(busy)return;
    busy=true;
    const active=form.hidden?preview:form;
    const feedback=$(form.hidden?'[data-notice]':'[data-error]');
    const controls=[...active.querySelectorAll('input:enabled,select:enabled,button:enabled')];
    feedback.textContent='正在读取题目…';
    try{
      const work=task();
      for(const el of controls)el.disabled=true;
      await work;
      if(feedback.textContent==='正在读取题目…')feedback.textContent='';
    }catch(err){feedback.textContent=err.message;}
    finally{busy=false;for(const el of controls)el.disabled=false;}
  }
  async function generate(){
    if(!selected.size)throw Error('请至少选择一个 Topic。');
    const count=f.total.valueAsNumber,kind=f.kind.value;
    const frq=kind==='short'?count:kind==='mixed'?f.frq.valueAsNumber:0;
    if(kind==='mixed'&&!(frq>=1&&frq<count))throw Error('混合卷请为两种题型各保留至少一道题。');
    const weights=kind!=='short'&&f.custom.checked?Object.fromEntries([...dlg.querySelectorAll('[data-weight]')].map(i=>[i.dataset.weight,i.valueAsNumber])):null;
    spec={count,frq,weights};
    const options={course:f.course.value,topics:[...selected],includePending:f.pending.checked,unitFrq:f.fallback.checked};
    pool=loadPool?await loadPool(options):paperPool(questions,options);
    paper=await hydrate(makePaper(pool,spec));
    if(!dlg.open)return;
    previewPaper();form.hidden=true;preview.hidden=false;preview.querySelector('.pb-scroll').scrollTop=0;$('[data-back]').focus({preventScroll:true});
  }
  form.onsubmit=e=>{e.preventDefault();void run(generate);};
  $('[data-back]').onclick=()=>{form.hidden=false;preview.hidden=true;form.querySelector('[type=submit]').focus({preventScroll:true});};
  $('[data-redraw]').onclick=()=>run(async()=>{paper=await hydrate(makePaper(pool,spec));if(dlg.open)previewPaper();});
  $('[data-list]').addEventListener('toggle',e=>{
    const d=e.target;if(!d.open||d.tagName!=='DETAILS')return;
    const host=d.querySelector('[data-images]');if(host.childElementCount)return;
    host.innerHTML=paper[Number(host.dataset.images)].q.questionImages.map((id,i)=>`<img loading="lazy" src="/api/homework/files/${encodeURIComponent(id)}" alt="原题切片 ${i+1}">`).join('');
  },true);
  $('[data-list]').onclick=e=>{
    const btn=e.target.closest('[data-swap]');if(!btn)return;
    const i=Number(btn.dataset.swap),next=replacement(pool,paper,i);
    if(!next){$('[data-notice]').textContent='第 '+(i+1)+' 题没有同条件的其他题目。';btn.setAttribute('title','没有同条件的其他题目');return;}
    const body=preview.querySelector('.pb-scroll'),pos=body.scrollTop;
    void run(async()=>{
      const [item]=await hydrate([next]);
      if(!dlg.open)return;
      paper[i]=item;previewPaper();body.scrollTop=pos;dlg.querySelector('[data-swap="'+i+'"]').focus({preventScroll:true});$('[data-notice]').textContent='已更换第 '+(i+1)+' 题。';
    });
  };
  $('[data-print]').onclick=()=>run(async()=>{
    const {showPrintKit}=await import('./print-kit.js');
    if(dlg.open)showPrintKit({items:paper.map(r=>r.q),title:labels.get(f.course.value)+' · '+spec.count+' 题练习',csrf,trigger:$('[data-print]')});
  });
  $('[data-use]').onclick=()=>arrange(paper.map(r=>r.q),labels.get(f.course.value)+' · '+spec.count+' 题练习');
  $('[data-close]').onclick=()=>dlg.close();
  const leave=()=>dlg.close();
  window.addEventListener('hashchange',leave,{once:true});
  dlg.onclose=()=>{window.removeEventListener('hashchange',leave);removeClosedDialog(dlg);if(trigger.isConnected)trigger.focus({preventScroll:true});};
  document.body.append(dlg);dlg.showModal();
  const toggle=$('[data-advisor]');
  if(hw&&owner){
    toggle.hidden=false;
    let panel,restorePreview=false;
    toggle.onclick=async()=>{
      if(busy||toggle.disabled)return;
      if(panel&&!panel.hidden){
        if(panel.hasAttribute('aria-busy'))return;
        panel.hidden=true;form.hidden=restorePreview;preview.hidden=!restorePreview;toggle.textContent='AI 组卷';return;
      }
      if(!panel){
        toggle.disabled=true;
        try{
          const {advisor}=await import('./paper-advisor.js');
          if(!dlg.open)return;
          panel=advisor({dlg,hw,owner,units,labels,initial,loadQuestions,csrf});
        }catch{ $('[data-error]').textContent='组卷助手暂时无法打开，请重试';return; }
        finally{toggle.disabled=false}
      }
      restorePreview=!preview.hidden;preview.hidden=form.hidden=true;panel.hidden=false;toggle.textContent='手动组卷';
    };
    if(trigger.dataset.assistant){delete trigger.dataset.assistant;toggle.click()}
  }
  return dlg;
}
