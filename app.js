/* ============================================================
   LinguaFlow — Main App Logic
   ============================================================ */

// ---- STATE ----
const state = {
  lang: 'spanish',
  lesson: null,
  page: 'home',
  flashcard: { index: 0, revealed: false },
  quiz: { questions: [], current: 0, score: 0, answered: false },
  progress: JSON.parse(localStorage.getItem('lf_progress') || '{}'),
  xp: parseInt(localStorage.getItem('lf_xp') || '0'),
  streak: parseInt(localStorage.getItem('lf_streak') || '1'),
};

// ---- SAVE / LOAD ----
function saveState() {
  localStorage.setItem('lf_progress', JSON.stringify(state.progress));
  localStorage.setItem('lf_xp', state.xp);
  localStorage.setItem('lf_streak', state.streak);
}

function markLessonDone(lang, lessonId) {
  const key = `${lang}_${lessonId}`;
  if (!state.progress[key]) {
    state.progress[key] = true;
    state.xp += 20;
    saveState();
    document.getElementById('xp-display').textContent = state.xp + ' XP';
    updateHomeDashboard();
  }
}

// ---- PAGE ROUTING ----
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`page-${name}`).classList.add('active');
  document.querySelector(`[data-page="${name}"]`)?.classList.add('active');
  state.page = name;
  if (name === 'home') updateHomeDashboard();
}

// ---- HOME DASHBOARD ----
function updateHomeDashboard() {
  const total = Object.values(LANGUAGES).reduce((a, l) => a + l.lessons.length, 0);
  const done = Object.keys(state.progress).length;
  document.getElementById('stat-xp').textContent = state.xp;
  document.getElementById('stat-done').textContent = done;
  document.getElementById('stat-streak').textContent = state.streak + '🔥';
  document.getElementById('progress-pct').textContent =
    `${Math.round((done / total) * 100)}% complete`;
}

// ---- LANGUAGE + LESSONS ----
function renderLanguages() {
  const grid = document.getElementById('lang-grid');
  grid.innerHTML = '';
  Object.entries(LANGUAGES).forEach(([code, lang]) => {
    const card = document.createElement('div');
    card.className = 'lang-card' + (state.lang === code ? ' selected' : '');
    card.innerHTML = `<span class="flag">${lang.flag}</span><div class="lang-name">${lang.name}</div>`;
    card.onclick = () => { state.lang = code; renderLanguages(); renderLessons(); };
    grid.appendChild(card);
  });
}

function renderLessons() {
  const lang = LANGUAGES[state.lang];
  const grid = document.getElementById('lessons-grid');
  grid.innerHTML = '';
  lang.lessons.forEach(lesson => {
    const done = state.progress[`${state.lang}_${lesson.id}`];
    const card = document.createElement('div');
    card.className = 'lesson-card';
    card.innerHTML = `
      ${done ? '<span class="lesson-badge">✓ Done</span>' : ''}
      <span class="lesson-icon">${lesson.icon}</span>
      <div class="lesson-title">${lesson.title}</div>
      <div class="lesson-meta">${lesson.words.length} words · Flashcards + Quiz</div>
    `;
    card.onclick = () => openLesson(lesson.id);
    grid.appendChild(card);
  });
}

function openLesson(lessonId) {
  state.lesson = lessonId;
  startFlashcards();
  showPage('flashcard');
}

// ---- FLASHCARDS ----
function startFlashcards() {
  state.flashcard = { index: 0, revealed: false };
  renderFlashcard();
}

function renderFlashcard() {
  const lang = LANGUAGES[state.lang];
  const lesson = lang.lessons.find(l => l.id === state.lesson);
  const words = lesson.words;
  const idx = state.flashcard.index;
  const word = words[idx];

  // Progress bar
  document.getElementById('fc-fill').style.width = `${((idx + 1) / words.length) * 100}%`;
  document.getElementById('fc-count').textContent = `${idx + 1} / ${words.length}`;
  document.getElementById('fc-lesson-title').textContent = `${lang.flag} ${lesson.title}`;

  const card = document.getElementById('flashcard');
  card.innerHTML = `
    <div class="fc-hint">Tap to reveal translation</div>
    <div class="fc-word">${word.word}</div>
    <div class="fc-pronunciation">/${word.pronunciation}/</div>
    ${state.flashcard.revealed ? `
      <div class="fc-translation">${word.translation}</div>
      <div class="fc-example">"${word.example}"</div>
    ` : ''}
  `;

  // Show/hide buttons
  document.getElementById('fc-btn-next').style.display = state.flashcard.revealed ? 'inline-block' : 'none';
  document.getElementById('fc-btn-reveal').style.display = state.flashcard.revealed ? 'none' : 'inline-block';

  // Last card
  const isLast = idx === words.length - 1;
  document.getElementById('fc-btn-next').textContent = isLast ? '🎯 Take Quiz' : 'Next →';
  document.getElementById('fc-btn-next').onclick = isLast ? goToQuiz : nextFlashcard;
}

function revealFlashcard() {
  state.flashcard.revealed = true;
  renderFlashcard();
}

function nextFlashcard() {
  state.flashcard.index++;
  state.flashcard.revealed = false;
  renderFlashcard();
}

function goToQuiz() {
  markLessonDone(state.lang, state.lesson);
  startQuiz();
  showPage('quiz');
}

// ---- QUIZ ----
function startQuiz() {
  const questions = getQuizQuestions(state.lang, state.lesson);
  state.quiz = { questions, current: 0, score: 0, answered: false };
  renderQuiz();
}

function renderQuiz() {
  const q = state.quiz.questions[state.quiz.current];
  if (!q) { showResults(); return; }

  document.getElementById('quiz-num').textContent = `Question ${state.quiz.current + 1} of ${state.quiz.questions.length}`;
  document.getElementById('fc-fill-quiz').style.width =
    `${((state.quiz.current) / state.quiz.questions.length) * 100}%`;
  document.getElementById('fc-count-quiz').textContent =
    `${state.quiz.current + 1} / ${state.quiz.questions.length}`;

  document.getElementById('quiz-question').textContent = q.question;
  document.getElementById('quiz-pron').textContent = `/${q.pronunciation}/`;

  const optionsEl = document.getElementById('quiz-options');
  optionsEl.innerHTML = '';
  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = opt;
    btn.onclick = () => answerQuiz(opt, btn);
    optionsEl.appendChild(btn);
  });

  document.getElementById('quiz-feedback').className = 'quiz-feedback';
  document.getElementById('quiz-next').className = 'quiz-next';
  state.quiz.answered = false;
}

function answerQuiz(choice, btn) {
  if (state.quiz.answered) return;
  state.quiz.answered = true;

  const q = state.quiz.questions[state.quiz.current];
  const correct = choice === q.correct;

  document.querySelectorAll('.quiz-opt').forEach(b => {
    b.disabled = true;
    if (b.textContent === q.correct) b.classList.add('correct');
  });

  if (!correct) btn.classList.add('wrong');
  else state.quiz.score++;

  const fb = document.getElementById('quiz-feedback');
  fb.className = 'quiz-feedback show ' + (correct ? 'ok' : 'bad');
  fb.textContent = correct
    ? '✓ Correct! Well done.'
    : `✗ The answer is "${q.correct}".`;

  document.getElementById('quiz-next').className = 'quiz-next show';
}

function nextQuiz() {
  state.quiz.current++;
  if (state.quiz.current >= state.quiz.questions.length) {
    showResults();
  } else {
    renderQuiz();
  }
}

// ---- RESULTS ----
function showResults() {
  const total = state.quiz.questions.length;
  const score = state.quiz.score;
  const pct = Math.round((score / total) * 100);

  const stars = pct >= 80 ? '⭐⭐⭐' : pct >= 50 ? '⭐⭐' : '⭐';
  const msg = pct === 100 ? 'Perfect score! Outstanding!' :
    pct >= 80 ? 'Great work! Keep it up!' :
    pct >= 50 ? 'Good effort! Review and retry.' :
    'Keep practicing — you\'ve got this!';

  document.getElementById('result-score').textContent = `${score}/${total}`;
  document.getElementById('result-pct').textContent = `${pct}% correct`;
  document.getElementById('result-stars').textContent = stars;
  document.getElementById('result-msg').textContent = msg;

  // Bonus XP
  state.xp += score * 5;
  saveState();
  document.getElementById('xp-display').textContent = state.xp + ' XP';

  showPage('result');
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  // Nav
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => showPage(btn.dataset.page));
  });

  // Flashcard tap
  document.getElementById('flashcard').addEventListener('click', () => {
    if (!state.flashcard.revealed) revealFlashcard();
  });

  document.getElementById('fc-btn-reveal').addEventListener('click', e => {
    e.stopPropagation(); revealFlashcard();
  });

  document.getElementById('fc-btn-skip').addEventListener('click', () => {
    const lang = LANGUAGES[state.lang];
    const lesson = lang.lessons.find(l => l.id === state.lesson);
    if (state.flashcard.index < lesson.words.length - 1) {
      state.flashcard.index++;
      state.flashcard.revealed = false;
      renderFlashcard();
    }
  });

  document.getElementById('quiz-next').addEventListener('click', nextQuiz);
  document.getElementById('btn-retry').addEventListener('click', () => {
    startQuiz(); showPage('quiz');
  });
  document.getElementById('btn-lessons').addEventListener('click', () => {
    renderLessons(); showPage('lessons');
  });

  // Initial render
  renderLanguages();
  renderLessons();
  updateHomeDashboard();

  document.getElementById('xp-display').textContent = state.xp + ' XP';
  document.getElementById('streak-display').textContent = '🔥 ' + state.streak;

  showPage('home');
});
