import {handdrawnIcon} from './handdrawn-icons.js';
export function writingTools(toolbar){
  const buttons=[['[data-mode=text]','text','文字'],['[data-tool=pen]','pen','钢笔'],['[data-tool=highlight]','high','荧光笔'],['[data-tool=eraser]','erase','笔画擦'],['[data-tool=line]','line','直线'],['[data-tool=arrow]','arrowTool','箭头'],['[data-tool=ellipse]','circle','椭圆'],['[data-undo]','undo','撤销']];
  const group=document.createElement('div');group.className='writing-tool-row';toolbar.prepend(group);
  for(const [selector,icon,name] of buttons){
    const button=toolbar.querySelector(selector);group.append(button);
    button.innerHTML=handdrawnIcon(icon,'ui-icon')+'<span>'+name+'</span>';
    button.title=name;button.setAttribute('aria-label',name);
  }
  toolbar.querySelector('.ink-tool-popover').prepend(toolbar.querySelector('[data-mode=hand]'));
  toolbar.querySelector('[popovertarget]').textContent='更多';
}
export const deskTabs='<div class="writing-tabs" role="group" aria-label="答题视图"><button type="button" data-desk-pane="read" aria-pressed="false">原题</button><button type="button" data-desk-pane="write" aria-pressed="true">答题纸</button></div>';
export function bindDeskTabs(root){
  root.dataset.pane='write';
  for(const b of root.querySelectorAll('[data-desk-pane]'))b.onclick=()=>{
    root.dataset.pane=b.dataset.deskPane;
    for(const x of root.querySelectorAll('[data-desk-pane]'))x.setAttribute('aria-pressed',String(x===b));
  };
}
