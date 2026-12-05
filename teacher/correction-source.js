import {removeClosedDialog} from '../homework/workspace-controls.js';
export function attachSourcePages(host,d,hw,refresh){
  for(const [index,part] of (d.correction.parts||[]).entries()){
    const action=document.createElement('button');action.type='button';action.className='tw-button';
    action.textContent='查看原页 / 调整切片 · p.'+part.page;host.append(action);
    action.onclick=()=>{
      const path='correction-desk/'+[d.noteId,d.entryId].map(encodeURIComponent).join('/')+'/paper/'+index;
      const dialog=document.createElement('dialog');dialog.className='cd-source-dialog';
      dialog.innerHTML='<header><strong></strong><button type="button" data-close>关闭</button></header><div data-tools><button type="button" data-switch>选择同次上传的其他原页</button><select aria-label="本次上传原页" hidden></select></div><div class="cd-source-scroll"><div class="cd-source-image"><img alt="上传原页" draggable="false"><i></i></div></div><footer><span role="status">拖动框选题号与完整作答</span><button data-save disabled>保存切片</button></footer>';
      dialog.querySelector('strong').textContent=d.name+' · 第 '+d.number+' 题 · 原第 '+part.page+' 页';
      const img=dialog.querySelector('img'),mark=dialog.querySelector('i'),save=dialog.querySelector('[data-save]'),msg=dialog.querySelector('[role=status]');
      let sourcePath=path,box=part.box.slice(),start=null,busy=false;
      const match=document.createElement('button');match.type='button';match.textContent=d.correction.missingSource?'恢复本题切片':'标记原件缺少本题';
      dialog.querySelector('[data-tools]').append(match);
      match.onclick=async()=>{
        if(busy)return;busy=true;match.disabled=true;save.disabled=true;
        try{await hw(path.split('/paper/')[0]+'/paper-match',{method:'PUT',body:{missing:!d.correction.missingSource,previousMissing:Boolean(d.correction.missingSource),previousParts:d.correction.parts}});dialog.close();refresh();}
        catch(e){msg.textContent=e.message;match.disabled=false;}finally{busy=false;}
      };
      const switcher=dialog.querySelector('[data-switch]'),select=dialog.querySelector('select');
      switcher.onclick=async()=>{
        switcher.disabled=true;
        try{
          const {pages}=await hw(path.split('/paper/')[0]+'/paper-sources'),ids=[...new Set(pages.map(p=>p.fileId))];
          for(const p of pages){
            const option=new Option('原件 '+(ids.indexOf(p.fileId)+1)+' · 第 '+p.page+' 页',path+'?source='+encodeURIComponent(p.fileId)+'&page='+p.page);
            option.selected=p.fileId===part.fileId&&p.page===part.page;select.add(option);
          }
          select.hidden=false;switcher.hidden=true;
        }catch(e){msg.textContent=e.message;switcher.disabled=false;}
      };
      select.onchange=()=>{sourcePath=select.value;save.disabled=true;start=null;box=[0,0,0,0];draw();img.src='/api/homework/'+sourcePath;};
      const draw=()=>Object.assign(mark.style,{left:100*box[0]+'%',top:100*box[1]+'%',width:100*box[2]+'%',height:100*box[3]+'%'});
      const point=e=>{const rect=img.getBoundingClientRect();return [(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height].map(v=>Math.max(0,Math.min(1,v)));};
      img.onpointerdown=e=>{if(busy||!img.naturalWidth)return;start=point(e);img.setPointerCapture(e.pointerId);};
      img.onpointermove=e=>{if(!start)return;const [x,y]=point(e);box=[Math.min(start[0],x),Math.min(start[1],y),Math.abs(start[0]-x),Math.abs(start[1]-y)];draw();save.disabled=box[2]<.025||box[3]<.025;};
      img.onpointercancel=img.onpointerup=()=>{start=null;};img.onerror=()=>{msg.textContent='原页载入失败，请重新打开';save.disabled=true;};img.src='/api/homework/'+path;
      save.onclick=async()=>{busy=true;save.disabled=true;try{await hw(sourcePath,{method:'PUT',body:{previous:part.box,previousParts:d.correction.parts,box}});dialog.close();refresh();}catch(e){msg.textContent=e.message;save.disabled=false;}finally{busy=false;}};
      dialog.querySelector('[data-close]').onclick=()=>{if(!busy)dialog.close();};dialog.oncancel=e=>{if(busy)e.preventDefault();};
      dialog.onclose=()=>{removeClosedDialog(dialog);if(action.isConnected)action.focus();};
      document.body.append(dialog);dialog.showModal();draw();
    };
  }
}
