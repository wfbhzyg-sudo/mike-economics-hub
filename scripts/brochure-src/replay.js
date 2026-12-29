import { handdrawnIcon as icon } from '../../homework/handdrawn-icons.js';
import { letters, report } from './lesson.js';

// Read-only browser captures of the same sample. Each new opening takes a
// snapshot of the interactive lesson. Viewing a later step never casts a vote.
export function frames(state){
  const {q, pick}=state, choice=letters[pick], key=q.price+choice;
  const {votes}=report(state);
  const phone=(file,label='教师手机')=>({file,label,type:'phone'});
  const board=file=>({file,label:'教室大屏',type:'board'});
  const desk=(file,label)=>({file:key+'-'+file,label,type:'desk'});
  const shots=[
    ['手机翻课件','教室大屏打开一页通，老师配对后选班。课件已经在屏幕上了。',phone('remote'),board('first')],
    ['走到后排，翻到下一页',`手机翻到第 2 页，全班一起看 ${q.price} 元这条限价线。`,phone(q.price+'-remote-phone'),board(q.price+'-second')],
    ['发题前，自己先看一眼','老师能看到参考答案。选好题，点「发随堂练」才会发给学生。',phone(q.price+'-peek')],
    ['还差一份',`小禾选了 ${choice}，还没点提交。老师已经能看到另外 27 人的选择。`,phone('wait'),phone(key+'-student','学生手机')],
    ['28 人交齐了',`小禾提交后，${choice} 变成 ${votes[pick]} 票。老师先收题，大屏暂时保密。`,phone(choice+'-collected'),phone(choice+'-closed','收题后')],
    ['展示分布，先不说答案',`A 有 ${votes[0]} 票，B 有 ${votes[1]} 票，C 有 ${votes[2]} 票。先请两边的同学说说理由。`,phone(choice+'-published'),board(key+'-board')],
    ['揭晓答案',`最多成交 ${q.supply} 张。全班 ${votes[0]} 人答对，小禾${pick?'第一次选了 '+choice:'也答对了'}。`,phone(choice+'-teacher'),board(key+'-answer')],
    ['下课，留好下次要讲的题','课堂小结里能把这道题加入讲评题单。课后再用同一道题留作业。',phone(choice+'-summary')]
  ];
  if(pick)shots.push(
    ['小禾写下订正理由',`左边保留第一次选的 ${choice} 和老师的批注，右边改选 A，写清楚为什么。`,desk('student-after','学生端')],
    ['老师核对前后两次作答','这份演示作业开启了订正补分。原来的 0 分还在，通过后补回 1 分。',desk('teacher-after','教师端')]
  );
  return shots;
}

export function replay(getState){
  const dialog=document.createElement('dialog');
  dialog.className='replay';
  dialog.setAttribute('aria-labelledby','shot-title');
  dialog.innerHTML=`<div class="reel">
    <div class="reel-head"><span>实机回放 · 演示数据</span><button type="button" data-close aria-label="关闭回放">${icon('close')}</button></div>
    <div class="frames"></div>
    <div class="caption" aria-live="polite"><h2 id="shot-title"></h2><p></p></div>
    <div class="reel-nav"><button data-prev>${icon('left')}上一步</button><span></span><button data-next></button></div>
  </div>`;
  document.body.append(dialog);
  const el=selector=>dialog.querySelector(selector);
  const stage=el('.frames');
  let list=[], i=0;
  function show(index){
    i=index;
    const [title,note,...devices]=list[i];
    el('h2').textContent=title;
    el('p').textContent=note;
    stage.dataset.layout=devices.map(d=>d.type).join('-');
    stage.innerHTML=devices.map(({file,label,type})=>
      `<button class="device ${type}" aria-label="放大${label}画面" aria-pressed="false"><img alt="${label} · ${title}" src="/assets/brochure/${file}.webp"><span>${label} ${icon('external')}</span></button>`).join('');
    // Show the exact same pixels at reading size below the full page on phones.
    const paper=stage.querySelector('.desk');
    if(paper){
      const area=devices[0].file.endsWith('teacher-after')?'credit':'comment';
      const inset=document.createElement('div');
      inset.className='lens '+area;
      inset.setAttribute('aria-hidden','true');
      inset.style.backgroundImage='url("'+paper.querySelector('img').src+'")';
      paper.append(inset);
    }
    for(const img of stage.querySelectorAll('img')){
      img.addEventListener('error',()=>{
        const btn=img.parentNode;
        if(btn){stage.removeAttribute('data-zoom');btn.innerHTML='画面加载失败，点击重试'}
      },{once:true});
    }
    stage.removeAttribute('data-zoom');
    stage.scrollTo(0,0);
    el('[data-prev]').disabled=!i;
    el('[data-next]').innerHTML=i===list.length-1?'返回演示':('下一步'+icon('right'));
    el('.reel-nav span').textContent=(i+1)+' / '+list.length;
  }
  function zoom(button){
    if(!button.querySelector('img'))return show(i);
    const on=stage.toggleAttribute('data-zoom');
    button.setAttribute('aria-pressed',String(on));
    button.setAttribute('aria-label',(on?'缩小':'放大')+button.querySelector('img').alt);
    stage.scrollTo(on&&button.classList.contains('desk')&&i===9 ? stage.scrollWidth-stage.clientWidth : 0,0);
  }
  const next=()=>i<list.length-1?show(i+1):dialog.close();
  el('[data-prev]').onclick=()=>i&&show(i-1);
  el('[data-next]').onclick=next;
  el('[data-close]').onclick=()=>dialog.close();
  stage.onclick=e=>{const b=e.target.closest('.device');if(b)zoom(b)};
  dialog.addEventListener('cancel',e=>{
    if(stage.hasAttribute('data-zoom')){e.preventDefault();zoom(el('[aria-pressed=true]'))}
  });
  dialog.onkeydown=e=>{
    if(stage.hasAttribute('data-zoom'))return;
    if(e.key==='ArrowLeft'&&i)show(i-1);
    if(e.key==='ArrowRight'&&i<list.length-1)show(i+1);
  };
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  dialog.onclose=()=>{if(!dialog.open)stage.replaceChildren()};
  return function open(at){
    const state=getState();
    list=frames(state);
    el(".reel-head span").textContent="实机回放 · "+state.q.price+" 元 · "+(state.voted?"小禾选 ":"示例选 ")+letters[state.pick];
    const index=at==='paper'?8:at==='review'?9:at==='current'?[0,0,1,state.voted?4:3,4,5,6][state.step]:0;
    show(Math.min(index,list.length-1));
    dialog.showModal();
  };
}
