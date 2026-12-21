import {classKey} from './course-scope.js';

const labels={extraLateUntil:'补交',extraCorrectionUntil:'订正'};
const week=7*86400000;
const local=ms=>new Date(ms+8*3600000).toISOString().slice(0,16);
const display=iso=>iso?local(Date.parse(iso)).replace('T',' '):'未设截止';
const minuteEnd=value=>{
  const ms=Date.parse(value.slice(0,16)+':59.999+08:00');
  return Number.isFinite(ms)?new Date(ms).toISOString():null;
};

export function weekFrom(current,now=Date.now()){
  // Preserve Sunday even when the teacher opens the dialog the following Monday.
  const next=Date.parse(current)+week;
  return local(next>now?next:now+week);
}

export function openIndividualDeadlines({state,main,api,put,h,toast},a,{studentId,classId,onSaved,panel,trigger=document.activeElement}={}){
  const url='assignments/'+encodeURIComponent(a.id)+'/individual-deadlines';
  const d=panel||document.createElement('dialog');
  const $=selector=>d.querySelector(selector);
  d.classList.add('person-deadlines');
  d.setAttribute('aria-labelledby','person-deadlines-title');
  d.innerHTML=`<header><h2 id="person-deadlines-title">个人延期</h2><button type="button" class="secondary" data-close>关闭</button></header>
    <p class="pd-work">${h(a.title)}</p><div class="pd-body"></div>`;
  if(!panel)(main.closest('.homework-surface')||document.body).append(d);
  const body=$('.pd-body');
  let students=[],busy=false;
  const leave=()=>{if(!busy)d.close();};
  const routeChanged=()=>d.close();
  if(!panel)window.addEventListener('hashchange',routeChanged);
  if(!panel)d.onclose=()=>{
    window.removeEventListener('hashchange',routeChanged);
    d.remove();
    if(trigger?.isConnected)trigger.focus({preventScroll:true});
  };
  if(!panel)d.oncancel=e=>{if(busy)e.preventDefault();};
  $('[data-close]').onclick=leave;
  if(!panel)d.showModal();
  const person=s=>`<span class="pd-person"><strong>${h(s.name)}</strong><small>${h([s.username,...s.classes.map(c=>c.name)].filter(Boolean).join(' · '))}</small></span>`;
  function choose(){
    const allClasses=new Map(students.flatMap(s=>s.classes.map(c=>[c.id,c.name])));
    body.innerHTML=`<div class="pd-search"><input type="search" aria-label="搜索学生" placeholder="姓名或用户名" autocomplete="off">
      ${allClasses.size>1?`<select aria-label="教学班"><option value="">全部教学班</option>${[...allClasses].map(([id,name])=>`<option value="${h(id)}">${h(name)}</option>`).join('')}</select>`:''}</div><div class="pd-results"></div>`;
    const search=$('input'),select=$('select'),list=$('.pd-results');
    if(select&&allClasses.has(classKey(classId)))select.value=classKey(classId);
    function draw(){
      const term=search.value.trim().toLowerCase();
      const visible=students.filter(s=>(!select?.value||s.classes.some(c=>c.id===select.value))&&
        [s.name,s.username].some(v=>v.toLowerCase().includes(term)));
      list.innerHTML=visible.map(s=>{
        const extended=Object.values(s.rules).filter(rule=>rule.value);
        const tag=s.extended?'已延期':extended.length&&extended.every(r=>Date.parse(r.value)<=Date.now())?'延期已到期':'';
        return `<button type="button" data-person="${h(s.id)}">${person(s)}<span>${tag} ›</span></button>`;
      }).join('')||'<p role="status">没有符合条件的学生</p>';
      list.scrollTop=0;
    }
    list.onclick=e=>{
      const b=e.target.closest('[data-person]');if(!b)return;
      classId=select?.value;edit(students.find(s=>s.id===b.dataset.person));
    };
    search.oninput=draw;if(select)select.onchange=draw;
    draw();if(!panel||matchMedia('(pointer:fine)').matches)search.focus({preventScroll:true});
  }
  function edit(s){
    studentId=s.id;
    const field=([key,r])=>{
      const name=labels[key];
      const current=r.returnedOnly&&!(Date.parse(r.value)>Date.now())?'仅限退回后订正':display(r.effective);
      const enabled=!r.disabled;
      return `<section data-field="${key}">
        <div class="pd-line"><strong>${name}截止</strong>${enabled?`<button type="button" class="secondary" data-week aria-label="${name}延长 7 天">+7 天</button>`:''}</div>
        <small>${h(r.disabled||'当前 · '+current)}</small>
        ${r.returnedOnly&&enabled?'<small>延长期内也可首次订正，到期恢复原规则。</small>':''}
        ${enabled?`<input type="datetime-local" aria-label="${name}延长至" name="${key}" min="${local(Math.max(Date.now(),Date.parse(r.effective)||0))}">`:''}
        ${r.value?`<button type="button" class="pd-link" data-reset aria-pressed="false">撤销${name}延期</button>`:''}
        <small data-restore hidden></small></section>`;
    };
    body.innerHTML=`<div class="pd-line pd-selected">${person(s)}<button type="button" class="pd-link" data-choose>换学生</button></div>
      <form><fieldset>${Object.entries(s.rules).map(field).join('')}</fieldset>
      <small>北京时间 · 仅对该生生效，正常截止时间不变</small>
      <p role="alert" hidden></p>
      <footer><button type="button" class="secondary" data-cancel>取消</button><button class="primary" type="submit" disabled>保存调整</button></footer></form>`;
    const form=body.querySelector('form'),submit=form.querySelector('[type=submit]'),alert=form.querySelector('[role=alert]');
    const changes={};
    const update=()=>{submit.disabled=!Object.keys(changes).length;alert.hidden=true;};
    $('[data-choose]').onclick=choose;
    $('[data-cancel]').onclick=()=>{if(!busy&&panel)$('[data-task-back]').click();else leave();};
    for(const block of form.querySelectorAll('[data-field]')){
      const key=block.dataset.field,r=s.rules[key],input=block.querySelector('input');
      const reset=block.querySelector('[data-reset]'),restore=block.querySelector('[data-restore]');
      if(input){
        input.oninput=()=>{
          input.setCustomValidity('');
          if(input.value){
            const val=minuteEnd(input.value);
            if(!val||Date.parse(val)<=Math.max(Date.now(),Date.parse(r.effective)||0,Date.parse(r.value)||0)){
              input.setCustomValidity('请选择比当前期限更晚的时间');
            }
            changes[key]=val;
          }else delete changes[key];
          update();
        };
        block.querySelector('[data-week]').onclick=()=>{
          input.value=weekFrom(input.value?minuteEnd(input.value):r.effective);
          input.oninput();
        };
      }
      if(reset)reset.onclick=()=>{
        const clear=reset.getAttribute('aria-pressed')!=='true';
        reset.setAttribute('aria-pressed',String(clear));
        reset.textContent=clear?'保留原延期':'撤销'+labels[key]+'延期';
        if(input){
          input.disabled=clear;input.value='';input.setCustomValidity('');
          block.querySelector('[data-week]').disabled=clear;
        }
        restore.hidden=!clear;
        restore.textContent='保存后恢复 · '+(r.returnedOnly?'仅限退回后订正':display(r.base));
        if(clear)changes[key]=null;else delete changes[key];
        update();
      };
    }
    form.onsubmit=async e=>{
      e.preventDefault();if(busy||!Object.keys(changes).length)return;
      busy=true;body.inert=true;$('[data-close]').disabled=true;
      submit.textContent='保存中…';
      try{
        const result=await put(url,{studentId:s.id,revision:s.revision,changes});
        const listed=state.assignments?.find(x=>x.id===a.id);
        if(listed)listed.editRevision=result.editRevision;
        const summary=Object.keys(changes).map(k=>labels[k]+(changes[k]?'至 '+display(result.rules[k].effective):'延期已撤销'));
        onSaved?.(result);
        d.close();toast(s.name+' · '+summary.join('，'));
      }catch(err){
        alert.hidden=false;alert.textContent=err.message;
        if(err.status===409){
          submit.disabled=true;
          const reload=document.createElement('button');reload.type='button';reload.className='pd-link';
          reload.textContent='重新读取';reload.onclick=load;alert.append(reload);
        }
      }finally{
        busy=false;body.inert=false;$('[data-close]').disabled=false;submit.textContent='保存调整';
      }
    };
    ($('[data-week]')||$('[data-choose]')).focus({preventScroll:true});
  }
  async function load(){
    body.innerHTML='<p role="status">正在读取个人期限…</p>';
    try{
      ({students}=await api(url));if(!d.open||!body.isConnected)return;
      const current=students.find(s=>s.id===studentId);
      if(!body.isConnected)return;
      if(studentId&&!current)throw Error('该学生已不在当前作业名单内');
      if(!students.length){body.innerHTML='<p>这份作业暂无可调整的学生。</p>';return;}
      current?edit(current):choose();
    }catch(err){
      if(!body.isConnected)return;
      body.innerHTML=`<p role="alert">${h(err.message)}</p><button type="button" class="secondary" data-retry>重试</button>`;
      $('[data-retry]').onclick=load;
    }
  }
  load();
}
