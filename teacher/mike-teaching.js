// Loaded on demand inside Mike's existing shadow root. Never render teacher
// or model text as markup. Navigation is optional and cannot execute a tool.
const node=(tag,text,cls)=>{
 const el=document.createElement(tag);
 if(text!=null)el.textContent=text;
 if(cls)el.className=cls;
 return el;
};
const fmt=date=>date?new Date(date).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}):'';
const field=(label,value,type='text')=>{
 const el=node('label',label),control=node(type==='area'?'textarea':'input');
 if(type!=='area')control.type=type;
 control.value=value??'';el.append(control);return {el,control};
};
const fold=(title,host,open=false)=>{
 const d=node('details');d.append(node('summary',title));d.open=open;host.append(d);return d;
};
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
const styles=String.raw`
.mike-teach {display:grid;grid-template-columns:minmax(0,1fr);gap:8px;padding:8px 4px 16px;min-width:0;max-width:100%;font:14px/1.55 system-ui;color:#213e50;overflow-wrap:anywhere;white-space:normal}
.mike-teach *{min-width:0;max-width:100%;box-sizing:border-box}
.mike-teach h3,.mike-teach p,.mike-teach h4{margin:0;white-space:pre-wrap}
.mike-teach h3{font-size:16px;line-height:1.45}
.mike-teach small{font-size:12px;color:#53677a}
.mike-teach details{border-top:1px solid #dce4e7;padding:0 0 4px}
.mike-teach summary{cursor:pointer;min-height:44px;padding:11px 0 8px;font-weight:600}
.mike-teach details[open]>:not(summary){margin-block-end:8px}
.mike-teach .mt-row{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px}
.mike-teach button,.mike-teach a{background:none;color:#12675f;border:0;text-align:left;display:inline-flex;align-items:center;min-height:44px;min-width:44px;padding:6px 4px;cursor:pointer;white-space:normal;line-height:1.4;font-size:14px;font-weight:600;border-radius:8px}
.mike-teach a{text-decoration:underline;text-underline-offset:4px}
.mike-teach button.mt-main{background:#145f58;color:white;padding:8px 16px;justify-content:center}
.mike-teach button:disabled{opacity:.5;cursor:default}
.mike-teach button:hover,.mike-teach summary:hover{background-color:#e9f1f2;color:#123}
.mike-teach label{display:grid;gap:4px;margin:4px 0;font-size:13px}
.mike-teach input,.mike-teach select,.mike-teach textarea{width:100%;min-height:44px;padding:8px;border:1px solid #adbec4;border-radius:8px;background:#fff;color:#153746;font:16px/1.45 system-ui}
.mike-teach label:has(input[type=checkbox]){display:flex;align-items:center;gap:12px;min-height:44px}.mike-teach input[type=checkbox]{width:24px;min-height:24px}.mike-teach textarea{resize:vertical;min-height:96px}
.mike-teach img{display:block;width:100%;height:auto;object-fit:contain}
.mike-teach .mt-page{background:#f8f5ea;border:1px solid #e4dfd1;padding:16px;border-radius:10px;white-space:pre-wrap}
.mike-teach .mt-page h4{font-size:17px;margin-bottom:8px}
.mike-teach .mt-note{white-space:pre-wrap;color:#42596a}
.mike-teach .mt-question{padding:8px 0 0;border-top:1px solid #e0e8ec}
.mike-teach :focus-visible{outline:2px solid #147268;outline-offset:-2px}
.mike-chat:has(.mike-teach) .mike-chat-messages{overscroll-behavior:contain}
`;
export function createStudio({ui,api,log,input,form,status,message,close,host,csrf,owner,current}){
 let task,seq=0,busy=false,lastMessage='',inflight=null;
 const storage='mike-teaching:'+owner;
 const remember=id=>{try{if(id)sessionStorage.setItem(storage,id);else sessionStorage.removeItem(storage)}catch{}};
 const remembered=()=>{try{return sessionStorage.getItem(storage)}catch{return null}};
 if(!ui.querySelector('[data-mt-style]')){
   const style=node('style',styles);style.dataset.mtStyle='';ui.append(style);
 }
 const send=ui.querySelector('[type=submit]'),stop=ui.querySelector('[data-action=stop]');
 const post=(op,data={})=>api('mike-teaching/'+op,{method:'POST',signal:inflight?.signal,body:JSON.stringify(data)});
 function clear(){seq++;inflight?.abort();task=null;lastMessage='';remember(null);log.querySelectorAll('.mike-teach').forEach(el=>el.remove());}
 function button(text,fn,main=false){
   const b=node('button',text,main?'mt-main':'');b.type='button';b.onclick=async()=>{
     if(busy||b.disabled||b.hasAttribute('aria-busy')||!current())return;
     b.setAttribute('aria-busy','true');
     try{await fn(b)}catch(e){status.textContent=e.message}finally{b.removeAttribute('aria-busy')}
   };return b;
 }
 function link(box,pair){
   if(!pair)return;
   const [label,url]=pair;
   if(!/^\/teacher\/#|^\/assets\/course-center\/index\.html\?grade=1&from=teacher$/.test(url))return;
   const a=node('a',label);a.href=url;a.onclick=()=>{remember(task?.id);void close(true)};box.append(a);
 }
 const row=(...children)=>{const r=node('div',null,'mt-row');r.append(...children);return r};
 function card(){
   log.querySelectorAll('.mike-teach').forEach(el=>el.remove());
   const box=node('section',null,'mike-teach');
   box.setAttribute('aria-label','教学任务');log.append(box);return box;
 }
 const reveal=box=>requestAnimationFrame(()=>{if(box.isConnected)log.scrollTop+=box.getBoundingClientRect().top-log.getBoundingClientRect().top-12});
 async function run(fn,label='正在核对…',question=''){
   if(busy||!current())return;
   const id=++seq;busy=true;send.disabled=true;stop.hidden=false;inflight=new AbortController();
   host.dataset.state='responding';status.textContent=label;
   if(question){
     const last=log.querySelector('[data-mt-reply]');
     if(last){last.className='mike-message assistant';delete last.dataset.mtReply;log.append(last)}
     message('user',question);lastMessage=question
   }
   const old=log.querySelector('.mike-teach');if(old)old.inert=true;
   try{
    const r=await fn();
    if(seq!==id||!current())return;
    if(question&&input.value.trim()===question)input.value='';
    if(r.task){task=r.task;remember(task.id)}
    status.textContent='';render(r);
   }catch(e){
    if(!current()||id!==seq)return;
    const text=e.name==='AbortError'?'已停止等待，请核对最新任务再重试。':e.message;
    status.textContent=text;
    if(e.status===403||e.status===404){if(!task||e.status===404)clear()}
    const target=log.querySelector('.mike-teach')||card();
    target.querySelector('[data-mt-error]')?.remove();
    const note=node('div',text);note.dataset.mtError='';
    note.append(row(button('读取最新版',()=>task?read(task.id):list()),button('新任务',reset)));
    target.prepend(note);reveal(target);
   }finally{
    if(old)old.inert=false;
    if(id===seq||!task){busy=false;inflight=null;if(current()){stop.hidden=true;send.disabled=false;host.dataset.state='done'}}
   }
 }
 const read=id=>run(()=>post('read',{task:id}));
 const list=()=>run(()=>post('list'));
 function reset(){clear();input.value='';status.textContent='';message('assistant','已开始新的教学任务。可以说明班级、主题和课时。');input.focus()}
 function act(action,fields={},question=''){
   const payload={task:task?.id,version:task?.version,paper:task?.paper?.revision,request:crypto.randomUUID(),action,
    hint:document.querySelector('#context-class')?.value||'',token:task?.pending?.token,...fields};
   const loading=action==='upload'?'正在提取正文，排除隐藏页和疑似答案…':action==='confirm'?'正在核对名单和回执…':'正在核对课程、教案和题目…';
   return run(()=>post(action==='upload'?'upload':'act',payload),loading,question);
 }
 const say=(text,fields={})=>act('say',{message:text,...fields},text);
 async function upload(file){
   if(!file||busy)return;
   if(file.size>16*1024*1024){status.textContent='请使用 16 MB 以内的文件';return}
   const data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.onerror=reject;r.readAsDataURL(file)});
   await act('upload',{name:file.name,data});
 }
 function projector(d,getPage){
   const t=task,cls=t.classId?.replace(/^bookself-class:/,'');
   if(!cls)return;
   const pane=fold('投到课堂大屏',d),result=node('div');
   const remote=sessionStorage.getItem('live-remote')||crypto.randomUUID();
   sessionStorage.setItem('live-remote',remote);
   const call=(path,data)=>api('live/'+path,{headers:{'x-class-remote':remote},...(data?{method:'POST',body:JSON.stringify(data)}:{})});
   let room;
   async function loadRoom(){
     const live=await call('bootstrap'),entry=live.classes.find(c=>c.cls===cls);
     if(!pane.isConnected)return;
     if(!entry){result.textContent='请先核对教学班';return}
     if(!entry.sid){
       const code=field('输入 /board 大屏上的六位配对码','');
       code.control.inputMode='numeric';code.control.maxLength=6;
       result.replaceChildren(code.el,button('配对到'+entry.name,async()=>{
         room=await call('pair',{cls,code:code.control.value.trim()});ready();
       }));
     }else{
       room=await call('view?sid='+encodeURIComponent(entry.sid));ready();
     }
   }
   function ready(){
     if(!room.control){result.replaceChildren(node('p','当前由另一台设备控制。请在原遥控器继续。'));return}
     if(room.round){result.textContent='请先在遥控器结束当前随堂练。';return}
     const n=getPage(),page=t.lesson.pages[n];
     const paint=async()=>{
       const version=room.version;
       result.replaceChildren(node('p','正在等待大屏显示第 '+(n+1)+' 页…'));
       for(let i=0;i<7&&pane.isConnected;i++){
         const next=await call('view?sid='+encodeURIComponent(room.sid));
         if(next.version!==version||!next.control){result.textContent='当前画面已变化，请重新核对。';return}
         if(next.ack===version){result.textContent=next.name+' · 大屏已显示第 '+(n+1)+' 页';return}
         await new Promise(r=>setTimeout(r,450));
       }
       result.replaceChildren(node('p','尚未收到大屏回执。'),button('重新核对',paint));
     };
     result.replaceChildren(node('p',room.name+' · 已加入 '+room.joined+' 人'),node('p',page.title+' · '+page.slide),button('确认投出第 '+(n+1)+' 页',async()=>{
       room=await call('command',{action:'show',sid:room.sid,cls,version:room.version,op:crypto.randomUUID(),
         ref:{kind:'slide',file:'lesson:'+t.id,version:t.version,page:n+1}});
       await paint();
     },true));
   }
   pane.append(result,button('核对当前页与屏幕',loadRoom));
   pane.ontoggle=()=>{if(pane.open)loadRoom().catch(e=>result.textContent=e.message)};
   return ()=>{if(pane.open){result.textContent='预览页已变化，请重新核对。'}};
 }
 function lesson(box,l){
   const d=fold(l.minutes+' 分钟教案 · '+l.pages.length+' 页',box,!task.pending);
   const page=node('div',null,'mt-page'),notes=node('p',null,'mt-note'),index=node('small');
   let i=0,invalidate;
   const prev=button('上一页',()=>show(i-1)),next=button('下一页',()=>show(i+1));
   function show(n){
    invalidate?.();i=n;prev.disabled=i===0;next.disabled=i===l.pages.length-1;
    const p=l.pages[i];
    page.replaceChildren(node('h4',p.title),node('p',p.slide));notes.textContent='讲稿 · '+p.notes;
    index.textContent=(i+1)+' / '+l.pages.length+' · '+l.times[i]+' 分钟';
   }
   show(0);d.append(node('small',l.source+' · '+l.times.join(' + ')+' 分钟'),page,row(prev,index,next),notes);
   invalidate=projector(d,()=>i);
   const edit=fold('微调讲稿和学生页',d);
   const time=field('课时（分钟）',l.minutes,'number');edit.append(time.el);
   const inputs=l.pages.map((p,i)=>{
     const h=field('第 '+(i+1)+' 页',p.title),s=field('学生页',p.slide,'area'),n=field('仅教师可见',p.notes,'area');
     edit.append(h.el,s.el,n.el);return ()=>({title:h.control.value,slide:s.control.value,notes:n.control.value});
   });
   edit.append(button('保存教案',()=>act('editLesson',{minutes:Number(time.control.value),pages:inputs.map(fn=>fn())}),true));
   d.append(row(button('放映学生页',()=>{
    const w=window.open('','_blank');if(!w)throw Error('请允许打开单独的放映窗口');
    w.opener=null;w.document.title='AP 一页通 · 学生页';
    w.document.body.style.cssText='margin:0;background:#fbf8ef;color:#173646;font:3vw/1.6 system-ui;display:grid;align-content:center;min-height:100vh;padding:0 8vw;box-sizing:border-box;white-space:pre-wrap';
    let j=i;
    function paint(){const p=l.pages[j];w.document.body.replaceChildren(node('h2',p.title),node('p',p.slide),node('small',(j+1)+' / '+l.pages.length))}
    w.onkeydown=e=>{if(e.key==='Escape')w.close();if(['ArrowRight','ArrowLeft',' '].includes(e.key)){j=Math.max(0,Math.min(l.pages.length-1,j+(e.key==='ArrowLeft'?-1:1)));paint()}};
    w.onclick=()=>{j=(j+1)%l.pages.length;paint()};paint();
   }),button('导出教案',()=>download(l.title+'.txt',new Blob([l.title+'\n\n'+l.pages.map((p,k)=>l.times[k]+' 分钟 · '+p.title+'\n'+p.slide+'\n讲稿 · '+p.notes).join('\n\n')],{type:'text/plain'})))));
 }
 function download(name,blob){
   const a=node('a');a.download=name;a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 }
 async function print(p,format){
   const path='library/assembled-papers/'+encodeURIComponent(p.id);
   const meta=await api(path);
   const res=await fetch('/api/homework/'+path,{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},
     body:JSON.stringify({...meta,print:{format,qr:true,duplex:true,cover:'compact',calculator:'none'}})});
   if(!res.ok)throw Error((await res.json()).error);
   download((format==='student'?'学生卷':'教师卷')+'.pdf',await res.blob());
 }
 function paper(box,p){
   const d=fold('查看 '+p.questions.length+' 道题'+(p.published?' · 已发布':' · 私人草稿'),box);
   d.append(row(button('学生卷 PDF',()=>print(p,'student')),button('教师卷 PDF',()=>print(p,'teacher'))));
   for(const [i,q] of p.questions.entries()){
     const item=node('div',null,'mt-question');
     item.append(node('h4',(i+1)+' · '+(q.topic||'自拟题')+' · '+q.points+' 分'),node('small',[q.source,q.version?'v'+q.version:'',q.adapted?'本卷改编':'',task.locked?.includes(q.key)?'已保护':''].filter(Boolean).join(' · ')));
     if(q.text)item.append(node('p',q.text));
     for(const id of q.images||[]){const img=node('img');img.alt='第 '+(i+1)+' 题原题';img.loading='lazy';img.src='/api/homework/files/'+encodeURIComponent(id);item.append(img)}
     const key=fold('教师答案',item);key.append(node('p',[q.answer,q.criteria].filter(Boolean).join('\n')||'待手动批阅'));
     if(!p.published){
       const edit=fold('调整本题',item);
       const text=field('本卷题干或补充说明',q.text,'area'),points=field('分值',q.points,'number'),answer=field('本卷答案',q.answer);
       edit.append(text.el,points.el,answer.el,button('保存本题',()=>act('edit',{index:i,prompt:text.control.value,maxPoints:Number(points.control.value),answer:answer.control.value})));
       item.append(row(button('换第 '+(i+1)+' 题',()=>act('swap',{index:i})),button('提交勘误',()=>{input.value='第 '+(i+1)+' 题勘误，';input.focus()})));
     }
     d.append(item);
   }
   if(!p.published){
    const add=fold('补一道自拟简答题',d),prompt=field('题目',null,'area');
    add.append(prompt.el,button('加入本卷',()=>act('custom',{prompt:prompt.control.value})));
   }
 }
 function publication(box,t){
   const p=t.pending;
   if(p){
     if(p.preview){
       const v=p.preview;
       box.append(node('h3',v.className+' · '+v.count+' 人'),node('p',v.title+' · '+v.questions+' 题 · '+(v.targeted?'仅错答学生':'本次名单')+' · '+(v.exam?'考试':'练习')+(v.timeLimitMinutes?' '+v.timeLimitMinutes+' 分钟':'')+'\n'+(fmt(v.opensAt)||'确认后立即开放')+' · '+(fmt(v.dueAt)?fmt(v.dueAt)+' 截止':'未设截止')+'（北京时间）\n仅一次作答，不含答案。'));
     }
     box.append(row(button(p.label,()=>act('confirm'),true),button('取消',()=>act('cancel'))));
   }
   if(!t.paper||t.paper.published||t.receipt?.withdrawn)return;
   const d=fold(p?'修改范围和时间':'布置作业',box);
   const cls=node('select');cls.setAttribute('aria-label','接收班级');
   cls.add(new Option('请选择同科教学班',''));
   const update=async()=>{const list=await post('list');for(const c of list.classes.filter(c=>c.course===t.course))cls.add(new Option(c.name,c.id,false,c.id===t.classId))};
   d.ontoggle=()=>{if(d.open&&cls.length===1)update().catch(e=>status.textContent=e.message)};
   const value=s=>s?new Date(Date.parse(s)+28800000).toISOString().slice(0,16):'';
   const v=p?.preview||t.paper;
   const start=field('开放时间（北京，留空立即）',value(v.opensAt),'datetime-local'),end=field('截止时间（北京）',value(v.dueAt),'datetime-local');
   const minutes=field('限时分钟数（0 不限）',v.timeLimitMinutes||v.limit||0,'number');
   const exam=field('考试模式',null,'checkbox');exam.control.checked=v.exam??v.mode==='exam';
   const targeted=field('仅原题错答学生',null,'checkbox');targeted.control.checked=v.targeted??!!t.targeted;
   const date=f=>f.control.value?new Date(f.control.value+':00+08:00').toISOString():null;
   d.append(cls,start.el,end.el,minutes.el,exam.el);
   if(t.targeted)d.append(targeted.el);
   d.append(button('核对发布范围',()=>{
     if(!cls.value)throw Error('请选择教学班');
     return act('preview',{classId:cls.value,options:{targeted:targeted.control.checked,opensAt:date(start),dueAt:date(end),timeLimitMinutes:Number(minutes.control.value),exam:exam.control.checked}});
   },true));
 }
 function gradeControls(box,g){
   const pane=fold('微调我的登分规则',box,!g.report);
   const values={...blankRules,...task.gradeRule},read={};
   const select=(label,host=pane)=>{
     const line=node('label',label),el=node('select');
     el.add(new Option('请选择',''));line.append(el);host.append(line);return el;
   };
   for(const [key,[label,question,choices]] of Object.entries(explain)){
     const el=select(question);
     for(const [k,v] of Object.entries(choices))el.add(new Option(v,k));
     el.value=values[key]??'';
     read[key]=()=>{if(!el.value)throw Error('请补充'+label);return key==='maximum'?Number(el.value):el.value};
   }
   for(const [k,label] of Object.entries(extra)){
     const f=field(label,values[k],'number');pane.append(f.el);read[k]=()=>Number(f.control.value);
   }
   const rule=()=>Object.fromEntries(Object.entries(read).map(([k,fn])=>[k,fn()]));
   pane.append(button('保存并试算',()=>act('gradeRule',{rule:rule()}),true));
   if(!g.report||!g.connected||g.pilot)return;
   const d=fold('核对本人学校课程',box),detail=node('div');
   const cls=select('教学班',d),course=select('学校课程',d),type=select('成绩模块',d);
   const call=(action,data)=>api(action,{method:'POST',body:JSON.stringify(data)});
   d.ontoggle=async()=>{
     if(!d.open||cls.length>1)return;
     try{
       const [state,external]=await Promise.all([post('list'),api('school-connection/courses')]);
       for(const c of state.classes)cls.add(new Option(c.name,c.id,false,c.id===task.classId));
       for(const c of external.courses)course.add(new Option(c.course+' · '+c.session,c.id));
     }catch(e){detail.textContent=e.message}
   };
   d.onchange=()=>detail.replaceChildren();
   pane.oninput=()=>detail.replaceChildren();
   course.onchange=async()=>{
     const courseId=course.value;type.length=1;
     if(!courseId)return;
     try{const r=await call('school-connection/modules',{courseId});
       if(courseId===course.value)for(const c of r.types)type.add(new Option(c.name,c.id));
     }catch(e){detail.textContent=e.message}
   };
   d.append(button('核对名单和生效范围',async()=>{
     const args={classId:cls.value,courseId:course.value,typeId:type.value,rule:g.report.rule};
     const v=await call('grade-assistant/preview',args);
     if(args.classId!==cls.value||args.courseId!==course.value||args.typeId!==type.value)return;
     detail.replaceChildren(node('p',v.module+' · 匹配 '+v.roster.length+' 人，待核 '+v.unmatched.length+' 人。仅影响生效后新布置的普通作业。'));
     for(const u of v.roster)detail.append(node('p',u.student+' → '+u.school));
     for(const u of v.unmatched)detail.append(node('p',u.name+' · '+u.reason));
     if(g.enabled&&v.roster.length&&!v.unmatched.length&&args.rule.mode!=='preview'){
       detail.append(row(button('确认启用 V'+v.version,async()=>{
         const r=await call('grade-assistant/enable',{...args,proof:v.proof,at:v.at});
         detail.replaceChildren(node('p','已启用 V'+r.version+' · '+fmt(r.from)));
       },true),button('取消',()=>detail.replaceChildren())));
     }
   }),detail);
 }
 function analysis(box,d){
   const group=fold('首答证据与名单',box);
   group.append(node('p',(d.snapshot?'发布快照':'当前名单')+' · 第 '+d.version+' 版 · 缺考 '+d.absent+' 人\n未交：'+(d.missing.join('、')||'无')+'\n订正通过 '+d.passed+' 条 · 待审 '+d.manual+' 条'));
   for(const r of d.items)group.append(node('p','第 '+r.n+' 题 '+r.topic+' · '+(r.total?r.right+' / '+r.total+' 正确 · '+Object.entries(r.distribution).map(([k,v])=>k+' '+v).join('，'):'暂无有效首答')));
   if(d.question){
     const q=fold('第 '+d.focus+' 题 · '+(d.question.source||'本卷题面'),group);
     if(d.question.text)q.append(node('p',d.question.text));
     for(const id of d.question.images||[]){const img=node('img');img.alt='原题切片';img.loading='lazy';img.src='/api/homework/files/'+encodeURIComponent(id);q.append(img)}
     q.append(node('p','教师答案 · '+(d.question.answer||'请手动核对')));
   }
   if(d.people?.length){
     const person=fold('个人反馈草稿 · 未发送',box);
     const pick=node('select'),text=node('textarea');text.setAttribute('aria-label','反馈草稿');pick.setAttribute('aria-label','选择本班学生');
     d.people.forEach((p,i)=>pick.add(new Option(p.name,String(i))));
     const drafts=d.people.map(p=>p.report);
     pick.onchange=()=>{text.value=drafts[pick.selectedIndex]};text.oninput=()=>{drafts[pick.selectedIndex]=text.value};pick.onchange();
     person.append(pick,text,button('导出本条',()=>download('反馈草稿.txt',new Blob([text.value],{type:'text/plain'}))));
   }
   if(d.focus)box.append(button('准备两道复测题',()=>act('retest',{workId:d.assignmentId})));
 }
 function render(r){
   const box=card();
   if(r.answer){const el=node('p',r.answer);el.dataset.mtReply='';box.append(el)}
   if(r.tasks){
     box.append(node('h3','我的教学任务'),button('新任务',reset));
     for(const t of r.tasks)box.append(button(t.title+' · '+fmt(t.updated),()=>read(t.id)));
     if(r.plans.length){const jobs=fold('私人计划',box);for(const j of r.plans)jobs.append(button(j.title+' · '+(j.status==='active'?fmt(j.due):'已暂停')+' '+(j.note||''),()=>read(j.task)))}
     if(r.materials.length){const docs=fold('我的资料',box);for(const f of r.materials)docs.append(button(f.name+' · '+fmt(f.created),()=>act('material',{materialId:f.id})))}
     reveal(box);return;
   }
   for(const c of r.choices||[])box.append(button(c.name,()=>say(r.retry,{classId:c.id})));
   if(r.works?.length){const d=fold('选择作业',box,!r.analysis);for(const w of r.works)d.append(button(w.title+' · '+fmt(w.at),()=>r.retry?say(r.retry,{workId:w.id,classId:r.classId}):act('analyze',{workId:w.id,classId:r.classId})))}
   if(r.analysis)analysis(box,r.analysis);
   for(const v of r.coach||[]){
     const item=fold(v.topic+' · '+v.title+' · '+v.affected+' / '+v.n,box,true);
     item.append(node('p',v.advice),node('p',v.anchor),node('p',v.followup),button('按此备课',()=>say('按 Topic '+v.topic+' 备课，主题是'+v.title)));
   }
   if(r.grades){
     gradeControls(box,r.grades);
     for(const s of r.grades.report?.samples||[])box.append(node('p','首答 '+s.raw+' → '+s.points));
     for(const b of r.grades.jobs){
       const job=fold(b.title+' · '+b.status,box);
       job.append(button('核对学校回执',async()=>{
         const call=(action,data)=>api('grade-assistant/'+action,{method:'POST',body:JSON.stringify(data)});
         const args={id:b.id,op:'repair'},v=await call('inspect',args);
         job.append(node('p',v.status||'拟补登 '+v.writes+' 格 · 冲突 '+v.conflicts+' 格 · 待核 '+v.held+' 项'));
         for(const u of v.rows||[])job.append(node('p',[u.name,u.before??'空',u.write?'→ '+u.points:'',u.reason].join(' ')));
         if(v.writes&&r.grades.enabled)job.append(button('确认补登 '+v.writes+' 格',async btn=>{
           const result=await call('submit',{...args,proof:v.proof,at:v.at});
           btn.replaceWith(node('p',result.queued?'已排队，请重新核对学校回执。':'请核对学校回执。'));
         },true));
       }));
     }
   }
   if(r.material){
     const d=fold('资料正文与排除页',box);
     const picked=[];
     r.material.pages.forEach(p=>{
       const f=field('第 '+p.n+' 页 · '+(p.text||p.reason),null,'checkbox');
       f.control.disabled=!p.text;f.control.checked=!!p.text;
       picked.push([p.n,f.control]);d.append(f.el);
     });
     const topic=field('答疑资料 Topic',task.rule?.topic||task.rule?.topics?.[0]||'');
     d.append(topic.el,button('核对开放范围',()=>act('share',{topic:topic.control.value,pages:picked.filter(([,v])=>v.checked).map(([n])=>n)})));
   }
   if(task&&!r.choices){
     const t=task;
     if(t.material&&!r.material)box.append(button('查看备课资料',()=>act('material',{materialId:t.material})));
     if(t.shared&&!t.shared.withdrawn)box.append(button('撤回答疑资料 · '+t.shared.name,()=>act('unshare')));
     if(t.lecture){
       const v=t.lecture;
       box.append(node('small',fmt(v.since)+' 至 '+fmt(v.at)+'（北京） · 本班作业有效首答，未作答不计'));
       for(const r of v.receipts){
         link(box,r.link);
         const d=fold('查看入选依据 · '+r.count+' 题',box);
         for(const q of r.items)d.append(node('p',q.title+' · '+q.correct+' / '+q.total+' 正确'));
       }
     }
     box.append(node('small',t.title+' · 第 '+t.version+' 版'));
     if(t.receipt)box.append(node('p',t.receipt.className+' · '+t.receipt.count+' 人 · '+(t.receipt.withdrawn?'已撤回':fmt(t.receipt.at)+' 已发布')));
     publication(box,t);
     if(t.lesson)lesson(box,t.lesson);
     if(r.project){
       const live=[...box.querySelectorAll('summary')].find(n=>n.textContent==='投到课堂大屏');
       if(live){live.parentElement.parentElement.open=true;live.parentElement.open=true;requestAnimationFrame(()=>reveal(live))}
     }
     if(t.paper)paper(box,t.paper);
     if(t.history?.length&&!t.paper?.published){
       const h=fold('版本记录',box);
       for(const v of t.history)h.append(button('恢复至 '+fmt(v.at)+' 修改前',()=>act('undo',{versionId:v.id})));
     }
   }
   link(box,r.link||task?.link);
   box.append(row(button('我的任务',list),button('新任务',reset)));
   reveal(box);
 }
 const restore=()=>{const id=remembered();if(id&&!busy)return read(id)};
 return {analyzeSheet:(classId,workId)=>act('analyze',{classId,workId,task:undefined,version:undefined,paper:undefined,token:undefined},'分析这份已发布纸卷'),say,list,upload,restore,reset:clear,cancel:()=>{inflight?.abort();return busy},get active(){return !!task},get busy(){return busy}};
}
