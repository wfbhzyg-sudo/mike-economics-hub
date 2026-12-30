import {confirmAction} from '/homework/workspace-dialogs.js';
const $=id=>document.getElementById(id);
let csrf,rooms=[],busy=false,noticeTimer;
function notify(message,temporary=false){
  clearTimeout(noticeTimer);
  const status=$('status');
  status.textContent=message;
  status.classList.add('floating');
  noticeTimer=setTimeout(()=>{
    status.classList.remove('floating');
    if(temporary)status.textContent='';
  },temporary?3200:6000);
}
const urlFor=room=>room.key?new URL('/homeroom/#'+room.key,location.origin).href:'';
const permanent=room=>room.permanent===true&&room.expires===null;
const copyable=room=>Boolean(room.key&&(permanent(room)||room.expires>Date.now()));
const canGenerate=room=>room.students>0&&['missing','expired','legacy'].includes(room.status);
const dateTime=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',dateStyle:'medium',timeStyle:'short',hour12:false});
const date=value=>value?dateTime.format(value):'—';
const validity=room=>permanent(room)?'长期有效':'有效至 '+date(room.expires)+'（北京时间）';
const expiresSoon=room=>copyable(room)&&!permanent(room)&&room.expires-Date.now()<=3*86400000;
const node=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;};
async function api(action,room){
  const options=action?{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},body:JSON.stringify({action,room})}:{};
  const r=await fetch('/api/homework/homeroom-links',options),d=await r.json();
  if(!r.ok)throw Error(d.error||'读取失败，请刷新后重试');return d;
}
function button(label,action,room){
  const btn=node('button','row-button quiet',label);btn.type='button';
  btn.dataset.action=action;btn.dataset.room=room.name;btn.disabled=busy;
  btn.setAttribute('aria-label',room.name+' '+label);return btn;
}
function row(room){
  const item=node('article','link-row');item.dataset.room=room.name;
  const identity=node('div','room-identity');identity.append(node('strong','',room.name),node('small','',room.students+' 名学生'));
  const access=node('div','room-access');
  if(copyable(room)){
    const link=node('a','room-address');link.href=urlFor(room);link.target='_blank';link.rel='noopener noreferrer';link.textContent='查看报告';link.setAttribute('aria-label',room.name+' 打开报告页');
    access.append(link);
    if(expiresSoon(room))access.append(node('span','access-state expiring','即将过期'));
  }else{
    const labels={missing:'未生成',expired:'已过期',legacy:'旧链接有效 · 可补建',unreadable:'链接需替换',active:'有效'};
    access.append(node('span','access-state '+room.status,room.students?labels[room.status]:'暂无可分享学生'));
  }
  const expires=node('div','room-expiry');
  if(!permanent(room)&&room.expires)expires.append(node('time','',date(room.expires)));
  else expires.textContent=permanent(room)?'长期有效':'—';
  const actions=node('div','row-actions');
  if(copyable(room))actions.append(button('复制链接','copy',room),button('复制群发话术','message',room));
  else if(canGenerate(room))actions.append(button(room.status==='legacy'?'补建':'生成','ensure',room));
  const valid=['active','legacy','unreadable'].includes(room.status);
  if(valid&&room.students)actions.append(button('替换','issue',room));
  if(valid)actions.append(button('停用','revoke',room));
  item.append(identity,access,expires,actions);return item;
}
function refresh(){
  const current=rooms.filter(copyable).length,missing=rooms.filter(canGenerate).length;
  $('summary').textContent=rooms.length+' 个班 · '+current+' 个可复制';
  $('create-all').textContent=missing?'批量生成链接 ('+missing+')':'批量生成链接';
  $('create-all').disabled=busy||!missing;$('copy-all').disabled=busy||!current;
  $('rooms').replaceChildren(...rooms.map(row));
  if(!rooms.length)$('rooms').append(node('p','empty-state','当前学生名单中还没有已登记的行政班。'));
}
async function copy(text,feedback){
  try{await navigator.clipboard.writeText(text);notify(feedback,true);}
  catch{$('copy-text').value=text;$('copy-dialog').showModal();$('copy-text').focus();$('copy-text').select();}
}
async function change(action,room){
  if(busy)return;
  if(action==='issue'&&!await confirmAction('替换后，之前发给 '+room.name+' 班主任的链接会立即失效。继续？',{confirmLabel:'确认替换',destructive:true}))return;
  if(action==='revoke'&&!await confirmAction('停用 '+room.name+' 的所有报告链接？',{confirmLabel:'确认停用',destructive:true}))return;
  busy=true;refresh();notify('正在更新链接…');
  try{
    const result=await api(action,room?.name);rooms=result.rooms;
    const message=action==='revoke'?'链接已停用。':result.created?('已生成 '+result.created+' 个链接。'):'链接已更新。';
    notify(message+(result.skipped?' '+result.skipped+' 个链接需要手动替换。':''),!result.skipped);
  }catch(error){notify(error.message);}finally{
    busy=false;refresh();
    const row=room&&[...$('rooms').children].find(r=>r.dataset.room===room.name);
    const next=row?row.querySelector('[data-action="'+action+'"]')||row.querySelector('button'):
      $('create-all').disabled?$('copy-all'):$('create-all');
    if(document.activeElement===document.body)next?.focus({preventScroll:true});
  }
}
$('rooms').onclick=async event=>{
  const target=event.target.closest('button[data-action]');if(!target||busy)return;
  const room=rooms.find(r=>r.name===target.dataset.room);if(!room)return;
  if(['copy','message'].includes(target.dataset.action)){
    if(copyable(room)){
      if(target.dataset.action==='message'&&!await confirmAction('复制给 '+room.name+' 班主任的消息？链接'+validity(room)+'。',{confirmLabel:'确认复制'}))return;
      if(!copyable(room)){notify('该链接已过期，请刷新列表。');return;}
      const link=urlFor(room);
      const text=target.dataset.action==='message'
        ? `各位老师好，${room.name}的经济学学习报告已更新，供班主任了解本班学习情况。\n专属链接：${link}\n链接${validity(room)}。仅供本班班主任使用，请勿转发。`
        : link;
      void copy(text,room.name+(target.dataset.action==='message'?' 群发话术已复制。':' 链接已复制。'));
    }
    else{notify('该链接已过期，请刷新列表。');}
  }else void change(target.dataset.action,room);
};
$('create-all').onclick=()=>change('ensure-all');
$('copy-all').onclick=()=>{
  const available=rooms.filter(copyable);
  if(available.length)void copy(available.map(r=>r.name+'\t'+urlFor(r)).join('\n'),'已复制 '+available.length+' 个行政班链接，请分别转发。');
};
$('close-copy').onclick=()=>$('copy-dialog').close();
try{
  const r=await fetch('/api/homework/me'),me=await r.json();
  if(!r.ok||me.user?.role!=='teacher')throw Error('请先使用任课教师账号登录。');
  csrf=me.csrf;({rooms}=await api());refresh();
}catch(error){$('summary').textContent='读取失败';$('status').textContent=error.message;}
