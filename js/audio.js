// Reproductor de Audio Integrado Resiliente, Simulador de Role-Play y Estudio de Grabación
// Incluye protección contra los bloqueos de cola de Chrome/Android/Safari tras cambiar de pestaña.

(function () {
  class AudioPlayer {
    constructor() {
      this.synth = window.speechSynthesis || null;
      this.voices = [];
      this.isPlayingDialogue = false;
      this.currentLineIndex = -1;
      this.onLineChange = null;
      this.rolePlayTimeout = null;
      this.speakDelayTimeout = null;
      this.watchdogTimeout = null;
      this.activeUtterance = null; // Evita que el Garbage Collector de Chrome corte el audio

      if (this.synth) {
        const loadVoices = () => {
          const all = this.synth.getVoices() || [];
          this.voices = all.filter(v => /^en(-|_)/i.test(v.lang));
        };
        loadVoices();
        if (typeof this.synth.onvoiceschanged !== "undefined") {
          this.synth.onvoiceschanged = loadVoices;
        }
        // Al regresar de una pestaña externa, Chrome a veces deja speechSynthesis en pausa
        document.addEventListener("visibilitychange", () => {
          if (!document.hidden && this.synth && this.synth.paused) {
            try { this.synth.resume(); } catch (e) {}
          }
        });
      }
    }

    refreshVoicesIfNeeded() {
      if (this.synth && (!this.voices || this.voices.length === 0)) {
        const all = this.synth.getVoices() || [];
        this.voices = all.filter(v => /^en(-|_)/i.test(v.lang));
      }
    }

    pickVoice(speaker = "Ana", preferLocalOnly = false) {
      this.refreshVoicesIfNeeded();
      if (!this.voices || this.voices.length === 0) return null;

      const pool = preferLocalOnly
        ? this.voices.filter(v => v.localService)
        : this.voices;
      const list = pool.length > 0 ? pool : this.voices;

      const preferredAna = list.find(v => /samantha|zira|aria|jenny|google us english/i.test(v.name));
      const preferredFabi = list.find(v => v !== preferredAna && /hazel|karen|victoria|sonia|libby|google uk english female/i.test(v.name));

      if (speaker === "Ana") return preferredAna || list[0];
      return preferredFabi || list[1] || list[0];
    }

    clearTimers() {
      if (this.rolePlayTimeout) {
        clearTimeout(this.rolePlayTimeout);
        this.rolePlayTimeout = null;
      }
      if (this.speakDelayTimeout) {
        clearTimeout(this.speakDelayTimeout);
        this.speakDelayTimeout = null;
      }
      if (this.watchdogTimeout) {
        clearTimeout(this.watchdogTimeout);
        this.watchdogTimeout = null;
      }
    }

    stop() {
      this.isPlayingDialogue = false;
      this.currentLineIndex = -1;
      this.clearTimers();
      this.activeUtterance = null;
      if (this.synth) {
        try {
          this.synth.cancel();
          if (this.synth.paused) this.synth.resume();
        } catch (e) {}
      }
      if (this.onLineChange) this.onLineChange(-1, false, null);
    }

    // Habla una oración o palabra con protección contra el bug de cancel()+speak() síncrono de Chrome
    speakSingle(text, rate = 0.9, speaker = "Ana", onFinished = null) {
      if (!this.synth) {
        alert("Tu navegador no soporta síntesis de voz integrada. Prueba en Chrome, Edge o Safari.");
        return;
      }
      const cleanText = String(text || "").trim();
      if (!cleanText) return;

      this.stop();

      const safeRate = Math.min(1.4, Math.max(0.5, Number(rate) || 0.9));

      const launchUtterance = (useDefaultFallbackVoice = false) => {
        try {
          if (this.synth.paused) this.synth.resume();
        } catch (e) {}

        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = "en-US";
        utter.rate = safeRate;
        utter.pitch = speaker === "Fabi" ? 1.04 : 0.98;

        if (!useDefaultFallbackVoice) {
          const voice = this.pickVoice(speaker, false);
          if (voice) utter.voice = voice;
        } else {
          const localVoice = this.pickVoice(speaker, true);
          if (localVoice) utter.voice = localVoice;
        }

        let started = false;
        utter.onstart = () => {
          started = true;
          if (this.watchdogTimeout) {
            clearTimeout(this.watchdogTimeout);
            this.watchdogTimeout = null;
          }
        };
        utter.onend = () => {
          if (this.activeUtterance === utter) {
            this.activeUtterance = null;
          }
          if (typeof onFinished === "function") {
            onFinished();
          }
        };
        utter.onerror = () => {
          if (!useDefaultFallbackVoice && !started) {
            try { this.synth.cancel(); } catch (e) {}
            this.speakDelayTimeout = setTimeout(() => launchUtterance(true), 70);
          }
        };

        this.activeUtterance = utter;
        this.synth.speak(utter);

        try {
          if (this.synth.paused) this.synth.resume();
        } catch (e) {}

        // Watchdog: si una voz en la nube de Chrome se queda muda >1.3s, reintentar con voz local del sistema
        if (!useDefaultFallbackVoice) {
          this.watchdogTimeout = setTimeout(() => {
            if (!started && this.activeUtterance === utter) {
              try { this.synth.cancel(); } catch (e) {}
              this.speakDelayTimeout = setTimeout(() => launchUtterance(true), 70);
            }
          }, 1300);
        }
      };

      // Esperar 65ms tras synth.cancel() evita que Chrome borre el nuevo audio de la cola
      this.speakDelayTimeout = setTimeout(() => launchUtterance(false), 65);
    }

    playDialogue(lines, rate = 1.0, onLineChange = null) {
      if (!this.synth) {
        alert("Tu navegador no soporta audio de voz integrado. Prueba en Chrome, Edge o Safari.");
        return;
      }
      if (!Array.isArray(lines) || lines.length === 0) return;

      this.stop();
      this.isPlayingDialogue = true;
      this.onLineChange = onLineChange;
      const safeRate = Math.min(1.4, Math.max(0.5, Number(rate) || 1.0));

      const speakNext = (idx, useLocalFallback = false) => {
        if (!this.isPlayingDialogue || idx >= lines.length) {
          this.isPlayingDialogue = false;
          this.currentLineIndex = -1;
          this.activeUtterance = null;
          if (this.onLineChange) this.onLineChange(-1, false, null);
          return;
        }

        this.currentLineIndex = idx;
        if (this.onLineChange) this.onLineChange(idx, true, "listen");

        try {
          if (this.synth.paused) this.synth.resume();
        } catch (e) {}

        const line = lines[idx];
        const utter = new SpeechSynthesisUtterance(String(line.text || ""));
        utter.lang = "en-US";
        utter.rate = safeRate;
        utter.pitch = line.speaker === "Fabi" ? 1.05 : 0.98;
        const voice = this.pickVoice(line.speaker, useLocalFallback);
        if (voice) utter.voice = voice;

        let started = false;
        utter.onstart = () => {
          started = true;
          if (this.watchdogTimeout) {
            clearTimeout(this.watchdogTimeout);
            this.watchdogTimeout = null;
          }
        };

        utter.onend = () => {
          if (!this.isPlayingDialogue) return;
          this.rolePlayTimeout = setTimeout(() => speakNext(idx + 1, useLocalFallback), 260);
        };

        utter.onerror = () => {
          if (!this.isPlayingDialogue) return;
          if (!useLocalFallback && !started) {
            try { this.synth.cancel(); } catch (e) {}
            this.speakDelayTimeout = setTimeout(() => speakNext(idx, true), 70);
            return;
          }
          this.isPlayingDialogue = false;
          if (this.onLineChange) this.onLineChange(-1, false, null);
        };

        this.activeUtterance = utter;
        this.synth.speak(utter);

        if (!useLocalFallback) {
          this.watchdogTimeout = setTimeout(() => {
            if (this.isPlayingDialogue && !started && this.activeUtterance === utter) {
              try { this.synth.cancel(); } catch (e) {}
              this.speakDelayTimeout = setTimeout(() => speakNext(idx, true), 70);
            }
          }, 1400);
        }
      };

      this.speakDelayTimeout = setTimeout(() => speakNext(0, false), 65);
    }

    // Modo Role-Play Individual: la app lee la voz de la amiga y hace pausa en tu turno
    playRolePlay(lines, userRole = "Ana", onLineChange = null, customRate = null) {
      if (!this.synth) {
        alert("Tu navegador no soporta audio de voz integrado. Prueba en Chrome, Edge o Safari.");
        return;
      }
      this.stop();
      this.isPlayingDialogue = true;
      this.onLineChange = onLineChange;
      const partnerRate = typeof customRate === "number"
        ? customRate
        : (userRole === "Fabi" ? 0.85 : 1.0);

      const stepLine = (idx) => {
        if (!this.isPlayingDialogue || idx >= lines.length) {
          this.isPlayingDialogue = false;
          this.currentLineIndex = -1;
          this.activeUtterance = null;
          if (this.onLineChange) this.onLineChange(-1, false, null);
          return;
        }

        const line = lines[idx];
        this.currentLineIndex = idx;

        if (line.speaker.toLowerCase() === userRole.toLowerCase()) {
          const wordCount = String(line.text || "").trim().split(/\s+/).length;
          const pauseMs = userRole === "Fabi"
            ? Math.max(4800, wordCount * 620)
            : Math.max(3800, wordCount * 430);

          if (this.onLineChange) this.onLineChange(idx, true, "your-turn", Math.ceil(pauseMs / 1000));

          this.rolePlayTimeout = setTimeout(() => {
            if (!this.isPlayingDialogue) return;
            stepLine(idx + 1);
          }, pauseMs);
        } else {
          if (this.onLineChange) this.onLineChange(idx, true, "partner");
          try {
            if (this.synth.paused) this.synth.resume();
          } catch (e) {}

          const utter = new SpeechSynthesisUtterance(String(line.text || ""));
          utter.lang = "en-US";
          utter.rate = partnerRate;
          utter.pitch = line.speaker === "Fabi" ? 1.05 : 0.98;
          const voice = this.pickVoice(line.speaker, false);
          if (voice) utter.voice = voice;

          utter.onend = () => {
            if (!this.isPlayingDialogue) return;
            this.rolePlayTimeout = setTimeout(() => stepLine(idx + 1), 320);
          };
          utter.onerror = () => {
            this.isPlayingDialogue = false;
            if (this.onLineChange) this.onLineChange(-1, false, null);
          };
          this.activeUtterance = utter;
          this.synth.speak(utter);
        }
      };

      this.speakDelayTimeout = setTimeout(() => stepLine(0), 65);
    }
  }

  // Estudio de Práctica Oral Individual: Grabadora de Audio + Transcriptor Speech-to-Text en inglés
  class VoicePracticeStudio {
    constructor() {
      this.isRecording = false;
      this.activeUser = null;
      this.mediaRecorder = null;
      this.mediaStream = null;
      this.audioChunks = [];
      this.audioUrls = { ana: null, fabi: null };
      this.transcripts = { ana: "", fabi: "" };
      this.recognition = null;
      this.speechSupported = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
      this.onUpdate = null;
    }

    async start(user, onUpdate) {
      this.stop();
      this.activeUser = user;
      this.onUpdate = onUpdate;
      this.transcripts[user] = "";

      if (this.audioUrls[user]) {
        URL.revokeObjectURL(this.audioUrls[user]);
        this.audioUrls[user] = null;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("Tu navegador no permite acceso al micrófono en esta pestaña.");
        return;
      }

      try {
        window.audioPlayer.stop();
        this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.audioChunks = [];
        this.mediaRecorder = new MediaRecorder(this.mediaStream);

        this.mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.audioChunks.push(e.data);
        };

        this.mediaRecorder.onstop = () => {
          if (this.audioChunks.length > 0) {
            const blob = new Blob(this.audioChunks, { type: this.mediaRecorder.mimeType || "audio/webm" });
            this.audioUrls[user] = URL.createObjectURL(blob);
          }
          this.releaseStream();
          this.isRecording = false;
          if (this.onUpdate) this.onUpdate();
        };

        this.mediaRecorder.start();
        this.isRecording = true;

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRec) {
          try {
            this.recognition = new SpeechRec();
            this.recognition.lang = "en-US";
            this.recognition.continuous = true;
            this.recognition.interimResults = true;

            let finalTranscript = "";
            this.recognition.onresult = (event) => {
              let interim = "";
              for (let i = event.resultIndex; i < event.results.length; i++) {
                const piece = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                  finalTranscript += piece + " ";
                } else {
                  interim += piece;
                }
              }
              this.transcripts[user] = (finalTranscript + interim).trim();
              if (this.onUpdate) this.onUpdate();
            };

            this.recognition.onerror = () => {};
            this.recognition.start();
          } catch (recErr) {
            console.warn("SpeechRecognition could not start:", recErr);
          }
        }

        if (this.onUpdate) this.onUpdate();
      } catch (err) {
        this.releaseStream();
        this.isRecording = false;
        alert("No se pudo acceder al micrófono. Revisa que hayas dado permiso al navegador.");
      }
    }

    stop() {
      if (this.recognition) {
        try { this.recognition.stop(); } catch (e) {}
        this.recognition = null;
      }
      if (this.mediaRecorder && this.mediaRecorder.state !== "inactive") {
        try { this.mediaRecorder.stop(); } catch (e) {}
      } else {
        this.releaseStream();
        this.isRecording = false;
      }
    }

    releaseStream() {
      if (this.mediaStream) {
        this.mediaStream.getTracks().forEach(t => t.stop());
        this.mediaStream = null;
      }
    }

    cleanup() {
      this.stop();
    }
  }

  window.audioPlayer = new AudioPlayer();
  window.voiceStudio = new VoicePracticeStudio();
  window.shadowStudio = new VoicePracticeStudio();
})();
