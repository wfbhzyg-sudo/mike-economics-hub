// Run on the image's copy only. Fingerprint each native module and its transitive
// dependencies, including lazy routes. A changed child also invalidates its parents.
import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {posix} from 'node:path';
const root=new URL('../',import.meta.url);
const files=new Map();
const hash=value=>createHash('sha256').update(value).digest('hex').slice(0,16);
const references=/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?|(?:src|href)=)['"]((?:\.{1,2}\/|\/)[\w./-]+\.js)(?:\?[^'"]*)?(?=['"])/g;
const resolve=(file,ref)=>posix.resolve('/',posix.dirname(file),ref).slice(1);
async function visit(file){
 if(files.has(file))return;
 const text=await readFile(new URL(file,root),'utf8');
 const deps=new Set();
 files.set(file,{text,deps,id:hash(text)});
 for(const [,ref] of text.matchAll(references)){
  const dep=resolve(file,ref);
  if(!/^(?:teacher|homework)\/[\w.-]+\.js$/.test(dep))continue;
  if(/lesson-focus\.js$/.test(dep))throw Error('Server-only dependency '+dep);
  deps.add(dep);
  await visit(dep);
 }
}
await visit('teacher/index.html');
await visit('homework/index.html');
for(const [name,file] of files){
 const graph=new Set([name]);
 for(const path of graph)for(const dep of files.get(path).deps)graph.add(dep);
 file.version=hash([...graph].sort().map(path=>path+':'+files.get(path).id).join('\n'));
}
// Node also imports the original modules. Never introduce browser query strings
// into that graph (a second subject catalogue would split the server registry).
await mkdir(new URL('.workspace-client/',root),{recursive:true});
for(const [name,file] of files){
 if(/diagrams.*\.js$/.test(name))continue;
 const updated=file.text.replace(references,(match,ref)=>{
  const dep=files.get(resolve(name,ref));
  return dep?match.split('?')[0]+'?v='+dep.version:match;
 });
 if(updated===file.text)continue;
 const target=name.endsWith('.js')?'.workspace-client/'+name.replace('/','-'):name;
 await writeFile(new URL(target,root),updated);
}
