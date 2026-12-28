// Production-only student graph. Teacher pages still import native workspace modules.
import {build} from 'esbuild';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const root=new URL('../',import.meta.url), cwd=fileURLToPath(root);
const page=new URL('homework/index.html',root);
const html=await readFile(page,'utf8');
const entry=html.match(/<script type="module" src="(\/homework\/app\.js[^"]*)"/)?.[1];
if(!entry)throw Error('Missing homework module');
const main='homework/app.js';
const lazy=new Set();
let common='';
const compile=()=>build({
 absWorkingDir:cwd,entryPoints:[main],outdir:'homework',chunkNames:'part-[hash]',
 bundle:true,splitting:true,metafile:true,write:false,format:'esm',target:'es2022',minify:true,legalComments:'none',sourcemap:false,drop:['debugger'],charset:'utf8',
 plugins:[{name:'workspace-boundaries',setup(ctx){
  ctx.onResolve({filter:/.*/},args=>{
   if(args.kind==='entry-point')return;
   const url=new URL(args.path,'https://workspace.invalid/'+args.importer.slice(cwd.length));
   if(url.origin!=='https://workspace.invalid'||!/^\/(homework|assets|teacher)\/[\w./-]+\.js$/.test(url.pathname))throw Error('Unexpected dependency '+args.path);
   // Keep role-protected teacher modules and course diagrams outside the student build.
   if(!url.pathname.startsWith('/homework/')||/diagrams.*\.js$/.test(url.pathname)){
    return {path:url.pathname+url.search,external:true};
   }
   if(/lesson-focus\.js$/.test(url.pathname))throw Error('Server-only course content');
   return {path:fileURLToPath(new URL(url.pathname.slice(1),root))};
  });
  ctx.onLoad({filter:/\.js$/},async ({path})=>{
   if(lazy.has(path))return {contents:common+await readFile(path,'utf8')};
  });
 }}]
});

// The student shell is already running before any route opens. Mark its static
// dependencies as shared by all lazy roots so splitting does not fragment the
// initial graph into dozens of tiny chunks. Include no lazy code in this prefix.
const {metafile:{inputs}}=await compile();
const direct=file=>inputs[file].imports.filter(i=>!i.external&&i.kind==='import-statement');
const eager=new Set([main]);
for(const path of eager)for(const dep of direct(path))eager.add(dep.path);
for(const {imports} of Object.values(inputs))for(const dep of imports){
 if(!dep.external&&dep.kind==='dynamic-import'&&!eager.has(dep.path))lazy.add(cwd+dep.path);
}
common=direct(main).map(i=>'import "/'+i.path+'";\n').join('');
const result=await compile();
const pathOf=file=>file.path.slice(cwd.length);
const bytes=result.outputFiles.find(file=>pathOf(file)===main).contents;
const path='homework/entry-'+createHash('sha256').update(bytes).digest('hex').slice(0,16)+'.js';
for(const file of result.outputFiles){
 const name=pathOf(file);
 if(name===main)continue;
 if(!/^homework\/part-[A-Z0-9]{8}\.js$/.test(name))throw Error('Unexpected output '+name);
 await writeFile(file.path,file.contents);
}
await writeFile(new URL(path,root),bytes);
// Hash routes are invisible to the server. Give the authenticated student
// bootstrap just the missing static chunks for each answer screen. Dynamic
// children (course diagrams, readers, exports) stay behind their own actions.
const {outputs}=result.metafile;
function staticGraph(start){
 const seen=new Set([start]);
 for(const file of seen)for(const dep of outputs[file].imports){
  if(dep.kind==='import-statement'&&!dep.external)seen.add(dep.path);
 }
 return seen;
}
const shell=staticGraph(main);
function hint(route,source){
 const file=Object.keys(outputs).find(key=>outputs[key].entryPoint==='homework/'+source+'.js');
 if(!file)throw Error('No answer route: '+source);
 const parts=[...staticGraph(file)].filter(name=>!shell.has(name));
 if(parts.some(name=>!/^homework\/part-[A-Z0-9]{8}\.js$/.test(name)))throw Error('Invalid answer hint');
 return '<meta name="answer-'+route+'" content="'+parts.map(name=>'/'+name).join(' ')+'">';
}
const hints=hint('mock','self-practice')+hint('mcq','language-mcq');
await writeFile(page,html.replace('<!--homework-identity-->',hints+'<!--homework-identity-->').replace(/<link rel="modulepreload" href="[^"]+"\s*\/?\s*>/g,'').replace(entry,'/'+path));
console.log('Homework entry',path,bytes.length,'chunks',result.outputFiles.length-1);
