let currentQuestions = [];
let currentIndex = 0;
let scoreOk = 0;
let scoreKo = 0;
let timerInterval = null;
let secondsLeft = 85 * 60;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("next-btn").addEventListener("click", nextQuestion);
document.getElementById("restart-btn").addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});

function startQuiz() {
  const cat = document.getElementById("topic-select").value;
  const countSelect = document.getElementById("count-select");
  const limit = countSelect ? parseInt(countSelect.value, 10) : QUESTIONS.length;

  let pool = cat === "all"
    ? [...QUESTIONS]
    : QUESTIONS.filter(q => q.category === cat);

  pool.sort(() => Math.random() - 0.5);
  currentQuestions = pool.slice(0, Math.min(limit, pool.length));
  currentIndex = 0;
  scoreOk = 0;
  scoreKo = 0;
  secondsLeft = 85 * 60;

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  startTimer();
  renderQuestion();
}

function startTimer() {
  clearInterval(timerInterval);
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    secondsLeft--;
    updateTimerDisplay();
    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      showResults();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  document.getElementById("timer").textContent = `⏱️ ${mins}:${secs}`;
}

function renderQuestion() {
  const q = currentQuestions[currentIndex];
  document.getElementById("question-counter").textContent = `Pregunta ${currentIndex + 1} de ${currentQuestions.length}`;
  document.getElementById("topic-badge").textContent = q.topic;
  document.getElementById("question-text").textContent = q.question;

  const feedback = document.getElementById("feedback");
  feedback.classList.add("hidden");
  document.getElementById("next-btn").classList.add("hidden");

  const container = document.getElementById("options-container");
  container.innerHTML = "";

  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${String.fromCharCode(65 + idx)}) ${opt}`;
    btn.addEventListener("click", () => selectOption(idx, btn));
    container.appendChild(btn);
  });
}

function selectOption(selectedIdx, btn) {
  const q = currentQuestions[currentIndex];
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(b => b.disabled = true);

  if (selectedIdx === q.answer) {
    btn.classList.add("correct");
    scoreOk++;
  } else {
    btn.classList.add("wrong");
    buttons[q.answer].classList.add("correct");
    scoreKo++;
  }

  const feedback = document.getElementById("feedback");
  feedback.textContent = q.explanation;
  feedback.classList.remove("hidden");
  document.getElementById("next-btn").classList.remove("hidden");
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < currentQuestions.length) {
    renderQuestion();
  } else {
    clearInterval(timerInterval);
    showResults();
  }
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = currentQuestions.length;
  const blank = total - (scoreOk + scoreKo);
  const rawNet = Math.max(0, scoreOk - (scoreKo / 3));
  const scaled = ((rawNet / total) * 10).toFixed(2);

  document.getElementById("res-ok").textContent = scoreOk;
  document.getElementById("res-ko").textContent = scoreKo;
  document.getElementById("res-blank").textContent = blank;
  document.getElementById("res-score").textContent = scaled;
}
