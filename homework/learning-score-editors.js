import {confirmAction, removeClosedDialog} from './workspace-dialogs.js';
import {scoreMaximum} from './score-entry.js';
import {scopedAssignments, scopedStudents, buildRows, newestAssignmentFirst} from './learning-analytics-model.js';

export function createScoreEditors({state, classes, filter, getData, h, fill, refresh, toast}) {
  function maximumFor(assignment) {
    const grades = getData().submissions.filter(s => s.assignmentId === assignment.id).map(s => s.publishedGrade);
    return scoreMaximum(assignment, grades);
  }
  async function saveScore(id, action, body, fallback) {
    const response = await fetch('/api/homework/assignments/' + encodeURIComponent(id) + '/' + action, {
      method: 'PATCH', credentials: 'same-origin',
      headers: {'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf},
      body: JSON.stringify(body),
    });
    const value = await response.json();
    if (!response.ok) throw Error(value.error || fallback);
    return value;
  }
  function openClassEntry() {
    const dialog = document.createElement('dialog');
    dialog.className = 'lo-class-entry-dialog';
    dialog.setAttribute('aria-labelledby','lo-entry-title');
    dialog.innerHTML = `<form><header><h2 id="lo-entry-title">按班录入线下成绩</h2><button type="button" data-close aria-label="关闭">×</button></header>
      <div class="lo-entry-filters"><label>班级<select name="classId"></select></label><label>已布置的线下作业<select name="work"></select></label></div>
      <p class="lo-note">按 Enter 跳到下一位。留空不计均分，0 分计入。</p><div class="lo-entry-rows"></div>
      <footer><span role="status"></span><button type="submit" class="lo-btn lo-primary">保存并公布</button></footer></form>`;
    document.body.append(dialog);
    const form = dialog.querySelector('form'), roster = form.querySelector('.lo-entry-rows');
    const info = form.querySelector('[role=status]'), save = form.querySelector('[type=submit]');
    const cls = form.elements.classId, work = form.elements.work;
    let cells = [], busy = false, currentClass = '', currentWork = '';
    const dirty = () => [...roster.querySelectorAll('input')].some(i => i.value !== i.defaultValue || i.validity.badInput);
    const canLeave = async () => !busy && (!dirty() || confirmAction('放弃这次尚未保存的成绩？',{title:'成绩尚未保存',confirmLabel:'放弃修改',cancelLabel:'继续填写',destructive:true}));
    const close = async () => { if (await canLeave() && dialog.open) dialog.close(); };
    form.querySelector('[data-close]').onclick = close;
    dialog.oncancel = e => {e.preventDefault(); void close();};
    dialog.onclose = () => removeClosedDialog(dialog);
    const byClass = id => scopedAssignments(getData(),{classId:id,period:'all',includeBonus:true})
      .filter(a => (a.offline || a.format==='score') && a.published && !a.deletedAt).sort(newestAssignmentFirst);
    const options = classes.map(c => [c.id,c.name]);
    const initial = filter.classId || classes.find(c => byClass(c.id).length)?.id || classes[0]?.id || '';
    fill(cls, options, initial);
    function showRoster() {
      currentWork = work.value;
      const data = getData();
      const assignment = data.assignments.find(a => a.id === currentWork);
      cells = assignment ? buildRows(data,scopedStudents(data,{classId:cls.value,assignments:[assignment]}),[assignment],cls.value)
        .map(row => row.cells[0]).filter(cell => cell && (cell.required || cell.record?.grade))
        .sort((a,b) => a.student.name.localeCompare(b.student.name,'zh-CN')) : [];
      const fallback = assignment && maximumFor(assignment);
      roster.innerHTML = cells.map((cell,i) => {
        const grade=cell.record?.grade, max=grade?.maxPoints || fallback;
        return `<div class="lo-entry-row"><label for="lo-score-${i}">${h(cell.student.name)}</label>
          <input id="lo-score-${i}" type="number" data-index="${i}" min="0" step="0.1" inputmode="decimal" value="${h(grade?.total ?? '')}" placeholder="留空">
          <label>／ <input aria-label="${h(cell.student.name)}的满分" type="number" data-max="${i}" ${assignment.maximumEdited?'readonly':''} min="0.1" max="1000000" step="0.1" inputmode="decimal" value="${h(max ?? '')}" placeholder="满分"></label></div>`;
      }).join('');
      info.textContent = !assignment ? '这个班还没有已布置的线下作业。' : cells.length ? `共 ${cells.length} 位学生` : '没有可录入的学生。';
      save.disabled=true;
    }
    function showWorks() {
      currentClass = cls.value;
      const assignments = cls.value ? byClass(cls.value) : [];
      fill(work, assignments.map(a => [a.id,a.title || '线下作业']), assignments.find(a=>a.id===filter.assignmentId)?.id || assignments[0]?.id || '');
      showRoster();
    }
    cls.onchange = async () => {const value=cls.value;cls.value=currentClass;if(await canLeave()&&dialog.open){cls.value=value;showWorks();}};
    work.onchange = async () => {const value=work.value;work.value=currentWork;if(await canLeave()&&dialog.open){work.value=value;showRoster();}};
    roster.oninput = () => {save.disabled=!dirty();};
    roster.onkeydown = e => {
      if(e.key==='Enter'){e.preventDefault();const i=Number(e.target.dataset.index ?? e.target.dataset.max);
        const next=roster.querySelector('[data-index="'+(i+1)+'"]');(next||save).focus();next?.select();}
    };
    form.onsubmit = async e => {
      e.preventDefault(); if(busy || !dirty()) return;
      const entries=[];
      for(const [i,cell] of cells.entries()){
        const score=roster.querySelector('[data-index="'+i+'"]'), max=roster.querySelector('[data-max="'+i+'"]');
        if(score.value===score.defaultValue && max.value===max.defaultValue)continue;
        if(!max.value || !max.checkValidity()){info.textContent='请填写这位学生的有效满分';max.focus();return;}
        const grade=cell.record?.grade;
        entries.push({studentId:cell.student.id,score:score.value===''?null:Number(score.value),maxPoints:Number(max.value),
          submissionId:(cell.record?.effective||cell.record?.latest)?.id || null, revision:grade ? grade.revision||1 : 0});
      }
      busy=true;form.inert=true;info.textContent='正在保存…';
      try {
        const result = await saveScore(currentWork, 'class-scores', {classId:currentClass, entries}, '保存失败');
        dialog.close();await refresh();toast(`已公布 ${result.saved} 位学生的成绩`);
      } catch(error){info.textContent=error.message;} finally {busy=false;form.inert=false;}
    };
    showWorks();dialog.showModal();
  }

  function offlineEditor(cell) {
    if(cell.status==='conflict')return;
    if(cell.sourceAssignment)cell={...cell,assignment:cell.sourceAssignment};
    const grade = cell.record?.grade, submission = cell.record?.effective || cell.record?.latest;
    const max = maximumFor({...cell.assignment,maxPoints:grade?.maxPoints||cell.assignment.maxPoints});
    const blank = grade?.total == null;
    const dialog = document.createElement('dialog');
    dialog.className = 'lo-offline-dialog';
    dialog.setAttribute('aria-label','修改成绩');
    dialog.innerHTML = `<form method="dialog"><h2>${h(cell.student.name)} · ${h(cell.assignment.title)}</h2><p class="lo-offline-meta">留空不计均分，0 分计入均分</p><label class="lo-offline-field"><span>分数</span><input name="score" type="number" min="0" step="0.1" value="${blank ? '' : grade.total}" inputmode="decimal"></label><label class="lo-offline-field"><span>满分</span><input name="maxPoints" type="number" ${cell.assignment.maximumEdited?'readonly':''} min="0.1" max="1000000" step="0.1" required value="${max??''}" inputmode="decimal" placeholder="请填写本次满分"></label><label class="lo-offline-check"><input type="checkbox" name="absent"><span>留空（请假等，不计入均分）</span></label><p class="lo-offline-error" role="alert"></p><div class="lo-offline-actions"><button type="button" class="lo-btn" data-offline-cancel>取消</button><button type="submit" class="lo-btn lo-primary" data-offline-save>保存并更新统计</button></div><p class="lo-offline-note">保留原作答、逐题评分与改分历史；这里修改该学生的${cell.assignment.maximumEdited?'总分':'总分和满分'}。保存即公布；留空不会恢复旧分数。</p></form>`;
    document.body.append(dialog);
    const form = dialog.querySelector('form'), input = form.elements.score, maximum=form.elements.maxPoints, absent = form.elements.absent, error = form.querySelector('.lo-offline-error');
    absent.onchange = () => { input.disabled = absent.checked; if (!absent.checked) input.focus(); };
    dialog.querySelector('[data-offline-cancel]').onclick = () => dialog.close();
    dialog.addEventListener('close', () => removeClosedDialog(dialog));
    form.onsubmit = async event => {
      event.preventDefault(); error.textContent = '';
      const max=Number(maximum.value);if(!Number.isFinite(max)||max<=0){error.textContent='请填写大于 0 的满分';maximum.focus();return;}
      if (!absent.checked && (input.value === '' || !Number.isFinite(Number(input.value)) || Number(input.value)<0)) { error.textContent = '请输入非负分数，或勾选留空'; input.focus(); return; }
      const button = dialog.querySelector('[data-offline-save]'); button.disabled = true;
      try {
        await saveScore(cell.assignment.id, 'students/' + encodeURIComponent(cell.student.id) + '/score', {
          score: absent.checked ? null : Number(input.value), maxPoints:max,
          submissionId: submission?.id || null, revision: grade ? grade.revision || 1 : 0,
        }, '保存失败，请重试');
        dialog.close(); await refresh(); toast(absent.checked ? '已留空，不计入统计' : '成绩已更新，统计已重算');
      } catch (e) { error.textContent = e.message; button.disabled = false; }
    };
    dialog.showModal(); input.focus(); input.select();
  }
  return {openClassEntry, offlineEditor};
}
