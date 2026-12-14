import {openCorrectionEvidence} from '../homework/correction-evidence.js';
import {studentReportUrl} from '../homework/student-report-link.js';
import {correctionProgress, correctionLog} from '../homework/correction-progress.js';
import {teacherEvidenceReader, showTeacherEvidence} from '../homework/learning-evidence.js';
import {singleClassCourse} from '../homework/course-scope.js';
import {submissionLabel} from '../homework/ui-labels.js';
import {scoreBadge} from '../homework/score-bands.js';
import {escapeHTML as h} from '../homework/search-text.js';
import {hasItemScores} from '../homework/offline-answers.js';
import {assignmentRecords, gradeSummary, correctionCounts, countsForAverage} from '../homework/learning-model.js';
import {studentHomeworkSummary} from '../homework/learning-analytics-model.js';

export async function showStudentProfile(context,id,part='',scope=''){
 const {$, api, badge, button, courses, empty, hw, main, percent, qs, state, table, tabs, toast, when}=context;
 const previous=state.correctionProfileOrigin;
 if(previous&&previous.id===id&&state.lastHash?.startsWith('#corrections/student/')){scope=previous.scope;state.correctionProfileOrigin=null;}
 const version=state.version,requestId=(state.studentRequest||0)+1;state.studentRequest=requestId;
 const learning=await hw('learning');
 const roster=learning.students?.find(s=>s.id==='bookself:'+id);
 const profile=part!=='extended'&&roster?{student:roster,quest:{}}:await api('teacher/workspace/student?'+qs({studentId:id}));
 if(version!==state.version||requestId!==state.studentRequest)return;
 const identity=profile.student,memberships=(identity.classIds||[]).map(x=>x.replace(/^bookself-class:/,''));
 const classRows=new Map(state.meta.classes.map(c=>[c.id,c]));
 for(const c of learning.classes||[]){
   const key=c.id.replace(/^bookself-class:/,'');
   if(c.managed&&!classRows.has(key))classRows.set(key,{...c,id:key});
 }
 const available=[...classRows.values()].filter(c=>memberships.includes(c.id)||learning.assignments.some(a=>a.classIds?.includes('bookself-class:'+c.id)&&learning.submissions.some(x=>x.assignmentId===a.id&&x.studentId==='bookself:'+id)));
 if(scope&&!available.some(c=>c.id===scope))scope='';
 const classAssignments=learning.assignments.filter(a=>countsForAverage(a)&&a.published!==false&&!a.deletedAt&&(!scope||a.classIds?.includes('bookself-class:'+scope))&&(a.classIds?.some(x=>memberships.includes(x.replace(/^bookself-class:/,'')))||learning.submissions.some(x=>x.assignmentId===a.id&&x.studentId==='bookself:'+id)));
 const allClasses=[...(learning.classes||[]),...classRows.values()];
 const studentObj={...identity,id:'bookself:'+id,classIds:identity.classIds?.length?identity.classIds:memberships.map(c=>'bookself-class:'+c)};
 const hwSummary=studentHomeworkSummary(learning,studentObj,classAssignments,{classId:scope,classes:allClasses});
 const records=assignmentRecords(learning.submissions,classAssignments).filter(r=>r.studentId==='bookself:'+id&&classAssignments.some(a=>a.id===r.assignmentId)),sum=gradeSummary(records),graded=records.filter(r=>r.grade&&r.grade.total!=null).length,offline=records.filter(r=>r.grade&&(r.assignment.offline||r.assignment.format==='score')).length;
 const assignmentIds=new Set(classAssignments.map(a=>a.id));
 const corrections=correctionCounts(learning.mistakes.filter(m=>m.studentId==='bookself:'+id&&assignmentIds.has(m.assignmentId)));
 let s=identity,p=null;const concepts=profile.quest.concepts,className=state.meta.classes.filter(c=>memberships.includes(c.id)).map(c=>c.name).join(' · ');
 if(part==='extended'){
  const selected=available.find(c=>c.id===state.classId&&memberships.includes(c.id))||available.find(c=>memberships.includes(c.id));
  const course=singleClassCourse(selected);
  const book=state.meta.books.find(b=>b.id==='ap-'+course+'economics')?.id||state.book;
  p=await api('teacher/performance?'+qs({class:selected?.id,book,student:id}));if(version!==state.version||requestId!==state.studentRequest)return;s=p.students.find(x=>x.id===id);if(!s)throw Error('拓展学习记录暂时不可用，请返回作业与考试。');}
 const routes=[['student/'+id,'作业与考试'],['student/'+id+'/extended','拓展学习记录']],active='student/'+id+(part==='extended'?'/extended':'');
 const homeroom=learning.students?.find(u=>u.id==='bookself:'+id)?.homeroom;
 const header=`<div class="tw-student-header"><div class="tw-section-head"><div><h2>${h(s.name)}</h2><p class="tw-muted">${[s.username,homeroom&&'行政班 '+homeroom,className].filter(Boolean).map(h).join(' · ')}</p></div><div class="tw-actions"><a class="tw-button tw-primary" href="${h(studentReportUrl('bookself:'+id,{classId:scope}))}" target="_blank" rel="noopener">查看学习报告</a>${button('classes','返回班级')}</div></div></div>`;
 if(part==='extended'){
  main.innerHTML=`${header}${tabs(routes,active)}<section><h2>教材学习</h2><div class="tw-statline"><span><strong>${s.read}/${s.pages}</strong> 阅读页数</span><span><strong>${percent(s.overall.percent)}</strong> 最近答案正确率</span><span><strong>${s.attempts}</strong> 练习次数</span></div><p class="tw-note">每题取最后一次作答；重复尝试不重复计入正确率。无作答不计零分。教材与游戏记录独立于作业成绩。</p>${table(['章节','阅读','已答题','正确率','复习'],p.columns.map(c=>{const v=s.cells.find(x=>x.topicId===c.id);return `<tr><td>${h(c.title)}</td><td>${v.read}/${v.pages}</td><td>${v.total}</td><td>${percent(v.percent)}</td><td>${v.practiced?'已练习':'待练习'} · 第 ${v.reviewStage} 阶段</td></tr>`;}))}</section><section class="tw-section"><h2>最近教材作答</h2>${s.recent.length?table(['题目','作答','时间'],s.recent.map(a=>`<tr><td><a href="#question/${encodeURIComponent(a.questionId)}">${h(a.preview)}</a></td><td>${h(a.optionId)} · ${a.correct?'正确':'需回顾'}</td><td>${when(a.at)}</td></tr>`)):empty('还没有教材作答','学生开始练习后，会在这里显示逐题记录。')}</section><section class="tw-section"><h2>EconQuest 学习</h2><p class="tw-note">概念证据与游戏掌握独立记录，不与作业分数合并。</p><div class="tw-statline">${courses.map(([c,t])=>`<span><strong>${Object.keys(profile.quest.mastery[c]||{}).length}</strong> ${t} 已掌握路线</span>`).join('')}</div>${concepts.length?table(['概念','证据状态','尝试','回访通过'],concepts.map(c=>`<tr><td>${h(c.id)}</td><td>${h({repair:'需要补练',repaired:'已纠正',independent:'独立完成',revisited:'回访通过',practised:'已练习'}[c.status]||c.status)}</td><td>${c.attempts}</td><td>${c.revisitPasses}</td></tr>`)):empty('暂无游戏学习记录','完成游戏任务后会显示概念掌握与回访情况。')}</section>`;
  return;
 }
 let hwStatusFilter='all',hwCourseFilter='all';
 const renderHomeworkPanel=()=>{
   const matchCourse=item=>hwCourseFilter==='all'||item.course.id===hwCourseFilter;
   const scopedAll=hwSummary.all.filter(matchCourse);
   const scopedUnsub=hwSummary.unsubmitted.filter(matchCourse);
   const scopedSub=hwSummary.submitted.filter(matchCourse);
   const rowMarkup=item=>{
     const dueMeta=item.assignment.dueAt?'截止 '+when(item.assignment.dueAt):item.assignment.createdAt?'发布 '+when(item.assignment.createdAt):'';
     const metaLine=[dueMeta,item.late?'迟交':''].filter(Boolean).join(' · ');
     const actionCell=item.submitted&&item.record
       ?(item.isOffline?(hasItemScores(item.record.effective)?button('work/review/'+item.record.effective.id+'/profile','逐题作答'):'仅总分'):button('work/review/'+item.record.latest.id,'查看'))
       :button('work/overview/'+item.sourceAssignment.id,'查看作业');
     return `<tr data-submitted="${item.submitted}" data-course="${h(item.course.id)}">
       <td>
         <div class="tw-hw-title-row"><span class="lo-course-tag" data-course-tone="${h(item.course.tone)}">${h(item.course.label)}</span><strong>${h(item.assignment.title)}</strong></div>
         ${metaLine?`<p>${h(metaLine)}</p>`:''}
       </td>
       <td>${item.isOffline?badge('线下','warn'):'线上'}</td>
       <td>${item.grade&&item.grade.total!=null?`${item.grade.total}/${item.grade.maxPoints}`:'—'}</td>
       <td><span class="lo-chip" data-tone="${h(item.tone)}">${h(item.statusLabel)}</span></td>
       <td>${actionCell}</td>
     </tr>`;
   };
   const rowsHtml=(()=>{
     if(!hwSummary.total)return empty('暂无作业或考试记录','为该生所在班级发布作业或录入线下成绩后，会显示在这里。');
     if(hwStatusFilter==='unsubmitted'){
       return scopedUnsub.length?table(['作业 / 考试','来源','得分','状态','操作'],scopedUnsub.map(rowMarkup)):empty('没有未交作业','当前筛选下的作业均已提交。');
     }
     if(hwStatusFilter==='submitted'){
       return scopedSub.length?table(['作业 / 考试','来源','得分','状态','操作'],scopedSub.map(rowMarkup)):empty('还没有已交作业','学生提交作业或教师录入线下成绩后，会显示在这里。');
     }
     if(!scopedAll.length)return empty('暂无匹配作业','切换课程或状态筛选后再查看。');
     const groupedRows=scopedUnsub.length&&scopedSub.length
       ? [`<tr class="tw-hw-group-row" data-group="unsubmitted"><td colspan="5"><span>未交作业</span><small>${scopedUnsub.length} 份</small></td></tr>`,...scopedUnsub.map(rowMarkup),
          `<tr class="tw-hw-group-row" data-group="submitted"><td colspan="5"><span>已交作业</span><small>${scopedSub.length} 份</small></td></tr>`,...scopedSub.map(rowMarkup)]
       : scopedAll.map(rowMarkup);
     return table(['作业 / 考试','来源','得分','状态','操作'],groupedRows);
   })();
   return `<div class="tw-section-head tw-hw-head">
     <div><h2>作业提交情况</h2><p class="tw-muted">已交 ${scopedSub.length} 份 · 未交 ${scopedUnsub.length} 份</p></div>
     <div class="tw-hw-head-actions">
       <div class="lo-hw-tabs" role="group" aria-label="按提交状态筛选作业">
         <button type="button" data-tw-hw-status="all" aria-pressed="${hwStatusFilter==='all'}">全部 <b>${scopedAll.length}</b></button>
         <button type="button" data-tw-hw-status="unsubmitted" data-has-missing="${scopedUnsub.length>0}" aria-pressed="${hwStatusFilter==='unsubmitted'}">未交 <b>${scopedUnsub.length}</b></button>
         <button type="button" data-tw-hw-status="submitted" aria-pressed="${hwStatusFilter==='submitted'}">已交 <b>${scopedSub.length}</b></button>
       </div>
       ${button('analytics','打开学情分析')}
     </div>
   </div>
   ${hwSummary.courses.length>1?`<div class="lo-hw-courses" role="group" aria-label="按课程筛选作业">
     <button type="button" class="lo-course-filter" data-tw-hw-course="all" aria-pressed="${hwCourseFilter==='all'}">全部课程 <small>${hwSummary.total}</small></button>
     ${hwSummary.courses.map(c=>`<button type="button" class="lo-course-filter" data-tw-hw-course="${h(c.id)}" data-course-tone="${h(c.tone)}" aria-pressed="${hwCourseFilter===c.id}">${h(c.label)} <small>${c.total}</small></button>`).join('')}
   </div>`:''}
   ${rowsHtml}`;
 };
 main.innerHTML=`${header}${tabs(routes,active)}<label class="tw-profile-scope"><span>该学生的成绩范围</span><select id="student-grade-scope"><option value="">全部班级</option>${available.map(c=>`<option value="${c.id}" ${scope===c.id?'selected':''}>${h(c.name)}</option>`).join('')}</select></label><section class="student-kpis"><div><span>作业平均</span>${scoreBadge(sum.average)}<small>${graded} 次已出分</small></div><div><span>已交 / 应交</span><strong>${hwSummary.submittedCount}<em> / ${hwSummary.total}</em></strong><small>含线下 ${offline} 次</small></div><div><span>未交作业</span><strong${hwSummary.unsubmittedCount?' class="lo-metric-warn"':''}>${hwSummary.unsubmittedCount}</strong><small>${hwSummary.overdueCount?`${hwSummary.overdueCount} 份已逾期`:hwSummary.unsubmittedCount?'待学生提交':'全部已交'}</small></div><div data-student-corrections><span>待订正</span><strong>${corrections.open}</strong><small>已提交 ${corrections.review} · 已验收 ${corrections.verified}</small></div></section><section class="tw-section tw-profile-records" data-profile-homework>${renderHomeworkPanel()}</section><section class="cr-panel"><div class="cr-heading"><h2>最近订正</h2><a class="tw-button" href="#corrections/student/${encodeURIComponent('bookself:'+id)}/${encodeURIComponent(scope||'')}">该生订正</a></div><div data-profile-log>${correctionLog(correctionProgress(records,learning.mistakes).entries,h,{studentId:'bookself:'+id})}</div></section>`;
 const hwSection=main.querySelector('[data-profile-homework]');
 hwSection?.addEventListener('click',e=>{
   const st=e.target.closest('[data-tw-hw-status]');
   if(st){hwStatusFilter=st.dataset.twHwStatus||'all';hwSection.innerHTML=renderHomeworkPanel();return;}
   const cr=e.target.closest('[data-tw-hw-course]');
   if(cr){hwCourseFilter=cr.dataset.twHwCourse||'all';hwSection.innerHTML=renderHomeworkPanel();}
 });
 const returnLink=main.querySelector('.cr-heading a[href^="#corrections/student/"]');
 returnLink?.addEventListener('click',()=>{state.correctionProfileOrigin={id,scope,top:$('#teacher-content').scrollTop};});
 if(previous?.id===id&&state.lastHash?.startsWith('#corrections/student/'))state.restoreView=()=>{$('#teacher-content').scrollTop=previous.top;returnLink?.focus({preventScroll:true});};
 $('[data-profile-log]').onclick=e=>{const b=e.target.closest('[data-correction-evidence]');if(b)openCorrectionEvidence(b);};
 const evidence=document.createElement('details');evidence.className='tw-profile-evidence';
 evidence.open=available.some(c=>c.course==='igcse-0455'&&(!scope||c.id===scope));
 evidence.innerHTML='<summary>学习档位与技能分布</summary><div id="profile-evidence"></div>';
 main.querySelector('[data-profile-homework]').after(evidence);
 showTeacherEvidence($('#profile-evidence'),{read:teacherEvidenceReader(hw),student:'bookself:'+id,scope,h});
 const counter=$('[data-student-corrections]');
 let reading=false, lastActivityMarkup;
 const refreshCorrections=async()=>{
   if(reading||document.hidden||!counter.isConnected)return;
   reading=true;
   try{
     const {corrections:c,activity}=await hw('learning/student-performance?'+qs({student:'bookself:'+id,class:scope,view:'corrections'}));
     if(!counter.isConnected||requestId!==state.studentRequest||version!==state.version)return;
     const log=$('[data-profile-log]');
     if(log&&activity){
       const markup=correctionLog(activity,h,{studentId:'bookself:'+id});
       if(lastActivityMarkup!==markup){
         const expanded=log.querySelector('details')?.open;
         log.innerHTML=markup;lastActivityMarkup=markup;
         if(expanded&&log.querySelector('details'))log.querySelector('details').open=true;
       }
     }
     counter.querySelector('strong').textContent=String(c.open);
     counter.querySelector('small').textContent='已提交 '+c.review+' · 已验收 '+c.verified;
   }catch{}finally{reading=false;}
 };
 const timer=setInterval(refreshCorrections,30000);
 document.addEventListener('visibilitychange',refreshCorrections);
 window.addEventListener('focus',refreshCorrections);
 state.viewCleanup=()=>{clearInterval(timer);document.removeEventListener('visibilitychange',refreshCorrections);window.removeEventListener('focus',refreshCorrections);};
 $('#student-grade-scope').onchange=e=>{state.viewCleanup?.();void showStudentProfile(context,id,part,e.target.value).catch(error=>toast(error.message));};
}
