import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {workspaceAssets} from '../auth/workspace-assets.mjs';
import {teacherAssets} from '../auth/teacher-assets.mjs';

test('workspace static, lazy and cross-role imports use one URL per client module',async()=>{
  const {readdir}=await import('node:fs/promises');
  const root=new URL('../',import.meta.url);
  const allowed=new Set([...workspaceAssets,...teacherAssets.map(file=>'teacher/'+file)]);
  const server=await readFile(new URL('unified-server.mjs',root),'utf8');
  for(const match of server.matchAll(/['"](homework\/[^'"]+\.js)['"]/g))allowed.add(match[1]);
  const urls=new Map(), origin='https://test.invalid/';
  function check(file,dep){
    const {pathname,search}=new URL(dep,origin+file);
    if(!/^\/(homework|teacher|assets)\//.test(pathname))return;
    if(!pathname.startsWith('/assets/'))assert(allowed.has(pathname.slice(1)),file+' missing '+dep);
    if(urls.has(pathname))assert.equal(search,urls.get(pathname),file+' mismatched '+dep);
    urls.set(pathname,search);
  }
  for(const area of ['homework','teacher']){
    for(const file of await readdir(new URL(area+'/',root))){
      if(!file.endsWith('.js'))continue;
      const source=await readFile(new URL(area+'/'+file,root),'utf8');
      for(const [,dep] of source.matchAll(/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)['"]([^'"]+\.js(?:\?[^'"]+)?)['"]/g))check(area+'/'+file,dep);
    }
  }
  for(const area of ['teacher','homework']){
    const html=await readFile(new URL(area+'/index.html',root),'utf8');
    for(const [,dep] of html.matchAll(/(?:src|href)="([^"]+\.js(?:\?[^"]+)?)"/g))check(area+'/index.html',dep);
  }
  for(const key of ['/homework/app.js','/teacher/correction-desk.js','/homework/voice-correction.js'])assert(urls.has(key),key);
});
test('production image includes the shared companion entry and stylesheet',async()=>{
 const docker=await readFile(new URL('../Dockerfile',import.meta.url),'utf8');
 const copies=docker.split('\n').filter(line=>line.startsWith('COPY ')).join(' ');
 for(const file of ['companion.js','companion.css'])assert.ok(copies.split(/\s+/).includes(file),'Missing public asset in Docker COPY: '+file);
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
    assert.match(server, /import \{workspaceAssets,workspaceFileResolver\} from '.\/auth\/workspace-assets.mjs'/);
    assert.match(server, /for \(const path of workspaceAssets\) pages.add\(path\)/);
  }
  for (const path of workspaceAssets) {
    assert.ok(path.startsWith('homework/'), path);
    assert.ok((await readFile(new URL(path, root))).length, path);
  }
});

test('route-only dependencies are allowed but not preloaded in unrelated shells',async()=>{
  const root=new URL('../',import.meta.url);
  for(const area of ['homework','teacher']){
    const html=await readFile(new URL(area+'/index.html',root),'utf8');
    for(const name of ['assignment-card-template','assignment-shell','assignment-files','mistake-data','mistake-list','correction-editor','answer-controls','learning-score-editors']){
      const path='homework/'+name+'.js';
      assert(workspaceAssets.includes(path),path);
      assert.equal(html.includes('href="/'+path+'"'),area==='homework'&&['assignment-card-template','assignment-shell','assignment-files','mistake-data'].includes(name),area+' '+path);
    }
  }
  for(const file of ['unified-server.mjs','legacy-server.mjs']){
    assert.doesNotMatch(await readFile(new URL(file,root),'utf8'),/homework\/(igcse-)?lesson-focus\.js/);
  }
});
test('assignment and learning styles use flat selectors on WebKit',async()=>{
  for(const name of ['button-system','workspace','workspace-controls','device-mode','student-v2']){
    const css=await readFile(new URL('../homework/'+name+'.css',import.meta.url),'utf8');
    assert.doesNotMatch(css.replace(/\/\*[\s\S]*?\*\//g,''),/(?:^|[\s,{])&(?=[:>+ .#\[])/m,name);
  }
});

test('packaged scripts share dependencies and keep the server catalogue native',async t=>{
  const {mkdtemp,cp,symlink,rm,readdir}=await import('node:fs/promises');
  const {execFileSync}=await import('node:child_process');
  const {fileURLToPath}=await import('node:url');
  const {tmpdir}=await import('node:os');
  const {join}=await import('node:path');
  const {workspaceFileResolver}=await import('../auth/workspace-assets.mjs');
  const root=fileURLToPath(new URL('../',import.meta.url));
  const dir=await mkdtemp(join(tmpdir(),'portal-build-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  for(const path of ['homework','teacher','assets/notebook','assets/live','scripts']){
    await cp(join(root,path),join(dir,path),{recursive:true});
  }
  await symlink(join(root,'node_modules'),join(dir,'node_modules'),'dir');
  const run=(...args)=>execFileSync(process.execPath,args,{cwd:dir,stdio:'pipe'});
  run('scripts/stamp-workspace-modules.mjs');
  run('scripts/bundle-homework.mjs');
  run('--experimental-vm-modules','scripts/preload-homework.mjs');
  const resolve=workspaceFileResolver(dir);
  const source=file=>readFile(resolve(file),'utf8');
  const native='homework/subject-catalog.js';
  assert.equal(await readFile(join(dir,native),'utf8'),await readFile(join(root,native),'utf8'));
  assert.match(await source(native),/subject-definitions\.js\?v=[a-f\d]{16}/);
  const teacher=await source('teacher/index.html');
  const startup=(await source('teacher/app.js')).match(/startup\.js\?v=[a-f\d]{16}/)[0];
  assert(teacher.includes('/teacher/'+startup));
  for(const file of ['homework/ui-labels.js','homework/route-data.js','homework/workspace-dialogs.js']){
    const spec=new RegExp(file.replace('.js','\\.js\\?v=[a-f\\d]{16}'));
    assert.match(await source('teacher/app.js'),spec);
  }
  const student=await source('homework/index.html');
  const chunks=(await readdir(join(dir,'homework'))).filter(f=>/^(?:entry-[a-f0-9]{16}|part-[A-Z0-9]{8})\.js$/.test(f));
  assert(chunks.length>1);
  assert(student.includes('/homework/'+chunks.find(f=>f.startsWith('entry-'))));
  for(const file of chunks){
    const text=await source('homework/'+file);
    for(const [,part] of text.matchAll(/["']\.\/(part-[\w-]+\.js)["']/g))assert(chunks.includes(part),file+' -> '+part);
    assert.doesNotMatch(text,/\/homework\/(?:voice-correction|mistake-data)\.js/);
  }
  assert((student.match(/rel="modulepreload"/g)||[]).length<=21,'avoid fragmenting the startup graph');
  const eager = new Set([...student.matchAll(/rel="modulepreload" href="([^"]+)"/g)].map(m=>m[1]));
  for(const name of ['mock','mcq']){
    const meta=student.match(new RegExp('<meta name="answer-'+name+'" content="([^"]+)"'));
    assert(meta && meta.index<student.indexOf('<!--homework-identity-->'));
    const urls=new Set(meta[1].split(' '));
    for(const url of urls){
      assert(!eager.has(url),'other screens should not preload answer chunks');
      const text=await source(url.slice(1));
      assert.doesNotMatch(text,/lesson-diagrams\.js|igcse-diagrams\.js|psych-diagrams\.js/);
      for(const [,dep] of text.matchAll(/from["']\.\/(part-[A-Z0-9]{8}\.js)["']/g)){
        const asset='/homework/'+dep;
        assert(urls.has(asset)||eager.has(asset),'missing static answer dependency '+asset);
      }
    }
  }
});
