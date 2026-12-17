import {requestExamFullscreen,exitExamFullscreen} from './closed-book.js';
import {subjectIds,subjectInfo} from './subject-catalog.js';
import {confirmAction} from './workspace-dialogs.js';
import {classKey,singleClassCourse} from './course-scope.js';

const root='self-practice/tasks';
const time=value=>new Date(value).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
export function mockStatus(task,p,at=Date.now()){
  if(p?.status==='submitted')return p.forcedSubmit?'切屏强制交卷':p.autoSubmitted?'已自动交卷':'已交卷';
  if(p)return Date.parse(p.deadlineAt)<=at?'到时收卷':'进行中';
  if(Date.parse(task.dueAt)<=at)return '未开考已截止';
  if(Date.parse(task.opensAt)>at)return '尚未开放';
  return '未开始';
}
export function mockSubmissionRows({task,students}) {
  return students.map(({name,progress})=>{
    const submitted=progress?.status==='submitted';
    return {name,classIds:[task.classId],required:true,state:submitted?'submitted':'missing',
      grade:submitted && Number.isFinite(progress.total)?{total:progress.total,maxPoints:task.questionCount}:null};
  });
}
export function mountMockList(host,{api,state,refresh}){
  const teacher=state.user.role==='teacher';
  let tasks=[],failed=false;
  async function load(){
    try{
      ({tasks}=await api(root));failed=false;
      if(host.isConnected){host.replaceChildren();refresh();}
    }catch{
      failed=true;
      if(!host.isConnected)return;
      host.innerHTML='<button type="button" class="secondary">重新读取模考作业</button>';host.firstElementChild.onclick=load;
    }
  }
  load();
  return ({course,term,category,unit})=>{
    const counts={all:0},other=[];
    if(failed)return {counts,rows:[]};
    const cls=state.assignmentClass;
    const base=tasks.filter(t=>(!unit||t.unitIds?.includes(unit))&&(!teacher||!cls||classKey(t.classId)===classKey(cls))&&(!course||course==='all'||t.course===course)
      &&(!category||category==='homework')&&t.title.toLocaleLowerCase().includes(term));
    const rows=base.filter(t=>{
      let key='published';
      if(!teacher && state.studentQueues){
        if(t.gradedAttemptId&&(!t.retake||t.progress?.status==='submitted'))key='done';
        else if(t.progress?.status==='submitted')key='submitted';
        else if(['未开考已截止','尚未开放','到时收卷'].includes(mockStatus(t,t.progress))){key='other';other.push(t);}
        else key='todo';
      }
      else if(!teacher)key=t.progress?.status==='submitted'?(t.gradedAttemptId?'done':'processing'):(!t.progress&&Date.parse(t.dueAt)<=Date.now())?'closed':'todo';
      counts.all++;counts[key]=(counts[key]||0)+1;
      const priorGrade=!teacher&&key!=='done'&&Boolean(t.gradedAttemptId);
      if(priorGrade)counts.done=(counts.done||0)+1;
      return state.assignmentFilter==='all'||state.assignmentFilter===key||priorGrade&&state.assignmentFilter==='done';
    });
    return {counts,rows,other};
  };
}
export async function mockTaskPage(ctx,id){
  const {main,api,go,h,post,state,link}=ctx,teacher=state.user.role==='teacher';
  const host=document.createElement('section');host.className='paper sp-create';main.replaceChildren(host);
  if(!id && teacher){
    host.innerHTML='<h1>布置自主模考</h1>'+link('new','返回新建作业')+`<form class="compact-editor" data-mock-form>
      <h2>范围与组卷</h2><label>作业名称<input required maxlength="120" name="title" value="自主模考"></label>
      <label>教学班<select required name="classId">${state.classes.map(c=>`<option value="${h(c.id)}">${h(c.name)}</option>`).join('')}</select></label>
      <label>学科<select name="course">${subjectIds.map(k=>`<option value="${h(k)}">${h(subjectInfo(k).label)}</option>`).join('')}</select></label>
      <fieldset><legend>考试范围</legend><div class="mock-range-modes"><label><input type="radio" name="rangeMode" value="all" checked>全部已开放章节</label><label><input type="radio" name="rangeMode" value="custom">自选 Unit / Topic</label></div><div data-topics></div></fieldset>
      <label>组卷方式<select name="mode"><option value="personal">因人组卷 · 按完成计入</option><option value="common">全班同卷 · 查看分数</option></select></label>
      <label>选题侧重<select name="level"><option value="review">巩固</option><option value="balanced" selected>均衡</option><option value="challenge">挑战</option></select></label>
      <label>题量<select name="count">${[10,20,30,45,60].map(n=>`<option ${n===20?'selected':''}>${n}</option>`).join('')}</select></label>
      <h2>计时规则</h2><label>开卷后限时（分钟）<input type="number" name="minutes" min="1" max="240" value="25" required></label>
      <label>开放时间（留空即刻开放）<input type="datetime-local" name="opening"></label>
      <label>截止时间<input type="datetime-local" name="due" required></label>
      <label>截止规则<select name="rule"><option value="hard">到截止时间统一收卷</option><option value="latest">截止前可开卷，开卷后给足时长</option></select></label>
      <output data-time-example></output><details><summary>个别学生时长</summary><div data-extra></div></details>
      <h2>确认发布</h2><p role="status" data-status></p><button type="submit" class="primary">发布模考作业</button></form>`;
    const form=host.querySelector('form'),f=form.elements,msg=host.querySelector('[data-status]'),topics=host.querySelector('[data-topics]'),extra=host.querySelector('[data-extra]');
    const selected=state.classes.find(c=>classKey(c.id)===classKey(state.workspaceClassId));if(selected)f.classId.value=selected.id;
    const clock=new Intl.DateTimeFormat('zh-CN',{hour:'2-digit',minute:'2-digit',month:'numeric',day:'numeric',hour12:false});
    const previewDeadline=()=>{
      const start=Math.max(Date.now(),Date.parse(f.opening.value)||0),due=Date.parse(f.due.value),duration=Number(f.minutes.value)*60000;
      const end=f.rule.value==='hard'?Math.min(start+duration,due):start+duration;
      form.querySelector('[data-time-example]').textContent=duration>0&&due>start?'若在 '+clock.format(start)+' 开卷，将于 '+clock.format(end)+' 收卷。':'';
    };
    form.addEventListener('input',previewDeadline);previewDeadline();
    const clientId=crypto.randomUUID();let request=0,ready=false,roster;
    const scope=async()=>{
      const generation=++request;
      ready=false;topics.replaceChildren();extra.replaceChildren();msg.textContent='正在读取班级范围…';
      try{
        if(!f.classId.value)throw Error('请先建立教学班。');
        roster??=api('students').catch(e=>{roster=null;throw e;});
        const [{units},{students}]=await Promise.all([api(root+'/topics?'+new URLSearchParams({course:f.course.value,classId:f.classId.value})),roster]);
        if(generation!==request||!host.isConnected)return;
        const byNumber=(a,b)=>a.localeCompare(b,'en',{numeric:true});
        const ordered=units.filter(u=>u.topics.length).map(u=>({...u,topics:[...u.topics].sort((a,b)=>byNumber(a.id,b.id))}))
          .sort((a,b)=>byNumber(a.topics[0].id,b.topics[0].id));
        topics.innerHTML=ordered.map(u=>`<fieldset class="mock-range-unit"><legend><label><input type="checkbox" data-unit-all> 全选 ${h(u.title)}</label></legend><div class="mock-range-topics">${u.topics.map(t=>`<label><input type="checkbox" data-topic value="${h(t.id)}"><span>${h(t.id)}${t.name&&t.name!==t.id?' '+h(t.name):''}</span></label>`).join('')}</div></fieldset>`).join('');
        extra.innerHTML=students.filter(s=>s.classIds.some(k=>classKey(k)===classKey(f.classId.value))).map(s=>`<label>${h(s.name)}<input type="number" min="1" max="240" data-student="${h(s.id)}" placeholder="随班"></label>`).join('');
        ready=ordered.length>0;msg.textContent=ready?'':'此班尚未开放该学科的题库。';
      }catch(e){if(generation===request){msg.textContent=e.message;const retry=document.createElement('button');retry.type='button';retry.textContent='重试';retry.onclick=scope;msg.append(retry);}}
    };
    function classScope(){
      const fixed=singleClassCourse(state.classes.find(c=>classKey(c.id)===classKey(f.classId.value)));
      if(fixed)f.course.value=fixed;
      f.course.disabled=Boolean(fixed);
      return scope();
    }
    f.classId.onchange=classScope;f.course.onchange=scope;
    const showRange=()=>{topics.hidden=f.rangeMode.value==='all';};
    for(const radio of f.rangeMode)radio.onchange=showRange;
    showRange();
    topics.onchange=e=>{
      const field=e.target.closest('fieldset');if(!field)return;
      const parent=field.querySelector('[data-unit-all]'),children=[...field.querySelectorAll('[data-topic]')];
      if(e.target===parent)for(const input of children)input.checked=parent.checked;
      const n=children.filter(input=>input.checked).length;
      parent.checked=n===children.length;parent.indeterminate=n>0&&n<children.length;
    };
    f.mode.onchange=()=>{f.level.closest('label').hidden=f.mode.value==='common';};
    const submit=form.querySelector('[type=submit]');
    form.onsubmit=async e=>{
      e.preventDefault();if(!ready||submit.disabled)return;
      const topicIds=f.rangeMode.value==='all'?[]:[...topics.querySelectorAll('[data-topic]:checked')].map(x=>x.value);
      if(f.rangeMode.value==='custom'&&!topicIds.length){msg.textContent='请选择至少一个章节。';return;}
      submit.disabled=true;msg.textContent='正在核对题量并发布…';
      try{
        const out=await post(root,{clientId,title:f.title.value,classId:f.classId.value,course:f.course.value,topicIds,questionCount:Number(f.count.value),mode:f.mode.value,level:f.level.value,
          timeLimitMinutes:Number(f.minutes.value),extensions:Object.fromEntries([...extra.querySelectorAll('input')].filter(i=>i.value).map(i=>[i.dataset.student,Number(i.value)])),
          opensAt:f.opening.value?new Date(f.opening.value).toISOString():null,dueAt:new Date(f.due.value).toISOString(),deadlineRule:f.rule.value});
        if(host.isConnected)go('mock-task/'+encodeURIComponent(out.id));
      }catch(e){msg.textContent=e.message;submit.disabled=false;}
    };
    await classScope();return;
  }
  const url=root+'/'+encodeURIComponent(id),{task,progress,students,serverNow,originalAttemptId}=await api(url);
  if(!host.isConnected)return;
  host.innerHTML='<h1>'+h(task.title)+'</h1>'+link('assignments','返回作业列表')+'<p>'+h(subjectInfo(task.course)?.label||task.course)+' · '+task.questionCount+' 题 · '+task.timeLimitMinutes+' 分钟 · '+(task.mode==='common'?'全班同卷':'因人组卷')+'</p><p>'+(task.opensAt?time(task.opensAt)+' 开放 · ':'')+time(task.dueAt)+(task.deadlineRule==='hard'?' 统一收卷':' 关闭开卷入口，已开卷可用满时长')+'</p>';
  if(teacher){
    host.className='paper mock-records';
    const submitted=students.filter(s=>s.progress?.status==='submitted').length;
    const rows=students.map(({name,studentId,progress,retakeStatus})=>{
      const weak=progress?.topics?.filter(t=>t.correct<t.count).map(t=>h(t.topic))||[];
      const score=progress?.status==='submitted' && Number.isFinite(progress.total)
        ? progress.total+' / '+task.questionCount : '—';
      const retakeLabel={pending:Date.now()<Date.parse(task.dueAt)?'补考待开卷':'补考未开卷已截止',active:'补考进行中',submitted:'补考已计分'}[retakeStatus];
      const retake=retakeLabel?h(retakeLabel)+(Number.isFinite(progress?.total)?' · 计分 '+progress.total+'/'+task.questionCount:''):progress?.status==='submitted' && Date.now()<Date.parse(task.dueAt)
        ? '<button type="button" class="text-button" data-retake="'+h(studentId)+'">布置补考</button>':'';
      const switchNote=progress?.switchCount?` <small class="sp-proctor-count">切屏 ${progress.switchCount} 次</small>`:'';
      return `<tr><th scope="row">${h(name)}</th><td><span class="ui-flow-status">${mockStatus(task,progress)}</span>${switchNote}</td><td class="mock-score">${score}</td><td>${weak.join('、')||'—'}</td><td>${retake}</td></tr>`;
    });
    host.innerHTML+=`<div class="mock-records-heading"><h2>提交名单 <small>${submitted} / ${students.length}</small></h2><button type="button" class="secondary" data-refresh>刷新名单</button></div>${rows.length?`<table><thead><tr><th scope="col">学生</th><th scope="col">交卷状态</th><th scope="col">得分</th><th scope="col">待巩固</th><th scope="col">个人补考</th></tr></thead><tbody>${rows.join('')}</tbody></table>`:'<p class="hint">暂无学生记录。</p>'}`;
    host.addEventListener('click',async event=>{
      const button=event.target.closest('[data-retake]');
      if(!button||button.disabled)return;
      const row=students.find(s=>s.studentId===button.dataset.retake);
      if(!row || !await confirmAction('为'+row.name+'布置一次补考？交卷后按补考实际得分计入这份作业。',{confirmLabel:'布置补考'}))return;
      button.disabled=true;
      try{await post(url+'/retake',{studentId:row.studentId});if(host.isConnected)await mockTaskPage(ctx,id);}
      catch(e){button.disabled=false;ctx.toast(e.message);}
    });
    host.querySelector('[data-refresh]').onclick=()=>mockTaskPage(ctx,id).catch(e=>ctx.toast(e.message));return;
  }
  if(task.retake){
    host.insertAdjacentHTML('beforeend','<p>个人补考 · 交卷后按本次得分计分。</p>'+link('self-practice/result/'+encodeURIComponent(originalAttemptId),'查看首次成绩'));
  }
  const offset=Date.parse(serverNow)-Date.now();
  host.innerHTML+='<p>开考后将进入锁屏监考：禁止切屏、截屏与提示，AI 助手及本次范围内的学习重点关闭，累计切屏 3 次将触发强制交卷。</p><p data-message role="status"></p><button type="button" class="primary" data-open></button>';
  const button=host.querySelector('[data-open]'),message=host.querySelector('[data-message]');
  function paintStart(){
    const at=Date.now()+offset,phase=mockStatus(task,progress,at),canStart=phase==='未开始';
    const end=task.deadlineRule==='hard'?Math.min(at+task.timeLimitMinutes*60000,Date.parse(task.dueAt)):at+task.timeLimitMinutes*60000;
    message.textContent=canStart?'现在开卷可作答约 '+Math.ceil((end-at)/60000)+' 分钟，预计 '+time(end)+' 收卷。离开页面也继续计时。':phase;
    button.disabled=!canStart&&!progress;
    button.textContent=progress?(progress.status==='submitted'?'查看成绩与订正':'继续本次作答'):(task.retake?'开始个人补考':'打开试卷并开始');
  }
  paintStart();
  if(!progress){
    // Repaint the preflight clock locally, including a page left open before release.
    function tick(){
      if(!host.isConnected||button.dataset.opening)return;
      paintStart();
      if(Date.now()+offset<Date.parse(task.dueAt))setTimeout(tick,15000);
    }
    setTimeout(tick,15000);
  }
  // Refresh the displayed policy on return to the page without polling the server.
  host.onfocusin=()=>{if(!button.dataset.opening)paintStart();};
  host.querySelector('[data-open]').onclick=async e=>{
    const button=e.currentTarget;button.disabled=true;button.dataset.opening='true';
    if(progress?.status!=='submitted')void requestExamFullscreen();
    try{const {attempt}=await post(url+'/open',{});if(attempt.status==='submitted')void exitExamFullscreen();if(host.isConnected)go('self-practice/'+(attempt.status==='submitted'?'result/':'attempt/')+encodeURIComponent(attempt.id));}
    catch(error){void exitExamFullscreen();host.querySelector('[data-message]').textContent=error.message;delete button.dataset.opening;button.disabled=false;}
  };
}
