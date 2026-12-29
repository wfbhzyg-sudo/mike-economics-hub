import {escapeHTML as h} from '../homework/search-text.js';
import {automaticGradeReady,readGradingPoints} from '../homework/library-grading.js';

const formats={student:'学生完整卷',book:'题目册',sheets:'答题纸',teacher:'教师卷（含答案）'};
const covers={compact:'紧凑卷头',formal:'独立封面',ap:'AP 英文封面',none:'无封面'};
const policies={auto:'默认仅四则',basic:'仅四则',graphing:'允许图形计算器',none:'不可使用'};
const styles={auto:'自动',brief:'短答',explain:'解释',calculate:'计算',graph:'画图',combined:'画图与说明',essay:'长答'};
const sizes={auto:'自动',quarter:'四分之一页',half:'半页',full:'整页',double:'两页'};
const options=values=>Object.entries(values).map(([k,label])=>`<option value="${k}">${label}</option>`).join('');
const filename=s=>s.replace(/[\\/:*?"<>|\x00-\x1f]/g,'-').slice(0,64);

function save(blob,name){
  const a=document.createElement('a');
  const url=URL.createObjectURL(blob);
  a.href=url;a.download=name;
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}

// PDFs already contain compressed streams. Store their blobs directly, keeping
// only the directory and the current file's CRC buffer in working memory.
async function packagePDFs(files){
  const encoder=new TextEncoder(),parts=[],directory=[];
  const table=Uint32Array.from({length:256},(_,x)=>{
    for(let i=0;i<8;i++)x=(x>>>1)^((x&1)?0xedb88320:0);
    return x;
  });
  let offset=0;
  for(const [format,blob] of files){
    const name=encoder.encode((format==='teacher'?'教师专用/':'学生用卷/')+(formats[format]||format)+'.pdf');
    let crc=-1;
    for(const b of new Uint8Array(await blob.arrayBuffer()))crc=(crc>>>8)^table[(crc^b)&255];
    const local=new DataView(new ArrayBuffer(30)),central=new DataView(new ArrayBuffer(46));
    local.setUint32(0,0x04034b50,true);
    local.setUint16(4,20,true);local.setUint16(6,2048,true);local.setUint16(12,33,true);
    local.setUint32(14,~crc,true);local.setUint32(18,blob.size,true);local.setUint32(22,blob.size,true);
    local.setUint16(26,name.length,true);
    central.setUint32(0,0x02014b50,true);central.setUint16(4,20,true);
    new Uint8Array(central.buffer,6,26).set(new Uint8Array(local.buffer,4));
    central.setUint32(42,offset,true);
    parts.push(local,name,blob);directory.push(central,name);
    offset+=30+name.length+blob.size;
  }
  const end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);
  end.setUint32(12,directory.reduce((n,p)=>n+p.byteLength,0),true);
  end.setUint32(16,offset,true);
  return new Blob([...parts,...directory,end],{type:'application/zip'});
}

export function showPrintKit({items,title,points,calculator='auto',csrf,trigger,saved}){
  const d=document.createElement('dialog');
  d.id='paper-print';d.className='pk-dialog';d.setAttribute('aria-labelledby','pk-heading');
  const written=items.map((q,i)=>q.type==='short'?`<div class="pk-row" data-written="${i+1}">
    <b>${i+1}</b><select aria-label="第 ${i+1} 题答题区" data-template>${options(styles)}</select>
    <select aria-label="第 ${i+1} 题空间" data-size>${options(sizes)}</select></div>`:'').filter(Boolean);
  const manual=points?'':items.map((q,i)=>automaticGradeReady(q)?'':`<label>第 ${i+1} 题满分
    <input type="number" required min="0.5" max="100" step="0.5" data-library-points="${h(q.id)}" value="${h(q.maxPoints??(q.type==='choice'?1:''))}"></label>`).join('');
  d.innerHTML=`<div class="pk-shell"><header><h2 id="pk-heading">打印导出</h2><button type="button" data-close>关闭</button></header>
    <div class="pk-main">
      <form class="pk-controls">
        <label>试卷标题<input name="title" maxlength="120" required value="${h(title.slice(0,120))}"></label>
        <label>导出内容<select name="format">${options(formats)}</select></label>
        <div class="pk-pair"><label>封面<select name="cover">${options(covers)}</select></label>
        <label>时长（分钟）<input name="minutes" type="number" min="1" max="1440" placeholder="不显示"></label></div>
        <label>计算器<select name="calculator">${options(policies)}</select></label>
        <label class="pk-check"><input type="checkbox" name="duplex" checked>双面打印 · 答题纸从正面开始</label>
        <label class="pk-check"><input type="checkbox" name="qr" checked>答题纸卷号二维码</label>
        ${manual?`<div class="pk-pair">${manual}</div>`:''}
        ${written.length?`<details><summary>简答题版式（${written.length} 题）</summary>${written.join('')}</details>`:''}
        <details data-print-class><summary>按班打印答题纸</summary>
        <select data-print-group aria-label="打印班级"><option value="">选择班级</option></select>
        <button type="button" data-roster>下载名单答题纸</button></details>
        <button type="button" data-zip>下载整套 ZIP（含教师答案）</button>
      </form>
      <div class="pk-preview">
        <div class="pk-viewport"><p data-placeholder>${items.length} 题 · A4</p><canvas hidden aria-label="PDF 页面"></canvas></div>
        <nav hidden aria-label="PDF 翻页"><button data-prev>上一页</button><select aria-label="选择页码" data-page></select><button data-next>下一页</button></nav>
      </div>
    </div>
    <p role="status" hidden></p><footer><button data-preview>预览 PDF</button><button data-download>下载 PDF</button></footer></div>`;
  const root=d.firstElementChild,$=s=>root.querySelector(s),form=$('form'),f=form.elements,nav=$('nav'),pageNo=$('[data-page]');
  const status=$('[role=status]'),preview=$('[data-preview]'),download=$('[data-download]'),canvas=$('canvas');
  f.calculator.value=Object.hasOwn(policies,calculator)?calculator:'auto';
  if(saved){
    f.title.readOnly=true;
    const prefs=saved.preferences;
    f.minutes.value=prefs.minutes??'';
    f.cover.value=prefs.cover||'compact';
    f.qr.checked=prefs.qr!==false;
    f.duplex.checked=prefs.duplex!==false;
    for(const el of form.querySelectorAll('[data-written]')){
      const spec=prefs.overrides?.[el.dataset.written];
      if(spec){
        el.querySelector('[data-template]').value=spec.template;
        el.querySelector('[data-size]').value=spec.size;
      }
    }
  }
  let controller,task,pdf,render,revision=0;
  const cache=new Map();
  let selection='';
  const narrow=matchMedia('(max-width: 700px), (max-height: 540px)');
  function pane(view){
    d.dataset.pane=view;
    preview.textContent=view==='page'&&narrow.matches?'返回设置':'预览 PDF';
  }
  const resize=()=>pane(d.dataset.pane);
  function feedback(s){status.hidden=!s;status.textContent=s;}
  function busy(value){
    for(const b of [preview,download,$('[data-zip]'),$('[data-roster]')])b.disabled=value;
  }
  function reset(){
    revision++;
    controller?.abort();render?.cancel();task?.destroy().catch(()=>{});
    task=pdf=render=null;
    canvas.hidden=nav.hidden=true;canvas.width=1;$('[data-placeholder]').hidden=false;
    download.textContent=f.format.value==='teacher'?'下载含答案卷':'下载 PDF';
    d.classList.toggle('pk-key',f.format.value==='teacher');
    feedback('');busy(false);pane('settings');
  }
  function settings(){
    const overrides={};
    for(const el of form.querySelectorAll('[data-written]')){
      const template=el.querySelector('[data-template]').value,size=el.querySelector('[data-size]').value;
      if(template!=='auto'||size!=='auto')overrides[el.dataset.written]={template,size};
    }
    return {title:f.title.value.trim()||'题库组卷',questionIds:items.map(q=>q.id),versions:items.map(q=>q.version||1),
      maxPointsByQuestion:points||readGradingPoints(form),
      print:{cover:f.cover.value,calculator:f.calculator.value,minutes:f.minutes.value?f.minutes.valueAsNumber:null,
        duplex:f.duplex.checked,qr:f.qr.checked,overrides}};
  }
  async function fetchPDF(data,format,signal){
    if(cache.has(format))return cache.get(format);
    if(saved){
      const blob=await saved.fetchPDF(data.print,format,signal);
      signal.throwIfAborted();
      cache.set(format,blob);
      return blob;
    }
    const res=await fetch('/api/homework/library/print-pdf',{method:'POST',signal,cache:'no-store',
      headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},
      body:JSON.stringify({...data,print:{...data.print,format}})});
    if(!res.ok)throw Error((await res.json().catch(()=>({}))).error||'生成失败，请重试');
    if(!res.headers.get('Content-Type')?.startsWith('application/pdf'))throw Error('请重新登录后再试');
    const blob=await res.blob();
    signal.throwIfAborted();
    cache.set(format,blob);
    return blob;
  }
  async function paint(n){
    const seq=++revision;
    render?.cancel();
    pageNo.value=String(n);
    $('[data-prev]').disabled=n<=1;$('[data-next]').disabled=n>=pdf.numPages;
    try{
      const page=await pdf.getPage(n);
      if(seq!==revision)return;
      const viewport=page.getViewport({scale:1.8});
      // A cancelled page must never paint into the next page's canvas.
      const frame=document.createElement('canvas');
      frame.height=Math.ceil(viewport.height);frame.width=Math.ceil(viewport.width);
      render=page.render({canvasContext:frame.getContext('2d'),viewport});
      await render.promise;
      if(seq!==revision)return;
      canvas.width=frame.width;canvas.height=frame.height;
      canvas.getContext('2d').drawImage(frame,0,0);
      frame.width=1;
      $('.pk-viewport').scrollTop=0;canvas.hidden=false;$('[data-placeholder]').hidden=true;
      page.cleanup();
    }catch(e){if(seq===revision){canvas.hidden=true;feedback('预览失败，可重试或下载 PDF 查看');}}
  }
  async function run(action){
    if(action==='preview'&&pdf&&narrow.matches&&d.dataset.pane==='page'){pane('settings');return;}
    if(!form.reportValidity())return;
    const data=settings(),format=f.format.value,name=filename(data.title);
    const key=JSON.stringify(data);
    if(key!==selection){cache.clear();selection=key;}
    busy(true);feedback('正在生成 PDF…');
    controller=new AbortController();
    const {signal}=controller;
    try{
      if(action==='roster'){
        const select=$('[data-print-group]'),classId=select.value;
        if(!classId)throw Error('请先选择打印班级');
        if(!data.print.qr)throw Error('按班打印需要勾选识别码');
        const label=filename(select.selectedOptions[0].textContent);
        const [{paperClient},{importMap},blob]=await Promise.all([import('./sheet-flow.js'),import('./scan-input.js'),fetchPDF(data,'sheets',signal)]);
        const map=await importMap(blob),api=paperClient(csrf,signal);
        const {key}=await api('','POST',{key:crypto.randomUUID(),code:map.code,classId,flow:true});
        const {batch}=await api('/'+key);
        const groups=[],limit=Math.floor(200/batch.map.pages.length);
        if(!limit)throw Error('答题纸过长，请分卷打印');
        for(let i=0;i<batch.people.length;i+=limit){
          feedback('正在按班生成 '+(i+1)+' – '+Math.min(batch.people.length,i+limit));
          const ids=batch.people.slice(i,i+limit).map(p=>p.id);
          const blob=await api('/'+key+'/copies','POST',{ids});
          groups.push({name:name+'-'+label+'-'+(i+1)+'.pdf',blob});
        }
        if(!groups.length)throw Error('没有可打印的在班学生');
        if(signal.aborted)return;
        if(groups.length===1)save(groups[0].blob,groups[0].name);
        else save(await packagePDFs(groups.map((it,i)=>['答题纸-'+(i+1),it.blob])),name+'-'+label+'.zip');
      }else if(action==='zip'){
        const files=[];
        let total=0;
        for(const kind of Object.keys(formats)){
          feedback('整套导出 '+(files.length+1)+' / 4 · '+formats[kind]);
          const file=await fetchPDF(data,kind,signal);
          total+=file.size;
          if(total>150*1024*1024)throw Error('整套超过 150 MB，请分别下载');
          files.push([kind,file]);
        }
        const zip=await packagePDFs(files);
        if(!signal.aborted)save(zip,name+'-打印包（含答案）.zip');
      }else{
        const blob=await fetchPDF(data,format,signal);
        if(signal.aborted)return;
        if(action==='download')save(blob,name+'-'+(formats[format]||format)+'.pdf');
        else{
          if(!pdf){
            const {pdfLibrary,openReviewPDF}=await import('../homework/pdf-reader.js');
            const [lib,bytes]=await Promise.all([pdfLibrary(),blob.arrayBuffer()]);
            if(signal.aborted)return;
            task=openReviewPDF('',lib,bytes);
            const doc=await task.promise;
            if(signal.aborted)return;
            pdf=doc;
            pageNo.replaceChildren(...Array.from({length:pdf.numPages},(_,i)=>new Option((i+1)+' / '+pdf.numPages,String(i+1))));
          }
          pane('page');nav.hidden=false;feedback('');
          await paint(Number(pageNo.value));
          return;
        }
      }
      if(!signal.aborted)feedback('');
    }catch(e){if(!signal.aborted)feedback(e.message||'生成失败，请重试');}
    finally{if(!signal.aborted)busy(false);}
  }
  form.onsubmit=e=>{e.preventDefault();void run('preview');};
  form.oninput=e=>{if(e.target!==f.format)cache.clear();reset();};
  $('[data-prev]').onclick=()=>paint(Number(pageNo.value)-1);
  $('[data-next]').onclick=()=>paint(Number(pageNo.value)+1);
  pageNo.onchange=()=>paint(Number(pageNo.value));
  preview.onclick=()=>run('preview');
  download.onclick=()=>run('download');
  const groups=$('[data-print-group]'),roster=$('[data-print-class]');
  roster.ontoggle=async()=>{
    if(!roster.open||groups.options.length>1)return;
    try{
      const {paperClient}=await import('./sheet-flow.js');
      const {classes}=await paperClient(csrf)();
      if(!d.open)return;
      groups.replaceChildren(new Option('选择班级',''),...classes.map(c=>new Option(c.name,c.id)));
      const preset=document.querySelector('#context-class')?.value;
      const current=classes.find(c=>c.id===preset||c.teachingId===preset);
      if(current)groups.value=current.id;
      if(!classes.length)feedback('没有可用的教学班');
    }catch(e){feedback(e.message)}
  };
  $('[data-roster]').onclick=()=>run('roster');
  $('[data-zip]').onclick=()=>run('zip');
  const close=()=>d.close();
  $('[data-close]').onclick=close;
  d.onclose=()=>{
    reset();cache.clear();narrow.removeEventListener('change',resize);
    window.removeEventListener('hashchange',close);d.remove();
    if(trigger?.isConnected)trigger.focus({preventScroll:true});
  };
  narrow.addEventListener('change',resize);
  window.addEventListener('hashchange',close);
  reset();document.body.append(d);d.showModal();
}
