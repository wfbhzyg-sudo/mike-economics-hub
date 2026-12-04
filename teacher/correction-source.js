export function attachSourcePages(host,d,hw,refresh){
  for(const [index,part] of (d.correction.parts||[]).entries()){
    const action=document.createElement('button');action.type='button';action.className='tw-button';
    action.textContent='查看原页 / 调整切片 · p.'+part.page;host.append(action);
    action.onclick=()=>{
      const path='correction-desk/'+[d.noteId,d.entryId].map(encodeURIComponent).join('/')+'/paper/'+index;
      const dialog=document.createElement('dialog');dialog.className='cd-source-dialog';
      dialog.innerHTML='<header><strong></strong><button type="button" data-close>关闭</button></header><div class="cd-source-scroll"><div class="cd-source-image"><img alt="上传原页" draggable="false"><i></i></div></div><footer><span role="status">拖动框选题号与完整作答</span><button data-save disabled>保存切片</button></footer>';
      dialog.querySelector('strong').textContent=d.name+' · 第 '+d.number+' 题 · 原第 '+part.page+' 页';
      const img=dialog.querySelector('img'),mark=dialog.querySelector('i'),save=dialog.querySelector('[data-save]'),msg=dialog.querySelector('[role=status]');
      let box=part.box.slice(),start=null,busy=false;const draw=()=>Object.assign(mark.style,{left:100*box[0]+'%',top:100*box[1]+'%',width:100*box[2]+'%',height:100*box[3]+'%'});
      const point=e=>{const rect=img.getBoundingClientRect();return [(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height].map(v=>Math.max(0,Math.min(1,v)));};
      img.onpointerdown=e=>{if(busy||!img.naturalWidth)return;start=point(e);img.setPointerCapture(e.pointerId);};
      img.onpointermove=e=>{if(!start)return;const [x,y]=point(e);box=[Math.min(start[0],x),Math.min(start[1],y),Math.abs(start[0]-x),Math.abs(start[1]-y)];draw();save.disabled=box[2]<.025||box[3]<.025;};
      img.onpointercancel=img.onpointerup=()=>{start=null;};img.onerror=()=>{msg.textContent='原页载入失败，请重新打开';save.disabled=true;};img.src='/api/homework/'+path;
      save.onclick=async()=>{busy=true;save.disabled=true;try{await hw(path,{method:'PUT',body:{previous:part.box,box}});dialog.close();refresh();}catch(e){msg.textContent=e.message;save.disabled=false;}finally{busy=false;}};
      dialog.querySelector('[data-close]').onclick=()=>{if(!busy)dialog.close();};dialog.oncancel=e=>{if(busy)e.preventDefault();};
      dialog.onclose=()=>{dialog.remove();if(action.isConnected)action.focus();};
      document.body.append(dialog);dialog.showModal();draw();
    };
  }
}
