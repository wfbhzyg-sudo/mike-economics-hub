import {removeClosedDialog} from './workspace-controls.js';
import {audienceClasses} from './assignment-audience.js';
import {classKey} from './course-scope.js';

const fileUrl=id=>'/api/homework/files/'+encodeURIComponent(id);
const node=(tag,text)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;return el;};
// A shared paper applies only to questions without a dedicated slice or page.
export function paperAttachments(questions, files) {
  const byFile = new Map(), shared = [], paperIds = new Set(files);
  questions.forEach((question, index) => {
    const images = question.questionImages || [];
    const onPaper = !images.length && !question.regions?.length;
    const ids = images.length ? images : onPaper && paperIds.has(question.paperFileId) ? [question.paperFileId] : [];
    if (onPaper && !ids.length) shared.push(index);
    for (const id of new Set(ids)) {
      if (!byFile.has(id)) byFile.set(id, []);
      byFile.get(id).push(index);
    }
  });
  return {
    ids: [...new Set([...byFile.keys(), ...(shared.length ? files : [])])],
    affected: id => [...(byFile.get(id) || []), ...(paperIds.has(id) ? shared : [])],
  };
}
export function paperCheckButton(before,read){
  const button=node('button','学生视角验卷');button.type='button';button.className='secondary tw-button';button.dataset.paperCheck='';
  before.before(button);button.onclick=async()=>{
    button.disabled=true;
    const dlg=node('dialog');dlg.className='paper-check-dialog';dlg.setAttribute('aria-label','学生视角验卷');
    dlg.innerHTML='<header><div><h2>学生视角验卷</h2><p data-work-title></p></div><button type="button" data-close>关闭</button></header><section data-controls></section><p role="status">正在读取接收范围…</p><section data-question></section>';
    document.body.append(dlg);dlg.showModal();const at=s=>dlg.querySelector(s);let reader,epoch=0;
    const abort=new AbortController();const leave=()=>dlg.close();window.addEventListener('hashchange',leave,{once:true});dlg.onclose=()=>{window.removeEventListener('hashchange',leave);epoch++;abort.abort();reader?.destroy();removeClosedDialog(dlg);if(button.isConnected){button.disabled=false;button.focus({preventScroll:true});}};at('[data-close]').onclick=()=>dlg.close();
    try{
      const {questions=[],audience,classes=[],students=[],files=[],source,meta,title=''}=await read();
      if(!dlg.open)return;const status=at('[role=status]'),bar=at('[data-controls]'),paper=at('[data-question]');
      at('[data-work-title]').textContent=title;at('[data-work-title]').title=title;
      const members=students.filter(s=>audienceClasses(audience,s).length);status.textContent='';
      const label=(caption,el)=>{const l=node('label');l.append(node('span',caption),el);bar.append(l);};
      const selectedClasses=classes.filter(c=>(audience.classIds||[]).some(k=>classKey(c.id)===classKey(k)));
      const classFilter=node('select'),member=node('select');
      if(selectedClasses.length>1){label('接收班级',classFilter);classFilter.add(new Option('全部接收班级',''));for(const c of selectedClasses)classFilter.add(new Option(c.name,classKey(c.id)));}
      label('接收学生',member);
      function listMembers(){
        const eligible=members.filter(s=>!classFilter.value||audienceClasses(audience,s).some(k=>classKey(k)===classFilter.value));
        member.replaceChildren(new Option(eligible.length?'全部接收人 · '+eligible.length+' 人':'当前范围没有接收学生',''));
        for(const s of eligible){
          const names=audienceClasses(audience,s).map(k=>selectedClasses.find(c=>classKey(c.id)===classKey(k))?.name).filter(Boolean);
          member.add(new Option(s.name+(names.length?' · '+names.join('、'):''),s.id));
        }
      }
      listMembers();classFilter.onchange=()=>{listMembers();scopeText();};
      const scope=node('p');scope.className='pc-timing';bar.append(scope);
      function scopeText(){const settings=(audience.accommodations||[]).find(v=>v.studentId===member.value)||{};
        const minutes=settings.timeLimitMinutes??audience.timeLimitMinutes??audience.durationMinutes;
        scope.textContent=(Number(minutes)>0?minutes+' 分钟　':'')+((settings.dueAt||audience.dueAt)?'截止 '+new Date(settings.dueAt||audience.dueAt).toLocaleString('zh-CN'):'');}
      member.onchange=scopeText;scopeText();
      const picker=node('select');label('题号',picker);picker.parentElement.className='pc-picker';const rows=questions.length?questions:[{}],warnings=new Map();
      rows.forEach((q,i)=>{picker.add(new Option('第 '+(i+1)+' 题',String(i)));if(q.manualGradingRequired||(q.status&&q.status!=='ready')||q.checked===false)warnings.set(i,'待核对');if(!q.prompt&&!q.questionImages?.length&&!q.regions?.length&&!files.length)warnings.set(i,'缺少题面');});
      const flags=node('div'),renderWarnings=new Map(),unreadable=new Set();flags.className='pc-warnings';bar.append(flags);
      function paintFlags(){
        const visible=new Map([...warnings,...renderWarnings]);
        for(const id of unreadable)for(const i of refs.affected(id))visible.set(i,'附件未能打开');
        flags.replaceChildren();
        for(const [i,why] of [...visible].sort(([a],[b])=>a-b)){
          const flag=node('button','第 '+(i+1)+' 题 · '+why);flag.type='button';
          flag.onclick=()=>{picker.value=String(i);void draw();};flags.append(flag);
        }
      }
      function warn(i,why){renderWarnings.set(i,why);paintFlags();}
      async function show(){const token=++epoch,index=Number(picker.value),q=rows[index];reader?.destroy();reader=null;paper.replaceChildren();const current=()=>dlg.open&&epoch===token;
        if(renderWarnings.delete(index))paintFlags();
        if(q.prompt)paper.append(node('p',q.prompt));
        for(const [i,id] of (q.questionImages||[]).entries()){const img=node('img');img.alt='第 '+(index+1)+' 题 · 第 '+(i+1)+' 张切片';img.onerror=()=>{if(current())warn(index,'切片未能打开');};img.src=fileUrl(id);paper.append(img);}
        if(source){for(const region of q.regions||[]){const im=await source(region.page);if(!current())return;
          const canvas=node('canvas');const sx=region.x*im.naturalWidth,sy=region.y*im.naturalHeight,sw=region.w*im.naturalWidth,sh=region.h*im.naturalHeight;const scale=Math.min(1,1400/sw,2000/sh);
          canvas.width=Math.max(1,Math.round(sw*scale));canvas.height=Math.max(1,Math.round(sh*scale));canvas.getContext('2d').drawImage(im,sx,sy,sw,sh,0,0,canvas.width,canvas.height);paper.append(canvas);}}
        for(const opt of (Array.isArray(q.options)?q.options:[])){if(opt?.text)paper.append(node('p',opt.label+'　'+opt.text));}
        if(!q.questionImages?.length&&!q.regions?.length&&files.length){const choose=node('select');choose.setAttribute('aria-label','学生题纸附件');files.forEach((id,i)=>choose.add(new Option('题纸 '+(i+1),id)));choose.value=files.includes(q.paperFileId)?q.paperFileId:files[0];if(files.length>1)paper.append(choose);const region=node('div');paper.append(region);let task=0;
          async function showFile(){const id=choose.value,run=++task;reader?.destroy();reader=null;region.replaceChildren();try{const {file}=await meta(id);if(!current()||run!==task)return;
            if(file.mime==='application/pdf'){const {mountPDFReader}=await import('./pdf-reader.js');if(current()&&run===task)reader=mountPDFReader(region,{fileId:id,title:'学生题纸',initialPage:id===q.paperFileId?Number(q.paperPage)||1:1});}
            else if(file.mime?.startsWith('image/')){const img=node('img');img.alt='学生题纸';img.src=fileUrl(id);img.onerror=()=>{if(current()&&run===task)warn(index,'附件未能打开');};region.append(img);}
            else{const link=node('a','打开附件');link.href=fileUrl(id);link.target='_blank';link.rel='noopener';region.append(link);}
          }catch{if(current()&&run===task)warn(index,'附件未能打开');}}choose.onchange=showFile;await showFile();}
      }
      const inspect=node('button','检查所有附件');inspect.type='button';inspect.className='pc-inspect';const refs=paperAttachments(rows,files);
      if(refs.ids.length){bar.append(inspect);inspect.onclick=async()=>{inspect.disabled=true;const ids=[...refs.ids];let failed=0,done=0;
        async function check(){while(ids.length&&!abort.signal.aborted){const id=ids.pop();try{const response=await fetch(fileUrl(id),{signal:abort.signal,headers:{Range:'bytes=0-31'}});if(!response.ok)throw Error();await response.body?.cancel();unreadable.delete(id);}catch{if(abort.signal.aborted)return;failed++;unreadable.add(id);}done++;status.textContent='已检查 '+done+' / '+refs.ids.length+' 份附件 · '+failed+' 份未能打开';}}
        await Promise.all([check(),check(),check()]);
        if(dlg.open){
          const i=Number(picker.value),stillBroken=[...unreadable].some(id=>refs.affected(id).includes(i));
          if(renderWarnings.has(i)&&!stillBroken)await draw();
          paintFlags();inspect.disabled=false;
        }};}
      const draw=async()=>{
        const index=Number(picker.value),render=show(),token=epoch;
        try{await render;}catch{if(dlg.open&&epoch===token)warn(index,'题面未能打开');}
      };picker.onchange=draw;paintFlags();await draw();
    }catch(error){if(dlg.open)at('[role=status]').textContent='验卷暂时无法打开。'+error.message;}
  };
}
