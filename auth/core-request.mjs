import {request as httpRequest} from 'node:http';
import {Readable} from 'node:stream';

// Core compares Origin to Host. Native fetch replaces Host with the private
// destination, so use HTTP transport for this one trusted Railway endpoint.
// Public HTTPS keeps the existing fetch and certificate verification behavior.
export function createCoreRequest({request=httpRequest,fetchRequest=(...args)=>fetch(...args)}={}) {
  return async function coreRequest(input,options={}) {
    const url=new URL(input);
    if(url.protocol!=='http:'||url.hostname!=='econquest.railway.internal')return fetchRequest(input,options);
    if(url.username||url.password||options.redirect!=='manual')throw Error('Invalid private Core request');
    return new Promise((resolve,reject)=>{
      const req=request(url,{method:options.method,headers:options.headers,signal:options.signal},res=>{
        const headers=new Headers();
        for(let i=0;i<res.rawHeaders.length;i+=2)headers.append(res.rawHeaders[i],res.rawHeaders[i+1]);
        const abort=()=>res.destroy(options.signal.reason);
        options.signal?.addEventListener('abort',abort,{once:true});
        res.once('close',()=>options.signal?.removeEventListener('abort',abort));
        const noBody=options.method==='HEAD'||[204,205,304].includes(res.statusCode);
        if(noBody)res.resume();
        resolve(new Response(noBody?null:Readable.toWeb(res),{status:res.statusCode,headers}));
      });
      req.once('error',reject);
      // DELETE does not automatically frame a body in Node's HTTP client.
      if(options.body!=null && !req.hasHeader('transfer-encoding')){
        req.setHeader('Content-Length',Buffer.byteLength(options.body));
      }
      req.end(options.body);
    });
  };
}
export const coreRequest=createCoreRequest();
