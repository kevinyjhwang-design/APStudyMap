loadState();
initSidebar('exams');
initModal();

function onSubjectsChanged() { renderExamDates(); }

document.getElementById('exam-search').addEventListener('input', renderExamDates);
document.getElementById('exam-week-filter').addEventListener('change', renderExamDates);

function renderExamDates() {
  const search = document.getElementById('exam-search').value.toLowerCase();
  const weekFilter = document.getElementById('exam-week-filter').value;
  const today = new Date(); today.setHours(0,0,0,0);

  const exams = AP_EXAM_DATES_2026.filter(e => {
    const matchSearch = !search || e.name.toLowerCase().includes(search);
    const matchWeek = weekFilter === 'all' || e.week === weekFilter;
    return matchSearch && matchWeek;
  });

  const weeks = [
    { key: 'week1', label: 'Week 1 — May 4–8, 2026' },
    { key: 'week2', label: 'Week 2 — May 11–15, 2026' },
  ];

  const container = document.getElementById('exam-dates-container');
  container.innerHTML = weeks
    .filter(w => weekFilter === 'all' || w.key === weekFilter)
    .map(w => {
      const weekExams = exams.filter(e => e.week === w.key);
      if (!weekExams.length) return '';
      return `<div class="exam-week-section">
        <div class="exam-week-title">${w.label}</div>
        <div class="exam-grid">
          ${weekExams.map(e => {
            const d = new Date(e.date + 'T00:00:00');
            const days = Math.ceil((d - today) / 86400000);
            const mine = isMyExam(e.name);
            const countdown = days > 0 ? `${days} days away` : days === 0 ? 'Today!' : 'Passed';
            return `<div class="exam-card ${mine ? 'my-exam' : ''}">
              <div class="exam-card-name">${e.name}</div>
              <div class="exam-card-date">${d.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}</div>
              <div class="exam-card-time">${e.time}</div>
              ${mine ? '<div class="my-exam-badge"><i data-lucide="star"></i> My Exam</div>' : ''}
              <div class="exam-card-countdown">${countdown}</div>
            </div>`;
          }).join('')}
        </div>
      </div>`;
    }).join('');
  if (typeof lucide !== 'undefined') lucide.createIcons({ el: container });
}

renderExamDates();
