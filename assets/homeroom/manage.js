const $=id=>document.getElementById(id);
let csrf, rooms=[], busy=false;
async function api(action){
  const options=action?{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},body:JSON.stringify({action,room:$('room').value})}:{};
  const r=await fetch('/api/homework/homeroom-links',options),d=await r.json();
  if(!r.ok)throw Error(d.error||'读取失败，请刷新后重试');return d;
}
const selected=()=>rooms.find(r=>r.name===$('room').value);
function refresh(){
  const room=selected();$('room').disabled=busy||!rooms.length;$('create').disabled=busy||!room;$('revoke').disabled=busy;
  $('revoke').hidden=!room?.expires;$('create').textContent=room?.expires?'替换班级链接':'创建班级链接';
}
function switchRoom(){
  $('link').value='';$('output').hidden=true;refresh();
  $('status').textContent=selected()?.expires?'当前链接有效至 '+new Date(selected().expires).toLocaleDateString('zh-CN'):'';
}
$('room').onchange=switchRoom;
async function change(action){
  const room=selected();if(busy||!room)return;
  if(room.expires&&!confirm(action==='issue'?'替换后，之前发给这个班的链接会立即失效。继续？':'停用后，这个班的链接将无法打开。继续？'))return;
  busy=true;refresh();
  try{
    const d=await api(action);room.expires=d.expires||null;switchRoom();
    if(d.key){$('link').value=new URL('/homeroom/#'+d.key,location.origin).href;$('output').hidden=false;}
    else $('status').textContent='链接已停用。';
  }catch(e){$('status').textContent=e.message;}finally{busy=false;refresh();}
}
$('create').onclick=()=>change('issue');$('revoke').onclick=()=>change('revoke');
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('link').value);$('status').textContent='已复制，可以发给该班班主任。';}catch{$('link').focus();$('link').select();$('status').textContent='链接已选中，请复制。';}};
try{
  const r=await fetch('/api/homework/me'),me=await r.json();
  if(!r.ok||me.user?.role!=='teacher')throw Error('请先使用任课教师账号登录。');
  csrf=me.csrf;({rooms}=await api());$('room').replaceChildren(...rooms.map(r=>new Option(r.name,r.name)));
  switchRoom();if(!rooms.length)$('status').textContent='当前学生名单中还没有已登记的行政班。';
}catch(e){$('status').textContent=e.message;}
