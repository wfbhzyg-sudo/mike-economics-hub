import {classKey} from '../../homework/course-scope.js';

// Core owns live enrollment. The school column and confirmed assignment audience
// remain fixed even when a teaching class later gains or loses a member.
export async function currentRoster(identity, config) {
  const teacher=config.teacherId.replace(/^bookself:/,''), classroom=classKey(config.classId);
  const {rows}=await identity.query(`WITH members AS (SELECT e.student_id AS student
    FROM econquest.ap_classes c JOIN econquest.ap_enrollments e ON e.class_id=c.id
    WHERE c.id=$1 AND c.teacher_id=$2 AND c.course=$3 AND c.term=$4
    UNION SELECT u.id FROM econquest.classes c JOIN econquest.ap_legacy_course m ON m.class_id=c.id
    JOIN econquest.users u ON c.id=ANY(u.class_ids) AND u.role='student'
    WHERE c.id=$1 AND c.teacher_id=$2 AND m.course=$3 AND m.term=$4) SELECT m.student::text,k.school_id FROM members m LEFT JOIN econquest.ap_student_keys k ON k.student_id=m.student`,[classroom,teacher,config.subject,config.term]);
  const expected=new Map(config.members.map(m=>[m.studentId,m]));
  return new Set(rows.flatMap(r=>{
    const id='bookself:'+r.student,member=expected.get(id);
    if(!member)return [];
    if(r.school_id?String(r.school_id)!==member.schoolStudentId:member.mapping==='identity')return [];
    return [id];
  }));
}
