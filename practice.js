loadState();
initSidebar('practice');
initModal();

let session = { current: 0, questions: [], answers: [] };

document.getElementById('start-practice-btn').addEventListener('click', startPractice);
document.getElementById('retry-btn').addEventListener('click', startPractice);
document.getElementById('new-practice-btn').addEventListener('click', () => {
  document.getElementById('practice-results').classList.add('hidden');
  document.getElementById('practice-area').innerHTML = '';
  document.getElementById('practice-subject').value = '';
});

function startPractice() {
  const subject = document.getElementById('practice-subject').value;
  const questions = PRACTICE_QUESTIONS[subject];
  if (!questions) { alert('Please select a subject with practice questions available.'); return; }
  document.getElementById('practice-results').classList.add('hidden');
  session = {
    current: 0,
    questions: [...questions].sort(() => Math.random() - 0.5),
    answers: new Array(questions.length).fill(null),
  };
  renderQuestion();
}

function renderQuestion() {
  const { questions, current, answers } = session;
  const q = questions[current];
  const isAnswered = answers[current] !== null;
  const area = document.getElementById('practice-area');

  area.innerHTML = `
    <div class="question-card">
      <div class="question-number">Question ${current + 1} of ${questions.length}</div>
      <div class="question-text">${q.q.replace(/\n/g, '<br/>')}</div>
      <ul class="options-list">
        ${q.opts.map((opt, i) => {
          let cls = '';
          if (isAnswered) {
            if (i === q.answer) cls = 'correct';
            else if (i === answers[current]) cls = 'wrong';
          }
          return `<li class="option-item ${cls}" data-idx="${i}">
            <span class="option-letter">${'ABCD'[i]}.</span> ${opt}
          </li>`;
        }).join('')}
      </ul>
      ${isAnswered ? `<div class="explanation-box"><strong>Explanation:</strong> ${q.explain}</div>` : ''}
    </div>
    <div class="practice-nav">
      <button class="btn-secondary" id="prev-btn" style="width:auto" ${current === 0 ? 'disabled' : ''}>← Prev</button>
      <span style="color:var(--text2);font-size:12px">${answers.filter(a => a !== null).length} / ${questions.length} answered</span>
      ${current < questions.length - 1
        ? `<button class="btn-primary" id="next-btn" style="width:auto;padding:10px 20px" ${!isAnswered ? 'disabled' : ''}>Next →</button>`
        : `<button class="btn-primary" id="finish-btn" style="width:auto;padding:10px 20px" ${answers.some(a => a === null) ? 'disabled' : ''}>Finish</button>`
      }
    </div>
  `;

  if (!isAnswered) {
    area.querySelectorAll('.option-item').forEach(el => {
      el.addEventListener('click', () => {
        session.answers[session.current] = parseInt(el.dataset.idx);
        state.stats.questionsAnswered++;
        saveState();
        renderQuestion();
      });
    });
  }
  area.querySelector('#prev-btn')?.addEventListener('click', () => { session.current--; renderQuestion(); });
  area.querySelector('#next-btn')?.addEventListener('click', () => { session.current++; renderQuestion(); });
  area.querySelector('#finish-btn')?.addEventListener('click', showResults);
}

function showResults() {
  const { questions, answers } = session;
  const correct = answers.filter((a, i) => a === questions[i].answer).length;
  const pct = Math.round((correct / questions.length) * 100);
  document.getElementById('practice-area').innerHTML = '';
  document.getElementById('practice-results').classList.remove('hidden');
  document.getElementById('score-display').textContent = `${pct}%`;
  document.getElementById('result-breakdown').innerHTML =
    `${correct} correct out of ${questions.length} questions<br/><br/>` +
    (pct >= 70 ? '🎉 Great job! Keep it up.' : pct >= 50 ? '📖 Good effort — review the explanations.' : '💪 Keep practicing — you\'ve got this!');
}
