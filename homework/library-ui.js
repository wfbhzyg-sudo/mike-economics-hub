import {localDateTime} from './ui-labels.js';
import {bindWeekly,weeklyEnabled} from './weekly-schedule.js';
import {guardLesson,examFocusMessage,lessonLocked} from './closed-book.js';
import {removeClosedDialog,showPaperStep} from './workspace-dialogs.js';
import {handdrawnIcon} from './handdrawn-icons.js';
import {calculatorPolicyField,categoryField} from './assessment-category.js';
import {paperCheckButton} from './paper-check.js';
import {subjectInfo,unitIdentity,unitCourse} from './subject-catalog.js';
import {audiencePicker,bindAudiencePicker,accessPicker,bindAccessPicker} from './audience-picker.js';
import {libraryCourses,enrolledCourses,courseLabel,selectedCourse,rememberCourse,subjectSwitcher} from './course-scope.js';
import {gradingFields,readGradingPoints} from './library-grading.js';
import {bindDisclosureMenus} from './disclosure-menu.js?v=turn-1218';
import {studentAssignmentAction} from './assignment-navigation.js';
import {packPickerUnit,libraryLocation,libraryCourseTarget,topicResource,lessonDecks,assignmentInUnit,packReference,packQuestions} from './library-navigation.js';
import {highlightText,escapeHTML as h} from './search-text.js';
import {bindExamples} from './lesson-examples.js';
import {focusMarkup,revealFocus} from './lesson-panel.js';
import {usageLabel,openUsage,renderAudienceUsage} from './question-usage.js';
import {cedLabel,assignmentPacks,mcqPackSkill,canonicalQuestions,questionHasTopic,lastAssessedTopic,hasPackSkill} from './library-packs.js';
import {mountLibraryReader} from './library-reader.js';
import {interactiveSlideForTopic} from './interactive-slides-map.js';
import {mountInteractiveSlides} from './interactive-slides-reader.js';
import {mountPDFReader} from './pdf-reader.js';
const remember=(key,value)=>{try{sessionStorage.setItem(key,JSON.stringify(value));}catch{}};
const recall=(key,fallback)=>{try{return JSON.parse(sessionStorage.getItem(key))??fallback;}catch{return fallback;}};
export async function showLibrary({main,state,api,post,put,go,toast,picking=false,classCourse,lesson},unitOrTopic='',topicOrMode='',readerMode='',viewDetail=''){
 let disposed=false,content,readerCleanup,questions,sources,assessmentPacksCache,dialog,sourceReader,closeBankMenus,boardCleanup;
 const events=new AbortController();
 state.viewCleanup=()=>{disposed=true;delete state.libraryTransfer;events.abort();boardCleanup?.();closeBankMenus?.();readerCleanup?.();content?.libraryDispose?.();sourceReader?.destroy?.();dialog?.close();removeClosedDialog(dialog);document.body.classList.remove('library-focused','library-project');};
 const teacher=state.user.role==='teacher',$=s=>main.querySelector(s);
 if(picking&&!teacher)throw Error('此入口仅供教师使用');
 const memoryKey=(picking?'pack-picker:'+String(classCourse||'all')+':':'lib-last:')+state.user.id;
 const remembered=recall(memoryKey,{});
 const predictedUnit=!picking&&unitOrTopic&&!['course','directory','go'].includes(unitOrTopic)?unitOrTopic:(!picking?remembered.unit||'':'');
 // A transfer can be used only by the immediately following route. Never
 // persist course material or reuse the previous unit for a different topic.
 const current=!picking&&lesson?.owner===state.user?.id&&lesson?.unitId===unitOrTopic&&lesson?.topic===topicOrMode&&lesson?.target===location.hash?lesson:null;
 const returning=current?.returning&&!readerMode?current:null;
 const preloadedUnit=!returning&&predictedUnit?api('library/unit?unit='+encodeURIComponent(predictedUnit)).catch(()=>null):null;
 const {units:visibleUnits,classes=[]}=returning?.catalog||await api('library/catalog');if(disposed)return;
 const units=visibleUnits.filter(u=>!u.archived&&unitCourse(u));
 const enrolled=enrolledCourses(classes);
 if(!teacher && (unitOrTopic==='course'||unitOrTopic==='directory'||(!unitOrTopic && enrolled.length>1&&!units.length))){
   const requested=unitOrTopic==='course'?topicOrMode:'';
   const entry=enrolled.find(c=>c.id===requested);
   const first=entry&&units.find(u=>unitCourse(u)===requested);
   if(first){
     rememberCourse(state.user.id,requested);
     go('library/'+first.id);
     return;
   }
   main.innerHTML='<section class="course-directory"><h1>我的课程</h1><nav aria-label="已选学科">'+enrolled.map(c=>{
     const count=units.filter(u=>unitCourse(u)===c.id).length;
     // A managed course keeps its colour even when enrolment order changes.
     const hue=Array.from(c.id).reduce((value,ch)=>(value*31+ch.charCodeAt(0))%360,0);
     return '<a data-course-id="'+h(c.id)+'" style="--course-hue:'+hue+'" href="#library/course/'+encodeURIComponent(c.id)+'" '+(requested===c.id?'aria-current="page"':'')+'><strong>'+h(c.name)+'</strong><span>'+h(count?count+' 个开放单元':'教材待开放')+'</span></a>';
   }).join('')+'</nav>'+(requested?'<p role="status">'+(entry?h(entry.name)+'的教材尚未开放。':'当前未选修这门课。')+'</p>':'')+'</section>';
   if(entry)rememberCourse(state.user.id,entry.id);
   return;
 }
 if(!units.length&&picking){main.innerHTML='<section class="paper"><h1>从作业包出题</h1><p>目前还没有可用的课程作业包。</p><button type="button" data-new-assignment>返回新建作业</button></section>';main.querySelector('[data-new-assignment]').onclick=()=>go('new');return;}
 if(!units.length){main.innerHTML='<section class="library-work"><h1>课程教学包</h1><p>老师开放课程后，课件与教材会显示在这里。</p></section>';return;}
 const last={...remembered};if(!teacher&&!unitOrTopic){const preferred=selectedCourse(state.user.id,enrolled.map(c=>c.id),'');if(preferred&&unitCourse(last.unit)!==preferred){const target=units.find(u=>unitCourse(u)===preferred);if(target){last.unit=target.id;last.topic='';last.detail='';}}}
 const shortcut=unitOrTopic==='go'&&['slides','textbook','packs'].includes(topicOrMode)?topicOrMode:'';
 const resolved=shortcut?{...libraryLocation(units,last),mode:shortcut}:libraryLocation(units,last,unitOrTopic,topicOrMode,readerMode);
 if(picking){
   const target=packPickerUnit(units,unitOrTopic,last.unit,classCourse);
   const requested=Boolean(unitOrTopic),recent=target.id===last.unit;
   resolved.unitId=target.id;
   resolved.mode=!target.topics?.length&&!readerMode?'progress':['progress','exams','preview'].includes(readerMode)?readerMode:'packs';
   resolved.topicId=requested?topicOrMode:recent&&target.topics?.some(t=>t.id===last.topic)?last.topic:'';
   if(!resolved.topicId)resolved.topicId=resolved.mode==='packs'?target.topics?.[0]?.id||'all':'all';
 }
 const {unitId,topicId,mode}=resolved;viewDetail=viewDetail||(!unitOrTopic&&!picking?last.detail||'':'');
 const {unit,releases:initialReleases}=picking?{unit:units.find(u=>u.id===unitId),releases:[]}:returning?.packet||(unitId===predictedUnit&&await preloadedUnit)||await api('library/unit?unit='+encodeURIComponent(unitId));if(disposed)return;let releases=initialReleases;
 const releaseCount=()=>new Set(releases.flatMap(r=>r.classIds)).size;
 const releaseText=()=>releaseCount()?'资料开放 · '+releaseCount()+' 班':'资料未开放';
 const previewRef=mode==='preview'?packReference(viewDetail):null;
 if(topicId && topicId!=='all' && !unit.topics.some(t=>t.id===topicId)){
  const base='#'+(location.pathname.startsWith('/teacher')?'work/':'')+(picking?'assignment-packs/':'library/')+encodeURIComponent(unitId);
  main.innerHTML=`<section class="library-work"><h1>${h(unit.title)}</h1><p role="status">本单元目录中找不到主题 ${h(topicId)}，请选择要查看的主题。</p><nav class="lesson-directory" aria-label="本单元的主题">${unit.topics.map(t=>`<a href="${base}/${encodeURIComponent(t.id)}">${h(t.id+' '+(t.name||t.title||''))}</a>`).join('')}</nav></section>`;
  return;
 }
 const topic=unit.topics.find(t=>t.id===topicId)||unit.topics[0]||{id:'all',title:unit.title},group=unitCourse(unitId),unitLabel=(['igcse-0455','igcse'].includes(group)?'Section ':'Unit ')+unitIdentity(unitId).number,unitScope=topicId==='all'||!unit.topics.length;
 const cedCourse=['psychology','environmental-science'].includes(group);
 const paperLabel=cedCourse?'原卷与 Progress Check':'Unit Progress Check';
 if(!teacher)rememberCourse(state.user.id,group);
 remember(memoryKey,{unit:unitId,topic:topicId==='all'?'all':topic.id,mode,detail:viewDetail});
 const route=(t,m='')=>[picking&&m!=='bank'?'assignment-packs':'library',unitId,t,m].filter(Boolean).join('/');
 const decks=lessonDecks(unit.resources||[],topic.id);
 const readingDeck=['slides','project'].includes(mode)&&!!viewDetail;
 const selectedDeck=readingDeck?decks.find(r=>r.deckId===viewDetail):null;
 const openDeck=id=>go(route(topic.id,'slides')+'/'+encodeURIComponent(id));
 const packParent=collection=>route(collection==='topic'?topic.id:'all',collection==='topic'?'packs':collection==='exam'?'exams':'progress');
 const href=r=>'#'+(location.pathname.startsWith('/teacher')?'work/':'')+r;
 // Keep one topic in the active reader, not a cross-route response cache.
 // A normal reader open still verifies the session, catalog and unit. For a
 // direct reader link, start the authorized notes read before the large PDF.
 const focusPath=()=> 'library/focus?'+new URLSearchParams({unit:unitId,topic:topic.id});
 const reader=mode==='slides'||mode==='textbook';
 const owner=state.user.id;
 const base=href(route(topic.id));
 let preparedAt=current?.preparedAt||Date.now();
 let notes=current?.notes;
 const allowed=()=>teacher||(window.mikeExam?.scopes!=null&&!lessonLocked(window.mikeExam.scopes,group,topic.id));
 if(!picking&&!unitScope&&(reader||!mode)){
   let canPrepare=reader&&!notes;
   const invalidate=()=>{notes=null;canPrepare=false;};
   for(const name of ['pagehide','mike:signing-out','mike:lesson-change']){
     window.addEventListener(name,invalidate,{signal:events.signal});
   }
   document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidate();},{signal:events.signal});
   const prepare=()=>{
     if(!canPrepare||disposed||document.hidden||!allowed())return;
     canPrepare=false;
     const pending=api(focusPath()).catch(()=>null);
     notes=pending;
     pending.then(result=>{if(!result&&notes===pending)invalidate();});
   };
   if(!teacher)window.addEventListener('mike:exam-policy',()=>{
     if(allowed())prepare();
     else if(notes||window.mikeExam?.scopes!=null)invalidate();
   },{signal:events.signal});
   prepare();
   state.libraryTransfer=target=>{
     if(disposed||!notes||!allowed()||!content?.isConnected||state.user?.id!==owner||Date.now()-preparedAt>300000)return;
     const returning=reader&&target===base;
     const reading=target===base+'/slides'||target.startsWith(base+'/slides/')||target===base+'/textbook';
     if(!returning&&!reading)return;
     return {owner,target,unitId,topic:topic.id,notes,preparedAt,returning,
       catalog:returning?{units:visibleUnits,classes}:null,
       packet:returning?{unit,releases}:null};
   };
 }
 function openPackPreview(collection,item){
   const parent=href(packParent(collection));
   const target=route(unitScope?'all':topic.id,'preview')+'/'+encodeURIComponent(collection+':'+item.id);
   if(location.hash===parent){
     window.addEventListener('hashchange',event=>{
       if(new URL(event.newURL).hash===href(target)&&location.hash===href(target)){
         history.replaceState({...history.state,packParent:parent},'');
       }
     },{once:true});
   }
   go(target);
 }
 function returnToPacks(collection){
   const parent=href(packParent(collection));
   if(history.state?.packParent===parent)history.back();
   else location.replace(parent);
 }
 const desktopLayout=matchMedia('(min-width:901px) and (min-height:521px), (min-width:951px), (min-width:901px) and (pointer:fine)');
 function placeSlideReturn(){
   const bar=content.querySelector('.lib-reader-tools'),back=bar?.querySelector('.lib-back-interactive');
   if(back)(desktopLayout.matches?bar:bar.querySelector('.lib-reader-more > div')).prepend(back);
 }
 if(picking){
   const field=(key,label,options)=>'<label>'+label+'<select data-pack-field="'+key+'">'+options+'</select></label>';
   const option=(id,label,selected)=>'<option value="'+h(id)+'"'+(selected?' selected':'')+'>'+h(label)+'</option>';
   const setScope=(id,t,m)=>go(['assignment-packs',id,t,m].map(encodeURIComponent).join('/'));
   const courseUnits=units.filter(u=>unitCourse(u)===group);
   const paperMode=previewRef?.collection==='progress'?'progress':previewRef?.collection==='exam'?'exams':mode;
   const courseField=field('course','学科',[...libraryCourses(units)].map(([id,name])=>option(id,name,id===group)).join(''));
   const unitField=field('unit','单元',courseUnits.map(u=>option(u.id,'Unit '+unitIdentity(u.id).number,u.id===unitId)).join(''));
   const scopeField=field('scope','作业包范围',(unit.topics||[]).map(t=>option(t.id,'Topic '+t.id+' · '+(t.name||t.title||''),!unitScope&&t.id===topic.id)).join('')+option('progress',paperLabel,paperMode==='progress')+option('exams','历年真题',paperMode==='exams'));
   const backToNew=previewRef?'':'<a href="'+href('new')+'">返回新建作业</a>';
   main.innerHTML='<section class="library-work assignment-pack-picker"><header><h1>从作业包出题</h1>'+backToNew+'</header><div class="pack-scope">'+courseField+unitField+scopeField+'</div><div data-content><p role="status">正在读取作业包…</p></div><p class="lib-error" role="alert"></p></section>';
   content=$('[data-content]');
   const firstTopic=u=>setScope(u.id,u.topics?.[0]?.id||'all',u.topics?.length?'packs':'progress');
   $('[data-pack-field=course]').onchange=e=>firstTopic(units.find(u=>unitCourse(u)===e.target.value));
   $('[data-pack-field=unit]').onchange=e=>firstTopic(units.find(u=>u.id===e.target.value));
   $('[data-pack-field=scope]').onchange=e=>{
     const value=e.target.value;
     if(value==='exams')setScope(courseUnits[0].id,'all','exams');
     else if(value==='progress')setScope(unitId,'all','progress');
     else setScope(unitId,value,'packs');
   };
 }else mountLibraryShell();
 function mountLibraryShell(){
  const navGo=(u,t,m)=>{
    if(main.querySelector('.directory-open')) setDirectory(false,true);
    go(['library',u,t,m].filter(Boolean).join('/'));
  };
  const activeMode=readingDeck?'review':['progress','exams','preview'].includes(mode)?'packs':mode;
  const shortLabels={'':'重点',board:'便签',bank:'题单'};
  const tabs=teacher?[['','学习重点'],['slides','课件'],['textbook','教材'],['packs','作业包'],['board','本章便签'],['bank','本课预设题单与核对']]:[['','学习重点'],['slides','课件'],['textbook','教材'],['practice','作业包'],['board','本章便签']];
  if(decks.length&&!unitScope)tabs.splice(2,0,['review','复习']);
  const labels=libraryCourses(units),availableCourses=[...labels.keys()];
  const renderTab=([m,title])=>{
    const short=shortLabels[m];
    const label=short?`<span class="lib-tab-title">${title}</span><span class="lib-tab-short" aria-hidden="true">${short}</span>`:title;
    return `<button data-view="${m}" aria-label="${title}" aria-current="${activeMode===m?'page':'false'}">${label}</button>`;
  };
  function courseSelector(){
    if(!teacher)return subjectSwitcher(availableCourses,group,{labels,className:'lib-course-tabs',attribute:'course'});
    const current=h(subjectInfo(group)?.english||labels.get(group)||courseLabel(group));
    if(availableCourses.length===1)return `<div class="lib-course-static">${current}</div>`;
    return `<details class="lib-course-picker">
      <summary aria-label="切换课程，当前为 ${current}"><span>${current}</span>${handdrawnIcon('chevron')}</summary>
      <div class="lib-choice-menu" data-match-trigger role="group" aria-label="切换课程">
        ${availableCourses.map(id=>`<button type="button" data-course="${h(id)}" aria-pressed="${id===group}">${h(subjectInfo(id)?.english||labels.get(id))}</button>`).join('')}
      </div>
    </details>`;
  }
  function slideDownloads(){
    if(!teacher)return '';
    const files=unit.resources.filter(r=>r.kind==='pptx'&&r.fileId&&(!r.topicId||r.topicId===topic.id));
    const link=(file,label)=>`<a download href="/api/homework/files/${encodeURIComponent(file.fileId)}?download=1">${h(label)}</a>`;
    if(readingDeck){
      const original=selectedDeck&&unit.resources.find(r=>r.kind==='presentation-original'&&r.audience==='teacher'&&r.deckId===selectedDeck.deckId);
      return original?link(original,'下载原始 '+(original.format==='ppt'?'PPT':'PPTX')):'';
    }
    if(!files.length)return '';
    if(files.length===1)return link(files[0],'下载原始 PPTX');
    return `<details class="lib-slide-downloads"><summary>课件下载${handdrawnIcon('chevron')}</summary>
      <div class="lib-choice-menu">${files.map((file,i)=>link(file,(i+1)+'. '+(file.title||file.name||'原始 PPTX'))).join('')}</div></details>`;
  }
  const tree=()=>`${!teacher&&enrolled.length>1?'<a href="#library/directory">我的课程</a>':''}${courseSelector()}<nav class="lib-unit-tree" aria-label="课程目录">${units.filter(u=>unitCourse(u)===group).map(u=>`<details ${u.id===unitId?'open':''}><summary>${h(u.title.replace(/^(?:AP (?:(?:Micro|Macro)economics|Chemistry|Psychology|Environmental Science)|CIE IGCSE (?:Economics )?(?:0455)?)\s+/,''))}</summary><div>${(u.topics||[]).map(t=>`<button data-unit-topic="${u.id}/${t.id}" ${u.id===unitId&&t.id===topic.id&&!unitScope?'aria-current="page"':''}><b>${h(t.id)}</b><span>${h(t.name||t.title)}</span></button>`).join('')}${teacher?`<button data-unit-topic="${u.id}/all" data-target-mode="progress" ${u.id===unitId&&unitScope&&(mode==='progress'||previewRef?.collection==='progress')?'aria-current="page"':''}>${cedCourse?'原卷与 Progress Check':'Progress Check'}</button>`:''}</div></details>`).join('')}${teacher?`<button class="lib-exam-nav" data-exams ${unitScope&&(mode==='exams'||previewRef?.collection==='exam')?'aria-current="page"':''}>历年真题</button>`:''}</nav>`;
  main.innerHTML=`<section class="library-work" data-reading="${['slides','textbook','project'].includes(mode)}"><div class="lib-mobile-context"><button data-directory aria-expanded="false" aria-label="选择课程、单元和主题">${h(subjectInfo(group)?.english||unit.courseName||courseLabel(group))} / ${unitLabel} / ${unitScope?'Papers':topic.id} <span>⌄</span></button><div class="lib-teacher-actions">${teacher?`<button type="button" class="lib-release-button" data-open="${releaseCount()>0}" data-release>${releaseCount()?`资料开放 · ${releaseCount()} 班`:'开放资料与题库'}</button>`:''}${slideDownloads()}</div></div><div class="lib-layout"><aside class="lib-directory">${tree()}</aside><div class="lib-content"><header class="lib-topic-heading"><h1>${unitScope?(mode==='exams'||previewRef?.collection==='exam'?h(subjectInfo(group)?.english||unit.courseName||courseLabel(group))+' · Past Papers':unitLabel+(mode==='bank'?' · Question Bank':cedCourse?' · 原卷与 Progress Check':' · Progress Check')):h(topic.id+' '+(topic.name||topic.title))}</h1>${unitScope?'':`<span>${h(topic.bigIdea||'')}</span>`}</header><nav class="lib-tabs" aria-label="本课内容">${tabs.map(renderTab).join('')}</nav><div data-content></div></div></div><p class="lib-error" role="alert"></p></section>`;
  if(!teacher){
    const view=$('.library-work');
    view.dataset.mikeCourse=group;
    if(!unitScope)view.dataset.mikeTopic=topic.id;
    view.dataset.mikeRoute=location.hash;
    window.dispatchEvent(new Event('mike:course-change'));
  }
  content=$('[data-content]');
  // Keep one set of controls in normal flow: beside the heading on desktop,
  // beside the directory selector on mobile. Neither can cover the Big Idea.
  const actions=$('.lib-teacher-actions');
  function placeActions(){
    if(disposed)return;
    (desktopLayout.matches?$('.lib-topic-heading'):$('.lib-mobile-context')).append(actions);
    placeSlideReturn();
  }
  placeActions();desktopLayout.addEventListener('change',placeActions,{signal:events.signal});
  if(state.libraryTabFocus){const next=state.libraryTabFocus;delete state.libraryTabFocus;if(next.unit===unitId&&next.mode===activeMode)state.restoreView=()=>{const button=[...main.querySelectorAll('[data-view]')].find(b=>b.dataset.view===activeMode);button?.focus({preventScroll:true});button?.scrollIntoView({block:'nearest',inline:'nearest'});};}
  if(teacher){
    const closeChoices=bindDisclosureMenus(main,'.lib-course-picker,.lib-slide-downloads');
    events.signal.addEventListener('abort',closeChoices,{once:true});
  }
  const coursePicker=$('.lib-course-picker');
  coursePicker?.addEventListener('toggle',()=>{
    if(coursePicker.open){
      const panel=coursePicker.querySelector('.lib-choice-menu'),current=panel.querySelector('[aria-pressed=true]');
      if(current)panel.scrollTop=current.getBoundingClientRect().top-panel.getBoundingClientRect().top+panel.scrollTop-(panel.clientHeight-current.offsetHeight)/2;
    }
  });
  coursePicker?.addEventListener('keydown',event=>{
    if(!coursePicker.open||!['ArrowUp','ArrowDown','Home','End'].includes(event.key))return;
    event.preventDefault();
    const items=[...coursePicker.querySelectorAll('[data-course]')];
    const current=items.indexOf(document.activeElement);
    let next=current<0?items.findIndex(b=>b.getAttribute('aria-pressed')==='true')
      :current+(event.key==='ArrowDown'?1:-1);
    if(event.key==='Home')next=0;
    if(event.key==='End')next=items.length-1;
    items[(next+items.length)%items.length].focus();
  });
  $('.lib-slide-downloads')?.addEventListener('click',e=>{
    if(e.target.closest('a'))e.currentTarget.open=false;
  });
  const bindTree=root=>{
    root.querySelectorAll('[data-unit-topic]').forEach(b=>b.onclick=()=>{const [u,t]=b.dataset.unitTopic.split('/');navGo(u,t,b.dataset.targetMode||(['progress','exams','preview'].includes(mode)?'packs':mode==='project'?'slides':mode));});
    root.querySelectorAll('[data-course]').forEach(b=>b.onclick=()=>{
      if(coursePicker&&b.dataset.course===group){
        coursePicker.open=false;
        coursePicker.querySelector('summary').focus({preventScroll:true});
        return;
      }
      const u=units.find(u=>unitCourse(u)===b.dataset.course);
      if(u)navGo(...libraryCourseTarget(u,mode,previewRef?.collection));
    });
    root.querySelector('[data-exams]')?.addEventListener('click',()=>navGo(group+'-unit-1','all','exams'));
  };
  if(!teacher){
    for(const tab of main.querySelectorAll('.lib-course-tabs')){
      for(const c of enrolled.filter(c=>!availableCourses.includes(c.id))){
        const button=document.createElement('button');button.type='button';button.setAttribute('aria-pressed','false');
        button.textContent=c.name+' · 暂无教学包';
        button.onclick=()=>go('library/course/'+encodeURIComponent(c.id));
        tab.append(button);
      }
    }
  }
  bindTree(main);
  if(!teacher && state.openReceipt){
    const practice=new URLSearchParams({course:group,topics:unit.topics.map(t=>t.id).join(',')});
    const related=new URLSearchParams({unit:unitId,course:group});
    $('.lib-content').insertAdjacentHTML('beforeend','<nav class="v2-review"><a href="#self-practice?'+h(practice.toString())+'">本单元专项模考</a><a href="#assignments?'+h(related.toString())+'">关联作业</a></nav>');
    api('learning/my-report?'+new URLSearchParams({course:group,view:'chapters',coverage:'1'}),{signal:events.signal}).then(({topics})=>{
      if(disposed)return;
      for(const b of main.querySelectorAll('[data-unit-topic]')){
        const t=topics.find(t=>b.dataset.unitTopic===t.unit+'/'+t.id);
        if(t?.rate!=null){
          const tag=document.createElement('small');tag.className='v2-mastery';tag.textContent=t.rate+'%';b.append(tag);
        }
      }
    }).catch(()=>{});
  }
  const directory=$('.lib-directory'), toggleDirectory=$('[data-directory]'), courseBody=$('.lib-content');
  directory.id='library-directory';toggleDirectory.setAttribute('aria-controls',directory.id);
  function setDirectory(open,restore=false){
    if(!open&&coursePicker)coursePicker.open=false;
    $('.library-work').classList.toggle('directory-open',open);
    toggleDirectory.setAttribute('aria-expanded',String(open));
    courseBody.inert=open;
    if(restore)toggleDirectory.focus({preventScroll:true});
  }
  toggleDirectory.onclick=()=>setDirectory(toggleDirectory.getAttribute('aria-expanded')!=='true');
  desktopLayout.addEventListener('change',()=>setDirectory(false),{signal:events.signal});
  document.addEventListener('pointerdown',e=>{
    if(toggleDirectory.getAttribute('aria-expanded')==='true'&&!directory.contains(e.target)&&!toggleDirectory.contains(e.target))setDirectory(false);
  },{signal:events.signal});
  document.addEventListener('keydown',e=>{
    if(toggleDirectory.getAttribute('aria-expanded')!=='true')return;
    if(e.key==='Escape'){e.preventDefault();setDirectory(false,true);return;}
    if(e.key!=='Tab')return;
    const items=[toggleDirectory,...Array.from(directory.querySelectorAll('summary,button:not(:disabled),a[href]')).filter(el=>el.getClientRects().length)];
    const next=(items.indexOf(document.activeElement)+(e.shiftKey?-1:1)+items.length)%items.length;
    e.preventDefault();items[next].focus();
  },{signal:events.signal});
  main.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{const m=b.dataset.view;if(m==='review'){if(!selectedDeck)openDeck(decks[0].deckId);return;}if(m==='packs'&&unitScope){go(route('all',mode==='exams'||previewRef?.collection==='exam'?'exams':'progress'));return;}go(route(unitScope&&m==='bank'?'all':topic.id,m));});
  main.addEventListener('keydown',e=>{if(e.target.matches('[data-view]')&&['ArrowLeft','ArrowRight'].includes(e.key)){const buttons=[...main.querySelectorAll('[data-view]')],i=buttons.indexOf(e.target),n=(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;e.preventDefault();state.libraryTabFocus={unit:unitId,mode:buttons[n].dataset.view};buttons[n].click();}},{signal:events.signal});
  main.querySelectorAll('[data-release]').forEach(button=>button.addEventListener('click',()=>release(button),{signal:events.signal}));
 }
 const error=e=>{if(!disposed)$('.lib-error').textContent=e.message;};
 const courseExam=['english-lang','physics-c-em'].includes(group)&&(mode==='exams'||previewRef?.collection==='exam');
 async function getQuestions(withHistory=false){
  if(!questions||(withHistory&&questions.some(q=>!Array.isArray(q.assignmentHistory)))){
   const usage=withHistory||['bank','preview'].includes(mode)?'&usage=1':'';
   const scope=courseExam?'&examScope=1':
    cedCourse&&(mode==='progress'||previewRef?.collection==='progress')?'&paperScope=1':
    mode==='packs'||previewRef?.collection==='topic'?'&packScope=1':
    mode==='bank'?'&topicScope=1':'';
   questions=(await api('library/questions?unit='+unitId+usage+scope)).questions;
  }
  return questions;
 }
 async function getSources(){if(!sources)sources=(await api('library/sources?unit='+unitId)).sources;return sources;}
 async function getAssessmentPacks(){if(!assessmentPacksCache){try{assessmentPacksCache=(await api('library/assessment-packs?unit='+encodeURIComponent(unitId))).packs||[];}catch{assessmentPacksCache=[];}}return assessmentPacksCache;}
 async function resolvedPacks(qs,collection){
  const built=assignmentPacks(qs,{topic:topic.id,course:group,unitLabel,collection});
  if(!teacher||group!=='igcse-0455'||!['topic','progress'].includes(collection))return built;
  const templates=await getAssessmentPacks();
  if(disposed)return built;
  const matched=templates.filter(p=>collection==='topic'?p.topic===topic.id:!p.topic);
  if(!matched.length)return built;
  const byId=new Map(qs.map(q=>[q.id,q]));
  const cieItems=matched.map(p=>{
    const qids=Array.isArray(p.questionIds)?p.questionIds:[];
    const pending=qids.filter(id=>byId.has(id)&&byId.get(id).status!=='ready').length;
    return {
      id:'cie-'+p.id,
      title:p.title,
      note:[p.ao?`AO${p.ao}`:'',p.maxPoints?`${p.maxPoints} 分`:''].filter(Boolean).join(' · ')||'剑桥 0455 作业包',
      skillTopic:p.topic||'',
      questionIds:qids,
      count:qids.length,
      pending,
      ready:pending===0,
      assessmentCategory:p.topic?'homework':'unit-test',
    };
  });
  return [...cieItems,...built];
 }
 async function overview(){
  boardCleanup?.();boardCleanup=null;
  content.innerHTML='<div data-topic-focus><p role="status">正在加载学习重点…</p></div>';
  const host=content.querySelector('[data-topic-focus]');
  const focusTopic=topic.id;
  let lockKey,lockRequest=0;
  async function showLocked(scopes){
    const key=JSON.stringify(scopes);
    if(key===lockKey)return;
    lockKey=key;
    const request=++lockRequest;
    host.textContent=examFocusMessage;
    const valid=()=>request===lockRequest&&!disposed&&host.isConnected&&host.hasAttribute('data-exam-blocked');
    const resume=(label,target)=>{
      const a=document.createElement('a');a.className='resume-locked';a.href='#self-practice'+target;
      a.textContent=label+' ›';host.append(a);
    };
    try{
      const {attempts}=await api('self-practice/attempts');
      if(!valid())return;
      const matches=attempts.filter(a=>a.status==='active'&&a.course===group&&a.topicIds?.includes(focusTopic));
      const dates=matches.map(a=>new Date(a.startedAt||a.createdAt).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}));
      for(const [index,a] of matches.entries()){
        const stamp=dates[index];
        const date=dates.indexOf(stamp)===dates.lastIndexOf(stamp)?stamp:stamp+' ('+(index+1)+')';
        resume(matches.length===1?'继续这场模考':date+' · '+focusTopic+' · '+a.questionCount+' 题 继续','/attempt/'+encodeURIComponent(a.id));
      }
      if(matches.length)return;
    }catch{if(!valid())return;}
    resume('查看进行中的模考','?course='+encodeURIComponent(group)+'&active=1');
  }
  if(!teacher&&!guardLesson(host,group,focusTopic,overview,showLocked))return;
  try{
   const prepared=notes;
   notes=null;
   const cached=prepared&&await prepared;
   if(disposed||!host.isConnected||host.hasAttribute('data-exam-blocked'))return;
   const packet=cached||await api(focusPath());
   const {focus}=packet,anchor=new URLSearchParams(location.search).get('focus');
   if(disposed||!host.isConnected||host.hasAttribute('data-exam-blocked'))return;
   if(!cached)preparedAt=Date.now();
   notes=packet;
   host.innerHTML=focusMarkup(focus);
   bindExamples(host,focus?.examples);
   if(unitId==='micro-unit-2'&&['2.1','2.6'].includes(topic.id)){
     const {mountDemandLab}=await import('./demand-lab.js');
     if(disposed||!host.isConnected||host.hasAttribute('data-exam-blocked'))return;
     const lab=document.createElement('div');host.append(lab);mountDemandLab(lab,{teacher});
   }
   revealFocus(host,'focus-'+anchor)?.scrollIntoView({block:'start'});
  }catch(e){if(!disposed&&host.isConnected){if(e.status===423){host.dataset.examBlocked='';void showLocked(window.mikeExam?.scopes||[]);return;}host.innerHTML='<p role="alert">学习重点暂时无法加载。</p><button type="button">重试</button>';host.querySelector('button').onclick=overview;}}
 }

 const BOARD_LABEL={discovery:'发现',key:'重点',question:'疑问',resource:'资源',teacher:'老师提示'};
 const boardTopic=()=>unitScope?'all':topic.id;
 const timeAgo=iso=>{const ms=Date.now()-Date.parse(iso||'');if(!Number.isFinite(ms)||ms<60000)return '刚刚';const m=Math.floor(ms/60000);if(m<60)return m+' 分钟前';const h=Math.floor(m/60);if(h<24)return h+' 小时前';const d=Math.floor(h/24);return d<7?d+' 天前':new Date(iso).toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'});};
 function boardMarkup(){
  const kinds=Object.entries(BOARD_LABEL).filter(([k])=>teacher||k!=='teacher').map(([k,label])=>`<button type="button" class="lib-board-kind" data-board-kind-pick="${k}" aria-pressed="${k==='discovery'}">${label}</button>`).join('');
  return `<section class="lib-board" data-board data-topic="${h(boardTopic())}" aria-label="本章便签">
   <header class="lib-board-head"><div><h2>本章便签</h2><p class="lib-board-meta" data-board-meta>正在加载便签…</p></div><button type="button" class="lib-board-all" data-board-all>全部便签</button></header>
   <form class="lib-board-composer" data-board-form>
    <label class="lib-board-body"><span class="sr-only">便签内容</span><textarea data-board-body maxlength="1000" rows="2" placeholder="写下这一章的发现、疑问或补充资料…"></textarea></label>
    <div class="lib-board-tools"><div class="lib-board-kinds" role="group" aria-label="便签类型">${kinds}</div><label class="lib-board-attach">＋ 图片/PDF<input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" multiple hidden data-board-files></label><span class="lib-board-filelist" data-board-filelist></span><span class="lib-board-count" data-board-count>0/1000</span><button type="submit" class="lib-board-publish" data-board-publish>发布便签</button></div>
    <p class="lib-board-error" data-board-error role="alert"></p>
   </form>
   <div class="lib-board-filters" data-board-filters role="group" aria-label="筛选便签"></div>
   <div class="lib-board-new" data-board-new hidden><button type="button" data-board-newclick>有 <b>0</b> 条新便签</button></div>
   <div class="lib-board-shelf" data-board-shelf></div>
   <p class="lib-board-empty" data-board-empty hidden>还没有便签，先写下这一章的第一条发现吧。</p>
  </section>`;
 }
 function boardCard(n,{full=false}={}){
  const imgs=(n.attachments||[]).filter(a=>a.mime?.startsWith('image/')).length,pdfs=(n.attachments||[]).filter(a=>a.mime==='application/pdf').length;
  return `<article class="lib-board-card${n.pinned?' is-pinned':''}" data-board-note="${h(n.id)}" data-kind="${h(n.kind)}" tabindex="0" role="button" aria-label="打开 ${h(n.authorName)} 的便签">
   <header><span class="lib-board-ava">${h((n.authorName||'?').slice(0,1))}</span><div class="lib-board-who"><b>${h(n.authorName)}</b><small>${n.authorLeft?'<em>已离开班级</em>':h(n.authorClassLabel||'')}${n.authorLeft||n.authorClassLabel?' · ':''}${timeAgo(n.createdAt)}</small></div><span class="lib-board-tag">${n.authorRole==='teacher'?'老师提示':BOARD_LABEL[n.kind]||'便签'}</span></header>
   <p class="lib-board-text">${highlightText(n.body,'')}</p>
   ${(imgs||pdfs)?`<div class="lib-board-files">${imgs?`<span>${handdrawnIcon('image','ui-icon')} ${imgs} 张图片</span>`:''}${pdfs?`<span>${handdrawnIcon('pdf','ui-icon')} PDF</span>`:''}</div>`:''}
   <footer><button type="button" class="lib-board-useful${n.usefulByMe?' is-on':''}" data-board-useful aria-pressed="${n.usefulByMe?'true':'false'}">有用 ${n.useful||0}</button><span>${n.pinned?'已置顶':''}</span></footer>
   ${full?'':''}
  </article>`;
 }
 function boardSkeleton(){return '<div class="lib-board-loading" aria-hidden="true"><span></span><span></span><span></span></div>';}
 async function mountBoard(){
  const root=$('[data-board]');if(!root)return;
  const st={unitId,topicId:boardTopic(),kind:'all',sort:'latest',notes:[],counts:{},total:0,newCount:0,es:null};
  const el={meta:root.querySelector('[data-board-meta]'),shelf:root.querySelector('[data-board-shelf]'),empty:root.querySelector('[data-board-empty]'),filters:root.querySelector('[data-board-filters]'),newbox:root.querySelector('[data-board-new]'),form:root.querySelector('[data-board-form]'),body:root.querySelector('[data-board-body]'),count:root.querySelector('[data-board-count]'),filelist:root.querySelector('[data-board-filelist]'),files:root.querySelector('[data-board-files]'),error:root.querySelector('[data-board-error]'),publish:root.querySelector('[data-board-publish]')};
  let pickedKind=teacher?'teacher':'discovery';let chosenFiles=[];
  const qsObj=()=>new URLSearchParams({unit:st.unitId,topic:st.topicId,kind:st.kind,sort:st.sort,limit:'20'});
  const paintKinds=()=>{root.querySelectorAll('[data-board-kind-pick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.boardKindPick===pickedKind)));};
  const paintCounts=()=>{const total=st.counts.all||0;el.meta.textContent=total?`${total} 条便签${teacher?` · ${st.counts.teacher||0} 条老师提示`:''}`:'本章还没有便签';el.filters.innerHTML=`<button type="button" class="lib-board-filter${st.kind==='all'?' is-on':''}" data-board-filter="all" aria-pressed="${st.kind==='all'}">全部 ${st.counts.all||0}</button>`+['teacher','discovery','key','question','resource'].filter(k=>k!=='teacher'||(st.counts.teacher||0)>0).map(k=>`<button type="button" class="lib-board-filter${st.kind===k?' is-on':''}" data-board-filter="${k}" aria-pressed="${st.kind===k}">${BOARD_LABEL[k]} ${st.counts[k]||0}</button>`).join('');};
  const paintShelf=()=>{el.shelf.innerHTML=st.notes.length?st.notes.map(n=>boardCard(n)).join(''):'';el.empty.hidden=st.notes.length>0;el.empty.textContent=st.kind==='all'?'还没有便签，先写下这一章的第一条发现吧。':'这个筛选下还没有便签。';};
  const paintNew=()=>{el.newbox.hidden=st.newCount===0;el.newbox.querySelector('b').textContent=String(st.newCount);};
  async function load(){
   el.shelf.innerHTML=boardSkeleton();el.empty.hidden=true;
   try{const data=await api('library/board?'+qsObj());if(disposed)return;st.notes=data.notes||[];st.counts=data.counts||{};st.total=data.total||0;st.newCount=0;paintCounts();paintShelf();paintNew();}
   catch(e){el.shelf.innerHTML='';el.empty.hidden=false;el.empty.textContent=e.message||'便签加载失败';}
  }
  function refreshCountsOnly(){api('library/board?'+qsObj()).then(d=>{st.counts=d.counts||{};st.total=d.total||0;paintCounts();}).catch(()=>{});}
  function openDetail(n){
   const att=(n.attachments||[]).map(a=>a.mime?.startsWith('image/')?`<a class="lib-board-img" href="/api/homework/files/${encodeURIComponent(a.fileId)}" target="_blank" rel="noopener"><img decoding="async" src="/api/homework/files/${encodeURIComponent(a.fileId)}?thumb=1" alt="${h(a.name)}" loading="lazy"></a>`:`<a class="lib-board-pdf" href="/api/homework/files/${encodeURIComponent(a.fileId)}" target="_blank" rel="noopener">${handdrawnIcon('pdf','ui-icon')} ${h(a.name)}</a>`).join('');
   const reportForm=`<form class="lib-board-report" data-board-reportform hidden><label>举报原因<select name="reason"><option>与本章无关</option><option>不友善内容</option><option>疑似广告</option><option>其他</option></select></label><textarea name="detail" maxlength="200" placeholder="补充说明（可选）"></textarea><div><button type="submit">提交举报</button><button type="button" data-board-reportcancel>取消</button></div></form>`;
   const moderate=teacher?`<div class="lib-board-moderate"><button type="button" data-board-pin>${n.pinned?'取消置顶':'置顶'}</button><button type="button" data-board-hide>${n.status==='hidden'?'恢复显示':'隐藏'}</button></div>`:'';
   openSheet('便签详情',`<article class="lib-board-detail"><header><span class="lib-board-ava">${h((n.authorName||'?').slice(0,1))}</span><div><b>${h(n.authorName)}</b><small>${n.authorLeft?'已离开班级':h(n.authorClassLabel||'')} · ${timeAgo(n.createdAt)} · ${n.authorRole==='teacher'?'老师提示':BOARD_LABEL[n.kind]||''}</small></div></header><p class="lib-board-full">${highlightText(n.body,'')}</p>${att?`<div class="lib-board-attachments">${att}</div>`:''}<footer><button type="button" data-board-useful2 class="${n.usefulByMe?'is-on':''}">有用 ${n.useful||0}</button>${(n.mine||teacher)?'':`<button type="button" data-board-reportopen>举报</button>`}${moderate}</footer>${reportForm}</article>`,d=>{
    d.querySelector('[data-board-useful2]')?.addEventListener('click',async e=>{const b=e.currentTarget;b.disabled=true;try{const out=await post(`library/board/${n.id}/useful`,{});b.textContent='有用 '+out.useful;b.classList.toggle('is-on',!!out.active);}catch(err){toast(err.message);}finally{b.disabled=false;}});
    d.querySelector('[data-board-reportopen]')?.addEventListener('click',()=>{d.querySelector('[data-board-reportform]').hidden=false;});
    d.querySelector('[data-board-reportcancel]')?.addEventListener('click',()=>{d.querySelector('[data-board-reportform]').hidden=true;});
    d.querySelector('[data-board-reportform]')?.addEventListener('submit',async ev=>{ev.preventDefault();const f=ev.currentTarget;const reason=new FormData(f).get('reason');const detail=String(new FormData(f).get('detail')||'').trim();try{await post(`library/board/${n.id}/report`,{reason:detail?reason+'：'+detail:reason});toast('已提交举报，老师会尽快处理');d.close();}catch(err){toast(err.message);}});
    d.querySelector('[data-board-pin]')?.addEventListener('click',async ev=>{const button=ev.currentTarget;button.disabled=true;try{await api(`library/board/${n.id}`,{method:'PATCH',body:{pinned:!n.pinned}});toast(n.pinned?'已取消置顶':'已置顶');d.close();removeClosedDialog(d);load();}catch(err){toast(err.message);button.disabled=false;}});
    d.querySelector('[data-board-hide]')?.addEventListener('click',async ev=>{const button=ev.currentTarget;button.disabled=true;try{await api(`library/board/${n.id}`,{method:'PATCH',body:{status:n.status==='hidden'?'visible':'hidden'}});toast(n.status==='hidden'?'已恢复显示':'已隐藏便签');d.close();removeClosedDialog(d);load();}catch(err){toast(err.message);button.disabled=false;}});
   },'lib-board-detail');
  }
  function openAll(){
   const kinds=['all','teacher','discovery','key','question','resource'];
   openSheet('全部便签',`<div class="lib-board-allwrap"><div class="lib-board-allbar"><input type="search" data-board-search placeholder="搜索便签或同学" aria-label="搜索便签"><div class="lib-board-allfilters">${kinds.map(k=>`<button type="button" data-board-allkind="${k}" class="${k==='all'?'is-on':''}">${k==='all'?'全部':BOARD_LABEL[k]}</button>`).join('')}</div><select data-board-sort aria-label="排序"><option value="latest">最新</option><option value="useful">最多有用</option></select></div><div class="lib-board-alllist" data-board-alllist>${boardSkeleton()}</div></div>`,d=>{
    let kind='all',sort='latest',q='',timer;
    const list=d.querySelector('[data-board-alllist]');
    const render=async()=>{list.innerHTML=boardSkeleton();try{const params=new URLSearchParams({unit:st.unitId,topic:st.topicId,kind,sort,limit:'50'});if(q)params.set('q',q);const data=await api('library/board?'+params);list.innerHTML=(data.notes||[]).map(n=>boardCard(n,{full:true})).join('')||'<p class="lib-board-empty">没有匹配的便签。</p>';list.querySelectorAll('[data-board-note]').forEach(card=>{const n=(data.notes||[]).find(x=>x.id===card.dataset.boardNote);card.addEventListener('click',()=>{if(n)openDetail(n);});card.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(n)openDetail(n);}});});}catch(e){list.innerHTML=`<p class="lib-board-empty">${h(e.message)}</p>`;}};
    d.querySelector('[data-board-search]').addEventListener('input',e=>{clearTimeout(timer);q=e.target.value.trim();timer=setTimeout(render,250);});
    d.querySelectorAll('[data-board-allkind]').forEach(b=>b.onclick=()=>{kind=b.dataset.boardAllkind;d.querySelectorAll('[data-board-allkind]').forEach(x=>x.classList.toggle('is-on',x===b));render();});
    d.querySelector('[data-board-sort]').onchange=e=>{sort=e.target.value;render();};
    render();
   },'lib-board-dialog');
  }
  // composer
  el.body.addEventListener('input',()=>{el.count.textContent=el.body.value.length+'/1000';});
  root.querySelectorAll('[data-board-kind-pick]').forEach(b=>b.onclick=()=>{pickedKind=b.dataset.boardKindPick;paintKinds();});
  el.files.addEventListener('change',()=>{chosenFiles=[...el.files.files].slice(0,5);el.filelist.textContent=chosenFiles.map(f=>f.name).join('、');});
  el.form.addEventListener('submit',async e=>{e.preventDefault();const body=el.body.value.trim();if(!body){el.error.textContent='先写点什么再发布。';return;}const images=chosenFiles.filter(f=>f.type!=='application/pdf').length,pdfs=chosenFiles.filter(f=>f.type==='application/pdf').length;if(images>4||pdfs>1){el.error.textContent='最多 4 张图片和 1 个 PDF。';return;}if(chosenFiles.some(f=>f.size>(f.type==='application/pdf'?25:8)*1024*1024)){el.error.textContent='文件过大：图片最多 8MB，PDF 最多 25MB。';return;}el.error.textContent='';el.publish.disabled=true;el.publish.textContent='发布中…';try{const attachments=[];for(const file of chosenFiles){const res=await fetch('/api/homework/files?purpose=board&name='+encodeURIComponent(file.name),{method:'POST',credentials:'same-origin',headers:{'X-CSRF-Token':state.csrf},body:file});const data=await res.json();if(!res.ok)throw new Error(data.error||'附件上传失败');attachments.push({fileId:data.file.id,name:data.file.name,mime:data.file.mime,size:data.file.size});}await post('library/board',{unitId:st.unitId,topicId:st.topicId,body,kind:pickedKind,attachments});el.body.value='';el.count.textContent='0/1000';chosenFiles=[];el.files.value='';el.filelist.textContent='';toast('已发布便签');await load();}catch(err){el.error.textContent=err.message;}finally{el.publish.disabled=false;el.publish.textContent='发布便签';}});
  el.shelf.addEventListener('click',e=>{const useful=e.target.closest('[data-board-useful]');const card=e.target.closest('[data-board-note]');if(useful&&card){e.stopPropagation();const n=st.notes.find(x=>x.id===card.dataset.boardNote);if(!n)return;useful.disabled=true;post(`library/board/${n.id}/useful`,{}).then(out=>{useful.textContent='有用 '+out.useful;useful.classList.toggle('is-on',!!out.active);n.useful=out.useful;n.usefulByMe=out.active;}).catch(err=>toast(err.message)).finally(()=>{useful.disabled=false;});return;}if(card){const n=st.notes.find(x=>x.id===card.dataset.boardNote);if(n)openDetail(n);}});
  el.filters.addEventListener('click',e=>{const b=e.target.closest('[data-board-filter]');if(!b)return;st.kind=b.dataset.boardFilter;load();});
  el.newbox.addEventListener('click',()=>load());
  root.querySelector('[data-board-all]').addEventListener('click',openAll);
  paintKinds();paintNew();await load();
  if(disposed || !root.isConnected)return;
  try{const es=new EventSource(`/api/homework/library/board/stream?unit=${encodeURIComponent(st.unitId)}&topic=${encodeURIComponent(st.topicId)}`);es.addEventListener('update',()=>{st.newCount+=1;paintNew();refreshCountsOnly();});es.addEventListener('report',()=>{refreshCountsOnly();});st.es=es;}catch{}
  boardCleanup=()=>{try{st.es?.close();}catch{}};
 }
 async function openSheet(title,markup,bind,extraClass='',source){
  const active=source||document.activeElement,trigger=active?.closest('details')?.querySelector(':scope > summary')||active;
  dialog?.close();
  removeClosedDialog(dialog);
  const sheet=document.createElement('dialog');
  dialog=sheet;
  sheet.className='lib-dialog';
  sheet.setAttribute('aria-labelledby','library-dialog-title');
  sheet.innerHTML=`<header><h2 id="library-dialog-title">${h(title)}</h2><button type="button" data-close aria-label="关闭面板">×</button></header>${markup}`;
  if(extraClass)sheet.classList.add(extraClass);
  document.body.append(sheet);
  sheet.querySelector('[data-close]').onclick=()=>sheet.close();
  sheet.addEventListener('click',e=>{
    if(e.target!==sheet||sheet.querySelector('form, textarea, [contenteditable=true]'))return;
    const r=sheet.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close();
  });
  const restoreFocus=()=>{
    if(disposed||dialog?.open)return;
    const back=source&&!trigger?.getClientRects().length?
      [...main.querySelectorAll('[data-release]')].find(el=>el.getClientRects().length):trigger;
    if(back?.isConnected)back.focus({preventScroll:true});
  };
  if(sheet.querySelector('.lib-publish:not(.access-form)'))showPaperStep(sheet,null,restoreFocus);
  else {
    sheet.addEventListener('close',restoreFocus,{once:true});
    sheet.showModal();
  }
  bind?.(sheet);
 }
  async function release(trigger){try{
   const classes=(await api('classes')).classes;if(disposed)return;
   const opened=new Set(releases.flatMap(r=>r.classIds));
   const scope=(subjectInfo(group)?.full||unit.courseName||courseLabel(group))+' · '+unitLabel;
   const picker=accessPicker(classes,opened,h,{
     available:'选择班级',locked:'已开放',empty:'暂无可用班级，请先在「班级与学生」中确认。',
     action:'确认开放',countLabel:n=>`新增开放 ${n} 个班级`
   });
   const ai=['micro','macro'].includes(group)&&!unitScope&&unit.topics.some(t=>t.id===topic.id);
   const tabs=ai?'<div class="tutor-tabs"><button type="button" aria-pressed="true">单元开放</button><button type="button" data-tutor aria-pressed="false">AI 资料</button></div>':'';
   openSheet('资料开放',`${tabs}<form class="lib-publish access-form">
     <div class="access-body">
       <div class="access-scope"><strong>${h(scope)}</strong>
         <p>开放本单元的课件、教材和自主模考题库。</p>
         <p>参考答案与私人批注不公开，作业需另行布置。</p>
       </div>
       ${picker.list}
     </div>${picker.footer}
   </form>${ai?'<section class="tutor-pane" hidden><div role="status"></div><div data-list></div></section>':''}`,d=>{
     materialPanel(d,{topic:topic.id,path:'library/tutor-materials?'+new URLSearchParams({unit:unitId,topic:topic.id}),api,post});
     bindAccessPicker(d.querySelector('form'),picker,async classIds=>{
       const {release:updated}=await post('library/release',{unitId,classIds});
       if(disposed)return;
       releases=[...releases.filter(r=>r.id!==updated.id),updated];
       main.querySelectorAll('.lib-release-state,.lib-release-button').forEach(label=>{label.textContent=releaseText();label.dataset.open=String(releaseCount()>0);});
       toast('资料开放班级已更新');d.close();
     });
   },'access-sheet',trigger);
  }catch(e){error(e);}}
 async function publish(ids,title,skillTopic='',defaultCategory=''){
  if(picking&&title==='Related FRQ')title='Topic '+topic.id+' · FRQ';
  const legacyKey=`lib-publish-draft:${state.user.id}:${unitId}:${ids.join(',')}`;
  // Two topics can share the same questions. Keep their editable titles and publish tokens separate.
  const baseKey=skillTopic ? legacyKey+':skill-topic:'+skillTopic : legacyKey;
  const key=picking?baseKey+':picker:'+String(state.workspaceClassId||'all'):baseKey;
  let draft=recall(key,null);
  if (!picking && !draft && skillTopic) {
    const previous=recall(legacyKey,null);
    const bareTitle=title.slice(('Topic '+skillTopic+' · ').length);
    if (previous && (previous.title===bareTitle || !/^(?:Topic |Skill |Related FRQ$)/.test(previous.title||''))) {
      draft={...previous,title:previous.title===bareTitle ? title : previous.title};
      remember(key,draft);
      if (recall(key,null)) sessionStorage.removeItem(legacyKey);
    }
  }
  draft??=picking&&state.workspaceClassId&&classCourse===group?{classIds:[state.workspaceClassId]}:{};
  const clientId=draft.clientId||crypto.randomUUID();
  try{const [{classes},weekly]=await Promise.all([api('classes'),weeklyEnabled(api)]),selectedQuestions=(await getQuestions(true)).filter(q=>ids.includes(q.id));if(disposed)return;
   openSheet('作业安排',`<form class="lib-publish"><label>作业名称<input name="title" required maxlength="120" value="${h(draft.title||title||topic.id+' '+(topic.name||topic.title))}"></label><p>${ids.length} 题 · ${h(unitLabel)}</p>${gradingFields(selectedQuestions,h)}${audiencePicker(classes,draft,h)}<details data-audience-history hidden></details>${categoryField(draft.assessmentCategory||defaultCategory)}${calculatorPolicyField(draft)}<label>作业截止时间<input name="dueAt" type="datetime-local" value="${h(draft.dueAt||'')}"></label><label>订正截止时间（留空不限）<input name="correctionDueAt" type="datetime-local" value="${h(draft.correctionDueAt||'')}"></label><details><summary>更多设置</summary><div class="lib-form-grid"><label>开始时间<input name="opensAt" type="datetime-local" value="${h(draft.opensAt||'')}"></label><label>限时（分钟）<input name="durationMinutes" type="number" min="1" max="240" value="${h(draft.durationMinutes||'')}"></label><label><input name="allowLate" type="checkbox" ${draft.allowLate?'checked':''}>允许补交</label><label><input name="allowResubmit" type="checkbox" ${draft.allowResubmit?'checked':''}>允许重交</label></div></details><p class="lib-publish-policy">批改完成后自动出分。</p><p role="alert"></p><button class="primary" type="submit">确认布置</button></form>`,d=>{
    const form=d.querySelector('form'), publishButton=form.querySelector('[type=submit]');
    const draftButton=document.createElement('button');draftButton.type='submit';draftButton.name='draft';draftButton.textContent='保存草稿';draftButton.className='secondary';publishButton.before(draftButton);
    const err=form.querySelector('[role=alert]')||form.appendChild(document.createElement('p'));err.setAttribute('role','alert');
    const readAudience=bindAudiencePicker(form.querySelector('.audience-picker'),{classes,value:draft,escape:h,students:()=>api('students'),change:v=>{renderAudienceUsage(form.querySelector('[data-audience-history]'),selectedQuestions,v.classIds);form.oninput()}});
    const schedule=bindWeekly(form,weekly,draft);
    const values=()=>({...Object.fromEntries(new FormData(form)),weeklySchedule:schedule().weeklySchedule,...readAudience(),allowLate:form.elements.allowLate.checked,allowResubmit:form.elements.allowResubmit.checked,clientId,maxPointsByQuestion:readGradingPoints(form)});
    paperCheckButton(draftButton,async()=>({questions:ids.map(id=>selectedQuestions.find(q=>q.id===id)).filter(Boolean),audience:values(),classes,students:(await api('students')).students,title:form.elements.title.value}));
    form.oninput=()=>remember(key,values());
    renderAudienceUsage(form.querySelector('[data-audience-history]'),selectedQuestions,readAudience().classIds);
    form.onsubmit=async e=>{
     e.preventDefault();if(publishButton.disabled)return;const v=values(),saveDraft=e.submitter===draftButton;err.textContent='';
     if(!saveDraft&&(!v.classIds.length||Object.values(v.individualRecipients).some(ids=>!ids.length))){err.textContent='请选择班级或学生';return;}
     remember(key,v);publishButton.disabled=draftButton.disabled=true;
     try{
      const {assignment}=await post('library/publish',{...v,draft:saveDraft,unitId,...(skillTopic?{skillTopic}:{}),questionIds:ids,versions:ids.map(id=>selectedQuestions.find(q=>q.id===id)?.version||1),dueAt:v.dueAt?new Date(v.dueAt).toISOString():null,correctionDueAt:v.correctionDueAt?new Date(v.correctionDueAt).toISOString():null,opensAt:v.opensAt?new Date(v.opensAt).toISOString():null,timeLimitMinutes:v.durationMinutes?Number(v.durationMinutes):null,...schedule(),gradingMode:'manual'});
      sessionStorage.removeItem(key);
      if(disposed||!d.open)return;
      d.close();
      toast(saveDraft?'草稿已保存':'作业已发布');
      if(previewRef){
       returnToPacks(previewRef.collection);
      }else if(['packs','progress','exams'].includes(mode)){
       questions=null;
      }else{
       go((saveDraft?'edit/':'overview/')+assignment.id);
      }
     }catch(e){err.textContent=e.message;publishButton.disabled=draftButton.disabled=false;}
    };
   });
  }catch(e){error(e);}
 }
 async function packs(collection='topic'){
  const qs=await getQuestions(),ss=picking||collection==='topic'?[]:await getSources();if(disposed)return;
  const items=await resolvedPacks(qs,collection);if(disposed)return;
  const missingSkill=collection==='topic'&&['micro','macro'].includes(group)?canonicalQuestions(qs).filter(q=>!q.deletedAt&&q.collection!=='exam'&&lastAssessedTopic(q)===topic.id&&(q.type==='choice'?!mcqPackSkill(q):Number(topic.id.split('.')[0])>=4&&!hasPackSkill(q))):[];
  const frqs=qs.filter(q=>q.type==='short');
  const packRows=(show)=>items.map((p,i)=>({p,i})).filter(({p})=>show(p)).map(({p,i})=>`<article><button data-preview-pack="${i}"><strong>${h(p.title)}</strong><small>${p.count} 题${p.note?' · '+h(p.note):''}</small></button><span class="lib-status" data-ready="${p.ready}">${p.ready?'已核对':p.pending+' 待核对'}</span><button data-pack="${i}">${picking?'使用整包':'布置'}</button></article>`).join('');
  const list=collection==='progress'?`<div class="lib-pack-list">${packRows(p=>!p.alternate)||'<p class="lib-empty">当前没有可用的原考题目。</p>'}</div>${items.some(p=>p.alternate)?`<details class="lib-pending-packs"><summary>补考与其他原卷 · ${items.filter(p=>p.alternate).length}</summary><div class="lib-pack-list">${packRows(p=>p.alternate)}</div></details>`:''}`:`<div class="lib-pack-list">${packRows(p=>p.ready)||'<p class="lib-empty">本范围暂无已核对作业包。待核对作业包也可布置，由教师评分。</p>'}</div>${items.some(p=>!p.ready)?`<details class="lib-pending-packs"><summary>待核对作业包 · 可布置 · ${items.filter(p=>!p.ready).length}</summary><div class="lib-pack-list">${packRows(p=>!p.ready)}</div></details>`:''}`;
  content.innerHTML=`<div class="lib-pack-heading" ${picking||collection!=='topic'?'hidden':''}><p>${collection==='topic'?'Topic '+topic.id+' · 可布置练习':collection==='progress'?unitLabel+' · Progress Check':'Past papers · '+h(subjectInfo(group)?.english||unit.courseName||courseLabel(group))}</p>${collection==='topic'?'<button data-unit-papers>'+(group==='igcse-0455'?'Section 单元小测':paperLabel)+'</button>':''}</div>${missingSkill.length?`<span class="hint">${missingSkill.length} 题待核对 Skill</span>${picking?'':' <button data-missing-skill>查看题目</button>'}`:''}${list}${collection==='topic'&&!items.some(p=>p.id.startsWith('frq')||p.id.startsWith('ced-short-')||p.title.includes('结构题'))?`<div class="lib-pack-note">本主题暂无${group==='igcse-0455'?' Paper 2 结构题':' FRQ '}对应题。${frqs.length?` <button data-unit-frq>查看 ${unitLabel} ${group==='igcse-0455'?'结构题':'FRQ'}（${frqs.length}）</button>`:''}</div>`:''}${ss.length?`<details class="lib-source-list"><summary>原卷与待核对资料 · ${ss.filter(s=>s.collection===collection).length} 份</summary>${ss.filter(s=>s.collection===collection).map((s,i)=>`<div><span>${h(s.title)}<small>${h(s.reviewNote||'')} · ${s.questionCount||0} 题</small></span><button data-source-id="${h(s.id)}">核对原卷</button></div>`).join('')}</details>`:''}`;
  $('[data-missing-skill]')?.addEventListener('click',()=>bank({ids:missingSkill.map(q=>q.id),topic:'',type:'',title:'待标 Skill',context:'missing-skill-'+topic.id}));
  $('[data-unit-papers]')?.addEventListener('click',()=>go(route('all','progress')));
  $('[data-unit-frq]')?.addEventListener('click',()=>go(route('all','bank')+'/frq'));
  main.querySelectorAll('[data-pack]').forEach(b=>b.onclick=()=>{const item=items[+b.dataset.pack];return publish(item.questionIds,item.title,item.skillTopic,item.assessmentCategory||'');});
  main.querySelectorAll('[data-preview-pack]').forEach(b=>b.onclick=()=>openPackPreview(collection,items[+b.dataset.previewPack]));
  main.querySelectorAll('[data-source-id]').forEach(b=>b.onclick=()=>sourceView(ss.find(s=>s.id===b.dataset.sourceId)));
 }
 async function sourceView(source){
  openSheet('核对原卷',`<div class="lib-source-meta"><strong>${h(source.title)}</strong><span>${h(source.sectionPages?'原题 p.'+source.sectionPages.join('–')+' · 答案 p.'+source.keyPage:source.reviewNote||'待核对')}</span></div><div class="lib-source-reader homework-surface"></div><div class="lib-source-links">${source.originalFileId?`<a class="secondary" href="/api/homework/files/${encodeURIComponent(source.originalFileId)}?download=1">下载原始 DOCX</a>`:''}${source.answerFileId?`<a target="_blank" rel="noopener" href="/api/homework/files/${encodeURIComponent(source.answerFileId)}">查看答案原件</a>`:''}</div>`,d=>{d.classList.add('lib-source-dialog');const mounted=mountPDFReader(d.querySelector('.lib-source-reader'),{fileId:source.fileId,title:source.title,initialPage:source.sectionPages?.[0]||null});sourceReader=mounted;d.addEventListener('close',()=>mounted.destroy(),{once:true});});
 }
 async function bank(initial={}){
  const raw=await getQuestions(),qs=initial.ids?raw:canonicalQuestions(raw);if(disposed)return;
  const storageKey=`lib-selection:${state.user.id}:${unitId}:${initial.context||'custom'}`;
  const selected=new Set(recall(storageKey,initial.ids||[]).filter(id=>qs.some(q=>q.id===id&&q.questionImages?.length)&&(!initial.ids||initial.ids.includes(id))));
  let preview=null,filterTopic=initial.topic??(unitScope?'':topic.id),type=initial.type??(group==='igcse-0455'?'':'choice'),search='',statusFilter='',usage='',skill='',collection='',onlySelected=false;
  const context=initial.title?`<div class="lib-bank-context"><button data-back-packs>返回作业包</button><strong>${h(initial.title)}</strong></div>`:'';
  const showCedSkills=cedCourse||Boolean(subjectInfo(group)?.cedEdition);
  const skillOptions=(subjectInfo(group)?.skills||unit.skillLabels?.map((name,i)=>({id:i+1,name}))||[]).filter(s=>showCedSkills||group==='igcse-0455'||s.choice).map(s=>`<option value="${s.id}">${group==='igcse-0455'?'AO'+s.id+' · '+h(s.name):'Skill '+s.id+(showCedSkills?' · '+h(s.name):'')}</option>`).join('');
  const filters=!initial.ids?`<details class="lib-filters"><summary>筛选<span data-filter-count></span></summary><div><label>范围<select data-filter-topic><option value="">整个 ${unitLabel}</option>${unit.topics.map(t=>`<option value="${t.id}" ${filterTopic===t.id?'selected':''}>${t.id} ${h(t.name||t.title)}</option>`).join('')}</select></label><label>题型<select data-type><option value="">全部</option><option value="choice" ${type==='choice'?'selected':''}>MCQ</option><option value="short" ${type==='short'?'selected':''}>${group==='igcse-0455'?'Paper 2 结构题':'FRQ · '+unitLabel}</option></select></label><label>${group==='igcse-0455'?'AO 维度':'Skill'}<select data-skill><option value="">全部</option>${skillOptions}</select></label><label>来源<select data-collection><option value="">全部</option><option value="bank">Topic bank</option><option value="progress">Progress Check</option><option value="exam">Past papers</option></select></label><label>布置记录<select data-usage><option value="">全部</option><option value="unused">仅未布置</option><option value="used">仅已布置</option></select></label><label>核对状态<select data-filter-status><option value="">全部</option><option value="ready">已核对</option><option value="pending">待核对</option></select></label></div></details>`:'';
  content.innerHTML=`${context}<div class="lib-bank-top">${!initial.ids||initial.ids.length>8?'<label class="lib-search"><span class="sr-only">搜索题号或原文</span><input type="search" placeholder="题号或原文"></label>':''}${filters}<div class="lib-bank-actions"><button data-selected-view aria-pressed="false" title="查看已选题目"></button><button class="primary" data-publish>布置所选</button>
    <details class="batch-more"><summary aria-label="更多选题操作">•••</summary><div>
      ${initial.ids?'<button type="button" data-pick>选全部可用题</button><button type="button" data-pick-only="unused">只选未布置题</button><button type="button" data-pick-only="ready">只选已核对题</button>':'<button type="button" data-pick>选择当前可用题</button>'}
      <button type="button" data-clear>清空选择</button>
    </div></details></div></div><p class="lib-bank-scope" data-scope></p><div class="lib-bank"><details class="lib-bank-directory" open><summary>题目目录 <span data-visible-count></span></summary><div class="lib-question-list"></div></details><div class="lib-question-preview"></div></div>`;
  if(teacher){const pending=qs.filter(x=>x.status!=='ready').length;const top=$('.batch-more>div');if(top&&pending)top.insertAdjacentHTML('beforeend',`<button data-review-queue>待核对 ${pending}</button>`);$('[data-review-queue]')?.addEventListener('click',()=>{statusFilter='pending';const sel=$('[data-filter-status]');if(sel)sel.value='pending';onlySelected=false;draw();});}
  if(matchMedia('(max-width:900px)').matches)$('.lib-bank-directory').open=false;
  closeBankMenus?.();closeBankMenus=bindDisclosureMenus(content,'.lib-filters,.batch-more');
  const bulk=$('.batch-more');
  bulk.addEventListener('click',event=>{
    if(!event.target.closest('button'))return;
    bulk.open=false;
    bulk.querySelector('summary').focus({preventScroll:true});
  });
  $('[data-back-packs]')?.addEventListener('click',()=>returnToPacks(initial.collection));
  const eligible=()=>packQuestions(qs,initial.ids);
  const visible=()=>eligible().filter(q=>onlySelected?selected.has(q.id):(!type||q.type===type)&&(!filterTopic||questionHasTopic(q,filterTopic))&&(!skill||(q.cedSkills||[q.skill]).some(s=>String(s||'').match(/^\d+/)?.[0]===skill))&&(!collection||q.collection===collection||(q.cedPaper&&collection==='bank'&&q.collection==='unit'))&&(!usage||(usage==='used')===Boolean(q.assignmentHistory?.length))&&(!statusFilter||(statusFilter==='ready'?q.status==='ready':q.status!=='ready'))&&(!search||(`${q.number} ${q.searchText||''} ${q.source}`).toLowerCase().includes(search.toLowerCase())));
  function update(){
   remember(storageKey,[...selected]);const button=$('[data-selected-view]');button.textContent=`已选 ${selected.size} 道`;button.setAttribute('aria-pressed',String(onlySelected));$('[data-publish]').disabled=!selected.size;
   const rows=visible(),hidden=[...selected].filter(id=>!rows.some(q=>q.id===id)).length;
   $('[data-scope]').textContent=onlySelected?'当前仅显示已选题目':(initial.ids?`${initial.ids.length} 题 · 原卷顺序`:[type==='short'?unitLabel:filterTopic?'Topic '+filterTopic:unitLabel,type==='choice'?'MCQ':type==='short'?'FRQ':'MCQ + FRQ',skill?'Skill '+skill:'',collection,statusFilter==='ready'?'已核对':statusFilter?'待核对':''].filter(Boolean).join(' · '))+(hidden?` · ${hidden} 道已选题在当前筛选之外`:'');
   const scope=$('[data-scope]');scope.hidden=Boolean(initial.ids&&!onlySelected&&!hidden);
   const count=$('[data-filter-count]');if(count)count.textContent=[skill,collection,statusFilter,usage].filter(Boolean).length?` · ${[skill,collection,statusFilter,usage].filter(Boolean).length}`:'';
   const current=$('[data-preview-select]');if(current&&preview){current.textContent=selected.has(preview.id)?'已加入作业':'加入作业';current.setAttribute('aria-pressed',String(selected.has(preview.id)));current.disabled=!preview.questionImages?.length;}
  }
  function select(id,checked){checked?selected.add(id):selected.delete(id);return true;}
  function pageList(value){if(Array.isArray(value))return value.map(Number).filter(Number.isFinite);if(Number.isFinite(Number(value)))return [Number(value)];const nums=String(value||'').match(/\d+/g);return nums?nums.map(Number):[];}
  function questionOptions(q){
    const parsed=[],source=String(q.searchText||''),re=/\(([A-E])\)\s*([\s\S]*?)(?=\s*\([A-E]\)|$)/g;let m;
    while((m=re.exec(source))&&parsed.length<5)parsed.push({label:m[1],text:m[2].replace(/\s+/g,' ').trim().slice(0,240)});
    if(Array.isArray(q.options)&&q.options.length){
      const mapped=q.options.map(o=>typeof o==='string'?{label:o,text:''}:{label:o.label||o.id||'',text:(o.text&&o.text!==o.label)?o.text:''}).filter(o=>o.label);
      if(mapped.some(o=>o.text))return mapped;
      if(parsed.length)return parsed.map(p=>({label:p.label,text:p.text||mapped.find(o=>o.label===p.label)?.text||''}));
      return mapped;
    }
    return parsed;
  }
  const reviewDrafts=new Map();
  function reviewMarkup(q){
    const choice=q.type==='choice',known=choice?questionOptions(q):[];
    const options=known.length?known:'ABCDE'.split('').map(label=>({label,text:''}));
    const title=choice?(q.status==='ready'?'修改答案':'核对答案'):'评分要点';
    const letters=options.map(o=>'<button type="button" data-answer="'+h(o.label)+'" aria-pressed="false"><b>'+h(o.label)+'</b> '+h(o.text)+'</button>').join('');
    return '<details class="lib-review" data-review-id="'+h(q.id)+'" '+(q.status!=='ready'||reviewDrafts.has(q.id)?'open':'')+'><summary>'+title+'</summary>'+
      (choice?'<div class="lib-answer-options'+(options.some(o=>o.text)?' has-answer-text':'')+'" role="group" aria-label="选择参考答案">'+letters+'</div><button type="button" class="primary" data-answer-save>保存并核对</button>':'')+
      '<div class="lib-answer-actions">'+
      (choice?'<button type="button" data-suggest>AI 建议答案</button>':'')+
      '<button type="button" data-answer-upload>'+(choice?'上传答案':'上传评分要点')+'</button><button type="button" data-reslice-toggle>框选 / 多页切片</button></div>'+
      '<p class="lib-review-note" data-review-note role="status">'+(q.answerSuggestion?'AI 建议 '+h(q.answerSuggestion.answer)+' · '+h(q.answerSuggestion.reason||''):'')+'</p><input type="file" hidden data-answer-file accept="image/*,application/pdf"></details>';
  }
  function bindReview(q){
    const panel=$('.lib-review');if(!panel)return;
    let selected=reviewDrafts.get(q.id)??q.answer??'';
    const paint=()=>panel.querySelectorAll('[data-answer]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.answer===selected)));
    paint();
    const note=panel.querySelector('[data-review-note]');
    panel.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{selected=b.dataset.answer;reviewDrafts.set(q.id,selected);paint();note.textContent='已选择 '+selected+'，点击“保存并核对”生效。';});
    if(q.type==='choice')panel.querySelector('[data-suggest]').onclick=async e=>{const button=e.currentTarget;button.disabled=true;note.textContent='正在请求 AI 建议…';try{const out=await post('library/questions/'+q.id+'/suggest',{});selected=out.answer;reviewDrafts.set(q.id,selected);paint();note.textContent=`AI 建议：${out.answer} · ${out.reason||''}（仍需你确认）`;}catch(err){note.textContent=err.message;}finally{button.disabled=false;}};
    if(q.type==='choice')panel.querySelector('[data-answer-save]').onclick=async e=>{if(!selected){note.textContent='请先选择 A–E 中的一个答案。';return;}const button=e.currentTarget;button.disabled=true;note.textContent='正在保存…';try{const out=await put('library/questions/'+q.id,{answer:selected,confirm:true});const i=qs.findIndex(x=>x.id===q.id);if(i>=0)qs[i]=Object.assign(out.question,{assignmentHistory:q.assignmentHistory});reviewDrafts.delete(q.id);toast('已核对：第 '+q.number+' 题答案 '+selected);const pending=qs.filter(x=>x.status!=='ready').length;const queue=$('[data-review-queue]');if(queue){queue.textContent='待核对 '+pending;queue.hidden=!pending;}show(out.question,'next');}catch(err){note.textContent=err.message;button.disabled=false;}};
    const input=panel.querySelector('[data-answer-file]');panel.querySelector('[data-answer-upload]').onclick=()=>input.click();
    input.onchange=async()=>{const file=input.files&&input.files[0];if(!file)return;note.textContent='正在上传答案…';try{const res=await fetch('/api/homework/files?purpose=answer&name='+encodeURIComponent(file.name),{method:'POST',headers:{'X-CSRF-Token':state.csrf},body:file});const data=await res.json().catch(()=>({}));if(!res.ok)throw Error(data.error||'上传失败');const out=await put('library/questions/'+q.id,{answerFileId:data.file.id});const i=qs.findIndex(x=>x.id===q.id);if(i>=0)qs[i]=Object.assign(out.question,{assignmentHistory:q.assignmentHistory});note.textContent=q.type==='choice'?'答案文件已上传，可继续选择答案并保存。':'评分要点已上传。';toast('答案文件已上传');}catch(err){note.textContent=err.message;}finally{input.value='';}};
    panel.querySelector('[data-reslice-toggle]').onclick=()=>location.assign('/teacher/#bank/crop/'+encodeURIComponent(q.id));
  }
  function show(q,focusControl=''){
   preview=q;const rows=visible(),index=rows.findIndex(x=>x.id===q.id);
   $('.lib-question-preview').innerHTML=`<div class="lib-preview-nav" ${rows.length===1?'hidden':''}><button data-preview-prev aria-label="上一道题" ${index<=0?'disabled':''}>上一题</button><span>${index+1} / ${rows.length}</span><button data-preview-next aria-label="下一道题" ${index>=rows.length-1?'disabled':''}>下一题</button>${rows.length>1?'<button data-preview-select aria-pressed="false"></button>':''}</div><div class="lib-preview-heading"><h2 tabindex="-1">Question ${q.number}</h2><span class="lib-status" data-ready="${q.status==='ready'}">${q.status==='ready'?(q.type==='choice'?'答案：'+q.answer:'待教师复核'):'待核对'}</span>${rows.length===1?'<button data-preview-select aria-pressed="false"></button>':''}${usageLabel(q)}<button data-image-zoom>放大</button></div>${(q.cedPaper||q.cedSkillTag)?'<p>'+h(cedLabel(q))+(q.cedTopics?.length>1?' · 还需 '+h(q.cedTopics.slice(0,-1).join('、')):'')+'</p>':''}${q.answerSource==='source-page-key'&&q.answerPages?.length?'<small>随卷答案 · p.'+h(q.answerPages.join(', '))+'</small>':''}${q.reviewFlags?.length?`<details class="lib-pending"><summary>待核对原因 · ${q.reviewFlags.length}</summary><p>${h(q.reviewFlags.join(' · '))}</p></details>`:''}<div class="lib-images">${(q.questionImages||[]).map((id,i)=>`<img loading="lazy" src="/api/homework/files/${encodeURIComponent(id)}" alt="Question ${q.number} · part ${i+1}">`).join('')}</div>${search&&(q.searchText||'').toLowerCase().includes(search.toLowerCase())?`<details class="lib-search-match" open><summary>关键词位置 · 原件第 ${pageList(q.sourcePages).join(', ')} 页</summary><p>${highlightText(q.searchText||'',search)}</p></details>`:''}<p class="lib-source">${h(q.source)} · pp. ${pageList(q.sourcePages).join(', ')}${q.sharedMaterial?' · Shared material included':''}</p>`;
   const use=$('.lib-preview-heading [data-question-use]');if(use)use.onclick=()=>openUsage(q,use);
   $('[data-image-zoom]').onclick=e=>{const z=$('.lib-images').classList.toggle('zoom');e.currentTarget.textContent=z?'适应宽度':'放大';};
   if(teacher&&q.canEdit!==false&&!q.multiSelect){$('.lib-images').insertAdjacentHTML('afterend',reviewMarkup(q));bindReview(q);}
   else if(teacher&&q.type==='choice'&&q.answer){$('.lib-preview-heading').insertAdjacentHTML('afterend',`<p class="lib-review-note">参考答案 ${h(q.answer)}</p>`);}
   $('[data-preview-prev]').onclick=()=>{if(index>0)show(rows[index-1],'prev');};$('[data-preview-next]').onclick=()=>{if(index<rows.length-1)show(rows[index+1],'next');};
   $('[data-preview-select]').onclick=()=>{if(select(q.id,!selected.has(q.id))){if(onlySelected)draw();else{main.querySelectorAll('[data-select]').forEach(b=>{if(b.dataset.select===q.id)b.checked=selected.has(q.id);});update();}}};
   main.querySelectorAll('[data-preview]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.preview===q.id)));update();if(focusControl){const button=$('[data-preview-'+focusControl+']');(button&&!button.disabled?button:$('.lib-preview-heading h2')).focus({preventScroll:true});}
  }
  function draw(){
   const rows=visible();$('[data-visible-count]').textContent=rows.length;$('.lib-bank-directory').hidden=rows.length<=1;
   $('.lib-question-list').innerHTML=rows.map(q=>`<div class="lib-question-row"><label><input type="checkbox" aria-label="选择第 ${q.number} 题" data-select="${h(q.id)}" ${q.questionImages?.length?'':'disabled'} ${selected.has(q.id)?'checked':''}></label><button data-preview="${h(q.id)}"><strong>Question ${q.number}</strong><small>${h([cedLabel(q),q.source].filter(Boolean).join(' · '))}</small><span>${highlightText((q.searchText||'').slice(0,100),search)}</span></button>${usageLabel(q)}</div>`).join('')||'<p>没有匹配的题目。</p>';
   main.querySelectorAll('[data-select]').forEach(b=>b.onchange=()=>{if(!select(b.dataset.select,b.checked))b.checked=false;if(onlySelected)draw();else update();});
   main.querySelectorAll('.lib-question-list [data-question-use]').forEach(b=>b.onclick=()=>openUsage(qs.find(q=>q.id===b.dataset.questionUse),b));
   main.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>{show(qs.find(q=>q.id===b.dataset.preview));if(matchMedia('(max-width:900px)').matches)$('.lib-bank-directory').open=false;});
   if(rows.length)show(rows.find(q=>q.id===preview?.id)||rows[0]);else{preview=null;$('.lib-question-preview').innerHTML='<p class="lib-empty">'+(onlySelected?'尚未选择题目。点击“已选”可返回全部题目。':'没有匹配的题目。调整筛选或清空搜索即可继续。')+'</p>';}update();
  }
  const bind=(selector,fn)=>{const el=$(selector);if(el)el.onchange=e=>{fn(e.target.value);onlySelected=false;draw();};};
  bind('[data-usage]',v=>usage=v);bind('[data-filter-topic]',v=>filterTopic=v);bind('[data-type]',v=>type=v);bind('[data-skill]',v=>skill=v);bind('[data-collection]',v=>collection=v);bind('[data-filter-status]',v=>statusFilter=v);
  const input=$('.lib-search input');if(input)input.oninput=e=>{search=e.target.value.trim();draw();};
  $('[data-selected-view]').onclick=()=>{onlySelected=!onlySelected;draw();};
  $('[data-pick]').onclick=()=>{for(const q of visible().filter(q=>q.questionImages?.length)){selected.add(q.id);}draw();};
  for(const button of main.querySelectorAll('[data-pick-only]'))button.onclick=()=>{const rows=eligible().filter(q=>q.questionImages?.length&&(button.dataset.pickOnly==='ready'?q.status==='ready':q.assignmentHistory?.length===0));selected.clear();for(const q of rows)selected.add(q.id);onlySelected=false;button.closest('details').open=false;draw();toast('已选 '+selected.size+' 道题');};
  $('[data-clear]').onclick=()=>{selected.clear();onlySelected=false;draw();};
  $('[data-publish]').onclick=()=>publish([...selected],initial.title,initial.skillTopic);draw();
 }
 async function practice(){
  const [{assignments},{submissions}]=await Promise.all([api('assignments'),api('submissions')]);if(disposed)return;
  const rows=assignments.filter(a=>assignmentInUnit(a,unitId));
  const date=localDateTime;
  content.innerHTML=`<div class="lib-practice-list">${rows.map(a=>{const item=studentAssignmentAction(a,submissions),link=item.target?href(item.target):null;return `<article data-state="${item.info.key}"><div><strong>${link?`<a href="${link}">${h(a.title)}</a>`:h(a.title)}</strong><p><span class="lib-status" data-ready="${item.info.key==='done'}">${h(item.label)}</span><span>${item.opensLater?'开放 '+date(a.opensAt):a.dueAt?'截止 '+date(a.dueAt):'不限截止时间'}</span>${a.libraryCollection==='exam'?'<span>Course-wide paper</span>':''}</p></div>${link?`<a class="lib-button" href="${link}">${h(item.action)}</a>`:`<button disabled>${h(item.action)}</button>`}</article>`;}).join('')||'<p class="lib-empty">本单元暂无已布置的作业。老师发布后会显示在这里。</p>'}</div>`;
 }
 async function mountDeck(){
   if(!selectedDeck)throw Error('此课件已不可用，请重新选择复习课件');
   if(disposed)return;
   const host=content;
   if(!teacher&&!guardLesson(host,group,selectedDeck.topicId||unit.topics.map(t=>t.id),()=>void mountDeck(),()=>{
     host.libraryDispose?.();
     host.textContent='本课件在当前模考范围内，交卷后可查看。';
   }))return;
   readerCleanup?.();
   const pending=mountLibraryReader(host,{resource:selectedDeck,unitId,topic,kind:'slides',project:mode==='project',state,api,post,put,toast});
   if(mode!=='project'){
     const picker=document.createElement(decks.length>1?'select':'strong');
     picker.className='lib-deck-title';
     if(decks.length>1){
       picker.setAttribute('aria-label','选择复习课件');
       for(const deck of decks)picker.add(new Option(deck.title,deck.deckId,false,deck===selectedDeck));
       picker.onchange=()=>openDeck(picker.value);
     }else picker.textContent=selectedDeck.title;
     host.prepend(picker);
   }
   const cleanup=await pending;
   if(disposed||host.hasAttribute('data-exam-blocked')){cleanup?.();return;}
   readerCleanup=cleanup;
 }
 try{if(readingDeck){await mountDeck();}else if(['slides','textbook','project'].includes(mode)){const kind=mode==='textbook'?'textbook':'slides',resource=topicResource(unit.resources,kind,topic.id),interactive=kind==='slides'?interactiveSlideForTopic(group,topic.id):null;if(interactive){const mountPdfFallback=resource?async()=>{readerCleanup?.();readerCleanup=await mountLibraryReader(content,{resource,unitId,topic,kind,project:mode==='project',state,api,post,put,toast});if(!disposed){const bar=content.querySelector('.lib-reader-tools');if(bar){const back=document.createElement('button');back.type='button';back.className='lib-back-interactive';back.textContent='返回互动课件';back.onclick=()=>{void mountInteractive();};bar.prepend(back);placeSlideReturn();}}}:null;const mountInteractive=async()=>{if(disposed)return;if(!teacher){content.innerHTML='<div data-topic-slides></div>';const guardHost=content.querySelector('[data-topic-slides]');if(!guardLesson(guardHost,group,topic.id,mountInteractive))return;}readerCleanup?.();readerCleanup=mountInteractiveSlides(content,{slide:interactive,unitId,topic,project:mode==='project',state,fallbackResource:resource,onOpenFallbackPdf:mountPdfFallback});if(disposed)readerCleanup?.();};await mountInteractive();}else{if(!resource)throw Error('本课资料尚未准备好');readerCleanup=await mountLibraryReader(content,{resource,unitId,topic,kind,project:mode==='project',state,api,post,put,toast});if(disposed)readerCleanup?.();}}else if(mode==='board'){content.innerHTML=boardMarkup();await mountBoard();}
 else if(teacher&&mode==='bank'){
   await bank(viewDetail==='frq'?{type:'short',topic:''}:{topic:topic.id});
   if(document.documentElement.dataset.teacherWorkspace==='true'){
     const more=document.createElement('a');more.href='#bank';more.dataset.teacherReturn='';more.className='secondary cross-bank';more.textContent='跨单元选题';
     content.querySelector('.lib-bank-actions')?.prepend(more);
   }
 }else if(teacher&&mode==='preview'){if(!previewRef)throw Error('作业包入口已更新，请从作业包列表重新打开');const items=await resolvedPacks(await getQuestions(),previewRef.collection),item=items.find(p=>p.id===previewRef.id);if(!item){if(previewRef.collection==='topic'){toast('作业包已更新，请重新选择');go(route(topic.id,'packs'));return;}throw Error('作业包内容已更新，请返回列表重新选择');}await bank({ids:item.questionIds,topic:'',type:'',title:item.title,skillTopic:item.skillTopic,context:viewDetail,collection:previewRef.collection});}else if(teacher&&['packs','progress','exams'].includes(mode))await packs(mode==='packs'?'topic':mode==='exams'?'exam':'progress');else if(!teacher&&mode==='practice')await practice();else overview();}catch(e){error(e);}
}


// Keep the existing class picker mounted so opening the AI tab never resets its choices.
function materialPanel(sheet,{topic,path,api,post}){
 const tabs=sheet.querySelector('.tutor-tabs'),form=sheet.querySelector('.access-form'),pane=sheet.querySelector('.tutor-pane');
 if(!tabs)return;
 const body=pane.querySelector('[data-list]'),status=pane.querySelector('[role=status]');
 let data,busy=false,preview,replace;
 function notice(value){status.textContent=value;}
 async function run(fn){
   if(busy)return;
   busy=true;body.inert=true;notice('');
   try{await fn()}catch(e){notice(e.message)}
   finally{busy=false;body.inert=false}
 }
 function list(){
   preview=replace=null;
   body.innerHTML=`<strong>Topic ${h(topic)}</strong>
     <p>上传学生版资料。核对文字并选班后，相关片段会提供给 DeepSeek 用于答疑。</p>
     <button type="button" data-add class="primary">上传资料</button>
     <small>PDF、PPTX、DOCX、TXT · 16 MB 内 · 最多 120 页或段</small>
     ${data.classes.length?'':'<p>请先在「单元开放」中开放同科班级。</p>'}
     ${data.docs.map((doc,i)=>`<article><strong>${h(doc.name)}</strong>
       <small>${doc.count} 页或段 · ${h(data.classes.filter(c=>doc.classIds.includes(c.id)).map(c=>c.name).join('、')||'当前无可见班级')}</small>
       <div><button type="button" data-replace="${i}">替换</button><button type="button" data-drop="${i}">撤回</button></div></article>`).join('')}`;
   body.querySelector('[data-add]').onclick=()=>choose();
   body.querySelectorAll('[data-replace]').forEach(btn=>btn.onclick=()=>choose(data.docs[btn.dataset.replace]));
   body.querySelectorAll('[data-drop]').forEach(btn=>btn.onclick=()=>{
     const doc=data.docs[btn.dataset.drop],box=btn.parentElement;
     box.innerHTML='<button type="button">取消</button><button type="button" class="primary">确认撤回</button>';
     box.firstElementChild.onclick=list;
     box.lastElementChild.onclick=()=>run(async()=>{
       await post(path,{action:'withdraw',key:doc.id,version:doc.version});
       await load('已撤回答疑资料');
     });
     box.firstElementChild.focus();
   });
 }
 const choose=doc=>{
   const file=document.createElement('input');
   file.type='file';file.accept='.pdf,.pptx,.docx,.txt';
   file.onchange=()=>run(async()=>{
     const f=file.files[0];if(!f)return;
     if(!f.size||f.size>16*1024*1024)throw Error('请选择 16 MB 以内的非空文件');
     notice('正在解析，请稍候…');
     const encoded=await new Promise((resolve,reject)=>{
       const reader=new FileReader();
       reader.onload=()=>resolve(reader.result.split(',')[1]);
       reader.onerror=()=>reject(Error('无法读取文件'));
       reader.readAsDataURL(f);
     });
     preview=await post(path,{action:'parse',name:f.name,data:encoded});
     replace=doc;
     renderPreview(f.name);
   });
   file.click();
 };
 function renderPreview(name){
   const unit={docx:'段',txt:'行'}[preview.draft.format]||'页';
   const omitted=preview.draft.pages.filter(p=>!p.text).length;
   notice(omitted?'已跳过 '+omitted+' 页或段，请核对下方明细。':'');
   body.innerHTML=`<strong>${h(name)} · Topic ${h(topic)}</strong>
     ${replace?`<p>发布后将替换「${h(replace.name)}」</p>`:''}
     <p>选择可供学生参考的内容。扫描文字需核对后勾选。</p>
     <div class="tutor-preview">${preview.draft.pages.map(p=>p.reason?`<small>第 ${p.n} ${unit} · ${h(p.reason)}</small>`:
       `<label><input type="checkbox" data-page value="${p.n}" ${p.ocr?'':'checked'}><span>第 ${p.n} ${unit}${p.ocr?' · 扫描识别':''}</span></label><p>${h(p.text)}</p>`).join('')}</div>
     <strong>答疑班级</strong>${data.classes.map(c=>`<label><input type="checkbox" data-class value="${h(c.id)}" ${replace?.classIds.includes(c.id)?'checked':''}>${h(c.name)}</label>`).join('')||'<p>请先开放本单元的同科班级。</p>'}
     <div><button type="button" data-back>返回</button><button type="button" data-confirm class="primary" disabled>确认发布</button></div>`;
   const selected=selector=>[...body.querySelectorAll(selector+':checked')].map(e=>e.value);
   const submit=body.querySelector('[data-confirm]');
   const refresh=()=>{submit.disabled=!selected('[data-page]').length||!selected('[data-class]').length};
   body.onchange=refresh;refresh();
   body.querySelector('[data-back]').onclick=()=>{notice('');list()};
   submit.onclick=()=>run(async()=>{
     await post(path,{action:'publish',key:replace?.id,version:replace?.version,token:preview.token,draft:preview.draft,
       pages:selected('[data-page]').map(Number),classIds:selected('[data-class]')});
     await load('已更新本节 AI 答疑资料');
   });
   pane.scrollTop=0;
 }
 async function load(text){
   data=await api(path);list();notice(text);
 }
 tabs.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
   const show=btn.hasAttribute('data-tutor');
   for(const el of tabs.children)el.setAttribute('aria-pressed',String(el===btn));
   form.hidden=show;pane.hidden=!show;
   if(show&&!data)run(async()=>{notice('正在读取…');await load('')});
 });
}
