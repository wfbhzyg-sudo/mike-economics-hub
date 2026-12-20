// Production-only. The teacher workspace continues to import the unbundled app.
// Keep the same module instances for state shared with lazy routes (dialogs,
// draft memory, classroom context, navigation and media), including query tags.
import {build} from 'esbuild';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const root=new URL('../',import.meta.url);
const page=new URL('homework/index.html',root);
const html=await readFile(page,'utf8');
const entry=html.match(/<script type="module" src="(\/homework\/app\.js[^"]*)"/)?.[1];
if(!entry)throw Error('Missing homework module');
const shared=new Set([
 'student-navigation','device-mode','workspace-dialogs','phone-menu','calculator-button',
 'workspace-motion','paper-download','form-feedback','voice-correction','course-scope',
 'view-memory','pdf-reader','closed-book','mistake-data'
]);
const result=await build({
 absWorkingDir:fileURLToPath(root),entryPoints:['homework/app.js'],
 bundle:true,write:false,format:'esm',target:'es2022',minify:true,charset:'utf8',
 plugins:[{name:'workspace-boundaries',setup(ctx){
  ctx.onResolve({filter:/.*/},args=>{
   if(args.kind==='entry-point')return;
   const url=new URL(args.path,'https://workspace.invalid/'+args.importer.slice(fileURLToPath(root).length));
   if(url.origin!=='https://workspace.invalid'||!/^\/(homework|assets)\/[\w./-]+\.js$/.test(url.pathname))throw Error('Unexpected dependency '+args.path);
   if(args.kind==='dynamic-import'||shared.has(url.pathname.split('/').pop().slice(0,-3))){
    return {path:url.pathname+url.search,external:true};
   }
   return {path:fileURLToPath(new URL(url.pathname.slice(1),root)),suffix:url.search};
  });
 }}]
});
const bytes=result.outputFiles[0].contents;
const id=createHash('sha256').update(bytes).digest('hex').slice(0,16);
const path='homework/entry-'+id+'.js';
await writeFile(new URL(path,root),bytes);
// preload-homework discovers the remaining static dependencies of the new entry.
await writeFile(page,html.replace(/<link rel="modulepreload" href="[^"]+"\s*\/?\s*>/g,'').replace(entry,'/'+path));
console.log('Homework entry',path,bytes.length);
