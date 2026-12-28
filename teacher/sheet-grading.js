import {escapeHTML as h} from '../homework/search-text.js';
import {confirmAction} from '../homework/workspace-dialogs.js';
import {rectify,cropBox,W,H} from './scan-geometry.js';

const sum=values=>values.some(x=>x===null||!Number.isFinite(x))?null:Math.round(values.reduce((a,b)=>a+b,0)*1e6)/1e6;
const total=q=>sum(q.scores);
const result=r=>r.publishedAt?'已发布':r.final?'已复核':r.running?'批阅中 · '+r.running+' 题':r.drafted?'已暂存':r.held?'需核对 · '+r.held+' 题':'待复核';

export async function gradeDesk({body,batch,published,request,run,tell,safeLeave,setDirty,signal,back}){
  const base='/'+batch.key+'/grades';
  const panel=document.createElement('section');
  panel.className='sg-desk';
  const $=s=>panel.querySelector(s);
  const names=new Map(batch.people.map(p=>[p.n,p]));
  const name=n=>names.get(n).n+' · '+names.get(n).name;
  const pageRows=n=>batch.pages.filter(p=>p.approved&&p.student===names.get(n).id).sort((a,b)=>a.page-b.page);
  let timer,destroyed=false,record,n,index=0,cache,originalScroll=0,epoch=0;
  function dispose(){
    signal.removeEventListener('abort',dispose);clearTimeout(timer);destroyed=true;epoch++;cache=null;
  }
  signal.addEventListener('abort',dispose,{once:true});
  const active=()=>!destroyed&&panel.isConnected;
  function poll(fn){
    clearTimeout(timer);
    timer=setTimeout(()=>{
      if(!active())return;
      if(document.hidden||body.inert)return poll(fn);
      void fn().catch(e=>{if(active())tell(e.message);});
    },5000);
  }
  let reviewed=[];
  async function issue(rows){
    const targets=rows.map(({n,revision})=>({n,revision}));
    const who=rows.length===1?name(rows[0].n)+'（'+rows[0].sum+' / '+rows[0].max+' 分）':rows.length+' 名已复核学生';
    if(!await confirmAction('向'+who+'发布《'+batch.title+'》的成绩和学生反馈？失分题将进入订正，发布后锁定本次复核记录。',{confirmLabel:'发布成绩',cancelLabel:'再核对'}))return;
    const saved=await request(base+'/publish','POST',{targets});
    published();
    if(record)await detail(await request(base+'/'+n));
    else await refresh();
    tell(saved.added?'已发布 '+saved.added+' 份，成绩与错题已同步':'成绩已发布，无需重复操作');
  }
  function roster(list){
    reviewed=list.filter(r=>r.final&&!r.publishedAt);
    record=null;cache=null;epoch++;clearTimeout(timer);
    const ungraded=list.filter(p=>!p.revision);
    panel.innerHTML=`<div class="sg-head"><button data-back>返回收卷</button><h3>已齐 ${list.length} / ${batch.people.length} 人</h3><button data-reload-list>刷新</button></div>
      <div class="sg-list"><div class="sg-intro"><p>已发布 ${list.filter(r=>r.publishedAt).length} 人 · 待发布 ${reviewed.length} 人</p>
      ${reviewed.length?`<button class="sr-primary" data-publish-all>发布已复核（${reviewed.length}）</button>`:''}
      ${ungraded.length?`<button class="sr-primary" data-all>批阅全部未批卷（${ungraded.length}）</button>`:''}</div>
      ${list.map(r=>`<article><strong>${h(name(r.n))}</strong><span>${r.revision?result(r):'未批阅'}</span>
        <b>${r.sum!=null?r.sum+' / '+r.max:'—'}</b><button data-person="${r.n}" ${r.revision?'':'class="sr-primary"'}>${!r.revision?'开始批阅':r.running||r.final?'查看':'复核'}</button></article>`).join('')||'<p>请先回到收卷，确认至少一名学生的全部页面。</p>'}</div>`;
    $('.sg-list').scrollTop=originalScroll;
    if(list.some(r=>r.running))poll(async()=>{
      const v=epoch,reply=await request(base);
      if(active()&&epoch===v&&!body.inert){originalScroll=$('.sg-list').scrollTop;roster(reply.list);}
    });
  }
  async function refresh(){
    if(!await safeLeave())return;
    const data=await request(base);
    setDirty(false);roster(data.list);
  }
  async function enqueue(people){
    const list=[...people];let done=0;
    async function submit(){
      while(list.length&&active()){
        const person=list.shift();
        await request(base+'/'+person,'POST',{});
        tell('已提交 '+(++done)+' / '+people.length+' 份');
      }
    }
    const runs=await Promise.allSettled([submit(),submit()]);
    await refresh();
    const failed=runs.find(r=>r.status==='rejected');
    tell(failed?'部分未提交，已回读进度。'+failed.reason.message:'已提交 '+done+' 份，可关闭窗口稍后复核');
  }
  async function image(row){
    if(cache?.id===row.id)return cache.canvas;
    const blob=await request('/'+batch.key+'/pages/'+row.id);
    const url=URL.createObjectURL(blob);
    try{
      const img=new Image();img.src=url;await img.decode();
      const canvas=rectify(img,row.corners);
      cache={id:row.id,canvas};return canvas;
    }finally{URL.revokeObjectURL(url);}
  }
  function choiceFields(q,readonly){
    if(!q.labels)return '';
    const selected=q.selection??(q.score!=null?q.marked.join(''):null);
    const disabled=readonly?'disabled':'';
    const button=(v,label)=>`<button type="button" data-choice="${v}" aria-pressed="${v?!!selected?.includes(v):selected===''}" ${disabled}>${h(label)}</button>`;
    return `<div class="sg-choice" role="group" aria-label="核对学生作答">
      ${q.aiChoice&&!readonly&&q.selection===undefined?`<button class="sr-primary" data-adopt>采用 AI 建议 · ${h(q.aiChoice)}（${q.aiScore} 分）</button>`:''}
      <span>学生作答${q.count===2?' · 选两项':''}</span><div>${q.labels.map(v=>button(v,v)).join('')}${button('','未答')}</div>
    </div>`;
  }
  function selectChoice(value,adopt){
    if(!record||record.final||record.running)return;
    const q=record.items[index];
    if(!q.labels)return;
    if(adopt)value=q.aiChoice;
    if(value&&q.count===2){
      const prior=q.selection??(q.score!=null?q.marked.join(''):'');
      value=prior.includes(value)?prior.replace(value,''):prior.length>=2?value:[...prior,value].sort().join('');
      if(!value)value=undefined;
    }
    q.selection=value;q.aiPrefill=false;
    q.scores[0]=value===''?0:value?.length!==q.count?null:value===q.key.slice().sort().join('')?q.max:0;
    $('[data-point]').value=q.scores[0]??'';
    $('.sg-choice').outerHTML=choiceFields(q,false);
    $('.sg-fields strong').textContent=value===undefined||q.scores[0]===null?'请补齐选项':'已核对作答 · '+(value||'未答');
    setDirty(true);updateTotal();
  }

  async function show(){
    const q=record.items[index],v=++epoch;
    const readonly=record.final||record.running;
    const points=q.points||[{criterion:'本题得分',maxPoints:q.max}];
    const evidence=q.aiChoice?'AI 识别 '+q.aiChoice:q.marked?.length?'填涂 '+q.marked.join('、'):q.uncertain?.length?'疑似 '+q.uncertain.join('、'):'';
    const options=q.type==='choice'?'<p>'+(evidence?h(evidence)+'　':'')+'参考答案 <b>'+h(q.key?.join('、')||'待核对')+'</b></p>':'';
    const status=q.selection!==undefined&&!q.aiPrefill?'已核对作答 · '+(q.selection||'未答'):q.reason;
    $('.sg-stage').innerHTML=`<div class="sg-proof" aria-label="作答切片">正在读取切片…</div>
      <div class="sg-fields"><h3>第 ${q.number} 题 · ${q.max} 分</h3>${options}
      <strong class="${q.reason&&q.selection===undefined?'sg-warn':''}">${status||(q.type==='choice'?'识别得分 ':'AI 建议 ')+q.score+' 分'}</strong>
      ${choiceFields(q,readonly)}
      ${q.criteria?`<details><summary>评分标准与参考答案</summary><p>${h(q.criteria)}</p>${q.answer!==q.criteria?`<p>${h(q.answer)}</p>`:''}</details>`:''}
      ${points.map((p,i)=>`<label><span>${h(p.criterion)}${q.suggestion?`<small>建议 ${q.suggestion[i]} 分</small>`:''}</span>
        <input data-point="${i}" aria-label="评分点 ${i+1} 得分" type="number" inputmode="decimal" min="0" max="${p.maxPoints}" step="0.01" value="${q.scores[i]??''}" ${readonly?'disabled':''}> / ${p.maxPoints}</label>`).join('')}
      <label class="sg-comment">给学生的反馈<textarea data-feedback placeholder="随成绩一起发布" maxlength="500" rows="2" ${readonly?'disabled':''}>${h(q.feedback)}</textarea></label>
      <label class="sg-comment">复核备注 · 仅教师可见<textarea data-note placeholder="选填" maxlength="500" rows="2" ${readonly?'disabled':''}>${h(q.note)}</textarea></label></div>`;
    $('.sg-stage').scrollTop=0;
    if($('[data-confirm]'))$('[data-confirm]').disabled=false;
    $('.sg-pick').value=String(index);
    $('[data-before]').disabled=index===0;$('[data-after]').disabled=index===record.items.length-1;
    updateTotal();
    const box=$('.sg-proof'),cuts=[];
    try{
      for(const p of pageRows(n)){
        const regions=batch.map.pages[p.page-1].regions;
        const i=regions.findIndex(r=>r.number===q.number);
        if(i<0)continue;
        const page=await image(p);
        if(v!==epoch||!active())return;
        const [x,y,full,height]=cropBox(regions[i],p.adjust[i]);
        const bubbles=regions[i].bubbles;
        const w=bubbles?.length?Math.min(full,bubbles.at(-1).center[0]-x+17):full;
        const canvas=document.createElement('canvas');
        const sx=page.width/W,sy=page.height/H;
        canvas.width=Math.round(w*sx);canvas.height=Math.round(height*sy);
        canvas.getContext('2d').drawImage(page,x*sx,y*sy,w*sx,height*sy,0,0,canvas.width,canvas.height);
        cuts.push(canvas);
      }
      if(!cuts.length)throw Error('找不到题目切片');
      box.replaceChildren(...cuts);
      if(q.type==='short'){
        const zoom=document.createElement('button');
        zoom.textContent='放大切片';zoom.type='button';
        zoom.onclick=ev=>{
          ev.stopPropagation();
          const large=box.classList.toggle('sg-large');
          zoom.textContent=large?'适应宽度':'放大切片';
        };
        box.prepend(zoom);
      }
    }catch(e){
      if(v===epoch){box.innerHTML='<button data-reload-cut>重新读取切片</button>';if($('[data-confirm]'))$('[data-confirm]').disabled=true;}
      throw e;
    }
  }
  function updateTotal(){
    const values=record.items.map(total);
    $('.sg-total').textContent=(record.final?'复核总分 ':'当前合计 ')+(sum(values)??'—')+' / '+record.max;
    const opt=$('.sg-pick').options[index];
    opt.textContent=caption(record.items[index]);
    const btn=$('[data-missing]');
    const missing=values.filter(x=>x===null).length;
    btn.disabled=!missing;btn.textContent='待填 '+missing;
    $('footer strong').textContent=result({...record,held:missing});
  }
  const caption=q=>'第 '+q.number+' 题 · '+(total(q)??'待填')+' / '+q.max;
  async function detail(data,first=false){
    const pages=pageRows(n).map(p=>p.id+':'+p.revision);
    if(pages.join()!==data.sourcePages.join())throw Error('切片有变化，请返回收卷重新打开');
    record=data;cache=null;clearTimeout(timer);setDirty(false);
    if(first)index=Math.max(0,data.items.findIndex(q=>total(q)===null));
    panel.innerHTML=`<div class="sg-head"><button data-list>返回名单</button><b>${h(name(n))}</b><strong class="sg-total"></strong></div>
      <div class="sg-nav"><button data-before>上题</button><select class="sg-pick" aria-label="选择题号">${record.items.map((q,i)=>`<option value="${i}">${caption(q)}</option>`).join('')}</select>
      <button data-after>下题</button><button data-missing></button></div>
      <div class="sg-stage"></div><footer><strong>${result(data)}</strong>
      ${data.publishedAt?'':data.final?'<button data-reopen>撤销复核</button><button class="sr-primary" data-publish>发布成绩</button>':data.running?'<button data-manual-grade>转人工</button><button data-poll>刷新进度</button>':
      (!data.drafted&&data.failed?'<button data-retry>重试批阅</button>':'')+'<button data-draft>暂存</button><button class="sr-primary" data-confirm>确认复核</button>'}</footer>`;
    if(data.running)poll(progress);
    await show();
  }
  async function progress(){
    const v=epoch,data=await request(base+'/'+n);
    if(!active()||!record?.running)return;
    if(v!==epoch||body.inert)return poll(progress);
    if(data.running===record.running&&data.revision===record.revision)poll(progress);
    else run(()=>detail(data));
  }
  function valid(){
    const bad=panel.querySelector('input:invalid');
    if(bad){tell('分数需在 0 到评分点满分之间，最多两位小数');requestAnimationFrame(()=>bad.reportValidity());$('.sg-pick').value=String(index);return false;}
    return true;
  }
  async function move(i){
    if(valid()){index=i;await show();}
  }
  panel.oninput=e=>{
    if(!record||record.final||record.running)return;
    const q=record.items[index],el=e.target;
    if(el.matches('[data-feedback]'))q.feedback=el.value;
    else if(el.matches('[data-note]'))q.note=el.value;
    else if(el.matches('input'))q.scores[Number(el.dataset.point)]=el.value===''?null:el.valueAsNumber;
    else return;
    setDirty(true);updateTotal();
  };
  panel.onchange=e=>{if(e.target.matches('.sg-pick'))run(()=>move(Number(e.target.value)));};
  panel.onclick=e=>{
    const btn=e.target.closest('button');if(!btn)return;
    const a=btn.dataset;
    run(async()=>{
      if('choice'in a||'adopt'in a)return selectChoice(a.choice,'adopt'in a);
      if('back'in a)return back();
      if('reloadList'in a||'list'in a)return refresh();
      if('publishAll'in a)return issue(reviewed);
      if('publish'in a)return issue([{...record,n}]);
      if('all'in a)return enqueue([...panel.querySelectorAll('[data-person].sr-primary')].map(el=>el.dataset.person));
      if(a.person){
        originalScroll=$('.sg-list').scrollTop;n=Number(a.person);
        const data=await request(base+'/'+n,btn.classList.contains('sr-primary')?'POST':'GET');
        return detail(data,true);
      }
      if('before'in a||'after'in a)return move(index+('before'in a?-1:1));
      if('reloadCut'in a)return show();
      if('missing'in a){
        const next=record.items.findIndex((q,i)=>i>index&&total(q)===null);
        return move(next<0?record.items.findIndex(q=>total(q)===null):next);
      }
      const url=base+'/'+n;
      if('poll'in a)return detail(await request(url));
      if('retry'in a){
        if(await safeLeave())return detail(await request(url,'POST',{retry:record.revision}));
        return;
      }
      if(!valid())return;
      const action='manualGrade'in a?'manual':'confirm'in a?'confirm':'reopen'in a?'reopen':'save';
      if(action==='manual'&&!await confirmAction('停止这份卷尚未完成的模型任务？已完成的评分会保留。',{confirmLabel:'转人工'}))return;
      const items=record.items.map(({number,scores,note,feedback,selection})=>({number,scores,note,feedback,selection}));
      if(action==='confirm'){
        const missing=items.findIndex(q=>q.scores.includes(null));
        if(missing>=0){await move(missing);tell('请补齐第 '+(missing+1)+' 题的得分');return;}
      }
      const data=await request(url,'PATCH',{revision:record.revision,action,items});
      await detail(data);
      tell(({save:'复核草稿已保存',confirm:'已确认复核，成绩未发布',reopen:'已撤销复核，可修改分数',manual:'已转人工评分'})[action]);
    });
  };
  const data=await request(base);
  body.replaceChildren(panel);body.scrollTop=0;roster(data.list);
  return {dispose};
}
