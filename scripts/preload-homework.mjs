// Docker build only. Discover static imports without executing the application.
// Leave lazy routes (PDF, practice, analytics, etc.) on demand.
import {readFile,writeFile} from 'node:fs/promises';
import {SourceTextModule} from 'node:vm';
const root=new URL('../',import.meta.url);
const file=new URL('homework/index.html',root);
const html=await readFile(file,'utf8');
const entry=html.match(/<script type="module" src="(\/homework\/(?:app|entry-[a-f0-9]{16})\.js[^"]*)"/)?.[1];
if(!entry)throw Error('Missing homework entry');
const origin='https://build.invalid';
const urls=new Set([entry]);
for(const path of urls){
  const source=await readFile(new URL(path.slice(1),root),'utf8');
  const module=new SourceTextModule(source,{identifier:path});
  for(const specifier of module.dependencySpecifiers){
    const url=new URL(specifier,origin+path);
    if(url.origin!==origin || !/^\/(homework|assets)\/[\w./-]+\.js$/.test(url.pathname)){
      throw Error('Unexpected static module '+specifier+' in '+path);
    }
    urls.add(url.pathname+url.search);
  }
}
const existing=new Set([...html.matchAll(/<link rel="modulepreload" href="([^"]+)"/g)].map(m=>m[1]));
const hints=[...urls].filter(path=>!existing.has(path)).map(path=>
  '<link rel="modulepreload" href="'+path.replaceAll('&','&amp;')+'">').join('\n');
if(hints)await writeFile(file,html.replace('</head>',()=>hints+'\n</head>'));
console.log('Homework static modules:',urls.size);
