import {calculatorPolicyField,calculatorOptions} from './assessment-category.js';
import {rosterStatus} from './assignment-card-template.js';
import {detailShell,detailTable,bindDetailTabs} from './assignment-shell.js';
import {requestExamFullscreen,exitExamFullscreen} from './closed-book.js';
import {subjectIds,subjectInfo} from './subject-catalog.js';
import {durationLabel,mockPolicy} from './exam-visibility.js';
import {confirmAction,workspaceDialog,openWorkspaceDialog,removeClosedDialog} from './workspace-dialogs.js';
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
export function mountMockList(host,{api,state,initialMocks,refresh}){
  const teacher=state.user.role==='teacher';
  let tasks=initialMocks||[],failed=false;
  function retry(){
    failed=true;
    host.innerHTML='<button type="button" class="secondary">重新读取模考作业</button>';
    host.firstElementChild.onclick=load;
  }
  async function load(){
    try{
      ({tasks}=await api(root));failed=false;
      if(host.isConnected){host.replaceChildren();refresh();}
    }catch{
      if(host.isConnected)retry();
    }
  }
  if(initialMocks===null)retry();
  else if(initialMocks===undefined)void load();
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
const examClock=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
function monitorButton(records,studentId,progress,h){
  const record=records?.at(-1);
  if(!record)return progress?.switchCount?'切屏 '+h(progress.switchCount)+' 次':'—';
  const flag=record.long?'长时间离开':record.frequent?'频繁短切':record.count?'已提醒':'';
  const label=record.retake?'补考 · ':'';
  const summary=label+'切屏 '+record.count+' · 短切 '+record.brief;
  if(!records.some(r=>r.timeline.length))return '<span class="monitor-clear">'+h(label+'无离开记录')+'</span>';
  return '<button type="button" class="monitor-view" data-monitor="'+h(studentId)+'" aria-haspopup="dialog">'+
    (flag?'<strong>'+flag+'</strong>':'')+'<span>'+h(summary)+'</span><span>'+h((record.partial?'至少 ':'')+durationLabel(record.ms))+' ›</span></button>';
}
function showMonitoring(host,trigger,row,count,h){
  const dialog=workspaceDialog('mock-monitor',row.name+'的监考记录');
  const records=row.records.map(record=>{
    const lines=record.timeline.map(e=>{
      const kind=e.type==='brief'?'短暂离开':e.ms>=mockPolicy().longMs?'切屏 · 长时间离开':'切屏';
      return '<li><time>'+h(e.at?examClock.format(e.at):'时间未知')+'</time><span>'+h(e.question?'第 '+e.question+' 题':'题号未知')+
        '</span><span>'+kind+'</span><b>'+h((e.partial?'至少 ':'')+durationLabel(e.ms))+'</b></li>';
    }).join('');
    return '<section><h3>'+(record.retake?'补考':'原考')+' · 已答 '+h(record.answered)+' / '+h(count)+'</h3>'+
      '<p>切屏 '+h(record.count)+' 次 · 短切 '+h(record.brief)+' 次 · 累计 '+h((record.partial?'至少 ':'')+durationLabel(record.ms))+'</p>'+
      (record.frequent?'<p>曾在 60 秒内短暂离开至少 3 次</p>':'')+
      (record.brief>=64?'<p>仅列出最近 64 次短切</p>':'')+
      (lines?'<ol>'+lines+'</ol>':'<p>暂无离开记录</p>')+'</section>';
  }).join('');
  dialog.innerHTML='<header><h2>'+h(row.name)+' · 监考记录</h2><button type="button" autofocus>关闭</button></header>'+
    '<div class="monitor-body">'+records+'<p>北京时间。短切只提醒，不计入强制交卷次数。</p></div>';
  host.append(dialog);
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>removeClosedDialog(dialog),{once:true});
  openWorkspaceDialog(dialog,trigger);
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
      ${calculatorPolicyField()}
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
    const scopeRequests=new Map();
    function loadTopics(course,classId){
      const key=new URLSearchParams({course,classId}).toString();
      const cached=scopeRequests.get(key);
      if(cached&&cached.until>Date.now())return cached.request;
      const entry={until:Date.now()+30000};
      entry.request=api(root+'/topics?'+key).catch(error=>{
        if(scopeRequests.get(key)===entry)scopeRequests.delete(key);
        throw error;
      });
      scopeRequests.set(key,entry);
      return entry.request;
    }
    const scope=async()=>{
      // Keep the selected class and subject legible in a narrow two-column row.
      form.toggleAttribute('data-long-scope', [f.classId, f.course].some(field =>
        (field.selectedOptions[0]?.textContent || '').replace(/[^\x00-\x7f]/g,'xx').length > 13));
      const generation=++request;
      ready=false;topics.replaceChildren();extra.replaceChildren();msg.textContent='正在读取班级范围…';
      try{
        if(!f.classId.value)throw Error('请先建立教学班。');
        roster??=api('students').catch(e=>{roster=null;throw e;});
        const [{units},{students}]=await Promise.all([loadTopics(f.course.value,f.classId.value),roster]);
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
        const out=await post(root,{clientId,title:f.title.value,classId:f.classId.value,course:f.course.value,topicIds,questionCount:Number(f.count.value),mode:f.mode.value,level:f.level.value,calculatorPolicy:f.calculatorPolicy.value,
          timeLimitMinutes:Number(f.minutes.value),extensions:Object.fromEntries([...extra.querySelectorAll('input')].filter(i=>i.value).map(i=>[i.dataset.student,Number(i.value)])),
          opensAt:f.opening.value?new Date(f.opening.value).toISOString():null,dueAt:new Date(f.due.value).toISOString(),deadlineRule:f.rule.value});
        if(host.isConnected)go('mock-task/'+encodeURIComponent(out.id));
      }catch(e){msg.textContent=e.message;submit.disabled=false;}
    };
    await classScope();return;
  }
  const url=root+'/'+encodeURIComponent(id),{task,progress,students,serverNow,originalAttemptId}=await api(url);
  if(!host.isConnected)return;
  const modeLabel=task.mode==='common'?'全班同卷':'因人组卷';
  const duration=task.questionCount+' 题 · '+task.timeLimitMinutes+' 分钟';
  const deadline=time(task.dueAt)+(task.deadlineRule==='hard'?' 统一收卷':' 关闭开卷入口，已开卷可用满时长');
  const meta=[subjectInfo(task.course)?.label||task.course,'自主模考',duration,modeLabel,
    task.opensAt?time(task.opensAt)+' 开放':'',deadline];
  const back=link('assignments','返回作业列表','roster-back');
  if(teacher){
    host.className='paper roster-paper assignment-detail mock-records';
    const submitted=students.filter(s=>s.progress?.status==='submitted').length;
    const rows=students.map(({name,studentId,progress,retakeStatus,records})=>{
      const weak=progress?.topics?.filter(t=>t.correct<t.count).map(t=>h(t.topic))||[];
      const score=progress?.status==='submitted' && Number.isFinite(progress.total)
        ? progress.total+' / '+task.questionCount : '—';
      const retakeLabel={pending:Date.now()<Date.parse(task.dueAt)?'补考待开卷':'补考未开卷已截止',active:'补考进行中',submitted:'补考已计分'}[retakeStatus];
      const retake=retakeLabel?h(retakeLabel)+(Number.isFinite(progress?.total)?' · 计分 '+progress.total+'/'+task.questionCount:''):progress?.status==='submitted' && Date.now()<Date.parse(task.dueAt)
        ? '<button type="button" class="text-button" data-retake="'+h(studentId)+'">布置补考</button>':'';
      const switchNote=progress?.switchCount?` <small class="sp-proctor-count">切屏 ${progress.switchCount} 次</small>`:'';
      const phase=mockStatus(task,progress);
      const state=progress?.forcedSubmit?'pending':progress?.status==='submitted'?'submitted':
        phase==='未开考已截止'?'missing':phase==='进行中'?'active':'neutral';
      const completed=progress?.status==='active'&&Number.isFinite(progress.answered)
        ?'<small class="monitor-progress">已答 '+h(progress.answered)+' / '+h(task.questionCount)+'</small>':'';
      return {name,status:rosterStatus(phase,state,h)+completed,switchNote,
        monitor:monitorButton(records,studentId,progress,h),
        score:'<span class="mock-score">'+h(score)+'</span>',weak:weak.join('、')||'—',retake};
    });
    const topics=new Map();
    for(const {progress} of students){
      if(progress?.status!=='submitted')continue;
      for(const {topic,correct,count} of progress.topics||[]){
        if(!topic||!Number.isFinite(count)||!Number.isFinite(correct))continue;
        const row=topics.get(topic)||{correct:0,count:0,weak:0};
        row.correct+=correct;row.count+=count;
        if(correct<count)row.weak++;
        topics.set(topic,row);
      }
    }
    const topicRows=[...topics].sort((a,b)=>b[1].weak-a[1].weak).map(([topic,r])=>[topic,r.correct+' / '+r.count,String(r.weak)]);
    const settings=[['组卷方式',modeLabel],['题量与时长',duration],
      ['计算器',calculatorOptions[task.toolPolicy?.calculator]||calculatorOptions.auto],
      ['开放时间',task.opensAt?time(task.opensAt):'未指定'],['截止时间',deadline]];
    if(task.topicIds?.length)settings.push(['考试范围',task.topicIds.join('、')]);
    const config='<dl class="mock-config">'+settings.map(([label,value])=>'<dt>'+h(label)+'</dt><dd>'+h(value)+'</dd>').join('')+'</dl>';
    const tabs=[
      {key:'submissions',label:'提交名单与得分',content:
        '<div class="mock-records-heading"><h2>提交名单 <small>'+submitted+' / '+students.length+'</small></h2></div>'+
        detailTable(['学生','交卷状态','得分','待巩固','监考记录','个人补考'],rows.map(r=>[r.name,r.status,r.score,r.weak,r.monitor,r.retake]),h)},
      {key:'topics',label:'考情与薄弱章节',content:topicRows.length
        ? detailTable(['章节','答对题次 / 总题次','需巩固人数'],topicRows,h)
        : '<p class="hint">暂无已交卷的章节数据。</p>'},
      {key:'settings',label:'考试配置与补考',content:config+detailTable(['学生','交卷状态','个人补考'],rows.map(r=>[r.name,r.status+r.switchNote,r.retake]),h)}
    ];
    host.innerHTML=detailShell({h,head:ctx.head,title:task.title,meta,back,tabs,initial:ctx.activeTab,
      actions:'<button type="button" class="secondary" data-refresh>刷新名单</button>'});
    bindDetailTabs(host);
    const reload=()=>mockTaskPage({...ctx,activeTab:host.querySelector('[role=tab][aria-selected=true]').dataset.detail},id);
    host.addEventListener('click',async event=>{
      const monitor=event.target.closest('[data-monitor]');
      if(monitor){
        const row=students.find(s=>s.studentId===monitor.dataset.monitor);
        if(row)showMonitoring(host,monitor,row,task.questionCount,h);
        return;
      }
      const button=event.target.closest('[data-retake]');
      if(!button||button.disabled)return;
      const row=students.find(s=>s.studentId===button.dataset.retake);
      if(!row || !await confirmAction('为'+row.name+'布置一次补考？交卷后按补考实际得分计入这份作业。',{confirmLabel:'布置补考'}))return;
      button.disabled=true;
      try{await post(url+'/retake',{studentId:row.studentId});if(host.isConnected)await reload();}
      catch(e){button.disabled=false;ctx.toast(e.message);}
    });
    host.querySelector('[data-refresh]').onclick=()=>reload().catch(e=>ctx.toast(e.message));return;
  }
  host.className='paper sp-create assignment-detail';
  host.innerHTML=ctx.head('',task.title,meta.filter(Boolean).join(' · '),back);
  if(task.retake){
    host.insertAdjacentHTML('beforeend','<p>个人补考 · 交卷后按本次得分计分。</p>'+link('self-practice/result/'+encodeURIComponent(originalAttemptId),'查看首次成绩'));
  }
  const offset=Date.parse(serverNow)-Date.now();
  host.innerHTML+='<p>闭卷期间暂停 AI 和学习重点，禁止截屏。试卷连续隐藏 1.5 秒记 1 次，累计 3 次自动交卷。频繁短暂离开会提醒并记录，不计次。</p><p data-message role="status"></p><button type="button" class="primary" data-open></button>';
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
