export async function downloadAnswerPaper(path,title,selection,csrf) {
  const options=selection ? {method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},body:JSON.stringify(selection)} : {};
  const response=await fetch('/api/homework/'+path,{...options,credentials:'same-origin',cache:'no-store'});
  if(!response.ok) {
    const message=await response.json().catch(()=>({}));
    throw Error(message.error || '下载失败，请重试');
  }
  const url=URL.createObjectURL(await response.blob());
  const a=document.createElement('a');
  a.href=url;a.download=(title || '试卷').replace(/[\\/:*?"<>|]/g,'-')+'-含答案.pdf';
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
