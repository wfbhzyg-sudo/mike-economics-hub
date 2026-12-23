import {questionLessonReference} from './lesson-reference.mjs';

export async function classTopicMarks(db,teacher,cls,ids){
  const sources=(await db.classTopicSources(teacher,ids,cls)).filter(s=>s.student!==db.excludedStudentId);
  const bankIds=new Set();
  for(const s of sources)for(const q of s.refs||[]){
    if(q.libraryQuestionId&&!questionLessonReference(q,s.work).topic)bankIds.add(q.libraryQuestionId);
  }
  const [units,bank]=await Promise.all([db.reportCatalog(),db.reportQuestionRefs([...bankIds])]);
  const catalog=new Map(units.flatMap(u=>(u.topics||[]).map(t=>[u.id+'/'+t.id,t.name||t.title||t.id])));
  const versions=new Map(bank.map(q=>[q.id,q])),topics=new Map(),people=new Map();
  for(const s of sources){
    const refs=new Map((s.refs||[]).map(q=>[String(q.id),q])),seen=new Set();
    for(const [id,score,max] of s.marks||[]){
      if(seen.has(String(id))||!Number.isFinite(score)||!Number.isFinite(max)||max<=0||score<0)continue;
      seen.add(String(id));
      const q=refs.get(String(id))||{},bankQ=versions.get(q.libraryQuestionId);
      let ref=questionLessonReference(q,s.work);
      if(!ref.topic&&bankQ&&(bankQ.version||1)===(q.libraryVersion||1))ref=questionLessonReference(bankQ,s.work);
      if(!ref.unit||!ref.topic)continue;
      const key=ref.unit+'/'+ref.topic;
      if(!topics.has(key))topics.set(key,{key,unit:ref.unit,topic:ref.topic,name:catalog.get(key)||ref.topic});
      if(!people.has(s.student))people.set(s.student,new Map());
      const cells=people.get(s.student),cell=cells.get(key)||[s.student,key,0,0,0];
      cell[2]+=score;cell[3]+=max;cell[4]++;cells.set(key,cell);
    }
  }
  // One tuple per student/topic, regardless of question count.
  return {topics:[...topics.values()],cells:[...people.values()].flatMap(cells=>[...cells.values()])};
}
