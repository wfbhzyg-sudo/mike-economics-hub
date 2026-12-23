import test from 'node:test';
import assert from 'node:assert/strict';
import {buildCedUnits} from '../scripts/ap-bank/ced-topics.mjs';
import {localCedGroup} from '../homework-server/ced-topic-groups.mjs';
import {libraryCatalogTopic, practiceTopicLabels} from '../homework-server/practice-topic-labels.mjs';
import {buildCatalog} from '../homework-server/self-practice-model.mjs';
import {createLibrary} from '../homework-server/library.mjs';

const units = ['english-lang','physics-c-em'].flatMap(course => buildCedUnits(course, 'teacher'));

test('63 local groups have specific titles and CED references within their own unit', () => {
  const english = [], physics = [];
  for (const unit of units) for (const topic of unit.topics) {
    const group = localCedGroup(unit.id, topic.id);
    const {name} = practiceTopicLabels(unit, topic);
    assert(name && !name.includes('单元主题'));
    if (!group) continue;
    assert.equal(group.name, name);
    assert(group.page > 0 && group.reference);
    (unit.id.startsWith('english') ? english : physics).push(topic.id);
  }
  assert.deepEqual(english, Array.from({length:54}, (_,i) => Math.floor(i/6)+1+'.'+(i%6+1)));
  assert.deepEqual(physics, ['1.6','1.7','2.4','2.5','3.5','3.6','4.5','5.4','5.5']);
  assert.equal(localCedGroup('english-lang-unit-9','9.6').name, '引入反方观点的时机与过渡');
  assert.equal(localCedGroup('physics-c-em-unit-5','5.5').name, 'LC 电路中的电磁振荡');
  assert.equal(localCedGroup('english-lang-unit-2','1.1'), null);
  assert.equal(localCedGroup('physics-c-em-unit-1','1.1'), null);
  assert.equal(localCedGroup('chemistry-unit-1','1.1'), null);
});

test('library only fills placeholders after access filtering and never changes stored topics or practice eligibility', async () => {
  const original = structuredClone(units);
  const library = createLibrary({db:{list:async kind => kind === 'library-unit' ? units : []}});
  async function catalog(role) {
    let result;
    await library.handle({route:['library','catalog'], req:{url:'/api/homework/library/catalog'},
      user:{role,id:role}, method:'GET', availableClasses:async()=>[], json:(_,data)=>{result=data;}});
    return result.units;
  }
  assert.deepEqual(await catalog('student'), []);
  const visible = await catalog('teacher');
  assert.equal(visible.length, units.length);
  for (const unit of visible) for (const topic of unit.topics) {
    const group = localCedGroup(unit.id, topic.id);
    if (group) assert.deepEqual(topic, {id:topic.id, title:group.name});
    else assert.equal(topic.title, units.find(u=>u.id===unit.id).topics.find(t=>t.id===topic.id).title);
  }
  const topic = {id:'1.1',name:'Audience',title:'受众'};
  assert.deepEqual(libraryCatalogTopic(units[0].id, topic), topic);
  assert.deepEqual(practiceTopicLabels(units[0],topic), {name:'Audience',title:'受众'});
  const q = {unitId:units[0].id, id:'x', number:1, topic:'1.1', type:'choice', status:'ready',
    answer:'B', options:['A','B','C','D'], questionImages:['a'], collection:'bank'};
  const eligible = collection => buildCatalog({units, questionsByUnit:{[q.unitId]:[{...q,collection}]}});
  assert.equal(eligible('bank')[0].topics[0].name,'修辞分析与论证综合练习');
  assert.deepEqual(eligible('exam'), []);
  assert.deepEqual(units, original);
});
