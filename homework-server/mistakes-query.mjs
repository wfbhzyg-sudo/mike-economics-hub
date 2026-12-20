import {personalTiming} from './individual-deadlines.mjs';
import {requireStudent,assert} from './validation.mjs';
import {audienceClasses} from '../homework/assignment-audience.js';
import {reviewedCourse} from '../homework/course-scope.js';

export function compactMistakeRequest(user,params){
  if(params.get('view')!=='mistakes')return false;
  requireStudent(user,'仅学生可查看');
  assert(params.get('mistakeBook')==='1','请指定错题本',400);
  return true;
}

// Only the authenticated learner's work can provide assignment IDs for review links.
export async function readLearningSources({user,db,accessibleWork,availableClasses,correctionReview,book,compact}){
  const student=user.role==='student',scope={studentId:user.id};
  const work=accessibleWork();
  const byPaper=kind=>work.then(({assignments})=>db.find(kind,{assignmentId:assignments.map(a=>a.id)}));
  const [records,classes,reviews,privateDrafts,notes,links,attempts,reports]=await Promise.all([
    work,availableClasses(),correctionReview.reviews(student?scope:{teacherId:user.id}),
    student?db.find('mistake-draft',scope):[],
    student?db.find('mistake-note',scope):byPaper('mistake-note'),
    byPaper('review-links'),
    student&&book?db.find('self-practice-attempt',{...scope,status:'submitted'}):[],
    student&&!compact?db.find('insight-report',scope):[],
  ]);
  return {work:records,classes,reviews,privateDrafts,notes,links,attempts,reports};
}

// AssignmentMistakeHeader is a projection for course filters and publication order.
// Deadlines on an individual mistake remain authoritative. Never use it for submission policy.
export function mistakeView({classes,assignments,mistakes,reviewTools},user){
  requireStudent(user,'仅学生可查看');
  return {classes,mistakes,...(reviewTools?{reviewTools}:{}),assignments:assignments.map(record=>{
    const a=personalTiming(record,user.id);
    const eligible=audienceClasses(a,user);
    return {id:a.id,title:a.title,course:a.course,courseId:a.courseId,courseName:a.courseName,
      displayCourseId:reviewedCourse(a)||undefined,
      libraryCourse:a.libraryCourse||null,libraryUnit:a.libraryUnit||null,libraryUnits:a.libraryUnits||[],
      classIds:eligible.length?eligible:a.classIds,published:Boolean(a.published),
      publishedAt:a.publishedAt||null,opensAt:a.opensAt||null,offline:Boolean(a.offline),format:a.format||'upload'};
  })};
}
