// Serialize exports and reuse only an exact, acknowledged sheet for this mount.
export function hasInk(note){
  return note.pages.some(page=>page.length>0)||note.annotations?.some(a=>a.text?.trim())||Boolean(note.answerText?.trim());
}
export function inkExporter({read,save,send}){
  let last,queue=Promise.resolve();
  return ()=>{
    const task=queue.then(async()=>{
      await save();
      const note=read();
      if(!hasInk(note))throw Error('先写下答案，再保存为 PDF');
      const signature=JSON.stringify([note.pages,note.annotations,note.answerText]);
      if(signature===last?.signature)return {file:last.file,exported:false};
      const response=await send(structuredClone(note));
      const file=response?.file??response;
      if(!file?.id)throw Error('手写 PDF 未保存，请重试');
      last={signature,file};
      return {file,exported:response?.exported!==false};
    });
    queue=task.catch(()=>{});
    return task;
  };
}

export async function prepareCorrectionInk(ink,up,previous){
  if(!ink)return previous;
  ink.checkpoint();
  if(!ink.hasContent())return previous;
  const {file}=await ink.exportPdf();
  if(!up.ids().includes(file.id))up.append(file,previous);
  return file.id;
}
