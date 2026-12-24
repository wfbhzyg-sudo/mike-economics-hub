// Production image build step: minify, strip comments, and mangle identifiers
// across all public/shell JS and CSS assets without generating any sourcemaps.
import {transform} from 'esbuild';
import {readdir,readFile,rm,stat,writeFile} from 'node:fs/promises';
import {extname,join,relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));

const ROOT_FILES=[
 'companion.js','companion.css',
 'apps.js','hub.js','motion.js','login.js','portal-nav.js',
 'artwork.css','hub.css','premium.css','mobile.css','courses.css','floating.css','login.css',
];

const DIRS=['assets','demo'];

async function collectFiles(dir,out=[]){
 const entries=await readdir(dir,{withFileTypes:true});
 for(const entry of entries){
  const full=join(dir,entry.name);
  const rel=relative(root,full).replaceAll('\\','/');
  if(entry.isDirectory()){
   if(rel==='assets/pdfjs')continue;
   await collectFiles(full,out);
  }else if(entry.isFile()){
   if(entry.name.endsWith('.map')){
    await rm(full,{force:true});
    continue;
   }
   if(entry.name.endsWith('.min.js')||entry.name.endsWith('.min.css'))continue;
   const ext=extname(entry.name);
   if(ext==='.js'||ext==='.css')out.push(full);
  }
 }
 return out;
}

const targets=[];
for(const f of ROOT_FILES){
 const full=join(root,f);
 const info=await stat(full).catch(()=>null);
 if(info?.isFile())targets.push(full);
}
for(const d of DIRS){
 const full=join(root,d);
 const info=await stat(full).catch(()=>null);
 if(info?.isDirectory())await collectFiles(full,targets);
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
console.log('Minified public/shell assets:',minifiedCount);
