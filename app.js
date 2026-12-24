const STORAGE_KEY = "adviento_porotita_2026_v2_opened";
const ANSWERS_STORAGE_KEY = "adviento_porotita_2026_answers";

const urlParams = new URLSearchParams(window.location.search);
const isPreviewMode = urlParams.get("preview") === "true";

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
  if (isPreviewMode) return;
  const opened = getOpenedDays();
  if (!opened.includes(day)) {
    opened.push(day);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(opened));
  }
}

function getSavedAnswers() {
  try {
    return JSON.parse(localStorage.getItem(ANSWERS_STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

async function recordGameAnswers(day, title, answersPayload) {
  const all = getSavedAnswers();
  all[`day_${day}`] = {
    title,
    timestamp: new Date().toISOString(),
    answers: answersPayload
  };
  try {
    localStorage.setItem(ANSWERS_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignorar si localStorage no está disponible
  }

  const webhookUrl = (CALENDAR_CONFIG.responsesWebhookUrl || "").trim();
  if (!webhookUrl) return;

  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        day,
        title,
        timestamp: new Date().toISOString(),
        answers: answersPayload
      })
    });
  } catch (err) {
    console.warn("No se pudo enviar al webhook:", err);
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

    gate.classList.add("is-crossing");
    stagePlatform.style.opacity = "0";
    stagePlatform.style.transform = "scale(1.06)";

    setTimeout(() => {
      stagePlatform.classList.add("hidden");
      stageTrain.classList.remove("hidden");
    }, 450);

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

function renderSwipeDuelGame(container, day, title, rounds) {
  const saved = getSavedAnswers()[`day_${day}`]?.answers || [];
  let idx = 0;
  const picks = [...saved];

  const box = document.createElement("div");
  box.className = "mini-game-box swipe-duel-box";
  container.appendChild(box);

  function commitChoice(side) {
    const r = rounds[idx];
    if (!r) return;
    const chosen = side === "left" ? r.optionA : r.optionB;
    picks[idx] = { question: r.category || r.question, chosen };
    idx += 1;
    if (idx >= rounds.length) {
      recordGameAnswers(day, title, picks);
    }
    draw();
  }

  function draw() {
    if (idx >= rounds.length) {
      box.innerHTML = `
        <div class="mini-game-step">¡DUELO COMPLETADO!</div>
        <p class="mini-game-q">Tus elecciones quedaron guardadas 💚</p>
        <div style="display:flex;flex-direction:column;gap:0.45rem;text-align:left;font-size:0.86rem;">
          ${picks
            .map(
              (p, i) =>
                `<div style="padding:0.5rem 0.7rem;background:rgba(255,255,255,0.05);border:1px solid rgba(214,178,110,0.2);border-radius:10px;">
                  <strong style="color:var(--silver-muted);">${i + 1}. ${p.question}:</strong><br/>
                  <span style="color:var(--gold-antique);font-weight:600;">→ ${p.chosen}</span>
                </div>`
            )
            .join("")}
        </div>
        <button type="button" class="action-mini-btn" id="retrySwipeBtn">Volver a deslizar</button>
      `;
      box.querySelector("#retrySwipeBtn").addEventListener("click", () => {
        idx = 0;
        picks.length = 0;
        draw();
      });
      return;
    }

    const r = rounds[idx];
    const cat = r.category || r.question;
    box.innerHTML = `
      <div class="mini-game-step">RONDA ${idx + 1} DE ${rounds.length} · DESLIZA O TOCA</div>
      <div class="swipe-deck-stage">
        <div class="swipe-card" id="activeSwipeCard" role="region" aria-label="Tarjeta deslizable">
          <div class="swipe-badge swipe-badge-left" id="badgeLeft">⬅️ OPCIÓN IZQUIERDA</div>
          <div class="swipe-badge swipe-badge-right" id="badgeRight">OPCIÓN DERECHA ➡️</div>
          <span class="swipe-cat-pill">${cat}</span>
          <div class="swipe-split-preview">
            <div class="swipe-side-opt left-opt">
              <span class="swipe-dir-hint">← Desliza izq.</span>
              <p>${r.optionA}</p>
            </div>
            <div class="swipe-vs-divider">O</div>
            <div class="swipe-side-opt right-opt">
              <span class="swipe-dir-hint">Desliza der. →</span>
              <p>${r.optionB}</p>
            </div>
          </div>
          <div class="swipe-drag-cue">⇄ Arrastra la tarjeta hacia tu favorita</div>
        </div>
      </div>
      <div class="swipe-quick-btns">
        <button type="button" class="mini-option-btn swipe-btn-left" id="pickLeftBtn">← ${r.optionA}</button>
        <button type="button" class="mini-option-btn swipe-btn-right" id="pickRightBtn">${r.optionB} →</button>
      </div>
    `;

    const card = box.querySelector("#activeSwipeCard");
    const badgeLeft = box.querySelector("#badgeLeft");
    const badgeRight = box.querySelector("#badgeRight");
    const btnLeft = box.querySelector("#pickLeftBtn");
    const btnRight = box.querySelector("#pickRightBtn");

    let startX = 0;
    let currentX = 0;
    let dragging = false;
    let locked = false;

    function triggerSwipe(side) {
      if (locked) return;
      locked = true;
      card.style.transition = "transform 0.28s ease, opacity 0.28s ease";
      card.style.transform = side === "left" ? "translateX(-125%) rotate(-14deg)" : "translateX(125%) rotate(14deg)";
      card.style.opacity = "0";
      setTimeout(() => commitChoice(side), 240);
    }

    btnLeft.addEventListener("click", () => triggerSwipe("left"));
    btnRight.addEventListener("click", () => triggerSwipe("right"));

    card.addEventListener("pointerdown", (e) => {
      if (locked) return;
      dragging = true;
      startX = e.clientX;
      currentX = 0;
      card.style.transition = "none";
      card.setPointerCapture(e.pointerId);
    });

    card.addEventListener("pointermove", (e) => {
      if (!dragging || locked) return;
      currentX = e.clientX - startX;
      const rot = Math.max(-15, Math.min(15, currentX * 0.06));
      card.style.transform = `translateX(${currentX}px) rotate(${rot}deg)`;

      const ratio = Math.min(1, Math.abs(currentX) / 85);
      if (currentX < -12) {
        badgeLeft.style.opacity = String(ratio);
        badgeRight.style.opacity = "0";
        card.style.borderColor = `rgba(94, 234, 212, ${0.35 + ratio * 0.65})`;
      } else if (currentX > 12) {
        badgeRight.style.opacity = String(ratio);
        badgeLeft.style.opacity = "0";
        card.style.borderColor = `rgba(214, 178, 110, ${0.35 + ratio * 0.65})`;
      } else {
        badgeLeft.style.opacity = "0";
        badgeRight.style.opacity = "0";
        card.style.borderColor = "rgba(214, 178, 110, 0.45)";
      }
    });

    function endDrag() {
      if (!dragging || locked) return;
      dragging = false;
      if (currentX <= -75) {
        triggerSwipe("left");
      } else if (currentX >= 75) {
        triggerSwipe("right");
      } else {
        card.style.transition = "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease";
        card.style.transform = "translateX(0px) rotate(0deg)";
        card.style.borderColor = "rgba(214, 178, 110, 0.45)";
        badgeLeft.style.opacity = "0";
        badgeRight.style.opacity = "0";
      }
    }

    card.addEventListener("pointerup", endDrag);
    card.addEventListener("pointercancel", endDrag);
  }

  draw();
}

function renderChoiceRounds(container, day, title, rounds) {
  const saved = getSavedAnswers()[`day_${day}`]?.answers || [];
  let idx = 0;
  const picks = [...saved];

  const box = document.createElement("div");
  box.className = "mini-game-box wyr-box";
  container.appendChild(box);

  function draw() {
    if (idx >= rounds.length) {
      box.innerHTML = `
        <div class="mini-game-step">¡COMPLETADO!</div>
        <p class="mini-game-q">Tus respuestas quedaron guardadas 💚</p>
        <div style="display:flex;flex-direction:column;gap:0.4rem;text-align:left;font-size:0.86rem;">
          ${picks
            .map(
              (p, i) =>
                `<div style="padding:0.45rem 0.65rem;background:rgba(255,255,255,0.04);border-radius:8px;">
                  <strong>${i + 1}.</strong> ${p.question}<br/>
                  <span style="color:var(--gold-antique);">→ ${p.chosen}</span>
                </div>`
            )
            .join("")}
        </div>
        <button type="button" class="action-mini-btn" id="retryRoundsBtn">Jugar de nuevo</button>
      `;
      box.querySelector("#retryRoundsBtn").addEventListener("click", () => {
        idx = 0;
        picks.length = 0;
        draw();
      });
      return;
    }

    const r = rounds[idx];
    const hasRichMeta = Boolean(r.emojiA || r.tagA || r.badge);

    if (!hasRichMeta) {
      box.innerHTML = `
        <div class="mini-game-step">RONDA ${idx + 1} DE ${rounds.length}</div>
        <p class="mini-game-q">${r.question}</p>
        <div class="mini-game-options two-cols">
          <button type="button" class="mini-option-btn" data-c="A">${r.optionA}</button>
          <button type="button" class="mini-option-btn" data-c="B">${r.optionB}</button>
        </div>
      `;
    } else {
      box.innerHTML = `
        <div class="wyr-top-meta">
          <span class="mini-game-step">RONDA ${idx + 1} DE ${rounds.length}</span>
          ${r.badge ? `<span class="wyr-round-badge">${r.badge}</span>` : ""}
        </div>
        <p class="mini-game-q wyr-question">${r.question}</p>
        <div class="wyr-cards-grid">
          <button type="button" class="wyr-choice-card wyr-card-a" data-c="A">
            <span class="wyr-card-emoji">${r.emojiA || "✨"}</span>
            <span class="wyr-card-tag">${r.tagA || "OPCIÓN A"}</span>
            <span class="wyr-card-text">${r.optionA}</span>
          </button>
          <div class="wyr-or-pill">VS</div>
          <button type="button" class="wyr-choice-card wyr-card-b" data-c="B">
            <span class="wyr-card-emoji">${r.emojiB || "🌟"}</span>
            <span class="wyr-card-tag">${r.tagB || "OPCIÓN B"}</span>
            <span class="wyr-card-text">${r.optionB}</span>
          </button>
        </div>
      `;
    }

    box.querySelectorAll("[data-c]").forEach((b) => {
      b.addEventListener("click", () => {
        const chosen = b.dataset.c === "A" ? r.optionA : r.optionB;
        picks[idx] = { question: r.question, chosen };
        idx += 1;
        if (idx >= rounds.length) {
          recordGameAnswers(day, title, picks);
        }
        draw();
      });
    });
  }

  draw();
}

function renderPuzzleGame(container, day, data) {
  const questions = data.questions || [];
  let solved = getSavedAnswers()[`day_${day}`]?.answers?.completed ? questions.length : 0;

  const box = document.createElement("div");
  box.className = "mini-game-box";
  container.appendChild(box);

  const positions = ["0% 0%", "100% 0%", "0% 100%", "100% 100%"];

  function draw() {
    const isCompleted = solved >= questions.length;
    const unlockedCells = Math.min(4, solved);

    if (isCompleted) {
      box.innerHTML = `
        <div class="mini-game-step">¡ROMPECABEZAS COMPLETADO!</div>
        <div class="puzzle-board completed-board">
          <img class="puzzle-completed-photo" src="${data.revealImage}" alt="${data.title}" />
        </div>
        <p class="mini-game-q">${data.revealMessage || "¡Lo lograste!"}</p>
      `;
      return;
    }

    const gridHtml = [0, 1, 2, 3]
      .map((i) => {
        const isOpen = i < unlockedCells;
        return `<div class="puzzle-cell ${isOpen ? "" : "hidden-cell"}" style="${
          isOpen
            ? `background-image:url('${data.revealImage}');background-position:${positions[i]};`
            : ""
        }">${isOpen ? "" : "?"}</div>`;
      })
      .join("");

    const q = questions[solved];
    box.innerHTML = `
      <div class="mini-game-step">PREGUNTA ${solved + 1} DE ${questions.length}</div>
      <div class="puzzle-board">${gridHtml}</div>
      <p class="mini-game-q">${q.question}</p>
      <div class="mini-game-options">
        ${q.options
          .map((opt, i) => `<button type="button" class="mini-option-btn" data-i="${i}">${opt}</button>`)
          .join("")}
      </div>
    `;

    box.querySelectorAll(".mini-option-btn").forEach((b) => {
      b.addEventListener("click", () => {
        if (Number(b.dataset.i) === q.correctIndex) {
          solved += 1;
          if (solved >= questions.length) {
            recordGameAnswers(day, data.title, {
              completed: true,
              totalQuestions: questions.length
            });
            showToast("¡Completaste el rompecabezas! 🧩");
          } else {
            showToast("¡Correcto! Se desbloqueó una pieza ✨");
          }
          draw();
        } else {
          showToast("Casi… inténtalo de nuevo 😉");
        }
      });
    });
  }

  draw();
}
function renderTimelineGame(container, data) {
  const phases = data.phases || [];
  if (!phases.length) return;
  let pIdx = 0;

  const box = document.createElement("div");
  box.className = "mini-game-box timeline-story-box";
  container.appendChild(box);

  function buildInterleavedStory(ph) {
    const imgs = ph.images || [];
    const rawText = (ph.text || "").trim();
    if (!rawText) {
      return imgs
        .map(
          (src, idx) => `
          <figure class="timeline-story-figure">
            <img src="${src}" alt="${ph.label} — foto ${idx + 1}" loading="lazy" />
          </figure>`
        )
        .join("");
    }

    // Split text into sentences to weave photos naturally between the reading flow
    const sentences = rawText
      .split(/(?<=[.!?…])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (!imgs.length) {
      return `<p class="timeline-story-text">${rawText}</p>`;
    }

    if (sentences.length <= 1) {
      return `
        <p class="timeline-story-text">${rawText}</p>
        ${imgs
          .map(
            (src, idx) => `
          <figure class="timeline-story-figure">
            <img src="${src}" alt="${ph.label} — foto ${idx + 1}" loading="lazy" />
          </figure>`
          )
          .join("")}
      `;
    }

    // Distribute photos evenly between text chunks so photos appear while scrolling through the text
    const chunkCount = imgs.length + 1;
    const chunks = [];
    let cursor = 0;
    for (let c = 0; c < chunkCount; c++) {
      const remainingSentences = sentences.length - cursor;
      const remainingChunks = chunkCount - c;
      const take = Math.max(1, Math.ceil(remainingSentences / remainingChunks));
      const slice = sentences.slice(cursor, cursor + take);
      cursor += take;
      if (slice.length) {
        chunks.push(slice.join(" "));
      }
    }
    if (cursor < sentences.length) {
      const extra = sentences.slice(cursor).join(" ");
      if (chunks.length) {
        chunks[chunks.length - 1] += " " + extra;
      } else {
        chunks.push(extra);
      }
    }

    let html = "";
    const maxLen = Math.max(chunks.length, imgs.length);
    for (let i = 0; i < maxLen; i++) {
      if (i < chunks.length) {
        html += `<p class="timeline-story-text">${chunks[i]}</p>`;
      }
      if (i < imgs.length) {
        html += `
          <figure class="timeline-story-figure">
            <img src="${imgs[i]}" alt="${ph.label} — foto ${i + 1}" loading="lazy" />
          </figure>
        `;
      }
    }
    return html;
  }

  function draw() {
    const ph = phases[pIdx];
    box.innerHTML = `
      <div class="timeline-phase-tabs">
        ${phases
          .map(
            (item, i) =>
              `<button type="button" class="timeline-phase-btn ${i === pIdx ? "active" : ""}" data-i="${i}">${item.label}</button>`
          )
          .join("")}
      </div>
      <div class="timeline-story-flow">
        ${buildInterleavedStory(ph)}
      </div>
      <div class="timeline-controls-bar">
        <button type="button" class="action-mini-btn" id="tlPrev" ${pIdx === 0 ? "disabled style='opacity:0.4;'" : ""}>← Anterior</button>
        <span class="timeline-step-counter">${pIdx + 1} / ${phases.length}</span>
        <button type="button" class="action-mini-btn" id="tlNext">${pIdx < phases.length - 1 ? "Siguiente →" : "Listo ✨"}</button>
      </div>
    `;

    box.querySelectorAll(".timeline-phase-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        pIdx = Number(btn.dataset.i);
        draw();
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    const prev = box.querySelector("#tlPrev");
    if (prev && pIdx > 0) {
      prev.addEventListener("click", () => {
        pIdx -= 1;
        draw();
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    box.querySelector("#tlNext").addEventListener("click", () => {
      if (pIdx < phases.length - 1) {
        pIdx += 1;
        draw();
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        document.getElementById("day-modal").classList.add("hidden");
      }
    });
  }

  draw();
}
function renderSongPlayer(container, data) {
  const box = document.createElement("div");
  box.className = "song-player-card";

  const formatTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  box.innerHTML = `
    <div class="song-player-controls">
      <button type="button" class="song-play-btn" id="songPlayBtn" aria-label="Reproducir o pausar">▶</button>
      <div class="song-progress-col">
        <input type="range" id="songSeekBar" min="0" max="100" step="0.1" value="0" aria-label="Progreso de la canción" />
        <div class="song-time-row">
          <span id="songCurrentTime">0:00</span>
          <span id="songDurationTime">0:00</span>
        </div>
      </div>
    </div>
    <audio id="songAudioEl" preload="metadata" src="${data.audio || ""}"></audio>
    ${
      data.spotifyUrl
        ? `<a class="spotify-open-btn" href="${data.spotifyUrl}" target="_blank" rel="noopener noreferrer">Abrir en Spotify 🎧</a>`
        : ""
    }
  `;

  container.appendChild(box);

  const audioEl = box.querySelector("#songAudioEl");
  const playBtn = box.querySelector("#songPlayBtn");
  const seekBar = box.querySelector("#songSeekBar");
  const currentEl = box.querySelector("#songCurrentTime");
  const durationEl = box.querySelector("#songDurationTime");

  if (!audioEl || !data.audio) return;

  audioEl.addEventListener("loadedmetadata", () => {
    durationEl.textContent = formatTime(audioEl.duration);
  });

  playBtn.addEventListener("click", () => {
    if (audioEl.paused) {
      audioEl.play().catch(() => showToast("No se pudo reproducir el audio."));
      playBtn.textContent = "❚❚";
    } else {
      audioEl.pause();
      playBtn.textContent = "▶";
    }
  });

  audioEl.addEventListener("timeupdate", () => {
    if (audioEl.duration) {
      seekBar.value = String((audioEl.currentTime / audioEl.duration) * 100);
      currentEl.textContent = formatTime(audioEl.currentTime);
    }
  });

  seekBar.addEventListener("input", () => {
    if (audioEl.duration) {
      audioEl.currentTime = (Number(seekBar.value) / 100) * audioEl.duration;
    }
  });

  audioEl.addEventListener("ended", () => {
    playBtn.textContent = "▶";
    seekBar.value = "0";
    currentEl.textContent = "0:00";
  });
}

function openDayModal(day) {
  const data = DAYS_CONTENT[day] || {
    title: `Día ${day}`,
    icon: "🐍",
    image: null,
    message: "Este hechizo se está terminando de preparar con cariño ✨",
    voucher: null
  };

  const modalCard = document.querySelector("#day-modal .modal-card");
  modalCard.classList.toggle("romantic-card", Boolean(data.romantic));
  modalCard.classList.toggle("romantic-finale-card", data.theme === "romantic-finale");
  modalCard.classList.toggle("christmas-card", data.theme === "christmas");
  modalCard.classList.toggle("treasure-card", data.theme === "treasure");

  document.getElementById("modal-tag").textContent = `PUERTA #${day} · SLYTHERIN`;
  document.getElementById("modal-title").textContent = data.title;
  document.getElementById("modal-body").textContent = data.message || "";

  const mediaContainer = document.getElementById("modal-media");
  mediaContainer.innerHTML = "";

  if (data.romantic) {
    const hearts = document.createElement("div");
    hearts.className = "romantic-hearts-banner";
    hearts.textContent = "💗 ✨ 💖 ✨ 💗";
    mediaContainer.appendChild(hearts);
  }

  if (data.theme === "christmas") {
    const xmas = document.createElement("div");
    xmas.className = "christmas-festive-banner";
    xmas.textContent = "🎄 ✨ ❄️ 🎅 ❄️ ✨ 🎄";
    mediaContainer.appendChild(xmas);
  }

  if (data.theme === "treasure" && data.treasureHeader) {
    const th = data.treasureHeader;
    const mapBox = document.createElement("div");
    mapBox.className = "treasure-map-panel";
    mapBox.innerHTML = `
      <div class="treasure-map-top">
        <span class="treasure-badge">${th.badge || "🧭 MAPA DEL TESORO"}</span>
        <span class="treasure-coords">${th.coordinates || ""}</span>
      </div>
      <div class="treasure-compass-line">🏴‍☠️ · · · 🧭 · · · 🗺️ · · · 💎</div>
      ${
        Array.isArray(th.steps) && th.steps.length
          ? `<ul class="treasure-steps-list">${th.steps.map((st) => `<li>${st}</li>`).join("")}</ul>`
          : ""
      }
    `;
    mediaContainer.appendChild(mapBox);
  }

  if (data.image) {
    const img = document.createElement("img");
    img.src = data.image;
    img.alt = data.title;
    if (day === 10 || day === 13 || data.portrait) {
      img.classList.add("portrait-photo");
    }
    img.addEventListener("load", () => {
      if (img.naturalHeight > img.naturalWidth * 1.25) {
        img.classList.add("portrait-photo");
      }
    });
    mediaContainer.appendChild(img);
  }

  if (data.linkUrl) {
    const linkWrap = document.createElement("div");
    linkWrap.className = "day24-game-cta";
    linkWrap.innerHTML = `
      <span class="day24-prototype-pill">💗 Prototipo hecho con amor · Tablet / Celular</span>
      <a class="romantic-game-btn" href="${data.linkUrl}" target="_blank" rel="noopener noreferrer">
        ${data.linkLabel || "Abrir juego 💘"}
      </a>
    `;
    mediaContainer.appendChild(linkWrap);
  }

  if (data.downloadUrl) {
    const dlWrap = document.createElement("div");
    dlWrap.className = "media-download-wrap";
    const dlLink = document.createElement("a");
    dlLink.className = "download-map-btn";
    dlLink.href = data.downloadUrl;
    dlLink.setAttribute("download", data.downloadName || "mapa-estelar-dia13.png");
    dlLink.textContent = data.downloadLabel || "Descargar mapa estelar 📥";

    dlLink.addEventListener("click", async (ev) => {
      // Intenta descarga directa vía blob para evitar que algunos navegadores solo abran la imagen
      if (window.location.protocol !== "file:") {
        try {
          const resp = await fetch(data.downloadUrl, { cache: "no-store" });
          if (resp.ok) {
            ev.preventDefault();
            const blob = await resp.blob();
            const objUrl = URL.createObjectURL(blob);
            const tmp = document.createElement("a");
            tmp.href = objUrl;
            tmp.download = data.downloadName || "mapa-estelar-dia13.png";
            document.body.appendChild(tmp);
            tmp.click();
            tmp.remove();
            setTimeout(() => URL.revokeObjectURL(objUrl), 2000);
          }
        } catch {
          // Si falla fetch, deja que el enlace nativo con atributo download actúe
        }
      }
    });

    dlWrap.appendChild(dlLink);
    mediaContainer.appendChild(dlWrap);
  }

  if (data.audio) {
    renderSongPlayer(mediaContainer, data);
  } else if (data.spotifyUrl) {
    const linkWrap = document.createElement("div");
    linkWrap.innerHTML = `<a class="spotify-open-btn" href="${data.spotifyUrl}" target="_blank" rel="noopener noreferrer">Abrir en Spotify 🎧</a>`;
    mediaContainer.appendChild(linkWrap);
  }

  if (data.gameType === "video" || Object.prototype.hasOwnProperty.call(data, "videoUrl")) {
    if (data.videoUrl) {
      const vid = document.createElement("video");
      vid.controls = true;
      vid.playsInline = true;
      vid.style.width = "100%";
      vid.style.borderRadius = "14px";
      vid.style.marginBottom = "1rem";
      vid.src = data.videoUrl;
      mediaContainer.appendChild(vid);
    } else {
      const ph = document.createElement("div");
      ph.className = "video-placeholder-box";
      ph.textContent = data.placeholderText || "Video especial pendiente por subir.";
      mediaContainer.appendChild(ph);
    }
  }

  if (data.specialBadge) {
    const isMint = (data.specialBadge.styleClass || "") === "mint-card";
    const badge = document.createElement("div");
    badge.className = `special-badge-card ${data.specialBadge.styleClass || "vip-card"}`;
    if (isMint) {
      badge.innerHTML = `
        <div class="gift-card-shine" aria-hidden="true"></div>
        <div class="gift-card-layout">
          <div class="gift-card-main">
            <div class="gift-card-top-row">
              <span class="gift-card-kicker">${data.specialBadge.label || "GIFT CARD"}</span>
              <span class="gift-card-pill">ANTOJO VIP ✨</span>
            </div>
            <h3>${data.specialBadge.title || ""}</h3>
            <p>${data.specialBadge.subtitle || ""}</p>
          </div>
          <div class="gift-card-stub">
            <span class="gift-card-stub-emoji">🛍️</span>
            <span class="gift-card-stub-tag">SAN CAMILO</span>
            <span class="gift-card-stub-code">GIFT #15</span>
          </div>
        </div>
      `;
    } else {
      badge.innerHTML = `
        <div style="font-size:0.68rem;font-weight:800;letter-spacing:0.15em;margin-bottom:0.4rem;opacity:0.9;">${data.specialBadge.label || "VALE ESPECIAL"}</div>
        <h3>${data.specialBadge.title || ""}</h3>
        <p style="font-size:0.88rem;">${data.specialBadge.subtitle || ""}</p>
      `;
    }
    mediaContainer.appendChild(badge);
  }

  if (data.gameType === "swipeDuel") {
    renderSwipeDuelGame(mediaContainer, day, data.title, data.rounds || []);
  } else if (data.gameType === "quickDuel") {
    renderChoiceRounds(mediaContainer, day, data.title, data.rounds || []);
  } else if (data.gameType === "wouldYouRather") {
    renderChoiceRounds(mediaContainer, day, data.title, data.questions || []);
  } else if (data.gameType === "puzzleTrivia") {
    renderPuzzleGame(mediaContainer, day, data);
  } else if (data.gameType === "timeline") {
    renderTimelineGame(mediaContainer, data);
  }

  const voucherBox = document.getElementById("modal-voucher");
  voucherBox.className = "modal-voucher";
  if (data.voucher) {
    if (day === 14) voucherBox.classList.add("spa-voucher");
    if (data.voucher.styleClass) voucherBox.classList.add(data.voucher.styleClass);
    voucherBox.innerHTML = `
      <div class="ticket-voucher-layout">
        <div class="ticket-voucher-main">
          <span class="ticket-voucher-kicker">${data.voucher.kicker || "BOLETO OFICIAL · HOGWARTS & SLYTHERIN"}</span>
          <h3>${data.voucher.title}</h3>
          <p>${data.voucher.description}</p>
        </div>
        <div class="ticket-voucher-stub">
          <span class="ticket-stub-icon">${data.voucher.stubIcon || "🎟️"}</span>
          <span class="ticket-stub-code">${data.voucher.code || `DÍA #${String(day).padStart(2, "0")}`}</span>
          <span class="ticket-stub-valid">CANJEABLE</span>
        </div>
      </div>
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
  document.querySelectorAll("#day-modal audio, #day-modal video").forEach((m) => m.pause());
});

document.getElementById("day-modal").addEventListener("click", (e) => {
  if (e.target.id === "day-modal") {
    document.getElementById("day-modal").classList.add("hidden");
    document.querySelectorAll("#day-modal audio, #day-modal video").forEach((m) => m.pause());
  }
});

function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const sparks = Array.from({ length: 45 }, (_, i) => ({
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