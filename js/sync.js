// Motor de Sincronización en Tiempo Real con PIN (Firebase RTDB / Supabase + LocalStorage)
// Diseñado para GitHub Pages (100% gratuito, sin servidor propio, seguro por hash SHA-256 del PIN).

(function () {
  const STORAGE_KEY_STATE = "anafabi_english_state_v1";
  const STORAGE_KEY_SYNC = "anafabi_english_sync_cfg_v1";

  function createEmptyUserProgress() {
    return {
      completedDays: {},   // { "1": { completedAt: ISO, writing: "...", quizScore: 3, quizTotal: 3 } }
      examScores: {},      // { "exam-day-7": { score: 8, total: 8, completedAt: ISO } }
      lastActiveAt: null
    };
  }

  function createDefaultState() {
    return {
      startDate: new Date().toISOString().slice(0, 10),
      ana: createEmptyUserProgress(),
      fabi: createEmptyUserProgress(),
      sharedNotes: {},     // { "1": "Nota o reflexión compartida" }
      updatedAt: new Date().toISOString()
    };
  }

  // Convierte el PIN secreto en un identificador hash SHA-256 para que nadie pueda adivinar la sala
  async function hashPinToRoomId(pin) {
    const normalized = ("anafabi-60days-v1::" + String(pin).trim().toLowerCase());
    if (window.crypto && window.crypto.subtle) {
      const msgBuffer = new TextEncoder().encode(normalized);
      const hashBuffer = await window.crypto.subtle.digest("SHA-256", msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return "room_" + hashArray.map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
    }
    // Fallback simple si se abre en contexto no-HTTPS local sin subtle crypto
    let hash = 0;
    for (let i = 0; i < normalized.length; i++) {
      hash = ((hash << 5) - hash) + normalized.charCodeAt(i);
      hash |= 0;
    }
    return "room_fallback_" + Math.abs(hash).toString(16);
  }

  // Fusión inteligente sin pérdida de progreso: si Ana marca su check y Fabi el suyo al mismo tiempo, ambos se conservan
  function mergeStates(local, remote) {
    if (!remote) return local;
    if (!local) return remote;

    const merged = createDefaultState();
    merged.startDate = remote.startDate || local.startDate || merged.startDate;

    ["ana", "fabi"].forEach(user => {
      const lUser = (local && local[user]) || createEmptyUserProgress();
      const rUser = (remote && remote[user]) || createEmptyUserProgress();

      const allDays = new Set([
        ...Object.keys(lUser.completedDays || {}),
        ...Object.keys(rUser.completedDays || {})
      ]);

      allDays.forEach(day => {
        const lDay = lUser.completedDays && lUser.completedDays[day];
        const rDay = rUser.completedDays && rUser.completedDays[day];
        if (lDay && rDay) {
          const lTime = new Date(lDay.updatedAt || lDay.completedAt || 0).getTime();
          const rTime = new Date(rDay.updatedAt || rDay.completedAt || 0).getTime();
          merged[user].completedDays[day] = rTime >= lTime ? { ...lDay, ...rDay } : { ...rDay, ...lDay };
        } else {
          merged[user].completedDays[day] = rDay || lDay;
        }
      });

      const allExams = new Set([
        ...Object.keys(lUser.examScores || {}),
        ...Object.keys(rUser.examScores || {})
      ]);
      allExams.forEach(examId => {
        const lEx = lUser.examScores && lUser.examScores[examId];
        const rEx = rUser.examScores && rUser.examScores[examId];
        if (lEx && rEx) {
          merged[user].examScores[examId] = (rEx.score >= lEx.score) ? rEx : lEx;
        } else {
          merged[user].examScores[examId] = rEx || lEx;
        }
      });

      merged[user].lastActiveAt =
        (rUser.lastActiveAt || "") > (lUser.lastActiveAt || "") ? rUser.lastActiveAt : lUser.lastActiveAt;
    });

    merged.sharedNotes = { ...(local.sharedNotes || {}), ...(remote.sharedNotes || {}) };
    merged.updatedAt = new Date().toISOString();
    return merged;
  }

  class SyncManager {
    constructor() {
      this.state = this.loadLocalState();
      this.syncConfig = this.loadSyncConfig();
      this.roomId = null;
      this.eventSource = null;
      this.pollTimer = null;
      this.status = "local"; // "local" | "connecting" | "synced" | "error"
      this.lastError = "";
      this.listeners = [];
    }

    onUpdate(cb) {
      this.listeners.push(cb);
    }

    notify() {
      this.listeners.forEach(cb => cb(this.state, this.status, this.lastError));
    }

    loadLocalState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_STATE);
        if (raw) {
          return mergeStates(createDefaultState(), JSON.parse(raw));
        }
      } catch (e) {
        console.warn("Error loading local state:", e);
      }
      return createDefaultState();
    }

    saveLocalState() {
      try {
        localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(this.state));
      } catch (e) {
        console.warn("Error saving local state:", e);
      }
    }

    loadSyncConfig() {
      const defaults = {
        provider: "none", // "firebase" | "supabase" | "none"
        firebaseUrl: (window.APP_CONFIG && window.APP_CONFIG.firebaseDatabaseUrl) || "",
        supabaseUrl: (window.APP_CONFIG && window.APP_CONFIG.supabaseUrl) || "",
        supabaseKey: (window.APP_CONFIG && window.APP_CONFIG.supabaseAnonKey) || "",
        pin: "",
        activeProfile: "ana" // "ana" | "fabi"
      };

      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_SYNC) || "{}");
        const merged = { ...defaults, ...saved };
        // Si config.js trae URL fija y no había nada guardado, úsala automáticamente
        if (!merged.firebaseUrl && defaults.firebaseUrl) merged.firebaseUrl = defaults.firebaseUrl;
        if (!merged.supabaseUrl && defaults.supabaseUrl) merged.supabaseUrl = defaults.supabaseUrl;
        if (!merged.supabaseKey && defaults.supabaseKey) merged.supabaseKey = defaults.supabaseKey;
        if (merged.supabaseUrl && merged.supabaseKey && (merged.provider === "none" || !merged.firebaseUrl)) {
          merged.provider = "supabase";
        } else if (merged.firebaseUrl && merged.provider === "none") {
          merged.provider = "firebase";
        }

        // Revisar si viene un "Enlace Mágico" en la URL (?sync=base64) para configurar el celular de Fabi en 1 clic
        const params = new URLSearchParams(window.location.search);
        const magic = params.get("sync");
        if (magic) {
          try {
            const decoded = JSON.parse(atob(magic));
            if (decoded.provider) merged.provider = decoded.provider;
            if (decoded.firebaseUrl) merged.firebaseUrl = decoded.firebaseUrl;
            if (decoded.supabaseUrl) merged.supabaseUrl = decoded.supabaseUrl;
            if (decoded.supabaseKey) merged.supabaseKey = decoded.supabaseKey;
            if (decoded.suggestedProfile) merged.activeProfile = decoded.suggestedProfile;
            localStorage.setItem(STORAGE_KEY_SYNC, JSON.stringify(merged));
            // Limpiar parámetro de la barra de direcciones sin recargar
            const cleanUrl = window.location.origin + window.location.pathname;
            window.history.replaceState({}, document.title, cleanUrl);
          } catch (err) {
            console.warn("Invalid magic sync parameter:", err);
          }
        }
        return merged;
      } catch (e) {
        return defaults;
      }
    }

    saveSyncConfig(newCfg) {
      this.syncConfig = { ...this.syncConfig, ...newCfg };
      localStorage.setItem(STORAGE_KEY_SYNC, JSON.stringify(this.syncConfig));
    }

    buildMagicInviteLink(forProfile = "fabi") {
      const payload = {
        provider: this.syncConfig.provider,
        firebaseUrl: this.syncConfig.firebaseUrl,
        supabaseUrl: this.syncConfig.supabaseUrl,
        supabaseKey: this.syncConfig.supabaseKey,
        suggestedProfile: forProfile
      };
      const encoded = btoa(JSON.stringify(payload));
      const base = window.location.origin + window.location.pathname;
      return `${base}?sync=${encodeURIComponent(encoded)}`;
    }

    isCloudConfigured() {
      const cfg = this.syncConfig;
      if (!cfg.pin || String(cfg.pin).trim().length < 3) return false;
      if (cfg.provider === "firebase" && cfg.firebaseUrl) return true;
      if (cfg.provider === "supabase" && cfg.supabaseUrl && cfg.supabaseKey) return true;
      return false;
    }

    async init() {
      if (this.isCloudConfigured()) {
        await this.connectCloud();
      } else {
        this.status = "local";
        this.notify();
      }
    }

    disconnectStreams() {
      if (this.eventSource) {
        this.eventSource.close();
        this.eventSource = null;
      }
      if (this.pollTimer) {
        clearInterval(this.pollTimer);
        this.pollTimer = null;
      }
    }

    async connectCloud() {
      this.disconnectStreams();
      if (!this.isCloudConfigured()) {
        this.status = "local";
        this.notify();
        return false;
      }

      this.status = "connecting";
      this.lastError = "";
      this.notify();

      try {
        this.roomId = await hashPinToRoomId(this.syncConfig.pin);
        await this.pullAndMerge();

        // Activar escucha en tiempo real
        if (this.syncConfig.provider === "firebase") {
          this.startFirebaseRealtimeStream();
        }
        // Respaldo de sincronización periódica cada 12s para ambos proveedores
        this.pollTimer = setInterval(() => {
          this.pullOnly().catch(() => {});
        }, 12000);

        this.status = "synced";
        this.notify();
        return true;
      } catch (err) {
        this.status = "error";
        this.lastError = err.message || "No se pudo conectar con la nube.";
        this.notify();
        return false;
      }
    }

    cleanFirebaseBaseUrl() {
      return this.syncConfig.firebaseUrl.trim().replace(/\/+$/, "");
    }

    cleanSupabaseBaseUrl() {
      return this.syncConfig.supabaseUrl
        .trim()
        .replace(/\/+$/, "")
        .replace(/\/rest\/v1$/i, "");
    }

    buildSupabaseHeaders(extra = {}) {
      const key = this.syncConfig.supabaseKey.trim();
      const headers = { "apikey": key, ...extra };
      // Las nuevas llaves sb_publishable_ NO son JWT y no deben ir en Authorization: Bearer
      if (!key.startsWith("sb_publishable_") && !key.startsWith("sb_secret_")) {
        headers["Authorization"] = `Bearer ${key}`;
      }
      return headers;
    }

    async pullOnly() {
      if (!this.roomId) return;
      const remote = await this.fetchRemoteState();
      if (remote) {
        this.state = mergeStates(this.state, remote);
        this.saveLocalState();
        this.status = "synced";
        this.notify();
      }
    }

    async pullAndMerge() {
      const remote = await this.fetchRemoteState();
      this.state = mergeStates(this.state, remote);
      this.saveLocalState();
      await this.pushRemoteState();
    }

    async fetchRemoteState() {
      if (this.syncConfig.provider === "firebase") {
        const url = `${this.cleanFirebaseBaseUrl()}/rooms/${this.roomId}.json`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Firebase respondió HTTP ${res.status}. Verifica las reglas de lectura/escritura.`);
        return await res.json();
      } else if (this.syncConfig.provider === "supabase") {
        const base = this.cleanSupabaseBaseUrl();
        const url = `${base}/rest/v1/study_rooms?room_id=eq.${encodeURIComponent(this.roomId)}&select=payload`;
        const res = await fetch(url, {
          headers: this.buildSupabaseHeaders()
        });
        if (!res.ok) throw new Error(`Supabase respondió HTTP ${res.status}. ¿Ejecutaste el SQL para crear la tabla 'study_rooms'?`);
        const rows = await res.json();
        return (rows && rows[0] && rows[0].payload) ? rows[0].payload : null;
      }
      return null;
    }

    async pushRemoteState() {
      if (!this.isCloudConfigured() || !this.roomId) return;
      this.state.updatedAt = new Date().toISOString();

      if (this.syncConfig.provider === "firebase") {
        const url = `${this.cleanFirebaseBaseUrl()}/rooms/${this.roomId}.json`;
        const res = await fetch(url, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(this.state)
        });
        if (!res.ok) throw new Error(`Error al guardar en Firebase (HTTP ${res.status})`);
      } else if (this.syncConfig.provider === "supabase") {
        const base = this.cleanSupabaseBaseUrl();
        const url = `${base}/rest/v1/study_rooms?on_conflict=room_id`;
        const res = await fetch(url, {
          method: "POST",
          headers: this.buildSupabaseHeaders({
            "Content-Type": "application/json",
            "Prefer": "resolution=merge-duplicates"
          }),
          body: JSON.stringify({
            room_id: this.roomId,
            payload: this.state,
            updated_at: this.state.updatedAt
          })
        });
        if (!res.ok) throw new Error(`Error al guardar en Supabase (HTTP ${res.status})`);
      }
    }

    startFirebaseRealtimeStream() {
      if (typeof EventSource === "undefined" || !this.roomId) return;
      try {
        const streamUrl = `${this.cleanFirebaseBaseUrl()}/rooms/${this.roomId}.json`;
        this.eventSource = new EventSource(streamUrl);
        this.eventSource.addEventListener("put", (e) => {
          try {
            const packet = JSON.parse(e.data);
            if (packet && packet.path === "/" && packet.data) {
              this.state = mergeStates(this.state, packet.data);
              this.saveLocalState();
              this.status = "synced";
              this.notify();
            } else if (packet && packet.path !== "/") {
              // Sub-path update: pull whole object cleanly
              this.pullOnly().catch(() => {});
            }
          } catch (err) {}
        });
      } catch (e) {
        // Fallback silencioso al polling de 12 segundos
      }
    }

    // Acciones de Progreso de Ana y Fabi
    async saveDayProgress(user, dayNumber, patch) {
      const key = String(dayNumber);
      const existing = this.state[user].completedDays[key] || {};
      const updated = {
        ...existing,
        ...patch,
        updatedAt: new Date().toISOString()
      };
      if (patch.completed && !updated.completedAt) {
        updated.completedAt = updated.updatedAt;
      }
      if (patch.completed === false) {
        delete updated.completedAt;
      }
      this.state[user].completedDays[key] = updated;
      this.state[user].lastActiveAt = updated.updatedAt;
      this.saveLocalState();
      this.notify();

      if (this.isCloudConfigured()) {
        try {
          await this.pushRemoteState();
          this.status = "synced";
          this.notify();
        } catch (err) {
          this.status = "error";
          this.lastError = err.message;
          this.notify();
        }
      }
    }

    async saveExamResult(user, examId, score, total) {
      const existing = this.state[user].examScores[examId];
      const bestScore = existing ? Math.max(existing.score, score) : score;
      this.state[user].examScores[examId] = {
        score: bestScore,
        lastScore: score,
        total,
        completedAt: new Date().toISOString()
      };
      this.state[user].lastActiveAt = new Date().toISOString();
      this.saveLocalState();
      this.notify();

      if (this.isCloudConfigured()) {
        try {
          await this.pushRemoteState();
          this.status = "synced";
          this.notify();
        } catch (err) {
          this.status = "error";
          this.lastError = err.message;
          this.notify();
        }
      }
    }

    exportBackupJson() {
      const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ana-fabi-english-progreso-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    }

    async importBackupJson(jsonText) {
      const parsed = JSON.parse(jsonText);
      this.state = mergeStates(this.state, parsed);
      this.saveLocalState();
      this.notify();
      if (this.isCloudConfigured()) {
        await this.pushRemoteState();
      }
    }
  }

  window.syncManager = new SyncManager();
})();
