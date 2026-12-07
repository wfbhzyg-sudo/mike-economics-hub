// Pack only adjacent unconditional sheets. Teacher page templates keep their insertion points.
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url);
for(const area of ['homework','teacher']){
  const entry=new URL(area+'/index.html',root);
  const html=await readFile(entry,'utf8');
  const parts=html.split(/(<template\b[^>]*>[\s\S]*?<\/template>)/gi);
  for(let index=0; index<parts.length; index+=2){
    const groups=[...parts[index].matchAll(/(?:<link rel="stylesheet" href="\/(?:homework|teacher)\/[\w.-]+\.css(?:\?[^"]*)?"\s*\/?>\s*){2,}/g)];
    for(const [group] of groups){
      const sources=[...group.matchAll(/href="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
      const sheets=await Promise.all(sources.map(async path=>{
        const css=await readFile(new URL(path.slice(1),root),'utf8');
        if(/@import\s/i.test(css))throw Error('Nested stylesheet import in '+path);
        return css.replace(/url\(\s*(["']?)([^'"()\s]+)\1\s*\)/gi,(url,quote,src)=>
          /^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(src)?url:'url("'+new URL(src,'https://bundle.invalid'+path).href.slice('https://bundle.invalid'.length)+'")');
      }));
      const content=sheets.join('\n'), hash=createHash('sha256').update(content).digest('hex').slice(0,16);
      const path=area+'/layout-'+hash+'.css';
      await writeFile(new URL(path,root),content);
      parts[index]=parts[index].replace(group,()=>'<link rel="stylesheet" href="/'+path+'">\n');
    }
  }
  await writeFile(entry,parts.join(''));
}
