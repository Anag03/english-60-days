// Controlador Principal de la Web App: Ana & Fabi · 60-Day Conversational English

(function () {
  const TIMER_STORAGE_KEY = "anafabi_timer_wallclock_v2";
  const audioTextRegistry = [];

  function regAudio(text) {
    const clean = String(text || "");
    audioTextRegistry.push(clean);
    return audioTextRegistry.length - 1;
  }

  function showToast(message, variant = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    const palette = variant === "error"
      ? "bg-red-600 text-white border-red-700"
      : variant === "warn"
        ? "bg-amber-500 text-slate-950 border-amber-600"
        : "bg-emerald-600 text-white border-emerald-700";
    toast.className = `pointer-events-auto rounded-2xl px-4 py-3 shadow-xl border text-xs sm:text-sm font-extrabold flex items-center justify-between gap-2 transition-all duration-300 ${palette}`;
    toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-8px)";
      setTimeout(() => toast.remove(), 280);
    }, 3400);
  }

  function getListeningLabEntry(dayNum, user) {
    const allLab = {
      ...(window.LISTENING_LAB_P1 || {}),
      ...(window.LISTENING_LAB_P2 || {})
    };
    const dayEntry = allLab[dayNum] || allLab[String(dayNum)];
    if (!dayEntry) return null;
    return dayEntry[user] || dayEntry.ana || null;
  }
  const SESSION_BLOCKS = [
    { id: "listening", label: "1. Listening", seconds: 5 * 60, color: "indigo" },
    { id: "input", label: "2. Vocab & Reading", seconds: 7 * 60, color: "violet" },
    { id: "speaking", label: "3. Speaking Activo", seconds: 13 * 60, color: "rose" },
    { id: "output", label: "4. Writing & Quiz", seconds: 5 * 60, color: "amber" }
  ];

  const appState = {
    mainTab: "plan",          // "plan" | "vocab" | "exams" | "journal"
    phaseFilter: "all",       // "all" | 1 | 2 | 3 | 4 | "pending"
    activeProfile: "ana",     // "ana" | "fabi" (quién usa este dispositivo)
    lessonViewMode: "ana",    // "fabi" | "ana" | "duo"
    selectedDay: null,        // objeto día 1..60 cuando está abierto el modal/vista de lección
    selectedExamId: "exam-day-7",
    examTrack: "ana",         // "ana" | "fabi"
    examAnswers: {},          // { "exam-day-7_ana_0": 1 }
    quizAnswers: {},          // { "day1_ana_0": 1 }
    // Práctica Extra de Vocabulario (fuera de los 30 min y modal flotante dentro de la clase)
    vocabMode: "flashcards",  // "flashcards" | "quiz"
    vocabFilter: "upto",      // "upto" | "all" | "1" | "2" | "3" | "4" | "pending" | "mastered" | "day_1".."day_60"
    vocabCardStyle: "terms",  // "terms" | "phrases"
    vocabDirection: "en-es",  // "en-es" | "es-en"
    vocabIndex: 0,
    vocabFlipped: false,
    vocabOrder: null,
    vocabGameQuestions: null,
    vocabGameAnswers: {},
    inLessonVocabDay: null,   // si != null, muestra modal flotante de tarjetas ENCIMA de la lección sin sacarte
    inLessonVocabUser: "ana",
    // Laboratorio de Listening (Bloque 1 ampliado a 5+ min) + Entrenador de Shadowing
    listeningHideDialogue: false,
    listeningShowPodcastScript: {}, // { "1_ana": true }
    listeningClozePicks: {},        // { "1_ana": ["word1", "word2"] }
    listeningQuizAnswers: {},       // { "1_ana_0": 1 }
    shadowIndex: {},                // { "1_ana": 0 } índice de frase 0..5
    shadowResults: {},              // { "1_ana_0": { transcript, audioUrl, accuracy } }
    // Felicitación al completar clase
    celebrationData: null,
    // Traductor Rápido Flotante
    translatorOpen: false,
    translatorDir: "en-es",
    translatorInput: "",
    translatorOutput: "",
    translatorLoading: false,
    // Tutor IA de Escritura
    freeDraftTitle: "",
    freeDraftText: "",
    freeDraftFeedback: null,
    freeCoachLoading: false,
    freeCoachError: "",
    lessonCoachLoading: {},
    lessonCoachError: {},
    // Audio: velocidad global seleccionable + fragmento subrayado en lecturas
    speechRate: 0.85,
    lastSelectedText: "",
    readingSentenceMode: {},
    unsavedDrafts: {},
    // Cronómetro de 30 min por Reloj Real (Date.now()) que no se detiene al cambiar de pestaña
    timerBlockIndex: 0,
    timerRemaining: 5 * 60,
    timerElapsedTotal: 0,
    timerRunning: false,
    timerStartedAtMs: null,
    timerRemAtStart: 5 * 60,
    timerElapsedAtStart: 0,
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

  // ---------------------------------------------------------------------------
  // Repasos Acumulativos cada 5 lecciones (Días 5, 10, ..., 60)
  // Se generan con el vocabulario y los tests REALES de cada clase + repaso espaciado desde la Lección 1
  // ---------------------------------------------------------------------------
  const REVIEW_EVERY = 5;
  let reviewExamsCache = null;

  function seededRandom(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(list, rand) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function pickDistractors(pool, correct, count, rand) {
    const norm = s => String(s || "").trim().toLowerCase();
    const seen = new Set([norm(correct)]);
    const out = [];
    seededShuffle(pool, rand).forEach(item => {
      if (out.length >= count) return;
      const key = norm(item);
      if (!key || seen.has(key)) return;
      seen.add(key);
      out.push(item);
    });
    return out;
  }

  function buildOptionsQuestion(skill, q, correct, distractors, explanation, rand) {
    const options = seededShuffle([correct, ...distractors], rand);
    return { skill, q, options, answer: options.indexOf(correct), explanation };
  }

  function collectVocabItems(days, user) {
    const items = [];
    days.forEach(d => {
      const track = d[user] || {};
      (track.vocab || []).forEach(v => items.push({ day: d.day, term: v.term, es: v.es, example: v.example || "" }));
      ((track.reading && track.reading.glossary) || []).forEach(g =>
        items.push({ day: d.day, term: g.word, es: g.es, example: "" })
      );
    });
    return items.filter(it => it.term && it.es);
  }

  function makeVocabQuestion(item, kind, pools, isReview, rand) {
    const prefix = isReview ? `🔄 Repaso Acumulativo (Día ${item.day})` : `Vocabulario (Día ${item.day})`;
    const exampleNote = item.example ? ` Ejemplo: "${item.example}"` : "";
    const explanation = `"${item.term}" = ${item.es}.${exampleNote} (Viene de la Lección ${item.day}.)`;

    if (kind === "cloze" && item.example) {
      const safe = item.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(safe, "i");
      if (regex.test(item.example)) {
        const blanked = item.example.replace(regex, "_____");
        return buildOptionsQuestion(
          isReview ? prefix : `Completa la frase (Día ${item.day})`,
          `Completa: "${blanked}"`,
          item.term,
          pickDistractors(pools.terms, item.term, 3, rand),
          explanation,
          rand
        );
      }
    }
    if (kind === "reverse" || kind === "cloze") {
      return buildOptionsQuestion(
        prefix,
        `¿Cómo se dice en inglés: «${item.es}»?`,
        item.term,
        pickDistractors(pools.terms, item.term, 3, rand),
        explanation,
        rand
      );
    }
    return buildOptionsQuestion(
      prefix,
      `¿Qué significa «${item.term}»?`,
      item.es,
      pickDistractors(pools.meanings, item.es, 3, rand),
      explanation,
      rand
    );
  }

  function buildReviewTrack(allDays, endDay, user) {
    const rand = seededRandom(endDay * 977 + (user === "ana" ? 13 : 71));
    const blockDays = allDays.filter(d => d.day > endDay - REVIEW_EVERY && d.day <= endDay);
    const earlierDays = allDays.filter(d => d.day <= endDay - REVIEW_EVERY);
    const allVocab = collectVocabItems(allDays, user);
    const pools = { terms: allVocab.map(v => v.term), meanings: allVocab.map(v => v.es) };
    const kinds = ["meaning", "cloze", "reverse"];
    const questions = [];

    // 1) Vocabulario del bloque actual: 1 palabra por lección, + extras
    const blockVocab = collectVocabItems(blockDays, user);
    const usedTerms = new Set();
    const takeFromDay = (list, day) => {
      const options = seededShuffle(list.filter(v => v.day === day && !usedTerms.has(v.term)), rand);
      if (options[0]) usedTerms.add(options[0].term);
      return options[0];
    };
    blockDays.forEach((d, idx) => {
      const item = takeFromDay(blockVocab, d.day);
      if (item) questions.push(makeVocabQuestion(item, kinds[idx % 3], pools, false, rand));
    });
    const blockTarget = earlierDays.length === 0 ? 9 : 7;
    seededShuffle(blockVocab.filter(v => !usedTerms.has(v.term)), rand).forEach((item, idx) => {
      if (questions.length >= blockTarget) return;
      usedTerms.add(item.term);
      questions.push(makeVocabQuestion(item, kinds[(idx + 1) % 3], pools, false, rand));
    });

    // 2) Gramática y comprensión: 3 preguntas tomadas de los tests de esas lecciones
    const blockQuiz = [];
    blockDays.forEach(d => ((d[user] && d[user].quiz) || []).forEach(q => blockQuiz.push({ day: d.day, q })));
    seededShuffle(blockQuiz, rand).slice(0, 3).forEach(({ day, q }) => {
      const correct = q.options[q.answer];
      const options = seededShuffle(q.options, rand);
      questions.push({
        skill: `Gramática y uso (Día ${day})`,
        q: q.q,
        options,
        answer: options.indexOf(correct),
        explanation: `${q.explanation || ""} (Lección ${day})`.trim()
      });
    });

    // 3) Repaso espaciado: siempre incluye las Lecciones 1–3 + otras anteriores
    if (earlierDays.length > 0) {
      const earlyVocab = collectVocabItems(earlierDays.filter(d => d.day <= 3), user);
      const midVocab = collectVocabItems(earlierDays.filter(d => d.day > 3), user);
      const reviewItems = [];
      seededShuffle(earlyVocab, rand).slice(0, 2).forEach(it => reviewItems.push(it));
      seededShuffle(midVocab.length ? midVocab : earlyVocab, rand)
        .filter(it => !reviewItems.includes(it))
        .slice(0, endDay >= 30 ? 3 : 2)
        .forEach(it => reviewItems.push(it));
      reviewItems.forEach((item, idx) => questions.push(makeVocabQuestion(item, kinds[idx % 3], pools, true, rand)));
    }

    return questions;
  }

  function getReviewExams() {
    if (reviewExamsCache) return reviewExamsCache;
    const allDays = getAllDays();
    if (allDays.length === 0) return [];
    const exams = [];
    for (let endDay = REVIEW_EVERY; endDay <= 60; endDay += REVIEW_EVERY) {
      const startDay = endDay - REVIEW_EVERY + 1;
      const num = endDay / REVIEW_EVERY;
      const blockTitles = allDays.filter(d => d.day >= startDay && d.day <= endDay).map(d => d.title);
      const rangeLabel = endDay === REVIEW_EVERY
        ? `Lecciones 1–${endDay}`
        : `Lecciones ${startDay}–${endDay} + Repaso desde la Lección 1`;
      exams.push({
        id: `review-day-${endDay}`,
        kind: "review",
        unlockDay: endDay,
        rangeLabel,
        badge: `🔁 Repaso ${num}/12 · Día ${endDay}`,
        title: `Repaso ${num}: ${rangeLabel}`,
        description: `Vocabulario, frases y gramática de: ${blockTitles.join(" · ")}.${endDay > REVIEW_EVERY ? " Incluye preguntas de repaso de lecciones anteriores (siempre algo de las Lecciones 1–3) para que no se te olvide nada." : ""}`,
        oralPrompt: `Graba una nota de voz de 2–3 minutos usando al menos 5 palabras o expresiones de las Lecciones ${startDay}–${endDay}${endDay > REVIEW_EVERY ? " y 2 de lecciones anteriores" : ""}. Envíasela a tu compañera por WhatsApp: ella te responde con otra nota usando las suyas.`,
        fabi: buildReviewTrack(allDays, endDay, "fabi"),
        ana: buildReviewTrack(allDays, endDay, "ana")
      });
    }
    reviewExamsCache = exams;
    return exams;
  }

  function getAllExams() {
    return [...getReviewExams(), ...(window.MILESTONE_EXAMS || [])];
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

  // Fanfarria alegre al completar una clase
  function playVictoryFanfare() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.11;
        const dur = idx === 3 ? 0.85 : 0.45;
        gain.gain.setValueAtTime(0.11, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.05);
      });
    } catch (e) {}
  }

  // Animación de papelillos (confetti) en pantalla completa a 60fps
  function launchConfettiBurst() {
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "80";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const colors = ["#4f46e5", "#e11d48", "#f59e0b", "#10b981", "#8b5cf6", "#06b6d4", "#ec4899"];
    const pieces = Array.from({ length: 150 }, (_, i) => {
      const fromLeft = i % 2 === 0;
      return {
        x: fromLeft ? canvas.width * 0.2 : canvas.width * 0.8,
        y: canvas.height * 0.35,
        vx: (fromLeft ? 1 : -1) * (Math.random() * 9 + 3) + (Math.random() - 0.5) * 6,
        vy: -(Math.random() * 14 + 6),
        w: Math.random() * 9 + 6,
        h: Math.random() * 6 + 4,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        wobble: Math.random() * 10,
        opacity: 1
      };
    });

    const startTime = performance.now();
    const duration = 3800;

    function frame(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34; // gravedad
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.wobble += 0.09;
        if (elapsed > duration * 0.68) {
          p.opacity = Math.max(0, 1 - (elapsed - duration * 0.68) / (duration * 0.32));
        }

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x + Math.sin(p.wobble) * 5, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (elapsed < duration) {
        requestAnimationFrame(frame);
      } else {
        canvas.remove();
      }
    }

    requestAnimationFrame(frame);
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

  function renderSpeedSelectorHtml() {
    const speeds = [
      { rate: 0.65, label: "🐢 0.65x" },
      { rate: 0.85, label: "🚶‍♀️ 0.85x" },
      { rate: 1.0, label: "⚡ 1.0x" }
    ];
    return `
      <div class="inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1 border border-slate-300" title="Elige la velocidad de voz">
        <span class="text-[10px] font-bold text-slate-500 pl-1 hidden sm:inline">Velocidad:</span>
        ${speeds.map(s => {
          const active = Math.abs(appState.speechRate - s.rate) < 0.03;
          return `
            <button type="button" onclick="event.stopPropagation(); window.appActions.setSpeechRate(${s.rate})"
              class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition ${
                active
                  ? "bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-700"
                  : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50"
              }">
              ${s.label}
            </button>
          `;
        }).join("")}
      </div>
    `;
  }

  // Persistencia y cálculo exacto del cronómetro por reloj real (Date.now())
  function getTodayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function saveTimerSnapshot() {
    try {
      localStorage.setItem(TIMER_STORAGE_KEY, JSON.stringify({
        date: getTodayKey(),
        blockIndex: appState.timerBlockIndex,
        remaining: appState.timerRemaining,
        elapsedTotal: appState.timerElapsedTotal,
        running: appState.timerRunning,
        startedAtMs: appState.timerStartedAtMs,
        remAtStart: appState.timerRemAtStart,
        elapsedAtStart: appState.timerElapsedAtStart
      }));
    } catch (e) {}
  }

  function loadTimerSnapshot() {
    try {
      const raw = JSON.parse(localStorage.getItem(TIMER_STORAGE_KEY) || "null");
      if (!raw || raw.date !== getTodayKey()) return;
      appState.timerBlockIndex = Number(raw.blockIndex) || 0;
      appState.timerRemaining = typeof raw.remaining === "number" ? raw.remaining : SESSION_BLOCKS[0].seconds;
      appState.timerElapsedTotal = Number(raw.elapsedTotal) || 0;
      appState.timerRunning = Boolean(raw.running);
      appState.timerStartedAtMs = raw.startedAtMs || null;
      appState.timerRemAtStart = typeof raw.remAtStart === "number" ? raw.remAtStart : appState.timerRemaining;
      appState.timerElapsedAtStart = Number(raw.elapsedAtStart) || 0;
      if (appState.timerRunning && appState.timerStartedAtMs) {
        syncTimerFromWallClock();
        startTimerIntervalLoop();
      }
    } catch (e) {}
  }

  function syncTimerFromWallClock() {
    if (!appState.timerRunning || !appState.timerStartedAtMs) return;
    const now = Date.now();
    const deltaSec = Math.max(0, Math.floor((now - appState.timerStartedAtMs) / 1000));
    appState.timerElapsedTotal = appState.timerElapsedAtStart + deltaSec;

    let rem = appState.timerRemAtStart - deltaSec;
    let bIdx = appState.timerBlockIndex;
    let crossedBlock = false;

    while (rem <= 0 && bIdx < SESSION_BLOCKS.length - 1) {
      crossedBlock = true;
      bIdx++;
      rem += SESSION_BLOCKS[bIdx].seconds;
    }

    if (crossedBlock) {
      playGentleChime();
      appState.timerBlockIndex = bIdx;
      appState.timerRemaining = Math.max(0, rem);
      appState.timerStartedAtMs = now;
      appState.timerRemAtStart = appState.timerRemaining;
      appState.timerElapsedAtStart = appState.timerElapsedTotal;
    } else if (rem <= 0 && bIdx >= SESSION_BLOCKS.length - 1) {
      playGentleChime();
      appState.timerRemaining = 0;
      appState.timerRunning = false;
      appState.timerStartedAtMs = null;
      if (appState.timerInterval) {
        clearInterval(appState.timerInterval);
        appState.timerInterval = null;
      }
    } else {
      appState.timerRemaining = rem;
    }

    saveTimerSnapshot();
  }

  function startTimerIntervalLoop() {
    if (appState.timerInterval) clearInterval(appState.timerInterval);
    appState.timerInterval = setInterval(() => {
      syncTimerFromWallClock();
      renderTimerBar();
    }, 1000);
  }

  function splitIntoSentences(text) {
    return String(text || "")
      .match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [String(text || "")];
  }

  // ---------------------------------------------------------------------------
  // Cronómetro de 30 minutos por bloques (Visible tanto afuera como DENTRO de la clase)
  // ---------------------------------------------------------------------------
  function buildTimerBarMarkup(insideModal = false) {
    const blocksHtml = SESSION_BLOCKS.map((b, idx) => {
      const active = idx === appState.timerBlockIndex;
      return `
        <button onclick="window.appActions.selectTimerBlock(${idx})"
          class="px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition ${
            active
              ? (insideModal ? "bg-indigo-500 text-white shadow-xs" : "bg-slate-900 text-white shadow-sm")
              : (insideModal ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200")
          }">
          ${escapeHtml(b.label)}
        </button>
      `;
    }).join("");

    return `
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          <span class="text-[11px] font-bold uppercase tracking-wider ${insideModal ? "text-slate-400" : "text-slate-500"} shrink-0 hidden sm:inline">⏱ 30m:</span>
          <div class="flex items-center gap-1.5 shrink-0">${blocksHtml}</div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold ${
            insideModal ? "bg-slate-800 text-emerald-300" : "bg-emerald-50 text-emerald-800 border border-emerald-200"
          }" title="Tiempo real estudiado hoy (sigue corriendo aunque cambies de pestaña)">
            Hoy: ${formatTime(appState.timerElapsedTotal)}
          </span>
          <span class="font-mono text-sm sm:text-base font-extrabold px-2.5 py-0.5 rounded-lg ${
            insideModal ? "bg-black/40 text-amber-300 border border-slate-700" : "bg-slate-900 text-white"
          }">
            ${formatTime(appState.timerRemaining)}
          </span>
          <button onclick="window.appActions.toggleTimer()"
            class="px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold text-white transition ${
              appState.timerRunning ? "bg-amber-600 hover:bg-amber-700" : "bg-emerald-600 hover:bg-emerald-700"
            }">
            ${appState.timerRunning ? "⏸" : "▶"}<span class="hidden sm:inline"> ${appState.timerRunning ? "Pausar" : "Iniciar"}</span>
          </button>
          <button onclick="window.appActions.resetTimer()"
            class="px-2 py-1 rounded-lg text-xs font-semibold ${
              insideModal ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-slate-200 text-slate-700 hover:bg-slate-300"
            } transition"
            title="Reiniciar bloque actual">
            ↺
          </button>
        </div>
      </div>
    `;
  }

  function renderTimerBar() {
    const el = document.getElementById("timer-bar-content");
    if (el) el.innerHTML = buildTimerBarMarkup(false);
    const modalEl = document.getElementById("modal-timer-bar-content");
    if (modalEl) modalEl.innerHTML = buildTimerBarMarkup(true);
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
          <p class="text-xs text-slate-500 mt-2">${Math.round((anaDone / 60) * 100)}% completado · Exámenes: ${Object.keys(state.ana.examScores || {}).length}/17</p>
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
          <p class="text-xs text-slate-500 mt-2">${Math.round((fabiDone / 60) * 100)}% completado · Exámenes: ${Object.keys(state.fabi.examScores || {}).length}/17</p>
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
  // Pestañas Principales: Plan 60 Días | Vocabulario Extra | Exámenes | Diario
  // ---------------------------------------------------------------------------
  function renderMainTabs() {
    const tabsEl = document.getElementById("main-nav-tabs");
    if (!tabsEl) return;
    const tabs = [
      { id: "plan", label: "📅 Plan de 60 Días" },
      { id: "vocab", label: "🗂️ Vocabulario Extra" },
      { id: "exams", label: "🎓 Exámenes y Repasos (17)" },
      { id: "journal", label: "✍️ Mi Día & Diario (Tutor IA)" }
    ];
    tabsEl.innerHTML = tabs.map(t => `
      <button onclick="window.appActions.setMainTab('${t.id}')"
        class="px-3.5 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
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
    } else if (appState.mainTab === "vocab") {
      renderVocabPracticeView(container);
    } else if (appState.mainTab === "exams") {
      renderExamsView(container);
    } else {
      renderJournalView(container);
    }
  }

  // ---------------------------------------------------------------------------
  // Práctica Extra de Vocabulario y Frases (General + Por Cada Lección 1..60)
  // ---------------------------------------------------------------------------
  function findSentenceContainingWord(fullText, word) {
    const sentences = splitIntoSentences(fullText);
    const needle = String(word || "").toLowerCase().trim();
    const match = sentences.find(s => s.toLowerCase().includes(needle));
    return (match || sentences[0] || fullText || "").trim();
  }

  function getVocabDeckForUser(user) {
    const allDays = getAllDays();
    const state = window.syncManager.state;
    const masteredMap = (state[user] && state[user].masteredVocab) || {};
    const nextDay = getNextRecommendedDay(state, user);
    const maxUnlockedDay = Math.max(nextDay, 5);
    const isPhraseStyle = appState.vocabCardStyle === "phrases";

    const fullDeck = [];
    allDays.forEach(d => {
      const track = d[user] || {};
      const vocabList = track.vocab || [];
      const glossaryList = (track.reading && track.reading.glossary) || [];
      const readingText = (track.reading && track.reading.text) || "";

      // 1. Vocabulario clave de la lección (4 por día)
      vocabList.forEach((v, idx) => {
        const id = `${d.day}_${idx}`;
        fullDeck.push({
          id,
          day: d.day,
          phase: d.phase,
          dayTitle: d.title,
          sourceLabel: "🗂️ Vocabulario de la clase",
          term: isPhraseStyle ? v.example : v.term,
          es: isPhraseStyle ? `Frase con "${v.term}" (${v.es})` : v.es,
          example: isPhraseStyle ? `${v.term} → ${v.es}` : v.example,
          speakMain: isPhraseStyle ? v.example : v.term,
          speakSecondary: v.example,
          mastered: Boolean(masteredMap[id])
        });
      });

      // 2. Palabras/expresiones del Glosario de la Lectura de esa lección (3-4 por día)
      glossaryList.forEach((g, gIdx) => {
        const id = `${d.day}_g${gIdx}`;
        const contextSentence = findSentenceContainingWord(readingText, g.word);
        fullDeck.push({
          id,
          day: d.day,
          phase: d.phase,
          dayTitle: d.title,
          sourceLabel: "📖 Lectura de la clase",
          term: isPhraseStyle ? contextSentence : g.word,
          es: isPhraseStyle ? `Incluye "${g.word}" (${g.es})` : g.es,
          example: isPhraseStyle ? `${g.word} → ${g.es}` : contextSentence,
          speakMain: isPhraseStyle ? contextSentence : g.word,
          speakSecondary: contextSentence,
          mastered: Boolean(masteredMap[id])
        });
      });

      // 3. Si está en modo "Frases & Diálogo de la Clase", incluir también las líneas reales del diálogo del día
      if (isPhraseStyle && Array.isArray(d.dialogue)) {
        d.dialogue.forEach((line, lIdx) => {
          const id = `${d.day}_dlg${lIdx}`;
          fullDeck.push({
            id,
            day: d.day,
            phase: d.phase,
            dayTitle: d.title,
            sourceLabel: `💬 Diálogo (${line.speaker})`,
            term: line.text,
            es: `Línea ${lIdx + 1} del diálogo (${line.speaker}) — escúchala y repítela en voz alta`,
            example: `Tema del Día ${d.day}: ${d.subtitleEs}`,
            speakMain: line.text,
            speakSecondary: line.text,
            isDialoguePhrase: true,
            mastered: Boolean(masteredMap[id])
          });
        });
      }
    });

    let filtered = fullDeck.filter(item => {
      const f = String(appState.vocabFilter);
      if (f.startsWith("day_")) {
        const targetDay = Number(f.replace("day_", ""));
        return item.day === targetDay;
      }
      if (f === "upto") return item.day <= maxUnlockedDay;
      if (f === "pending") return !item.mastered;
      if (f === "mastered") return item.mastered;
      if (["1", "2", "3", "4"].includes(f)) return Number(item.phase) === Number(f);
      return true;
    });

    if (appState.vocabOrder && appState.vocabOrder.length > 0) {
      const orderMap = new Map(appState.vocabOrder.map((id, i) => [id, i]));
      filtered.sort((a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999));
    }

    return { fullDeck, filtered, masteredCount: fullDeck.filter(x => x.mastered).length, maxUnlockedDay };
  }

  function buildVocabLightningQuiz(user) {
    // El quiz siempre usa tarjetas bilingües (vocab + glosario) para preguntas claras de opción múltiple
    const prevStyle = appState.vocabCardStyle;
    appState.vocabCardStyle = "terms";
    const { filtered, fullDeck } = getVocabDeckForUser(user);
    appState.vocabCardStyle = prevStyle;

    const source = filtered.length >= 4 ? filtered : fullDeck;
    const count = Math.min(10, source.length);
    const pool = [...source].sort(() => Math.random() - 0.5).slice(0, count);

    return pool.map(target => {
      const distractors = fullDeck
        .filter(x => x.id !== target.id && x.es !== target.es)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const isEsToEn = appState.vocabDirection === "es-en";
      const optionsRaw = [target, ...distractors].sort(() => Math.random() - 0.5);
      const answerIdx = optionsRaw.findIndex(o => o.id === target.id);

      return {
        id: target.id,
        day: target.day,
        sourceLabel: target.sourceLabel,
        prompt: isEsToEn ? `¿Cómo se dice en inglés: "${target.es}"?` : `¿Qué significa "${target.term}"?`,
        audioTerm: target.term,
        example: target.example,
        options: optionsRaw.map(o => (isEsToEn ? o.term : o.es)),
        answer: answerIdx
      };
    });
  }

  function renderVocabPracticeView(container) {
    const user = appState.activeProfile;
    const isAna = user === "ana";
    const allDays = getAllDays();
    const { fullDeck, filtered, masteredCount, maxUnlockedDay } = getVocabDeckForUser(user);

    if (appState.vocabIndex >= filtered.length) appState.vocabIndex = 0;
    const card = filtered[appState.vocabIndex] || null;
    const currentFilterStr = String(appState.vocabFilter);
    const selectedLessonNum = currentFilterStr.startsWith("day_") ? Number(currentFilterStr.replace("day_", "")) : "";

    const filters = [
      { id: "upto", label: `📍 Hasta Día ${maxUnlockedDay}` },
      { id: "1", label: "Fase 1" },
      { id: "2", label: "Fase 2" },
      { id: "3", label: "Fase 3" },
      { id: "4", label: "Fase 4" },
      { id: "pending", label: "🔄 Por dominar" },
      { id: "mastered", label: `⭐ Dominadas (${masteredCount})` },
      { id: "all", label: `Todas (${fullDeck.length})` }
    ];

    const filterHtml = filters.map(f => `
      <button onclick="window.appActions.setVocabFilter('${f.id}')"
        class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
          currentFilterStr === String(f.id)
            ? (isAna ? "bg-indigo-600 text-white" : "bg-rose-600 text-white")
            : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
        }">
        ${f.label}
      </button>
    `).join("");

    const lessonOptionsHtml = allDays.map(d => {
      const done = isDayCompleted(window.syncManager.state, user, d.day);
      return `<option value="day_${d.day}" ${selectedLessonNum === d.day ? "selected" : ""}>
        ${done ? "✅ " : ""}Día ${d.day}: ${escapeHtml(d.title)}
      </option>`;
    }).join("");

    let bodyHtml = "";

    if (filtered.length === 0) {
      bodyHtml = `
        <div class="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500">
          ✨ No hay tarjetas en este filtro todavía. Elige una lección arriba o selecciona <strong>Fase 1</strong>.
        </div>
      `;
    } else if (appState.vocabMode === "flashcards" && card) {
      const useEsFront = appState.vocabDirection === "es-en" && !card.isDialoguePhrase;
      const frontText = useEsFront ? card.es : card.term;
      const frontHint = card.isDialoguePhrase
        ? `💬 ${card.sourceLabel} (escúchala y dilo en voz alta)`
        : (useEsFront ? `🇪🇸 Español · ${card.sourceLabel} (¿cómo se dice en inglés?)` : `🇬🇧 Inglés · ${card.sourceLabel}`);
      const backMain = useEsFront ? card.term : card.es;
      const mainSpeakId = regAudio(card.speakMain);
      const secSpeakId = regAudio(card.speakSecondary);

      bodyHtml = `
        <div class="max-w-2xl mx-auto space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span class="font-bold">Tarjeta ${appState.vocabIndex + 1} de ${filtered.length} · Día ${card.day} (${escapeHtml(card.dayTitle)})</span>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" onclick="window.appActions.toggleVocabDirection()"
                class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-50">
                ⇄ ${appState.vocabDirection === "en-es" ? "EN → ES" : "ES → EN"}
              </button>
              <button type="button" onclick="window.appActions.shuffleVocabDeck()"
                class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-50">
                🔀 Mezclar
              </button>
            </div>
          </div>

          <!-- Tarjeta Interactiva con las 3 velocidades visibles adentro -->
          <div onclick="window.appActions.flipVocabCard()"
            class="cursor-pointer bg-white rounded-3xl p-5 sm:p-8 border-2 ${
              card.mastered ? "border-emerald-300" : isAna ? "border-indigo-200" : "border-rose-200"
            } shadow-md hover:shadow-lg transition min-h-[260px] flex flex-col justify-between">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <span class="text-xs font-bold uppercase tracking-wide ${isAna ? "text-indigo-600" : "text-rose-600"}">${escapeHtml(frontHint)}</span>
              <div class="flex flex-wrap items-center gap-1.5" onclick="event.stopPropagation()">
                ${card.mastered ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">⭐ Dominada</span>` : ""}
                ${renderSpeedSelectorHtml()}
                <button type="button" onclick="event.stopPropagation(); window.appActions.speakReg(${mainSpeakId}, '${isAna ? "Ana" : "Fabi"}')"
                  class="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-indigo-700 text-xs font-extrabold text-white shadow-xs">
                  🔊 Escuchar
                </button>
              </div>
            </div>

            <div class="my-6 text-center">
              <h3 class="${appState.vocabCardStyle === "phrases" ? "text-lg sm:text-2xl leading-snug" : "text-2xl sm:text-3xl"} font-extrabold text-slate-900">${escapeHtml(frontText)}</h3>
              ${
                appState.vocabFlipped
                  ? `
                    <div class="mt-5 pt-5 border-t border-slate-100 space-y-2">
                      <p class="text-base sm:text-xl font-bold ${isAna ? "text-indigo-600" : "text-rose-600"}">${escapeHtml(backMain)}</p>
                      <p class="text-xs sm:text-sm text-slate-600 italic">"${escapeHtml(card.example)}"</p>
                      <button type="button" onclick="event.stopPropagation(); window.appActions.speakReg(${secSpeakId}, '${isAna ? "Ana" : "Fabi"}')"
                        class="mt-1 px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-xs font-bold text-indigo-800">
                        ▶ Escuchar oración de ejemplo (${appState.speechRate}x)
                      </button>
                    </div>
                  `
                  : `<p class="mt-4 text-xs text-slate-400 font-medium">👆 Toca la tarjeta para ver significado y contexto</p>`
              }
            </div>

            <div class="flex items-center justify-between text-[11px] text-slate-400">
              <span>Lección del Día ${card.day}</span>
              <button type="button" onclick="event.stopPropagation(); window.appActions.openDay(${card.day})" class="text-indigo-600 font-bold hover:underline">Abrir clase del Día ${card.day} →</button>
            </div>
          </div>

          <!-- Controles de Navegación y Dominio -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button onclick="window.appActions.prevVocabCard()"
              class="py-2.5 px-3 rounded-xl bg-white border border-slate-200 font-bold text-xs sm:text-sm text-slate-700 hover:bg-slate-50">
              ← Anterior
            </button>
            <button onclick="window.appActions.markCurrentVocabMastered(false)"
              class="py-2.5 px-3 rounded-xl bg-amber-50 border border-amber-200 font-bold text-xs sm:text-sm text-amber-900 hover:bg-amber-100">
              🔄 Repasar luego
            </button>
            <button onclick="window.appActions.markCurrentVocabMastered(true)"
              class="py-2.5 px-3 rounded-xl bg-emerald-600 font-extrabold text-xs sm:text-sm text-white hover:bg-emerald-700 shadow-xs">
              ⭐ ¡Ya la domino!
            </button>
            <button onclick="window.appActions.nextVocabCard()"
              class="py-2.5 px-3 rounded-xl bg-slate-900 font-bold text-xs sm:text-sm text-white hover:bg-slate-800">
              Siguiente →
            </button>
          </div>
        </div>
      `;
    } else {
      // Modo Juego Relámpago (de la clase seleccionada o del filtro activo)
      if (!appState.vocabGameQuestions || appState.vocabGameQuestions.length === 0) {
        appState.vocabGameQuestions = buildVocabLightningQuiz(user);
        appState.vocabGameAnswers = {};
      }
      const qs = appState.vocabGameQuestions;
      let answered = 0;
      let correct = 0;
      qs.forEach((q, idx) => {
        if (typeof appState.vocabGameAnswers[idx] === "number") {
          answered++;
          if (appState.vocabGameAnswers[idx] === q.answer) correct++;
        }
      });

      bodyHtml = `
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 class="font-extrabold text-slate-900 text-base">
                ⚡ Reto de Vocabulario ${selectedLessonNum ? `· Clase del Día ${selectedLessonNum}` : ""} (${qs.length} Preguntas)
              </h3>
              <p class="text-xs text-slate-500">Puntaje actual: <strong>${correct}/${qs.length}</strong> (${answered} respondidas)</p>
            </div>
            <div class="flex items-center gap-2">
              <button onclick="window.appActions.toggleVocabDirection(); window.appActions.newVocabGame();"
                class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">
                ⇄ ${appState.vocabDirection === "en-es" ? "EN → ES" : "ES → EN"}
              </button>
              <button onclick="window.appActions.newVocabGame()"
                class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">
                🎲 Nuevo Reto
              </button>
            </div>
          </div>

          <div class="space-y-3">
            ${qs.map((q, qIdx) => {
              const chosen = appState.vocabGameAnswers[qIdx];
              const hasAns = typeof chosen === "number";
              const quizAudioId = regAudio(q.audioTerm);
              return `
                <div class="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <p class="font-bold text-xs sm:text-sm text-slate-900">${qIdx + 1}. ${escapeHtml(q.prompt)}</p>
                    <button type="button" onclick="window.appActions.speakReg(${quizAudioId}, '${isAna ? "Ana" : "Fabi"}')"
                      class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-xs font-bold hover:bg-slate-100" title="Escuchar en inglés">🔊</button>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${q.options.map((opt, oIdx) => {
                      let cls = "bg-white border-slate-200 hover:bg-slate-100 text-slate-800";
                      if (hasAns) {
                        if (oIdx === q.answer) cls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                        else if (oIdx === chosen) cls = "bg-red-50 border-red-400 text-red-900";
                        else cls = "bg-slate-50 border-slate-200 text-slate-400";
                      }
                      return `
                        <button onclick="window.appActions.answerVocabGame(${qIdx}, ${oIdx}, '${q.id}')"
                          class="text-left px-3 py-2 rounded-lg border text-xs transition ${cls}">
                          ${escapeHtml(opt)}
                        </button>
                      `;
                    }).join("")}
                  </div>
                  ${hasAns ? `<p class="mt-2 text-[11px] text-slate-600 italic">Contexto (Día ${q.day}): "${escapeHtml(q.example)}"</p>` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="space-y-4">
        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="font-extrabold text-slate-900 text-sm sm:text-base">
                🗂️ Tarjetas de Palabras y Frases por Lección · ${isAna ? "Ruta Ana (B2+)" : "Ruta Fabiana (A1→A2)"}
              </h2>
              <p class="text-xs text-slate-500">Elige cualquier clase (Día 1 al 60) o fase para practicar su vocabulario, glosario de lectura y frases del diálogo.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <div class="inline-flex rounded-xl bg-slate-100 p-1">
                <button onclick="window.appActions.setVocabCardStyle('terms')"
                  class="px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${appState.vocabCardStyle === "terms" ? "bg-indigo-600 text-white" : "text-slate-600"}">
                  🔤 Palabras & Idioms
                </button>
                <button onclick="window.appActions.setVocabCardStyle('phrases')"
                  class="px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${appState.vocabCardStyle === "phrases" ? "bg-indigo-600 text-white" : "text-slate-600"}">
                  💬 Frases & Diálogo
                </button>
              </div>
              <div class="inline-flex rounded-xl bg-slate-100 p-1">
                <button onclick="window.appActions.setVocabMode('flashcards')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${appState.vocabMode === "flashcards" ? "bg-slate-900 text-white" : "text-slate-600"}">
                  🃏 Tarjetas
                </button>
                <button onclick="window.appActions.setVocabMode('quiz')"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${appState.vocabMode === "quiz" ? "bg-slate-900 text-white" : "text-slate-600"}">
                  ⚡ Juego
                </button>
              </div>
            </div>
          </div>

          <!-- Selector Directo de Lección Específica (Día 1 al 60) -->
          <div class="flex flex-col sm:flex-row sm:items-center gap-2 pt-2 border-t border-slate-100">
            <label class="text-xs font-extrabold text-slate-700 shrink-0">📘 Practicar una lección específica:</label>
            <select onchange="if(this.value) window.appActions.setVocabFilter(this.value)"
              class="flex-1 rounded-xl border ${selectedLessonNum ? "border-indigo-500 bg-indigo-50/50 font-bold text-indigo-950" : "border-slate-300 bg-white text-slate-700"} px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="upto" ${!selectedLessonNum ? "selected" : ""}>-- Selecciona aquí cualquier clase (Día 1 al Día 60) --</option>
              ${lessonOptionsHtml}
            </select>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          ${filterHtml}
        </div>

        ${bodyHtml}
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Widget Flotante de Traductor Instantáneo (Google Translate EN <-> ES)
  // ---------------------------------------------------------------------------
  function renderTranslatorWidget() {
    const el = document.getElementById("translator-widget");
    if (!el) return;

    if (!appState.translatorOpen) {
      el.innerHTML = `
        <button onmousedown="window.appActions.openTranslatorWithSelection()"
          class="fixed bottom-4 right-4 z-50 px-4 py-2.5 rounded-full bg-slate-900 hover:bg-indigo-700 text-white font-extrabold text-xs sm:text-sm shadow-xl border border-slate-700 flex items-center gap-2 transition">
          <span>🌐</span>
          <span>Traductor EN ↔ ES</span>
        </button>
      `;
      return;
    }

    const isEnToEs = appState.translatorDir === "en-es";
    const sl = isEnToEs ? "en" : "es";
    const tl = isEnToEs ? "es" : "en";
    const gTranslateLink = `https://translate.google.com/?sl=${sl}&tl=${tl}&text=${encodeURIComponent(appState.translatorInput || "")}&op=translate`;
    const englishTextToSpeak = isEnToEs ? appState.translatorInput : appState.translatorOutput;

    el.innerHTML = `
      <div class="fixed bottom-3 right-3 left-3 sm:left-auto sm:w-96 z-50 bg-white rounded-2xl shadow-2xl border border-slate-300 overflow-hidden">
        <div class="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span>🌐</span>
            <span class="font-extrabold text-xs sm:text-sm">Traductor Rápido (Google)</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button onclick="window.appActions.swapTranslatorDirection()"
              class="px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-[11px] font-bold">
              ${isEnToEs ? "🇬🇧 EN → 🇪🇸 ES ⇄" : "🇪🇸 ES → 🇬🇧 EN ⇄"}
            </button>
            <button onclick="window.appActions.closeTranslator()"
              class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold">✕</button>
          </div>
        </div>

        <div class="p-3.5 space-y-2.5">
          <textarea id="translator-input-box" rows="2"
            oninput="window.appActions.setTranslatorInput(this.value)"
            onkeydown="if(event.key==='Enter' && !event.shiftKey){ event.preventDefault(); window.appActions.runTranslation(); }"
            placeholder="${isEnToEs ? 'Escribe o subraya cualquier frase en inglés...' : 'Escribe en español para saber cómo decirlo en inglés...'}"
            class="w-full rounded-xl border border-slate-300 p-2.5 text-base sm:text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500">${escapeHtml(appState.translatorInput)}</textarea>

          <div class="flex items-center justify-between gap-2">
            <a href="${gTranslateLink}" target="_blank" rel="noopener"
              class="text-[11px] font-semibold text-slate-500 hover:text-indigo-600">
              Abrir en Google Translate ↗
            </a>
            <button onclick="window.appActions.runTranslation()"
              class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold">
              ${appState.translatorLoading ? "Traduciendo..." : "Traducir →"}
            </button>
          </div>

          <div class="bg-slate-50 rounded-xl p-2.5 border border-slate-200 min-h-[56px] flex flex-col justify-between">
            <p class="text-xs sm:text-sm text-slate-900 font-medium whitespace-pre-line">${
              appState.translatorOutput
                ? escapeHtml(appState.translatorOutput)
                : `<span class="text-slate-400 italic text-xs">Tip: Si subrayas una palabra de la lectura y tocas "🌐 Traductor", la traduce sola.</span>`
            }</p>
            ${
              englishTextToSpeak && englishTextToSpeak.trim()
                ? `
                  <div class="mt-2 pt-1.5 border-t border-slate-200/70 flex justify-end">
                    <button onclick="window.appActions.speakText(${JSON.stringify(englishTextToSpeak.trim()).replace(/"/g, '&quot;')}, 0.90)"
                      class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-slate-700">
                      🔊 Escuchar en inglés
                    </button>
                  </div>
                `
                : ""
            }
          </div>
        </div>
      </div>
    `;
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
      const hasReview = d.day % REVIEW_EVERY === 0;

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
                ${hasReview ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800">🔁 Repaso</span>` : ""}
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
    const exams = getAllExams();
    const state = window.syncManager.state;
    const exam = exams.find(e => e.id === appState.selectedExamId) || exams[0];
    if (!exam) {
      container.innerHTML = `<p class="text-slate-500">Cargando exámenes...</p>`;
      return;
    }

    const myNextDay = getNextRecommendedDay(state, appState.activeProfile);
    const buildSelectorButton = e => {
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
          <p class="font-bold text-xs sm:text-sm leading-snug mb-2">${escapeHtml(e.kind === "review" ? e.rangeLabel : e.title)}</p>
          ${
            e.kind === "review" && e.unlockDay > myNextDay && !(state[appState.activeProfile].examScores || {})[e.id]
              ? `<p class="text-[10px] mb-1.5 ${active ? "text-slate-400" : "text-slate-400"}">🔒 Recomendado al terminar la Lección ${e.unlockDay}</p>`
              : ""
          }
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
    };
    const reviewSelectorHtml = exams.filter(e => e.kind === "review").map(buildSelectorButton).join("");
    const milestoneSelectorHtml = exams.filter(e => e.kind !== "review").map(buildSelectorButton).join("");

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
              ? `<p class="mt-3 text-xs bg-white p-2.5 rounded-xl border border-slate-200 text-slate-700">💡 <strong>Explicación:</strong> ${escapeHtml(qObj.explanation)}</p>
                ${(() => {
                  const dayMatch = chosen !== qObj.answer && String(qObj.skill || "").match(/Día (\d+)/);
                  return dayMatch
                    ? `<button onclick="window.appActions.openInLessonVocab(${Number(dayMatch[1])}, '${track}')"
                        class="mt-2 px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 text-xs font-bold">
                        🃏 Repasar las tarjetas del Día ${dayMatch[1]}
                      </button>`
                    : "";
                })()}`
              : ""
          }
        </div>
      `;
    }).join("");

    const savedRecord = state[track].examScores && state[track].examScores[exam.id];

    container.innerHTML = `
      <div class="mb-5">
        <h3 class="text-xs sm:text-sm font-extrabold text-slate-800 mb-1">🔁 Repasos cada 5 lecciones (12) · con repaso desde la Lección 1</h3>
        <p class="text-[11px] text-slate-500 mb-2">Cada repaso evalúa las 5 lecciones recientes y vuelve a preguntarte palabras de lecciones anteriores para que no se olviden.</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          ${reviewSelectorHtml}
        </div>
      </div>
      <div class="mb-6">
        <h3 class="text-xs sm:text-sm font-extrabold text-slate-800 mb-2">🎓 Exámenes de Hito (5)</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          ${milestoneSelectorHtml}
        </div>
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
          <h4 class="text-xs font-extrabold uppercase tracking-wide text-amber-800 mb-1">${exam.kind === "review" ? "🎙️ Parte Oral (cada una a su ritmo)" : "🎙️ Parte Oral en Pareja (Ana + Fabi)"}</h4>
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
  // Tarjeta Visual de Feedback del Tutor IA (Gemini + Supabase Edge Function)
  // ---------------------------------------------------------------------------
  function renderAiFeedbackCard(fb, isAna = true) {
    if (!fb) return "";
    const corrections = Array.isArray(fb.corrections) ? fb.corrections : [];
    const strengths = Array.isArray(fb.strengthsEs) ? fb.strengthsEs : [];
    const upgrades = Array.isArray(fb.upgradeVocabulary) ? fb.upgradeVocabulary : [];

    return `
      <div class="mt-3 rounded-2xl border-2 ${isAna ? "border-indigo-300 bg-indigo-50/40" : "border-rose-300 bg-rose-50/40"} p-4 space-y-3.5 text-xs sm:text-sm">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80">
          <div class="flex items-center gap-2">
            <span class="text-lg">✨</span>
            <div>
              <h5 class="font-extrabold text-slate-900">Evaluación de tu Tutor IA</h5>
              <p class="text-[11px] text-slate-500">Nivel observado: <strong>${escapeHtml(fb.cefrObserved || (isAna ? "B2+" : "A1+"))}</strong></p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full font-extrabold text-xs ${isAna ? "bg-indigo-600 text-white" : "bg-rose-600 text-white"}">
            🏅 ${escapeHtml(fb.score || "Muy bien")}
          </span>
        </div>

        ${fb.encouragementEs ? `<p class="text-slate-800 font-medium leading-relaxed">${escapeHtml(fb.encouragementEs)}</p>` : ""}

        ${
          strengths.length > 0
            ? `
              <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                <p class="text-xs font-extrabold uppercase text-emerald-800 mb-1">✅ Lo que hiciste súper bien</p>
                <ul class="list-disc pl-4 space-y-1 text-xs text-emerald-950">
                  ${strengths.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
                </ul>
              </div>
            `
            : ""
        }

        <div class="bg-white border border-slate-200 rounded-xl p-3 space-y-2">
          <p class="text-xs font-extrabold uppercase text-slate-700">🔧 Correcciones y Ajustes</p>
          ${
            corrections.length === 0
              ? `<p class="text-xs text-emerald-700 font-semibold">🎉 ¡Excelente! No se detectaron errores gramaticales en tu texto.</p>`
              : corrections.map(c => `
                <div class="rounded-lg bg-slate-50 p-2.5 border border-slate-200/80 space-y-1 text-xs">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="line-through text-red-600 bg-red-50 px-1.5 py-0.5 rounded">${escapeHtml(c.original)}</span>
                    <span>→</span>
                    <span class="font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded">${escapeHtml(c.fixed)}</span>
                  </div>
                  <p class="text-slate-600">💡 ${escapeHtml(c.explanationEs)}</p>
                </div>
              `).join("")
          }
        </div>

        ${
          fb.nativeRewriteEn
            ? `
              <div class="bg-white border border-indigo-200 rounded-xl p-3.5 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <p class="text-xs font-extrabold uppercase ${isAna ? "text-indigo-700" : "text-rose-700"}">
                    🌟 Cómo lo diría un hablante nativo (${isAna ? "Nivel B2+/C1" : "Nivel A2 Natural"})
                  </p>
                  ${renderSpeedSelectorHtml()}
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                  <button type="button" onclick="window.appActions.speakText(${JSON.stringify(fb.nativeRewriteEn).replace(/"/g, '&quot;')}, null, '${isAna ? "Ana" : "Fabi"}')"
                    class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white">
                    🔊 Escuchar completo (${appState.speechRate}x)
                  </button>
                  <button type="button" onmousedown="window.appActions.captureAndSpeakSelection('${isAna ? "Ana" : "Fabi"}')"
                    class="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-xs font-bold">
                    🎯 Escuchar parte subrayada
                  </button>
                </div>
                <p class="text-xs sm:text-sm text-slate-900 italic leading-relaxed select-text">"${escapeHtml(fb.nativeRewriteEn)}"</p>
              </div>
            `
            : ""
        }

        ${
          upgrades.length > 0
            ? `
              <div class="bg-amber-50/80 border border-amber-200 rounded-xl p-3">
                <p class="text-xs font-extrabold uppercase text-amber-900 mb-1.5">🚀 Expresiones para sonar aún más natural</p>
                <div class="space-y-1.5">
                  ${upgrades.map(u => `
                    <div class="flex items-start justify-between gap-2 text-xs">
                      <div>
                        <strong class="text-slate-900">${escapeHtml(u.term)}:</strong>
                        <span class="text-slate-700">${escapeHtml(u.meaningEs)}</span>
                      </div>
                      <button onclick="window.appActions.speakText(${JSON.stringify(u.term).replace(/"/g, '&quot;')}, ${isAna ? 0.96 : 0.82})"
                        class="px-2 py-0.5 rounded bg-white border border-amber-200 text-[11px] shrink-0">🔊</button>
                    </div>
                  `).join("")}
                </div>
              </div>
            `
            : ""
        }

        ${
          fb.followUpQuestionEn
            ? `
              <div class="pt-2 border-t border-slate-200/70 flex items-center justify-between gap-2 text-xs text-slate-700">
                <span>💬 <strong>Para seguir pensando en inglés:</strong> <em>"${escapeHtml(fb.followUpQuestionEn)}"</em></span>
                <button onclick="window.appActions.speakText(${JSON.stringify(fb.followUpQuestionEn).replace(/"/g, '&quot;')}, 0.92)"
                  class="px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] shrink-0">🔊</button>
              </div>
            `
            : ""
        }
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Vista de "Escribir sobre mi día" (Tutor IA) + Diario Compartido
  // ---------------------------------------------------------------------------
  function renderJournalView(container) {
    const state = window.syncManager.state;
    const user = appState.activeProfile;
    const isAna = user === "ana";
    const allDays = getAllDays();
    const entries = [];

    allDays.forEach(d => {
      const aEntry = state.ana.completedDays && state.ana.completedDays[String(d.day)];
      const fEntry = state.fabi.completedDays && state.fabi.completedDays[String(d.day)];
      if (
        (aEntry && (aEntry.writing || aEntry.asyncMsg)) ||
        (fEntry && (fEntry.writing || fEntry.asyncMsg))
      ) {
        entries.push({
          day: d,
          anaWriting: aEntry && aEntry.writing,
          fabiWriting: fEntry && fEntry.writing,
          anaAsyncMsg: aEntry && aEntry.asyncMsg,
          fabiAsyncMsg: fEntry && fEntry.asyncMsg
        });
      }
    });

    const prompts = isAna
      ? [
          "How my workday went & a technical challenge I solved",
          "Something small I am grateful to God for today",
          "An interesting article, podcast, or conversation from this week",
          "How my English fluency feels today compared to last week"
        ]
      : [
          "Three simple things I did today",
          "A nice story or news piece I read today",
          "My favorite moment or meal today",
          "One thing I thank God for tonight"
        ];

    const myFreeEntries = (state[user] && state[user].freeJournal) || [];
    const friendUser = isAna ? "fabi" : "ana";
    const friendEntries = (state[friendUser] && state[friendUser].freeJournal) || [];

    const freeHistoryHtml = myFreeEntries.length === 0
      ? `<p class="text-xs text-slate-400 italic">Aún no has guardado textos libres sobre tu día. ¡Escribe el primero arriba!</p>`
      : myFreeEntries.map(item => `
          <div class="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h5 class="font-bold text-slate-900 text-sm">${escapeHtml(item.title || "Sobre mi día")}</h5>
              <span class="text-[11px] text-slate-500">${escapeHtml(String(item.createdAt || "").slice(0, 10))}</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-800 whitespace-pre-line">${escapeHtml(item.text)}</p>
            ${item.feedback ? renderAiFeedbackCard(item.feedback, isAna) : ""}
          </div>
        `).join("");

    const lessonEntriesHtml = entries.length === 0
      ? `
        <div class="bg-white rounded-2xl p-6 text-center border border-slate-200 text-xs sm:text-sm text-slate-500">
          Aquí también irán apareciendo las frases de cada lección (Días 1–60) y sus mensajes de Ping-Pong asíncrono.
        </div>
      `
      : entries.map(item => `
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-slate-900 text-sm sm:text-base">Día ${item.day.day}: ${escapeHtml(item.day.title)}</h4>
              <button onclick="window.appActions.openDay(${item.day.day})" class="text-xs font-bold text-indigo-600 hover:underline">Ver lección →</button>
            </div>
            ${
              (item.anaAsyncMsg || item.fabiAsyncMsg)
                ? `
                  <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-3 space-y-1.5 text-xs sm:text-sm">
                    <p class="text-[11px] font-extrabold uppercase text-amber-800">💌 Ping-Pong Asíncrono en Inglés</p>
                    ${item.anaAsyncMsg ? `<p><strong class="text-indigo-700">👩‍💻 Ana preguntó/dijo:</strong> "${escapeHtml(item.anaAsyncMsg)}"</p>` : ""}
                    ${item.fabiAsyncMsg ? `<p><strong class="text-rose-700">📰 Fabi preguntó/respondió:</strong> "${escapeHtml(item.fabiAsyncMsg)}"</p>` : ""}
                  </div>
                `
                : ""
            }
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="bg-rose-50/60 border border-rose-100 rounded-xl p-3.5">
                <p class="text-xs font-bold text-rose-700 mb-1">📰 Micro-Writing de Fabiana (A1)</p>
                <p class="text-xs sm:text-sm text-slate-800 whitespace-pre-line">${item.fabiWriting ? escapeHtml(item.fabiWriting) : "<span class='text-slate-400 italic'>Aún no llega o pendiente</span>"}</p>
              </div>
              <div class="bg-indigo-50/60 border border-indigo-100 rounded-xl p-3.5">
                <p class="text-xs font-bold text-indigo-700 mb-1">👩‍💻 Micro-Writing de Ana (B2)</p>
                <p class="text-xs sm:text-sm text-slate-800 whitespace-pre-line">${item.anaWriting ? escapeHtml(item.anaWriting) : "<span class='text-slate-400 italic'>Aún no llega o pendiente</span>"}</p>
              </div>
            </div>
          </div>
        `).join("");

    container.innerHTML = `
      <div class="space-y-6">
        <!-- 1. Editor Libre "Escribir sobre mi día" con Tutor IA -->
        <div class="bg-white rounded-3xl p-5 sm:p-6 border-2 ${isAna ? "border-indigo-200" : "border-rose-200"} shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-xs font-extrabold uppercase ${isAna ? "text-indigo-600" : "text-rose-600"}">
                ✨ Tutor IA Personalizado · ${isAna ? "Modo Ana (B2 → C1)" : "Modo Fabiana (A1 → A2)"}
              </span>
              <h2 class="text-lg sm:text-xl font-extrabold text-slate-900">✍️ Escribir sobre mi día (¿Cómo te fue hoy?)</h2>
              <p class="text-xs sm:text-sm text-slate-500">
                Cuéntale en inglés cómo estuvo tu día. El Tutor IA te dirá qué hiciste bien, corregirá tus errores en español y te mostrará cómo lo diría un nativo.
              </p>
            </div>
            <span id="free-journal-word-count" class="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
              ${countWords(appState.freeDraftText)} palabras
            </span>
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-xs font-bold text-slate-500 mr-1">💡 Ideas para hoy:</span>
            ${prompts.map(p => `
              <button onclick="window.appActions.setFreeJournalIdea(${JSON.stringify(p).replace(/"/g, '&quot;')})"
                class="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition">
                ${escapeHtml(p)}
              </button>
            `).join("")}
          </div>

          <input id="free-journal-title" type="text" value="${escapeHtml(appState.freeDraftTitle)}"
            oninput="window.appActions.updateFreeDraft('title', this.value)"
            placeholder="Título opcional (ej: A busy Wednesday / Coffee after Mass...)"
            class="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />

          <textarea id="free-journal-text" rows="5"
            oninput="window.appActions.updateFreeDraft('text', this.value); document.getElementById('free-journal-word-count').textContent = (this.value.trim() ? this.value.trim().split(/\\s+/).length : 0) + ' palabras';"
            placeholder="${isAna ? 'Write freely about your day, thoughts, work, or something you are grateful for...' : 'Write 3 to 5 simple sentences in English about your day (e.g. Today I woke up early...)'}"
            class="w-full rounded-2xl border border-slate-300 p-3.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">${escapeHtml(appState.freeDraftText)}</textarea>

          ${
            appState.freeCoachError
              ? `<div class="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">⚠️ ${escapeHtml(appState.freeCoachError)}</div>`
              : ""
          }

          <div class="flex flex-wrap items-center justify-between gap-2">
            <button onclick="window.appActions.clearFreeDraft()"
              class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold">
              🧹 Limpiar borrador
            </button>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="window.appActions.evaluateFreeDraftWithAi(true)"
                ${appState.freeCoachLoading ? "disabled" : ""}
                class="px-3.5 py-2.5 rounded-xl bg-sky-100 text-sky-900 border border-sky-300 hover:bg-sky-200 text-xs sm:text-sm font-bold transition disabled:opacity-60">
                ⚡ Corrección Rápida (1s)
              </button>
              <button type="button" id="btn-free-ai" onclick="window.appActions.evaluateFreeDraftWithAi(false)"
                ${appState.freeCoachLoading ? "disabled" : ""}
                class="px-4 py-2.5 rounded-xl ${isAna ? "bg-indigo-600 hover:bg-indigo-700" : "bg-rose-600 hover:bg-rose-700"} text-white text-xs sm:text-sm font-extrabold shadow-sm transition disabled:opacity-60">
                ${appState.freeCoachLoading ? "⏳ Analizando tu inglés..." : "✨ Tutor IA Completo"}
              </button>
              <button type="button" onclick="window.appActions.saveFreeDraftEntry()"
                class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition">
                💾 Guardar en mi Diario
              </button>
            </div>
          </div>

          <div id="free-ai-feedback-anchor">
            ${appState.freeDraftFeedback ? renderAiFeedbackCard(appState.freeDraftFeedback, isAna) : ""}
          </div>
        </div>

        <!-- 2. Historial de Textos Libres Guardados -->
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="font-extrabold text-slate-900 text-sm sm:text-base">
              📖 Mis Textos Libres Guardados (${isAna ? "Ana" : "Fabiana"}: ${myFreeEntries.length})
            </h3>
            <span class="text-xs text-slate-500">${isAna ? `Fabi lleva ${friendEntries.length} textos libres` : `Ana lleva ${friendEntries.length} textos libres`}</span>
          </div>
          <div class="space-y-3">
            ${freeHistoryHtml}
          </div>
        </div>

        <!-- 3. Frases Diarias de las 60 Lecciones y Ping-Pong -->
        <div class="space-y-3">
          <h3 class="font-extrabold text-slate-800 text-sm sm:text-base">📅 Historial de las Lecciones (Días 1–60) & Ping-Pong Asíncrono</h3>
          ${lessonEntriesHtml}
        </div>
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

    // Tarjetas de Vocabulario con botón de pronunciación seguro por ID
    const vocabHtml = (data.vocab || []).map(v => {
      const termId = regAudio(v.term);
      const exId = regAudio(v.example);
      return `
      <div class="bg-white rounded-xl p-3 border border-slate-200 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-2">
            <span class="font-bold text-slate-900 text-sm">${escapeHtml(v.term)}</span>
            <button type="button" onclick="window.appActions.speakReg(${termId}, '${isAna ? "Ana" : "Fabi"}')"
              class="px-2.5 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 shrink-0"
              title="Escuchar pronunciación a velocidad ${appState.speechRate}x">
              🔊
            </button>
          </div>
          <p class="text-xs font-medium ${isAna ? "text-indigo-600" : "text-rose-600"} mt-0.5">${escapeHtml(v.es)}</p>
        </div>
        <div class="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <p class="text-xs text-slate-600 italic">"${escapeHtml(v.example)}"</p>
          <button type="button" onclick="window.appActions.speakReg(${exId}, '${isAna ? "Ana" : "Fabi"}')"
            class="text-[11px] px-1.5 py-0.5 rounded bg-slate-50 hover:bg-slate-200 text-slate-600 shrink-0" title="Escuchar ejemplo">▶</button>
        </div>
      </div>
    `;
    }).join("");

    // Glosario de la lectura
    const glossaryHtml = (data.reading && data.reading.glossary || []).map(g => `
      <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-xs">
        <strong class="text-slate-900">${escapeHtml(g.word)}:</strong>
        <span class="text-slate-600">${escapeHtml(g.es)}</span>
      </span>
    `).join("");

    // Bloque Speaking + Estudio Individual de Grabación y Pronunciación + Buzón Asíncrono
    const friendUser = isAna ? "fabi" : "ana";
    const friendName = isAna ? "Fabi" : "Ana";
    const friendSavedDay = (state[friendUser].completedDays && state[friendUser].completedDays[String(dayObj.day)]) || {};
    const draftAsyncKey = `async_${dayObj.day}_${user}`;
    const myAsyncMsg = appState.unsavedDrafts[draftAsyncKey] !== undefined
      ? appState.unsavedDrafts[draftAsyncKey]
      : (savedDay.asyncMsg || "");
    const friendAsyncMsg = friendSavedDay.asyncMsg || "";

    const isRecThisUser = window.voiceStudio && window.voiceStudio.isRecording && window.voiceStudio.activeUser === user;
    const recAudioUrl = window.voiceStudio && window.voiceStudio.audioUrls[user];
    const recTranscript = (window.voiceStudio && window.voiceStudio.transcripts[user]) || "";

    // Detectar qué expresiones del vocabulario del día aparecieron en la transcripción hablada
    const transcriptLower = recTranscript.toLowerCase();
    const detectedVocabBadges = (data.vocab || []).map(v => {
      const cleanTerm = String(v.term || "").toLowerCase().replace(/[^a-z\s']/g, "").trim();
      const mainWords = cleanTerm.split(/\s+/).filter(w => w.length > 2);
      const hit = recTranscript && (transcriptLower.includes(cleanTerm) || (mainWords.length > 0 && mainWords.every(w => transcriptLower.includes(w))));
      return `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
        hit ? "bg-emerald-100 border-emerald-400 text-emerald-900" : "bg-slate-50 border-slate-200 text-slate-500"
      }">${hit ? "✅" : "⬜"} ${escapeHtml(v.term)}</span>`;
    }).join("");

    const voiceStudioHtml = `
      <div id="voice-studio-${user}" class="mt-3 pt-3 border-t border-slate-100 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-extrabold text-slate-800">🎙️ Práctica Oral Individual (Grábate y evalúa tu pronunciación)</span>
          <button onclick="window.appActions.toggleVoicePractice('${user}')"
            class="px-3 py-1.5 rounded-xl text-xs font-extrabold text-white transition shadow-xs ${
              isRecThisUser ? "bg-red-600 hover:bg-red-700 animate-pulse" : "bg-emerald-600 hover:bg-emerald-700"
            }">
            ${isRecThisUser ? "⏹ Detener Grabación" : "🎤 Grabar mi Respuesta en Inglés"}
          </button>
        </div>

        ${
          isRecThisUser
            ? `<p class="text-xs font-semibold text-red-600">🔴 Escuchando en inglés... Habla con tranquilidad y pulsa "Detener Grabación" al terminar.</p>`
            : ""
        }

        ${
          recAudioUrl
            ? `
              <div class="bg-slate-50 rounded-xl p-2.5 border border-slate-200">
                <p class="text-[11px] font-bold text-slate-600 mb-1">🎧 Escucha tu propia grabación:</p>
                <audio controls src="${recAudioUrl}" class="w-full h-8"></audio>
              </div>
            `
            : ""
        }

        <div id="voice-transcript-box-${user}" class="${recTranscript || isRecThisUser ? "" : "hidden"} bg-slate-50 rounded-xl p-2.5 border border-slate-200 space-y-2">
          <p class="text-[11px] font-bold text-slate-600">🗣️ Lo que el detector en inglés entendió de tu pronunciación:</p>
          <p id="voice-transcript-text-${user}" class="text-xs sm:text-sm text-slate-900 italic">${recTranscript ? `"${escapeHtml(recTranscript)}"` : "Habla en inglés para ver la transcripción en vivo..."}</p>
          <div>
            <p class="text-[11px] font-semibold text-slate-500 mb-1">Expresiones del día detectadas al hablar:</p>
            <div id="voice-vocab-hits-${user}" class="flex flex-wrap gap-1.5">${detectedVocabBadges}</div>
          </div>
        </div>
      </div>
    `;

    const savedAsyncMsg = savedDay.asyncMsg || "";
    const savedAsyncTime = savedDay.asyncMsgSentAt
      ? new Date(savedDay.asyncMsgSentAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      : "";

    const asyncBoxHtml = `
      <div class="bg-amber-50/80 rounded-xl p-3.5 border border-amber-200 space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold uppercase text-amber-900">💌 Ping-Pong Asíncrono con ${friendName}</span>
          <span class="text-[11px] text-amber-800">Cada una a su ritmo</span>
        </div>
        <div class="bg-white rounded-lg p-2.5 border border-amber-200/70 text-xs">
          <strong class="text-slate-700">💬 Lo que ${friendName} dejó en el Día ${dayObj.day}:</strong>
          <p class="mt-0.5 text-slate-800">${
            friendAsyncMsg
              ? `"${escapeHtml(friendAsyncMsg)}"`
              : `<span class="text-slate-400 italic">${friendName} aún no ha dejado mensaje en este día. ¡Déjale una pregunta en inglés para cuando llegue!</span>`
          }</p>
        </div>

        ${
          savedAsyncMsg
            ? (() => {
                const syncSt = window.syncManager.status;
                if (syncSt === "error") {
                  return `
                    <div class="bg-red-50 border border-red-300 rounded-lg p-2.5 text-xs text-red-950 flex items-start justify-between gap-2">
                      <div>
                        <span class="font-extrabold text-red-800">🔴 Guardado en este dispositivo${savedAsyncTime ? ` (${savedAsyncTime})` : ""}, pero falló el envío a la nube:</span>
                        <p class="mt-0.5 italic">"${escapeHtml(savedAsyncMsg)}"</p>
                        <p class="mt-1 text-[11px] text-red-700">${escapeHtml(window.syncManager.lastError || "Revisa tu PIN o conexión para que le llegue a " + friendName)}</p>
                      </div>
                      <span class="px-2 py-0.5 rounded-full bg-red-200 text-red-900 text-[10px] font-extrabold shrink-0">Error nube</span>
                    </div>
                  `;
                }
                if (syncSt === "synced") {
                  return `
                    <div class="bg-emerald-50 border border-emerald-300 rounded-lg p-2.5 text-xs text-emerald-950 flex items-start justify-between gap-2">
                      <div>
                        <span class="font-extrabold text-emerald-800">🟢 Tu mensaje enviado para ${friendName}${savedAsyncTime ? ` (${savedAsyncTime})` : ""}:</span>
                        <p class="mt-0.5 italic">"${escapeHtml(savedAsyncMsg)}"</p>
                      </div>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900 text-[10px] font-extrabold shrink-0">En la nube</span>
                    </div>
                  `;
                }
                return `
                  <div class="bg-amber-100/80 border border-amber-300 rounded-lg p-2.5 text-xs text-amber-950 flex items-start justify-between gap-2">
                    <div>
                      <span class="font-extrabold text-amber-900">🟡 Guardado en este navegador${savedAsyncTime ? ` (${savedAsyncTime})` : ""} (conecta tu PIN para que lo vea ${friendName}):</span>
                      <p class="mt-0.5 italic">"${escapeHtml(savedAsyncMsg)}"</p>
                    </div>
                    <span class="px-2 py-0.5 rounded-full bg-amber-200 text-amber-950 text-[10px] font-extrabold shrink-0">Solo local</span>
                  </div>
                `;
              })()
            : ""
        }

        <div class="flex flex-col sm:flex-row gap-2">
          <input id="async-msg-input-${user}" type="text" value="${escapeHtml(myAsyncMsg)}"
            oninput="window.appActions.cacheLessonDraft('${draftAsyncKey}', this.value)"
            onkeydown="if(event.key==='Enter'){ event.preventDefault(); window.appActions.saveAsyncMessage('${user}', ${dayObj.day}); }"
            placeholder="Escribe o actualiza tu mensaje en inglés para ${friendName}..."
            class="flex-1 rounded-xl border border-amber-300 bg-white px-3 py-2 text-base sm:text-xs focus:outline-none focus:ring-2 focus:ring-amber-500" />
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="btn-async-save-${user}" onclick="window.appActions.saveAsyncMessage('${user}', ${dayObj.day})"
              class="px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold transition">
              ${savedAsyncMsg ? "💾 Actualizar Mensaje" : "📨 Enviar Mensaje"}
            </button>
            <button type="button" onclick="window.appActions.shareAsyncViaWhatsApp('${user}', ${dayObj.day})"
              class="px-2.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              title="Mandar por WhatsApp o acompañar con nota de voz">
              📲 WhatsApp
            </button>
          </div>
        </div>
      </div>
    `;

    const speakingHtml = isAna
      ? `
        <div class="bg-white rounded-xl p-3.5 border border-indigo-200">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-extrabold uppercase text-indigo-700">🎙️ Reto B2+/C1 Individual de Ana (90 Segundos)</span>
            <div class="flex items-center gap-1.5">
              <span id="ana-mono-display" class="font-mono text-xs font-bold px-2 py-0.5 rounded bg-indigo-950 text-white">${formatTime(appState.monoSeconds)}</span>
              <button onclick="window.appActions.toggleMonologueTimer()" class="px-2 py-0.5 rounded bg-indigo-600 text-white text-[11px] font-bold hover:bg-indigo-700">
                ${appState.monoRunning ? "⏸" : "▶ 90s"}
              </button>
              <button onclick="window.appActions.resetMonologueTimer()" class="px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 text-[11px]">↺</button>
            </div>
          </div>
          <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${escapeHtml(data.speakingChallenge)}</p>
          ${voiceStudioHtml}
        </div>
        ${asyncBoxHtml}
      `
      : `
        <div class="bg-white rounded-xl p-3.5 border border-rose-200">
          <span class="text-xs font-extrabold uppercase text-rose-700 block mb-2">🎙️ Práctica Oral Individual de Fabi (En voz alta)</span>
          <ul class="space-y-2 text-xs sm:text-sm text-slate-800 list-disc pl-4">
            ${(data.speakingPrompts || []).map(p => `<li>${escapeHtml(p)}</li>`).join("")}
          </ul>
          ${voiceStudioHtml}
        </div>
        ${asyncBoxHtml}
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

    const draftWriteKey = `write_${dayObj.day}_${user}`;
    const currentWriting = appState.unsavedDrafts[draftWriteKey] !== undefined
      ? appState.unsavedDrafts[draftWriteKey]
      : (savedDay.writing || "");
    const isCompleted = Boolean(savedDay.completed);
    const totalQuizCount = (data.quiz || []).length;
    const sentenceModeKey = `${user}_${dayObj.day}`;
    const isSentenceMode = Boolean(appState.readingSentenceMode[sentenceModeKey]);
    const readingSentences = splitIntoSentences(data.reading.text);
    const snippetPreview = appState.lastSelectedText
      ? (appState.lastSelectedText.length > 42 ? appState.lastSelectedText.slice(0, 42) + "..." : appState.lastSelectedText)
      : "";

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

        <!-- 4 Tarjetas de Vocabulario con Audio + Botón Flotante que NO te saca de la lección -->
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h4 class="text-xs font-extrabold uppercase ${accentText}">🗂️ Vocabulario Clave del Día (toca 🔊 para escuchar a ${appState.speechRate}x)</h4>
            <button type="button" onclick="window.appActions.openInLessonVocab(${dayObj.day}, '${user}')"
              class="px-3 py-1 rounded-full text-xs font-extrabold bg-white border ${isAna ? "border-indigo-300 text-indigo-700 hover:bg-indigo-50" : "border-rose-300 text-rose-700 hover:bg-rose-50"} shadow-xs transition">
              🃏 Repasar tarjetas de esta clase (sin salir)
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${vocabHtml}
          </div>
        </div>

        <!-- Lectura Completa Integrada con Selector de Velocidad + Escuchar Fragmento Seleccionado -->
        <div class="bg-white rounded-xl p-4 border border-slate-200 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-sm font-extrabold text-slate-900">📖 Lectura: ${escapeHtml(data.reading.title)}</h4>
            ${renderSpeedSelectorHtml()}
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="window.appActions.speakReg(${regAudio(data.reading.text)}, '${isAna ? "Ana" : "Fabi"}')"
              class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">
              🔊 Escuchar lectura completa (${appState.speechRate}x)
            </button>
            <button type="button" onmousedown="window.appActions.captureAndSpeakSelection('${isAna ? "Ana" : "Fabi"}')"
              class="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 text-xs font-extrabold"
              title="Subraya cualquier palabra o frase del texto y toca aquí para escuchar solo esa parte">
              🎯 <span class="selection-btn-label">${snippetPreview ? `Escuchar: "${escapeHtml(snippetPreview)}"` : "Escuchar parte subrayada"}</span>
            </button>
            <button type="button" onclick="window.appActions.toggleReadingSentenceMode('${sentenceModeKey}')"
              class="px-2.5 py-1.5 rounded-xl border text-xs font-bold ${
                isSentenceMode ? "bg-indigo-600 text-white border-indigo-600" : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
              }">
              🔍 ${isSentenceMode ? "Ver párrafo normal" : "Tocar frase por frase"}
            </button>
            <button type="button" onclick="window.audioPlayer.stop()"
              class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold" title="Detener audio">
              ⏹
            </button>
          </div>

          ${
            isSentenceMode
              ? `
                <div class="space-y-1.5">
                  <p class="text-[11px] font-semibold text-indigo-600">👆 Toca cualquier oración para escuchar solo esa frase a velocidad ${appState.speechRate}x:</p>
                  ${readingSentences.map(sent => {
                    const cleanS = sent.trim();
                    if (!cleanS) return "";
                    return `
                      <div onclick="window.appActions.speakText(${JSON.stringify(cleanS).replace(/"/g, '&quot;')}, null, '${isAna ? "Ana" : "Fabi"}')"
                        class="p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 cursor-pointer flex items-start justify-between gap-2 text-xs sm:text-sm text-slate-800 transition">
                        <span>${escapeHtml(cleanS)}</span>
                        <span class="text-xs text-indigo-600 shrink-0">🔊</span>
                      </div>
                    `;
                  }).join("")}
                </div>
              `
              : `
                <div>
                  <p class="text-xs sm:text-sm text-slate-800 leading-relaxed select-text">${escapeHtml(data.reading.text)}</p>
                  <p class="text-[11px] text-slate-400 mt-1.5">💡 Tip: Subraya cualquier palabra o pedacito con el mouse/dedo y toca <strong>"🎯 Escuchar parte subrayada"</strong> (o usa <em>Tocar frase por frase</em>).</p>
                </div>
              `
          }

          <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
            ${glossaryHtml}
          </div>
        </div>

        <!-- Bloque de Conversación -->
        ${speakingHtml}

        <!-- Mini-Quiz Autocalificable del Día (6 preguntas, sin saltar el scroll) -->
        <div id="daily-quiz-section-${user}">
          <div class="flex items-center justify-between mb-2">
            <h4 class="text-xs font-extrabold uppercase ${accentText}">✍️ Test de la Clase (${totalQuizCount} preguntas · Autocalificable)</h4>
            <span class="text-xs font-bold text-slate-600">
              ${savedDay.quizScore !== undefined ? `Guardado: ${savedDay.quizScore}/${savedDay.quizTotal || totalQuizCount}` : `${quizCorrect}/${totalQuizCount}`}
            </span>
          </div>
          <div class="space-y-2.5">
            ${quizHtml}
          </div>
        </div>

        <!-- Micro-Writing + Tutor IA + Botón de Check Sincronizado -->
        <div class="bg-white rounded-xl p-3.5 border border-slate-200 space-y-2.5">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-extrabold uppercase ${accentText}">📝 Micro-Writing (5 min finales)</h4>
            <span id="word-count-${user}" class="text-[11px] text-slate-500">${countWords(currentWriting)} palabras</span>
          </div>
          <p class="text-xs text-slate-600">${escapeHtml(data.writingPrompt)}</p>
          <textarea id="writing-input-${user}" rows="3"
            oninput="window.appActions.cacheLessonDraft('${draftWriteKey}', this.value); document.getElementById('word-count-${user}').textContent = (this.value.trim() ? this.value.trim().split(/\\s+/).length : 0) + ' palabras'"
            placeholder="${isAna ? 'Write your 40-60 word B2+ reflection here...' : 'Write your 2-3 English sentences here...'}"
            class="w-full rounded-xl border border-slate-300 p-2.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">${escapeHtml(currentWriting)}</textarea>

          ${
            savedDay.writingSavedAt || (savedDay.writing && savedDay.updatedAt)
              ? (() => {
                  const syncSt = window.syncManager.status;
                  const timeLabel = new Date(savedDay.writingSavedAt || savedDay.updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
                  if (syncSt === "error") {
                    return `<div class="p-2.5 rounded-xl bg-red-50 border border-red-300 text-xs text-red-900 font-semibold">🔴 Guardado en este dispositivo (${timeLabel}), pero falló la nube: ${escapeHtml(window.syncManager.lastError || "revisa tu conexión/PIN")}</div>`;
                  }
                  if (syncSt === "synced") {
                    return `<div class="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold">🟢 Texto guardado y sincronizado en la nube (${timeLabel})</div>`;
                  }
                  return `<div class="p-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-semibold">🟡 Texto guardado en este navegador (${timeLabel}) · Conecta tu PIN arriba para respaldar en la nube</div>`;
                })()
              : ""
          }

          ${
            appState.lessonCoachError[`${user}_${dayObj.day}`]
              ? `<div class="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">⚠️ ${escapeHtml(appState.lessonCoachError[`${user}_${dayObj.day}`])}</div>`
              : ""
          }

          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" id="btn-save-writing-${user}" onclick="window.appActions.saveWritingOnly('${user}', ${dayObj.day})"
                class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 border border-slate-300 hover:bg-slate-200 transition">
                💾 Guardar texto
              </button>
              <button type="button" onclick="window.appActions.evaluateLessonWritingWithAi('${user}', ${dayObj.day}, true)"
                ${appState.lessonCoachLoading[`${user}_${dayObj.day}`] ? "disabled" : ""}
                class="px-3 py-2 rounded-xl text-xs font-bold bg-sky-100 text-sky-900 border border-sky-300 hover:bg-sky-200 transition disabled:opacity-60"
                title="Corrección gramatical y ortográfica inmediata en 1 segundo">
                ⚡ Corrección Rápida (1s)
              </button>
              <button type="button" id="btn-lesson-ai-${user}" onclick="window.appActions.evaluateLessonWritingWithAi('${user}', ${dayObj.day}, false)"
                ${appState.lessonCoachLoading[`${user}_${dayObj.day}`] ? "disabled" : ""}
                class="px-3 py-2 rounded-xl text-xs font-extrabold bg-violet-600 text-white hover:bg-violet-700 transition shadow-xs disabled:opacity-60">
                ${appState.lessonCoachLoading[`${user}_${dayObj.day}`] ? "⏳ Consultando Tutor IA..." : "✨ Tutor IA Completo"}
              </button>
            </div>
            <button type="button" onclick="window.appActions.toggleCompleteDay('${user}', ${dayObj.day})"
              class="px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold text-white transition shadow-sm ${
                isCompleted
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : isAna ? "bg-indigo-600 hover:bg-indigo-700" : "bg-rose-600 hover:bg-rose-700"
              }">
              ${isCompleted ? `✅ Completado por ${isAna ? "Ana" : "Fabi"} (Clic para desmarcar)` : `🎉 Marcar Día ${dayObj.day} Completado (${isAna ? "Ana" : "Fabi"})`}
            </button>
          </div>

          <div id="ai-feedback-anchor-${user}">
            ${savedDay.aiFeedback ? renderAiFeedbackCard(savedDay.aiFeedback, isAna) : ""}
          </div>
        </div>
      </div>
    `;
  }

  function renderListeningTrack2Html(dayObj) {
    const targetUser = appState.lessonViewMode === "duo" ? appState.activeProfile : appState.lessonViewMode;
    const isAna = targetUser === "ana";
    const lab = getListeningLabEntry(dayObj.day, targetUser);
    if (!lab) return "";

    const labKey = `${dayObj.day}_${targetUser}`;
    const podcastSpeakId = regAudio(lab.audioText);
    const showScript = Boolean(appState.listeningShowPodcastScript[labKey]);
    const clozeWords = Array.isArray(lab.clozeWords) ? lab.clozeWords : [];
    const distractors = Array.isArray(lab.distractors) ? lab.distractors : [];
    const picks = appState.listeningClozePicks[labKey] || [];

    // Construir texto con los 4 huecos numerados para entrenar el oído
    let clozeMarkup = escapeHtml(lab.audioText);
    clozeWords.forEach((word, slotIdx) => {
      const picked = picks[slotIdx];
      let btnHtml = "";
      if (picked) {
        const isRight = picked.toLowerCase() === word.toLowerCase();
        btnHtml = `<button type="button" onclick="window.appActions.clearListeningClozeSlot('${labKey}', ${slotIdx})"
          class="mx-0.5 px-2 py-0.5 rounded-md font-extrabold text-xs border ${
            isRight
              ? "bg-emerald-100 border-emerald-500 text-emerald-900"
              : "bg-red-100 border-red-400 text-red-900"
          }" title="Toca para quitar">${isRight ? "✅" : "❌"} ${escapeHtml(picked)}</button>`;
      } else {
        btnHtml = `<span class="mx-0.5 px-2.5 py-0.5 rounded-md bg-indigo-50 border border-dashed border-indigo-400 text-indigo-700 font-bold text-xs">[ ${slotIdx + 1} ]</span>`;
      }
      const safeWord = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`\\b${safeWord}\\b`, "i");
      clozeMarkup = clozeMarkup.replace(regex, btnHtml);
    });

    // Mezcla determinista de las fichas del banco de palabras por día
    const bankRaw = [...clozeWords, ...distractors];
    const bank = bankRaw
      .map((w, i) => ({ w, sortKey: ((dayObj.day * 31 + i * 17) % 97) }))
      .sort((a, b) => a.sortKey - b.sortKey)
      .map(x => x.w);

    const bankHtml = bank.map(w => {
      const alreadyUsed = picks.some(p => p && p.toLowerCase() === w.toLowerCase());
      return `
        <button type="button"
          ${alreadyUsed ? "disabled" : ""}
          onclick="window.appActions.pickListeningClozeWord('${labKey}', '${escapeHtml(w)}', ${clozeWords.length})"
          class="px-3 py-1 rounded-xl text-xs font-extrabold border transition ${
            alreadyUsed
              ? "bg-slate-100 border-slate-200 text-slate-400 line-through"
              : "bg-white border-indigo-300 text-indigo-900 hover:bg-indigo-50 shadow-2xs"
          }">
          ${escapeHtml(w)}
        </button>
      `;
    }).join("");

    const questionsHtml = (lab.questions || []).map((qItem, qIdx) => {
      const ansKey = `${labKey}_${qIdx}`;
      const chosen = appState.listeningQuizAnswers[ansKey];
      const hasAns = typeof chosen === "number";
      return `
        <div class="bg-white rounded-xl p-3 border border-slate-200">
          <p class="text-xs font-bold text-slate-900 mb-2">🎧 ${qIdx + 1}. ${escapeHtml(qItem.q)}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            ${qItem.options.map((opt, oIdx) => {
              let cls = "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800";
              if (hasAns) {
                if (oIdx === qItem.answer) cls = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                else if (oIdx === chosen) cls = "bg-red-50 border-red-400 text-red-900";
                else cls = "bg-slate-50 border-slate-100 text-slate-400";
              }
              return `
                <button type="button" onclick="window.appActions.answerListeningQuestion('${labKey}', ${qIdx}, ${oIdx})"
                  class="text-left px-2.5 py-1.5 rounded-lg border text-xs transition ${cls}">
                  <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${escapeHtml(opt)}
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="mt-4 pt-4 border-t-2 border-indigo-100 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-[11px] font-extrabold uppercase ${isAna ? "text-indigo-600" : "text-rose-600"}">
              🎙️ Track 2 de Listening (3–4 min) · ${isAna ? "Mini-Podcast B2+/C1 (Ana)" : "Audio-Historia A1/A2 (Fabi)"}
            </span>
            <h4 class="font-extrabold text-slate-900 text-sm sm:text-base">${escapeHtml(lab.title)}</h4>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" onclick="window.appActions.speakReg(${podcastSpeakId}, '${isAna ? "Ana" : "Fabi"}')"
              class="px-3.5 py-1.5 rounded-xl ${isAna ? "bg-indigo-600 hover:bg-indigo-700" : "bg-rose-600 hover:bg-rose-700"} text-white text-xs font-extrabold shadow-xs">
              ▶ Escuchar Mini-Podcast (${appState.speechRate}x)
            </button>
            <button type="button" onclick="window.audioPlayer.stop()"
              class="px-2.5 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold">
              ⏹
            </button>
            <button type="button" onclick="window.appActions.togglePodcastTranscript('${labKey}')"
              class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">
              ${showScript ? "🙈 Ocultar transcripción" : "👁️ Ver transcripción"}
            </button>
          </div>
        </div>

        ${
          showScript
            ? `<div class="bg-slate-50 rounded-xl p-3 border border-slate-200 text-xs sm:text-sm text-slate-800 leading-relaxed select-text">${escapeHtml(lab.audioText)}</div>`
            : ""
        }

        <!-- Ejercicio 1: Completar las 4 palabras al oído -->
        <div class="bg-indigo-50/50 rounded-xl p-3.5 border border-indigo-200/80 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <p class="text-xs font-extrabold text-indigo-950">🧩 Reto de Oído: Escucha el Mini-Podcast y toca las 4 palabras en el orden en que suenan:</p>
            <button type="button" onclick="window.appActions.resetListeningCloze('${labKey}')"
              class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-600 hover:bg-slate-50">
              ↺ Reiniciar huecos
            </button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${bankHtml}
          </div>
          <p class="text-xs sm:text-sm text-slate-800 leading-relaxed bg-white rounded-xl p-3 border border-slate-200">
            ${clozeMarkup}
          </p>
        </div>

        <!-- Ejercicio 2: Comprensión Auditiva -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          ${questionsHtml}
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Sección Dedicada de Shadowing: Escucha, Repite y Compara Palabra por Palabra
  // ---------------------------------------------------------------------------
  function getShadowingSentences(dayObj, user) {
    const isAna = user === "ana";
    const speakerName = isAna ? "Ana" : "Fabi";
    const list = [];

    // 1. Sus 3 líneas del diálogo del día
    (dayObj.dialogue || [])
      .filter(l => l.speaker === speakerName)
      .slice(0, 3)
      .forEach((l, i) => {
        list.push({ label: `Diálogo #${i + 1}`, text: l.text });
      });

    // 2. 2 oraciones clave con el vocabulario del día
    ((dayObj[user] && dayObj[user].vocab) || []).slice(0, 2).forEach((v) => {
      list.push({ label: `Expresión "${v.term}"`, text: v.example });
    });

    // 3. 1 oración destacada del Mini-Podcast o Lectura
    const lab = getListeningLabEntry(dayObj.day, user);
    const extraSource = lab ? lab.audioText : ((dayObj[user] && dayObj[user].reading && dayObj[user].reading.text) || "");
    const firstSent = splitIntoSentences(extraSource)[0];
    if (firstSent && firstSent.trim()) {
      list.push({ label: "Frase de Fluidez", text: firstSent.trim() });
    }

    return list;
  }

  function computeShadowWordDiff(targetSentence, spokenTranscript) {
    const cleanWord = (w) => String(w || "").toLowerCase().replace(/[^a-z0-9']/g, "");
    const spokenSet = new Set(
      String(spokenTranscript || "")
        .split(/\s+/)
        .map(cleanWord)
        .filter(Boolean)
    );

    const rawTokens = String(targetSentence || "").trim().split(/\s+/).filter(Boolean);
    let matchedCount = 0;
    const tokens = rawTokens.map(tok => {
      const norm = cleanWord(tok);
      const hit = norm.length > 0 && spokenSet.has(norm);
      if (hit) matchedCount++;
      return { raw: tok, hit };
    });

    const accuracy = rawTokens.length > 0 ? Math.round((matchedCount / rawTokens.length) * 100) : 0;
    return { tokens, accuracy, matchedCount, total: rawTokens.length };
  }

  function renderShadowingStudioHtml(dayObj) {
    const targetUser = appState.lessonViewMode === "duo" ? appState.activeProfile : appState.lessonViewMode;
    const isAna = targetUser === "ana";
    const sentences = getShadowingSentences(dayObj, targetUser);
    if (sentences.length === 0) return "";

    const dayUserKey = `${dayObj.day}_${targetUser}`;
    let idx = Number(appState.shadowIndex[dayUserKey]) || 0;
    if (idx >= sentences.length) idx = 0;
    const current = sentences[idx];
    const sentenceSpeakId = regAudio(current.text);

    const resultKey = `${dayUserKey}_${idx}`;
    const savedRes = appState.shadowResults[resultKey] || null;
    const isRecShadow = window.shadowStudio && window.shadowStudio.isRecording && window.shadowStudio.activeUser === resultKey;
    const liveTranscript = isRecShadow
      ? (window.shadowStudio.transcripts[resultKey] || "")
      : (savedRes ? savedRes.transcript : "");

    const diff = liveTranscript ? computeShadowWordDiff(current.text, liveTranscript) : null;

    // Cada palabra de la oración es tocable para escuchar cómo se pronuncia sola
    const interactiveWordsHtml = (diff ? diff.tokens : current.text.split(/\s+/).map(raw => ({ raw, hit: null }))).map(tok => {
      const wordAudioId = regAudio(tok.raw.replace(/[^a-zA-Z0-9'-]/g, "") || tok.raw);
      let pillCls = "bg-slate-50 border-slate-200 text-slate-900 hover:bg-indigo-50 hover:border-indigo-300";
      if (tok.hit === true) {
        pillCls = "bg-emerald-100 border-emerald-400 text-emerald-950";
      } else if (tok.hit === false) {
        pillCls = "bg-amber-100 border-amber-400 text-amber-950";
      }
      return `
        <button type="button" onclick="window.appActions.speakReg(${wordAudioId}, '${isAna ? "Ana" : "Fabi"}')"
          class="px-2 py-1 rounded-lg border text-sm sm:text-base font-bold transition ${pillCls}"
          title="Toca esta palabra para escuchar su pronunciación sola">
          ${escapeHtml(tok.raw)}
        </button>
      `;
    }).join("");

    const selectorPills = sentences.map((s, sIdx) => `
      <button type="button" onclick="window.appActions.selectShadowSentence('${dayUserKey}', ${sIdx})"
        class="px-2.5 py-1 rounded-lg text-xs font-bold transition ${
          sIdx === idx
            ? (isAna ? "bg-indigo-600 text-white shadow-xs" : "bg-rose-600 text-white shadow-xs")
            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
        }">
        #${sIdx + 1}
      </button>
    `).join("");

    return `
      <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 ${isAna ? "border-indigo-200" : "border-rose-200"} shadow-sm space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-xs font-extrabold uppercase ${isAna ? "text-indigo-600" : "text-rose-600"}">
              🗣️ Entrenador de Shadowing (Escucha, Repite e Imita el Ritmo)
            </span>
            <h3 class="font-bold text-slate-900 text-sm sm:text-base">
              Frase ${idx + 1} de ${sentences.length} · ${escapeHtml(current.label)}
            </h3>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            ${selectorPills}
          </div>
        </div>

        <!-- Oración interactiva palabra por palabra -->
        <div class="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2">
          <div class="flex flex-wrap gap-1.5 items-center">
            ${interactiveWordsHtml}
          </div>
          <p class="text-[11px] text-slate-500">
            👆 Toca cualquier palabra suelta si quieres escuchar cómo suena esa palabra sola a velocidad <strong>${appState.speechRate}x</strong>.
          </p>
        </div>

        <!-- Botones de Acción de Shadowing -->
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="window.appActions.speakReg(${sentenceSpeakId}, '${isAna ? "Ana" : "Fabi"}')"
              class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-xs">
              🔊 1. Escuchar Modelo (${appState.speechRate}x)
            </button>
            <button type="button" onclick="window.appActions.toggleShadowRecording('${dayUserKey}', ${idx}, ${sentenceSpeakId}, false, '${isAna ? "Ana" : "Fabi"}')"
              class="px-3.5 py-2 rounded-xl text-white text-xs font-extrabold shadow-xs transition ${
                isRecShadow ? "bg-red-600 hover:bg-red-700 animate-pulse" : "bg-emerald-600 hover:bg-emerald-700"
              }">
              ${isRecShadow ? "⏹ Detener y Evaluar" : "🎤 2. Repetir con mi Voz"}
            </button>
            <button type="button" onclick="window.appActions.toggleShadowRecording('${dayUserKey}', ${idx}, ${sentenceSpeakId}, true, '${isAna ? "Ana" : "Fabi"}')"
              ${isRecShadow ? "disabled" : ""}
              class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-xs disabled:opacity-50"
              title="La página lee la frase y al terminar activa tu micrófono automáticamente">
              🔁 Modo Eco (Escucha → Te graba)
            </button>
          </div>
          ${renderSpeedSelectorHtml()}
        </div>

        ${
          isRecShadow
            ? `<div class="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                🔴 Repite la frase en inglés en voz alta... <span id="shadow-live-preview">${liveTranscript ? `"${escapeHtml(liveTranscript)}"` : ""}</span>
              </div>`
            : ""
        }

        ${
          !isRecShadow && (savedRes || diff)
            ? `
              <div class="bg-slate-50 rounded-xl p-3.5 border border-slate-200 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-extrabold text-slate-800">
                    🎯 Precisión detectada: <span class="${diff && diff.accuracy >= 75 ? "text-emerald-700" : "text-amber-700"}">${diff ? diff.accuracy : 0}% (${diff ? diff.matchedCount : 0}/${diff ? diff.total : 0} palabras claras)</span>
                  </span>
                  <span class="text-[11px] text-slate-500">Verde = clara · Ámbar = tócala arriba para repetirla</span>
                </div>
                ${
                  liveTranscript
                    ? `<p class="text-xs text-slate-700">🗣️ <strong> Se escuchó:</strong> <em>"${escapeHtml(liveTranscript)}"</em></p>`
                    : `<p class="text-xs text-amber-800">No se detectó transcripción de texto (en algunos navegadores móviles solo se graba el audio), ¡escucha y compara tu grabación abajo!</p>`
                }
                ${
                  savedRes && savedRes.audioUrl
                    ? `
                      <div class="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
                        <span class="text-xs font-bold text-slate-600 shrink-0">🎧 Tu repetición grabada:</span>
                        <audio controls src="${savedRes.audioUrl}" class="w-full h-8"></audio>
                      </div>
                    `
                    : ""
                }
              </div>
            `
            : ""
        }
      </div>
    `;
  }

  function renderLessonModal(options = {}) {
    const modal = document.getElementById("lesson-modal");
    if (!modal) return;
    const d = appState.selectedDay;
    if (!d) {
      modal.classList.add("hidden");
      return;
    }

    // Preservar scroll actual y textos escritos sin guardar para que NINGÚN clic salte hacia arriba
    const prevScroller = document.getElementById("lesson-modal-scroller");
    const prevScrollTop = (!options.resetScroll && prevScroller) ? prevScroller.scrollTop : 0;
    ["ana", "fabi"].forEach(u => {
      const wInput = document.getElementById(`writing-input-${u}`);
      if (wInput) appState.unsavedDrafts[`write_${d.day}_${u}`] = wInput.value;
      const aInput = document.getElementById(`async-msg-input-${u}`);
      if (aInput) appState.unsavedDrafts[`async_${d.day}_${u}`] = aInput.value;
    });

    modal.classList.remove("hidden");

    const youglishUrl = `https://youglish.com/pronounce/${encodeURIComponent(d.mediaLinks.youglishPhrase || d.title)}/english`;
    const hasMilestoneExam = [7, 15, 30, 45, 60].includes(d.day);

    const dialogueHtml = (d.dialogue || []).map((line, idx) => {
      const isAna = line.speaker === "Ana";
      return `
        <div id="dialogue-line-${idx}"
          onclick="window.appActions.speakDialogueSingleLine(${idx})"
          class="dialogue-line cursor-pointer rounded-xl p-2.5 border border-slate-200 bg-white hover:bg-slate-50 flex items-start justify-between gap-2"
          title="Toca para escuchar SOLO esta línea a la velocidad seleccionada (${appState.speechRate}x)">
          <div class="text-xs sm:text-sm">
            <span class="font-extrabold ${isAna ? "text-indigo-700" : "text-rose-700"} mr-1.5">${escapeHtml(line.speaker)}:</span>
            <span class="text-slate-800">${escapeHtml(line.text)}</span>
          </div>
          <span class="text-xs text-slate-500 font-semibold shrink-0">🔊 ${appState.speechRate}x</span>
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
      <div id="lesson-modal-scroller" class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 overflow-y-auto p-2 sm:p-6">
        <div class="max-w-6xl mx-auto bg-slate-50 rounded-3xl shadow-2xl border border-slate-200 my-2">
          <!-- Encabezado Fijo (Sticky) de la Lección CON el Cronómetro de 30 Minutos Siempre Visible -->
          <div class="sticky top-0 z-20 rounded-t-3xl overflow-hidden shadow-md">
            <div class="bg-slate-900 text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div class="flex items-center gap-2 text-[11px] text-indigo-300 font-bold">
                  <span>DÍA ${d.day} DE 60 · FASE ${d.phase}</span>
                  ${d.isMilestone ? `<span class="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300">⭐ Hito</span>` : ""}
                </div>
                <h2 class="text-base sm:text-xl font-extrabold leading-tight">${escapeHtml(d.title)}</h2>
              </div>
              <div class="flex items-center gap-1.5">
                ${d.day > 1 ? `<button onclick="window.appActions.openDay(${d.day - 1})" class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold">← Día ${d.day - 1}</button>` : ""}
                ${d.day < 60 ? `<button onclick="window.appActions.openDay(${d.day + 1})" class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold">Día ${d.day + 1} →</button>` : ""}
                <button onclick="window.appActions.closeDay()" class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs font-extrabold">✕ Cerrar</button>
              </div>
            </div>
            <!-- Barra del Temporizador de 30m integrada dentro de la clase -->
            <div id="modal-timer-bar-content" class="bg-slate-950/95 border-t border-slate-800 px-4 sm:px-6 py-2">
              ${buildTimerBarMarkup(true)}
            </div>
          </div>

          <div class="p-4 sm:p-6 space-y-5">
            <!-- Frase Católica Inspiradora del Día -->
            <div class="bg-gradient-to-r from-amber-50 via-white to-indigo-50 rounded-2xl p-4 border border-amber-200/80 flex items-start justify-between gap-3">
              <div>
                <p class="font-serif-quote italic text-slate-900 text-xs sm:text-sm">"${escapeHtml(d.quote.en)}" — <strong>${escapeHtml(d.quote.author)}</strong></p>
                <p class="text-xs text-slate-500 mt-1">${escapeHtml(d.quote.es)}</p>
              </div>
              <button onclick="window.appActions.speakText(${JSON.stringify(d.quote.en).replace(/"/g, '&quot;')})"
                class="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold shrink-0"
                title="Escuchar a velocidad ${appState.speechRate}x">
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

            ${
              d.day % REVIEW_EVERY === 0
                ? `
                  <div class="bg-teal-600 text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
                    <div>
                      <p class="text-xs uppercase font-bold text-teal-100">🔁 Repaso de 5 lecciones</p>
                      <p class="font-extrabold text-sm sm:text-base">Al terminar esta clase, haz el Repaso ${d.day / REVIEW_EVERY}/12 (Lecciones ${d.day - REVIEW_EVERY + 1}–${d.day}${d.day > REVIEW_EVERY ? " + repaso desde la Lección 1" : ""}).</p>
                    </div>
                    <button onclick="window.appActions.jumpToExam('review-day-${d.day}')"
                      class="px-4 py-2 rounded-xl bg-white text-teal-900 font-extrabold text-xs sm:text-sm hover:bg-teal-50">
                      Ir al Repaso →
                    </button>
                  </div>
                `
                : ""
            }

            <!-- BLOQUE 1 (0-5 min): Laboratorio Completo de Listening (Track 1 Diálogo + Track 2 Mini-Podcast) -->
            <div class="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm">
              <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div>
                  <span class="text-xs font-extrabold uppercase text-indigo-600">🎧 Bloque 1 (00–05 min) · Laboratorio de Listening (2 Audios + Reto de Oído)</span>
                  <h3 class="font-bold text-slate-900 text-sm sm:text-base">Track 1: Diálogo Conversacional (escucha sin leer, repite una línea o haz Role-Play)</h3>
                </div>
                ${renderSpeedSelectorHtml()}
              </div>

              <div class="flex flex-wrap items-center gap-1.5 mb-3">
                <button type="button" onclick="window.appActions.playCurrentDialogue()"
                  class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-xs">
                  ▶ Escuchar diálogo completo (${appState.speechRate}x)
                </button>
                <button type="button" onclick="window.appActions.toggleHideDialogue()"
                  class="px-3 py-1.5 rounded-xl border text-xs font-bold ${
                    appState.listeningHideDialogue
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                  }">
                  ${appState.listeningHideDialogue ? "👁️ Mostrar texto del diálogo" : "🙈 Ocultar texto (Entrenar oído)"}
                </button>
                <button type="button" onclick="window.appActions.playSoloRolePlay('Ana')"
                  class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs"
                  title="La app lee a Fabi y te espera en las frases de Ana">
                  🎭 Role-Play (Soy Ana)
                </button>
                <button type="button" onclick="window.appActions.playSoloRolePlay('Fabi')"
                  class="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs"
                  title="La app lee a Ana y te espera en las frases de Fabi">
                  🎭 Role-Play (Soy Fabi)
                </button>
                <button type="button" onclick="window.audioPlayer.stop()"
                  class="px-2.5 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold">
                  ⏹ Detener
                </button>
              </div>

              <div id="roleplay-live-banner" class="hidden mb-3 rounded-xl px-3.5 py-2 text-xs font-extrabold"></div>

              ${
                appState.listeningHideDialogue
                  ? `<div class="rounded-xl p-4 bg-slate-100 border border-dashed border-slate-300 text-center text-xs sm:text-sm text-slate-600 mb-3">
                      👂 <strong>Modo Oído Puro activado:</strong> Dale Play arriba e intenta captar toda la conversación sin leer. Toca <em>"👁️ Mostrar texto"</em> cuando quieras comprobar.
                    </div>`
                  : `<div class="space-y-2 mb-3">${dialogueHtml}</div>`
              }

              <!-- Track 2: Mini-Podcast del Día + Reto de Completar Palabras al Oído -->
              ${renderListeningTrack2Html(d)}

              <!-- Enlaces Verificados de Video y Audio Complementario -->
              <div class="pt-3 mt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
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

            <!-- Sección Dedicada de Shadowing: Escucha y Repite -->
            ${renderShadowingStudioHtml(d)}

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

    // Restaurar exactamente la posición de scroll para que responder un quiz o botón jamás salte arriba
    const newScroller = document.getElementById("lesson-modal-scroller");
    if (newScroller && !options.resetScroll) {
      newScroller.scrollTop = prevScrollTop;
    }
  }

  // ---------------------------------------------------------------------------
  // Modal Limpio de Sincronización con Clave Secreta / PIN (Sin exponer URLs ni SQL)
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
    const err = window.syncManager.lastError;
    const status = window.syncManager.status;

    modal.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 overflow-y-auto p-3 sm:p-6 flex items-center justify-center">
        <div class="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
          <div class="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
            <div>
              <h3 class="font-extrabold text-base sm:text-lg">🔐 Sincronizar Progreso (Ana & Fabi)</h3>
              <p class="text-xs text-slate-300">Ingresa la clave compartida para conectar ambos dispositivos</p>
            </div>
            <button onclick="window.appActions.closeSyncModal()" class="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold">✕</button>
          </div>

          <div class="p-5 space-y-4 text-xs sm:text-sm">
            ${
              status === "synced"
                ? `<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold">🟢 ¡Sincronización activa! Tu avance y el de Fabi están conectados en tiempo real.</div>`
                : ""
            }
            ${
              err
                ? `<div class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800">⚠️ ${escapeHtml(err)}</div>`
                : ""
            }

            <div>
              <label class="block font-bold text-slate-800 mb-1.5">Clave secreta compartida (mín. 6 caracteres):</label>
              <input id="sync-pin-input" type="password" value="${escapeHtml(cfg.pin || "")}"
                placeholder="Escribe la clave secreta de Ana y Fabi..."
                onkeydown="if(event.key==='Enter') window.appActions.saveAndConnectSync()"
                class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base sm:text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
              <p class="text-[11px] text-slate-500 mt-1.5">
                🔒 Tu clave nunca se envía en texto plano: se cifra localmente con <strong>SHA-256 (256 bits)</strong>. Quien no conozca esta clave exacta no puede ver ni modificar su progreso.
              </p>
            </div>

            <div class="flex items-center justify-between gap-2 pt-2">
              ${
                cfg.pin
                  ? `<button onclick="window.appActions.disconnectPin()"
                      class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs">
                      Cerrar sesión en este navegador
                    </button>`
                  : `<span></span>`
              }
              <button onclick="window.appActions.saveAndConnectSync()"
                class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs sm:text-sm shadow-sm">
                🔄 Guardar y Sincronizar
              </button>
            </div>

            <!-- Respaldo Manual JSON -->
            <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>Respaldo local:</span>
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

  // ---------------------------------------------------------------------------
  // Modal de Felicitación con Papelillos al Completar una Clase
  // ---------------------------------------------------------------------------
  function renderCelebrationModal() {
    const el = document.getElementById("celebration-modal");
    if (!el) return;
    const data = appState.celebrationData;
    if (!data) {
      el.classList.add("hidden");
      return;
    }

    const isAna = data.user === "ana";
    const name = isAna ? "Ana" : "Fabi";
    const state = window.syncManager.state;
    const doneCount = countCompleted(state, data.user);
    const pct = Math.round((doneCount / 60) * 100);
    const friendUser = isAna ? "fabi" : "ana";
    const bothCompletedThisDay = isDayCompleted(state, friendUser, data.dayNum);

    const cheers = [
      "Step by step, every single day adds up to real fluency!",
      "Well done! Consistency is your biggest superpower!",
      "Amazing work today! God bless your dedication and perseverance!",
      "One more step closer to effortless English conversations!"
    ];
    const cheer = cheers[data.dayNum % cheers.length];

    el.classList.remove("hidden");
    el.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/65 backdrop-blur-xs z-[70] p-4 flex items-center justify-center">
        <div class="animate-celebration-pop max-w-md w-full bg-white rounded-3xl shadow-2xl border-2 ${isAna ? "border-indigo-300" : "border-rose-300"} overflow-hidden text-center">
          <div class="bg-gradient-to-br ${isAna ? "from-indigo-600 via-violet-600 to-purple-600" : "from-rose-600 via-pink-600 to-amber-500"} px-6 py-6 text-white">
            <div class="text-5xl mb-2">🎉✨</div>
            <p class="text-xs font-extrabold uppercase tracking-widest text-white/80">¡Clase Completada!</p>
            <h3 class="text-2xl font-extrabold mt-1">¡Felicitaciones, ${name}!</h3>
            <p class="text-xs sm:text-sm text-white/90 mt-1">Día ${data.dayNum}: ${escapeHtml(data.dayTitle)}</p>
          </div>

          <div class="p-6 space-y-4">
            <p class="text-xs sm:text-sm font-semibold text-slate-700 italic">"${cheer}"</p>

            ${
              bothCompletedThisDay
                ? `<div class="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-extrabold">👯‍♀️ ¡Qué alegría! ¡Tanto Ana como Fabi ya completaron el Día ${data.dayNum}!</div>`
                : ""
            }

            <div class="bg-slate-50 rounded-2xl p-3.5 border border-slate-200">
              <div class="flex items-center justify-between text-xs font-extrabold text-slate-700 mb-1.5">
                <span>Tu progreso total</span>
                <span class="${isAna ? "text-indigo-600" : "text-rose-600"}">${doneCount} de 60 clases (${pct}%)</span>
              </div>
              <div class="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                <div class="${isAna ? "bg-indigo-600" : "bg-rose-600"} h-full rounded-full transition-all duration-700" style="width: ${pct}%"></div>
              </div>
            </div>

            <div class="space-y-2 pt-1">
              <button onclick="window.appActions.openInLessonVocab(${data.dayNum}, '${data.user}')"
                class="w-full py-2.5 px-4 rounded-xl ${isAna ? "bg-indigo-600 hover:bg-indigo-700" : "bg-rose-600 hover:bg-rose-700"} text-white font-extrabold text-xs sm:text-sm shadow-sm transition">
                🃏 Practicar tarjetas y frases de esta clase
              </button>
              ${
                data.dayNum % REVIEW_EVERY === 0
                  ? `<button onclick="window.appActions.closeCelebration(false); window.appActions.jumpToExam('review-day-${data.dayNum}')"
                      class="w-full py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs sm:text-sm shadow-sm transition">
                      🔁 Hacer el Repaso ${data.dayNum / REVIEW_EVERY}/12 (Lecciones ${data.dayNum - REVIEW_EVERY + 1}–${data.dayNum})
                    </button>`
                  : ""
              }
              <div class="grid grid-cols-2 gap-2">
                <button onclick="window.appActions.closeCelebration(false)"
                  class="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition">
                  Quedarme aquí
                </button>
                <button onclick="window.appActions.closeCelebration(true)"
                  class="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition">
                  🏠 Ir al Mapa 60 Días
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Modal Flotante de Tarjetas de la Clase (ENCIMA de la lección sin sacarte)
  // ---------------------------------------------------------------------------
  function renderInLessonVocabModal() {
    const el = document.getElementById("inlesson-vocab-modal");
    if (!el) return;
    if (!appState.inLessonVocabDay) {
      el.classList.add("hidden");
      return;
    }

    const dayNum = Number(appState.inLessonVocabDay);
    const user = appState.inLessonVocabUser || appState.activeProfile;
    const isAna = user === "ana";

    const prevFilter = appState.vocabFilter;
    appState.vocabFilter = `day_${dayNum}`;
    const { filtered } = getVocabDeckForUser(user);
    appState.vocabFilter = prevFilter;

    if (appState.vocabIndex >= filtered.length) appState.vocabIndex = 0;
    const card = filtered[appState.vocabIndex] || null;

    let cardHtml = "";
    if (!card) {
      cardHtml = `<p class="text-center text-slate-500 py-8">No hay tarjetas para este día.</p>`;
    } else {
      const useEsFront = appState.vocabDirection === "es-en" && !card.isDialoguePhrase;
      const frontText = useEsFront ? card.es : card.term;
      const frontHint = card.isDialoguePhrase
        ? `💬 ${card.sourceLabel}`
        : (useEsFront ? `🇪🇸 Español · ${card.sourceLabel}` : `🇬🇧 Inglés · ${card.sourceLabel}`);
      const backMain = useEsFront ? card.term : card.es;
      const mainSpeakId = regAudio(card.speakMain);
      const secSpeakId = regAudio(card.speakSecondary);

      cardHtml = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-slate-600">Tarjeta ${appState.vocabIndex + 1} de ${filtered.length}</span>
            <div class="flex flex-wrap items-center gap-1.5">
              <div class="inline-flex rounded-xl bg-slate-100 p-0.5">
                <button type="button" onclick="window.appActions.setVocabCardStyle('terms')"
                  class="px-2.5 py-1 rounded-lg text-xs font-bold ${appState.vocabCardStyle === "terms" ? "bg-indigo-600 text-white" : "text-slate-600"}">
                  🔤 Palabras
                </button>
                <button type="button" onclick="window.appActions.setVocabCardStyle('phrases')"
                  class="px-2.5 py-1 rounded-lg text-xs font-bold ${appState.vocabCardStyle === "phrases" ? "bg-indigo-600 text-white" : "text-slate-600"}">
                  💬 Frases
                </button>
              </div>
              <button type="button" onclick="window.appActions.toggleVocabDirection()"
                class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-50">
                ⇄ ${appState.vocabDirection === "en-es" ? "EN → ES" : "ES → EN"}
              </button>
            </div>
          </div>

          <div onclick="window.appActions.flipVocabCard()"
            class="cursor-pointer bg-slate-50 rounded-3xl p-5 sm:p-7 border-2 ${
              card.mastered ? "border-emerald-400" : isAna ? "border-indigo-200" : "border-rose-200"
            } shadow-sm min-h-[240px] flex flex-col justify-between">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/70">
              <span class="text-xs font-bold uppercase ${isAna ? "text-indigo-700" : "text-rose-700"}">${escapeHtml(frontHint)}</span>
              <div class="flex flex-wrap items-center gap-1.5" onclick="event.stopPropagation()">
                ${renderSpeedSelectorHtml()}
                <button type="button" onclick="event.stopPropagation(); window.appActions.speakReg(${mainSpeakId}, '${isAna ? "Ana" : "Fabi"}')"
                  class="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-indigo-700 text-xs font-extrabold text-white shadow-xs">
                  🔊 Escuchar
                </button>
              </div>
            </div>

            <div class="my-5 text-center">
              <h4 class="${appState.vocabCardStyle === "phrases" ? "text-lg sm:text-xl leading-snug" : "text-2xl sm:text-3xl"} font-extrabold text-slate-900">${escapeHtml(frontText)}</h4>
              ${
                appState.vocabFlipped
                  ? `
                    <div class="mt-4 pt-4 border-t border-slate-200 space-y-2">
                      <p class="text-base sm:text-lg font-bold ${isAna ? "text-indigo-600" : "text-rose-600"}">${escapeHtml(backMain)}</p>
                      <p class="text-xs sm:text-sm text-slate-600 italic">"${escapeHtml(card.example)}"</p>
                      <button type="button" onclick="event.stopPropagation(); window.appActions.speakReg(${secSpeakId}, '${isAna ? "Ana" : "Fabi"}')"
                        class="mt-1 px-3 py-1.5 rounded-xl bg-white border border-indigo-200 hover:bg-indigo-50 text-xs font-bold text-indigo-800">
                        ▶ Escuchar ejemplo (${appState.speechRate}x)
                      </button>
                    </div>
                  `
                  : `<p class="mt-4 text-xs text-slate-400 font-medium">👆 Toca la tarjeta para ver la respuesta</p>`
              }
            </div>

            <div class="text-center text-[11px] text-slate-400">
              ${card.mastered ? "⭐ Ya marcada como dominada" : "Tu clase sigue abierta atrás y el reloj sigue corriendo"}
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button type="button" onclick="window.appActions.prevVocabCard()"
              class="py-2.5 px-3 rounded-xl bg-white border border-slate-200 font-bold text-xs sm:text-sm text-slate-700 hover:bg-slate-50">
              ← Anterior
            </button>
            <button type="button" onclick="window.appActions.markCurrentVocabMastered(false)"
              class="py-2.5 px-3 rounded-xl bg-amber-50 border border-amber-200 font-bold text-xs sm:text-sm text-amber-900 hover:bg-amber-100">
              🔄 Repasar luego
            </button>
            <button type="button" onclick="window.appActions.markCurrentVocabMastered(true)"
              class="py-2.5 px-3 rounded-xl bg-emerald-600 font-extrabold text-xs sm:text-sm text-white hover:bg-emerald-700">
              ⭐ ¡Ya la domino!
            </button>
            <button type="button" onclick="window.appActions.nextVocabCard()"
              class="py-2.5 px-3 rounded-xl bg-slate-900 font-bold text-xs sm:text-sm text-white hover:bg-slate-800">
              Siguiente →
            </button>
          </div>
        </div>
      `;
    }

    el.classList.remove("hidden");
    el.innerHTML = `
      <div class="fixed inset-0 bg-slate-950/65 backdrop-blur-xs z-[65] p-3 sm:p-6 flex items-center justify-center overflow-y-auto">
        <div class="max-w-2xl w-full bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
          <div class="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between gap-2">
            <div>
              <p class="text-[11px] font-bold uppercase text-indigo-300">Repaso rápido sin salir de tu clase</p>
              <h3 class="font-extrabold text-sm sm:text-lg">🃏 Tarjetas del Día ${dayNum}</h3>
            </div>
            <button type="button" onclick="window.appActions.closeInLessonVocab()"
              class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-xs">
              ← Volver a mi Clase (Día ${dayNum})
            </button>
          </div>
          <div class="p-5">
            ${cardHtml}
          </div>
        </div>
      </div>
    `;
  }

  function renderAll() {
    audioTextRegistry.length = 0;
    renderHeaderAndSummary();
    renderTimerBar();
    renderMainTabs();
    renderMainContent();
    renderTranslatorWidget();
    renderCelebrationModal();
    if (appState.selectedDay) {
      renderLessonModal();
    }
    renderInLessonVocabModal();
  }

  // ---------------------------------------------------------------------------
  // Acciones públicas conectadas a la UI
  // ---------------------------------------------------------------------------
  window.appActions = {
    setActiveProfile(profile) {
      appState.activeProfile = profile;
      appState.examTrack = profile;
      appState.lessonViewMode = profile;
      appState.vocabIndex = 0;
      appState.vocabFlipped = false;
      appState.vocabGameQuestions = null;
      window.syncManager.saveSyncConfig({ activeProfile: profile });
      renderAll();
    },

    // Acciones de Práctica Extra de Vocabulario y Frases por Lección
    setVocabMode(mode) {
      appState.vocabMode = mode;
      if (mode === "quiz") {
        appState.vocabGameQuestions = buildVocabLightningQuiz(appState.activeProfile);
        appState.vocabGameAnswers = {};
      }
      renderMainContent();
    },

    setVocabCardStyle(style) {
      appState.vocabCardStyle = style === "phrases" ? "phrases" : "terms";
      appState.vocabIndex = 0;
      appState.vocabFlipped = false;
      appState.vocabOrder = null;
      if (appState.inLessonVocabDay) {
        renderInLessonVocabModal();
      } else {
        renderMainContent();
      }
    },

    openInLessonVocab(dayNum, user = null) {
      window.audioPlayer.stop();
      appState.celebrationData = null;
      renderCelebrationModal();
      appState.inLessonVocabDay = Number(dayNum);
      appState.inLessonVocabUser = user || appState.activeProfile;
      appState.vocabIndex = 0;
      appState.vocabFlipped = false;
      appState.vocabOrder = null;
      renderInLessonVocabModal();
    },

    closeInLessonVocab() {
      window.audioPlayer.stop();
      appState.inLessonVocabDay = null;
      renderInLessonVocabModal();
    },

    practiceLessonCards(dayNum, user = null) {
      // Si la clase está abierta, abrir tarjetas flotantes encima sin sacarla de la lección
      if (appState.selectedDay) {
        this.openInLessonVocab(dayNum, user);
        return;
      }
      if (user && (user === "ana" || user === "fabi")) {
        appState.activeProfile = user;
        appState.examTrack = user;
      }
      appState.celebrationData = null;
      appState.mainTab = "vocab";
      appState.vocabMode = "flashcards";
      appState.vocabFilter = `day_${Number(dayNum)}`;
      appState.vocabIndex = 0;
      appState.vocabFlipped = false;
      appState.vocabOrder = null;
      appState.vocabGameQuestions = null;
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    closeCelebration(goToDashboard = false) {
      appState.celebrationData = null;
      renderCelebrationModal();
      if (goToDashboard) {
        this.closeDay();
      }
    },

    setVocabFilter(filter) {
      appState.vocabFilter = filter;
      appState.vocabIndex = 0;
      appState.vocabFlipped = false;
      appState.vocabOrder = null;
      appState.vocabGameQuestions = null;
      renderMainContent();
    },

    toggleVocabDirection() {
      appState.vocabDirection = appState.vocabDirection === "en-es" ? "es-en" : "en-es";
      appState.vocabFlipped = false;
      if (appState.inLessonVocabDay) renderInLessonVocabModal();
      else renderMainContent();
    },

    flipVocabCard() {
      appState.vocabFlipped = !appState.vocabFlipped;
      if (appState.inLessonVocabDay) renderInLessonVocabModal();
      else renderMainContent();
    },

    nextVocabCard() {
      const prevF = appState.vocabFilter;
      const u = appState.inLessonVocabDay ? (appState.inLessonVocabUser || appState.activeProfile) : appState.activeProfile;
      if (appState.inLessonVocabDay) appState.vocabFilter = `day_${appState.inLessonVocabDay}`;
      const { filtered } = getVocabDeckForUser(u);
      appState.vocabFilter = prevF;
      if (filtered.length === 0) return;
      appState.vocabIndex = (appState.vocabIndex + 1) % filtered.length;
      appState.vocabFlipped = false;
      if (appState.inLessonVocabDay) renderInLessonVocabModal();
      else renderMainContent();
    },

    prevVocabCard() {
      const prevF = appState.vocabFilter;
      const u = appState.inLessonVocabDay ? (appState.inLessonVocabUser || appState.activeProfile) : appState.activeProfile;
      if (appState.inLessonVocabDay) appState.vocabFilter = `day_${appState.inLessonVocabDay}`;
      const { filtered } = getVocabDeckForUser(u);
      appState.vocabFilter = prevF;
      if (filtered.length === 0) return;
      appState.vocabIndex = (appState.vocabIndex - 1 + filtered.length) % filtered.length;
      appState.vocabFlipped = false;
      if (appState.inLessonVocabDay) renderInLessonVocabModal();
      else renderMainContent();
    },

    shuffleVocabDeck() {
      const { filtered } = getVocabDeckForUser(appState.activeProfile);
      appState.vocabOrder = filtered.map(x => x.id).sort(() => Math.random() - 0.5);
      appState.vocabIndex = 0;
      appState.vocabFlipped = false;
      renderMainContent();
    },

    async markCurrentVocabMastered(mastered) {
      const prevF = appState.vocabFilter;
      const u = appState.inLessonVocabDay ? (appState.inLessonVocabUser || appState.activeProfile) : appState.activeProfile;
      if (appState.inLessonVocabDay) appState.vocabFilter = `day_${appState.inLessonVocabDay}`;
      const { filtered } = getVocabDeckForUser(u);
      const card = filtered[appState.vocabIndex];
      appState.vocabFilter = prevF;
      if (!card) return;
      await window.syncManager.setVocabMastered(u, card.id, mastered);
      showToast(mastered ? "⭐ ¡Tarjeta marcada como dominada!" : "🔄 Marcada para repasar luego");
      appState.vocabFlipped = false;
      if (appState.inLessonVocabDay) {
        appState.vocabIndex = (appState.vocabIndex + 1) % Math.max(1, filtered.length);
        renderInLessonVocabModal();
      } else {
        const updated = getVocabDeckForUser(u).filtered;
        appState.vocabIndex = updated.length > 0 ? (appState.vocabIndex % updated.length) : 0;
        renderMainContent();
      }
    },

    newVocabGame() {
      appState.vocabGameQuestions = buildVocabLightningQuiz(appState.activeProfile);
      appState.vocabGameAnswers = {};
      renderMainContent();
    },

    async answerVocabGame(qIdx, optIdx, vocabId) {
      const prevY = window.scrollY;
      appState.vocabGameAnswers[qIdx] = optIdx;
      const q = appState.vocabGameQuestions && appState.vocabGameQuestions[qIdx];
      if (q && optIdx === q.answer) {
        window.syncManager.setVocabMastered(appState.activeProfile, vocabId, true);
      }
      renderMainContent();
      window.scrollTo(0, prevY);
    },

    // Acciones del Traductor Rápido Flotante (Google Translate GTX + Respaldo MyMemory)
    openTranslatorWithSelection() {
      let selected = "";
      try {
        selected = (window.getSelection && window.getSelection().toString() || "").trim();
      } catch (e) {}
      appState.translatorOpen = true;
      if (selected) {
        appState.translatorInput = selected.slice(0, 500);
        appState.translatorDir = "en-es";
        renderTranslatorWidget();
        this.runTranslation();
      } else {
        renderTranslatorWidget();
      }
    },

    closeTranslator() {
      appState.translatorOpen = false;
      renderTranslatorWidget();
    },

    setTranslatorInput(val) {
      appState.translatorInput = val;
    },

    swapTranslatorDirection() {
      appState.translatorDir = appState.translatorDir === "en-es" ? "es-en" : "en-es";
      if (appState.translatorOutput) {
        appState.translatorInput = appState.translatorOutput;
        appState.translatorOutput = "";
      }
      renderTranslatorWidget();
      if (appState.translatorInput.trim()) {
        this.runTranslation();
      }
    },

    async runTranslation() {
      const box = document.getElementById("translator-input-box");
      if (box) appState.translatorInput = box.value;
      const text = (appState.translatorInput || "").trim();
      if (!text) return;

      const isEnToEs = appState.translatorDir === "en-es";
      const sl = isEnToEs ? "en" : "es";
      const tl = isEnToEs ? "es" : "en";

      appState.translatorLoading = true;
      renderTranslatorWidget();

      try {
        // 1. Motor directo de Google Translate (client=gtx)
        const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${encodeURIComponent(text)}`;
        const res = await fetch(gUrl);
        if (!res.ok) throw new Error("Fallback needed");
        const data = await res.json();
        const translated = Array.isArray(data && data[0])
          ? data[0].map(part => part[0]).join("")
          : "";
        if (!translated) throw new Error("Empty translation");
        appState.translatorOutput = translated;
      } catch (err) {
        try {
          // 2. Respaldo gratuito MyMemory API
          const mUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sl}|${tl}`;
          const mRes = await fetch(mUrl);
          const mData = await mRes.json();
          appState.translatorOutput = (mData && mData.responseData && mData.responseData.translatedText) || "No se pudo traducir automáticamente. Usa el enlace a Google Translate.";
        } catch (err2) {
          appState.translatorOutput = "Sin conexión al traductor. Toca 'Abrir en Google Translate ↗'.";
        }
      } finally {
        appState.translatorLoading = false;
        renderTranslatorWidget();
      }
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
      if (window.voiceStudio) window.voiceStudio.cleanup();
      if (window.shadowStudio) window.shadowStudio.cleanup();
      const allDays = getAllDays();
      const found = allDays.find(d => d.day === Number(dayNum));
      if (!found) return;
      appState.lessonViewMode = appState.activeProfile;
      appState.selectedDay = found;
      renderLessonModal({ resetScroll: true });
    },

    closeDay() {
      window.audioPlayer.stop();
      if (window.voiceStudio) window.voiceStudio.cleanup();
      if (window.shadowStudio) window.shadowStudio.cleanup();
      appState.inLessonVocabDay = null;
      renderInLessonVocabModal();
      appState.selectedDay = null;
      renderLessonModal();
    },

    setLessonViewMode(mode) {
      appState.lessonViewMode = mode;
      renderLessonModal();
    },

    setSpeechRate(rate) {
      appState.speechRate = Number(rate) || 0.85;
      if (appState.inLessonVocabDay) {
        renderInLessonVocabModal();
      }
      if (appState.selectedDay) {
        renderLessonModal();
      }
      if (appState.mainTab === "journal" || appState.mainTab === "vocab") {
        const y = window.scrollY;
        renderMainContent();
        window.scrollTo(0, y);
      }
    },

    speakReg(regId, speaker = "Ana") {
      const text = audioTextRegistry[Number(regId)];
      if (!text) return;
      window.audioPlayer.speakSingle(text, appState.speechRate, speaker);
    },

    speakText(text, rate = null, speaker = "Ana") {
      const effectiveRate = typeof rate === "number" ? rate : appState.speechRate;
      window.audioPlayer.speakSingle(text, effectiveRate, speaker);
    },

    // Acciones del Laboratorio de Listening (Track 1 Modo Oído + Track 2 Mini-Podcast)
    toggleHideDialogue() {
      appState.listeningHideDialogue = !appState.listeningHideDialogue;
      renderLessonModal();
    },

    togglePodcastTranscript(labKey) {
      appState.listeningShowPodcastScript[labKey] = !appState.listeningShowPodcastScript[labKey];
      renderLessonModal();
    },

    pickListeningClozeWord(labKey, word, maxSlots) {
      if (!Array.isArray(appState.listeningClozePicks[labKey])) {
        appState.listeningClozePicks[labKey] = [];
      }
      const arr = appState.listeningClozePicks[labKey];
      let targetSlot = -1;
      for (let i = 0; i < maxSlots; i++) {
        if (!arr[i]) {
          targetSlot = i;
          break;
        }
      }
      if (targetSlot === -1) {
        showToast("Ya llenaste los 4 huecos. Toca uno para cambiarlo o dale a Reiniciar.", "warn");
        return;
      }
      arr[targetSlot] = word;
      renderLessonModal();
    },

    clearListeningClozeSlot(labKey, slotIdx) {
      if (Array.isArray(appState.listeningClozePicks[labKey])) {
        appState.listeningClozePicks[labKey][slotIdx] = null;
        renderLessonModal();
      }
    },

    resetListeningCloze(labKey) {
      appState.listeningClozePicks[labKey] = [];
      renderLessonModal();
    },

    answerListeningQuestion(labKey, qIdx, optIdx) {
      appState.listeningQuizAnswers[`${labKey}_${qIdx}`] = optIdx;
      renderLessonModal();
    },

    // Acciones del Entrenador de Shadowing (Escucha, Repite y Compara)
    selectShadowSentence(dayUserKey, sIdx) {
      window.audioPlayer.stop();
      if (window.shadowStudio) window.shadowStudio.cleanup();
      appState.shadowIndex[dayUserKey] = Number(sIdx);
      renderLessonModal();
    },

    async toggleShadowRecording(dayUserKey, sIdx, sentenceSpeakId, echoFirst = false, speaker = "Ana") {
      if (!window.shadowStudio) return;
      const resultKey = `${dayUserKey}_${sIdx}`;

      if (window.shadowStudio.isRecording && window.shadowStudio.activeUser === resultKey) {
        window.shadowStudio.stop();
        return;
      }

      const beginMicCapture = async () => {
        await window.shadowStudio.start(resultKey, () => {
          if (!window.shadowStudio.isRecording) {
            appState.shadowResults[resultKey] = {
              transcript: window.shadowStudio.transcripts[resultKey] || "",
              audioUrl: window.shadowStudio.audioUrls[resultKey] || null
            };
            renderLessonModal();
            return;
          }
          const previewEl = document.getElementById("shadow-live-preview");
          if (previewEl) {
            const t = window.shadowStudio.transcripts[resultKey] || "";
            previewEl.textContent = t ? `"${t}"` : "";
          }
        });
        renderLessonModal();
      };

      if (echoFirst) {
        const sentenceText = audioTextRegistry[Number(sentenceSpeakId)];
        if (!sentenceText) return;
        showToast("🔊 Escucha la frase... al terminar el pitido, repítela en voz alta.");
        window.audioPlayer.speakSingle(sentenceText, appState.speechRate, speaker, () => {
          playGentleChime();
          setTimeout(() => beginMicCapture(), 220);
        });
      } else {
        await beginMicCapture();
      }
    },

    speakDialogueSingleLine(lineIdx) {
      if (!appState.selectedDay || !appState.selectedDay.dialogue) return;
      const line = appState.selectedDay.dialogue[lineIdx];
      if (!line) return;
      (appState.selectedDay.dialogue || []).forEach((_, idx) => {
        const row = document.getElementById(`dialogue-line-${idx}`);
        if (row) {
          row.classList.remove("your-turn");
          row.classList.toggle("playing", idx === lineIdx);
        }
      });
      window.audioPlayer.speakSingle(line.text, appState.speechRate, line.speaker);
    },

    captureAndSpeakSelection(speaker = "Ana") {
      let sel = "";
      try {
        sel = (window.getSelection && window.getSelection().toString() || "").trim();
      } catch (e) {}
      const toSpeak = sel || appState.lastSelectedText;
      if (!toSpeak) {
        alert("Primero subraya con el mouse o el dedo la palabra o frase de la lectura que quieras escuchar.");
        return;
      }
      appState.lastSelectedText = toSpeak;
      window.audioPlayer.speakSingle(toSpeak, appState.speechRate, speaker);
    },

    toggleReadingSentenceMode(key) {
      appState.readingSentenceMode[key] = !appState.readingSentenceMode[key];
      renderLessonModal();
    },

    cacheLessonDraft(draftKey, val) {
      appState.unsavedDrafts[draftKey] = val;
    },

    playCurrentDialogue(rate = null) {
      if (!appState.selectedDay) return;
      const effectiveRate = typeof rate === "number" ? rate : appState.speechRate;
      const banner = document.getElementById("roleplay-live-banner");
      if (banner) banner.classList.add("hidden");
      window.audioPlayer.playDialogue(appState.selectedDay.dialogue || [], effectiveRate, (activeIdx) => {
        (appState.selectedDay.dialogue || []).forEach((_, idx) => {
          const row = document.getElementById(`dialogue-line-${idx}`);
          if (row) {
            row.classList.remove("your-turn");
            row.classList.toggle("playing", idx === activeIdx);
          }
        });
      });
    },

    playSoloRolePlay(myRole = "Ana") {
      if (!appState.selectedDay) return;
      window.audioPlayer.playRolePlay(appState.selectedDay.dialogue || [], myRole, (activeIdx, isPlaying, mode, secondsLeft) => {
        const banner = document.getElementById("roleplay-live-banner");
        if (banner) {
          if (!isPlaying || activeIdx < 0) {
            banner.classList.add("hidden");
          } else if (mode === "your-turn") {
            banner.className = "mb-3 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-extrabold bg-emerald-100 border border-emerald-300 text-emerald-950";
            banner.textContent = `🎤 ¡TU TURNO (${myRole.toUpperCase()})! Lee la línea resaltada en verde en voz alta (${secondsLeft}s)...`;
          } else {
            const partner = myRole === "Ana" ? "Fabi" : "Ana";
            banner.className = "mb-3 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold bg-indigo-50 border border-indigo-200 text-indigo-900";
            banner.textContent = `🔊 Escuchando la línea de ${partner}... prepárate para responder.`;
          }
        }

        (appState.selectedDay.dialogue || []).forEach((_, idx) => {
          const row = document.getElementById(`dialogue-line-${idx}`);
          if (row) {
            row.classList.toggle("playing", idx === activeIdx && mode !== "your-turn");
            row.classList.toggle("your-turn", idx === activeIdx && mode === "your-turn");
          }
        });
      });
    },

    async toggleVoicePractice(user) {
      if (!window.voiceStudio) return;
      if (window.voiceStudio.isRecording && window.voiceStudio.activeUser === user) {
        window.voiceStudio.stop();
        setTimeout(() => renderLessonModal(), 250);
        return;
      }

      await window.voiceStudio.start(user, () => {
        // Si terminó de grabar, re-renderizar para mostrar el reproductor <audio>
        if (!window.voiceStudio.isRecording) {
          renderLessonModal();
          return;
        }
        // Mientras graba, actualizar el texto en vivo sin destruir el foco del modal
        const box = document.getElementById(`voice-transcript-box-${user}`);
        const txt = document.getElementById(`voice-transcript-text-${user}`);
        const hitsEl = document.getElementById(`voice-vocab-hits-${user}`);
        const recTranscript = window.voiceStudio.transcripts[user] || "";
        if (box) box.classList.remove("hidden");
        if (txt) txt.textContent = recTranscript ? `"${recTranscript}"` : "Escuchando en inglés... habla al micrófono.";
        if (hitsEl && appState.selectedDay) {
          const tLower = recTranscript.toLowerCase();
          const vocab = (appState.selectedDay[user] && appState.selectedDay[user].vocab) || [];
          hitsEl.innerHTML = vocab.map(v => {
            const cleanTerm = String(v.term || "").toLowerCase().replace(/[^a-z\s']/g, "").trim();
            const mainWords = cleanTerm.split(/\s+/).filter(w => w.length > 2);
            const hit = recTranscript && (tLower.includes(cleanTerm) || (mainWords.length > 0 && mainWords.every(w => tLower.includes(w))));
            return `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
              hit ? "bg-emerald-100 border-emerald-400 text-emerald-900" : "bg-slate-50 border-slate-200 text-slate-500"
            }">${hit ? "✅" : "⬜"} ${escapeHtml(v.term)}</span>`;
          }).join("");
        } else {
          renderLessonModal();
        }
      });
      renderLessonModal();
    },

    async saveAsyncMessage(user, dayNum) {
      const input = document.getElementById(`async-msg-input-${user}`);
      const asyncMsg = input ? input.value.trim() : "";
      const friendName = user === "ana" ? "Fabi" : "Ana";
      if (!asyncMsg) {
        showToast(`⚠️ Escribe primero tu mensaje en inglés para ${friendName}.`, "warn");
        return;
      }
      const btn = document.getElementById(`btn-async-save-${user}`);
      if (btn) btn.textContent = "⏳ Enviando...";

      delete appState.unsavedDrafts[`async_${dayNum}_${user}`];
      await window.syncManager.saveDayProgress(user, dayNum, {
        asyncMsg,
        asyncMsgSentAt: new Date().toISOString()
      });
      renderLessonModal();
      if (window.syncManager.status === "error") {
        showToast(`❌ Mensaje guardado aquí, pero falló la nube: ${window.syncManager.lastError || "revisa tu PIN"}`, "error");
      } else if (window.syncManager.status === "synced") {
        showToast(`✅ ¡Mensaje enviado y sincronizado para ${friendName}!`);
      } else {
        showToast(`💾 Mensaje guardado en este navegador (conecta tu PIN para que lo reciba ${friendName}).`, "warn");
      }
    },

    async shareAsyncViaWhatsApp(user, dayNum) {
      const input = document.getElementById(`async-msg-input-${user}`);
      const asyncMsg = input ? input.value.trim() : "";
      if (asyncMsg) {
        await window.syncManager.saveDayProgress(user, dayNum, { asyncMsg });
      }
      const sender = user === "ana" ? "Ana" : "Fabi";
      const receiver = user === "ana" ? "Fabi" : "Ana";
      const dayTitle = appState.selectedDay ? appState.selectedDay.title : `Day ${dayNum}`;
      const msg = asyncMsg
        ? `Hi ${receiver}! 🇬🇧✨ Just finished Day ${dayNum} (${dayTitle}). Here's my English question/message for you:\n\n"${asyncMsg}"`
        : `Hi ${receiver}! 🇬🇧✨ I just finished Day ${dayNum} (${dayTitle}) on our English app! Sending you a quick voice note in English 🎙️`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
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
      if (!writing) {
        showToast("⚠️ Escribe primero tu texto antes de guardar.", "warn");
        return;
      }
      const btn = document.getElementById(`btn-save-writing-${user}`);
      if (btn) btn.textContent = "⏳ Guardando...";

      delete appState.unsavedDrafts[`write_${dayNum}_${user}`];
      await window.syncManager.saveDayProgress(user, dayNum, {
        writing,
        writingSavedAt: new Date().toISOString()
      });
      renderLessonModal();

      if (window.syncManager.status === "error") {
        showToast(`❌ Guardado en tu navegador, pero falló la nube: ${window.syncManager.lastError || "revisa tu PIN"}`, "error");
      } else if (window.syncManager.status === "synced") {
        showToast("✅ ¡Texto guardado y sincronizado en la nube!");
      } else {
        showToast("💾 Texto guardado en este navegador (conecta tu PIN para sincronizar).", "warn");
      }
    },

    async evaluateLessonWritingWithAi(user, dayNum, instantOnly = false) {
      const input = document.getElementById(`writing-input-${user}`);
      const writing = input ? input.value.trim() : "";
      const key = `${user}_${dayNum}`;
      if (!writing || writing.length < 8) {
        appState.lessonCoachError[key] = "Escribe primero tus frases en inglés antes de pedir revisión.";
        renderLessonModal();
        return;
      }

      appState.unsavedDrafts[`write_${dayNum}_${user}`] = writing;
      appState.lessonCoachLoading[key] = true;
      appState.lessonCoachError[key] = "";
      renderLessonModal();

      let elapsed = 0;
      const tickId = setInterval(() => {
        elapsed++;
        const btn = document.getElementById(`btn-lesson-ai-${user}`);
        if (btn) btn.textContent = instantOnly ? `⚡ Revisando...` : `⏳ Consultando Tutor IA... (${elapsed}s)`;
      }, 1000);

      try {
        const dayObj = getAllDays().find(d => d.day === Number(dayNum));
        const context = dayObj
          ? `Day ${dayNum} (${dayObj.title}) - Prompt: ${dayObj[user].writingPrompt}`
          : `Day ${dayNum} micro-writing`;
        const feedback = await window.syncManager.callWritingCoach(user, writing, context, instantOnly);
        clearInterval(tickId);

        delete appState.unsavedDrafts[`write_${dayNum}_${user}`];
        appState.lessonCoachLoading[key] = false;
        window.syncManager.saveDayProgress(user, dayNum, { writing, aiFeedback: feedback });
        renderLessonModal();
        showToast("✅ ¡Revisión lista! Mira el resultado abajo.");

        setTimeout(() => {
          const anchor = document.getElementById(`ai-feedback-anchor-${user}`);
          if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 60);
      } catch (err) {
        clearInterval(tickId);
        appState.lessonCoachError[key] = err.message || "No se pudo conectar con el Tutor IA.";
        appState.lessonCoachLoading[key] = false;
        renderLessonModal();
      }
    },

    // Acciones del Diario Libre "Escribir sobre mi día" + Tutor IA
    updateFreeDraft(field, val) {
      if (field === "title") appState.freeDraftTitle = val;
      if (field === "text") appState.freeDraftText = val;
    },

    setFreeJournalIdea(ideaTitle) {
      appState.freeDraftTitle = ideaTitle;
      renderMainContent();
    },

    clearFreeDraft() {
      appState.freeDraftTitle = "";
      appState.freeDraftText = "";
      appState.freeDraftFeedback = null;
      appState.freeCoachError = "";
      renderMainContent();
    },

    async evaluateFreeDraftWithAi(instantOnly = false) {
      const titleEl = document.getElementById("free-journal-title");
      const textEl = document.getElementById("free-journal-text");
      if (titleEl) appState.freeDraftTitle = titleEl.value;
      if (textEl) appState.freeDraftText = textEl.value;

      const text = (appState.freeDraftText || "").trim();
      if (text.length < 8) {
        appState.freeCoachError = "Escribe al menos una oración en inglés sobre tu día para que el Tutor IA la revise.";
        renderMainContent();
        return;
      }

      const prevY = window.scrollY;
      appState.freeCoachLoading = true;
      appState.freeCoachError = "";
      renderMainContent();
      window.scrollTo(0, prevY);

      let elapsed = 0;
      const tickId = setInterval(() => {
        elapsed++;
        const btn = document.getElementById("btn-free-ai");
        if (btn) btn.textContent = instantOnly ? "⚡ Revisando..." : `⏳ Analizando tu inglés... (${elapsed}s)`;
      }, 1000);

      try {
        const context = appState.freeDraftTitle
          ? `Personal diary entry titled: "${appState.freeDraftTitle}"`
          : "Personal diary entry about how my day went";
        const fb = await window.syncManager.callWritingCoach(appState.activeProfile, text, context, instantOnly);
        clearInterval(tickId);
        appState.freeDraftFeedback = fb;
        appState.freeCoachLoading = false;
        const curY = window.scrollY;
        renderMainContent();
        window.scrollTo(0, curY);
        showToast("✅ ¡Tu evaluación está lista!");
        setTimeout(() => {
          const anchor = document.getElementById("free-ai-feedback-anchor");
          if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 60);
      } catch (err) {
        clearInterval(tickId);
        appState.freeCoachError = err.message || "No se pudo conectar con el Tutor IA.";
        appState.freeCoachLoading = false;
        const curY = window.scrollY;
        renderMainContent();
        window.scrollTo(0, curY);
      }
    },

    async saveFreeDraftEntry() {
      const titleEl = document.getElementById("free-journal-title");
      const textEl = document.getElementById("free-journal-text");
      if (titleEl) appState.freeDraftTitle = titleEl.value;
      if (textEl) appState.freeDraftText = textEl.value;

      const text = (appState.freeDraftText || "").trim();
      if (!text) {
        appState.freeCoachError = "Escribe tu texto antes de guardarlo en el diario.";
        renderMainContent();
        return;
      }

      await window.syncManager.saveFreeJournalEntry(appState.activeProfile, {
        title: (appState.freeDraftTitle || "").trim() || "How my day went",
        text,
        feedback: appState.freeDraftFeedback
      });

      appState.freeDraftTitle = "";
      appState.freeDraftText = "";
      appState.freeDraftFeedback = null;
      appState.freeCoachError = "";
      renderMainContent();
      if (window.syncManager.status === "error") {
        showToast(`❌ Entrada guardada en tu navegador, pero falló la nube: ${window.syncManager.lastError || "revisa tu PIN"}`, "error");
      } else if (window.syncManager.status === "synced") {
        showToast("✅ ¡Entrada guardada y sincronizada en tu Diario!");
      } else {
        showToast("💾 Entrada guardada en este navegador (conecta tu PIN para sincronizar).", "warn");
      }
    },

    async toggleCompleteDay(user, dayNum) {
      const input = document.getElementById(`writing-input-${user}`);
      const writing = input ? input.value.trim() : undefined;
      const currentlyDone = isDayCompleted(window.syncManager.state, user, dayNum);
      const markingCompletedNow = !currentlyDone;
      const patch = { completed: markingCompletedNow };
      if (writing !== undefined) {
        patch.writing = writing;
        delete appState.unsavedDrafts[`write_${dayNum}_${user}`];
      }

      if (markingCompletedNow) {
        const dayObj = getAllDays().find(d => d.day === Number(dayNum));
        appState.celebrationData = {
          user,
          dayNum: Number(dayNum),
          dayTitle: dayObj ? dayObj.title : `Day ${dayNum}`
        };
        launchConfettiBurst();
        playVictoryFanfare();
      }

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
      const prevY = window.scrollY;
      appState.examAnswers[`${examId}_${track}_${qIdx}`] = optIdx;
      renderMainContent();
      window.scrollTo(0, prevY);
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

    // Cronómetro de 30m por Reloj Real (Date.now()) — inmune a cambios de pestaña o enlaces externos
    selectTimerBlock(idx) {
      if (appState.timerRunning) {
        syncTimerFromWallClock();
      }
      appState.timerBlockIndex = idx;
      appState.timerRemaining = SESSION_BLOCKS[idx].seconds;
      if (appState.timerRunning) {
        appState.timerStartedAtMs = Date.now();
        appState.timerRemAtStart = appState.timerRemaining;
        appState.timerElapsedAtStart = appState.timerElapsedTotal;
      }
      saveTimerSnapshot();
      renderTimerBar();
    },

    toggleTimer() {
      if (appState.timerRunning) {
        syncTimerFromWallClock();
        clearInterval(appState.timerInterval);
        appState.timerInterval = null;
        appState.timerRunning = false;
        appState.timerStartedAtMs = null;
        saveTimerSnapshot();
      } else {
        appState.timerRunning = true;
        appState.timerStartedAtMs = Date.now();
        appState.timerRemAtStart = appState.timerRemaining;
        appState.timerElapsedAtStart = appState.timerElapsedTotal;
        saveTimerSnapshot();
        startTimerIntervalLoop();
      }
      renderTimerBar();
    },

    resetTimer() {
      if (appState.timerRunning) {
        syncTimerFromWallClock();
      }
      clearInterval(appState.timerInterval);
      appState.timerInterval = null;
      appState.timerRunning = false;
      appState.timerStartedAtMs = null;
      appState.timerRemaining = SESSION_BLOCKS[appState.timerBlockIndex].seconds;
      saveTimerSnapshot();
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

    async saveAndConnectSync() {
      const pinEl = document.getElementById("sync-pin-input");
      const pin = pinEl ? pinEl.value.trim() : "";
      if (pin.length < 6) {
        window.syncManager.lastError = "Por seguridad, usa una clave secreta de al menos 6 caracteres (ej: anafabi2026).";
        renderSyncModal(true);
        return;
      }

      const supabaseUrl = (window.APP_CONFIG && window.APP_CONFIG.supabaseUrl) || window.syncManager.syncConfig.supabaseUrl;
      const supabaseKey = (window.APP_CONFIG && window.APP_CONFIG.supabaseAnonKey) || window.syncManager.syncConfig.supabaseKey;

      window.syncManager.saveSyncConfig({
        provider: "supabase",
        supabaseUrl,
        supabaseKey,
        pin
      });
      const ok = await window.syncManager.connectCloud();
      renderSyncModal(true);
      renderHeaderAndSummary();
      if (ok) {
        setTimeout(() => renderSyncModal(false), 900);
      }
    },

    disconnectPin() {
      window.syncManager.disconnectStreams();
      window.syncManager.saveSyncConfig({ pin: "" });
      window.syncManager.status = "local";
      window.syncManager.lastError = "";
      renderSyncModal(false);
      renderHeaderAndSummary();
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
    appState.lessonViewMode = appState.activeProfile;
    appState.speechRate = appState.activeProfile === "fabi" ? 0.85 : 1.0;

    // Restaurar cronómetro exacto del día y resincronizar cada vez que regrese de una página externa
    loadTimerSnapshot();
    const resyncOnReturn = () => {
      if (appState.timerRunning) {
        syncTimerFromWallClock();
        renderTimerBar();
      }
    };
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) resyncOnReturn();
    });
    window.addEventListener("focus", resyncOnReturn);

    // Recordar en vivo cualquier texto subrayado en lecturas para poder escuchar solo ese fragmento
    document.addEventListener("selectionchange", () => {
      try {
        const sel = (window.getSelection && window.getSelection().toString() || "").trim();
        if (sel && sel.length >= 2) {
          appState.lastSelectedText = sel.slice(0, 600);
          const preview = appState.lastSelectedText.length > 40
            ? appState.lastSelectedText.slice(0, 40) + "..."
            : appState.lastSelectedText;
          document.querySelectorAll(".selection-btn-label").forEach(el => {
            el.textContent = `Escuchar: "${preview}"`;
          });
        }
      } catch (e) {}
    });

    window.syncManager.onUpdate(() => {
      renderHeaderAndSummary();
      const prevY = window.scrollY;
      renderMainContent();
      window.scrollTo(0, prevY);
    });

    renderAll();
    window.syncManager.init();
  });
})();
