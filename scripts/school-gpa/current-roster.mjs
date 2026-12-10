import {classKey} from '../../homework/course-scope.js';

// Core owns live enrollment. The school column and confirmed assignment audience
// remain fixed even when a teaching class later gains or loses a member.
export async function currentRoster(identity, config) {
  const teacher=config.teacherId.replace(/^bookself:/,''), classrooms=(config.classIds||[config.classId]).map(classKey);
  const {rows}=await identity.query(`WITH members AS (SELECT c.id AS classroom,e.student_id AS student
    FROM econquest.ap_classes c JOIN econquest.ap_enrollments e ON e.class_id=c.id
    WHERE c.id=ANY($1::uuid[]) AND c.teacher_id=$2 AND c.course=$3 AND c.term=$4
    UNION SELECT c.id,u.id FROM econquest.classes c JOIN econquest.ap_legacy_course m ON m.class_id=c.id
    JOIN econquest.users u ON c.id=ANY(u.class_ids) AND u.role='student'
    WHERE c.id=ANY($1::uuid[]) AND c.teacher_id=$2 AND m.course=$3 AND m.term=$4) SELECT m.student::text,m.classroom::text,k.school_id FROM members m LEFT JOIN econquest.ap_student_keys k ON k.student_id=m.student`,[classrooms,teacher,config.subject,config.term]);
  const current=new Map();
  for(const row of rows){
    const id='bookself:'+row.student;
    if(!current.has(id))current.set(id,{classes:new Set(),school:row.school_id});
    current.get(id).classes.add(row.classroom);
  }
  return new Set(config.members.filter(member=>{
    const live=current.get(member.studentId);
    if(!live)return false;
    if(live.school?String(live.school)!==member.schoolStudentId:member.mapping==='identity')return false;
    return (member.classIds||[config.classId]).every(id=>live.classes.has(classKey(id)));
  }).map(member=>member.studentId));
}
