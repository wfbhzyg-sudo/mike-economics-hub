const $=id=>document.getElementById(id);
const explain={
 source:['成绩来源','第一次作答 15 分，订正通过后补 1 分。学校按哪个成绩计算？',{initial:'首次卷面分 15',official:'含订正的 16',half:'只补一半 15.5'}],
 maximum:['学校满分','想保留各份作业的满分，还是统一折算？',{0:'保留原满分',10:'折成 10 分',100:'折成 100 分'}],
 round:['取整','如果换算后是 7.5 分，你希望如何记录？',{exact:'保留精度（6 位）',tenths:'保留一位',nearest:'四舍五入到整数',up:'向上取整',down:'向下取整'}],
 missing:['到期缺交','有效截止时间已过，没有豁免、延期和提交记录时怎么处理？',{blank:'留空',zero:'记零',review:'交给我核对'}],
 late:['有效补交','迟交成绩正式发布后，怎么处理？',{auto:'按规则补登',review:'先让我确认',discount:'按折扣补登'}],
 mode:['登记方式','规则核对好以后，怎样登记新布置的普通作业？',{preview:'先试算',confirm:'逐份确认',auto:'自动登记'}]
};
const extra={latePercent:'迟交计入百分比',weight:'权重',perTen:'每满十题奖励',full:'满分奖励',extra:'允许超过满分'};
const blankRules={weight:1,perTen:0,full:0,extra:0,latePercent:100};
const when=s=>s?new Date(s).toLocaleString('zh-CN',{hour12:false}):'';
const number=v=>v==null?'空白':v+' 分';
const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
const row=(a,b,c)=>{const d=node('div',null,'row');d.append(node('span',a),node('b',b),node('span',c));return d;};
function timeline(items,make){
 const box=node('div',null,'results');box.tabIndex=0;box.append(...items.map(make));return box;
}
function action(parent,label,fn,cls='soft'){
 const b=node('button',label,cls);b.type='button';b.onclick=fn;parent.append(b);return b;
}
function appendField(parent,title,id,options){
 const label=node('label',title),x=node(options?'select':'input');x.id=id;
 if(options)x.append(new Option('请选择',''),...Object.entries(options).map(([v,s])=>new Option(s,v)));
 else {x.type='number';x.step='0.01';x.min=0;x.inputMode='decimal'}
 label.append(x);parent.append(label);return x;
}
const ruleSummary=r=>[
 explain.source[2][r.source],r.maximum?'折成 '+r.maximum+' 分':'原满分',explain.round[2][r.round],
 '权重 '+r.weight,'每十题 +'+r.perTen,'满分 +'+r.full,'上限为满分 +'+r.extra,
 '缺交'+explain.missing[2][r.missing],explain.late[2][r.late]+(r.late==='discount'?' '+r.latePercent+'%':''),explain.mode[2][r.mode]
].join(' · ');
export async function mountGrades({api,me,ctx,select}){
 const main=document.querySelector('main'),link=node('link');
 link.rel='stylesheet';link.href='./grades.css?v=1228';document.head.append(link);
 main.classList.add('grade-page');
 document.title='Mike 登分助手 · AP 一页通';
 document.querySelector('h1').textContent='Mike 登分助手';
 const back=document.querySelector('header a');
 if(new URLSearchParams(location.search).get('from')==='teacher'){
   back.href='/teacher/';back.textContent='返回教师端';
   if(document.referrer.startsWith(location.origin+'/teacher/')&&history.length>1)back.onclick=e=>{e.preventDefault();history.back()};
 }
 const root=node('div');root.id='grade';main.append(root);
 root.innerHTML=`
 <div class="line"><span class="mark" id="access"></span><a href="./index.html#school">学校连接与单次登记</a></div>
 <section><div class="line"><h2>和 Mike 说说你的要求</h2><button class="text" id="refresh">刷新记录</button></div>
 <div id="reply" role="status"></div><div class="choices" id="answers"></div>
 <form id="speak" class="compose"><textarea id="prompt" maxlength="600" aria-label="登分要求" placeholder="例如，普通作业折成 10 分，订正补一半。请勿输入学生姓名和学号。" required></textarea><button>发送</button></form>
 </section>
 <div class="tools" role="group" aria-label="登分工作"><button id="tab-setup">规则试算</button><button id="tab-book">查错补登</button><button id="tab-rules">我的规则</button></div>
 <section id="setup"><div class="line"><h2>普通作业</h2><button class="text" id="restart">重新设置</button></div>
 <div id="scope" class="fields"></div>
 <div class="fields" id="rule"></div>
 <details id="advanced"><summary>权重、加分与上限</summary><div id="more" class="fields"></div>
 <small>先折算，非零未满分按题量奖励，满分只用满分奖励。迟交折扣在奖励后计算，再封顶、取整。超满分须符合学校要求。</small></details>
 <div class="actions"><button id="sample" class="soft">用样例试算</button><button id="preview">核对名单和规则</button></div>
 <div id="plan" aria-live="polite"></div></section>
 <section id="book" hidden><h2>核对已接管的作业</h2><div id="work-fields" class="fields"></div>
 <p class="muted" id="work-note"></p><div class="actions"><button id="grade-inspect">查账并预览</button></div>
 <div id="result" aria-live="polite"></div></section>
 <section id="rules" hidden><h2>我的规则</h2><div id="versions"></div></section>`;
 const call=(route,body={})=>api('grade-assistant/'+route,body);
 const ask=(s)=>{$('reply').textContent=s;$('answers').replaceChildren()};
 const classes=ctx.classes.filter(c=>c.term&&c.course);
 const className=id=>ctx.classes.find(c=>c.id===id)?.name||'原教学班';
 const cls=appendField($('scope'),'教学班','grade-class',{}),course=appendField($('scope'),'学校开课','course',{}),type=appendField($('scope'),'学校模块','category',{});
 select(cls,classes,c=>c.term+' · '+c.name);
 const fields={};
 for(const [k,[title,,opts]] of Object.entries(explain)){
   fields[k]=appendField($('rule'),k==='maximum'?'学校满分（0 保留原满分）':title,'opt-'+k,k==='maximum'?null:opts);
 }
 for(const [k,title]of Object.entries(extra))fields[k]=appendField(k==='latePercent'?$('rule'):$('more'),title,'opt-'+k);
 const work=appendField($('work-fields'),'作业','work',{}),op=appendField($('work-fields'),'操作','op',{repair:'按原规则补登',adjust:'本次加减分',undo:'恢复上次改分前的分数'});
 const delta=appendField($('work-fields'),'调整分值（可负）','delta');delta.min=-100;delta.max=100;
 const person=appendField($('work-fields'),'处理范围','person',{});op.value='repair';
 let state,busy=false,active='setup';
 function tab(key){
   active=key;
   for(const k of ['setup','book','rules']){
     $(k).hidden=k!==key;$('tab-'+k).setAttribute('aria-pressed',String(k===key));
   }
   $('answers').replaceChildren();
 }
 function invalidate(){
   $('plan').replaceChildren();$('result').replaceChildren();
   fields.latePercent.parentElement.hidden=fields.late.value!=='discount';
   delta.parentElement.hidden=op.value!=='adjust';
 }
 function rule(){
   return Object.fromEntries(Object.entries(fields).filter(([,x])=>x.value!=='').map(([k,x])=>[k,x.type==='number'?Number(x.value):x.value]));
 }
 function assign(data,reset=false){
   for(const [k,x]of Object.entries(fields))if(k in data||reset)x.value=data[k]??blankRules[k]??'';
   $('advanced').open=Object.keys(extra).some(k=>k!=='latePercent'&&Number(fields[k].value)!==blankRules[k]);
   invalidate();
 }
 function guide(prefix=''){
   const k=Object.keys(explain).find(k=>fields[k].value==='');
   if(!k){
     ask(prefix+'请核对加分与上限。'+ruleSummary(rule())+'。可以先试算，不会写入学校。');return;
   }
   const [,q,choices]=explain[k];ask(prefix+q);
   for(const [v,label]of Object.entries(choices))action($('answers'),label,()=>{fields[k].value=v;invalidate();guide()});
 }
 function run(fn){return async e=>{
   e?.preventDefault();if(busy)return;busy=true;
   const old=document.querySelector('#status');old.textContent='正在核对…';root.inert=true;
   try{await fn();old.textContent='';}
   catch(err){old.textContent=err.message||'操作未确认，请先刷新记录';invalidate();}
   finally{busy=false;root.inert=false;}
 }}
 async function modules(){
   select(type,[],()=> '');
   if(course.value)select(type,(await api('school-connection/modules',{courseId:course.value})).types,r=>r.name);
 }
 function scope(){return {classId:cls.value,courseId:course.value,typeId:type.value,rule:rule()}}
 function current(){
   const x=state.bindings.find(b=>b.id===work.value);
   $('work-note').textContent=x?[className(x.classId),'规则 V'+x.version,x.status==='paused'?'已暂停':x.queued?'等待后台回读':x.result?.reason||x.result?.status||'待首次核对',when(x.checkedAt)].filter(Boolean).join(' · '):'选择已接管的作业。原有单次登记可在学校连接页面查看。';
   person.replaceChildren(new Option('全部符合条件的学生',''));person.parentElement.hidden=true;
   $('grade-inspect').disabled=!x;
   invalidate();
 }
 function versions(){
   const host=$('versions');host.replaceChildren();
   if(!state.rules.length)host.append(node('p','尚未保存课程规则。'));
   for(const r of [...state.rules].sort((a,b)=>b.from.localeCompare(a.from))){
     const item=node('article'),title=node('div',null,'line');
     title.append(node('b',className(r.classId)+' · V'+r.version),node('span',({active:'已启用',previous:'历史版本',paused:'已暂停'})[r.status],'mark'));
     item.append(title,node('small',r.term+' · 学校开课 '+r.courseId+' · '+when(r.from)+' 生效'),node('p',ruleSummary(r.rule)));
     if(r.problem)item.append(node('p',r.problem,'pending'));
     const buttons=node('div',null,'actions');item.append(buttons);
     action(buttons,'复制并调整',run(async()=>{
       cls.value=r.classId;course.value=r.courseId;await modules();type.value=r.typeId;
       assign(r.rule,true);tab('setup');guide('已复制草稿。');$('setup').scrollIntoView();
     }));
     if(r.status==='active')action(buttons,'暂停',()=>{
       buttons.replaceChildren(node('span','暂停本班所有助手登记，已登成绩不变。'));
       action(buttons,'确认暂停',run(async()=>{await call('pause',{id:r.id});await refresh();ask('已暂停，原有成绩保留。')}));
       action(buttons,'取消',versions,'text');
     },'text');
     host.append(item);
   }
 }
 async function refresh(){
   state=await call('list');invalidate();
   $('access').textContent=state.pilot?'原试点运行中 · 规则保持不变':!state.connected?'尚未连接学校账号':state.enabled?'本人学校账号已连接 · 可启用':'仅预览 · 请联系平台管理员开通';
   $('access').classList.toggle('off',!state.enabled);
   $('preview').disabled=!state.connected||state.pilot;
   versions();
   select(work,state.bindings,b=>className(b.classId)+' · '+b.title+' · V'+b.version+(b.status==='paused'?' · 已暂停':''));current();
   if(state.connected&&!state.pilot){
     const data=await api('school-connection/courses');
     select(course,data.courses,r=>r.course+' · '+r.session);
   }else select(course,[],()=> '');
   if(!course.value)select(type,[],()=> '');
 }
 function ready(){
   if(Object.values(fields).some(f=>!f.parentElement.hidden&&f.value===''))throw Error('请补齐规则，再试算');
 }
 async function plan(withSchool){
   invalidate();ready();
   if(withSchool&&(!cls.value||!course.value||!type.value))throw Error('请选择教学班、学校开课和成绩模块');
   const draft=scope(),r=await call(withSchool?'preview':'sample',draft);
   const box=node('div',null,'preview');
   box.append(node('h3','20 题示例 · 每题 1 分'),node('p',ruleSummary(draft.rule)));
   for(const s of r.samples)box.append(row('首答 '+s.raw+(s.recovered?'，订正 +'+s.recovered:'')+(s.late?'，迟交':''),s.points+' / '+(draft.rule.maximum||20),
     (s.late&&draft.rule.late==='review'?'待确认 · ':'')+'折算 '+s.base+'，奖励 '+s.reward+(s.ratio!==1?'，计 '+s.ratio*100+'%':'')+'，封顶 '+s.cap));
   box.append(row('到期未交',explain.missing[2][draft.rule.missing],'延期、在考、已交待批均不记零'));
   if(withSchool){
     const info=className(cls.value)+' → '+course.selectedOptions[0].text+' · '+r.module;
     box.append(node('h3',info),node('p','已匹配 '+r.roster.length+' 人，待核对 '+r.unmatched.length+' 人'));
     box.append(timeline([...r.roster,...r.unmatched],v=>v.reason?row(v.name,'待核对',v.reason):row(v.student,v.school,v.number)));
     box.append(node('p','仅接管生效后新布置的本班普通作业。有截止时间的作业到期后登记，未设截止的等待正式发布。原成绩和历史作业不变。'));
     if(!state.enabled||draft.rule.mode==='preview'||r.unmatched.length||!r.roster.length){
       box.append(node('p',!state.enabled?'缺少写入授权。':draft.rule.mode==='preview'?'仅试算。要启用，请选自动登记或逐份确认。':'请先核对全部学校账号。','pending'));
     }else{
       const controls=node('div',null,'actions confirm');
       action(controls,'确认启用 V'+r.version,run(async()=>{
         const d=await call('enable',{...draft,proof:r.proof,at:r.at});
         invalidate();ask('已保存 V'+d.version+'，'+when(d.from)+' 起生效。');await refresh();tab('rules');
       }),'primary');
       action(controls,'取消',invalidate,'text');box.append(controls);
     }
   }
   $('plan').append(box);box.scrollIntoView({block:'nearest'});
 }
 async function inspect(){
   invalidate();
   const input={id:work.value,student:person.value,op:op.value,delta:Number(delta.value)};
   if(state.bindings.find(b=>b.id===input.id)?.status==='paused')throw Error('该作业已暂停，学校成绩保留');
   if(!input.id)throw Error('请选择要核对的作业');
   if(input.op==='adjust'&&!input.delta)throw Error('请填写本次增加或扣减的分数');
   const r=await call('inspect',input),box=node('div',null,'preview');
   const bound=state.bindings.find(x=>x.id===input.id);
   box.append(node('h3',className(bound.classId)+' · '+bound.title+' · V'+bound.version),node('p',r.status));
   if(r.rows){
     const options=[new Option('全部符合条件的学生',''),...r.rows.map(v=>new Option(v.name+' · '+v.id,v.id))];
     person.replaceChildren(...options);person.value=input.student;person.parentElement.hidden=false;
     box.append(node('p','拟登记 '+r.writes+' 格 · 学校冲突 '+r.conflicts+' 格 · 依据待核 '+r.held+' 项'));
     box.append(timeline(r.rows,v=>row(v.name+' · '+v.id,number(v.before)+(v.write?' → '+number(v.points):''),v.reason+(v.raw!=null?' · 首答 '+v.raw+'，补分 '+v.recovered:''))));
     if(r.writes&&state.enabled){
       const scopeText=input.student?person.selectedOptions[0]?.text:'全部符合条件的学生';
       box.append(node('p','本次范围 · '+scopeText+'。请核对上方分数和人数。','pending'));
       const actions=node('div',null,'actions confirm');
       const commit=action(actions,(input.student?'确认':'确认全班')+op.selectedOptions[0].text+' '+r.writes+' 格',run(async()=>{
         await call('submit',{...input,proof:r.proof,at:r.at});
         invalidate();ask('已提交后台核对，预计下一轮登记。请刷新记录查看学校回执，排队期间不用重复提交。');
         await refresh();
       }),'primary');
       if(!input.student&&r.writes>1&&input.op!=='repair'){
         const label=node('label',null,'batch-check'),check=node('input');
         check.type='checkbox';commit.disabled=true;
         check.onchange=()=>{commit.disabled=!check.checked};
         label.append(check,node('span','我已核对全班 '+r.writes+' 格的变动'));box.append(label);
       }
       action(actions,'取消',invalidate,'text');box.append(actions);
     }
   }
   if(input.op!=='repair')box.append(node('small','仅处理已有系统登记的数字分。调整或恢复后的格子会保留，后续自动同步不会覆盖。原为空白的格子不自动清空。'));
   box.append(node('h3','学校回执'));
   if(!r.journal.length)box.append(node('p','暂无已确认的写入。'));
   for(const j of r.journal){
     const entry=node('details',null,'receipt');
     entry.append(node('summary',when(j.at)+' · '+({repair:'补登',auto:'自动',adjust:'调整',undo:'恢复'})[j.op]+' · '+j.changes.length+' 格'));
     entry.append(node('small','请求 '+j.request),timeline(j.changes,v=>row(v.name,v.id,number(v.before)+' → '+number(v.after))));
     box.append(entry);
   }
   $('result').append(box);box.scrollIntoView({block:'nearest'});
 }
 $('speak').onsubmit=run(async()=>{
   const text=$('prompt').value.trim();if(!text)return;
   const r=await call('ask',{text,rule:rule()});
   $('prompt').value='';invalidate();
   if(r.action==='configure'){
     tab('setup');assign(r.fields);guide('已填入草稿，尚未启用。');return;
   }
   if(r.action==='clarify'){ask(r.question);return;}
   if(r.action==='pause'){tab('rules');ask('请选择要暂停的班级。不会删除成绩。');return;}
   tab('book');op.value=['adjust','undo'].includes(r.action)?r.action:'repair';current();
   delta.value=r.delta??'';
   ask('请选择要核对的作业。查看预览后可选具体学生，再核对一次。没有确认就不会改分。');
   if(work.value&&['inspect','history'].includes(r.action))await inspect();
 });
 $('refresh').onclick=run(refresh);
 course.onchange=run(modules);
 for(const k of ['setup','book','rules'])$('tab-'+k).onclick=()=>{
   invalidate();tab(k);
   if(k==='setup')guide();
   else ask(k==='book'?'选好作业后，我会对比学校现值、正式分和上次回执。':'复制已有版本修改，或暂停这个班的后续登记。');
 };
 $('restart').onclick=()=>{assign({},true);guide()};
 for(const x of [cls,course,type,...Object.values(fields),work,op,delta,person])x.oninput=invalidate;
 for(const x of Object.values(fields))x.onchange=()=>{invalidate();guide()};
 work.onchange=current;op.onchange=invalidate;
 $('sample').onclick=run(()=>plan(false));$('preview').onclick=run(()=>plan(true));$('grade-inspect').onclick=run(inspect);
 assign({},true);tab('setup');guide();
 try{
   const key='grade-draft:'+me.user.id,draft=JSON.parse(sessionStorage.getItem(key)||'null');sessionStorage.removeItem(key);
   if(draft&&Date.now()-draft.at<120000){$('prompt').value=draft.message;ask('已带入刚才的问题。请去掉姓名、学号等个人信息，再发送给 Mike。');}
 }catch{}
 await run(refresh)();
}
