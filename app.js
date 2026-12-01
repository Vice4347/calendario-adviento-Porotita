const STORAGE_KEY = "adviento_pareja_2026_opened";

// Modo vista previa para ti: abre index.html?preview=true para ver todos los días
const urlParams = new URLSearchParams(window.location.search);
const isPreviewMode = urlParams.get("preview") === "true";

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
  const currentMonth = now.getMonth(); // 11 = Diciembre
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
  }, 3000);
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
    icon: "🎁",
    image: null,
    message: "Esta sorpresa se está terminando de preparar con cariño ❤️",
    voucher: null
  };

  document.getElementById("modal-tag").textContent = `Puerta #${day}`;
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

  for (let day = 1; day <= CALENDAR_CONFIG.totalDays; day++) {
    const unlocked = isDayUnlocked(day);
    const opened = openedDays.includes(day);
    const content = DAYS_CONTENT[day];

    const card = document.createElement("button");
    card.type = "button";
    card.className = "day-card";
    if (day === 24) card.classList.add("final-day");

    if (!unlocked) {
      card.classList.add("locked");
    } else if (opened) {
      card.classList.add("opened");
    } else {
      card.classList.add("available");
    }

    const icon = !unlocked ? "🔒" : opened ? (content?.icon || "✨") : "🎁";
    const statusText = !unlocked
      ? `${day} de dic`
      : opened
      ? "Abierto"
      : "¡Abrir hoy!";

    card.innerHTML = `
      <span class="day-icon">${icon}</span>
      <span class="day-number">${day}</span>
      <span class="day-status">${statusText}</span>
    `;

    card.addEventListener("click", () => {
      if (!unlocked) {
        showToast(`¡Sin hacer trampa! Esta puerta se abre el ${day} de diciembre ✨`);
        return;
      }
      openDayModal(day);
    });

    grid.appendChild(card);
  }
}

document.getElementById("close-modal").addEventListener("click", () => {
  document.getElementById("day-modal").classList.add("hidden");
});

document.getElementById("day-modal").addEventListener("click", (e) => {
  if (e.target.id === "day-modal") {
    document.getElementById("day-modal").classList.add("hidden");
  }
});

function initSnow() {
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakes = Array.from({ length: 45 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.2 + 0.8,
    speed: Math.random() * 0.6 + 0.25
  }));

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(255, 250, 240, 0.45)";
    ctx.beginPath();
    for (const f of flakes) {
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      f.y += f.speed;
      if (f.y > height) {
        f.y = -5;
        f.x = Math.random() * width;
      }
    }
    ctx.fill();
    requestAnimationFrame(draw);
  }
  draw();
}

initSnow();
renderGrid();
updateProgress();
