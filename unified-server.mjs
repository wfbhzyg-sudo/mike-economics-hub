import {routeCourt} from './auth/court-route.mjs';
import {permitsDeck} from './homework-server/demo-access.mjs';
import {workspaceAssets,workspaceFileResolver} from './auth/workspace-assets.mjs';
import http from 'node:http';
import {createHash} from 'node:crypto';
import {teacherAssets} from './auth/teacher-assets.mjs';
import {deskPage} from './assets/notebook/desk-context.js';
import {bookselfTarget} from './homework-server/review-links.mjs';
import {readFile,stat} from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import {resolve,dirname,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {createPortalAuth} from './auth/portal.mjs';
import {createHomework} from './homework-server/api.mjs';
import {safePath} from './auth/shared.mjs';
import {createTeacherGateway} from './teacher-server.mjs';
const auth=await createPortalAuth();
// The campus service loads only for game traffic. It has its own database.
let campus;
async function routeCampus(req,res,path){
  campus??=Promise.all([import('./campus/server/api.js'),import('./homework-server/demo-access.mjs')])
    .then(([game,{isDemo}])=>game.campusService({auth,demo:user=>isDemo(user)||'bookself:'+user.id===auth.excludedStudentId}));
  return (await campus).handle(req,res,path);
}
const homework=await createHomework({externalAuth:auth});
const teacherGateway=createTeacherGateway(auth);
const root=dirname(fileURLToPath(import.meta.url));
const workspaceFile=workspaceFileResolver(root);
const pages=new Set(['desk.html','index.html','portal-nav.js','apps.js','hub.js','hub.css','premium.css','mobile.css','courses.css','floating.css','motion.js','artwork.css','homework/index.html','homework/app.js','homework/submission-poll.js','homework/ui-labels.js','homework/route-data.js','homework/ui-tokens.css','homework/study-workflow.js','homework/study-workflow.css','homework/minimal-polish.css','homework/mobile-compact.css','homework/workspace-colors.css','homework/platform-feedback.js','homework/frq-studio.css','homework/answer-workspace.js','homework/exam-visibility.js','homework/answer-workspace.css','homework/ink-geometry.js','homework/writing-desk.js','homework/paper-text.js','homework/upload-writing.js','homework/workspace-controls.js','homework/workspace-controls.css','homework/grade-journey.js','homework/grade-heatmap.js','homework/grade-journey-model.js','homework/grade-journey.css','homework/score-bands.js','homework/fit-panels.js','homework/score-grid.js','homework/answer-paper.js','homework/paper-entry-grid.js','homework/score-entry.js','homework/offline-question-entry.js','homework/course-scope.js','homework/view-memory.js','homework/correction-workspace.js','homework/student-correction-history.js','homework/flow.css','homework/form-feedback.js','homework/form-feedback.css','homework/workspace-ui.js','homework/submission-preview.js','homework/library-draft.js','homework/draft-question-editor.js','homework/workspace.css','homework/style.css','homework/nav.js','homework/learning-model.js','homework/learning-ui.js','homework/mistake-desk.js','homework/mistake-desk.css','homework/correction-books.js','homework/learning-overview.js','homework/class-learning-report.js','homework/lecture-paper.js','homework/lecture-screen.js','homework/learning-overview.css','homework/learning-analytics-model.js','homework/search-text.js','homework/student-home.js','homework/student-home-model.js','homework/student-agenda.js','homework/library-page-map.js','homework/roster-status.js','homework/assignment-roster.js','homework/question-marker.js','homework/question-view.js','homework/question-slices.js','homework/paper-download.js','homework/result-badge.js','homework/offline-answers.js','homework/topic-grid.js','homework/pdf-reader.js','homework/review-studio.js','homework/review-gallery.js','homework/review-save.js','homework/review-studio.css','homework/accuracy-filter.js','homework/self-practice.js','homework/mock-tasks.js','homework/self-practice.css']);
pages.add('homework/frq-inline.js');
pages.add('homework/study-report-markup.js');
pages.add('homework/student-workspace.css');
pages.add('homework/student-v2.css');
pages.add('homework/mistake-studio.js');
pages.add('homework/mistake-v3.css');
pages.add('homework/button-system.css');
pages.add('homework/student-v2.js');
pages.add('homework/student-start.js');
pages.add('homework/student-analytics.js');
pages.add('homework/correction-status.js');
pages.add('homework/ink-export.js');
pages.add('homework/teacher-voice.js');
pages.add('homework/student-navigation.js');
pages.add('homework/frq-tools.js');
pages.add('homework/voice-correction.js');
pages.add('homework/voice-correction.css');
pages.add('homework/handdrawn-icons.js');
pages.add('homework/device-mode.js');
pages.add('homework/device-mode.css');
for(const file of teacherAssets)pages.add('teacher/'+file);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.ttf':'font/ttf','.wasm':'application/wasm','.bcmap':'application/octet-stream','.pfb':'application/octet-stream'};
const publicAssets=new Set(['assets/notebook/paper-index.css','assets/notebook/paper-index.svg','assets/notebook/desk-context.js','assets/notebook/journal-layout.js','assets/notebook/desk-hand.woff2','assets/notebook/desk-grain.svg','assets/notebook/cover-cloth.svg','assets/notebook/folio-paper.svg','assets/notebook/login-ticket.svg','assets/notebook/desk-v1.css','assets/notebook/cover-v1.css','assets/notebook/cover-v1.webp','assets/notebook/paper.webp','assets/notebook/leather.webp','assets/notebook/desk-still-wide.webp','assets/notebook/desk-still-portrait.webp','assets/notebook/walnut.webp','assets/notebook/scene-v1.js','assets/notebook/prewarm-v1.js','homework/minimal-polish.css','homework/mobile-compact.css','homework/workspace-colors.css','assets/workspace-art/student-study.webp','assets/workspace-art/teacher-studio.webp','assets/mike-hub-mark.svg','assets/hub-serif-84bab7c8.woff2','assets/micro-v1-640-1ed9d14e.webp','assets/macro-v1-640-dba44291.webp','assets/maths-v1-640-f58ee996.webp','assets/scene-mobile-1db46873.webp','assets/econ-quest-logo-816e8870.webp','assets/teachers-34cadd1a.webp']);
for(const f of ['homework/study-workflow.js','homework/study-workflow.css','homework/mock-student-detail.js','homework/library-ui.js','homework/demand-lab.js','homework/library-grading.js','homework/lesson-panel.js','homework/closed-book.js','homework/lesson-reference.js','homework/lesson-diagrams.js','homework/igcse-diagrams.js','homework/psych-diagrams.js','homework/chem-diagrams.js','homework/apes-diagrams.js','homework/latex-math.js','homework/lesson-examples.js','homework/lesson-review.css','homework/mistake-navigation.js','homework/library-packs.js','homework/question-usage.js','homework/disclosure-menu.js','homework/assignment-navigation.js','homework/assignment-audience.js','homework/audience-picker.js','homework/library-navigation.js','homework/library-reader.js','homework/library.css','homework/ink.js','companion.js','companion.css','homework/task-flow.css','homework/import-review-model.js','homework/review-links.js','homework/choice-correction.js','homework/frq-parts.js','homework/student-actions.js','homework/attempt-sync.js','homework/mcq-session.js','homework/mcq.js','homework/reading-positions.js','homework/mcq-import.js','homework/mcq.css'])pages.add(f);
for(const f of ['assets/site-shield.js','assets/site-shield.css','assets/notebook/viewport.js','companion.js','companion.css','assets/mike-pixel.png','assets/mike-hub-handdrawn.svg','assets/mike-companion-sketch.svg','homework/device-mode.css','assets/companion/html2canvas-1.4.1.min.js'])publicAssets.add(f);
pages.add('assets/site-shield.js');pages.add('assets/site-shield.css');
publicAssets.add('assets/bento/campus-model.webp');
const bentoEnabled=process.env.PORTAL_BENTO_ENABLED==='1';
if(bentoEnabled)for(const name of ['base.css','AP-Yiyetong.svg','favicon.svg','study.webp','paper.webp'])publicAssets.add('assets/bento/'+name);
for(let stage=0;stage<5;stage++)publicAssets.add('assets/companion/quest-mike-'+stage+'.webp');
for(const file of ['homework/subject-catalog.js','homework/subject-definitions.js','homework/workspace-primitives.css'])pages.add(file);
pages.add('homework/assessment-category.js');
for (const path of workspaceAssets) pages.add(path);
pages.add('homework/late-window.js');
pages.add('homework/exam-groups.js');
pages.add('homework/correction-return.js');
pages.add('homework/weighted-performance.js');
pages.add('teacher/homeroom-links.html');
for(const file of ['assets/homeroom/index.html','assets/homeroom/view.js','assets/homeroom/style.css','assets/report-png.js'])publicAssets.add(file);
pages.add('homework/student-report-link.js');
for(const file of ['teacher/student-report-actions.js','teacher/report-png.js','teacher/html2canvas-1.4.1.js','homework/report-topic-dialog.js','homework/report-progress.css'])pages.add(file);
pages.add('homework/learning-evidence.js');
pages.add('homework/cambridge-evidence.js');
pages.add('homework/correction-progress.js');
pages.add('homework/correction-evidence.js');
for(const file of ['homework/paper-check.js','homework/frq-feedback.js','homework/frq-pin-layer.js','homework/frq-feedback.css'])pages.add(file);
pages.add('homework/learning-evidence.css');
for(const file of ['homework/calculator-button.js','homework/calculator.js','homework/calculator.css'])pages.add(file);
// Already public. Never cache the entry page, roster or projected material.
const classroomAssets=new Set(['/assets/live/live.js','/assets/live/live.css','/assets/live/icons.js','/assets/live/deck.js','/assets/live/board-ink.js','/assets/live/progress.js']);
const compressed=new Map();
const assetTags=new Map();
const staticFiles=new Map();
const staticSessions=new Map();
const SHIELD_HEAD_SNIPPET='<link rel="stylesheet" href="/assets/site-shield.css?v=shield-1224"><script type="module" src="/assets/site-shield.js?v=shield-1224"></script>';
function injectHtmlShield(bytes,file){
  if(!file.endsWith('.html')||file.includes(sep+'brochure'+sep))return bytes;
  const str=bytes.toString('utf8');
  if(str.includes('/assets/site-shield.js')||!str.includes('</head>'))return bytes;
  return Buffer.from(str.replace('</head>',()=>SHIELD_HEAD_SNIPPET+'</head>'));
}
async function readStaticText(file){
  const now=Date.now(),cached=staticFiles.get(file);
  if(cached&&now-cached.checkedAt<2000)return cached;
  const info=await stat(file);
  if(!info.isFile())return null;
  if(cached&&cached.mtimeMs===info.mtimeMs&&cached.diskSize===info.size){cached.checkedAt=now;return cached;}
  const bytes=injectHtmlShield(await readFile(file),file);
  const entry={
    size:bytes.length,
    diskSize:info.size,
    mtimeMs:info.mtimeMs,
    checkedAt:now,
    bytes,
    utf8:bytes.toString('utf8'),
    gzip:bytes.length>512?gzipSync(bytes):null,
    etag:'W/"'+createHash('sha256').update(bytes).digest('base64url')+'"'
  };
  staticFiles.set(file,entry);
  if(staticFiles.size>400)staticFiles.delete(staticFiles.keys().next().value);
  return entry;
}
async function readStaticSession(req){
  const raw=auth.token(req);
  if(!raw)return null;
  const now=Date.now(),cached=staticSessions.get(raw);
  if(cached&&now-cached.at<3000)return cached.user;
  const user=await auth.session(req);
  if(user){
    staticSessions.set(raw,{user,at:now});
    if(staticSessions.size>256)staticSessions.delete(staticSessions.keys().next().value);
  }else staticSessions.delete(raw);
  return user;
}
// Only the static bootstrap is hashed. Personalized data stays in the non-executable JSON node.
const notebookEnabled=process.env.NOTEBOOK_HOME_ENABLED!=='0';
const server=http.createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Cache-Control','no-store');
 res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; connect-src 'self'; worker-src 'self' blob:; frame-src 'self' blob: https://cg50promax.up.railway.app; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'");
 try{
  const requestStart=performance.now();
  const u=new URL(req.url,'http://local'),path=decodeURIComponent(u.pathname);
  if(path.endsWith('.map')||(/\.(?:m?js|css)$/i.test(path)&&!path.startsWith('/api/')&&(req.headers['sec-fetch-dest']==='document'||req.headers['sec-fetch-mode']==='navigate'))){
    res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}).end('Not Found');return;
  }
  if(path==='/assets/live/qr.js'&&req.method==='GET'){
    res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8','Cache-Control':'public,max-age=86400'});
    res.end(await readFile(resolve(root,'node_modules/qrcode-generator/qrcode.js')));return;
  }
  if(path==='/health'){res.writeHead(200,{'Content-Type':'application/json'}).end('{"ok":true,"mode":"unified-portal"}');return;}
  // This header only selects the canonical URL; authentication never trusts it.
  if(process.env.NODE_ENV==='production'&&['/','/login','/login/','/login.html','/homework','/homework/','/teacher','/teacher/'].includes(path)&&req.headers.host!==new URL(auth.portalOrigin).host&&req.headers['x-mike-original-host']!==new URL(auth.portalOrigin).host){auth.redirect(res,auth.portalOrigin+safePath(req.url));return;}
  if(path==='/court'||path.startsWith('/court/')){
    await routeCourt(req,res,u,auth);return;
  }
  if(path==='/enter/nebs-court'||path.startsWith('/api/nebs-court/')){
    await auth.enterCourt(req,res,path);return;
  }
  const campusHome=['/campus','/campus/','/nebs','/nebs/'].includes(path);
  if(campusHome||path.startsWith('/nebs/')||path.startsWith('/campus/')||path.startsWith('/api/campus/')){
    if(campusHome){
      const canonical=new URL(auth.portalOrigin);
      const differentHost=process.env.NODE_ENV==='production'&&req.headers.host!==canonical.host&&req.headers['x-mike-original-host']!==canonical.host;
      if(differentHost||path!=='/nebs/'){
        auth.redirect(res,(differentHost?canonical.origin:'')+'/nebs/');return;
      }
    }
    await routeCampus(req,res,path);return;
  }
  const outfitRequest=path==='/api/quest/companion-outfit';
  const outfitArt=/^\/quest\/textures\/companion-(?:body-anatomy|teacher-(?:mike|sida|lee)|gear-(?:hats|faces|tops|hands|pants|shoes))\.webp$/.test(path);
  if(req.method==='GET'&&(outfitRequest||outfitArt)){
   if(outfitRequest&&!await auth.session(req)){res.writeHead(401).end();return;}
   const upstream=await fetch(new URL(path,process.env.CORE_INTERNAL_ORIGIN||auth.coreOrigin),{
    headers:outfitRequest?{Cookie:req.headers.cookie||''}:{},redirect:'manual',signal:AbortSignal.timeout(8000)
   });
   res.writeHead(upstream.status,{ 'Content-Type':outfitArt?'image/webp':'application/json',
    'Cache-Control':outfitArt&&upstream.ok?'public, max-age=86400':'private, no-store'});
   res.end(Buffer.from(await upstream.arrayBuffer()));return;
  }
  if(req.method==='POST'&&path!=='/api/portal/demo'&&(path.startsWith('/api/portal/')||path==='/api/homework/logout'))staticSessions.clear();
  if(await auth.handle(req,res))return;
  if(await teacherGateway(req,res))return;
  if(await homework(req,res))return;
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
  if(path.includes('\\')||path.includes('\0')||path.split('/').some(p=>p.startsWith('.'))){res.writeHead(404).end();return;}
  const demoFiles={'/demo':'index.html','/demo/':'index.html','/demo/demo.css':'demo.css','/demo/demo.js':'demo.js'};
  if(Object.hasOwn(demoFiles,path)){
   // The public role picker contains no credentials or class data.
   const file=resolve(root,'demo',demoFiles[path]),bytes=await readFile(file);
   res.writeHead(200,{'Content-Type':types[extname(file)],'Content-Length':bytes.length,'Cache-Control':'no-store',
    'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'"});
   res.end(req.method==='HEAD'?undefined:bytes);return;
  }
  const brochureFiles={
   '/brochure':'brochure/index.html',
   '/brochure/':'brochure/index.html',
   '/brochure/app.min.css':'brochure/app.min.css',
   '/brochure/app.min.js':'brochure/app.min.js',
   '/brochure/media/AP-Yiyetong.svg':'assets/bento/AP-Yiyetong.svg',
   '/brochure/media/favicon.svg':'assets/bento/favicon.svg',
   '/brochure/media/instrument-serif.woff2':'assets/instrument-serif.woff2',
   '/brochure/media/study.webp':'assets/bento/study.webp',
   '/brochure/media/live.webp':'assets/bento/live.webp',
   '/brochure/media/packs.webp':'assets/bento/packs.webp',
   '/brochure/media/homework.webp':'assets/bento/homework.webp',
   '/brochure/media/materials.webp':'assets/bento/materials.webp',
   '/brochure/media/bookself.webp':'assets/bento/bookself.webp',
   '/brochure/media/econquest.webp':'assets/bento/econquest.webp',
   '/brochure/media/resources.webp':'assets/bento/resources.webp',
   '/brochure/media/nebs.webp':'assets/bento/nebs.webp',
   '/brochure/media/reader-equilibrium-9faac146.webp':'assets/reader-equilibrium-9faac146.webp',
   '/brochure/media/teacher-studio.webp':'assets/workspace-art/teacher-studio.webp',
   '/brochure/media/student-study.webp':'assets/workspace-art/student-study.webp',
   '/brochure/media/lecture-folio.webp':'assets/workspace-art/lecture-folio.webp',
   '/brochure/media/cover-v1.webp':'assets/notebook/cover-v1.webp',
   '/brochure/media/micro-v1-640-1ed9d14e.webp':'assets/micro-v1-640-1ed9d14e.webp',
   '/brochure/media/macro-v1-640-dba44291.webp':'assets/macro-v1-640-dba44291.webp',
   '/brochure/media/scene-mobile-1db46873.webp':'assets/scene-mobile-1db46873.webp',
   '/brochure/media/econ-quest-logo-816e8870.webp':'assets/econ-quest-logo-816e8870.webp',
   '/brochure/media/wood-plaque-15081fcd.webp':'assets/wood-plaque-15081fcd.webp',
   '/brochure/media/teachers-34cadd1a.webp':'assets/teachers-34cadd1a.webp',
   '/brochure/media/quest-display-20261108.woff2':'assets/quest-display-20261108.woff2',
   '/brochure/media/nebs-competition-578851f6.webp':'assets/nebs-competition-578851f6.webp'
  };
  const sendBrochure=async(relPath,privateNoStore=false)=>{
   const file=resolve(root,relPath);
   const isMedia=relPath!=='brochure/index.html'&&!relPath.startsWith('brochure/app.min.');
   const entry=isMedia?null:await readStaticText(file);
   const gzip=entry?.gzip&&/\bgzip\b/.test(req.headers['accept-encoding']||'');
   const bytes=gzip?entry.gzip:entry?.bytes||await readFile(file);
   if(gzip)res.setHeader('Content-Encoding','gzip');
   if(privateNoStore)res.setHeader('Vary','Cookie, Accept-Encoding');
   else if(entry)res.setHeader('Vary','Accept-Encoding');
   res.writeHead(200,{
    'Content-Type':types[extname(file)],
    'Content-Length':bytes.length,
    'Cache-Control':privateNoStore?'private, no-store':isMedia?'public, max-age=86400':'public, max-age=300',
    'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'"
   });
   res.end(req.method==='HEAD'?undefined:bytes);
  };
  // Reviewed anonymous teaching captures only. Serve before session lookup like other brochure media.
  if(/^\/assets\/brochure\/(?:first|remote|wait|(?:22|24|26)-(?:remote-phone|second|peek|try)|[ABC]-(?:closed|collected|published|teacher|summary)|(?:22|24|26)[ABC]-(?:student|board|answer|choice|confirm|receipt)|(?:22|24|26)[BC]-(?:student-after|teacher-after|correct|verify|credit)|prep-(?:bank|single|two|namepaper|studentcheck|received)|teacher-(?:guide|showdeck|step2|step3|bilingual|gradebook|pupil)|frq-(?:start|paper|sent|list|review|note|post|return|read|whole)|student-(?:progress|receipt|plan|settime|exams)|scan-(?:mike|intake|hold|answer|score|passed|send|issued)|mock-(?:ready|clock|begin|picked|card|mockconfirm|mockresult|mockwrong))\.webp$/.test(path)){
   await sendBrochure(path.slice(1));return;
  }
  if(Object.hasOwn(brochureFiles,path)){
   await sendBrochure(brochureFiles[path]);return;
  }
  const publicClassAsset=classroomAssets.has(path);
  const authStaticCode=!publicClassAsset&&/^\/(?:teacher|homework)\/[^/]+\.(?:css|js)$/.test(path);
  const authStart=performance.now();
  const publicBento=path.startsWith('/assets/bento/')&&publicAssets.has(path.slice(1));
  const signed=publicClassAsset||publicBento?null:authStaticCode?await readStaticSession(req):await auth.session(req);
  const authEnd=performance.now();
  if(['/login','/login/','/login.html','/desk-login.html'].includes(path)){
   const dest=new URL('/','http://local');
   for(const [k,v] of u.searchParams)dest.searchParams.append(k,v);
   if(!signed&&!dest.searchParams.has('account'))dest.searchParams.set('login','1');
   auth.redirect(res,dest.pathname+dest.search);return;
  }
  if(path==='/'&&!signed){
   await sendBrochure('brochure/index.html',true);return;
  }
  if(signed?.role==='student' && signed.must_change_password && ['/', '/desk.html', '/index.html', '/homework', '/homework/', '/homework/index.html', '/enter/bookself', '/enter/econquest'].includes(path) && !(path==='/' && u.searchParams.get('account')==='password')){
    auth.redirect(res,'/?account=password');return;
  }
  if(signed && path==='/' && (signed.must_change_password || u.searchParams.get('account')==='password')){
    await sendBrochure('brochure/index.html',true);return;
  }
  if(signed && path==='/'){
    const authz=u.searchParams.get('authorize');
    if(authz&&authz.startsWith('/sso/authorize?')&&!/[\\\r\n]/.test(authz)){auth.redirect(res,authz);return;}
    const nxt=u.searchParams.get('next');
    if(nxt&&nxt.startsWith('/')&&!nxt.startsWith('//')&&!/[\\\r\n]/.test(nxt)&&!nxt.startsWith('/api/')&&!nxt.startsWith('/sso/')){auth.redirect(res,nxt);return;}
  }
  if((path==='/platform'||path==='/platform/'||path.startsWith('/assets/platform/'))&&!auth.platformOwner(signed)){
   if(!signed&&(path==='/platform'||path==='/platform/')){auth.redirect(res,'/?next=%2Fplatform%2F');return;}
   res.writeHead(signed?403:401,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}).end('仅平台管理员可访问');return;
  }
  if(path==='/teacher'||path.startsWith('/teacher/')){
   if(process.env.TEACHER_WORKSPACE_ENABLED!=='1'){res.writeHead(404).end();return;}
   if(!signed){auth.redirect(res,'/?next='+encodeURIComponent(safePath(req.url)));return;}
   if(signed.role!=='teacher'){res.writeHead(403,{'Content-Type':'text/html; charset=utf-8'}).end('<!doctype html><html lang="zh-CN"><title>教师工作台</title><meta name="viewport" content="width=device-width"><body><h1>此页面仅供教师使用</h1><p>你的作业与学习记录仍保存在原入口。</p><a href="/">返回经济一页通</a></body></html>');return;}
  }
  if(path==='/enter/bookself'||path==='/enter/econquest'){const target=new URL('/sso/start',auth.coreOrigin);const chapter=u.searchParams.get('chapter'),book=u.searchParams.get('book');const next=chapter||book?bookselfTarget(book,chapter):'/';if(path.endsWith('bookself')&&!next){res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('未找到该复习章节，请返回错题集。');return;}target.searchParams.set('next',path.endsWith('econquest')?'/quest/':next);auth.redirect(res,target.href);return;}
  const notebook=notebookEnabled&&u.searchParams.get('view')!=='list';
  let relative=path==='/'||path==='/desk.html'?(notebook?'desk.html':'index.html'):path==='/homework'||path==='/homework/'?'homework/index.html':path.slice(1);
  if(['/board','/classroom','/join'].includes(path)){
    if(path!=='/board'&&signed?.must_change_password){auth.redirect(res,'/?account=password&next='+encodeURIComponent(safePath(req.url)));return}
    if(path!=='/board'&&!signed){auth.redirect(res,'/?next='+encodeURIComponent(safePath(req.url)));return}
    relative='assets/live/index.html';
  }
  if(path==='/platform/'||path==='/platform')relative='assets/platform/index.html';
  if(path==='/homeroom/'||path==='/homeroom')relative='assets/homeroom/index.html';
  if(path==='/teacher'||path==='/teacher/')relative='teacher/index.html';
  if(!signed){
   if(['index.html','desk.html','homework/index.html','assets/course-center/index.html'].includes(relative)){auth.redirect(res,'/?next='+encodeURIComponent(safePath(req.url)));return;}
   if(!publicAssets.has(relative)&&!relative.startsWith('assets/live/')){res.writeHead(401,{'Content-Type':'application/json'}).end('{"error":"请先登录"}');return;}
  }
  if(relative.startsWith('assets/bento/')&&((!bentoEnabled&&!publicBento)||relative.endsWith('.html'))){res.writeHead(404).end();return;}
  if(bentoEnabled&&signed&&path==='/'&&!['desk','list'].includes(u.searchParams.get('view'))&&deskPage(u.searchParams)===null){
    relative='assets/bento/home.html';
    res.setHeader('Cache-Control','private, no-store');
  }
  if(relative.replace(/\/{2,}/g,'/').startsWith('assets/interactive-slides/')&&!permitsDeck(signed,relative)){
    res.writeHead(403,{'Cache-Control':'no-store'}).end('体验班仅开放 AP 微观第 1、2 单元。');return;
  }
  const file=workspaceFile(relative),type=types[extname(file)];
  if(!file.startsWith(root+sep)||!type||!(pages.has(relative)||relative.startsWith('assets/')||/^homework\/(?:entry-[a-f0-9]{16}|part-[A-Z0-9]{8})\.js$/.test(relative)||/^(?:teacher|homework)\/layout-[a-f0-9]{16}\.css$/.test(relative))){res.writeHead(404).end();return;}
  // Overlap current class lookup with the template read after authenticating
  // the HTML request. Never go through the short-lived static-asset session.
  const identityTask=relative==='homework/index.html'&&signed&&homework.bootIdentity
    ?homework.bootIdentity(req,signed):null;
  const textEntry=/\.(html|css|m?js|svg)$/.test(file)?await readStaticText(file):null;
  const info=textEntry||await stat(file);if(!textEntry&&!info.isFile()){res.writeHead(404).end();return;}
  res.setHeader('Content-Type',type);res.setHeader('Vary','Cookie, Accept-Encoding');
  if(relative.startsWith('assets/bento/')&&!publicBento&&!relative.endsWith('.html'))res.setHeader('Cache-Control','private, max-age=3600');
  if(/^assets\/notebook\/(desk-v1\.css|bootstrap-v1\.js)$/.test(relative))res.setHeader('Cache-Control','private, max-age=86400');
  if(relative.startsWith('assets/notebook/')&&publicAssets.has(relative))res.setHeader('Vary','Accept-Encoding');
  // Only fingerprinted vendor code can be reused. Teacher/student files never use this policy.
  const pdfVersion=relative==='assets/pdfjs/pdf.mjs'?'cbabeebf4df6':relative==='assets/pdfjs/pdf.worker.mjs'?'43710009ea26':null;
  if(pdfVersion && u.searchParams.get('v')===pdfVersion)res.setHeader('Cache-Control','private, max-age=31536000, immutable');
  if(publicClassAsset){
   res.setHeader('Cache-Control','public, max-age=90');
   res.setHeader('Vary','Accept-Encoding');
  }
  else if(relative.startsWith('assets/homeroom/')||relative.startsWith('assets/live/'))res.setHeader('Cache-Control','no-store');
  else if(relative.startsWith('assets/interactive-slides/')&&relative.endsWith('.html')){res.setHeader('Cache-Control','private, no-store');res.setHeader('X-Frame-Options','SAMEORIGIN');res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self' data:; connect-src 'none'; frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'none'");res.setHeader('Cache-Control','private, no-cache');}
  else if(publicAssets.has(relative))res.setHeader('Cache-Control',/^companion\.(js|css)$/.test(relative)?(u.searchParams.has('v')?'public, max-age=3600':'public, no-cache'):'public, max-age=86400');
  if(signed && /^(?:teacher|homework)\/[^/]+\.(?:css|js)$/.test(relative) && !publicAssets.has(relative)){
   // Revalidate only after the session and teacher role checks. No personalized HTML or API responses.
   let tagValue=textEntry?.etag;
   if(!tagValue){
     let tag=assetTags.get(file);
     if(!tag||tag.mtime!==info.mtimeMs){
       tag={mtime:info.mtimeMs,value:'W/"'+createHash('sha256').update(await readFile(file)).digest('base64url')+'"'};
       assetTags.set(file,tag);
     }
     tagValue=tag.value;
   }
   const fingerprinted=/^homework\/(?:entry-[a-f0-9]{16}|part-[A-Z0-9]{8})\.js$/.test(relative)
     || /^(?:homework|teacher)\/layout-[a-f0-9]{16}\.css$/.test(relative);
   res.setHeader('Cache-Control',fingerprinted?'private, max-age=31536000, immutable':u.searchParams.has('v')?'private, max-age=3600':'private, max-age=60');
   res.setHeader('ETag',tagValue);
   if(req.headers['if-none-match']?.split(',').some(t=>t.trim()===tagValue)){res.writeHead(304).end();return;}
  }
  if(path==='/join'&&signed?.role==='student'){
   // Only include a server-verified student view. No code or answer is
   // accepted from the navigation URL. A stale hint cannot enrol a student.
   const resume=u.searchParams.get('resume');
   const room=resume&&homework.studentArrival
     ?await homework.studentArrival(signed,resume).catch(()=>null):null;
   const student=JSON.stringify({uid:'bookself:'+signed.id,csrf:auth.csrf(req),room}).replaceAll('<','\\u003c');
   const html=(textEntry?textEntry.utf8:await readFile(file,'utf8')).replace('<!--live-student-->',()=>'<script type="application/json" id="live-student">'+student+'</script>');
   res.setHeader('Cache-Control','private, no-store');
   res.writeHead(200);res.end(req.method==='HEAD'?undefined:html);return;
  }
  if(relative==='homework/index.html'&&signed){
   const identity=await identityTask;
   let html=textEntry?textEntry.utf8:await readFile(file,'utf8');
   if(identity){
     const json=JSON.stringify(identity).replaceAll('<','\\u003c');
     // Place the tiny external bootstrap before styles. WebKit defers async scripts
     // behind pending stylesheets. Only the fetch starts here, its data never blocks parsing.
     const start=identity.user.role==='student'?'<script fetchpriority="high" src="/homework/student-start.js?v=answer-1228"></script>':'';
     html=html.replace('<!--homework-identity-->',()=>'<script type="application/json" id="homework-identity">'+json+'</script>'+start);
   }
   if(signed.role==='student'){
     // WebKit can defer painting the list until the dynamically inserted classroom stylesheet arrives.
     // Fetch it alongside the other styles, leaving insertion and error handling to classroomCodeButton.
     html=html.replace('</head>','<link rel="preload" href="/assets/live/student-code.css" as="style"></head>')
       .replace('<body>','<body data-student-v2>');
   }
   res.setHeader('Cache-Control','private, no-store');
   const bytes=Buffer.from(html);
   const ready=performance.now();
   res.setHeader('Server-Timing','session;dur='+(authEnd-authStart).toFixed(1)+', workspace;dur='+(ready-authEnd).toFixed(1)+', app;dur='+(ready-requestStart).toFixed(1));
   res.setHeader('Content-Length',bytes.length);res.writeHead(200);res.end(req.method==='HEAD'?undefined:bytes);return;
  }
  if(relative==='teacher/index.html'){
   const session={user:auth.publicUser(signed),csrf:auth.csrf(req)};
   const json=JSON.stringify(session).replaceAll('<','\\u003c');
   const html=(textEntry?textEntry.utf8:await readFile(file,'utf8')).replace('<!--teacher-identity-->',()=>'<script type="application/json" id="teacher-identity">'+json+'</script>');
   res.setHeader('Cache-Control','private, no-store');
   res.writeHead(200);res.end(req.method==='HEAD'?undefined:html);return;
  }
  const teacherDesk=relative==='desk.html'&&signed?.role==='teacher'&&process.env.TEACHER_WORKSPACE_ENABLED==='1';
  const returning=relative==='desk.html'&&deskPage(u.searchParams)!==null;
  if(teacherDesk||returning){
   let html=textEntry?textEntry.utf8:await readFile(file,'utf8');
   if(teacherDesk)html=html.replace('data-primary="homework"','data-primary="teacher"')
    .replace('<a data-entry="homework-submit" href="/homework/">电子作业工作台','<a data-entry="teacher-workspace" href="/teacher/">教师工作台');
   if(auth.platformOwner(signed))html=html.replace('<main id="desk"', '<a class="desk-platform-link" href="/platform/">平台管理</a><main id="desk"');
   res.setHeader('Cache-Control','private, no-store');
   if(returning)html=html.replace(/<link data-cover-preload [^>]+>\n?/g,'').replace('<body data-primary','<body data-desk-return data-primary');
   const bytes=Buffer.from(html);
   res.setHeader('Content-Length',bytes.length);res.writeHead(200);res.end(req.method==='HEAD'?undefined:bytes);return;
  }
  if(textEntry){
   if(textEntry.gzip&&/\bgzip\b/.test(req.headers['accept-encoding']||'')){
    res.setHeader('Content-Encoding','gzip');res.setHeader('Content-Length',textEntry.gzip.length);res.writeHead(200).end(req.method==='HEAD'?undefined:textEntry.gzip);return;
   }
   res.setHeader('Content-Length',textEntry.bytes.length);res.writeHead(200).end(req.method==='HEAD'?undefined:textEntry.bytes);return;
  }
  if(/\.(html|css|m?js|svg)$/.test(file)&&info.size>512&&/\bgzip\b/.test(req.headers['accept-encoding']||'')){
   let cached=compressed.get(file);if(!cached||cached.mtime!==info.mtimeMs){cached={mtime:info.mtimeMs,bytes:gzipSync(await readFile(file))};compressed.set(file,cached);}
   res.setHeader('Content-Encoding','gzip');res.setHeader('Content-Length',cached.bytes.length);res.writeHead(200).end(req.method==='HEAD'?undefined:cached.bytes);return;
  }
  res.setHeader('Content-Length',info.size);res.writeHead(200);if(req.method==='HEAD')res.end();else createReadStream(file).on('error',()=>res.destroy()).pipe(res);
 }catch(e){if(!res.headersSent)res.writeHead(e.code==='ENOENT'?404:e instanceof URIError?400:503,{'Content-Type':'text/plain; charset=utf-8'}).end('暂时无法打开，请稍后重试。');else res.destroy();}
});
server.listen(Number(process.env.PORT||8080),process.env.PORTAL_BIND_ADDRESS||'0.0.0.0',()=>console.log('Unified economics portal ready'));
process.on('SIGTERM',()=>server.close(async()=>{await auth.close();process.exit(0);}));

if (process.env.SCHOOL_GPA_PILOT || (process.env.IDENTITY_DATABASE_URL && process.env.SCHOOL_GPA_MANAGED!=='0')) {
  import('./scripts/school-gpa/cloud.mjs').then(m=>m.startCloudSync())
    .catch(()=>console.error('School grade sync configuration unavailable'));
}
