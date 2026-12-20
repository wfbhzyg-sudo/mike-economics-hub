// Only fetch collections a route actually reads. Every visit is fresh: there is
// no response cache, so returning after a publish, transfer or review reloads it.
export function workspaceCollections(route = 'assignments') {
  const [page, detail] = route.split('/');
  if (reviewRosterOrigin(route)) return [];
  if (/^(reviews\/queue\/|review\/[^/]+\/from-)(grading|requests)$/.test(route)) return [];
  if (['library', 'assignment-packs', 'mcq', 'mcq-analysis', 'device', 'trash', 'paper', 'grades',
    'history', 'gradebook', 'mistakes', 'overview', 'self-practice'].includes(page)) return [];
  if (page === 'mock-task') return detail ? [] : ['classes'];
  if (page === 'new' && detail !== 'upload') return [];
  if (['new', 'edit', 'answer', 'mcq-import', 'account'].includes(page)) return ['classes'];
  return ['assignments', 'submissions', 'classes'];
}

// The review URL carries the roster origin through reloads, copied links and manual student switches.
export function reviewRosterOrigin(route) {
  const match = /^review\/[^/]+\/roster\/([^/?#]+)\/(all|submitted|ungraded|missing|review|published|recorded|unrecorded)\/([^/?#]+)(\/published)?$/.exec(route);
  if (!match) return '';
  try {
    const assignment = encodeURIComponent(decodeURIComponent(match[1]));
    const classroom = encodeURIComponent(decodeURIComponent(match[3]));
    return `overview/${assignment}/${match[2]}/${classroom}${match[4] || ''}`;
  } catch { return ''; }
}

// Restore the per-submission assignment reference from this same, freshly authorized response.
export function learningPath(path) {
  if(!/^learning(?:\?|$)/.test(path) || path.includes('view=home') || path.includes('view=mistakes'))return path;
  return path+(path.includes('?')?'&':'?')+'assignmentRefs=1';
}
export function restoreLearningReferences(data) {
  if(!data?.assignmentRefs)return data;
  const assignments=new Map(data.assignments.map(a=>[a.id,a]));
  for(const submission of data.submissions){
    if(submission.assignmentRef){submission.assignment=assignments.get(submission.assignmentId);delete submission.assignmentRef;}
  }
  return data;
}

export async function teacherAssignmentCards(api) {
  const [{assignments},{classes}]=await Promise.all([api('assignments?view=cards'),api('classes')]);
  return {assignments,classes};
}

export async function loadWorkspaceData(api, route, classId = '') {
  const collections = workspaceCollections(route);
  const values = await Promise.all(collections.map(async key => [key, (await api(key))[key]]));
  const data = {assignments: [], submissions: [], classes: [], ...Object.fromEntries(values)};
  if (classId) {
    const id = 'bookself-class:' + classId;
    data.assignments = data.assignments.filter(a => a.classIds.includes(id));
    const assignments = new Set(data.assignments.map(a => a.id));
    data.submissions = data.submissions.filter(s => assignments.has(s.assignmentId));
  }
  return data;
}

// Keep the session policy, cancellation and retry messages with the calling shell.
export async function requestWorkspaceJSON(url, options, csrf, onUnauthorized, fallback) {
  const response = await fetch(url, {
    credentials: 'same-origin', ...options,
    headers: {'Content-Type': 'application/json', 'X-CSRF-Token': csrf, ...options.headers},
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
  const value = await response.json();
  if (response.ok) return value;
  if (response.status === 401) onUnauthorized();
  const error = Error(value.error || fallback);
  error.status = response.status;
  throw error;
}
