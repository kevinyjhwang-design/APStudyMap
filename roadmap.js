loadState();
initSidebar('roadmap');
initModal();

function onSubjectsChanged() { populateSelect(); }

function populateSelect() {
  const select = document.getElementById('roadmap-subject-select');
  const current = select.value;
  const allOptions = [...new Set([...state.subjects, ...Object.keys(ROADMAP_DATA)])];
  select.innerHTML = '<option value="">Select a course to view roadmap</option>' +
    allOptions.map(s => `<option value="${s}" ${s === current ? 'selected' : ''}>${s}</option>`).join('');
  if (current) renderRoadmap(current);
}

document.getElementById('roadmap-subject-select').addEventListener('change', e => {
  renderRoadmap(e.target.value);
});

function renderRoadmap(subject) {
  const container = document.getElementById('roadmap-container');
  if (!subject) {
    container.innerHTML = `<div class="empty-state-large"><div class="empty-icon"><i data-lucide="map"></i></div><p>Select a course above to see your study roadmap</p></div>`;
    if (typeof lucide !== 'undefined') lucide.createIcons({ el: container });
    return;
  }
  const data = ROADMAP_DATA[subject];
  if (!data) {
    container.innerHTML = `<div class="empty-state-large"><div class="empty-icon"><i data-lucide="wrench"></i></div><p>Roadmap for ${subject} coming soon!</p></div>`;
    if (typeof lucide !== 'undefined') lucide.createIcons({ el: container });
    return;
  }

  const today = new Date();
  const examEntry = AP_EXAM_DATES_2026.find(e =>
    e.name.toLowerCase().includes(subject.replace('AP ', '').toLowerCase())
  );
  const examDate = examEntry ? new Date(examEntry.date + 'T00:00:00') : null;

  container.innerHTML = `<div class="roadmap-timeline">
    ${data.map(phase => {
      let dotClass = '';
      if (examDate) {
        const weeksMatch = phase.time.match(/(\d+)/);
        if (weeksMatch) {
          const weeksOut = parseInt(weeksMatch[1]);
          const phaseDate = new Date(examDate);
          phaseDate.setDate(phaseDate.getDate() - weeksOut * 7);
          const daysToPhase = Math.ceil((phaseDate - today) / 86400000);
          if (daysToPhase < -7) dotClass = 'done';
          else if (Math.abs(daysToPhase) <= 7) dotClass = 'current';
        }
      }
      return `<div class="roadmap-phase">
        <div class="roadmap-dot ${dotClass}"></div>
        <div class="roadmap-phase-card">
          <div class="roadmap-phase-header">
            <span class="roadmap-phase-title">${phase.phase}</span>
            <span class="roadmap-phase-time">${phase.time}</span>
          </div>
          <p class="roadmap-phase-desc">${phase.desc}</p>
          <div class="roadmap-topics">
            ${phase.topics.map(t => `<span class="roadmap-topic">${t}</span>`).join('')}
          </div>
        </div>
      </div>`;
    }).join('')}
  </div>`;
  if (typeof lucide !== 'undefined') lucide.createIcons({ el: container });
}

populateSelect();
