loadState();
initSidebar('dashboard');
initModal();

function onSubjectsChanged() { renderDashboard(); }

function renderDashboard() {
  const today = new Date(); today.setHours(0,0,0,0);

  // Days to first exam
  const myExamDates = AP_EXAM_DATES_2026
    .filter(e => isMyExam(e.name))
    .map(e => new Date(e.date + 'T00:00:00'));
  const allDates = AP_EXAM_DATES_2026.map(e => new Date(e.date + 'T00:00:00'));
  const futureDates = (myExamDates.length ? myExamDates : allDates)
    .filter(d => d >= today).sort((a, b) => a - b);

  document.getElementById('days-to-exam').textContent =
    futureDates.length ? Math.ceil((futureDates[0] - today) / 86400000) : '--';
  document.getElementById('tasks-done').textContent = state.stats.tasksCompleted;
  document.getElementById('questions-answered').textContent = state.stats.questionsAnswered;
  document.getElementById('study-streak').textContent = state.stats.streak;

  // Upcoming exams
  const upcomingList = document.getElementById('upcoming-exams-list');
  const myExams = AP_EXAM_DATES_2026.filter(e => isMyExam(e.name)).slice(0, 6);
  const examsToShow = myExams.length ? myExams : AP_EXAM_DATES_2026.slice(0, 6);
  upcomingList.innerHTML = examsToShow.map(e => {
    const daysLeft = Math.ceil((new Date(e.date + 'T00:00:00') - today) / 86400000);
    const badgeClass = daysLeft <= 14 ? 'badge-soon' : daysLeft <= 30 ? 'badge-near' : 'badge-far';
    const label = daysLeft < 0 ? 'Passed' : daysLeft === 0 ? 'Today!' : `${daysLeft}d`;
    return `<div class="exam-item">
      <span class="exam-name">${e.name}</span>
      <span class="exam-date-badge ${badgeClass}">${label}</span>
    </div>`;
  }).join('');

  // Today's tasks
  const todayStr = new Date().toISOString().split('T')[0];
  const todayTasks = state.tasks.filter(t => t.date === todayStr);
  const todayContainer = document.getElementById('today-tasks');
  if (todayTasks.length === 0) {
    todayContainer.innerHTML = '<p class="empty-state">No tasks for today. Go to <a href="schedule.html">Schedule</a> to add some!</p>';
  } else {
    todayContainer.innerHTML = todayTasks.map(t => `
      <div class="task-item">
        <div class="task-checkbox ${t.done ? 'checked' : ''}" data-id="${t.id}"></div>
        <span class="task-text ${t.done ? 'done' : ''}">${t.title}</span>
        <span class="task-badge badge-${t.type}">${t.type}</span>
      </div>
    `).join('');
    todayContainer.querySelectorAll('.task-checkbox').forEach(cb => {
      cb.addEventListener('click', () => {
        const task = state.tasks.find(t => t.id === cb.dataset.id);
        if (task) { task.done = !task.done; state.stats.tasksCompleted = state.tasks.filter(t => t.done).length; saveState(); renderDashboard(); }
      });
    });
  }

  // Progress bars
  const progressContainer = document.getElementById('progress-bars');
  if (state.subjects.length === 0) {
    progressContainer.innerHTML = '<p class="empty-state">Add courses in the sidebar to track your progress.</p>';
    return;
  }
  progressContainer.innerHTML = state.subjects.map(s => {
    const subjectTasks = state.tasks.filter(t => t.subject === s);
    const done = subjectTasks.filter(t => t.done).length;
    const total = subjectTasks.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return `<div class="progress-item">
      <div class="progress-label">
        <span>${s.replace('AP ', '')}</span>
        <span>${done}/${total} tasks</span>
      </div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill" style="width:${pct}%"></div>
      </div>
    </div>`;
  }).join('');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

renderDashboard();
