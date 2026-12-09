// Controlador Principal de la Web App: Ana & Fabi · 60-Day Conversational English

(function () {
  const SESSION_BLOCKS = [
    { id: "listening", label: "1. Listening", seconds: 5 * 60, color: "indigo" },
    { id: "input", label: "2. Vocab & Reading", seconds: 7 * 60, color: "violet" },
    { id: "speaking", label: "3. Speaking Juntas", seconds: 13 * 60, color: "rose" },
    { id: "output", label: "4. Writing & Quiz", seconds: 5 * 60, color: "amber" }
  ];

  const appState = {
    mainTab: "plan",          // "plan" | "exams" | "journal"
    phaseFilter: "all",       // "all" | 1 | 2 | 3 | 4 | "pending"
    activeProfile: "ana",     // "ana" | "fabi" (quién usa este dispositivo)
    lessonViewMode: "duo",    // "fabi" | "ana" | "duo"
    selectedDay: null,        // objeto día 1..60 cuando está abierto el modal/vista de lección
    selectedExamId: "exam-day-7",
    examTrack: "ana",         // "ana" | "fabi"
    examAnswers: {},          // { "exam-day-7_ana_0": 1 }
    quizAnswers: {},          // { "day1_ana_0": 1 }
    // Cronómetro de 30 min
    timerBlockIndex: 0,
    timerRemaining: SESSION_BLOCKS[0].seconds,
    timerRunning: false,
    timerInterval: null,
    // Mini cronómetro de 90s para el reto B2 de Ana
    monoSeconds: 90,
    monoRunning: false,
    monoInterval: null
  };

  function getAllDays() {
    return [
      ...(window.PHASE_1 || []),
      ...(window.PHASE_2 || []),
      ...(window.PHASE_3 || []),
      ...(window.PHASE_4 || [])
    ].sort((a, b) => a.day - b.day);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Campanita suave con Web Audio API al terminar un bloque del cronómetro
  function playGentleChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.14 + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.14);
        osc.stop(ctx.currentTime + idx * 0.14 + 0.7);
      });
    } catch (e) {}
  }

  function formatTime(totalSec) {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function isDayCompleted(state, user, dayNum) {
    const entry = state && state[user] && state[user].completedDays && state[user].completedDays[String(dayNum)];
    return Boolean(entry && entry.completed);
  }

  function countCompleted(state, user) {
    let count = 0;
    for (let d = 1; d <= 60; d++) {
      if (isDayCompleted(state, user, d)) count++;
    }
    return count;
  }

  function countDuoCompleted(state) {
    let count = 0;
    for (let d = 1; d <= 60; d++) {
      if (isDayCompleted(state, "ana", d) && isDayCompleted(state, "fabi", d)) count++;
    }
    return count;
  }

  function getNextRecommendedDay(state, user) {
    for (let d = 1; d <= 60; d++) {
      if (!isDayCompleted(state, user, d)) return d;
    }
    return 60;
  }

  function countWords(text) {
    const trimmed = String(text || "").trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  // ---------------------------------------------------------------------------
  // Cronómetro de 30 minutos por bloques
  // ---------------------------------------------------------------------------
  function renderTimerBar() {
    const block = SESSION_BLOCKS[appState.timerBlockIndex];
    const blocksHtml = SESSION_BLOCKS.map((b, idx) => {
      const active = idx === appState.timerBlockIndex;
      return `
        <button onclick="window.appActions.selectTimerBlock(${idx})"
          class="px-2.5 py-1 rounded-full text-xs font-semibold transition ${
            active
              ? "bg-slate-900 text-white shadow-sm"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }">
          ${escapeHtml(b.label)}
        </button>
      `;
    }).join("");

    const el = document.getElementById("timer-bar-content");
    if (!el) return;
    el.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-xs font-bold uppercase tracking-wider text-slate-500">⏱ Sesión 30m:</span>
          ${blocksHtml}
        </div>
        <div class="flex items-center gap-2">
          <span class="font-mono text-lg font-extrabold px-3 py-0.5 rounded-lg bg-slate-900 text-white">
            ${formatTime(appState.timerRemaining)}
          </span>
          <button onclick="window.appActions.toggleTimer()"
            class="px-3 py-1.5 rounded-lg text-xs font-bold text-white transition ${
              appState.timerRunning ? "bg-amber-600 hover:bg-amber-700" : "bg-emerald-600 hover:bg-emerald-700"
            }">
            ${appState.timerRunning ? "⏸ Pausar" : "▶ Iniciar"}
          </button>
          <button onclick="window.appActions.resetTimer()"
            class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 text-slate-700 hover:bg-slate-300 transition"
            title="Reiniciar bloque">
            ↺
          </button>
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Barra Superior y Resumen de Progreso Compartido
  // ---------------------------------------------------------------------------
  function renderHeaderAndSummary() {
    const state = window.syncManager.state;
    const status = window.syncManager.status;
    const anaDone = countCompleted(state, "ana");
    const fabiDone = countCompleted(state, "fabi");
    const duoDone = countDuoCompleted(state);

    // Botones de perfil activo
    const profileContainer = document.getElementById("profile-switcher");
    if (profileContainer) {
      profileContainer.innerHTML = `
        <button onclick="window.appActions.setActiveProfile('ana')"
          class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${
            appState.activeProfile === "ana"
              ? "bg-indigo-600 text-white shadow-sm"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }">
          <span>👩‍💻</span> Soy Ana (B2)
        </button>
        <button onclick="window.appActions.setActiveProfile('fabi')"
          class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${
            appState.activeProfile === "fabi"
              ? "bg-rose-600 text-white shadow-sm"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }">
          <span>📰</span> Soy Fabi (A1)
        </button>
      `;
    }

    // Estado de sincronización con PIN
    const syncBtn = document.getElementById("sync-status-btn");
    if (syncBtn) {
      let dot = "bg-slate-400";
      let text = "Conectar PIN";
      let border = "border-slate-300 bg-white text-slate-700";
      if (status === "synced") {
        dot = "bg-emerald-500 animate-pulse-soft";
        text = "PIN Sincronizado";
        border = "border-emerald-300 bg-emerald-50 text-emerald-800";
      } else if (status === "connecting") {
        dot = "bg-amber-500 animate-pulse";
        text = "Conectando...";
        border = "border-amber-300 bg-amber-50 text-amber-800";
      } else if (status === "error") {
        dot = "bg-red-500";
        text = "Revisar PIN/Nube";
        border = "border-red-300 bg-red-50 text-red-800";
      }
      syncBtn.className = `px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border flex items-center gap-2 transition hover:shadow-sm ${border}`;
      syncBtn.innerHTML = `<span class="w-2.5 h-2.5 rounded-full ${dot}"></span><span>${text}</span>`;
    }

    // Dashboard Cards + Heatmap
    const summaryEl = document.getElementById("dashboard-summary");
    if (!summaryEl) return;

    const nextDay = getNextRecommendedDay(state, appState.activeProfile);
    const allDays = getAllDays();
    const nextDayObj = allDays.find(d => d.day === nextDay);

    const heatmapCells = Array.from({ length: 60 }, (_, idx) => {
      const d = idx + 1;
      const aOk = isDayCompleted(state, "ana", d);
      const fOk = isDayCompleted(state, "fabi", d);
      let cls = "cell-none";
      let tip = `Día ${d}: Pendiente`;
      if (aOk && fOk) {
        cls = "cell-both";
        tip = `Día ${d}: ¡Completado por Ana y Fabi!`;
      } else if (aOk) {
        cls = "cell-ana-only";
        tip = `Día ${d}: Completado por Ana (falta Fabi)`;
      } else if (fOk) {
        cls = "cell-fabi-only";
        tip = `Día ${d}: Completado por Fabi (falta Ana)`;
      }
      return `
        <button onclick="window.appActions.openDay(${d})"
          title="${tip}"
          class="heatmap-cell ${cls} w-7 h-7 sm:w-8 sm:h-8 rounded-md text-[11px] font-bold flex items-center justify-center">
          ${d}
        </button>
      `;
    }).join("");

    summaryEl.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <!-- Tarjeta Ana -->
        <div class="bg-white rounded-2xl p-4 border border-indigo-100 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-lg">👩‍💻</span>
              <div>
                <h3 class="font-bold text-slate-900 text-sm">Ana · Nivel B2 → C1</h3>
                <p class="text-xs text-slate-500">Informática · Fluidez & Idioms</p>
              </div>
            </div>
            <span class="text-lg font-extrabold text-indigo-600">${anaDone}/60</span>
          </div>
          <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div class="bg-indigo-600 h-full rounded-full transition-all duration-500" style="width: ${Math.round((anaDone / 60) * 100)}%"></div>
          </div>
          <p class="text-xs text-slate-500 mt-2">${Math.round((anaDone / 60) * 100)}% completado · Exámenes: ${Object.keys(state.ana.examScores || {}).length}/5</p>
        </div>

        <!-- Tarjeta Fabi -->
        <div class="bg-white rounded-2xl p-4 border border-rose-100 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center text-lg">📰</span>
              <div>
                <h3 class="font-bold text-slate-900 text-sm">Fabiana · Nivel A1 → A2</h3>
                <p class="text-xs text-slate-500">Periodismo · Confianza & Entrevistas</p>
              </div>
            </div>
            <span class="text-lg font-extrabold text-rose-600">${fabiDone}/60</span>
          </div>
          <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div class="bg-rose-600 h-full rounded-full transition-all duration-500" style="width: ${Math.round((fabiDone / 60) * 100)}%"></div>
          </div>
          <p class="text-xs text-slate-500 mt-2">${Math.round((fabiDone / 60) * 100)}% completado · Exámenes: ${Object.keys(state.fabi.examScores || {}).length}/5</p>
        </div>

        <!-- Tarjeta Dúo + Acceso Rápido al Día que Toca -->
        <div class="bg-gradient-to-br from-indigo-600 via-violet-600 to-rose-600 rounded-2xl p-4 text-white shadow-sm flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <div>
              <span class="text-xs uppercase tracking-wider font-semibold text-indigo-100">✨ Días Juntas</span>
              <h3 class="text-2xl font-extrabold">${duoDone} / 60 Días</h3>
            </div>
            <span class="text-2xl">🙏</span>
          </div>
          <div class="mt-3">
            <button onclick="window.appActions.openDay(${nextDay})"
              class="w-full py-2 px-3 rounded-xl bg-white text-slate-900 font-bold text-xs sm:text-sm hover:bg-indigo-50 transition shadow-sm flex items-center justify-between">
              <span class="truncate">▶ Ir al Día ${nextDay}${nextDayObj ? ": " + escapeHtml(nextDayObj.title) : ""}</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Mapa de Calor de 60 Días -->
      <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 class="text-xs sm:text-sm font-bold text-slate-800">📊 Mapa de Progreso Compartido (60 Días — clic en cualquier día para abrirlo)</h3>
          <div class="flex items-center gap-3 text-[11px] font-medium text-slate-600">
            <span class="flex items-center gap-1"><span class="w-3 h-3 rounded-sm inline-block bg-indigo-600"></span> Ana</span>
            <span class="flex items-center gap-1"><span class="w-3 h-3 rounded-sm inline-block bg-rose-600"></span> Fabi</span>
            <span class="flex items-center gap-1"><span class="w-3 h-3 rounded-sm inline-block cell-both"></span> ¡Ambas!</span>
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${heatmapCells}
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Pestañas Principales: Plan 60 Días | Exámenes | Diario Compartido
  // ---------------------------------------------------------------------------
  function renderMainTabs() {
    const tabsEl = document.getElementById("main-nav-tabs");
    if (!tabsEl) return;
    const tabs = [
      { id: "plan", label: "📅 Plan de 60 Días (Todo Listo)" },
      { id: "exams", label: "🎓 Exámenes Autocalificables (5)" },
      { id: "journal", label: "📓 Diario & Frases de Ana y Fabi" }
    ];
    tabsEl.innerHTML = tabs.map(t => `
      <button onclick="window.appActions.setMainTab('${t.id}')"
        class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
          appState.mainTab === t.id
            ? "bg-slate-900 text-white shadow-sm"
            : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
        }">
        ${t.label}
      </button>
    `).join("");
  }

  function renderMainContent() {
    const container = document.getElementById("main-view-container");
    if (!container) return;

    if (appState.mainTab === "plan") {
      renderPlanGrid(container);
    } else if (appState.mainTab === "exams") {
      renderExamsView(container);
    } else {
      renderJournalView(container);
    }
  }

  function renderPlanGrid(container) {
    const allDays = getAllDays();
    const state = window.syncManager.state;

    const phaseNames = {
      all: "Todos (60)",
      1: "Fase 1: Vida Diaria (1-15)",
      2: "Fase 2: Viajes y Pasado (16-30)",
      3: "Fase 3: Trabajo y Opiniones (31-45)",
      4: "Fase 4: Fluidez Final (46-60)",
      pending: "Pendientes por mí"
    };

    const filterBtns = ["all", 1, 2, 3, 4, "pending"].map(f => `
      <button onclick="window.appActions.setPhaseFilter('${f}')"
        class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
          String(appState.phaseFilter) === String(f)
            ? "bg-indigo-600 text-white"
            : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
        }">
        ${phaseNames[f]}
      </button>
    `).join("");

    const filtered = allDays.filter(d => {
      if (appState.phaseFilter === "all") return true;
      if (appState.phaseFilter === "pending") return !isDayCompleted(state, appState.activeProfile, d.day);
      return Number(d.phase) === Number(appState.phaseFilter);
    });

    const cardsHtml = filtered.map(d => {
      const anaOk = isDayCompleted(state, "ana", d.day);
      const fabiOk = isDayCompleted(state, "fabi", d.day);
      const hasExam = [7, 15, 30, 45, 60].includes(d.day);

      return `
        <div onclick="window.appActions.openDay(${d.day})"
          class="bg-white rounded-2xl p-4 border ${
            anaOk && fabiOk ? "border-emerald-300 ring-1 ring-emerald-100" : d.isMilestone ? "border-amber-300" : "border-slate-200"
          } shadow-sm hover:shadow-md hover:-translate-y-0.5 transition cursor-pointer flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                d.phase === 1 ? "bg-indigo-50 text-indigo-700" :
                d.phase === 2 ? "bg-sky-50 text-sky-700" :
                d.phase === 3 ? "bg-violet-50 text-violet-700" :
                "bg-rose-50 text-rose-700"
              }">
                Día ${d.day} · Fase ${d.phase}
              </span>
              <div class="flex items-center gap-1">
                ${d.isMilestone ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">⭐ Hito</span>` : ""}
                ${hasExam ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800">🎓 Examen</span>` : ""}
              </div>
            </div>
            <h4 class="font-bold text-slate-900 text-base leading-snug mb-1">${escapeHtml(d.title)}</h4>
            <p class="text-xs text-slate-500 mb-3">${escapeHtml(d.subtitleEs)}</p>
            <div class="space-y-1 text-[11px] bg-slate-50 rounded-xl p-2.5 border border-slate-100">
              <p class="truncate"><span class="font-bold text-rose-600">📰 Fabi (A1):</span> ${escapeHtml(d.fabi.grammarTitle)}</p>
              <p class="truncate"><span class="font-bold text-indigo-600">👩‍💻 Ana (B2):</span> ${escapeHtml(d.ana.grammarTitle)}</p>
            </div>
          </div>

          <div class="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100 text-xs">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-md font-semibold ${anaOk ? "bg-indigo-100 text-indigo-800" : "bg-slate-100 text-slate-400"}">
                ${anaOk ? "✅ Ana" : "⬜ Ana"}
              </span>
              <span class="px-2 py-0.5 rounded-md font-semibold ${fabiOk ? "bg-rose-100 text-rose-800" : "bg-slate-100 text-slate-400"}">
                ${fabiOk ? "✅ Fabi" : "⬜ Fabi"}
              </span>
            </div>
            <span class="font-bold text-indigo-600">Abrir →</span>
          </div>
        </div>
      `;
    }).join("");

    container.innerHTML = `
      <div class="flex flex-wrap items-center gap-2 mb-4">
        ${filterBtns}
      </div>
      ${
        filtered.length === 0
          ? `<div class="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500">🎉 ¡No tienes días pendientes en este filtro!</div>`
          : `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${cardsHtml}</div>`
      }
    `;
  }

  // ---------------------------------------------------------------------------
  // Vista de Exámenes Autocalificables
  // ---------------------------------------------------------------------------
  function renderExamsView(container) {
    const exams = window.MILESTONE_EXAMS || [];
    const state = window.syncManager.state;
    const exam = exams.find(e => e.id === appState.selectedExamId) || exams[0];
    if (!exam) {
      container.innerHTML = `<p class="text-slate-500">Cargando exámenes...</p>`;
      return;
    }

    const selectorHtml = exams.map(e => {
      const anaScore = state.ana.examScores && state.ana.examScores[e.id];
      const fabiScore = state.fabi.examScores && state.fabi.examScores[e.id];
      const active = e.id === exam.id;
      return `
        <button onclick="window.appActions.selectExam('${e.id}')"
          class="text-left p-3.5 rounded-2xl border transition ${
            active
              ? "bg-slate-900 text-white border-slate-900 shadow-md"
              : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
          }">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="text-[11px] font-bold uppercase tracking-wider ${active ? "text-amber-300" : "text-indigo-600"}">${escapeHtml(e.badge)}</span>
            <span class="text-[11px] ${active ? "text-slate-300" : "text-slate-500"}">Día ${e.unlockDay}</span>
          </div>
          <p class="font-bold text-xs sm:text-sm leading-snug mb-2">${escapeHtml(e.title)}</p>
          <div class="flex items-center gap-2 text-[11px]">
            <span class="px-2 py-0.5 rounded ${active ? "bg-slate-800 text-indigo-200" : "bg-indigo-50 text-indigo-700"}">
              Ana: ${anaScore ? `${anaScore.score}/${anaScore.total}` : "—"}
            </span>
            <span class="px-2 py-0.5 rounded ${active ? "bg-slate-800 text-rose-200" : "bg-rose-50 text-rose-700"}">
              Fabi: ${fabiScore ? `${fabiScore.score}/${fabiScore.total}` : "—"}
            </span>
          </div>
        </button>
      `;
    }).join("");

    const track = appState.examTrack;
    const questions = exam[track] || [];
    let answeredCount = 0;
    let correctCount = 0;

    const questionsHtml = questions.map((qObj, qIdx) => {
      const key = `${exam.id}_${track}_${qIdx}`;
      const chosen = appState.examAnswers[key];
      const hasAnswered = typeof chosen === "number";
      if (hasAnswered) {
        answeredCount++;
        if (chosen === qObj.answer) correctCount++;
      }

      const optsHtml = qObj.options.map((opt, oIdx) => {
        let btnCls = "border-slate-200 bg-white hover:bg-slate-50 text-slate-800";
        if (hasAnswered) {
          if (oIdx === qObj.answer) {
            btnCls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
          } else if (oIdx === chosen) {
            btnCls = "border-red-400 bg-red-50 text-red-900";
          } else {
            btnCls = "border-slate-200 bg-slate-50 text-slate-400";
          }
        }
        return `
          <button onclick="window.appActions.answerExamQuestion('${exam.id}', '${track}', ${qIdx}, ${oIdx})"
            class="w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition ${btnCls}">
            <span class="font-bold mr-1.5">${String.fromCharCode(65 + oIdx)}.</span> ${escapeHtml(opt)}
          </button>
        `;
      }).join("");

      return `
        <div class="bg-slate-50 rounded-2xl p-4 border border-slate-200">
          <div class="flex items-center justify-between mb-1.5">
            <span class="text-[11px] font-bold uppercase tracking-wide text-indigo-600">Pregunta ${qIdx + 1} · ${escapeHtml(qObj.skill)}</span>
            ${
              hasAnswered
                ? chosen === qObj.answer
                  ? `<span class="text-xs font-bold text-emerald-700">✅ ¡Correcto!</span>`
                  : `<span class="text-xs font-bold text-red-600">❌ Revisar</span>`
                : ""
            }
          </div>
          <p class="font-bold text-slate-900 text-sm sm:text-base mb-3">${escapeHtml(qObj.q)}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${optsHtml}
          </div>
          ${
            hasAnswered
              ? `<p class="mt-3 text-xs bg-white p-2.5 rounded-xl border border-slate-200 text-slate-700">💡 <strong>Explicación:</strong> ${escapeHtml(qObj.explanation)}</p>`
              : ""
          }
        </div>
      `;
    }).join("");

    const savedRecord = state[track].examScores && state[track].examScores[exam.id];

    container.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        ${selectorHtml}
      </div>

      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
          <div>
            <span class="text-xs font-bold text-indigo-600 uppercase">${escapeHtml(exam.badge)}</span>
            <h2 class="text-lg sm:text-xl font-extrabold text-slate-900">${escapeHtml(exam.title)}</h2>
            <p class="text-xs sm:text-sm text-slate-600 mt-0.5">${escapeHtml(exam.description)}</p>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="window.appActions.setExamTrack('fabi')"
              class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                track === "fabi" ? "bg-rose-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }">
              📰 Examen Fabi (A1→A2)
            </button>
            <button onclick="window.appActions.setExamTrack('ana')"
              class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                track === "ana" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }">
              👩‍💻 Examen Ana (B2→C1)
            </button>
          </div>
        </div>

        <div class="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-5">
          <h4 class="text-xs font-extrabold uppercase tracking-wide text-amber-800 mb-1">🎙️ Parte Oral en Pareja (Ana + Fabi)</h4>
          <p class="text-xs sm:text-sm text-amber-950">${escapeHtml(exam.oralPrompt)}</p>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <p class="text-xs sm:text-sm font-semibold text-slate-700">
            Progreso actual (${track === "ana" ? "Ana B2" : "Fabi A1"}): <strong>${answeredCount}/${questions.length}</strong> respondidas · Aciertos: <strong>${correctCount}/${questions.length}</strong>
            ${savedRecord ? `<span class="ml-2 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs">Mejor nota guardada: ${savedRecord.score}/${savedRecord.total}</span>` : ""}
          </p>
          <div class="flex items-center gap-2">
            <button onclick="window.appActions.resetExamAttempt('${exam.id}', '${track}')"
              class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200">
              ↺ Reintentar
            </button>
            <button onclick="window.appActions.saveExamScore('${exam.id}', '${track}', ${correctCount}, ${questions.length})"
              class="px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm">
              💾 Guardar Nota (${correctCount}/${questions.length})
            </button>
          </div>
        </div>

        <div class="space-y-4">
          ${questionsHtml}
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Vista de Diario Compartido (Micro-Writings de Ana y Fabi)
  // ---------------------------------------------------------------------------
  function renderJournalView(container) {
    const state = window.syncManager.state;
    const allDays = getAllDays();
    const entries = [];

    allDays.forEach(d => {
      const aEntry = state.ana.completedDays && state.ana.completedDays[String(d.day)];
      const fEntry = state.fabi.completedDays && state.fabi.completedDays[String(d.day)];
      if ((aEntry && aEntry.writing) || (fEntry && fEntry.writing)) {
        entries.push({ day: d, anaWriting: aEntry && aEntry.writing, fabiWriting: fEntry && fEntry.writing });
      }
    });

    if (entries.length === 0) {
      container.innerHTML = `
        <div class="bg-white rounded-2xl p-8 text-center border border-slate-200">
          <p class="text-3xl mb-2">📓</p>
          <h3 class="font-bold text-slate-900 text-base mb-1">Aún no hay frases guardadas en el Diario Compartido</h3>
          <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            Al final de cada sesión de 30 minutos, escriban sus 2-3 frases del día dentro de la lección y aparecerán aquí lado a lado para ver cómo evolucionan juntas.
          </p>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="space-y-4">
        ${entries.map(item => `
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div class="flex items-center justify-between mb-3">
              <h4 class="font-bold text-slate-900 text-sm sm:text-base">Día ${item.day.day}: ${escapeHtml(item.day.title)}</h4>
              <button onclick="window.appActions.openDay(${item.day.day})" class="text-xs font-bold text-indigo-600 hover:underline">Ver lección →</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="bg-rose-50/60 border border-rose-100 rounded-xl p-3.5">
                <p class="text-xs font-bold text-rose-700 mb-1">📰 Frases de Fabiana (A1)</p>
                <p class="text-xs sm:text-sm text-slate-800 whitespace-pre-line">${item.fabiWriting ? escapeHtml(item.fabiWriting) : "<span class='text-slate-400 italic'>Pendiente por escribir</span>"}</p>
              </div>
              <div class="bg-indigo-50/60 border border-indigo-100 rounded-xl p-3.5">
                <p class="text-xs font-bold text-indigo-700 mb-1">👩‍💻 Reflexión de Ana (B2)</p>
                <p class="text-xs sm:text-sm text-slate-800 whitespace-pre-line">${item.anaWriting ? escapeHtml(item.anaWriting) : "<span class='text-slate-400 italic'>Pendiente por escribir</span>"}</p>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Modal / Vista Completa de la Lección del Día (Días 1 al 60)
  // ---------------------------------------------------------------------------
  function renderTrackColumn(dayObj, user) {
    const isAna = user === "ana";
    const data = dayObj[user];
    const state = window.syncManager.state;
    const savedDay = (state[user].completedDays && state[user].completedDays[String(dayObj.day)]) || {};
    const accentBg = isAna ? "bg-indigo-50 border-indigo-200" : "bg-rose-50 border-rose-200";
    const accentBadge = isAna ? "bg-indigo-600 text-white" : "bg-rose-600 text-white";
    const accentText = isAna ? "text-indigo-800" : "text-rose-800";

    // Tarjetas de Vocabulario con botón de pronunciación
    const vocabHtml = (data.vocab || []).map(v => `
      <div class="bg-white rounded-xl p-3 border border-slate-200 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-2">
            <span class="font-bold text-slate-900 text-sm">${escapeHtml(v.term)}</span>
            <button onclick="window.appActions.speakText(${JSON.stringify(v.term).replace(/"/g, '&quot;')}, ${isAna ? 0.98 : 0.82})"
              class="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 shrink-0"
              title="Escuchar pronunciación">
              🔊
            </button>
          </div>
          <p class="text-xs font-medium ${isAna ? "text-indigo-600" : "text-rose-600"} mt-0.5">${escapeHtml(v.es)}</p>
        </div>
        <div class="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <p class="text-xs text-slate-600 italic">"${escapeHtml(v.example)}"</p>
          <button onclick="window.appActions.speakText(${JSON.stringify(v.example).replace(/"/g, '&quot;')}, ${isAna ? 0.98 : 0.82})"
            class="text-[11px] text-slate-500 hover:text-slate-800 shrink-0" title="Escuchar ejemplo">▶</button>
        </div>
      </div>
    `).join("");

    // Glosario de la lectura
    const glossaryHtml = (data.reading && data.reading.glossary || []).map(g => `
      <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs">
        <strong class="text-slate-900">${escapeHtml(g.word)}:</strong>
        <span class="text-slate-600">${escapeHtml(g.es)}</span>
      </span>
    `).join("");

    // Bloque Speaking
    const speakingHtml = isAna
      ? `
        <div class="bg-white rounded-xl p-3.5 border border-indigo-200">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-extrabold uppercase text-indigo-700">🎙️ Reto B2+/C1 de Ana (90 Segundos)</span>
            <div class="flex items-center gap-1.5">
              <span id="ana-mono-display" class="font-mono text-xs font-bold px-2 py-0.5 rounded bg-indigo-950 text-white">${formatTime(appState.monoSeconds)}</span>
              <button onclick="window.appActions.toggleMonologueTimer()" class="px-2 py-0.5 rounded bg-indigo-600 text-white text-[11px] font-bold hover:bg-indigo-700">
                ${appState.monoRunning ? "⏸" : "▶ 90s"}
              </button>
              <button onclick="window.appActions.resetMonologueTimer()" class="px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 text-[11px]">↺</button>
            </div>
          </div>
          <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${escapeHtml(data.speakingChallenge)}</p>
        </div>
      `
      : `
        <div class="bg-white rounded-xl p-3.5 border border-rose-200">
          <span class="text-xs font-extrabold uppercase text-rose-700 block mb-2">🎙️ Misión Conversacional de Fabi (Modo Periodista)</span>
          <ul class="space-y-2 text-xs sm:text-sm text-slate-800 list-disc pl-4">
            ${(data.speakingPrompts || []).map(p => `<li>${escapeHtml(p)}</li>`).join("")}
          </ul>
        </div>
      `;

    // Mini-Quiz diario de 3 preguntas
    let quizCorrect = 0;
    let quizAnswered = 0;
    const quizHtml = (data.quiz || []).map((qItem, qIdx) => {
      const qKey = `day${dayObj.day}_${user}_${qIdx}`;
      const chosen = appState.quizAnswers[qKey];
      const answered = typeof chosen === "number";
      if (answered) {
        quizAnswered++;
        if (chosen === qItem.answer) quizCorrect++;
      }
      return `
        <div class="bg-white rounded-xl p-3 border border-slate-200">
          <p class="text-xs sm:text-sm font-bold text-slate-900 mb-2">${qIdx + 1}. ${escapeHtml(qItem.q)}</p>
          <div class="space-y-1.5">
            ${qItem.options.map((opt, oIdx) => {
              let cls = "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800";
              if (answered) {
                if (oIdx === qItem.answer) cls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                else if (oIdx === chosen) cls = "border-red-400 bg-red-50 text-red-900";
                else cls = "border-slate-100 bg-slate-50 text-slate-400";
              }
              return `
                <button onclick="window.appActions.answerDailyQuiz(${dayObj.day}, '${user}', ${qIdx}, ${oIdx})"
                  class="w-full text-left px-3 py-1.5 rounded-lg border text-xs transition ${cls}">
                  <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${escapeHtml(opt)}
                </button>
              `;
            }).join("")}
          </div>
          ${answered ? `<p class="mt-2 text-[11px] text-slate-600 bg-slate-50 p-2 rounded-lg">💡 ${escapeHtml(qItem.explanation)}</p>` : ""}
        </div>
      `;
    }).join("");

    const currentWriting = savedDay.writing || "";
    const isCompleted = Boolean(savedDay.completed);

    return `
      <div class="rounded-2xl p-4 border ${accentBg} space-y-4">
        <div class="flex items-center justify-between">
          <span class="px-3 py-1 rounded-full text-xs font-extrabold ${accentBadge}">
            ${isAna ? "👩‍💻 Ruta Ana (Nivel B2 → C1)" : "📰 Ruta Fabiana (Nivel A1 → A2)"}
          </span>
          ${isCompleted ? `<span class="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">✅ Día Completado</span>` : ""}
        </div>

        <!-- Gramática en 1 Minuto -->
        <div class="bg-white rounded-xl p-3.5 border border-slate-200">
          <h4 class="text-xs font-extrabold uppercase ${accentText} mb-1">🧩 Gramática en Contexto: ${escapeHtml(data.grammarTitle)}</h4>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(data.grammarTip)}</p>
        </div>

        <!-- 4 Tarjetas de Vocabulario con Audio -->
        <div>
          <h4 class="text-xs font-extrabold uppercase ${accentText} mb-2">🗂️ Vocabulario Clave del Día (toca 🔊 para escuchar)</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${vocabHtml}
          </div>
        </div>

        <!-- Lectura Completa Integrada -->
        <div class="bg-white rounded-xl p-4 border border-slate-200">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h4 class="text-sm font-extrabold text-slate-900">📖 Lectura: ${escapeHtml(data.reading.title)}</h4>
            <button onclick="window.appActions.speakText(${JSON.stringify(data.reading.text).replace(/"/g, '&quot;')}, ${isAna ? 0.98 : 0.80})"
              class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">
              🔊 Escuchar lectura
            </button>
          </div>
          <p class="text-xs sm:text-sm text-slate-800 leading-relaxed mb-3">${escapeHtml(data.reading.text)}</p>
          <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
            ${glossaryHtml}
          </div>
        </div>

        <!-- Bloque de Conversación -->
        ${speakingHtml}

        <!-- Mini-Quiz Autocalificable del Día -->
        <div>
          <div class="flex items-center justify-between mb-2">
            <h4 class="text-xs font-extrabold uppercase ${accentText}">✍️ Mini-Test del Día (Autocalificable)</h4>
            <span class="text-xs font-bold text-slate-600">
              ${savedDay.quizScore !== undefined ? `Guardado: ${savedDay.quizScore}/3` : `${quizCorrect}/3`}
            </span>
          </div>
          <div class="space-y-2.5">
            ${quizHtml}
          </div>
        </div>

        <!-- Micro-Writing + Botón de Check Sincronizado -->
        <div class="bg-white rounded-xl p-3.5 border border-slate-200 space-y-2.5">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-extrabold uppercase ${accentText}">📝 Micro-Writing (5 min finales)</h4>
            <span id="word-count-${user}" class="text-[11px] text-slate-500">${countWords(currentWriting)} palabras</span>
          </div>
          <p class="text-xs text-slate-600">${escapeHtml(data.writingPrompt)}</p>
          <textarea id="writing-input-${user}" rows="3"
            oninput="document.getElementById('word-count-${user}').textContent = (this.value.trim() ? this.value.trim().split(/\\s+/).length : 0) + ' palabras'"
            placeholder="${isAna ? 'Write your 40-60 word B2+ reflection here...' : 'Write your 2-3 English sentences here...'}"
            class="w-full rounded-xl border border-slate-300 p-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">${escapeHtml(currentWriting)}</textarea>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button onclick="window.appActions.saveWritingOnly('${user}', ${dayObj.day})"
              class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition">
              💾 Guardar texto
            </button>
            <button onclick="window.appActions.toggleCompleteDay('${user}', ${dayObj.day})"
              class="px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold text-white transition shadow-sm ${
                isCompleted
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : isAna ? "bg-indigo-600 hover:bg-indigo-700" : "bg-rose-600 hover:bg-rose-700"
              }">
              ${isCompleted ? `✅ Completado por ${isAna ? "Ana" : "Fabi"} (Clic para desmarcar)` : `🎉 Marcar Día ${dayObj.day} Completado (${isAna ? "Ana" : "Fabi"})`}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderLessonModal() {
    const modal = document.getElementById("lesson-modal");
    if (!modal) return;
    const d = appState.selectedDay;
    if (!d) {
      modal.classList.add("hidden");
      return;
    }
    modal.classList.remove("hidden");

    const youglishUrl = `https://youglish.com/pronounce/${encodeURIComponent(d.mediaLinks.youglishPhrase || d.title)}/english`;
    const hasMilestoneExam = [7, 15, 30, 45, 60].includes(d.day);

    const dialogueHtml = (d.dialogue || []).map((line, idx) => {
      const isAna = line.speaker === "Ana";
      return `
        <div id="dialogue-line-${idx}"
          onclick="window.appActions.speakText(${JSON.stringify(line.text).replace(/"/g, '&quot;')}, ${isAna ? 0.98 : 0.82}, '${line.speaker}')"
          class="dialogue-line cursor-pointer rounded-xl p-2.5 border border-slate-200 bg-white hover:bg-slate-50 flex items-start justify-between gap-2">
          <div class="text-xs sm:text-sm">
            <span class="font-extrabold ${isAna ? "text-indigo-700" : "text-rose-700"} mr-1.5">${escapeHtml(line.speaker)}:</span>
            <span class="text-slate-800">${escapeHtml(line.text)}</span>
          </div>
          <span class="text-xs text-slate-400 shrink-0">🔊</span>
        </div>
      `;
    }).join("");

    let columnsHtml = "";
    if (appState.lessonViewMode === "duo") {
      columnsHtml = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          ${renderTrackColumn(d, "fabi")}
          ${renderTrackColumn(d, "ana")}
        </div>
      `;
    } else {
      columnsHtml = renderTrackColumn(d, appState.lessonViewMode);
    }

    modal.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 overflow-y-auto p-2 sm:p-6">
        <div class="max-w-6xl mx-auto bg-slate-50 rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-2">
          <!-- Encabezado de la Lección -->
          <div class="bg-slate-900 text-white px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="flex items-center gap-2 text-xs text-indigo-300 font-bold">
                <span>DÍA ${d.day} DE 60 · FASE ${d.phase}</span>
                ${d.isMilestone ? `<span class="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300">⭐ Hito Conversacional</span>` : ""}
              </div>
              <h2 class="text-lg sm:text-2xl font-extrabold">${escapeHtml(d.title)}</h2>
              <p class="text-xs sm:text-sm text-slate-300">${escapeHtml(d.subtitleEs)}</p>
            </div>
            <div class="flex items-center gap-2">
              ${d.day > 1 ? `<button onclick="window.appActions.openDay(${d.day - 1})" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold">← Día ${d.day - 1}</button>` : ""}
              ${d.day < 60 ? `<button onclick="window.appActions.openDay(${d.day + 1})" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold">Día ${d.day + 1} →</button>` : ""}
              <button onclick="window.appActions.closeDay()" class="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs sm:text-sm font-extrabold">✕ Cerrar</button>
            </div>
          </div>

          <div class="p-4 sm:p-6 space-y-5">
            <!-- Frase Católica Inspiradora del Día -->
            <div class="bg-gradient-to-r from-amber-50 via-white to-indigo-50 rounded-2xl p-4 border border-amber-200/80 flex items-start justify-between gap-3">
              <div>
                <p class="font-serif-quote italic text-slate-900 text-xs sm:text-sm">"${escapeHtml(d.quote.en)}" — <strong>${escapeHtml(d.quote.author)}</strong></p>
                <p class="text-xs text-slate-500 mt-1">${escapeHtml(d.quote.es)}</p>
              </div>
              <button onclick="window.appActions.speakText(${JSON.stringify(d.quote.en).replace(/"/g, '&quot;')}, 0.92)"
                class="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold shrink-0">
                🔊
              </button>
            </div>

            ${
              hasMilestoneExam
                ? `
                  <div class="bg-purple-600 text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
                    <div>
                      <p class="text-xs uppercase font-bold text-purple-200">🎓 Día de Evaluación</p>
                      <p class="font-extrabold text-sm sm:text-base">¡Hoy tienen desbloqueado el Examen Autocalificable del Día ${d.day}!</p>
                    </div>
                    <button onclick="window.appActions.jumpToExam('exam-day-${d.day}')"
                      class="px-4 py-2 rounded-xl bg-white text-purple-900 font-extrabold text-xs sm:text-sm hover:bg-purple-50">
                      Ir al Examen del Día ${d.day} →
                    </button>
                  </div>
                `
                : ""
            }

            <!-- BLOQUE 1 (0-5 min): Diálogo con Audio Integrado + Videos Verificados -->
            <div class="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm">
              <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div>
                  <span class="text-xs font-extrabold uppercase text-indigo-600">🎧 Bloque 1 (00–05 min) · Listening & Shadowing</span>
                  <h3 class="font-bold text-slate-900 text-sm sm:text-base">Diálogo Integrado Ana & Fabi (clic en cualquier línea o reproduce todo)</h3>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <button onclick="window.appActions.playCurrentDialogue(0.78)"
                    class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm">
                    🐢 Play Lento (0.78x · Fabi A1)
                  </button>
                  <button onclick="window.appActions.playCurrentDialogue(1.0)"
                    class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm">
                    ⚡ Play Natural (1.0x · Shadowing Ana)
                  </button>
                  <button onclick="window.audioPlayer.stop()"
                    class="px-2.5 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold">
                    ⏹
                  </button>
                </div>
              </div>

              <div class="space-y-2 mb-4">
                ${dialogueHtml}
              </div>

              <!-- Enlaces Verificados de Video y Audio Complementario -->
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <span class="text-xs font-bold text-slate-500 mr-1">🎬 Videos/Audios extra listos:</span>
                <a href="${escapeHtml(d.mediaLinks.fabiVideoUrl)}" target="_blank" rel="noopener"
                  class="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-semibold">
                  📰 ${escapeHtml(d.mediaLinks.fabiVideoLabel)} ↗
                </a>
                <a href="${escapeHtml(d.mediaLinks.anaVideoUrl)}" target="_blank" rel="noopener"
                  class="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-semibold">
                  👩‍💻 ${escapeHtml(d.mediaLinks.anaVideoLabel)} ↗
                </a>
                <a href="${youglishUrl}" target="_blank" rel="noopener"
                  class="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold">
                  ▶️ Videos reales diciendo "${escapeHtml(d.mediaLinks.youglishPhrase)}" (YouGlish) ↗
                </a>
              </div>
            </div>

            <!-- Selector de Vista: Fabi | Ana | Ambas Lado a Lado -->
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs sm:text-sm font-extrabold text-slate-700">📚 Bloques 2, 3 y 4 · Lectura, Vocabulario, Conversación y Quiz:</span>
              <div class="inline-flex rounded-xl bg-white p-1 border border-slate-200 shadow-xs">
                <button onclick="window.appActions.setLessonViewMode('duo')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${appState.lessonViewMode === "duo" ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}">
                  👯‍♀️ Vista Dúo (Ambas)
                </button>
                <button onclick="window.appActions.setLessonViewMode('fabi')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${appState.lessonViewMode === "fabi" ? "bg-rose-600 text-white" : "text-slate-600 hover:bg-slate-100"}">
                  📰 Solo Fabi (A1)
                </button>
                <button onclick="window.appActions.setLessonViewMode('ana')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${appState.lessonViewMode === "ana" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"}">
                  👩‍💻 Solo Ana (B2)
                </button>
              </div>
            </div>

            ${columnsHtml}
          </div>
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Modal de Sincronización Real con PIN (Firebase RTDB / Supabase)
  // ---------------------------------------------------------------------------
  function renderSyncModal(show = false) {
    const modal = document.getElementById("sync-modal");
    if (!modal) return;
    if (!show) {
      modal.classList.add("hidden");
      return;
    }
    modal.classList.remove("hidden");

    const cfg = window.syncManager.syncConfig;
    const provider = cfg.provider === "none" ? (cfg.supabaseUrl ? "supabase" : "firebase") : cfg.provider;
    const err = window.syncManager.lastError;
    const status = window.syncManager.status;

    modal.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 overflow-y-auto p-3 sm:p-6 flex items-center justify-center">
        <div class="max-w-xl w-full bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
          <div class="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
            <div>
              <h3 class="font-extrabold text-base sm:text-lg">🔐 Sincronización Real Gratuita con PIN</h3>
              <p class="text-xs text-slate-300">Conecta tu dispositivo con el de Fabi en tiempo real (100% gratis)</p>
            </div>
            <button onclick="window.appActions.closeSyncModal()" class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold">✕</button>
          </div>

          <div class="p-5 space-y-4 text-xs sm:text-sm">
            ${
              status === "synced"
                ? `<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold">🟢 ¡Conectadas y sincronizando en tiempo real! Cualquier avance tuyo o de Fabi se actualiza automáticamente.</div>`
                : ""
            }
            ${
              err
                ? `<div class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800">⚠️ ${escapeHtml(err)}</div>`
                : ""
            }

            <div>
              <label class="block font-bold text-slate-800 mb-1">1. Elige la base de datos gratuita:</label>
              <div class="grid grid-cols-2 gap-2">
                <button type="button" onclick="window.appActions.switchSyncProviderUI('firebase')"
                  id="btn-prov-firebase"
                  class="p-2.5 rounded-xl border font-bold text-xs ${provider === "firebase" ? "border-indigo-600 bg-indigo-50 text-indigo-800" : "border-slate-200 text-slate-600"}">
                  🔥 Firebase Realtime DB (Recomendado · 1 URL)
                </button>
                <button type="button" onclick="window.appActions.switchSyncProviderUI('supabase')"
                  id="btn-prov-supabase"
                  class="p-2.5 rounded-xl border font-bold text-xs ${provider === "supabase" ? "border-indigo-600 bg-indigo-50 text-indigo-800" : "border-slate-200 text-slate-600"}">
                  ⚡ Supabase Free Tier
                </button>
              </div>
              <input type="hidden" id="sync-provider-input" value="${escapeHtml(provider)}" />
            </div>

            <!-- Campos Firebase -->
            <div id="sync-firebase-fields" class="${provider === "firebase" ? "" : "hidden"} space-y-2">
              <label class="block font-bold text-slate-800">URL de tu Firebase Realtime Database:</label>
              <input id="sync-firebase-url" type="url" value="${escapeHtml(cfg.firebaseUrl || "")}"
                placeholder="https://tu-proyecto-default-rtdb.firebaseio.com"
                class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
              <details class="bg-slate-50 rounded-xl p-2.5 border border-slate-200 text-xs text-slate-600">
                <summary class="font-bold text-slate-800 cursor-pointer">👩‍💻 Guía rápida para Ana (60 segundos en Firebase Gratis)</summary>
                <ol class="list-decimal pl-4 mt-2 space-y-1">
                  <li>Ve a <strong>console.firebase.google.com</strong> → Crea un proyecto gratis → Menú <strong>Realtime Database</strong> → <em>Create Database</em>.</li>
                  <li>En la pestaña <strong>Rules</strong> pega estas reglas seguras (nadie puede listar salas sin conocer su PIN hash SHA-256):
                    <pre class="bg-slate-900 text-emerald-300 p-2 rounded-lg mt-1 overflow-x-auto text-[11px]">{
  "rules": {
    "rooms": {
      "$roomHash": { ".read": true, ".write": true }
    }
  }
}</pre>
                  </li>
                  <li>Copia la URL que termina en <code>.firebaseio.com</code> (o <code>.firebasedatabase.app</code>) y pégala arriba (o déjala fija en <code>js/config.js</code> antes de subir a <code>anag03</code>).</li>
                </ol>
              </details>
            </div>

            <!-- Campos Supabase -->
            <div id="sync-supabase-fields" class="${provider === "supabase" ? "" : "hidden"} space-y-2">
              <label class="block font-bold text-slate-800">Project URL de Supabase:</label>
              <input id="sync-supabase-url" type="url" value="${escapeHtml(cfg.supabaseUrl || "")}"
                placeholder="https://xyzcompany.supabase.co"
                class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm" />
              <label class="block font-bold text-slate-800">Anon Public Key de Supabase:</label>
              <input id="sync-supabase-key" type="text" value="${escapeHtml(cfg.supabaseKey || "")}"
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..."
                class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm" />
              <details class="bg-slate-50 rounded-xl p-2.5 border border-slate-200 text-xs text-slate-600">
                <summary class="font-bold text-slate-800 cursor-pointer">👩‍💻 SQL para crear la tabla en Supabase (SQL Editor)</summary>
                <pre class="bg-slate-900 text-emerald-300 p-2 rounded-lg mt-2 overflow-x-auto text-[11px]">create table if not exists public.study_rooms (
  room_id text primary key,
  payload jsonb not null,
  updated_at timestamptz default now()
);
alter table public.study_rooms enable row level security;
create policy "Allow room access by hashed PIN" on public.study_rooms
  for all using (true) with check (true);</pre>
              </details>
            </div>

            <!-- PIN Compartido -->
            <div>
              <label class="block font-bold text-slate-800 mb-1">2. PIN Secreto Compartido entre Ana y Fabi:</label>
              <input id="sync-pin-input" type="password" value="${escapeHtml(cfg.pin || "")}"
                placeholder="Ej: 2026 o una clave secreta de las dos (mín. 3 caracteres)"
                class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
              <p class="text-[11px] text-slate-500 mt-1">Tu PIN se transforma con SHA-256 antes de viajar por internet. Tú y Fabi deben ingresar exactamente el mismo PIN.</p>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <button onclick="window.appActions.copyMagicLinkForFabi()"
                class="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 font-bold text-xs">
                📲 Copiar Enlace Mágico para Fabi
              </button>
              <button onclick="window.appActions.saveAndConnectSync()"
                class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs sm:text-sm shadow-sm">
                🔄 Guardar y Sincronizar Ahora
              </button>
            </div>

            <!-- Respaldo Manual JSON -->
            <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>Respaldo local en archivo:</span>
              <div class="flex items-center gap-2">
                <button onclick="window.syncManager.exportBackupJson()" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold">⬇ Exportar JSON</button>
                <label class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer">
                  ⬆ Importar JSON
                  <input type="file" accept=".json" class="hidden" onchange="window.appActions.handleImportFile(event)" />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderAll() {
    renderHeaderAndSummary();
    renderTimerBar();
    renderMainTabs();
    renderMainContent();
    if (appState.selectedDay) {
      renderLessonModal();
    }
  }

  // ---------------------------------------------------------------------------
  // Acciones públicas conectadas a la UI
  // ---------------------------------------------------------------------------
  window.appActions = {
    setActiveProfile(profile) {
      appState.activeProfile = profile;
      appState.examTrack = profile;
      window.syncManager.saveSyncConfig({ activeProfile: profile });
      renderAll();
    },

    setMainTab(tab) {
      appState.mainTab = tab;
      renderMainTabs();
      renderMainContent();
    },

    setPhaseFilter(filter) {
      appState.phaseFilter = filter === "all" || filter === "pending" ? filter : Number(filter);
      renderMainContent();
    },

    openDay(dayNum) {
      window.audioPlayer.stop();
      const allDays = getAllDays();
      const found = allDays.find(d => d.day === Number(dayNum));
      if (!found) return;
      appState.selectedDay = found;
      renderLessonModal();
    },

    closeDay() {
      window.audioPlayer.stop();
      appState.selectedDay = null;
      renderLessonModal();
    },

    setLessonViewMode(mode) {
      appState.lessonViewMode = mode;
      renderLessonModal();
    },

    speakText(text, rate = 0.95, speaker = "Ana") {
      window.audioPlayer.speakSingle(text, rate, speaker);
    },

    playCurrentDialogue(rate = 1.0) {
      if (!appState.selectedDay) return;
      window.audioPlayer.playDialogue(appState.selectedDay.dialogue || [], rate, (activeIdx) => {
        (appState.selectedDay.dialogue || []).forEach((_, idx) => {
          const row = document.getElementById(`dialogue-line-${idx}`);
          if (row) {
            row.classList.toggle("playing", idx === activeIdx);
          }
        });
      });
    },

    answerDailyQuiz(dayNum, user, qIdx, optIdx) {
      const key = `day${dayNum}_${user}_${qIdx}`;
      appState.quizAnswers[key] = optIdx;

      // Calcular puntaje si ya respondió las 3 preguntas
      const dayObj = getAllDays().find(d => d.day === Number(dayNum));
      if (dayObj) {
        const quiz = dayObj[user].quiz || [];
        let answered = 0;
        let score = 0;
        quiz.forEach((q, idx) => {
          const val = appState.quizAnswers[`day${dayNum}_${user}_${idx}`];
          if (typeof val === "number") {
            answered++;
            if (val === q.answer) score++;
          }
        });
        if (answered === quiz.length) {
          window.syncManager.saveDayProgress(user, dayNum, { quizScore: score, quizTotal: quiz.length });
        }
      }
      renderLessonModal();
    },

    async saveWritingOnly(user, dayNum) {
      const input = document.getElementById(`writing-input-${user}`);
      const writing = input ? input.value.trim() : "";
      await window.syncManager.saveDayProgress(user, dayNum, { writing });
      renderLessonModal();
    },

    async toggleCompleteDay(user, dayNum) {
      const input = document.getElementById(`writing-input-${user}`);
      const writing = input ? input.value.trim() : undefined;
      const currentlyDone = isDayCompleted(window.syncManager.state, user, dayNum);
      const patch = { completed: !currentlyDone };
      if (writing !== undefined) patch.writing = writing;
      await window.syncManager.saveDayProgress(user, dayNum, patch);
      renderAll();
    },

    // Exámenes
    selectExam(examId) {
      appState.selectedExamId = examId;
      renderMainContent();
    },

    jumpToExam(examId) {
      this.closeDay();
      appState.mainTab = "exams";
      appState.selectedExamId = examId;
      appState.examTrack = appState.activeProfile;
      renderMainTabs();
      renderMainContent();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    setExamTrack(track) {
      appState.examTrack = track;
      renderMainContent();
    },

    answerExamQuestion(examId, track, qIdx, optIdx) {
      appState.examAnswers[`${examId}_${track}_${qIdx}`] = optIdx;
      renderMainContent();
    },

    resetExamAttempt(examId, track) {
      Object.keys(appState.examAnswers).forEach(k => {
        if (k.startsWith(`${examId}_${track}_`)) delete appState.examAnswers[k];
      });
      renderMainContent();
    },

    async saveExamScore(examId, track, score, total) {
      await window.syncManager.saveExamResult(track, examId, score, total);
      renderAll();
    },

    // Cronómetro de 30m
    selectTimerBlock(idx) {
      appState.timerBlockIndex = idx;
      appState.timerRemaining = SESSION_BLOCKS[idx].seconds;
      renderTimerBar();
    },

    toggleTimer() {
      if (appState.timerRunning) {
        clearInterval(appState.timerInterval);
        appState.timerRunning = false;
      } else {
        appState.timerRunning = true;
        appState.timerInterval = setInterval(() => {
          if (appState.timerRemaining > 0) {
            appState.timerRemaining--;
            renderTimerBar();
          } else {
            playGentleChime();
            if (appState.timerBlockIndex < SESSION_BLOCKS.length - 1) {
              appState.timerBlockIndex++;
              appState.timerRemaining = SESSION_BLOCKS[appState.timerBlockIndex].seconds;
              renderTimerBar();
            } else {
              clearInterval(appState.timerInterval);
              appState.timerRunning = false;
              renderTimerBar();
            }
          }
        }, 1000);
      }
      renderTimerBar();
    },

    resetTimer() {
      clearInterval(appState.timerInterval);
      appState.timerRunning = false;
      appState.timerRemaining = SESSION_BLOCKS[appState.timerBlockIndex].seconds;
      renderTimerBar();
    },

    // Cronómetro 90s para Ana
    toggleMonologueTimer() {
      if (appState.monoRunning) {
        clearInterval(appState.monoInterval);
        appState.monoRunning = false;
      } else {
        appState.monoRunning = true;
        appState.monoInterval = setInterval(() => {
          if (appState.monoSeconds > 0) {
            appState.monoSeconds--;
            const disp = document.getElementById("ana-mono-display");
            if (disp) disp.textContent = formatTime(appState.monoSeconds);
          } else {
            playGentleChime();
            clearInterval(appState.monoInterval);
            appState.monoRunning = false;
            renderLessonModal();
          }
        }, 1000);
      }
      renderLessonModal();
    },

    resetMonologueTimer() {
      clearInterval(appState.monoInterval);
      appState.monoRunning = false;
      appState.monoSeconds = 90;
      renderLessonModal();
    },

    // Sincronización con PIN
    openSyncModal() {
      renderSyncModal(true);
    },

    closeSyncModal() {
      renderSyncModal(false);
    },

    switchSyncProviderUI(prov) {
      const input = document.getElementById("sync-provider-input");
      if (input) input.value = prov;
      document.getElementById("sync-firebase-fields").classList.toggle("hidden", prov !== "firebase");
      document.getElementById("sync-supabase-fields").classList.toggle("hidden", prov !== "supabase");
      document.getElementById("btn-prov-firebase").className = `p-2.5 rounded-xl border font-bold text-xs ${prov === "firebase" ? "border-indigo-600 bg-indigo-50 text-indigo-800" : "border-slate-200 text-slate-600"}`;
      document.getElementById("btn-prov-supabase").className = `p-2.5 rounded-xl border font-bold text-xs ${prov === "supabase" ? "border-indigo-600 bg-indigo-50 text-indigo-800" : "border-slate-200 text-slate-600"}`;
    },

    async saveAndConnectSync() {
      const provider = document.getElementById("sync-provider-input").value;
      const firebaseUrl = document.getElementById("sync-firebase-url").value.trim();
      const supabaseUrl = document.getElementById("sync-supabase-url").value.trim();
      const supabaseKey = document.getElementById("sync-supabase-key").value.trim();
      const pin = document.getElementById("sync-pin-input").value.trim();

      window.syncManager.saveSyncConfig({ provider, firebaseUrl, supabaseUrl, supabaseKey, pin });
      const ok = await window.syncManager.connectCloud();
      renderSyncModal(true);
      renderHeaderAndSummary();
      if (ok) {
        setTimeout(() => renderSyncModal(false), 900);
      }
    },

    copyMagicLinkForFabi() {
      const provider = document.getElementById("sync-provider-input").value;
      const firebaseUrl = document.getElementById("sync-firebase-url").value.trim();
      const supabaseUrl = document.getElementById("sync-supabase-url").value.trim();
      const supabaseKey = document.getElementById("sync-supabase-key").value.trim();
      window.syncManager.saveSyncConfig({ provider, firebaseUrl, supabaseUrl, supabaseKey });

      const link = window.syncManager.buildMagicInviteLink("fabi");
      navigator.clipboard.writeText(link).then(() => {
        alert("¡Enlace mágico copiado! Envíalo por WhatsApp a Fabi: al abrirlo ya tendrá la base de datos conectada y solo deberá escribir su PIN secreto.");
      }).catch(() => {
        prompt("Copia este enlace para Fabi:", link);
      });
    },

    handleImportFile(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          await window.syncManager.importBackupJson(e.target.result);
          alert("¡Progreso importado y sincronizado con éxito!");
          renderSyncModal(false);
          renderAll();
        } catch (err) {
          alert("El archivo JSON no tiene un formato válido.");
        }
      };
      reader.readAsText(file);
    }
  };

  // Inicialización al cargar el DOM
  document.addEventListener("DOMContentLoaded", () => {
    appState.activeProfile = window.syncManager.syncConfig.activeProfile || "ana";
    appState.examTrack = appState.activeProfile;

    window.syncManager.onUpdate(() => {
      renderHeaderAndSummary();
      renderMainContent();
    });

    renderAll();
    window.syncManager.init();
  });
})();
