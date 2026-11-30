import {canonicalQuestions} from '../homework/library-packs.js';
import {subjectInfo,unitCourse} from '../homework/subject-catalog.js';

function shuffle(items, random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function paperPool(questions, {course, topics, includePending, unitFrq}) {
  const selected = new Set(topics);
  const units = new Set(topics.map(id => id.split('.')[0]));
  const skills = new Set(subjectInfo(course)?.skills.filter(s => s.choice).map(s => String(s.id)));
  const seen = new Set(), pool = [];
  for (const q of canonicalQuestions(questions)) {
    if (unitCourse(q.unitId) !== course || !['choice','short'].includes(q.type) || !q.questionImages?.length ||
        q.deletedAt || q.duplicateOf || q.questionVisualStatus === 'incomplete' || seen.has(q.id) ||
        (!includePending && q.status !== 'ready') || q.reviewFlags?.some(flag => /answer-key-visible|来源包含评分说明和学生示例|需换成完整原题/i.test(flag))) continue;
    const labels = [...new Set([q.topic, ...(q.relatedTopics || [])].filter(Boolean))];
    const matches = labels.filter(t => selected.has(t));
    const unit = q.unitId.split('-').at(-1);
    if (!matches.length && unitFrq && q.type === 'short' && !labels.length && units.has(unit) &&
        !q.reviewFlags?.some(flag => /unit mapping require|单元归属待核对/i.test(flag))) matches.push('unit:' + unit);
    if (!matches.length) continue;
    const skill = String(q.skill || '').match(/^([1-9]\d*)(?:[.\s]|$)/)?.[1];
    const group = q.type === 'short' ? (matches[0].startsWith('unit:') ? 'unit-frq' : 'frq') : skills.has(skill) ? skill : 'unclassified';
    seen.add(q.id);
    pool.push({q, group, topics: matches.sort()});
  }
  return pool;
}

// Largest remainders convert the teacher's percentages into whole questions.
function skillTargets(weights, count, capacity, random) {
  const keys = Object.keys(weights);
  if (!keys.length || keys.some(k => !Number.isInteger(weights[k]) || weights[k] < 0 || weights[k] > 100) ||
      keys.reduce((n,k) => n + weights[k], 0) !== 100) throw Error('Skill 占比合计须为 100%。');
  const target = Object.fromEntries(keys.map(k => [k, Math.floor(weights[k] * count / 100)]));
  const extra = count - Object.values(target).reduce((a,b) => a + b, 0);
  const remainder = k => weights[k] * count % 100;
  const order = shuffle(keys, random).sort((a,b) => remainder(b) - remainder(a) ||
    Number(capacity[b] > target[b]) - Number(capacity[a] > target[a]));
  for (const k of order.slice(0, extra)) target[k]++;
  return target;
}

function quotas(pool, {count, frq, weights}, random) {
  if (!Number.isSafeInteger(count) || count < 1 || !Number.isSafeInteger(frq) || frq < 0 || frq > count) throw Error('请填写有效的总题数和 FRQ 题数。');
  const cap = {frq:0, 'unit-frq':0, unclassified:0};
  for (const row of pool) cap[row.group] = (cap[row.group] || 0) + 1;
  const skills = Object.keys(cap).filter(k => /^\d+$/.test(k)), mcq = count - frq;
  const available = skills.reduce((sum,k) => sum + cap[k], cap.unclassified);
  const shortage = [];
  if (available < mcq) shortage.push('MCQ 需要 '+mcq+' 道，可用 '+available+' 道');
  if (cap.frq + cap['unit-frq'] < frq) shortage.push('FRQ 需要 '+frq+' 道，可用 '+(cap.frq+cap['unit-frq'])+' 道');
  if (shortage.length) throw Error(shortage.join('；')+'。请增加 Topic 或调整题量。');
  let target;
  if (weights && mcq) {
    target = skillTargets(weights, mcq, cap, random);
    const missing = Object.keys(target).filter(k => target[k] > (cap[k] || 0));
    if (missing.length) throw Error(missing.map(k => 'Skill '+k+' 需要 '+target[k]+' 道，可用 '+(cap[k]||0)+' 道').join('；')+'。请调整占比或增加 Topic。');
  } else {
    target = Object.fromEntries(skills.map(k => [k,0]));
    const order = shuffle(skills, random);
    let left = mcq;
    while (left) {
      const remaining = order.filter(k => target[k] < cap[k]);
      if (!remaining.length) break;
      for (const k of remaining) { target[k]++; if (!--left) break; }
    }
    target.unclassified = left;
  }
  target.frq = Math.min(frq, cap.frq);
  target['unit-frq'] = frq - target.frq;
  return target;
}

// Each bucket contains interchangeable questions of one skill and Topic set.
// Residual edges let a shared question switch Topics when a rarer Topic needs it.
function balancedAllocation(buckets, targets, random) {
  const edges = [];
  const node = () => edges.push([]) - 1;
  const join = (a,b,cap) => {
    const forward = {to:b, remaining:cap, reverse:edges[b].length};
    edges[b].push({to:a, remaining:0, reverse:edges[a].length});
    edges[a].push(forward);
    return forward;
  };
  const sink = node(), groups = new Map(), topics = new Map();
  for (const [group,quota] of Object.entries(targets)) if (quota) {
    const id = node(); groups.set(group,id); join(id,sink,quota);
  }
  for (const b of buckets) {
    const id = node(); join(id,groups.get(b.group),b.questions.length);
    b.links = b.topics.map(topic => {
      if (!topics.has(topic)) topics.set(topic,{id:node(),count:0});
      return {topic, edge:join(topics.get(topic).id,id,b.questions.length)};
    });
  }
  const augment = start => {
    const via = new Map([[start,null]]), queue = [start];
    for (let i=0; i<queue.length && !via.has(sink); i++) {
      for (const e of edges[queue[i]]) if (e.remaining && !via.has(e.to)) {
        via.set(e.to,{from:queue[i],edge:e}); queue.push(e.to);
      }
    }
    if (!via.has(sink)) return false;
    for (let n=sink; n!==start;) {
      const {from,edge}=via.get(n);
      edge.remaining--; edges[n][edge.reverse].remaining++; n=from;
    }
    return true;
  };
  const active = shuffle([...topics.values()],random);
  for (let left=Object.values(targets).reduce((a,b)=>a+b,0);left>0;) {
    if (!active.length) throw Error('可用题量已变化，请重新选择。');
    let min=0;
    for(let i=1;i<active.length;i++) if(active[i].count<active[min].count) min=i;
    if(augment(active[min].id)){active[min].count++;left--;}else active.splice(min,1);
  }
  const selections=[];
  for(const b of buckets){
    const candidates=shuffle(b.questions,random);let used=0;
    for(const {topic,edge} of b.links){
      const n=b.questions.length-edge.remaining;
      for(let i=0;i<n;i++)selections.push({q:candidates[used++],topic,group:b.group});
    }
  }
  return shuffle(selections,random);
}

export function makePaper(pool, spec, random=Math.random) {
  const targets=quotas(pool,spec,random), buckets=new Map();
  for(const row of pool) if(targets[row.group]){
    const key=JSON.stringify([row.group,row.topics]);
    if(!buckets.has(key))buckets.set(key,{group:row.group,topics:row.topics,questions:[]});
    buckets.get(key).questions.push(row.q);
  }
  return balancedAllocation(shuffle([...buckets.values()],random),targets,random);
}

export function replacement(pool, paper, index, random=Math.random) {
  const current=paper[index], used=new Set(paper.map(r=>r.q.id));
  const candidates=pool.filter(r=>!used.has(r.q.id)&&r.group===current.group&&r.topics.includes(current.topic));
  if(!candidates.length)return null;
  return {...current,q:candidates[Math.floor(random()*candidates.length)].q};
}
