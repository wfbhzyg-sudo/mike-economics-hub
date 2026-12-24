// Run on the image's copy only. Fingerprint each native module and its transitive
// dependencies, including lazy routes, and compile every client-served workspace
// module through esbuild minification & identifier mangling into .workspace-client/.
import {transform} from 'esbuild';
import {createHash} from 'node:crypto';
import {mkdir,readdir,readFile,writeFile} from 'node:fs/promises';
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
  if(/lesson-focus\.(?:m?js)$/.test(dep))throw Error('Server-only dependency '+dep);
  deps.add(dep);
  await visit(dep);
 }
}

await visit('teacher/index.html');
await visit('homework/index.html');
for(const area of ['homework','teacher']){
 for(const entry of await readdir(new URL(area+'/',root))){
  if(entry.endsWith('.js')&&!/^(?:entry-[a-f0-9]{16}|part-[A-Z0-9]{8})\.js$/.test(entry)){
   await visit(area+'/'+entry);
  }
 }
}

for(const [name,file] of files){
 const graph=new Set([name]);
 for(const path of graph)for(const dep of files.get(path).deps)graph.add(dep);
 file.version=hash([...graph].sort().map(path=>path+':'+files.get(path).id).join('\n'));
}

// Node also imports the original modules. Never introduce browser query strings
// or minification into disk homework/*.js (keeps server catalogue native).
await mkdir(new URL('.workspace-client/',root),{recursive:true});
for(const [name,file] of files){
 const isDiagram=/diagrams.*\.js$/.test(name);
 const updated=isDiagram?file.text:file.text.replace(references,(match,ref)=>{
  const dep=files.get(resolve(name,ref));
  return dep?match.split('?')[0]+'?v='+dep.version:match;
 });
 if(name.endsWith('.js')){
  const {code}=await transform(updated,{
   loader:'js',
   format:'esm',
   target:'es2022',
   minify:true,
   legalComments:'none',
   sourcemap:false,
   drop:['debugger'],
   charset:'utf8',
  });
  await writeFile(new URL('.workspace-client/'+name.replace('/','-'),root),code);
 }else if(updated!==file.text){
  await writeFile(new URL(name,root),updated);
 }
}
