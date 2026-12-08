const icons={"text": "M3 6V4h18v2M12 4v16m-4 0h8", "pen": "m4 19 1-5L16 3l5 5L10 19l-6 1zm9-13 5 5M5 14l5 5", "high": "m3 18 2-4 9-10 6 6-10 10H5zm9-12 6 6M2 22h12", "erase": "m3 14 10-11 8 7-10 11H9zm5-5 8 7m-4 5h9", "line": "M5 19 19 5 M6 19a1.5 1.5 0 1 0-3 0 1.5 1.5 0 1 0 3 0 M21 5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 1 0 3 0", "arrow": "m4 19 15-15m-8 0h8v8", "circle": "M21 12a9 7 0 1 0-18 0 9 7 0 1 0 18 0", "undo": "m8 4-5 5 5 5M3 9h10c6 0 8 4 7 9"};
export function writingTools(toolbar){
  const buttons=[['[data-mode=text]','text','文字'],['[data-tool=pen]','pen','钢笔'],['[data-tool=highlight]','high','荧光笔'],['[data-tool=eraser]','erase','笔画擦'],['[data-tool=line]','line','直线'],['[data-tool=arrow]','arrow','箭头'],['[data-tool=ellipse]','circle','椭圆'],['[data-undo]','undo','撤销']];
  const group=document.createElement('div');group.className='writing-tool-row';toolbar.prepend(group);
  for(const [selector,icon,name] of buttons){
    const button=toolbar.querySelector(selector);group.append(button);
    button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[icon]+'"/></svg><span>'+name+'</span>';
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
