import {fitPhoneSheet} from './phone-layout.js';
const endpoint='/api/homework/platform-feedback';
const clock=new Intl.DateTimeFormat('zh-CN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Shanghai'});
const sources={assignments:'我的作业',submit:'上传作答',mcq:'逐题作答',mistakes:'错题集',grades:'我的成绩','self-practice':'自主模考',guide:'工作导航',work:'作业工作台',analytics:'成绩与学情',library:'课程教学包',corrections:'订正核对',bank:'题库与组卷',classes:'班级与学生'};
async function request(path='',method='GET',data){
  const headers={};
  if(method!=='GET'){
    const me=await fetch('/api/homework/me',{cache:'no-store'});if(!me.ok)throw Error('登录已失效，请重新登录');
    headers['x-csrf-token']=(await me.json()).csrf;headers['Content-Type']='application/json';
  }
  const r=await fetch(endpoint+path,{method,headers,body:data?JSON.stringify(data):undefined});
  const value=await r.json();if(!r.ok)throw Error(value.error||'暂时无法读取反馈');return value;
}
export function openFeedback(trigger){
  if(document.querySelector('.platform-feedback[open]'))return;
  const dialog=document.createElement('dialog');dialog.className='platform-feedback';dialog.setAttribute('aria-label','使用反馈');
  dialog.innerHTML='<form><header><h2>使用反馈</h2><button type="button" aria-label="关闭">×</button></header><div class="feedback-fields"><label>反馈类型<select name="category"><option>界面显示</option><option>功能异常</option><option>改进建议</option><option>其他</option></select></label><label>反馈内容<textarea name="text" required maxlength="800" rows="4"></textarea></label></div><footer><span role="status"></span><button class="primary" type="submit">提交反馈</button></footer></form>';
  const form=dialog.querySelector('form'),message=form.querySelector('[role=status]'),send=form.querySelector('[type=submit]');
  const clientId=crypto.randomUUID(),source=location.hash.slice(1).split('/')[0]||'workspace';
  form.querySelector('header button').onclick=()=>dialog.close();
  form.onsubmit=async e=>{
    e.preventDefault();if(send.disabled)return;send.disabled=true;
    try{await request('','POST',{clientId,category:form.category.value,text:form.elements.text.value,source});message.textContent='已收到反馈';send.textContent='完成';send.type='button';send.onclick=()=>dialog.close();form.elements.text.readOnly=true;form.category.disabled=true;}
    catch(error){message.textContent=error.message;}finally{send.disabled=false;}
  };
  dialog.onclose=()=>{dialog.remove();if(trigger.isConnected)trigger.focus({preventScroll:true});};
  document.body.append(dialog);fitPhoneSheet(dialog);dialog.showModal();
}
export async function dailyFeedback(main){
  const host=document.createElement('section');host.className='daily-feedback';
  host.innerHTML='<header><label>收件日期 <input type="date"></label><button type="button">今天</button></header><div role="status"></div><div data-list></div>';
  main.replaceChildren(host);const picker=host.querySelector('input'),list=host.querySelector('[data-list]'),status=host.querySelector('[role=status]');let generation=0;
  async function load(day){
    const gen=++generation;status.textContent='读取中…';list.replaceChildren();
    try{
      const data=await request(day?'?day='+encodeURIComponent(day):'');
      if(gen!==generation||!host.isConnected)return;picker.value=data.day;
      status.textContent=data.rows.length?data.rows.length+' 条反馈':'当天暂无反馈';
      for(const row of data.rows){
        const card=document.createElement('article'),heading=document.createElement('strong'),note=document.createElement('p');
        if(row.kind==='question-issue'){
          const detail=document.createElement('a'),state={open:'待处理',checking:'核对中',resolved:'已处理'};
          heading.textContent=[clock.format(new Date(row.createdAt)),'题面反馈',row.category,state[row.status]].join(' · ');
          detail.href='#bank/issues/'+encodeURIComponent(row.group);
          detail.textContent=[row.title,row.label].filter(Boolean).join(' · ');
          card.append(heading,detail);
          if(row.text){note.textContent=row.text;card.append(note);}
          if(row.reply){
            const reply=document.createElement('p');reply.textContent='教师回复 · '+row.reply;card.append(reply);
          }
          list.append(card);
          continue;
        }
        const button=document.createElement('button');
        heading.textContent=[clock.format(new Date(row.createdAt)),row.role==='teacher'?'教师':'学生',sources[row.source]||'工作台',row.category].join(' · ');
        note.textContent=row.text;button.type='button';button.textContent=row.status==='closed'?'已处理 · 重新打开':'标记已处理';
        button.onclick=async()=>{button.disabled=true;try{await request('/'+encodeURIComponent(row.id),'PATCH',{status:row.status==='closed'?'open':'closed'});if(gen===generation)await load(picker.value);}catch(error){status.textContent=error.message;button.disabled=false;}};
        card.append(heading,note,button);list.append(card);
      }
    }catch(error){if(gen===generation)status.textContent=error.message;}
  }
  picker.onchange=()=>load(picker.value);host.querySelector('header button').onclick=()=>load();await load();
}
