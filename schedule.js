loadState();
initSidebar('schedule');
initModal();

document.getElementById('task-date').value = new Date().toISOString().split('T')[0];

function onSubjectsChanged() { populateSubjectSelect(); }

function populateSubjectSelect() {
  const select = document.getElementById('task-subject');
  const current = select.value;
  select.innerHTML = '<option value="General">General</option>' +
    state.subjects.map(s => `<option value="${s}" ${s === current ? 'selected' : ''}>${s}</option>`).join('');
}

document.getElementById('add-task-btn').addEventListener('click', () => {
  const title = document.getElementById('task-title').value.trim();
  const subject = document.getElementById('task-subject').value;
  const date = document.getElementById('task-date').value;
  const type = document.getElementById('task-type').value;
  if (!title || !date) return;
  state.tasks.push({ id: Date.now().toString(), title, subject, date, type, done: false });
  document.getElementById('task-title').value = '';
  saveState();
  renderTasks();
});

document.getElementById('task-search').addEventListener('input', renderTasks);

function renderTasks() {
  const container = document.getElementById('tasks-container');
  const search = document.getElementById('task-search').value.toLowerCase();
  const tasks = [...state.tasks]
    .filter(t => !search || t.title.toLowerCase().includes(search) || t.subject.toLowerCase().includes(search))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (tasks.length === 0) {
    container.innerHTML = '<p class="empty-state">No tasks yet. Add one to get started!</p>';
    return;
  }

  const grouped = {};
  tasks.forEach(t => { if (!grouped[t.date]) grouped[t.date] = []; grouped[t.date].push(t); });

  container.innerHTML = Object.entries(grouped).map(([date, items]) => {
    const d = new Date(date + 'T00:00:00');
    return `<div class="task-date-group">
      <div class="task-date-label">${formatDateLabel(d)}</div>
      ${items.map(t => `
        <div class="task-item">
          <div class="task-checkbox ${t.done ? 'checked' : ''}" data-id="${t.id}"></div>
          <span class="task-text ${t.done ? 'done' : ''}">${t.title}</span>
          <span style="font-size:11px;color:var(--text3);margin-right:6px">${t.subject}</span>
          <span class="task-badge badge-${t.type}">${t.type}</span>
          <span class="task-delete" data-id="${t.id}">✕</span>
        </div>
      `).join('')}
    </div>`;
  }).join('');

  container.querySelectorAll('.task-checkbox').forEach(cb => {
    cb.addEventListener('click', () => {
      const task = state.tasks.find(t => t.id === cb.dataset.id);
      if (task) { task.done = !task.done; state.stats.tasksCompleted = state.tasks.filter(t => t.done).length; saveState(); renderTasks(); }
    });
  });
  container.querySelectorAll('.task-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      state.tasks = state.tasks.filter(t => t.id !== btn.dataset.id);
      state.stats.tasksCompleted = state.tasks.filter(t => t.done).length;
      saveState(); renderTasks();
    });
  });
}

populateSubjectSelect();
renderTasks();
