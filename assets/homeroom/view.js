const $=id=>document.getElementById(id);
const key=location.hash.slice(1);
const form=$('viewer'), frame=$('report'), status=$('status'), save=$('save-report');
let observer=null, busy=false;
async function api(action,fields={}){
  const response=await fetch('/api/homework/homeroom-view',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({action,...fields}),cache:'no-store',credentials:'omit'});
  const result=await response.json();if(!response.ok)throw Error(result.error||'暂时无法查看，请稍后重试。');return result;
}
function clearReport(){
  observer?.disconnect();observer=null;frame.hidden=true;save.hidden=true;frame.removeAttribute('srcdoc');
}
frame.onload=()=>{
  if(frame.hidden)return;
  const doc=frame.contentDocument,content=doc?.querySelector('main');if(!content)return;
  for(const node of doc.querySelectorAll('[data-report-topic],[data-rr-mock]')){
    node.title=node.getAttribute('aria-label')||node.title;node.disabled=true;
  }
  const size=()=>{if(!frame.hidden)frame.style.height=Math.ceil(content.getBoundingClientRect().height+2)+'px';};
  observer?.disconnect();observer=new ResizeObserver(size);observer.observe(content);size();
  save.hidden=!content.dataset.filename;
};
save.onclick=async()=>{
  const paper=frame.contentDocument?.querySelector('main[data-filename]');
  if(busy||frame.hidden||!paper)return;
  busy=true;
  for(const control of form.elements)control.disabled=true;
  save.disabled=true;
  save.textContent='正在保存…';
  status.textContent='';
  try{
    const {saveReportPng}=await import('/assets/report-png.js');
    await saveReportPng(paper);
  }catch{
    status.textContent='长图未保存，请重试。';
  }finally{
    busy=false;
    for(const control of form.elements)control.disabled=false;
    save.disabled=false;
    save.textContent='保存长图';
  }
};
for(const select of form.querySelectorAll('select'))select.onchange=()=>{clearReport();status.textContent='';};
form.onsubmit=async event=>{
  event.preventDefault();if(busy)return;
  busy=true;for(const el of form.elements)el.disabled=true;clearReport();status.textContent='正在读取学习报告…';
  try{
    const data=await api('report',{student:$('student').value,period:$('period').value});
    frame.srcdoc=data.html;frame.hidden=false;status.textContent='';
  }catch(error){status.textContent=error.message;}
  finally{busy=false;for(const el of form.elements)el.disabled=false;}
};
try{
  if(!key)throw Error('请使用任课老师发给你的班级专属链接。');
  const data=await api('roster');$('room').replaceChildren(new Option(data.room,data.room));
  $('student').replaceChildren(new Option('请选择学生',''),...data.students.map(s=>new Option(s.name,s.id)));
  $('period').replaceChildren(...data.periods.map(([id,label])=>new Option(label,id)));$('period').value='term';
  if(data.students.length){form.hidden=false;status.textContent='';}else status.textContent='当前行政班暂无可查看的学生，请联系任课老师。';
}catch(error){status.textContent=error.message;}
