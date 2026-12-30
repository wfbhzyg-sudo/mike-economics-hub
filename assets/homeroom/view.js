import {bindReportTools} from '/assets/report-png.js?v=report-1230';
const $=id=>document.getElementById(id);
const key=location.hash.slice(1);
const form=$('viewer'), frame=$('report'), status=$('status'), tools=$('exports');
let observer=null, busy=false;
async function api(action,fields={}){
  const response=await fetch('/api/homework/homeroom-view',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({action,...fields}),cache:'no-store',credentials:'omit'});
  const result=await response.json();if(!response.ok)throw Error(result.error||'暂时无法查看，请稍后重试。');return result;
}
const menu=tools.querySelector('details'),trigger=menu.querySelector('summary');
const notice=$('export-notice'),feedback=$('export-status'),submit=form.querySelector('button');
let noticeTimer;
function setBusy(locked){
  busy=locked;
  for(const control of form.elements)control.disabled=locked;
  submit.disabled=locked||!$('student').value;
  form.setAttribute('aria-busy',String(locked));
}
function dismiss(restore=false){
  menu.open=false;
  if(!busy){
    clearTimeout(noticeTimer);
    notice.hidden=true;
    resetTools();
  }
  if(restore)trigger.focus({preventScroll:true});
}
const resetTools=bindReportTools(
  ()=>frame.hidden?null:frame.contentDocument?.querySelector('main[data-filename]'),
  (locked,{copied}={})=>{
    setBusy(locked);
    trigger.setAttribute('aria-disabled',String(locked));
    $('dismiss').hidden=locked;
    if(locked){
      clearTimeout(noticeTimer);
      menu.open=false;
      trigger.focus({preventScroll:true});
      notice.hidden=false;
      return;
    }
    if(copied)feedback.textContent='微信导语已复制';
    const field=feedback.querySelector('textarea');
    if(field)field.focus({preventScroll:true});
    else noticeTimer=setTimeout(()=>dismiss(notice.contains(document.activeElement)),copied?2100:4800);
  }
);
$('dismiss').onclick=()=>dismiss(true);
trigger.onclick=event=>{
  if(busy)event.preventDefault();
  else if(!notice.hidden)dismiss();
};
function leaveTools(event){
  if(!tools.contains(event.target)&&(menu.open||!notice.hidden))dismiss();
}
document.addEventListener('pointerdown',leaveTools);
document.addEventListener('focusin',leaveTools);
function escape(event){
  if(event.key==='Escape'&&(menu.open||!notice.hidden)&&!busy){
    event.preventDefault();
    dismiss(true);
  }
}
document.addEventListener('keydown',escape);
menu.addEventListener('keydown',event=>{
  if(busy||!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
  if(!menu.open&&(event.key==='Home'||event.key==='End'))return;
  event.preventDefault();
  if(!notice.hidden)dismiss();
  menu.open=true;
  const buttons=[...menu.querySelectorAll('button')],index=buttons.indexOf(event.target);
  const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:
    event.key==='ArrowDown'?(index+1)%buttons.length:(index<=0?buttons.length:index)-1;
  buttons[next].focus();
});
// An iframe is a single replaced box in print. Let the browser paginate the
// report itself at print width instead of cropping it at the screen height.
const removePrintCopy=()=>$('print-report')?.remove();
window.addEventListener('beforeprint',()=>{
  removePrintCopy();
  const doc=frame.contentDocument,report=doc?.querySelector('main[data-filename]');
  if(frame.hidden||!report)return;
  const host=document.createElement('div');
  host.id='print-report';
  const root=host.attachShadow({mode:'closed'});
  for(const style of doc.head.querySelectorAll('style'))root.append(document.importNode(style,true));
  root.append(document.importNode(report,true));
  document.body.append(host);
});
window.addEventListener('afterprint',removePrintCopy);
function clearReport(){
  removePrintCopy();
  dismiss();
  observer?.disconnect();observer=null;
  frame.hidden=true;tools.hidden=true;
  frame.removeAttribute('srcdoc');
}
frame.onload=()=>{
  if(frame.hidden)return;
  const doc=frame.contentDocument,content=doc?.querySelector('main');if(!content)return;
  for(const node of doc.querySelectorAll('[data-report-topic],[data-rr-mock]')){
    node.title=node.getAttribute('aria-label')||node.title;node.disabled=true;
  }
  const size=()=>{if(!frame.hidden)frame.style.height=Math.ceil(content.getBoundingClientRect().height+2)+'px';};
  observer?.disconnect();observer=new ResizeObserver(size);observer.observe(content);size();
  tools.hidden=!content.dataset.filename;
};
for(const select of form.querySelectorAll('select'))select.onchange=()=>{
  clearReport();status.textContent='';setBusy(false);
};
form.onsubmit=async event=>{
  event.preventDefault();if(busy||!$('student').value)return;
  clearReport();setBusy(true);status.textContent='正在读取学习报告…';
  try{
    const data=await api('report',{student:$('student').value,period:$('period').value});
    frame.srcdoc=data.html;frame.hidden=false;status.textContent='';
  }catch(error){status.textContent=error.message;}
  finally{setBusy(false);}
};
window.addEventListener('hashchange',()=>location.reload());
try{
  if(!key)throw Error('请使用任课老师发给你的班级专属链接。');
  const data=await api('roster');
  $('room').textContent=data.room;$('room').hidden=false;
  $('student').replaceChildren(new Option('请选择学生',''),...data.students.map(s=>new Option(s.name,s.id)));
  $('period').replaceChildren(...data.periods.map(([id,label])=>new Option(label,id)));
  if(data.periods.some(([id])=>id==='term'))$('period').value='term';
  if(data.students.length){form.hidden=false;status.textContent='';setBusy(false);}
  else status.textContent='当前行政班暂无可查看的学生，请联系任课老师。';
}catch(error){status.textContent=error.message;}
