import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {workspaceAssets} from '../auth/workspace-assets.mjs';
import {teacherAssets} from '../auth/teacher-assets.mjs';

test('teacher pages can load their static and lazy teacher module dependencies',async()=>{
 const allowed=new Set(teacherAssets);
 const root=new URL('../teacher/',import.meta.url);
 for(const file of teacherAssets.filter(file=>file.endsWith('.js'))){
  const src=await readFile(new URL(file,root),'utf8');
  for(const match of src.matchAll(/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)['"](\.{1,2}\/[^'"]+\.js)['"]/g)){
   const url=new URL(match[1],new URL(file,root));
   if(url.href.startsWith(root.href))assert.ok(allowed.has(url.href.slice(root.href.length)),file+' requires '+match[1]);
  }
 }
});
test('production image includes the shared companion entry and stylesheet',async()=>{
 const docker=await readFile(new URL('../Dockerfile',import.meta.url),'utf8');
 const copies=docker.split('\n').filter(line=>line.startsWith('COPY ')).join(' ');
 for(const file of ['companion.js','companion.css'])assert.ok(copies.split(/\s+/).includes(file),'Missing public asset in Docker COPY: '+file);
});
test('homework module dependencies are available through the authenticated asset allowlist', async () => {
  const {readdir} = await import('node:fs/promises');
  const root = new URL('../homework/', import.meta.url);
  const server = await readFile(new URL('../unified-server.mjs', import.meta.url), 'utf8');
  const allowed = new Set(workspaceAssets);
  for (const match of server.matchAll(/['"](homework\/[^'"]+\.js)['"]/g)) allowed.add(match[1]);
  for (const name of await readdir(root)) {
    if (!name.endsWith('.js')) continue;
    const source = await readFile(new URL(name, root), 'utf8');
    const imports = source.matchAll(/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)['"]\.\/([^'"]+\.js)['"]/g);
    for (const match of imports) {
      assert.ok(allowed.has('homework/' + match[1]), 'Missing routed dependency: ' + name + ' -> ' + match[1]);
    }
  }
});

test('worker production image includes its runtime module dependency graph',async()=>{
 const docker=await readFile(new URL('../local-worker/Dockerfile',import.meta.url),'utf8');
 const copies=new Set(docker.split('\n').filter(l=>l.startsWith('COPY ')).flatMap(l=>l.split(/\s+/)));
 const pending=['worker.mjs'],seen=new Set();
 while(pending.length){const name=pending.pop();if(seen.has(name))continue;seen.add(name);assert(copies.has('local-worker/'+name),'Missing worker image module: '+name);const source=await readFile(new URL('../local-worker/'+name,import.meta.url),'utf8');for(const m of source.matchAll(/(?:from\s*|import\s*\(\s*)['"]\.\/([^'"]+\.mjs)['"]/g))pending.push(m[1]);}
});

test('teacher and student shell styles carry the content revisions used by the release', async () => {
 const {execFileSync}=await import('node:child_process');
 const {fileURLToPath}=await import('node:url');
 execFileSync(process.execPath,[fileURLToPath(new URL('../scripts/stamp-workspace-styles.mjs',import.meta.url)), '--check']);
 const docker=await readFile(new URL('../Dockerfile',import.meta.url),'utf8');
 assert.ok(docker.includes('RUN node scripts/stamp-workspace-styles.mjs'));
});

test('both Portal servers register the component assets shipped in the image', async () => {
  const root = new URL('../', import.meta.url);
  for (const file of ['unified-server.mjs', 'legacy-server.mjs']) {
    const server = await readFile(new URL(file, root), 'utf8');
    assert.match(server, /import \{workspaceAssets\} from '.\/auth\/workspace-assets.mjs'/);
    assert.match(server, /for \(const path of workspaceAssets\) pages.add\(path\)/);
  }
  for (const path of workspaceAssets) {
    assert.ok(path.startsWith('homework/'), path);
    assert.ok((await readFile(new URL(path, root))).length, path);
  }
});

test('shared assignment and mistake modules are declared in both entry pages',async()=>{
  for(const name of ['assignment-card-template','assignment-shell','mistake-data','mistake-list','correction-editor']){
    const path='homework/'+name+'.js';
    assert(workspaceAssets.includes(path),path);
    for(const area of ['homework','teacher']){
      const html=await readFile(new URL('../'+area+'/index.html',import.meta.url),'utf8');
      assert(html.includes('href="/'+path+'"'),area+' missing '+path);
    }
  }
});
test('assignment and learning styles use flat selectors on WebKit',async()=>{
  for(const name of ['button-system','workspace','workspace-controls','device-mode','student-v2']){
    const css=await readFile(new URL('../homework/'+name+'.css',import.meta.url),'utf8');
    assert.doesNotMatch(css.replace(/\/\*[\s\S]*?\*\//g,''),/(?:^|[\s,{])&(?=[:>+ .#\[])/m,name);
  }
});
