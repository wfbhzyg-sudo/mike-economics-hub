// Only the dedicated classroom, never the separate unnumbered trial account.
// These are stable identity keys, not credentials. Do not bundle in the client.
export const demoTeacher = '22022159-530a-42e7-82c4-8ffa23521984';
export const demoClass = '4b5d91e0-3ca2-4cae-8b17-52731002ed36';
export const demoStudents = Object.freeze([
  'f1f70fea-25ed-4ba6-8fab-c9419c99cf43',
  'd13cae52-1fd6-443a-a043-5754414469ee',
  '07b4c2ff-fd37-421e-9950-48a6d5fd5e85',
  '9a44c6e0-f1f9-41b1-94a9-414c42d5e08e',
  'f2124c44-296d-46f1-a64a-b42e43991c21',
  '5f284dc9-b516-4790-b91a-ee796e8acc59',
  '8076903e-c2c8-472f-a37a-799c2aacaefa',
  'e55ddd80-b292-442d-ad4c-c33ba53d63b2',
  '8317d83a-5a56-497a-a3e9-5314f2750c0e',
  '89957efb-5727-4818-8bb6-ba479c2b99b5',
]);
const ids = new Set([demoTeacher, ...demoStudents]);
export function isDemo(user) {
  return ids.has(String(user?.id || '').replace(/^bookself:/, ''));
}

export const demoUnit = id => id === 'micro-unit-1' || id === 'micro-unit-2';
export const inDemoClass = key => String(key).replace(/^bookself-class:/,'') === demoClass;
export const permitsUnit = (user,unit) => !isDemo(user) || demoUnit(unit?.id);
export const permitsDeck = (user,file) => !isDemo(user) ||
  /^assets\/interactive-slides\/micro\/(?:1\.[1-6]|2\.[1-9])\.html$/.test(file);

// Some multi-unit exams are stored on the Unit 1 shelf. A shelf alone is
// insufficient evidence of scope. Require every assessed topic to be in range.
const demoTopic = topic => typeof topic === 'string' && /^(?:1\.[1-6]|2\.[1-9])$/.test(topic);
export function permitsQuestion(user,q) {
  if(!isDemo(user))return true;
  return demoUnit(q?.unitId) && demoTopic(q.topic) &&
    (q.relatedTopics == null || Array.isArray(q.relatedTopics) && q.relatedTopics.every(demoTopic));
}
export function demoQuestions(user,rows){
  return isDemo(user)?rows.filter(q=>permitsQuestion(user,q)):rows;
}
// Original exam, answer and compilation PDFs may contain all six units.
// Give the demo the same scoped question slices as the bank, never a whole paper.
export function visibleResources(user,unit){
  const rows=unit.resources||[];
  return isDemo(user)?rows.filter(r=>['slides','presentation-original','pptx','textbook'].includes(r.kind)&&
    (!r.topicId||demoTopic(r.topicId))).map(({sourceFileId,...r})=>r):rows;
}
