// Production image build step: dynamically discover, minify, strip comments,
// and mangle identifiers across all root, public, and workspace CSS/JS assets
// (including any future files added later) without generating any sourcemaps.
import {transform} from 'esbuild';
import {readdir,readFile,rm,stat,writeFile} from 'node:fs/promises';
import {extname,join,relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));

async function collectDirFiles(dir,exts,out=[]){
 const entries=await readdir(dir,{withFileTypes:true});
 for(const entry of entries){
  const full=join(dir,entry.name);
  const rel=relative(root,full).replaceAll('\\','/');
  if(entry.isDirectory()){
   if(rel==='assets/pdfjs')continue;
   await collectDirFiles(full,exts,out);
  }else if(entry.isFile()){
   if(entry.name.endsWith('.map')){
    await rm(full,{force:true});
    continue;
   }
   if(entry.name.endsWith('.min.js')||entry.name.endsWith('.min.css'))continue;
   const ext=extname(entry.name);
   if(exts.has(ext))out.push(full);
  }
 }
 return out;
}

const targets=[];

// 1. Dynamically discover all browser .js and .css files in repo root
//    (Node server entries use .mjs and stay untouched).
for(const entry of await readdir(root,{withFileTypes:true})){
 if(!entry.isFile())continue;
 if(entry.name.endsWith('.map')){
  await rm(join(root,entry.name),{force:true});
  continue;
 }
 if(entry.name.endsWith('.min.js')||entry.name.endsWith('.min.css'))continue;
 const ext=extname(entry.name);
 if(ext==='.js'||ext==='.css')targets.push(join(root,entry.name));
}

// 2. Dynamically discover all .js and .css in public asset directories
for(const d of ['assets','demo']){
 const full=join(root,d);
 const info=await stat(full).catch(()=>null);
 if(info?.isDirectory())await collectDirFiles(full,new Set(['.js','.css']),targets);
}

// 3. Dynamically discover all .css in homework/ and teacher/
//    (workspace .js is compiled separately into .workspace-client/ so Node native imports stay intact)
for(const d of ['homework','teacher']){
 const full=join(root,d);
 const info=await stat(full).catch(()=>null);
 if(info?.isDirectory())await collectDirFiles(full,new Set(['.css']),targets);
}

let minifiedCount=0;
for(const file of targets){
 const ext=extname(file);
 const source=await readFile(file,'utf8');
 const {code}=await transform(source,{
  loader:ext==='.css'?'css':'js',
  target:'es2022',
  minify:true,
  legalComments:'none',
  sourcemap:false,
  ...(ext==='.js'?{drop:['debugger']}:{}),
  charset:'utf8',
 });
 await writeFile(file,code);
 minifiedCount++;
}
console.log('Minified public/shell/style assets:',minifiedCount);
