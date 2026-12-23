import {escapeHTML} from './search-text.js';
import {subjectIds,subjectInfo,isSubject,namedSubject,unitCourse,validCourseCode} from './subject-catalog.js';
// Course identity is independent of the student's primary class and topic number.
export const classKey = id => String(id || '').replace(/^bookself-class:/, '');
export const namedCourse=namedSubject;
const managedLabels=new Map();
function managedCourse(c){
 if(!c?.managed||!validCourseCode(c.course)||typeof c.courseName!=='string'||/[<>&"'\u0000-\u001f]/.test(c.courseName))return '';
 managedLabels.set(c.course,c.courseName);return c.course;
}
export function singleClassCourse(classroom) {
 const managed=managedCourse(classroom);if(managed)return managed;
 const course=namedCourse(classroom?.course)||namedCourse(classroom?.name);
 return isSubject(course)?course:'';
}
export const courseLabel = course => subjectInfo(course)?.label || managedLabels.get(course) || (course==='mixed'?'跨学科':course==='all'?'全部学科':'未分类');
export function enrolledCourses(classes=[]){
 const courses=new Map();
 for(const c of classes){
   const id=singleClassCourse(c);
   if(!id)continue;
   if(!courses.has(id))courses.set(id,{id,name:c.courseName||courseLabel(id),classes:[]});
   courses.get(id).classes.push(c.id);
 }
 return [...courses.values()];
}
// Strong stored IDs disagreeing cannot be resolved by a classroom display name.
export function courseSourceStamp(a){
 return JSON.stringify([a.courseId||'',a.libraryCourse||'',a.libraryUnit||'',a.librarySourceUnit||'',a.libraryUnits||[],a.course||'',a.classIds||[]]);
}
export function reviewedCourse(a){
 const r=a.courseResolution;
 return r&&validCourseCode(r.id)&&r.source===courseSourceStamp(a)?r.id:'';
}
export function conflictingCourse(a) {
 if(reviewedCourse(a))return false;
 const ids=[a.courseId,a.libraryCourse,...[a.libraryUnit,a.librarySourceUnit,...(a.libraryUnits||[])].map(unitCourse)].filter(validCourseCode);
 return a.libraryCourse!=='mixed' && new Set(ids).size>1;
}
export function assignmentCourse(a,classes=[]) {
 if(validCourseCode(a.displayCourseId))return a.displayCourseId;
 const decision=reviewedCourse(a);if(decision)return decision;
 if(conflictingCourse(a))return 'unknown';
 const stored=a.courseId||a.libraryCourse;
 if(validCourseCode(stored)&&!isSubject(stored)){
   const label=a.courseName||(a.course!==stored?a.course:'');
   if(typeof label==='string'&&label.length<=120&&!/[<>&"'\u0000-\u001f]/.test(label)&&label)managedLabels.set(stored,label);
 }
 if(validCourseCode(a.libraryCourse)||a.libraryCourse==='mixed')return a.libraryCourse;
 const units=[a.libraryUnit,a.librarySourceUnit,...(a.libraryUnits||[])].map(u=>unitCourse(u)||namedCourse(u)).filter(Boolean);
 if(units.length)return new Set(units).size>1?'mixed':units[0];
 const assignedClasses=classes.filter(c=>(a.classIds||[]).some(id=>classKey(id)===classKey(c.id)));
 const exact=assignedClasses.find(c=>c.managed&&c.course===a.course);
 if(exact&&managedCourse(exact))return exact.course;
 if(validCourseCode(a.courseId))return a.courseId;
 const explicit=namedCourse(a.course);if(explicit)return explicit;
 const names=assignedClasses.map(c=>managedCourse(c)||namedCourse(c.course)||namedCourse(c.name)).filter(Boolean);
 return names.length?(new Set(names).size>1?'mixed':names[0]):'unknown';
}
export function coursesFor(assignments,classes=[]) {
 const available=new Set(assignments.map(a=>assignmentCourse(a,classes)));
 for(const c of classes){const v=managedCourse(c)||namedCourse(c.course)||namedCourse(c.name);if(v)available.add(v);}
 return [...new Set([...subjectIds,...available,'mixed','unknown'])].filter(c=>available.has(c));
}
export function selectedCourse(userId,allowed,fallback=allowed[0]||'') {
 try{const v=sessionStorage.getItem('mike-course:'+userId);if(allowed.includes(v))return v;}catch{}
 return fallback;
}
export function rememberCourse(userId,course){try{const key='mike-course:'+userId;if(sessionStorage.getItem(key)===course)return;sessionStorage.setItem(key,course);window.dispatchEvent(new Event('mike:course-change'));}catch{}}
// The server scopes units to the signed-in user. New managed courses can precede their static metadata.
export function libraryCourses(units){
 const labels=new Map();
 for(const unit of units){
   const id=unitCourse(unit);
   if(!id||unit.archived)continue;
   const name=typeof unit.courseName==='string'?unit.courseName.trim():'';
   labels.set(id,subjectInfo(id)?.label||name||labels.get(id)||id);
 }
 const order=new Set([...subjectIds,...labels.keys()]);
 return new Map([...order].filter(id=>labels.has(id)).map(id=>[id,labels.get(id)]));
}
// Keep keyboard, active-state and overflow behaviour identical across workspaces.
export function subjectSwitcher(ids,selected,{className='course-scope',attribute='subject',label='筛选学科',english=false,tabs=false,labels}={}){
 const choices=ids.filter(id=>validCourseCode(id)||['all','mixed','unknown'].includes(id));
 return `<div class="${className}" data-subject-switch role="${tabs?'tablist':'group'}" aria-label="${label}">${choices.map(id=>`<button type="button" data-${attribute}="${id}" ${tabs?'role="tab" aria-selected':'aria-pressed'}="${id===selected}">${escapeHTML(english&&isSubject(id)?subjectInfo(id).english:labels?.get(id)??courseLabel(id))}</button>`).join('')}</div>`;
}
export function courseTabs(courses,selected,{all=false}={}) {
 if(!all&&courses.length===1)return `<div class="course-scope"><span class="mistake-course-name">${courseLabel(courses[0])}</span></div>`;
 return subjectSwitcher(all?['all',...courses]:courses,selected);
}

// Keep the existing data attributes so each page owns its filters and data.
export function teacherSubjectMenu(options,selected,{attribute='subject',label='筛选学科',className=''}={}){
 const current=options.find(o=>o.id===selected)||options[0];
 if(!current)return '';
 const buttons=options.map(o=>{
   const count=o.total==null?'':'<small>'+escapeHTML(o.total)+'</small>';
   return `<button type="button" data-${attribute}="${escapeHTML(o.id)}" aria-pressed="${o===current}"><span>${escapeHTML(o.label)}</span>${count}</button>`;
 });
 return `<details class="teacher-subject ${className}">
   <summary><span>${escapeHTML(current.label)}</span></summary>
   <div class="teacher-subject-list${className==='bank-subject'?' bank-subject-list':''}" data-match-trigger role="group" aria-label="${escapeHTML(label)}">${buttons.join('')}</div>
 </details>`;
}
