import css from './widget-shadow.css';
import { installBrochureShield } from './shield.js';
import { initNavigation } from './motion-engine.js';
import { mountLoginPopover } from './login-popover.js';
import { createClosedRoot, classroom } from './widgets-top.js';
import { correction, feedback, courses } from './widgets-bottom.js';
import { start, update, report } from './lesson.js';

installBrochureShield();
const host = id => document.querySelector('[data-widget="'+id+'"]');
function sharedStyles(){
  if(!('adoptedStyleSheets' in document) || !CSSStyleSheet.prototype.replaceSync)return null;
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
    return sheet;
  } catch { return null; } // Fall back to a style element on older WebKit.
}
const sheet=sharedStyles();
const mount = id => createClosedRoot(host(id),css,sheet);
import { replay } from './replay.js';
let state=start();
const openReplay=replay(()=>state);
document.querySelector('.watch').onclick=()=>openReplay('start');
function render(root, html){
  const key=root.activeElement?.dataset.key;
  root.querySelector('.panel').innerHTML=html;
  if(key)root.querySelector('[data-key="'+key+'"]')?.focus({preventScroll:true});
}
const views={classroom,correction,feedback};
const roots=Object.keys(views).map(id=>{
  const root=mount(id);
  const panel=document.createElement('div');
  panel.className='panel';
  root.append(panel);
  root.addEventListener('click',e=>{
    const opener=e.target.closest('[data-replay]');
    if(opener)return openReplay(opener.dataset.replay);
    const button=e.target.closest('button[data-act]');
    if(!button)return;
    const {act,value}=button.dataset;
    const next=update(state,act,Number(value));
    if(next===state)return;
    state=next;
    paint(act);
  });
  return [id,root];
});
function paint(action){
  const data=report(state);
  for(const [name,root] of roots){
    if(['record','queue'].includes(action)&&name!=='feedback')continue;
    if(action==='hint'&&name!=='correction')continue;
    if(action==='retry'&&name==='classroom')continue;
    if(['back','next'].includes(action)&&name!=='classroom')continue;
    render(root,views[name](state,data));
  }
}
paint();
courses(mount('courses'));
initNavigation();
mountLoginPopover(host('login-popover'));
