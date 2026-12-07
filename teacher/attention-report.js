const sections=[
  {key:'follow',name:'课前先联系',kinds:['deadline','missing','revise','todo']},
  {key:'teach',name:'课堂重点讲',kinds:['low','topic']},
  {key:'review',name:'等我批阅',kinds:['grading','request','review']}
];
const running=new Map();
const date=value=>new Intl.DateTimeFormat('zh-CN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(value));

function sectionFor(student){
  return sections.find(s=>s.kinds.includes(student.labels[0]?.kind))||sections[0];
}

export async function showAttentionReport({main,state,hw,h}){
  const classId=state.classId;
  const room=state.meta.classes.find(c=>c.id===classId);
  const endpoint='class-attention/'+encodeURIComponent(classId)+'/report';
  const view=document.createElement('article');
  view.className='attention-paper';
  view.innerHTML='<a class="ar-back" href="#guide">← 工作导航</a><header class="ar-title"><p>'+h(room?.name||'当前班级')+'</p><h1>课前关注报告</h1></header><div class="ar-body" aria-live="polite"></div>';
  main.replaceChildren(view);
  const body=view.lastElementChild;
  if(!room){body.textContent='选择教学班后查看报告';return;}
  const alive=()=>view.isConnected&&classId===state.classId;
  let people=new Map();
  function studentRow(person){
    return '<details class="ar-person" data-person="'+h(person.id)+'"><summary><b>'+h(person.name)+'</b><span>'+h(person.labels[0].reason)+'</span></summary></details>';
  }
  view.addEventListener('toggle',event=>{
    const row=event.target;
    if(!row.open||!row.matches('.ar-person')||row.querySelector('.ar-person-body'))return;
    const person=people.get(row.dataset.person);
    if(!person)return;
    const evidence=person.labels.map(l=>'<div class="ar-evidence"><strong>'+h(l.reason)+'</strong><ul>'+l.links.map(e=>'<li><a href="#'+h(e.path)+'">'+h(e.label)+'</a></li>').join('')+'</ul></div>').join('');
    row.insertAdjacentHTML('beforeend','<div class="ar-person-body">'+evidence+'<a class="ar-profile" href="#analytics/students/'+encodeURIComponent(person.id)+'">学生学习报告 →</a></div>');
  },true);
  function sharedTopics(items){
    const topics=new Map();
    for(const person of items){
      const label=person.labels.find(l=>l.kind==='topic');
      const topic=label&&/^Topic (\d+(?:\.\d+)+)\b/.exec(label.reason)?.[1];
      if(!topic)continue;
      if(!topics.has(topic))topics.set(topic,[]);
      topics.get(topic).push({person,label});
    }
    const rows=[...topics].filter(([,people])=>people.length>=2).sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0],undefined,{numeric:true}));
    if(!rows.length)return '';
    return '<section class="ar-topics"><h2>适合全班一起讲</h2>'+rows.map(([topic,people])=>'<details><summary><strong>Topic '+h(topic)+'</strong><span>'+people.length+' 人反复失分</span></summary><ul>'+people.map(({person,label})=>'<li>'+h(person.name)+' · '+label.links.map(e=>'<a href="#'+h(e.path)+'">'+h(e.label)+'</a>').join(' / ')+'</li>').join('')+'</ul></details>').join('')+'</section>';
  }
  let current;
  function draw(data){
    if(!alive())return;
    current=data;
    people=new Map(data.items.map(p=>[p.id,p]));
    if(!data.items.length){
      const past=data.summary;
      body.innerHTML='<section class="ar-empty"><h2>本次课前暂无待跟进事项</h2></section>'+(past?'<details><summary>上次课前摘要 · '+h(date(past.at))+'</summary><p>'+h(past.brief)+'</p><p>'+h(past.action)+'</p></details>':'');
      return;
    }
    const groups=sections.map(section=>({...section,people:data.items.filter(p=>sectionFor(p)===section)}));
    const chart=groups.map(g=>'<div class="ar-count" data-group="'+g.key+'"><span>'+g.name+'</span><b>'+g.people.length+' <small>人</small></b><progress aria-label="'+g.name+'人数" value="'+g.people.length+'" max="'+data.items.length+'"></progress></div>').join('');
    body.innerHTML='<div class="ar-overview"><p><b>'+data.items.length+'</b> 人需要关注</p><div class="ar-chart">'+chart+'</div></div><section class="ar-summary"><header><h2>课前摘要</h2><button type="button" data-generate></button></header><div data-prose></div><small role="status" data-ai-status></small></section>'+sharedTopics(data.items)+'<div class="ar-sections">'+groups.filter(g=>g.people.length).map(g=>'<section data-group="'+g.key+'"><h2>'+g.name+'<small>'+g.people.length+' 人</small></h2>'+g.people.map(studentRow).join('')+'</section>').join('')+'</div>';
    paintSummary();
  }
  function paintSummary(message=''){
    if(!alive()||!current?.items.length)return;
    const summary=current.summary;
    const prose=body.querySelector('[data-prose]'),button=body.querySelector('[data-generate]');
    prose.innerHTML=summary?'<p>'+h(summary.brief)+'</p><p><b>这节课</b> '+h(summary.action)+'</p>':'<p>用本班当前的关注记录，生成这节课的跟进建议。</p>';
    const busy=running.has(endpoint);
    button.disabled=busy;
    button.textContent=busy?'生成中…':current.generating?'查看生成进度':summary?'更新 AI 总结':'生成 AI 总结';
    button.onclick=current.generating&&!busy?()=>read():generate;
    const stamp=summary?'DeepSeek · '+date(summary.at)+' 更新'+(current.stale?' · 关注记录已变化':''):'DeepSeek';
    body.querySelector('[data-ai-status]').textContent=[stamp,message||((busy||current.generating)?'正在生成，可继续阅读':'')].filter(Boolean).join(' · ');
  }
  async function read(){
    try{draw(await hw(endpoint));}
    catch(e){
      if(!alive())return;
      if(current){paintSummary(e.message);return;}
      body.innerHTML='<p role="alert">暂时无法读取课前关注报告</p><button type="button">重试</button>';
      body.querySelector('button').onclick=read;
    }
  }
  async function observe(promise){
    try{
      const next=await promise;
      if(!alive())return;
      // Preserve open evidence and reading position when only the summary changed.
      if(JSON.stringify(next.items)===JSON.stringify(current?.items)){current=next;paintSummary();}
      else draw(next);
    }catch(e){
      if(alive()&&current){current.generating=e.status===409&&e.message.includes('正在生成');paintSummary(e.message||'生成失败，请重试');}
    }
  }
  function generate(){
    if(running.has(endpoint))return;
    const promise=hw(endpoint,{method:'POST',body:{},signal:AbortSignal.timeout(110000)}).finally(()=>running.delete(endpoint));
    running.set(endpoint,promise);paintSummary();void observe(promise);
  }
  body.textContent='正在读取本班关注记录…';
  await read();
  const pending=running.get(endpoint);
  if(pending&&alive())void observe(pending);
}
