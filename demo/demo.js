const buttons = document.querySelectorAll('button[data-role]');
const message = document.querySelector('[role=status]');
const params = new URLSearchParams(location.search);
if(params.get('from') === 'brochure'){
  const primary = document.querySelector('[data-primary-back]');
  const secondary = document.querySelector('[data-secondary-link]');
  let backHref = '/brochure/';
  try{
    const ref = document.referrer ? new URL(document.referrer) : null;
    if(ref && ref.origin === location.origin && ref.pathname === '/') backHref = '/';
  }catch{}
  if(primary){ primary.href = backHref; primary.textContent = '返回产品介绍'; }
  if(secondary){ secondary.href = '/?login=1'; secondary.textContent = '账号登录'; }
}
const preferredRole = params.get('role');
if(preferredRole === 'student' || preferredRole === 'teacher'){
  document.querySelector(`button[data-role="${preferredRole}"]`)?.focus();
}
let busy = false;
function enable(){
  for(const button of buttons) button.disabled = false;
  busy = false;
}
window.addEventListener('pageshow',()=>{
  enable();
  message.textContent = '';
});
async function enter(role){
  if(busy) return;
  busy = true;
  for(const button of buttons) button.disabled = true;
  message.textContent = role === 'teacher' ? '正在进入教师端…' : '正在进入学生端…';
  const controller = new AbortController();
  const timeout = setTimeout(()=>controller.abort(),15000);
  try{
    const response = await fetch('/api/portal/demo',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({role}),signal:controller.signal
    });
    const result = await response.json();
    if(response.ok && result.role === role){
      location.assign(role === 'teacher' ? '/teacher/' : '/homework/');
      return;
    }
    message.textContent = result.error || '暂时无法登录，请重试。';
  }catch{
    message.textContent = '网络连接超时，请重新选择身份。';
  }finally{
    clearTimeout(timeout);
  }
  enable();
}
for(const button of buttons) button.addEventListener('click',()=>enter(button.dataset.role));
