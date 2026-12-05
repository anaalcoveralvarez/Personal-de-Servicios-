const KNOWLEDGE_BASE = [
  {
    keywords: ["lejia", "lejía", "amoniaco", "amoníaco", "salfuman", "salfumán", "cloramina", "cloro"],
    answer: "Nunca mezcles lejía con amoniaco (produce cloramina, gas muy tóxico) ni con salfumán o ácidos (libera gas cloro). Además, limpia siempre antes de desinfectar."
  },
  {
    keywords: ["marmol", "mármol", "terrazo", "acido", "ácido", "neutro", "ph"],
    answer: "Para mármol y terrazo (superficies calcáreas) usa detergentes neutros (pH ~7). Evita productos ácidos o salfumán porque dañan y quitan brillo."
  },
  {
    keywords: ["color", "bayeta", "rojo", "amarillo", "azul", "verde"],
    answer: "Código de colores habitual: rojo para inodoros/urinarios (máximo riesgo), amarillo para lavabos/aseos, azul para mobiliario/cristales y verde para zonas de comida/office."
  },
  {
    keywords: ["carga", "cargas", "espalda", "fifo", "almacen", "almacén", "25"],
    answer: "Al levantar cargas: espalda recta y fuerza con las piernas (25 kg como referencia general máxima en condiciones ideales). En almacén, FIFO significa 'lo primero en entrar es lo primero en salir'."
  },
  {
    keywords: ["diferencial", "pia", "magnetotermico", "magnetotérmico", "electrico", "eléctrico", "cuadro"],
    answer: "El interruptor diferencial protege a las personas ante derivaciones/contactos indirectos; el PIA (magnetotérmico) protege la instalación ante sobrecargas y cortocircuitos."
  },
  {
    keywords: ["senal", "señal", "extintor", "incendio", "emergencia", "verde", "roja"],
    answer: "En señales (RD 485/1997): verde = salvamento/evacuación, amarillo = advertencia, azul = obligación, rojo = prohibición/lucha contra incendios. Al usar extintor, apunta a la base de las llamas."
  },
  {
    keywords: ["examen", "preguntas", "minutos", "plazas", "inscripcion", "inscripción", "estatuto", "constitucion", "constitución"],
    answer: "El examen consta de 70 preguntas ordinarias (14 comunes + 56 específicas) más 7 de reserva en 85 minutos. La convocatoria de JCYL son 395 plazas y el plazo de inscripción finaliza el 22 de diciembre de 2026."
  }
];

const fabBtn = document.getElementById("mascot-fab");
const panel = document.getElementById("mascot-panel");
const minBtn = document.getElementById("mascot-min-btn");
const form = document.getElementById("mascot-form");
const input = document.getElementById("mascot-input");
const messages = document.getElementById("mascot-messages");

function openAssistant() {
  panel.classList.remove("hidden");
  fabBtn.classList.add("hidden");
  input.focus();
}

function minimizeAssistant() {
  panel.classList.add("hidden");
  fabBtn.classList.remove("hidden");
}

fabBtn.addEventListener("click", openAssistant);
minBtn.addEventListener("click", minimizeAssistant);

function normalizeText(str) {
  return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function replyToQuery(text) {
  const clean = text.trim();
  if (!clean) return;

  addMessage(clean, "user");

  const qTextEl = document.getElementById("question-text");
  const isQuizVisible = !document.getElementById("quiz-screen").classList.contains("hidden");
  const norm = normalizeText(clean);

  if ((norm.includes("pista") || norm.includes("esta pregunta")) && isQuizVisible && qTextEl) {
    const activeQ = qTextEl.textContent;
    const foundInQuiz = typeof QUESTIONS !== "undefined"
      ? QUESTIONS.find(item => item.question === activeQ)
      : null;
    if (foundInQuiz) {
      addMessage(`Pista (${foundInQuiz.topic}): fíjate en el concepto clave de "${foundInQuiz.topic}" y descarta opciones incompatibles.`, "bot");
      return;
    }
  }

  let matched = null;
  for (const entry of KNOWLEDGE_BASE) {
    if (entry.keywords.some(k => norm.includes(normalizeText(k)))) {
      matched = entry.answer;
      break;
    }
  }

  if (matched) {
    addMessage(matched, "bot");
  } else {
    addMessage("Puedo ayudarte con dudas de limpieza (lejía, mármol, colores), cargas y FIFO, cuadro eléctrico, emergencias o estructura del examen. También puedes pedir 'pista' durante un test.", "bot");
  }
}

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `msg msg-${sender}`;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = input.value;
  input.value = "";
  replyToQuery(val);
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    replyToQuery(chip.dataset.q || chip.textContent);
  });
});
