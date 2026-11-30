// The public endpoint remains available for local workers. Only the configured
// cloud worker may use this project's exact private Portal hostname over HTTP;
// Railway encrypts that transport, and the normal worker credential is retained.
export function workerOrigin(config) {
  const internal=config.mode==='cloud'&&config.internalOrigin;
  const origin=new URL(internal||config.origin);
  if(origin.username||origin.password||origin.search||origin.hash||origin.pathname!=='/')
    throw new Error('任务服务器地址必须是完整的服务源地址');
  if(internal){
    if(origin.protocol!=='http:'||origin.hostname!=='mike-portal-homework.railway.internal')
      throw new Error('云端任务内网地址必须指向指定门户');
  }else if(origin.protocol!=='https:'&&!(origin.protocol==='http:'&&['127.0.0.1','localhost','[::1]'].includes(origin.hostname)))
    throw new Error('任务服务器必须使用 HTTPS');
  return origin;
}
