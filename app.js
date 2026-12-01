const STORAGE_KEY = "adviento_pareja_2026_opened";

const urlParams = new URLSearchParams(window.location.search);
const isPreviewMode = urlParams.get("preview") === "true";

// Orden visual dinámico tipo mosaico con los 24 días
const VISUAL_DAY_ORDER = [
  7, 15, 1, 22, 10, 4, 24, 20, 13, 18, 9, 8,
  11, 2, 23, 5, 14, 19, 3, 12, 16, 6, 17, 21
];

const TILE_LAYOUT_MAP = {
  1: { span: "span-w2", tone: "tone-emerald" },
  4: { span: "span-h2", tone: "tone-obsidian" },
  7: { span: "span-w2", tone: "tone-silver" },
  13: { span: "span-w2", tone: "tone-emerald" },
  18: { span: "span-h2", tone: "tone-silver" },
  24: { span: "day-24-tile", tone: "tone-emerald" }
};

function getOpenedDays() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveOpenedDay(day) {
  const opened = getOpenedDays();
  if (!opened.includes(day)) {
    opened.push(day);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(opened));
  }
}

function isDayUnlocked(day) {
  if (isPreviewMode) return true;

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentDate = now.getDate();

  if (currentYear > CALENDAR_CONFIG.year) return true;
  if (currentYear === CALENDAR_CONFIG.year && currentMonth > CALENDAR_CONFIG.month) return true;
  if (
    currentYear === CALENDAR_CONFIG.year &&
    currentMonth === CALENDAR_CONFIG.month &&
    currentDate >= day
  ) {
    return true;
  }
  return false;
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2800);
}

function applyPersonalization() {
  const name = CALENDAR_CONFIG.recipientName || "Porotita";
  document.getElementById("ticket-passenger").textContent = name;
  document.getElementById("recipient-name").textContent = name;
  document.getElementById("hero-message").textContent = CALENDAR_CONFIG.introText || "";
  document.getElementById("hero-signoff").textContent = CALENDAR_CONFIG.signOff || "";
  document.getElementById("gate-kicker").textContent = CALENDAR_CONFIG.gateKicker || "KING'S CROSS · DICIEMBRE 2026";
  document.getElementById("gate-headline").innerHTML = (
    CALENDAR_CONFIG.gateHeadline || "Un boleto mágico<br>te espera al otro lado"
  ).replace(/\n/g, "<br>");
}

function initPlatformSequence() {
  const gate = document.getElementById("platform-gate");
  const stagePlatform = document.getElementById("stage-platform");
  const stageTrain = document.getElementById("stage-train");
  const app = document.getElementById("calendar-app");
  const btn = document.getElementById("cross-wall-btn");

  if (CALENDAR_CONFIG.skipWelcomeGate || isPreviewMode) {
    gate.classList.add("is-gone");
    app.classList.remove("is-hidden");
    return;
  }

  let started = false;
  btn.addEventListener("click", () => {
    if (started) return;
    started = true;

    // 1. Disuelve el muro de ladrillos del Andén 9 3/4
    gate.classList.add("is-crossing");
    stagePlatform.style.opacity = "0";
    stagePlatform.style.transform = "scale(1.06)";

    // 2. Aparece el Expreso rumbo a Hogwarts / Slytherin
    setTimeout(() => {
      stagePlatform.classList.add("hidden");
      stageTrain.classList.remove("hidden");
    }, 450);

    // 3. Da paso al tablero de puertas del calendario
    setTimeout(() => {
      gate.classList.add("is-fading");
      app.classList.remove("is-hidden");
    }, 2150);

    setTimeout(() => {
      gate.classList.add("is-gone");
    }, 2800);
  });
}

function updateProgress() {
  const opened = getOpenedDays();
  const count = opened.length;
  const pct = Math.round((count / CALENDAR_CONFIG.totalDays) * 100);

  document.getElementById("progress-text").textContent = `${count} de ${CALENDAR_CONFIG.totalDays} puertas abiertas`;
  document.getElementById("progress-fill").style.width = `${pct}%`;

  const now = new Date();
  const options = { day: "numeric", month: "long" };
  document.getElementById("today-label").textContent = isPreviewMode
    ? "Modo Vista Previa"
    : `Hoy: ${now.toLocaleDateString("es-CL", options)}`;
}

function openDayModal(day) {
  const data = DAYS_CONTENT[day] || {
    title: `Día ${day}`,
    icon: "🐍",
    image: null,
    message: "Este hechizo se está terminando de preparar con cariño ✨",
    voucher: null
  };

  document.getElementById("modal-tag").textContent = `PUERTA #${day} · SLYTHERIN`;
  document.getElementById("modal-title").textContent = data.title;
  document.getElementById("modal-body").textContent = data.message;

  const mediaContainer = document.getElementById("modal-media");
  mediaContainer.innerHTML = "";

  if (data.image) {
    const img = document.createElement("img");
    img.src = data.image;
    img.alt = data.title;
    mediaContainer.appendChild(img);
  }

  if (data.audio) {
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.src = data.audio;
    mediaContainer.appendChild(audio);
  }

  const voucherBox = document.getElementById("modal-voucher");
  if (data.voucher) {
    voucherBox.classList.remove("hidden");
    voucherBox.innerHTML = `
      <h3>${data.voucher.title}</h3>
      <p>${data.voucher.description}</p>
    `;
  } else {
    voucherBox.classList.add("hidden");
    voucherBox.innerHTML = "";
  }

  saveOpenedDay(day);
  renderGrid();
  updateProgress();

  document.getElementById("day-modal").classList.remove("hidden");
}

function renderGrid() {
  const grid = document.getElementById("calendar-grid");
  const openedDays = getOpenedDays();
  grid.innerHTML = "";

  const tones = ["tone-emerald", "tone-obsidian", "tone-silver"];

  VISUAL_DAY_ORDER.forEach((day, idx) => {
    const unlocked = isDayUnlocked(day);
    const opened = openedDays.includes(day);
    const content = DAYS_CONTENT[day];
    const layout = TILE_LAYOUT_MAP[day] || {};
    const toneClass = layout.tone || tones[idx % tones.length];

    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = `tile ${toneClass}`;
    if (layout.span) tile.classList.add(layout.span);

    if (!unlocked) {
      tile.classList.add("locked");
    } else if (opened) {
      tile.classList.add("opened");
    } else {
      tile.classList.add("available");
    }

    const symbol = !unlocked ? "🔒" : opened ? (content?.icon || "🐍") : "✦";
    const statusText = !unlocked
      ? `${day} de dic`
      : opened
      ? "Abierto"
      : "¡Abrir hoy!";

    if (day === 24) {
      tile.innerHTML = `
        <span class="day-24-badge">EL GRAN DÍA</span>
        <span class="tile-num">24</span>
        <span class="tile-sub">${!unlocked ? "24 de dic" : opened ? "Abierto" : "¡Sorpresa final!"}</span>
      `;
    } else {
      tile.innerHTML = `
        <div class="tile-top">
          <span>${symbol}</span>
          <span>${statusText}</span>
        </div>
        <div class="tile-num">${day}</div>
      `;
    }

    tile.addEventListener("click", () => {
      if (!unlocked) {
        showToast(`Esta puerta se abre el ${day} de diciembre.`);
        return;
      }
      openDayModal(day);
    });

    grid.appendChild(tile);
  });
}

document.getElementById("close-modal").addEventListener("click", () => {
  document.getElementById("day-modal").classList.add("hidden");
});

document.getElementById("day-modal").addEventListener("click", (e) => {
  if (e.target.id === "day-modal") {
    document.getElementById("day-modal").classList.add("hidden");
  }
});

function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const sparks = Array.from({ length: 42 }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2 + 0.7,
    speedY: Math.random() * 0.45 + 0.15,
    speedX: (Math.random() - 0.5) * 0.25,
    color: i % 3 === 0 ? "rgba(214, 178, 110, 0.55)" : "rgba(82, 214, 158, 0.42)"
  }));

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const s of sparks) {
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      s.y += s.speedY;
      s.x += s.speedX;
      if (s.y > height) {
        s.y = -6;
        s.x = Math.random() * width;
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

applyPersonalization();
initPlatformSequence();
initParticles();
renderGrid();
updateProgress();
