import {escapeHTML as h} from '../homework/search-text.js';
import {unitCourse} from '../homework/subject-catalog.js';
import {bankStem} from './question-bank.js';

const options=rows=>rows.map(([value,label])=>'<option value="'+h(String(value))+'">'+h(String(label))+'</option>').join('');
const btn=(k,label,primary=false)=>'<button type="button" class="tw-button'+(primary?' tw-primary':'')+'" data-do="'+k+'">'+label+'</button>';
const split=s=>s.split(/[\s,，、]+/).filter(Boolean);
const sorted=(a,b)=>a.localeCompare(b,'en',{numeric:true});
export function advisor({dlg,hw,owner,units,labels,initial,loadQuestions,csrf}){
 const panel=document.createElement('section');panel.className='pb-advisor';
 panel.innerHTML=`<div class="pb-scroll"><div data-msg role="status">正在读取本人的组卷规则…</div>
 <div data-entry hidden>
 <div class="pa-row"><strong>告诉 Mike 出题要求</strong><button type="button" class="pa-link" data-do="templates">我的模板</button></div>
 <div class="pa-ask"><textarea rows="2" maxlength="600" aria-label="组卷要求" placeholder="微观第 2 单元出 20 道选择题，弹性至少 6 道，避开上次用过的题。"></textarea>${btn('ask','解析要求')}</div>
 <div class="pa-grid">
 <label>学科<select name="course"></select></label>
 <label>总题数<input name="count" type="number" inputmode="numeric" min="1" max="100"></label>
 <label>其中 FRQ<input name="frq" type="number" inputmode="numeric" min="0" max="100"></label></div>
 <fieldset><legend>单元</legend><div data-units-ai></div></fieldset>
 <div class="pa-grid">
 <label>选择题难度<select name="difficulty"><option value="any">不限难度</option><option value="easy">基础</option><option value="normal">中等</option><option value="hard">挑战</option></select></label>
 <label>避开重复<select name="avoid"><option value="last">上次布置</option><option value="all">本人全部已布置</option><option value="none">不限历史</option></select></label>
 <label>技能代码<input name="skill" maxlength="15" placeholder="不限，如 1.A"></label>
 <label class="pa-wide">重点 Topic<select name="topic"></select></label>
 <label>至少几题<input name="prefer" min="0" max="100" type="number" inputmode="numeric"></label></div>
 <small data-bands hidden>仅筛选选择题，按首答正确率分级，基础 ≥ 75%，中等 40%–75%（不含 75%），挑战 &lt; 40%。少于 5 人作答的题不参与难度筛选。</small>
 <details data-tags><summary>只选指定 Topic <span></span></summary><div data-topics></div></details>
 <div class="pa-row"><span data-power></span><button class="pa-link" type="button" data-do="resume" hidden>上次试卷</button></div>
 </div>
 <div data-library hidden><h3>我的组卷模板</h3>
 <label>保存当前条件为<input name="name" maxlength="90" placeholder="例如，微观每周练习"></label>
 <div class="pa-row">${btn('template','保存模板')}</div>
 <label>已有模板<select name="templates"></select></label>
 <div class="pa-row" data-t-actions>${btn('apply','套用条件')}${btn('remove','移除模板')}</div>
 <div data-weekly hidden><h3>每周生成私有草稿</h3>
 <div class="pa-grid"><label>星期<select name="day">${options(['日','一','二','三','四','五','六'].map((k,i)=>[i,'周'+k]))}</select></label>
 <label>北京时间<select name="hour">${options(Array.from({length:24},(_,i)=>[i,i+':00']))}</select></label></div>
 ${btn('schedule','确认定时生成')} ${btn('pause','暂停定时组卷')}<p data-schedule></p>
 <button type="button" data-do="last" class="pa-link" hidden>打开最近生成的草稿</button></div>
 </div>
 <div data-sheet hidden><div class="pa-row"><strong data-total></strong>${btn('print','打印导出')}</div>
 <label>试卷名称<input name="title" maxlength="90"></label>
 <p data-summary></p><div data-questions></div></div></div>
 <footer hidden><span role="alert" data-error-ai></span><div class="pa-actions">${btn('back','返回')}${btn('draw','生成预览',true)}${btn('save','保存草稿',true)}</div></footer>`;
 dlg.append(panel);
 const $=s=>panel.querySelector(s),el=k=>$('[name="'+k+'"]'),action=k=>$('[data-do="'+k+'"]');
 const scroller=$('.pb-scroll'),msg=$('[data-msg]'),error=$('[data-error-ai]');
 const post=(route,body={})=>hw('teacher-tools/'+route,{method:'POST',body});
 let state,available=[],mode='entry',paper=[],busy=false;
 const currentUnits=()=>available.filter(u=>unitCourse(u)===el('course').value);
 const checked=k=>[...panel.querySelectorAll(k+' input:checked')].map(i=>i.value);
 const boxes=(list,values)=>list.map(([id,label])=>'<label class="pb-check"><input type="checkbox" value="'+h(id)+'" '+(values.includes(id)?'checked':'')+'>'+h(label)+'</label>').join('');
 function refreshTopics(values=[],topic=''){
   const ids=checked('[data-units-ai]');
   const topics=currentUnits().filter(u=>ids.includes(u.id)).flatMap(u=>u.topics||[]);
   const rows=[...new Map(topics.map(t=>[t.id,t.id+' '+(t.title||t.name||'')]))].sort((a,b)=>sorted(a[0],b[0]));
   $('[data-topics]').innerHTML=boxes(rows,values);
   el('topic').innerHTML=options([['','不指定'],...rows]);
   el('topic').value=rows.some(r=>r[0]===topic)?topic:'';
   if(!el('topic').value)el('prefer').value='0';
   updateCount();
 }
 function updateCount(){
   const n=checked('[data-topics]').length;
   $('[data-tags] span').textContent=n?'· 已选 '+n+' 个':'';
   $('[data-bands]').hidden=el('difficulty').value==='any';
   el('prefer').disabled=!el('topic').value;
   if(!el('topic').value)el('prefer').value='0';
 }
 function setUnits(ids=[]){
   const rows=currentUnits().map(u=>[u.id,u.title||u.id]).sort((a,b)=>sorted(a[0],b[0]));
   $('[data-units-ai]').innerHTML=boxes(rows,ids);
 }
 function assign(r){
   for(const k of ['course','count','frq','skill','difficulty','avoid'])el(k).value=r[k]??'';
   setUnits(r.units);refreshTopics(r.topics,r.topic);el('prefer').value=r.prefer||0;
   $('[data-tags]').open=!!r.topics?.length;
 }
 function read(){
   return {course:el('course').value,units:checked('[data-units-ai]'),topics:checked('[data-topics]'),topic:el('topic').value,skill:el('skill').value.trim(),
     count:el('count').valueAsNumber,frq:el('frq').valueAsNumber,prefer:el('prefer').valueAsNumber,difficulty:el('difficulty').value,avoid:el('avoid').value};
 }
 function setMode(k){
   mode=k;for(const v of ['entry','library','sheet'])$('[data-'+v+']').hidden=k!==v;
   action('draw').hidden=k!=='entry';action('save').hidden=k!=='sheet';action('back').hidden=k==='entry';
   action('resume').hidden=!state.plan;action('resume').textContent=state.plan?.assignmentId?'打开上次草稿':'继续上次预览';
   $('footer').hidden=false;scroller.scrollTop=0;error.textContent='';msg.textContent='';
 }
 function templates(){
   el('templates').innerHTML=options(state.templates.map(t=>[t.id,t.title]));
   $('[data-t-actions]').hidden=!state.templates.length;
   $('[data-weekly]').hidden=!state.rights.weekly;
   const j=state.job,active=j?.status==='active';
   action('schedule').hidden=active||!state.templates.length;action('pause').hidden=!active;action('last').hidden=!j?.assignmentId;
   if(j){el('day').value=j.day;el('hour').value=j.hour}
   for(const k of ['day','hour'])el(k).disabled=active;
   $('[data-schedule]').textContent=j?[j.title,active?'下次 '+new Date(j.due).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'}):'已暂停',j.note].filter(Boolean).join(' · '):'仅保存草稿，布置前仍需确认。';
   action('remove').textContent='移除模板';
 }
 function edit(id){dlg.close();location.hash='work/edit/'+encodeURIComponent(id)}
 async function openSheet(plan,position){
   state.plan=plan;state.cursor=plan.ticket;
   const rows=plan.groups.flat(),items=await loadQuestions(rows.map(r=>r.id));
   if(!panel.isConnected||!dlg.open)return;
   if(!rows.every((r,i)=>items[i]?.id===r.id&&(items[i].version||1)===r.version))throw Error('题目已变化，请重新生成');
   paper=items;
   const rule=plan.rule;
   if(!position&&el('title').dataset.ticket!==plan.ticket)el('title').value=(labels.get(rule.course)||rule.course)+' · '+rule.count+' 题练习';
   el('title').dataset.ticket=plan.ticket;
   $('[data-total]').textContent=paper.length+' 题 · 选择 '+(rule.count-rule.frq)+' · FRQ '+rule.frq;
   const counts=new Map();for(const q of paper)counts.set(q.topic||'未标注',(counts.get(q.topic||'未标注')||0)+1);
   $('[data-summary]').textContent=[...counts].map(([t,n])=>t+' × '+n).join('　');
   let i=0;const html=[];
   for(const group of plan.groups){
     const start=i;
     html.push('<article><div class="pa-row"><b>'+(group.length>1?'第 '+(start+1)+'–'+(start+group.length)+' 题 · 共用材料':'第 '+(i+1)+' 题')+'</b><button type="button" class="pa-link" data-swap-ai="'+start+'">'+(group.length>1?'整组换题':'换题')+'</button></div>');
     for(const row of group){
       const q=paper[i++];
       html.push('<details><summary>'+h([q.type==='short'?'FRQ':'MCQ',q.topic,q.skill,bankStem(q)||'查看原题'].filter(Boolean).join(' · '))+'</summary><div data-ai-images="'+(i-1)+'"></div></details>');
     }
     html.push('</article>');
   }
   $('[data-questions]').innerHTML=html.join('');
   setMode('sheet');
   if(position){scroller.scrollTop=position.y;$('[data-swap-ai="'+position.i+'"]')?.focus({preventScroll:true});}
 }
 panel.addEventListener('toggle',e=>{
   const host=e.target.querySelector?.('[data-ai-images]');
   if(!e.target.open||!host||host.childElementCount)return;
   for(const [i,id]of paper[Number(host.dataset.aiImages)].questionImages.entries()){
     const img=new Image();img.alt='原题切片 '+(i+1);img.src='/api/homework/files/'+encodeURIComponent(id);host.append(img);
   }
 },true);
 async function update(){
   state=await post('list');
   if(!state.rights.draft)throw Error('当前没有 AI 组卷权限，仍可切换到手动组卷。');
   available=units.filter(u=>state.units.includes(u.id));
   if(!available.length)throw Error('当前没有可组卷的教学单元。');
   const choices=[...labels].filter(([k])=>available.some(u=>unitCourse(u)===k));
   el('course').innerHTML=options(choices);
   $('[data-power]').textContent=state.rights.publish?'保存后在作业编辑页确认布置':'当前仅可保存私有草稿';
   templates();
 }
 async function run(fn){
   if(busy)return;
   busy=true;error.textContent='';panel.setAttribute('aria-busy','true');
   const timer=setTimeout(()=>{error.textContent='正在处理…'},350);
   const old=panel.querySelectorAll('input:enabled,select:enabled,textarea:enabled,button:enabled');
   try{
     const work=fn();for(const q of old)q.disabled=true;
     await work;
   }catch(e){
     if(!state?.rights.draft||!available.length){
       for(const k of ['entry','sheet','library'])$('[data-'+k+']').hidden=true;
       $('footer').hidden=true;msg.textContent=e.message||'无法读取权限，请重新打开';return;
     }
     error.textContent=e.message||'请稍后重新核对';
   }
   finally{
     clearTimeout(timer);if(error.textContent==='正在处理…')error.textContent='';
     for(const q of old)q.disabled=false;
     busy=false;panel.removeAttribute('aria-busy');
     if(state?.rights.draft){updateCount();for(const k of ['day','hour'])el(k).disabled=state.job?.status==='active';}
   }
 }
 const ask=async()=>{
   const input=$('textarea'),message=input.value.trim();
   msg.textContent='';
   if(!message)throw Error('请输入组卷要求，或直接选择条件。');
   const r=await post('ask',{message,current:read()});
   if(r.question){
     msg.textContent=r.question;scroller.scrollTop=0;
     input.setSelectionRange(input.value.length,input.value.length);return;
   }
   if(r.replace){
     if(!state.plan||state.plan.assignmentId)throw Error('请先生成预览，再替换题目');
     const index=r.replace-1;
     const group=state.plan.groups.find(g=>g.some(q=>q.id===state.plan.groups.flat()[index]?.id));
     if(!group)throw Error('题号不在当前试卷中');
     if(group.length>1){await openSheet(state.plan);msg.textContent='第 '+r.replace+' 题涉及共用材料，请核对后整组换题。';return}
     await openSheet(await post('swap',{ticket:state.cursor,index}),{i:index,y:0});
     const target=$('[data-swap-ai="'+index+'"]');
     target?.scrollIntoView({block:'center'});return;
   }
   assign(r.rule);msg.textContent='已填入建议条件，请核对后生成。';scroller.scrollTop=0;
 };
 async function act(k){
   const template=el('templates').value;
   if(k==='ask')return ask();
   if(k==='templates'){templates();setMode('library');return}
   if(k==='back'){setMode('entry');return}
   if(k==='apply'){assign(state.templates.find(t=>t.id===template).rule);setMode('entry');return}
   if(k==='template'||k==='remove'||k==='schedule'||k==='pause'){
     if(k==='remove'&&action('remove').textContent!=='确认移除'){action('remove').textContent='确认移除';return}
     const rule=read(),title=el('name').value;
     let selected=template;
     if(k==='template')selected=(await post(k,{title,rule})).id;
     else await post(k,{template,day:Number(el('day').value),hour:Number(el('hour').value),ticket:state.job?.ticket});
     await update();assign(rule);el('name').value='';
     if(state.templates.some(t=>t.id===selected))el('templates').value=selected;
     msg.textContent=({template:'已保存到我的模板',remove:'已移除模板',schedule:'已开启每周组卷',pause:'已暂停定时组卷'})[k];return;
   }
   if(k==='draw')return openSheet(await post('draw',{rule:read(),ticket:state.cursor}));
   if(k==='resume')return state.plan.assignmentId?edit(state.plan.assignmentId):openSheet(state.plan);
   if(k==='save'){
     const {assignmentId}=await post('save',{ticket:state.cursor,title:el('title').value});
     if(panel.isConnected&&dlg.open)edit(assignmentId);return;
   }
   if(k==='print'){
     const {showPrintKit}=await import('./print-kit.js');
     if(dlg.open)showPrintKit({items:paper,title:el('title').value,csrf,trigger:action('print')});
   }
 }
 panel.onclick=e=>{
   const b=e.target.closest('button');if(!b||busy)return;
   if(b.dataset.swapAi!=null){
     const i=Number(b.dataset.swapAi),y=scroller.scrollTop;
     void run(async()=>openSheet(await post('swap',{ticket:state.cursor,index:i}),{i,y}));
   }else if(b.dataset.do)void run(()=>act(b.dataset.do));
 };
 el('course').onchange=()=>{setUnits();refreshTopics();el('skill').value=''};
 el('templates').onchange=()=>{action('remove').textContent='移除模板'};
 $('[data-units-ai]').onchange=()=>refreshTopics(checked('[data-topics]'),el('topic').value);
 for(const k of ['[data-topics]','[name=topic]','[name=difficulty]'])$(k).onchange=updateCount;
 void run(async()=>{
   await update();
   const scope=initial.unit||initial.topic?.split('|')[0],course=unitCourse(scope)||initial.course;
   const prior=state.plan?.rule;
   const chosen=available.find(u=>u.id===scope);
   if(prior&&!chosen&&(!course||course===prior.course))assign(prior);
   else assign({course:available.some(u=>unitCourse(u)===course)?course:el('course').value,units:chosen?[scope]:[],count:20,frq:0,avoid:'last',difficulty:'any'});
   if(chosen&&initial.topic)refreshTopics([initial.topic.split('|').at(-1)]);
   el('day').value=state.job?.day??1;el('hour').value=state.job?.hour??8;
   setMode('entry');
   try{
     const key='paper-request:'+owner.replace(/^bookself:/,''),r=JSON.parse(sessionStorage.getItem(key)||'null');sessionStorage.removeItem(key);
     if(r&&Date.now()-r.at<120000){$('textarea').value=r.message;msg.textContent='已带入要求，去掉个人信息后再解析。'}
   }catch{}
 });
 return panel;
}
