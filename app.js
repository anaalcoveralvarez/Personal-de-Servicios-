// Pestañas principales
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    tabPanels.forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    document.getElementById(target).classList.add("active");
  });
});

// Temario con búsqueda y progreso
const topicListEl = document.getElementById("topic-list");
const topicSearchEl = document.getElementById("topic-search");
const readerBadge = document.getElementById("reader-badge");
const readerCode = document.getElementById("reader-code");
const readerTitle = document.getElementById("reader-title");
const readerSummary = document.getElementById("reader-summary");
const readerIllustration = document.getElementById("reader-illustration");
const readerBody = document.getElementById("reader-body");
const markReadBtn = document.getElementById("mark-read-btn");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");

let currentFilter = "all";
let searchQuery = "";
let selectedTopicId = TEMARIO_OFICIAL[0].id;
let readTopics = new Set();

function updateProgress() {
  const count = readTopics.size;
  const total = TEMARIO_OFICIAL.length;
  progressText.textContent = `${count} / ${total} temas`;
  progressBar.style.width = `${Math.round((count / total) * 100)}%`;
}

function getTopicSvg(block) {
  if (block === "comun") {
    return `<svg viewBox="0 0 350 110" aria-hidden="true">
      <rect x="10" y="10" width="330" height="90" rx="14" fill="#fff1f2" stroke="#fda4af"/>
      <rect x="28" y="26" width="84" height="58" rx="8" fill="#ffffff" stroke="#9f1239" stroke-width="2"/>
      <line x1="40" y1="44" x2="100" y2="44" stroke="#9f1239" stroke-width="2.5"/>
      <line x1="40" y1="58" x2="94" y2="58" stroke="#fda4af" stroke-width="2.5"/>
      <text x="222" y="50" text-anchor="middle" font-size="14" font-weight="bold" fill="#881337">BLOQUE COMÚN (1–4)</text>
      <text x="222" y="70" text-anchor="middle" font-size="11.5" fill="#9f1239">Constitución · Estatuto · JCYL · Igualdad</text>
    </svg>`;
  }
  return `<svg viewBox="0 0 350 110" aria-hidden="true">
    <rect x="10" y="10" width="330" height="90" rx="14" fill="#fef3c7" stroke="#fcd34d"/>
    <circle cx="62" cy="55" r="24" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
    <text x="62" y="60" text-anchor="middle" font-size="13" font-weight="bold" fill="#b45309">ESP</text>
    <text x="222" y="50" text-anchor="middle" font-size="14" font-weight="bold" fill="#92400e">BLOQUE ESPECÍFICO (1–7)</text>
    <text x="222" y="70" text-anchor="middle" font-size="11.5" fill="#b45309">Lavandería · Limpieza · Comedores · PRL</text>
  </svg>`;
}

function renderMarkdownLite(md) {
  const lines = md.split("\n");
  let html = "";
  let inList = false;
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      if (inList) { html += "</ul>"; inList = false; }
      continue;
    }
    if (line.startsWith("# ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h2>${escapeHtml(line.slice(2))}</h2>`;
    } else if (line.startsWith("## ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<h3>${escapeHtml(line.slice(3))}</h3>`;
    } else if (line.startsWith("- ")) {
      if (!inList) { html += "<ul>"; inList = true; }
      html += `<li>${formatInlineBold(escapeHtml(line.slice(2)))}</li>`;
    } else {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<p>${formatInlineBold(escapeHtml(line))}</p>`;
    }
  }
  if (inList) html += "</ul>";
  return html;
}

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function formatInlineBold(s) {
  return s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function renderTopicList() {
  topicListEl.innerHTML = "";
  const q = searchQuery.trim().toLowerCase();
  const filtered = TEMARIO_OFICIAL.filter((t) => {
    const matchesBlock = currentFilter === "all" || t.block === currentFilter;
    const matchesText = !q || t.title.toLowerCase().includes(q) || t.code.toLowerCase().includes(q) || t.markdown.toLowerCase().includes(q);
    return matchesBlock && matchesText;
  });

  if (filtered.length === 0) {
    topicListEl.innerHTML = `<li class="muted">No hay temas que coincidan con la búsqueda.</li>`;
    return;
  }

  if (!filtered.some((t) => t.id === selectedTopicId)) {
    selectedTopicId = filtered[0].id;
  }

  filtered.forEach((topic) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "topic-item-btn" + (topic.id === selectedTopicId ? " active" : "");
    const checkMark = readTopics.has(topic.id) ? `<span class="read-check">✓</span>` : "";
    btn.innerHTML = `<small>${topic.code}${checkMark}</small><span>${escapeHtml(topic.title)}</span>`;
    btn.addEventListener("click", () => {
      selectedTopicId = topic.id;
      renderTopicList();
      renderTopicReader(topic);
    });
    li.appendChild(btn);
    topicListEl.appendChild(li);
  });

  const activeObj = filtered.find((t) => t.id === selectedTopicId) || filtered[0];
  renderTopicReader(activeObj);
}

function renderTopicReader(topic) {
  readerBadge.textContent = topic.block === "comun" ? "Bloque I · Común" : "Bloque II · Específico";
  readerCode.textContent = topic.code;
  readerTitle.textContent = topic.title;
  readerSummary.textContent = topic.summary || "";
  readerIllustration.innerHTML = getTopicSvg(topic.block);
  readerBody.innerHTML = renderMarkdownLite(topic.markdown);
  markReadBtn.textContent = readTopics.has(topic.id) ? "✓ Tema marcado como leído" : "Marcar tema como leído";
}

markReadBtn.addEventListener("click", () => {
  if (readTopics.has(selectedTopicId)) readTopics.delete(selectedTopicId);
  else readTopics.add(selectedTopicId);
  updateProgress();
  renderTopicList();
});

topicSearchEl.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderTopicList();
});

document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    currentFilter = chip.dataset.filter;
    renderTopicList();
  });
});

updateProgress();
renderTopicList();

// Exámenes anteriores con tiempo y respuestas
const examCardsEl = document.getElementById("exam-cards");
const examSetupEl = document.getElementById("exam-setup");
const examRunnerEl = document.getElementById("exam-runner");
const examQuestionsContainer = document.getElementById("exam-questions-container");
const examTimerEl = document.getElementById("exam-timer");
const toggleInstantBtn = document.getElementById("toggle-instant-mode");
const revealAllBtn = document.getElementById("reveal-all-answers-btn");
const finishExamBtn = document.getElementById("finish-exam-btn");
const backExamsBtn = document.getElementById("back-exams-btn");
const examSummaryEl = document.getElementById("exam-summary");

let activeExam = null;
let userAnswers = {};
let instantCorrection = true;
let forceRevealAll = false;
let examSecondsLeft = 0;
let examTimerId = null;

function renderExamCards() {
  examCardsEl.innerHTML = "";
  EXAMENES_ANTERIORES.forEach((ex) => {
    const card = document.createElement("div");
    card.className = "exam-card";
    card.innerHTML = `
      <div>
        <span class="badge">${escapeHtml(ex.year)} · ${ex.duration_minutes} min</span>
        <h3>${escapeHtml(ex.title)}</h3>
        <p class="muted">${escapeHtml(ex.notes)}</p>
        <p><strong>${ex.questions.length} preguntas</strong> con respuestas explicadas</p>
      </div>
      <button type="button" class="btn primary start-exam-btn">Empezar examen</button>
    `;
    card.querySelector(".start-exam-btn").addEventListener("click", () => startExam(ex));
    examCardsEl.appendChild(card);
  });
}

function startExam(ex) {
  activeExam = ex;
  userAnswers = {};
  instantCorrection = true;
  forceRevealAll = false;
  toggleInstantBtn.textContent = "Corrección: Inmediata";
  examSecondsLeft = ex.duration_minutes * 60;
  examSummaryEl.classList.add("hidden");
  examSetupEl.classList.add("hidden");
  examRunnerEl.classList.remove("hidden");
  document.getElementById("exam-runner-badge").textContent = `Convocatoria ${ex.year}`;
  document.getElementById("exam-runner-title").textContent = ex.title;
  updateExamTimer();
  clearInterval(examTimerId);
  examTimerId = setInterval(() => {
    examSecondsLeft--;
    updateExamTimer();
    if (examSecondsLeft <= 0) {
      clearInterval(examTimerId);
      finishExam();
    }
  }, 1000);
  renderExamQuestions();
}

function updateExamTimer() {
  const m = String(Math.floor(Math.max(0, examSecondsLeft) / 60)).padStart(2, "0");
  const s = String(Math.max(0, examSecondsLeft) % 60).padStart(2, "0");
  examTimerEl.textContent = `⏱️ ${m}:${s}`;
}

function renderExamQuestions() {
  examQuestionsContainer.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  activeExam.questions.forEach((item, idx) => {
    const block = document.createElement("div");
    block.className = "q-block";
    const chosen = userAnswers[idx];
    const showExp = forceRevealAll || (instantCorrection && chosen !== undefined);

    let optsHtml = `<div class="q-opts">`;
    item.options.forEach((opt, oIdx) => {
      let cls = "q-opt-btn";
      if (forceRevealAll || (instantCorrection && chosen !== undefined)) {
        if (oIdx === item.ans) cls += " correct";
        else if (oIdx === chosen && chosen !== item.ans) cls += " wrong";
      } else if (oIdx === chosen) {
        cls += " selected";
      }
      optsHtml += `<button type="button" class="${cls}" data-q="${idx}" data-o="${oIdx}"><strong>${letters[oIdx]})</strong> ${escapeHtml(opt)}</button>`;
    });
    optsHtml += `</div>`;

    let expHtml = "";
    if (showExp) {
      expHtml = `<div class="q-exp"><strong>Respuesta correcta: ${letters[item.ans]}</strong> — ${escapeHtml(item.exp)}</div>`;
    }

    block.innerHTML = `<span class="badge">${escapeHtml(item.topic)}</span><h4>${idx + 1}. ${escapeHtml(item.q)}</h4>${optsHtml}${expHtml}`;
    examQuestionsContainer.appendChild(block);
  });

  examQuestionsContainer.querySelectorAll(".q-opt-btn").forEach((b) => {
    b.addEventListener("click", () => {
      const qIdx = parseInt(b.dataset.q, 10);
      const oIdx = parseInt(b.dataset.o, 10);
      userAnswers[qIdx] = oIdx;
      renderExamQuestions();
    });
  });
}

toggleInstantBtn.addEventListener("click", () => {
  instantCorrection = !instantCorrection;
  toggleInstantBtn.textContent = instantCorrection ? "Corrección: Inmediata" : "Corrección: Al entregar";
  renderExamQuestions();
});

revealAllBtn.addEventListener("click", () => {
  forceRevealAll = !forceRevealAll;
  revealAllBtn.textContent = forceRevealAll ? "Ocultar respuestas no respondidas" : "Mostrar todas las respuestas";
  renderExamQuestions();
});

finishExamBtn.addEventListener("click", finishExam);

function finishExam() {
  clearInterval(examTimerId);
  if (!activeExam) return;
  let ok = 0, ko = 0, blank = 0;
  activeExam.questions.forEach((q, idx) => {
    if (userAnswers[idx] === undefined) blank++;
    else if (userAnswers[idx] === q.ans) ok++;
    else ko++;
  });
  const net = Math.max(0, ok - ko / 3);
  const nota10 = ((net / activeExam.questions.length) * 10).toFixed(2);
  forceRevealAll = true;
  examSummaryEl.classList.remove("hidden");
  document.getElementById("exam-score-text").textContent = `Puntuación neta estimada: ${nota10} / 10`;
  document.getElementById("exam-breakdown").textContent = `Aciertos: ${ok} · Fallos: ${ko} · En blanco: ${blank}`;
  renderExamQuestions();
}

backExamsBtn.addEventListener("click", () => {
  clearInterval(examTimerId);
  examRunnerEl.classList.add("hidden");
  examSetupEl.classList.remove("hidden");
});

renderExamCards();

// Muñeco flotante minimizable
const botFab = document.getElementById("bot-fab");
const botPanel = document.getElementById("bot-panel");
const botMinBtn = document.getElementById("bot-min-btn");
const botForm = document.getElementById("bot-form");
const botInput = document.getElementById("bot-input");
const botMessages = document.getElementById("bot-messages");

botFab.addEventListener("click", () => {
  botPanel.classList.remove("hidden");
  botFab.classList.add("hidden");
  botInput.focus();
});

botMinBtn.addEventListener("click", () => {
  botPanel.classList.add("hidden");
  botFab.classList.remove("hidden");
});

function appendBotMsg(text, who) {
  const div = document.createElement("div");
  div.className = `bot-msg bot-msg-${who}`;
  div.textContent = text;
  botMessages.appendChild(div);
  botMessages.scrollTop = botMessages.scrollHeight;
}

function answerBot(query) {
  const clean = query.trim();
  if (!clean) return;
  appendBotMsg(clean, "user");
  const q = clean.toLowerCase();
  let reply = "Tienes los 11 temas desarrollados en la pestaña Temario Completo, exámenes cronometrados en Exámenes y Respuestas y enlaces de descarga oficial en Descargas Oficiales.";
  if (q.includes("descargar") || q.includes("pdf") || q.includes("eclap") || q.includes("oficial")) {
    reply = "El desarrollo oficial de las materias específicas de Personal de Servicios lo publica ECLAP (eclap.jcyl.es) y las bases/anexos están en empleopublico.jcyl.es, además de la normativa en BOE y BOCYL.";
  } else if (q.includes("lejia") || q.includes("lejía") || q.includes("amoniaco") || q.includes("limpieza")) {
    reply = "En limpieza: limpia siempre antes de desinfectar y nunca mezcles lejía con amoniaco ni con ácidos/salfumán.";
  } else if (q.includes("alimento") || q.includes("higiene") || q.includes("comedor")) {
    reply = "En higiene alimentaria y comedores: higiene de manos constante, vestimenta limpia y exclusiva, cabello recogido y sin mezclar útiles de limpieza/residuos con alimentos.";
  } else if (q.includes("examen") || q.includes("tiempo") || q.includes("respuesta")) {
    reply = "En Exámenes y Respuestas puedes elegir simulacro, practicar con cronómetro y activar la corrección inmediata o ver todas las respuestas explicadas.";
  }
  appendBotMsg(reply, "ai");
}

botForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = botInput.value;
  botInput.value = "";
  answerBot(val);
});

document.querySelectorAll(".q-chip").forEach((chip) => {
  chip.addEventListener("click", () => answerBot(chip.dataset.ask));
});
