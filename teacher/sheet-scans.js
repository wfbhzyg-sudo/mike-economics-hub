import {escapeHTML as h} from '../homework/search-text.js';
import {confirmAction} from '../homework/workspace-dialogs.js';

// Keep image and PDF handling off the path to the class selector. An explicit
// preload alongside static imports can fetch both files twice in WebKit.
let tools,geometry,scanInput;
function prepareTools(){
  return tools??=Promise.all([import('./scan-geometry.js'),import('./scan-input.js')])
    .then(modules=>{[geometry,scanInput]=modules;})
    .catch(error=>{tools=null;throw error;});
}

const prefix='/api/homework/sheet-scans';
function download(blob,name){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=name;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
const option=(id,label)=>`<option value="${h(id)}">${h(label)}</option>`;
const personLabel=p=>p.n+' · '+p.name+(p.username&&p.username!==p.name?' / '+p.username:'');
const count=b=>b.pages.filter(p=>p.approved).length;
const pending=p=>!p.approved;
function pageLabel(p,i,people){
  const name=people.find(s=>s.id===p.student)?.name;
  const state=p.state==='foreign'?'卷号不符':p.state==='corners'?'需定位':p.unmatchedTag?'名单码不符':p.approved?'已确认':'待核对';
  return (i+1)+' · '+state+' · '+(name||'未匹配')+' · '+(p.page?'第 '+p.page+' 页':'页码待定');
}
export function openScans(trigger,csrf,onPublished,initialKey,first,{manualPage,forceManual,owner}={}){
  let published=false;
  const dialog=document.createElement('dialog'),root=document.createElement('div');
  dialog.id='sheet-review';dialog.setAttribute('aria-label','收卷核对');dialog.append(root);
  root.className='sr-root';
  root.innerHTML=`<header><button data-home hidden>批次列表</button><h2>收卷核对</h2><button data-close>关闭</button></header>
    <div class="sr-message" role="status" hidden></div><div class="sr-body"></div>`;
  const $=s=>root.querySelector(s),body=$('.sr-body');
  const life=new AbortController();
  let autoKey='',nameTimer;
  let grading,batch,library,current,aligned,photo,mode='',marks=[],generation=0,dirty=false,busy=false,upload,edits={};
  function tell(message=''){
    $('.sr-message').textContent=message;$('.sr-message').hidden=!message;
  }
  const request=async(path='',method='GET',value,signal=life.signal,guess='')=>{
    const binary=value instanceof Blob;
    const res=await fetch(prefix+path,{method,cache:'no-store',signal,headers:{'X-CSRF-Token':csrf,...(guess?{'X-Sheet-Candidate':encodeURIComponent(guess)}:{}),
      'Content-Type':binary?'image/jpeg':'application/json'},body:binary?await value.arrayBuffer():JSON.stringify(value)});
    const type=res.headers.get('content-type')||'';
    if(!res.ok)throw Error((await res.json().catch(()=>({}))).error||'加载失败，请重试');
    if(type.startsWith('application/json'))return res.json();
    if(type.startsWith('application/pdf')||type.startsWith('image/jpeg'))return res.blob();
    throw Error('请重新登录后再试');
  };
  const url=()=>'/'+batch.key;
  const pageUrl=()=>url()+'/pages/'+current.id;
  async function run(task){
    if(busy)return;
    busy=true;body.inert=true;$('[data-home]').disabled=true;tell();
    try{await task();}
    catch(e){if(dialog.open)tell(e.message||'处理失败，请重新打开批次核对进度');}
    finally{busy=false;body.inert=false;$('[data-home]').disabled=false;}
  }
  const safeLeave=async()=>!dirty||await confirmAction(grading?'当前复核修改尚未保存。':'本页调整还没有保存。已上传的扫描件仍保留在批次中。',{confirmLabel:'放弃调整',cancelLabel:'继续核对'});
  function clearPage(){
    grading?.dispose();grading=null;generation++;dirty=false;current=null;mode='';
    if(aligned)aligned.width=1;
    aligned=photo=null;
  }
  let loadingList=false;
  async function home(){
    if(!await safeLeave())return;
    clearPage();batch=null;autoKey='';clearTimeout(nameTimer);
    $('[data-home]').hidden=true;$('h2').textContent='收卷核对';
    body.innerHTML='<div class="sr-start"><button data-refresh>重新加载</button></div>';
    tell('正在读取试卷与班级…');
    loadingList=true;
    try{library=await (first?.result??request());}
    finally{first=null;loadingList=false;}
    if(!dialog.open)return;
    tell();
    const {layouts,batches,classes}=library;
    const name=id=>classes.find(c=>c.id===id)?.name||'';
    body.innerHTML=`<div class="sr-start sr-home"><section class="sr-intake">
      <div class="pf-drop" data-drop><button type="button" class="sr-primary" data-quick-upload>上传答卷 PDF 或照片</button><input type="file" data-quick-file multiple accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/*" hidden><small>按班打印的答题纸可混扫 · 只生成教师草稿</small></div>
      ${library.flow?.consent?'<button data-prefs>云端批阅设置</button>':''}
      <h3>按名单打印或手动收卷</h3>
      <form><label>班级<select name="group" required>${option('','请选择班级')}${classes.map(c=>option(c.id,c.name)).join('')}</select></label>
      <label><span>试卷<small data-code></small></span><select name="paper">${layouts.map(l=>option(l.code,l.title+' · '+l.count+' 页 · '+l.code)).join('')}${option('old','导入原始答题纸 PDF')}</select></label>
      <label data-old ${layouts.length?'hidden':''}>原始学生卷或答题纸<input type="file" accept="application/pdf,.pdf"></label>
      <button type="submit">创建批次</button></form></section>
      <section class="sr-history"><h3>最近批次</h3>
      ${batches.map(b=>`<button class="sr-batch" data-open="${b.key}"><span>${h(b.title)}<small>${h(name(b.classId))}</small><small>${h(new Date(b.createdAt).toLocaleString())} · ${h(b.code)}</small></span><b>${b.total?b.confirmed+' / '+b.total+' 页':'待收卷'}${b.flow?'<small>集中核对</small>':''}</b></button>`).join('')||'<p>打印导出学生完整卷或答题纸后，可在这里收卷。</p>'}</section>
    </div>`;
    const choose=list=>{const files=Array.from(list);if(files.length)void run(()=>launchFlow(null,files))};
    $('[data-quick-file]').onchange=e=>choose(e.target.files);
    $('[data-drop]').ondragover=e=>e.preventDefault();
    $('[data-drop]').ondrop=e=>{e.preventDefault();choose(e.dataTransfer.files)};
    const form=$('form'),f=form.elements;
    body.scrollTop=0;
    f.paper.onchange=()=>{
      const old=f.paper.value==='old';
      $('[data-old]').hidden=!old;
      $('[data-code]').textContent=old?'':f.paper.value;
    };
    f.paper.onchange();
    form.onsubmit=e=>{
      e.preventDefault();
      run(async()=>{
        await prepareTools();
        let code=f.paper.value,map,title;
        if(code==='old'){
          const file=$('[data-old] input').files[0];
          if(!file)throw Error('请先选择未扫描的原始 PDF');
          map=await scanInput.importMap(file);code=map.code;title=file.name.replace(/\.pdf$/i,'');
        }
        const {key}=await request('','POST',{key:crypto.randomUUID(),classId:f.group.value,code,map,title});
        await open(key);
      });
    };
  }
  async function launchFlow(key,files){
    const {mountFlow}=await import('./sheet-flow.js');
    if(!dialog.open)return;
    clearPage();clearTimeout(nameTimer);tell();batch=null;
    $('[data-home]').hidden=true;$('h2').textContent='收卷与批阅';
    const host=document.createElement('section');body.replaceChildren(host);
    grading=mountFlow({host,csrf,library,owner,initial:key,files,exit:()=>run(home),published:()=>{published=true},
      manual:(k,page)=>run(()=>open(k,page))});
  }
  const resume=key=>library.batches.some(b=>b.key===key&&b.flow)?launchFlow(key):open(key);
  async function open(key,focusId){
    clearPage();tell('正在打开批次…');
    const [result]=await Promise.all([request('/'+key),prepareTools()]);
    batch=result.batch;
    const b=batch;body.scrollTop=0;
    $('[data-home]').hidden=false;
    $('h2').textContent=library.classes.find(c=>c.id===b.classId)?.name+' · '+b.title;
    body.innerHTML=`<div class="sr-tools">
      ${b.flow?'<button data-resume>集中核对</button>':''}
      <button data-upload class="sr-primary">批量上传</button><input data-files type="file" accept="application/pdf,image/jpeg,image/png,image/webp,.pdf,.jpg,.jpeg,.png,.webp" multiple hidden>
      <button data-copies ${b.registered?'':'hidden'}>按名单打印</button>
      <button data-assist>智能核对</button><button data-progress>缺页名单</button><button data-grades hidden>AI 批阅</button><button data-remove-batch ${b.assignmentId?'hidden':''}>删除批次</button>
    </div>
    <div class="sr-stats"></div>
    <section class="sr-extra" hidden></section>
    <div class="sr-pager"><button data-prev>上一张</button><select aria-label="切换扫描件" data-choose></select><button data-next>下一张</button></div>
    <div class="sr-work"></div>`;
    $('[data-files]').onchange=e=>{
      const files=Array.from(e.target.files);e.target.value='';
      if(files.length)run(()=>ingest(files));
    };
    $('[data-choose]').onchange=e=>{
      const id=e.target.value;e.target.value=current.id;
      run(()=>select(id));
    };
    tell();
    refresh();
    const first=b.pages.find(p=>p.id===focusId)||b.pages.find(pending)||b.pages[0];
    if(first)await select(first.id);
    pollNames();
  }
  function refresh(){
    const {pages,people,map}=batch;
    const counts=new Map();
    for(const p of pages)if(p.approved)counts.set(p.student,(counts.get(p.student)||0)+1);
    const complete=people.filter(s=>counts.get(s.id)===map.pages.length).length;
    const stats=['卷号 '+batch.code,'读码 '+pages.filter(p=>p.state==='read').length+' 张',
      '已确认 '+count(batch)+' / '+pages.length+' 张','齐卷 '+complete+' / '+people.length+' 人'];
    $('.sr-stats').innerHTML=stats.map(text=>'<span>'+h(text)+'</span>').join('');
    $('[data-grades]').hidden=batch.flow||!batch.registered||!complete;
    $('.sr-pager').hidden=!pages.length;
    $('[data-choose]').innerHTML=pages.map((p,i)=>option(p.id,pageLabel(p,i,people))).join('');
    if(current)$('[data-choose]').value=current.id;
    $('[data-prev]').disabled=pages.indexOf(current)<=0;
    $('[data-next]').disabled=pages.indexOf(current)>=pages.length-1;
    if(!pages.length)$('.sr-work').innerHTML='<div class="sr-empty"><h3>上传答题纸照片或多页 PDF</h3><p>保留四角黑点。通用纸可按学生姓名或账号命名，重名需人工核对。</p></div>';
  }
  function assistant(){
    const pane=$('.sr-extra'),{vision,registered,pages}=batch;
    if(!pane.hidden&&pane.dataset.key==='assistant'){pane.hidden=true;return;}
    const retry=pages.filter(p=>p.retryable).length;
    const ready=pages.filter(p=>p.canIdentify&&(!p.nameTask||p.nameStatus==='failed')).length;
    pane.dataset.key='assistant';pane.hidden=false;
    pane.innerHTML=`<div class="sr-line"><h3>智能核对</h3><button data-hide>收起</button></div>
      ${registered&&!batch.flow?`<label class="sr-switch"><input type="checkbox" data-auto ${autoKey===batch.key?'checked':''}>本批次确认齐卷后自动批阅，仅存教师草稿</label>`:''}
      <div class="sr-actions">
        <button data-recheck ${retry?'':'disabled'}>重识别未核页（${retry}）</button>
        <button data-unresolved ${pages.some(pending)?'':'disabled'}>下一张待核页</button>
      </div>
      ${vision&&ready?`<label class="sr-switch"><input type="checkbox" data-consent>同意将姓名栏裁图发给${h(vision.label)}，仅推荐本班唯一同名学生</label><button data-names disabled>AI 识名（${Math.min(50,ready)}）</button>`:''}
      ${registered&&!vision?'<p>云端批阅未启用。清晰填涂仍可自动计分，其他作答请人工复核。</p>':''}
      ${vision?'<p>待核作答裁图由 DeepSeek 云端 API 识读。</p>':''}
      <p data-name-progress aria-live="polite"></p>`;
    if($('[data-auto]'))$('[data-auto]').onchange=e=>{autoKey=e.target.checked?batch.key:'';};
    if($('[data-consent]'))$('[data-consent]').onchange=e=>{$('[data-names]').disabled=!e.target.checked;};
    hintText();
  }
  function hintText(){
    const el=$('[data-hint]'),progress=$('[data-name-progress]');
    const waiting=batch.pages.filter(p=>p.nameStatus==='pending').length;
    if(progress)progress.textContent=waiting?'正在识别 '+waiting+' 张，可先核对其他页。':'';
    if(!el||!current)return;
    const hint=batch.people.find(s=>s.id===current.nameHint);
    el.hidden=!current.nameStatus||current.approved||!!$('[data-student]').value;
    el.textContent=({pending:'正在识别姓名…',unknown:'姓名不清或重名，请手动选择',failed:'识名失败，可重试或手动选择'})[current.nameStatus]||'';
    if(hint&&current.nameStatus==='suggested')el.innerHTML=`<button data-hint-use>采用候选 · ${h(personLabel(hint))}</button>`;
  }
  function pollNames(){
    clearTimeout(nameTimer);
    const b=batch;
    if(!b?.pages.some(p=>p.nameStatus==='pending')||!dialog.open||grading||b.stale)return;
    nameTimer=setTimeout(async()=>{
      if(batch!==b||!dialog.open||grading)return;
      if(document.hidden||busy)return pollNames();
      try{
        const data=await request(url()+'/names');
        if(batch!==b||grading||busy)return;
        if(data.version!==b.version){b.stale=true;tell('批次有更新，请重新打开批次核对');return;}
        for(const row of data.pages){
          const p=b.pages.find(p=>p.id===row.id&&p.revision===row.revision);
          if(p)Object.assign(p,row);
        }
        hintText();refresh();
      }catch{if(dialog.open)tell('识名进度读取失败，稍后自动重试');}
      finally{if(batch===b)pollNames();}
    },6000);
  }
  async function retryPages(){
    if(!await safeLeave())return;
    const pages=batch.pages.filter(p=>p.retryable);
    let changed=0,done=0;
    try{
      for(const p of pages){
        tell('正在重识别 '+(++done)+' / '+pages.length+' 张');
        const r=await request(url()+'/recheck/'+p.id,'POST',{revision:p.revision});
        if(r.changed)changed++;
      }
    }finally{if(dialog.open)await open(batch.key,current?.id);}
    tell('已更新 '+changed+' 张，其余保留原记录');
  }
  function extras(print){
    const pane=$('.sr-extra'),{people,pages,map}=batch;
    const cap=Math.floor(200/map.pages.length);
    const key=print?'copies':'progress';
    if(!pane.hidden&&pane.dataset.key===key){pane.hidden=true;return;}
    pane.dataset.key=key;pane.hidden=false;
    pane.innerHTML=`<div class="sr-line"><h3>${print?'按名单生成专属答题纸':'按已确认页统计'}</h3><button data-hide>收起</button></div>
      ${print?'<p>每人一份，含姓名及本批次专属码。双面长边打印，请保留留白页。</p>':''}
      <div class="sr-roster">${people.map((p,i)=>{
        if(print)return `<label><input type="checkbox" value="${h(p.id)}" ${i<cap?'checked':''}>${h(personLabel(p))}</label>`;
        const seen=new Set(pages.filter(q=>q.approved&&q.student===p.id).map(q=>q.page));
        const missing=map.pages.filter(t=>!seen.has(t.index)).map(t=>t.index);
        return `<div>${h(personLabel(p))}<b>${missing.length?'缺第 '+missing.join('、')+' 页':'已齐'}</b></div>`;
      }).join('')}</div>
      ${print?`<div class="sr-line"><button data-toggle>反选</button><button class="sr-primary" data-print>下载名单卷 PDF</button></div>`:''}`;
  }
  async function ingest(files){
    if(!await safeLeave())return;
    let ok=0,duplicates=0,blank=0,first,failures=[];
    upload=new AbortController();
    const signal=upload.signal;
    $('[data-close]').textContent='停止上传';
    try{
      for(const [i,file] of files.entries()){
        if(signal.aborted)break;
        const guess=scanInput.candidate(file.name,batch.people);
        let pos=1;
        try{
          await scanInput.readSheets(file,signal,async(blob,n,total,single)=>{
            pos=n;signal.throwIfAborted();tell('第 '+(i+1)+' / '+files.length+' 份 · 第 '+n+' / '+total+' 页 · 已收 '+ok+' 张');
            const r=await request(url()+'/pages','POST',blob,signal,single?guess:'');
            if(r.blank)blank++;
            else if(r.duplicate)duplicates++;
            else{first||=r.page.id;ok++;}
          },guess?batch.map.pages.length:0);
        }catch(e){if(!signal.aborted)failures.push('第 '+(i+1)+' 份从第 '+pos+' 页起未完成，'+e.message);}
      }
    }finally{upload=null;$('[data-close]').textContent='关闭';}
    if(!dialog.open)return;
    dirty=false;await open(batch.key,first||current?.id);
    tell((signal.aborted?'上传已停止。':'')+'新增 '+ok+' 张，跳过重复 '+duplicates+' 张、留白 '+blank+' 张。'+
      (failures.length?failures.join('。')+'。可重新上传原文件，已收页会去重。':''));
  }
  async function select(id){
    if(!await safeLeave())return;
    clearPage();current=batch.pages.find(p=>p.id===id);
    const rev=generation;body.scrollTop=0;
    refresh();$('.sr-extra').hidden=true;
    $('.sr-work').innerHTML='<button data-reload>重新读取本页</button>';
    if(!current)return;
    const src=URL.createObjectURL(await request(pageUrl()));
    try{
      const image=new Image();image.src=src;await image.decode();
      if(rev!==generation)return;
      photo=image;aligned=current.corners?geometry.rectify(image,current.corners):null;
      edits=structuredClone(current.adjust);review();
    }finally{URL.revokeObjectURL(src);}
  }
  function review(){
    const p=current,known=batch.people.some(s=>s.id===p.student);
    mode='';marks=[];body.scrollTop=0;
    const reason=p.publishedAt?'已发布 · 原页已锁定':p.unmatchedTag?'名单码不属于本批次，请核对批次。':
      ({foreign:p.detected?'错卷 '+p.detected.code+' · 第 '+p.detected.index+' 页':'卷号不符或二维码损坏，请检查原卷。',corners:'未找到四角，请手动定位。',unreadable:'未读到二维码，请核对卷号和页码。'})[p.state]||
      (p.alignment==='check'?'定位偏差较大，请核对选项圈或手动定位':p.person?'专属码匹配':p.candidate&&p.candidate===p.student?'文件名候选，请核对姓名':p.approved?'已确认':'请核对姓名和切片');
    $('.sr-work').innerHTML=`<div class="sr-check">
      <strong>${h(reason)}</strong><span data-name></span><div data-hint hidden></div>
      <label>学生<select data-student ${p.person?'disabled':''}>${option('','请选择学生')}${batch.people.map(s=>option(s.id,personLabel(s))).join('')}</select></label>
      <label>答题纸页码<select data-index ${p.index?'disabled':''}>${option(0,'请选择页码')}${batch.map.pages.map(t=>option(t.index,'第 '+t.index+' 页 · '+(t.type==='choice'?'选择题':'简答题'))).join('')}</select></label>
      <label class="sr-manual" ${p.state==='unreadable'||p.verifyLayout||p.alignment==='check'?'':'hidden'}><input type="checkbox" data-manual>已核对卷号、页码和题区</label>
      <div class="sr-line"><button data-original>查看原页</button><button data-align>手动定位</button></div>
      <button data-delete>移除本页</button></div>
      <div class="sr-preview"></div>
      <footer><button data-save>${p.approved?'撤销确认':'保存待核对'}</button><button data-accept class="sr-primary">确认本页</button></footer>`;
    $('[data-student]').value=known?p.student:'';
    $('[data-index]').value=String(p.page);
    $('[data-index]').onchange=()=>{dirty=true;edits={};showCrops();};
    $('[data-student]').onchange=()=>{dirty=true;validate();};
    $('[data-manual]').onchange=validate;
    showCrops();
  }
  function validate(){
    hintText();
    const student=$('[data-student]').value,index=Number($('[data-index]').value);
    const matched=batch.people.find(s=>s.id===student);
    $('[data-name]').textContent=matched?personLabel(matched):'';
    $('[data-name]').hidden=!matched||!student;
    const conflict=batch.pages.some(p=>p!==current&&p.approved&&p.student===student&&p.page===index);
    if(current.publishedAt){
      for(const el of root.querySelectorAll('[data-student],[data-index],[data-delete],[data-align],[data-accept],[data-save],[data-manual]'))el.disabled=true;
      $('[data-accept]').textContent='已发布';
      return;
    }
    $('[data-accept]').disabled=!!mode||!student||!index||!aligned||current.state==='foreign'||current.unmatchedTag||
      (current.state==='unreadable'||current.verifyLayout||current.alignment==='check')&&!$('[data-manual]').checked||conflict;
    $('[data-accept]').textContent=conflict?'该页已确认':current.approved?'更新确认':'确认本页';
    $('[data-save]').disabled=!!mode||!!current.person&&!student;
  }
  function slice(el,box){
    const canvas=document.createElement('canvas');
    const [x,y,w,h]=box,sx=aligned.width/geometry.W,sy=aligned.height/geometry.H;
    canvas.width=Math.round(w*sx);canvas.height=Math.round(h*sy);
    canvas.getContext('2d').drawImage(aligned,x*sx,y*sy,w*sx,h*sy,0,0,canvas.width,canvas.height);
    el.replaceChildren(canvas);
  }
  function showCrops(){
    mode='';validate();
    const area=$('.sr-preview'),layout=batch.map.pages[Number($('[data-index]').value)-1];
    area.scrollTop=0;
    if(!aligned||!layout||current.state==='foreign'||current.unmatchedTag){area.replaceChildren(photo);return;}
    area.innerHTML=`<div class="sr-id"></div><div class="${layout.type==='choice'&&layout.regions.length>8?'sr-grid':''}">${layout.regions.map((r,i)=>`<article data-r="${i}">
      <div class="sr-line"><b>第 ${r.number} 题${r.continued?'（续）':''}</b><button data-adjust ${current.publishedAt?'hidden':''}>调整范围</button></div>
      <div class="sr-cut"></div><div class="sr-adjust" hidden><button data-delta="0,2">上扩</button><button data-delta="0,-2">上收</button><button data-delta="1,2">下扩</button><button data-delta="1,-2">下收</button><button data-reset>还原</button></div>
      </article>`).join('')}</div>`;
    slice($('.sr-id'),[38,38,geometry.W-76,65]);
    for(const [i,r] of layout.regions.entries())slice(area.querySelector('[data-r="'+i+'"] .sr-cut'),geometry.cropBox(r,edits[i]));
  }
  function original(align){
    marks=[];mode=align?'align':'original';validate();
    const area=$('.sr-preview');area.scrollTop=0;
    area.innerHTML=`<div class="sr-line"><b>${align?'按印刷方向点击四角黑点中心':'原始扫描件'}</b><button data-return>返回切片</button></div>
      <div class="sr-mark"></div>${align?'<div class="sr-line"><button data-undo>撤回</button><span data-step>第 1 点 · 左上</span><button data-locate disabled>应用定位</button></div>':''}`;
    const pad=$('.sr-mark');pad.append(photo);
    if(!align)return;
    function paint(){
      pad.querySelectorAll('i').forEach(e=>e.remove());
      marks.forEach(([x,y],i)=>{
        const dot=document.createElement('i');dot.textContent=i+1;dot.style.left=x*100+'%';dot.style.top=y*100+'%';pad.append(dot);
      });
      $('[data-step]').textContent=['第 1 点 · 左上','第 2 点 · 右上','第 3 点 · 右下','第 4 点 · 左下','请核对'][marks.length];
      $('[data-locate]').disabled=marks.length!==4;
    }
    pad.onclick=e=>{
      if(marks.length===4)return;
      const r=photo.getBoundingClientRect();
      marks.push([(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]);paint();
    };
    $('[data-undo]').onclick=()=>{marks.pop();paint();};
  }
  async function update(method,data){
    if(batch.hasGrades&&current.approved&&method==='PATCH'&&!await confirmAction('修改已确认页将清除该生本卷的批阅草稿。',{confirmLabel:'修改原页'}))return;
    const result=await request(pageUrl(),method,{...data,revision:current.revision,batchVersion:batch.version});
    if(result.started){dirty=false;await open(batch.key,current.id);tell('已确认本页，答卷已进入集中核对');return;}
    if(result.version!==batch.version+1){dirty=false;await open(batch.key,current.id);tell('批次同时有更新，已回读最新状态');return;}
    batch.version=result.version;dirty=false;
    if(result.deleted){
      batch.pages.splice(batch.pages.indexOf(current),1);clearPage();refresh();
      const next=batch.pages.find(pending)||batch.pages[0];if(next)await select(next.id);
      tell('已移除本页');return;
    }
    for(const k of ['nameTask','nameStatus','nameHint','alignment','canIdentify','retryable'])delete current[k];
    Object.assign(current,result.page);refresh();
    if(data.corners){aligned=geometry.rectify(photo,current.corners);edits={};}
    if(current.approved){
      let status='';
      const person=batch.people.find(s=>s.id===current.student);
      if(autoKey===batch.key&&person&&batch.pages.filter(p=>p.approved&&p.student===person.id).length===batch.map.pages.length){
        try{
          const r=await request(url()+'/grades/'+person.n,'POST',{});
          batch.hasGrades=true;batch.version=r.batchVersion??batch.version;
          status=' · '+person.name+' 已进入批阅';
        }catch{status=' · 本页已确认，请到 AI 批阅核对提交进度';}
      }
      const start=batch.pages.indexOf(current)+1;
      const next=batch.pages.slice(start).concat(batch.pages.slice(0,start)).find(pending);
      if(next)await select(next.id);else review();
      tell('已确认 '+count(batch)+' / '+batch.pages.length+' 张'+status);
    }else{review();tell(data.corners?'已重新定位，请核对切片':'已保存为待核对');}
  }
  root.addEventListener('click',e=>{
    const btn=e.target.closest('button');
    if(!btn||btn.closest('.sg-desk,.pf')||btn.type==='submit'&&btn.form)return;
    const a=btn.dataset;
    if('close'in a){void close();return;}
    if('quickUpload'in a){$('[data-quick-file]').click();return;}
    if('upload'in a){$('[data-files]').click();return;}
    if('undo'in a)return;
    run(async()=>{
      if('grades'in a){
        if(batch.flow)return launchFlow(batch.key);
        if(!await safeLeave())return;
        const {gradeDesk}=await import('./sheet-grading.js');
        const focus=current?.id;
        grading=await gradeDesk({body,batch,published:()=>{published=true;},request,run,tell,safeLeave,setDirty:value=>{dirty=value;},signal:life.signal,
          back:async()=>{if(await safeLeave()){await open(batch.key,focus);$('[data-grades]')?.focus();}}});
        dirty=false;return;
      }
      if('home'in a||'refresh'in a)return home();
      if('resume'in a)return launchFlow(batch.key);
      if('prefs'in a)return launchFlow();
      if(a.open)return resume(a.open);
      if('reload'in a)return open(batch.key,current?.id);
      if('assist'in a)return assistant();
      if('recheck'in a)return retryPages();
      if('unresolved'in a){
        const i=batch.pages.indexOf(current)+1;
        const next=batch.pages.slice(i).concat(batch.pages.slice(0,i)).find(pending);
        if(next)return select(next.id);
      }
      if('hintUse'in a&&current?.nameHint){
        $('[data-student]').value=current.nameHint;dirty=true;validate();return;
      }
      if('names'in a&&$('[data-consent]')?.checked&&await safeLeave()){
        const r=await request(url()+'/names','POST',{engine:batch.vision.key,consent:true,version:batch.version});
        await open(batch.key,current?.id);tell('已提交 '+r.queued+' 张，识别后请核对姓名');return;
      }
      if('copies'in a||'progress'in a)return extras('copies'in a);
      if('hide'in a){$('.sr-extra').hidden=true;return;}
      if('toggle'in a){for(const box of root.querySelectorAll('.sr-roster input'))box.checked=!box.checked;return;}
      if('print'in a){
        const ids=Array.from(root.querySelectorAll('.sr-roster input:checked'),el=>el.value);
        if(!ids.length)throw Error('请先选择学生');
        tell('正在生成名单卷…');
        const blob=await request(url()+'/copies','POST',{ids});
        download(blob,'名单答题纸-'+batch.code+'.pdf');tell('已生成 '+ids.length+' 份，请双面长边打印');return;
      }
      if('removeBatch'in a){
        if(await confirmAction('删除本批次的全部扫描件、核对与批阅记录？此操作无法撤销。',{title:'删除批次',confirmLabel:'确认删除',destructive:true})){
          await request(url(),'DELETE',{version:batch.version});dirty=false;await home();
        }
        return;
      }
      if('prev'in a||'next'in a)return select(batch.pages[batch.pages.indexOf(current)+('prev'in a?-1:1)].id);
      if('delete'in a){
        if(await confirmAction('移除本张扫描件、核对记录及关联的批阅草稿？',{title:'移除本页',confirmLabel:'确认移除',destructive:true}))return update('DELETE',{});
        return;
      }
      if('original'in a||'align'in a)return original('align'in a);
      if('return'in a)return showCrops();
      if('locate'in a)return update('PATCH',{corners:marks});
      if('save'in a||'accept'in a)return update('PATCH',{index:Number($('[data-index]').value),
        person:$('[data-student]').value,approve:'accept'in a,manual:$('[data-manual]').checked,adjust:edits});
      const article=btn.closest('article');
      if(!article)return;
      const i=article.dataset.r;
      if('adjust'in a){
        const el=article.querySelector('.sr-adjust');el.hidden=!el.hidden;
        btn.textContent=el.hidden?'调整范围':'收起';return;
      }
      const r=batch.map.pages[Number($('[data-index]').value)-1].regions[i],delta=[...(edits[i]||[0,0])];
      if(a.delta){
        const [k,n]=a.delta.split(',').map(Number);delta[k]+=n;
        const [,y,,height]=geometry.cropBox(r,delta);
        if(Math.abs(delta[k])>24||height<10||y<100||y+height>geometry.H-25)throw Error('已到调整边界');
        edits[i]=delta;
      }else delete edits[i];
      dirty=true;slice(article.querySelector('.sr-cut'),geometry.cropBox(r,edits[i]));
    });
  });
  async function close(){
    if(loadingList){dialog.close();return;}
    if(upload){upload.abort();return;}
    if(busy||grading?.busy&&!grading?.prompting){tell('正在处理，请稍候');return;}
    if(await safeLeave())dialog.close();
  }
  const routeLeave=()=>dialog.close();
  dialog.oncancel=e=>{e.preventDefault();void close();};
  dialog.onclose=async()=>{
    window.removeEventListener('hashchange',routeLeave);
    first?.controller.abort();clearTimeout(nameTimer);life.abort();upload?.abort();clearPage();dialog.remove();
    if(published)await onPublished?.();
    if(trigger.isConnected&&trigger.offsetWidth)trigger.focus({preventScroll:true});
    else [...document.querySelectorAll('[data-scans]')].find(el=>el.offsetWidth)?.focus({preventScroll:true});
  };
  void prepareTools().catch(()=>{});
  document.body.append(dialog);dialog.showModal();window.addEventListener('hashchange',routeLeave);
  void run(async()=>{
    await home();
    if(dialog.open&&initialKey&&library.batches.some(b=>b.key===initialKey))await (forceManual?open(initialKey,manualPage):resume(initialKey));
  });
}
