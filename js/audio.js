// Reproductor de Audio Integrado (Web Speech API)
// Permite escuchar todos los diálogos (0.78x Lento para Fabi A1 y 1.0x Natural para Shadowing de Ana B2)
// y escuchar la pronunciación de cada palabra/frase sin salir de la página ni ver anuncios.

(function () {
  class AudioPlayer {
    constructor() {
      this.synth = window.speechSynthesis || null;
      this.voices = [];
      this.isPlayingDialogue = false;
      this.currentLineIndex = -1;
      this.onLineChange = null;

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
      // Intentar elegir dos voces femeninas o claras distintas en inglés para Ana y Fabi
      const preferredAna = this.voices.find(v => /aria|jenny|samantha|google us english|zira/i.test(v.name));
      const preferredFabi = this.voices.find(v => v !== preferredAna && /sonia|libby|hazel|karen|victoria|google uk english female/i.test(v.name));

      if (speaker === "Ana") return preferredAna || this.voices[0];
      return preferredFabi || this.voices[1] || this.voices[0];
    }

    stop() {
      this.isPlayingDialogue = false;
      this.currentLineIndex = -1;
      if (this.synth) {
        this.synth.cancel();
      }
      if (this.onLineChange) this.onLineChange(-1, false);
    }

    speakSingle(text, rate = 0.95, speaker = "Ana") {
      if (!this.synth) {
        alert("Tu navegador no soporta síntesis de voz integrada. Prueba en Chrome o Edge.");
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
          if (this.onLineChange) this.onLineChange(-1, false);
          return;
        }

        this.currentLineIndex = idx;
        if (this.onLineChange) this.onLineChange(idx, true);

        const line = lines[idx];
        const utter = new SpeechSynthesisUtterance(line.text);
        utter.lang = "en-US";
        utter.rate = rate;
        utter.pitch = line.speaker === "Fabi" ? 1.06 : 0.98;
        const voice = this.pickVoice(line.speaker);
        if (voice) utter.voice = voice;

        utter.onend = () => {
          if (!this.isPlayingDialogue) return;
          setTimeout(() => speakNext(idx + 1), 260);
        };
        utter.onerror = () => {
          this.isPlayingDialogue = false;
          if (this.onLineChange) this.onLineChange(-1, false);
        };

        this.synth.speak(utter);
      };

      speakNext(0);
    }
  }

  window.audioPlayer = new AudioPlayer();
})();
