// ============================================================================
// Lógica principal del Calendario de Adviento — Porotita
// ============================================================================
(function () {
  const STORAGE_OPENED_KEY = "porotita_adviento_opened_2026";
  const STORAGE_ANSWERS_KEY = "porotita_adviento_answers_2026";

  const gridEl = document.getElementById("calendarGrid");
  const statusDateEl = document.getElementById("statusDate");
  const statusOpenedEl = document.getElementById("statusOpened");
  const modalBackdrop = document.getElementById("dayModal");
  const modalCard = document.getElementById("modalCard");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalDayBadge = document.getElementById("modalDayBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const toastEl = document.getElementById("toast");

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignorar si el navegador bloquea storage
    }
  }

  let openedDays = loadJson(STORAGE_OPENED_KEY, []);
  let savedAnswers = loadJson(STORAGE_ANSWERS_KEY, {});

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 3200);
  }

  function getTodayInfo() {
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: now.getMonth(), // 11 = diciembre
      day: now.getDate(),
      formatted: now.toLocaleDateString("es-CL", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    };
  }

  function isDayUnlocked(dayNumber, today) {
    if (CALENDARIO_CONFIG.previewAllDays) return true;
    if (today.year > CALENDARIO_CONFIG.year) return true;
    if (today.year < CALENDARIO_CONFIG.year) return false;
    if (today.month > CALENDARIO_CONFIG.month) return true;
    if (today.month < CALENDARIO_CONFIG.month) return false;
    return today.day >= dayNumber;
  }

  async function submitResponses(dayNumber, label, payload) {
    savedAnswers[`day_${dayNumber}`] = {
      label,
      timestamp: new Date().toISOString(),
      answers: payload
    };
    saveJson(STORAGE_ANSWERS_KEY, savedAnswers);

    const url = (CALENDARIO_CONFIG.responsesWebhookUrl || "").trim();
    if (!url) return;

    try {
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          day: dayNumber,
          title: label,
          timestamp: new Date().toISOString(),
          answers: payload
        })
      });
    } catch (err) {
      console.warn("No se pudo enviar al webhook externo:", err);
    }
  }

  function updateStatusBar(today) {
    statusDateEl.textContent = `Hoy: ${today.formatted}`;
    statusOpenedEl.textContent = `${openedDays.length} / ${DIAS_ADVIENTO.length} abiertas`;
  }

  function renderGrid() {
    const today = getTodayInfo();
    updateStatusBar(today);
    gridEl.innerHTML = "";

    DIAS_ADVIENTO.forEach((item) => {
      const unlocked = isDayUnlocked(item.day, today);
      const isOpened = openedDays.includes(item.day);
      const isToday =
        today.year === CALENDARIO_CONFIG.year &&
        today.month === CALENDARIO_CONFIG.month &&
        today.day === item.day;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = [
        "door-card",
        unlocked ? "unlocked" : "locked",
        isOpened ? "opened" : "",
        isToday ? "today" : ""
      ]
        .filter(Boolean)
        .join(" ");

      let icon = "🔒";
      let statusText = `${item.day} dic`;
      if (unlocked && isOpened) {
        icon = "✨";
        statusText = "Abierta";
      } else if (unlocked && isToday) {
        icon = "🐍";
        statusText = "¡Hoy!";
      } else if (unlocked) {
        icon = "🎁";
        statusText = "Disponible";
      }

      btn.innerHTML = `
        <span class="door-icon" aria-hidden="true">${icon}</span>
        <span class="door-number">${item.day}</span>
        <span class="door-status">${statusText}</span>
      `;

      btn.addEventListener("click", () => {
        if (!unlocked) {
          showToast(`Aún no llega el ${item.day} de diciembre ✨`);
          return;
        }
        if (!openedDays.includes(item.day)) {
          openedDays.push(item.day);
          saveJson(STORAGE_OPENED_KEY, openedDays);
          renderGrid();
        }
        openDayModal(item);
      });

      gridEl.appendChild(btn);
    });
  }

  function openDayModal(item) {
    modalDayBadge.textContent = `DÍA ${item.day}`;
    modalTitle.textContent = item.title.replace(/^Día\s+\d+\s*·\s*/i, "");
    modalCard.classList.toggle("romantic-hearts", Boolean(item.romanticTheme));
    modalBody.innerHTML = "";

    if (item.romanticTheme) {
      const hearts = document.createElement("div");
      hearts.className = "hearts-ribbon";
      hearts.textContent = "💗 ✨ 💖 ✨ 💗";
      modalBody.appendChild(hearts);
    }

    switch (item.type) {
      case "voucher":
        renderVoucher(item);
        break;
      case "doubleVoucher":
        renderDoubleVoucher(item);
        break;
      case "giftcard":
        renderGiftCard(item);
        break;
      case "vipPass":
        renderVipPass(item);
        break;
      case "specialCard":
        renderSpecialCard(item);
        break;
      case "song":
        renderSong(item);
        break;
      case "video":
        renderVideo(item);
        break;
      case "treasureHunt":
        renderTreasureHunt(item);
        break;
      case "quickDuel":
        renderChoiceGame(item, item.rounds, "Duelo relámpago");
        break;
      case "wouldYouRather":
        renderChoiceGame(item, item.questions, "¿Qué preferirías?");
        break;
      case "puzzleTrivia":
        renderPuzzleTrivia(item);
        break;
      case "timeline":
        renderTimeline(item);
        break;
      case "memory":
      default:
        renderMemory(item);
        break;
    }

    modalBackdrop.classList.remove("hidden");
  }

  function closeModal() {
    modalBackdrop.classList.add("hidden");
    const audios = modalBody.querySelectorAll("audio, video");
    audios.forEach((el) => el.pause());
  }

  function appendImage(imageSrc, caption) {
    if (!imageSrc) return;
    const figure = document.createElement("figure");
    figure.className = "media-frame";
    figure.innerHTML = `
      <img src="${imageSrc}" alt="${caption || "Recuerdo"}" loading="lazy" />
      ${caption ? `<figcaption class="media-caption">${caption}</figcaption>` : ""}
    `;
    modalBody.appendChild(figure);
  }

  function appendBodyText(text) {
    if (!text) return;
    const p = document.createElement("p");
    p.className = "story-text";
    p.textContent = text;
    modalBody.appendChild(p);
  }

  function renderMemory(item) {
    appendImage(item.image, item.caption);
    appendBodyText(item.body);
  }

  function renderVoucher(item) {
    appendImage(item.image, item.caption);
    const box = document.createElement("div");
    box.className = "voucher-box";
    box.innerHTML = `
      <span class="voucher-label">${item.voucherLabel || "VALE CANJEABLE"}</span>
      <h3 class="voucher-title">${item.voucherTitle}</h3>
      <p class="voucher-subtitle">${item.voucherSubtitle || ""}</p>
      ${item.voucherNote ? `<p class="voucher-note">${item.voucherNote}</p>` : ""}
    `;
    modalBody.appendChild(box);
    appendBodyText(item.body);
  }

  function renderDoubleVoucher(item) {
    const stack = document.createElement("div");
    stack.className = "double-voucher-stack";
    (item.tickets || []).forEach((t, idx) => {
      const box = document.createElement("div");
      box.className = "voucher-box";
      box.innerHTML = `
        <span class="voucher-label">${item.voucherLabel || "INVITACIÓN"} #${idx + 1}</span>
        <h3 class="voucher-title">${t.title}</h3>
        <p class="voucher-subtitle">${t.subtitle || ""}</p>
      `;
      stack.appendChild(box);
    });
    modalBody.appendChild(stack);
    appendBodyText(item.body);
  }

  function renderGiftCard(item) {
    const card = document.createElement("div");
    card.className = "giftcard-box";
    card.innerHTML = `
      <span class="giftcard-label">${item.cardLabel || "GIFT CARD"}</span>
      <h3 class="giftcard-title">${item.cardTitle}</h3>
      ${item.cardSubtitle ? `<p class="giftcard-sub">${item.cardSubtitle}</p>` : ""}
    `;
    modalBody.appendChild(card);
    appendBodyText(item.body);
  }

  function renderVipPass(item) {
    const pass = document.createElement("div");
    pass.className = "vip-pass-box";
    pass.innerHTML = `
      <span class="vip-badge">${item.passBadge || "PASE VIP"}</span>
      <h3 class="vip-title">${item.passTitle}</h3>
      <p class="voucher-subtitle">${item.passSubtitle || ""}</p>
    `;
    modalBody.appendChild(pass);
    appendBodyText(item.body);
  }

  function renderSpecialCard(item) {
    const box = document.createElement("div");
    box.className = `special-card-box ${item.cardTheme || ""}`;
    box.innerHTML = `
      <span class="special-badge">${item.cardBadge || "VALE ESPECIAL"}</span>
      <h3 class="voucher-title">${item.cardTitle}</h3>
      <p class="voucher-subtitle">${item.cardSubtitle || ""}</p>
    `;
    modalBody.appendChild(box);
    appendBodyText(item.body);
  }

  function renderSong(item) {
    appendImage(item.image, `${item.songTitle} — ${item.artist}`);
    const box = document.createElement("div");
    box.className = "song-box";
    box.innerHTML = `
      <h3 class="song-title">${item.songTitle}</h3>
      <p class="song-artist">${item.artist}</p>
      ${item.audio ? `<audio controls preload="metadata" src="${item.audio}"></audio>` : ""}
      ${
        item.spotifyUrl
          ? `<div><a class="btn-primary" href="${item.spotifyUrl}" target="_blank" rel="noopener noreferrer">Abrir en Spotify 🎵</a></div>`
          : ""
      }
    `;
    modalBody.appendChild(box);
    appendBodyText(item.body);
  }

  function renderVideo(item) {
    if (item.videoUrl) {
      const wrap = document.createElement("div");
      wrap.className = "media-frame";
      wrap.innerHTML = `<video controls playsinline style="width:100%;display:block;" src="${item.videoUrl}"></video>`;
      modalBody.appendChild(wrap);
    } else {
      const box = document.createElement("div");
      box.className = "voucher-box";
      box.innerHTML = `
        <span class="voucher-label">VIDEO PENDIENTE</span>
        <p class="voucher-subtitle">${item.placeholderText || "Video especial en camino."}</p>
      `;
      modalBody.appendChild(box);
    }
    appendBodyText(item.body);
  }

  function renderTreasureHunt(item) {
    const box = document.createElement("div");
    box.className = "treasure-box";
    box.innerHTML = `
      <span class="voucher-label">BÚSQUEDA DEL TESORO</span>
      <h3 class="voucher-title">${item.clueTitle || "Primera pista"}</h3>
      <p class="voucher-subtitle">${item.clueText}</p>
      ${item.hidingSpotHint ? `<span class="treasure-hint-pill">📍 ${item.hidingSpotHint}</span>` : ""}
    `;
    modalBody.appendChild(box);
    appendBodyText(item.body);
  }

  function renderChoiceGame(item, roundsList, gameLabel) {
    if (item.intro || item.body) {
      appendBodyText(item.intro || item.body);
    }

    const existing = savedAnswers[`day_${item.day}`]?.answers || [];
    let currentIdx = existing.length < roundsList.length ? existing.length : 0;
    const answers = [...existing];

    const panel = document.createElement("div");
    panel.className = "game-panel";
    modalBody.appendChild(panel);

    function drawStep() {
      if (answers.length >= roundsList.length && currentIdx >= roundsList.length) {
        panel.innerHTML = `
          <div class="game-progress">¡COMPLETADO!</div>
          <p class="game-question">Tus elecciones quedaron guardadas 💚</p>
          <ul style="list-style:none;display:flex;flex-direction:column;gap:0.45rem;margin-bottom:1rem;font-size:0.9rem;">
            ${answers
              .map(
                (a, i) =>
                  `<li style="padding:0.5rem 0.75rem;background:rgba(255,255,255,0.04);border-radius:10px;">
                    <strong>${i + 1}.</strong> ${a.question}<br/>
                    <span style="color:var(--gold-light);">→ ${a.chosen}</span>
                  </li>`
              )
              .join("")}
          </ul>
          <button type="button" class="btn-secondary" id="replayGameBtn">Volver a responder</button>
        `;
        panel.querySelector("#replayGameBtn").addEventListener("click", () => {
          answers.length = 0;
          currentIdx = 0;
          drawStep();
        });
        return;
      }

      const round = roundsList[currentIdx];
      panel.innerHTML = `
        <div class="game-progress">RONDA ${currentIdx + 1} DE ${roundsList.length}</div>
        <p class="game-question">${round.question}</p>
        <div class="choice-grid two-cols">
          <button type="button" class="choice-btn" data-opt="A">${round.optionA}</button>
          <button type="button" class="choice-btn" data-opt="B">${round.optionB}</button>
        </div>
      `;

      panel.querySelectorAll(".choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = btn.dataset.opt === "A" ? round.optionA : round.optionB;
          answers[currentIdx] = { question: round.question, chosen };
          currentIdx += 1;
          if (currentIdx >= roundsList.length) {
            submitResponses(item.day, gameLabel, answers);
          }
          drawStep();
        });
      });
    }

    if (answers.length >= roundsList.length) {
      currentIdx = roundsList.length;
    }
    drawStep();
  }

  function renderPuzzleTrivia(item) {
    const questions = item.questions || [];
    let solvedCount = savedAnswers[`day_${item.day}`]?.solved ? questions.length : 0;

    const panel = document.createElement("div");
    panel.className = "game-panel";
    modalBody.appendChild(panel);

    const positions = ["0% 0%", "100% 0%", "0% 100%", "100% 100%"];

    function drawPuzzle() {
      const tilesHtml = [0, 1, 2, 3]
        .map((idx) => {
          const unlocked = idx < solvedCount;
          return `<div class="puzzle-tile ${unlocked ? "" : "locked-tile"}"
            style="${
              unlocked
                ? `background-image:url('${item.revealImage}');background-position:${positions[idx]};`
                : ""
            }">
            ${unlocked ? "" : `?`}
          </div>`;
        })
        .join("");

      if (solvedCount >= questions.length) {
        panel.innerHTML = `
          <div class="game-progress">¡ROMPECABEZAS COMPLETADO!</div>
          <div class="puzzle-grid">${tilesHtml}</div>
          <p class="story-text" style="text-align:center;">${item.revealMessage || "¡Lo lograste!"}</p>
        `;
        return;
      }

      const q = questions[solvedCount];
      panel.innerHTML = `
        <div class="game-progress">PIEZA ${solvedCount + 1} DE ${questions.length}</div>
        <div class="puzzle-grid">${tilesHtml}</div>
        <p class="game-question">${q.question}</p>
        <div class="choice-grid">
          ${q.options
            .map(
              (opt, idx) =>
                `<button type="button" class="choice-btn" data-idx="${idx}">${opt}</button>`
            )
            .join("")}
        </div>
      `;

      panel.querySelectorAll(".choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = Number(btn.dataset.idx);
          if (picked === q.correctIndex) {
            solvedCount += 1;
            if (solvedCount >= questions.length) {
              savedAnswers[`day_${item.day}`] = {
                solved: true,
                timestamp: new Date().toISOString()
              };
              saveJson(STORAGE_ANSWERS_KEY, savedAnswers);
              submitResponses(item.day, "Trivia Rompecabezas", { completed: true });
            }
            drawPuzzle();
          } else {
            showToast("Casi… ¡intenta con otra opción! 🐍");
          }
        });
      });
    }

    drawPuzzle();
  }

  function renderTimeline(item) {
    const phases = item.phases || [];
    if (!phases.length) return;
    let phaseIdx = 0;

    const wrap = document.createElement("div");
    wrap.className = "game-panel";
    modalBody.appendChild(wrap);

    function drawPhase() {
      const p = phases[phaseIdx];
      const tabsHtml = phases
        .map(
          (ph, i) =>
            `<button type="button" class="timeline-tab ${i === phaseIdx ? "active" : ""}" data-i="${i}">${ph.label}</button>`
        )
        .join("");

      const imgsHtml = (p.images || [])
        .map((src) => `<img src="${src}" alt="${p.label}" loading="lazy" />`)
        .join("");

      wrap.innerHTML = `
        <div class="timeline-tabs">${tabsHtml}</div>
        <div class="timeline-gallery">${imgsHtml}</div>
        <p class="story-text" style="margin-top:0.85rem;">${p.text}</p>
        <div class="timeline-nav">
          <button type="button" class="btn-secondary" id="prevPhaseBtn" ${
            phaseIdx === 0 ? "disabled style='opacity:0.4;cursor:default;'" : ""
          }>← Anterior</button>
          <span style="font-size:0.82rem;color:var(--text-muted);">${phaseIdx + 1} / ${phases.length}</span>
          <button type="button" class="btn-primary" id="nextPhaseBtn">
            ${phaseIdx < phases.length - 1 ? "Siguiente →" : "Cerrar recuerdo ✨"}
          </button>
        </div>
      `;

      wrap.querySelectorAll(".timeline-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          phaseIdx = Number(tab.dataset.i);
          drawPhase();
        });
      });

      const prevBtn = wrap.querySelector("#prevPhaseBtn");
      if (prevBtn && phaseIdx > 0) {
        prevBtn.addEventListener("click", () => {
          phaseIdx -= 1;
          drawPhase();
        });
      }

      wrap.querySelector("#nextPhaseBtn").addEventListener("click", () => {
        if (phaseIdx < phases.length - 1) {
          phaseIdx += 1;
          drawPhase();
        } else {
          closeModal();
        }
      });
    }

    drawPhase();
  }

  closeModalBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.classList.contains("hidden")) {
      closeModal();
    }
  });

  renderGrid();
})();
