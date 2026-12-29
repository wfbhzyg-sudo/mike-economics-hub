import {readFile} from 'node:fs/promises'

// Serve the single, fixed CC0 recording only when requested. iOS probes
// bytes 0–1 before starting playback. No session or school data in this cache.
let recording
export async function soundtrack(req,res){
 if(!recording)recording=readFile(new URL('../dist/bwv846.mp3',import.meta.url)).catch(e=>{recording=null;throw e})
 const bytes=await recording,n=bytes.length
 const range=/^bytes=(\d*)-(\d*)$/i.exec(req.headers.range||'')
 let start=0,end=n-1
 res.setHeader('Content-Type','audio/mpeg')
 res.setHeader('Accept-Ranges','bytes')
 res.setHeader('Cache-Control','private, max-age=86400')
 if(range){
  start=range[1]?Number(range[1]):Math.max(0,n-Number(range[2]))
  if(range[1]&&range[2])end=Math.min(end,Number(range[2]))
  if(start>end){
   res.writeHead(416,{'Content-Range':'bytes */'+n})
   return res.end()
  }
  res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+n)
 }
 res.writeHead(range?206:200,{'Content-Length':end-start+1})
 res.end(req.method==='HEAD'?undefined:bytes.subarray(start,end+1))
}
