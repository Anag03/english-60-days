// Reproductor de Audio Integrado, Simulador de Role-Play Individual y Estudio de Grabación + Pronunciación
// Funciona 100% en el navegador sin APIs de pago.

(function () {
  class AudioPlayer {
    constructor() {
      this.synth = window.speechSynthesis || null;
      this.voices = [];
      this.isPlayingDialogue = false;
      this.currentLineIndex = -1;
      this.onLineChange = null;
      this.rolePlayTimeout = null;

      if (this.synth) {
        const loadVoices = () => {
          this.voices = this.synth.getVoices().filter(v => /^en(-|_)/i.test(v.lang));
        };
        loadVoices();
        if (typeof this.synth.onvoiceschanged !== "undefined") {
          this.synth.onvoiceschanged = loadVoices;
        }
      }
    }

    pickVoice(speaker = "Ana") {
      if (!this.voices || this.voices.length === 0) return null;
      const preferredAna = this.voices.find(v => /aria|jenny|samantha|google us english|zira/i.test(v.name));
      const preferredFabi = this.voices.find(v => v !== preferredAna && /sonia|libby|hazel|karen|victoria|google uk english female/i.test(v.name));

      if (speaker === "Ana") return preferredAna || this.voices[0];
      return preferredFabi || this.voices[1] || this.voices[0];
    }

    stop() {
      this.isPlayingDialogue = false;
      this.currentLineIndex = -1;
      if (this.rolePlayTimeout) {
        clearTimeout(this.rolePlayTimeout);
        this.rolePlayTimeout = null;
      }
      if (this.synth) {
        this.synth.cancel();
      }
      if (this.onLineChange) this.onLineChange(-1, false, null);
    }

    speakSingle(text, rate = 0.95, speaker = "Ana") {
      if (!this.synth) {
        alert("Tu navegador no soporta síntesis de voz integrada. Prueba en Chrome, Edge o Safari.");
        return;
      }
      this.stop();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = rate;
      const voice = this.pickVoice(speaker);
      if (voice) utter.voice = voice;
      this.synth.speak(utter);
    }

    playDialogue(lines, rate = 1.0, onLineChange = null) {
      if (!this.synth) {
        alert("Tu navegador no soporta audio de voz integrado. Prueba en Chrome, Edge o Safari.");
        return;
      }
      this.stop();
      this.isPlayingDialogue = true;
      this.onLineChange = onLineChange;

      const speakNext = (idx) => {
        if (!this.isPlayingDialogue || idx >= lines.length) {
          this.isPlayingDialogue = false;
          this.currentLineIndex = -1;
          if (this.onLineChange) this.onLineChange(-1, false, null);
          return;
        }

        this.currentLineIndex = idx;
        if (this.onLineChange) this.onLineChange(idx, true, "listen");

        const line = lines[idx];
        const utter = new SpeechSynthesisUtterance(line.text);
        utter.lang = "en-US";
        utter.rate = rate;
        utter.pitch = line.speaker === "Fabi" ? 1.06 : 0.98;
        const voice = this.pickVoice(line.speaker);
        if (voice) utter.voice = voice;

        utter.onend = () => {
          if (!this.isPlayingDialogue) return;
          this.rolePlayTimeout = setTimeout(() => speakNext(idx + 1), 260);
        };
        utter.onerror = () => {
          this.isPlayingDialogue = false;
          if (this.onLineChange) this.onLineChange(-1, false, null);
        };

        this.synth.speak(utter);
      };

      speakNext(0);
    }

    // Modo Role-Play Individual: la app lee la voz de la amiga y hace pausa en tu turno para que hables tú en voz alta
    playRolePlay(lines, userRole = "Ana", onLineChange = null) {
      if (!this.synth) {
        alert("Tu navegador no soporta audio de voz integrado. Prueba en Chrome, Edge o Safari.");
        return;
      }
      this.stop();
      this.isPlayingDialogue = true;
      this.onLineChange = onLineChange;
      const partnerRate = userRole === "Fabi" ? 0.84 : 1.0;

      const stepLine = (idx) => {
        if (!this.isPlayingDialogue || idx >= lines.length) {
          this.isPlayingDialogue = false;
          this.currentLineIndex = -1;
          if (this.onLineChange) this.onLineChange(-1, false, null);
          return;
        }

        const line = lines[idx];
        this.currentLineIndex = idx;

        if (line.speaker.toLowerCase() === userRole.toLowerCase()) {
          // Turno de la usuaria para leer/hablar en voz alta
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
          // Turno de la app (lee la parte de la otra amiga)
          if (this.onLineChange) this.onLineChange(idx, true, "partner");
          const utter = new SpeechSynthesisUtterance(line.text);
          utter.lang = "en-US";
          utter.rate = partnerRate;
          utter.pitch = line.speaker === "Fabi" ? 1.06 : 0.98;
          const voice = this.pickVoice(line.speaker);
          if (voice) utter.voice = voice;

          utter.onend = () => {
            if (!this.isPlayingDialogue) return;
            this.rolePlayTimeout = setTimeout(() => stepLine(idx + 1), 320);
          };
          utter.onerror = () => {
            this.isPlayingDialogue = false;
            if (this.onLineChange) this.onLineChange(-1, false, null);
          };
          this.synth.speak(utter);
        }
      };

      stepLine(0);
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

        // Iniciar reconocimiento de voz en inglés en vivo si el navegador lo soporta (Chrome, Edge, Safari)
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
})();
