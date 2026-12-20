import {afterWorkspaceExit} from './workspace-dialogs.js';
import {mountPDFReader} from './pdf-reader.js';

// One preview, PDF registry and per-user upload queue per workspace instance.
export function createAssignmentFiles({state,api,post,put,h,icon,toast,$,$$}){
const pdfTasks = new Map();
function clearPDFs(root,detachedOnly=false) {
  for (const [el, task] of pdfTasks) {
    if (!el.isConnected || (!detachedOnly && (!root || root.contains(el)))) {
      Promise.resolve(task.destroy()).catch(() => {});
      pdfTasks.delete(el);
    }
  }
}
async function metadata(ids) {
  if (!Array.isArray(ids) || !ids.length) return;
  const cache=state.files, missing=[...new Set(ids)].filter(id=>!cache.has(id));
  for(let i=0;i<missing.length;i+=20){
    const batch=missing.slice(i,i+20);
    const files=batch.length===1 ? [(await api('files/'+encodeURIComponent(batch[0])+'?meta=1')).file]
      : (await post('files/metadata',{ids:batch})).files;
    for(const file of files)cache.set(file.id,file);
  }
}
let previewGallery=null,previewVersion=0,previewTrigger=null;
function resetPreview(){
  previewVersion++;previewGallery?.destroy();previewGallery=null;
  const dialog=$("#preview");clearPDFs(dialog);dialog.classList.remove('attachment-dialog');
  const content=$('.preview-content',dialog);content.classList.remove('review-studio','attachment-preview');content.replaceChildren();
}
async function preview(id,ids=[id],trigger=null) {
  const files=[...new Set(ids)].map(id=>state.files.get(id)).filter(Boolean);
  if(!files.length)return;
  const dialog=$("#preview");resetPreview();const version=previewVersion;
  previewTrigger=trigger;trigger?.focus({preventScroll:true});dialog.classList.add('attachment-dialog');
  const content=$('.preview-content',dialog);content.classList.add('review-studio','attachment-preview');
  content.innerHTML='<p class="attachment-loading" role="status">正在打开文件预览…</p>';
  if(!dialog.open)dialog.showModal();
  try{
    const {mountReviewGallery}=await import('./review-gallery.js');
    if(version!==previewVersion||!dialog.open)return;
    content.innerHTML='<div class="rv-gallery"></div>';
    previewGallery=mountReviewGallery($('.rv-gallery',content),{files,initialFileId:id,label:'文件预览',fullscreen:false,storageKey:'attachment-preview:'+state.user.id+':'+files.map(f=>f.id).join(',')});
  }catch{if(version===previewVersion&&dialog.open)content.innerHTML='<p class="attachment-loading" role="alert">暂时无法打开预览。请关闭后重试，已上传文件仍保留。</p>';}
}
$("#preview").addEventListener("close", () => {
  const dialog=$("#preview");
  if(dialog.open)return;
  const closedVersion=++previewVersion;
  if(previewTrigger?.isConnected&&!document.querySelector('dialog:modal'))previewTrigger.focus({preventScroll:true});
  previewTrigger=null;
  afterWorkspaceExit(dialog,()=>{if(!dialog.open&&closedVersion===previewVersion)resetPreview();});
});
$("#preview .close").onclick = () => $("#preview").close();
$("#preview").addEventListener("click", (e) => {
  if (e.target === $("#preview")) $("#preview").close();
});
function fileMarkup(ids, editable = false, compact = false) {
  return ids
    .map((id, i) => {
      const f = state.files.get(id);
      if (!f) return "";
      return `<div class="file"><button type="button" class="icon-btn" data-preview="${id}" aria-label="预览 ${h(f.name)}">${f.mime === "application/pdf" ? '<span class="file-thumb">PDF</span>' : `<img class="file-thumb" src="/api/homework/files/${id}" alt="" loading="lazy">`}</button><div><button type="button" class="text-button file-name" data-preview="${id}">${h(f.name)}</button><div class="hint">${f.pages} 页 · ${((f.originalSize||f.size) / 1024 / 1024).toFixed(1)} MB</div>${!editable?`<details class="action-disclosure"><summary>题纸下载</summary><a class="download-link" href="/api/homework/files/${id}?download=1" download>下载原件</a></details>`:""}</div>${editable ? `${compact?'<details class="file-tools-menu"><summary>页面操作</summary>':''}<div class="file-tools">${f.mime.startsWith("image/") ? `<button type="button" class="icon-btn" data-rotate="${i}" aria-label="顺时针旋转 ${h(f.name)}">${icon("rotate")}${compact?"旋转":""}</button>` : ""}<button type="button" class="icon-btn" data-up="${i}" aria-label="上移 ${h(f.name)}" ${i === 0 ? "disabled" : ""}>${icon("up")}${compact?"上移":""}</button><button type="button" class="icon-btn" data-remove="${i}" aria-label="移除 ${h(f.name)}">${icon("close")}${compact?"移除":""}</button></div>${compact?"</details>":""}` : ""}</div>`;
    })
    .join("");
}
function bindPreviews(root = document, pdfRoot = root) {
  $$("[data-preview]", root).forEach(
    (b) => (b.onclick = () => {
      const group=b.closest('.file-list');
      preview(b.dataset.preview,group?$$('[data-preview]',group).map(el=>el.dataset.preview):[b.dataset.preview],b);
    }),
  );
  renderPDFs(pdfRoot);
}
const uploadQueues = new Map();
window.addEventListener("beforeunload",e=>{if([...uploadQueues.values()].some(q=>q.busy||q.pending.length)){e.preventDefault();e.returnValue="";}});
function uploadWidget(root, purpose, initial = [], onChange = () => {}, context=location.hash) {
  const key=[state.user.id,context,root.id,purpose].join(':');
  const queue=uploadQueues.get(key)||{ids:[...initial],pending:[],busy:false};
  const ids=queue.ids;
  root.dataset.purpose=purpose;
  root.innerHTML = `${purpose==='submission'?`<div class="capture-actions" role="group" aria-label="添加作答照片或文件"><label class="capture-button">${icon('camera')}<span>拍照添加</span><input type="file" class="camera-input" accept="image/*" capture="environment" aria-label="拍照添加作业"></label></div>`:''}<div class="file-list"></div>${['answer','question'].includes(purpose)?'<div class="answer-inline-preview"></div>':''}<label class="upload"><span class="upload-icon" aria-hidden="true">${icon('up')}</span><strong>${purpose==='submission'?'从相册或文件添加':'点击上传，或将文件拖到这里'}</strong><small class="muted">JPG / PNG / WebP / PDF · 单文件 20 MB</small><input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" multiple aria-label="上传${purpose==='answer'?'参考答案':purpose==='question'?'题目':'作业'}"></label><progress value="0" max="100" hidden aria-label="文件上传进度"></progress><p class="hint upload-status" role="status">最多 20 页，合计 50 MB。HEIC 请先转为 JPG。</p><div class="upload-recovery" hidden></div><div class="upload-undo" hidden></div>`;
  const list=$('.file-list',root),status=$('.upload-status',root),progress=$('progress',root),input=$('.upload input',root),camera=$('.camera-input',root),zone=$('.upload',root),recovery=$('.upload-recovery',root),undo=$('.upload-undo',root);
  const notify=()=>queue.notify?.();
  function draw(){
    root.classList.toggle('has-files',ids.length>0);
    list.innerHTML=fileMarkup(ids,true,true);
    if(['answer','question'].includes(purpose)){const f=state.files.get(ids[0]);$('.answer-inline-preview',root).innerHTML=!f?'':f.mime==='application/pdf'?`<div class="pdf-preview" data-pdf="${f.id}"></div>`:`<img class="original-preview" src="/api/homework/files/${f.id}" alt="${purpose==='question'?'学生题纸':'参考答案'}预览">`;}
    const pages=ids.reduce((n,id)=>n+(state.files.get(id)?.pages||0),0);
    status.textContent=queue.message||(pages?`已添加 ${pages} 页 · 最多 20 页`:'最多 20 页，合计 50 MB。HEIC 请先转为 JPG。');
    root.setAttribute('aria-busy',String(queue.busy));
    undo.hidden=!queue.removed;undo.innerHTML=queue.removed?'<span>已从本次作答移除</span><button type="button" class="text-button">撤销</button>':'';
    if(queue.removed){$('button',undo).disabled=queue.busy;$('button',undo).onclick=()=>{if(queue.busy)return;ids.splice(queue.removed.index,0,queue.removed.id);queue.removed=null;queue.message='';draw();notify();};}
    input.disabled=queue.busy;if(camera)camera.disabled=queue.busy;progress.hidden=!queue.busy;
    $$('.file-tools button',list).forEach(b=>{if(queue.busy)b.disabled=true;});
    recovery.hidden=!queue.pending.length||queue.busy;
    recovery.innerHTML=queue.pending.length?`<p>还有 ${queue.pending.length} 个文件未添加。已成功添加的页面会保留。</p>${queue.pending.map((item,i)=>`<div class="pending-upload"><span>${h(item.file.name)}${item.error?`<small>${h(item.error)}</small>`:''}</span><button type="button" class="text-button" data-dismiss="${i}" aria-label="不添加 ${h(item.file.name)}">不添加</button></div>`).join('')}<button type="button" class="secondary retry-upload">重试未完成文件</button><p class="hint">文件暂存在此页面，刷新前请重试或选择不添加。</p>`:'';
    $$('.pending-upload button',recovery).forEach(b=>b.onclick=()=>{if(queue.busy)return;queue.pending.splice(Number(b.dataset.dismiss),1);queue.message='';if(!queue.pending.length)uploadQueues.delete(key);draw();notify();});
    $('.retry-upload',recovery)?.addEventListener('click',()=>upload([]));
    bindPreviews(list,root);
    $$('[data-rotate]',list).forEach(b=>b.onclick=async()=>{if(queue.busy)return;queue.busy=true;uploadQueues.set(key,queue);draw();notify();try{const i=Number(b.dataset.rotate),{file}=await post('files/'+ids[i]+'/rotate');state.files.set(file.id,file);ids[i]=file.id;}catch(e){toast(e.message);}finally{queue.busy=false;if(!queue.pending.length)uploadQueues.delete(key);queue.draw?.();notify();}});
    $$('[data-remove]',list).forEach(b=>b.onclick=()=>{if(queue.busy)return;const index=Number(b.dataset.remove);queue.removed={id:ids[index],index};ids.splice(index,1);queue.message='';draw();notify();});
    $$('[data-up]',list).forEach(b=>b.onclick=()=>{if(queue.busy)return;const i=Number(b.dataset.up);[ids[i-1],ids[i]]=[ids[i],ids[i-1]];draw();notify();});
  }
  async function upload(selected){
    if(queue.busy)return;
    if(selected.length)queue.removed=null;queue.pending.push(...selected.map(file=>({file})));if(!queue.pending.length)return;
    uploadQueues.set(key,queue);queue.busy=true;queue.draw?.();notify();
    try{
      while(queue.pending.length){
        const item=queue.pending[0],file=item.file;
        try{
          if(!['image/jpeg','image/png','image/webp','application/pdf'].includes(file.type)&&!(!file.type&&/\.(jpe?g|png|webp|pdf)$/i.test(file.name)))throw Error('此格式暂不支持，请选择 JPG、PNG、WebP 或 PDF；HEIC 请先转为 JPG。');
          if(ids.length>=20)throw Error('最多添加 20 个附件，请先移除多余附件。');
          if(file.size>20*1024*1024)throw Error('超过 20 MB，请压缩后重新选择。');
          if(ids.reduce((n,x)=>n+(state.files.get(x)?.originalSize||state.files.get(x)?.size||0),0)+file.size>50*1024*1024)throw Error('附件合计超过 50 MB，请先移除多余附件。');
          queue.message='正在上传 '+file.name;queue.progress=0;queue.draw?.();
          const uploaded=item.uploaded||await new Promise((resolve,reject)=>{
            const xhr=new XMLHttpRequest();xhr.open('POST',`/api/homework/files?purpose=${purpose}&name=${encodeURIComponent(file.name)}`);xhr.setRequestHeader('X-CSRF-Token',state.csrf);
            xhr.upload.onprogress=e=>{if(e.lengthComputable){queue.progress=e.loaded/e.total*100;queue.progressChanged?.();}};
            xhr.onload=()=>{let result;try{result=JSON.parse(xhr.responseText);}catch{return reject(Error('上传响应不完整，请重试。'));}xhr.status>=200&&xhr.status<300?resolve(result.file):reject(Error(result.error||'上传失败，请重试。'));};
            xhr.onerror=()=>reject(Error('网络中断，请联网后重试。'));xhr.timeout=180000;xhr.ontimeout=()=>reject(Error('上传超时，请重试。'));xhr.send(file);
          });
          item.uploaded=uploaded;state.files.set(uploaded.id,uploaded);
          if(ids.reduce((n,x)=>n+(state.files.get(x)?.pages||0),0)+uploaded.pages>20)throw Error('附件合计超过 20 页，请先移除多余页面。');
          ids.push(uploaded.id);queue.pending.shift();queue.draw?.();notify();
        }catch(e){item.error=e.message;throw e;}
      }
      queue.message='';
    }catch(e){queue.message=e.message;}
    finally{queue.busy=false;if(!queue.pending.length)uploadQueues.delete(key);input.value='';if(camera)camera.value='';queue.draw?.();notify();}
  }
  queue.draw=()=>{draw();progress.value=queue.progress||0;};
  queue.progressChanged=()=>{progress.value=queue.progress||0;};queue.notify=()=>onChange(ids);
  for(const picker of [input,camera])if(picker)picker.onchange=()=>upload([...picker.files]);
  zone.ondragover=e=>{e.preventDefault();zone.classList.add('dragging');};zone.ondragleave=()=>zone.classList.remove('dragging');zone.ondrop=e=>{e.preventDefault();zone.classList.remove('dragging');upload([...e.dataTransfer.files]);};
  queue.draw();
  return {refresh:draw,append(file,replaceId){if(queue.busy)throw Error('请等待当前上传完成');const previous=ids.indexOf(replaceId);if(previous<0&&ids.length>=20||ids.reduce((n,id,i)=>n+(i===previous?0:state.files.get(id)?.pages||1),0)+file.pages>20)throw Error('作答附件最多 20 页');state.files.set(file.id,file);if(previous<0)ids.push(file.id);else ids[previous]=file.id;draw();notify();},replaceIds(next){if(queue.busy||queue.pending.length)throw Error("请先处理上传队列");ids.splice(0,ids.length,...next);draw();notify();},ids:()=>ids,busy:()=>queue.busy,pending:()=>queue.pending.length,discardQueue:()=>{if(queue.busy)throw Error('请等待附件处理完成后再切换版本。');queue.pending=[];uploadQueues.delete(key);}};
}
function renderPDFs(root = document) {
 clearPDFs(null,true);
 for(const el of $$('.pdf-preview:not([data-loading])',root)){
  el.dataset.loading='true';const fileId=el.dataset.pdf;
  const reader=mountPDFReader(el,{fileId,hasPaperImage:Boolean(state.files.get(fileId)?.paperPreview),title:el.dataset.title||state.files.get(fileId)?.name||'PDF',storageKey:`hw-reading:${state.user?.id}:${fileId}`,initialPage:el.dataset.page?Number(el.dataset.page):null,loadPosition:()=>api('files/'+fileId+'/reading').then(x=>x.position),savePosition:position=>put('files/'+fileId+'/reading',position)});
  pdfTasks.set(el,reader);
 }
}

return {metadata,clearPDFs,resetPreview,fileMarkup,bindPreviews,uploadWidget,renderPDFs,pdfTasks};
}
