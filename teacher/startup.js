export function selectedTeacherClass(classes, selected) {
  return classes.find(c => c.id === selected) || classes.find(c => !c.archived) || classes[0];
}

// These independently authorized reads can overlap. Keep no shared response
// cache: every page load still validates its current cookie and current classes.
export async function loadTeacherStartup(request, {homework = false, session: identity = null} = {}) {
  const [session, metadata, homeworkSession] = await Promise.all([
    identity || request('/api/portal/session'),
    request('/api/teacher-portal/core/teacher/workspace'),
    homework ? request('/api/homework/me').then(value => ({value}), error => ({error})) : null,
  ]);
  return {session, metadata, homeworkSession};
}

// Start guide reads while the rest of the teacher UI is downloading. This
// one-shot handoff exists only in this document, for the authenticated teacher.
let earlyGuide;
export function takeGuideStartup() {
  const pending = earlyGuide;
  earlyGuide = null;
  return pending;
}

async function readGuide(path,{signal}={}) {
  const response = await fetch(path, {credentials:'same-origin', cache:'no-store', signal:signal||AbortSignal.timeout(25000)});
  if (response.status === 401) location.replace('/?next='+encodeURIComponent(location.pathname+location.hash));
  if (!response.ok) throw Error('工作台暂时无法读取，请重试');
  return response.json();
}

export function takeTeacherIdentity() {
  const element = document.getElementById('teacher-identity');
  if (!element) return null;
  element.remove();
  try { return JSON.parse(element.textContent); } catch { return null; }
}

export async function loadGuideStartup(request, identity, rememberedClass, overview=false) {
  const expected = identity && rememberedClass(identity.user.id);
  const summary=overview?request('/api/homework/guide-overview'+(expected?'?class='+encodeURIComponent(expected):'')):null;
  summary?.catch(()=>{});
  const readAttention = id => {
    const result = request('/api/homework/class-attention/'+encodeURIComponent(id));
    result.catch(() => {}); // The class list can change before this settles.
    return result;
  };
  const early = !overview&&expected ? readAttention(expected) : null;
  const startup = await loadTeacherStartup(request, {session:identity});
  const {user} = startup.session;
  if (user?.role !== 'teacher') return startup;
  if(summary)return {...startup,firstGuideOverview:{teacher:user.id,result:summary}};
  const cls = selectedTeacherClass(startup.metadata.classes, expected || rememberedClass(user.id));
  if (cls) startup.firstAttention = {
    teacher:user.id, classId:cls.id, result:cls.id === expected ? early : readAttention(cls.id),
  };
  return startup;
}

if (typeof document !== 'undefined' && document.querySelector('script[data-guide-start]') &&
    ['', '#guide', '#home'].includes(location.hash)) {
  earlyGuide = loadGuideStartup(readGuide, takeTeacherIdentity(), id => {
    try { return JSON.parse(sessionStorage.getItem('teacher-context:'+id))?.classId; } catch { return null; }
  },true);
  // Start the four existing badge reads as soon as the teacher workspace has
  // authenticated. The first subscriber consumes this single document's result.
  const counts=import('./todo-counts.js?v=guide-fast-1217').catch(()=>null);
  earlyGuide=earlyGuide.then(startup=>{
    if(startup.session.user?.role==='teacher'&&!document.hidden){
      startup.initialCounts=counts.then(module=>module?.readTeacherCounts(
        (path,opts)=>readGuide('/api/homework/'+path,opts),
        (path,opts)=>readGuide('/api/teacher-portal/core/'+path,opts),
        {signal:AbortSignal.timeout(15000)}
      )||[null,null,null,null]).catch(()=>[null,null,null,null]);
    }
    return startup;
  });
  earlyGuide.catch(()=>{}); // start() owns error handling and retry.
}

// Both the deep-link warmup and the first mounted workspace use this module instance.
export const importHomework = () => import('../homework/app.js?v=review-1220');

// Only the list UI and its stylesheet belong on the assignments route.
let scanDesk;
export function loadScanDesk(){
  return scanDesk??=Promise.all([import('./sheet-scans.js'),loadTeacherStyles('scans')])
    .catch(error=>{scanDesk=null;throw error;});
}

// One short-lived handoff per visible assignments page. The actual batch and
// all later list reads always go back through the teacher's current access.
let scanIndex;
export function discardScanIndex(){
  if(!scanIndex)return;
  clearTimeout(scanIndex.timer);
  scanIndex.controller.abort();
  scanIndex=null;
}

function readScanIndex(csrf){
  const controller=new AbortController();
  const signal=AbortSignal.any([controller.signal,AbortSignal.timeout(15000)]);
  const result=fetch('/api/homework/sheet-scans',{cache:'no-store',signal,
    headers:{'X-CSRF-Token':csrf}}).then(async response=>{
    const data=await response.json().catch(()=>({}));
    if(!response.ok||![data.classes,data.batches,data.layouts].every(Array.isArray))
      throw Error(data.error||'暂时无法读取收卷列表，请重试');
    return data;
  });
  // The modal might never open, or its imports might still be downloading.
  result.catch(()=>{});
  return {csrf,controller,result};
}

export function prepareScanIndex(csrf){
  if(!csrf||document.hidden||navigator.connection?.saveData||scanIndex||
     document.getElementById('sheet-review'))return;
  const entry=scanIndex=readScanIndex(csrf);
  entry.expires=Date.now()+20000;
  entry.timer=setTimeout(discardScanIndex,20000);
  entry.result.catch(()=>{if(scanIndex===entry)discardScanIndex();});
}

export function takeScanIndex(csrf){
  const entry=scanIndex;
  if(entry&&entry.csrf===csrf&&Date.now()<entry.expires){
    clearTimeout(entry.timer);
    scanIndex=null;
    return entry;
  }
  discardScanIndex();
  return readScanIndex(csrf);
}

// Preserve stylesheet precedence across deep links and repeated visits.
const styleLoads = new WeakMap();
export function loadTeacherStyles(section, route = '') {
  const groups = new Set([section, 'detail']);
  if (section==='work' && route==='reviews') groups.add('inbox');
  else if (section==='work' && route.startsWith('review/')) groups.add('review');
  else if (['work', 'library', 'settings'].includes(section)) groups.add('embedded');
  const sheets = [...document.querySelectorAll('template[data-teacher-pages]')].filter(
    slot => slot.dataset.teacherPages.split(' ').some(group => groups.has(group))
  );
  return Promise.all(sheets.map(slot => {
    if (!styleLoads.has(slot)) {
      const link = slot.content.firstElementChild.cloneNode();
      const loaded = new Promise((resolve, reject) => {
        link.onload = resolve;
        link.onerror = () => {
          link.remove();
          styleLoads.delete(slot);
          reject(Error('页面样式暂时无法读取，请重试'));
        };
      });
      styleLoads.set(slot, loaded);
      slot.before(link);
    }
    return styleLoads.get(slot);
  }));
}

// On a direct link start the embedded workspace download before teacher/app.js finishes loading.
let earlyWork;
export function takeWorkStartup(){
  const startup=earlyWork;earlyWork=null;
  return startup;
}
if(typeof document!=='undefined' && document.querySelector('script[data-guide-start]') && /^#(?:work\/|library(?:\/|$))/.test(location.hash)){
  earlyWork=loadTeacherStartup(readGuide,{homework:true,session:takeTeacherIdentity()});
  earlyWork.catch(()=>{});
  void importHomework().catch(()=>{});
  const route=location.hash;
  if(/^#work\/assignments(?:\/class\/[^/]+)?$/.test(route)){
    void loadScanDesk().catch(()=>{});
    earlyWork.then(({session,homeworkSession})=>{
      const me=homeworkSession?.value;
      if(location.hash===route&&me?.user?.role==='teacher'&&!me.demo&&session.csrf===me.csrf)
        prepareScanIndex(session.csrf);
    }).catch(()=>{});
  }
}

if (typeof document !== 'undefined') {
  window.addEventListener('pagehide',discardScanIndex);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)discardScanIndex();});
  const [section,...parts] = location.hash.slice(1).split('/');
  if (section && !['guide', 'home'].includes(section)) {
    loadTeacherStyles(section, parts.join('/')).catch(() => {}); // render() handles retries.
  }
}
