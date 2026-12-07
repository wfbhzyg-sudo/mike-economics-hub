import {escapeHTML as h} from './search-text.js';
import {removeClosedDialog} from './workspace-controls.js';

import {classKey} from './course-scope.js';

export function renderAudienceUsage(node,questions,classIds){
 const classes=new Set(classIds.map(classKey));
 const used=questions.filter(q=>q.assignmentHistory?.length);
 node.hidden=!classes.size||!used.length;
 if(node.hidden){node.replaceChildren();return;}
 const inClass=q=>q.assignmentHistory.some(a=>a.classIds?.some(id=>classes.has(classKey(id))));
 const here=used.filter(inClass),elsewhere=used.filter(q=>!inClass(q));
 node.innerHTML='<summary>所选班级布置过 '+here.length+' 题 · 仅其他班布置过 '+elsewhere.length+' 题</summary><ul>'+[...here,...elsewhere].map(q=>'<li>'+h(q.source)+' · 第 '+h(q.number)+' 题 · '+(inClass(q)?'所选班级':'其他班级')+'</li>').join('')+'</ul>';
}

export function usageLabel(q){
 if(!Array.isArray(q.assignmentHistory))return '';
 const count=q.assignmentHistory.length;
 return count?'<button type="button" class="bank-use" data-question-use="'+h(q.id)+'" aria-haspopup="dialog" aria-label="第 '+h(q.number||'')+' 题已布置在 '+count+' 份作业中，查看作业">已布置 · '+count+'</button>':'<span class="bank-use is-unused">未布置</span>';
}

export function openUsage(q,from){
 if(!q?.assignmentHistory?.length)return;
 const dialog=document.createElement('dialog');
 dialog.className='tw-dialog bank-usage-dialog';
 dialog.setAttribute('aria-label','第 '+q.number+' 题的布置记录');
 dialog.innerHTML='<header><strong>第 '+h(q.number)+' 题 · 布置记录</strong><button type="button" autofocus>关闭</button></header><ul>'+q.assignmentHistory.map(a=>'<li><a href="/teacher/#work/overview/'+encodeURIComponent(a.id)+'/all">'+h(a.title)+'</a><small>'+h(a.date?new Date(a.date).toLocaleDateString('zh-CN'):'')+'</small></li>').join('')+'</ul>';
 const close=()=>dialog.close();
 dialog.querySelector('button').onclick=close;
 dialog.onclick=e=>{if(e.target===dialog||e.target.closest('a'))close()};
 dialog.addEventListener('close',()=>{window.removeEventListener('hashchange',close);removeClosedDialog(dialog);if(from.isConnected)from.focus({preventScroll:true})},{once:true});
 window.addEventListener('hashchange',close,{once:true});
 document.body.append(dialog);dialog.showModal();
}
