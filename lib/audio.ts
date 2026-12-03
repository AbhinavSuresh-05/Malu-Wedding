/**
 * Mobile-reliable audio controller for `/audio/theme.mp3`.
 * Calls `audio.play()` SYNCHRONOUSLY inside the user's tap gesture so iOS Safari
 * and Android Chrome never reject playback for losing user-activation context.
 */

class AmbientAudioController {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private isPlayingState = false;
  private hasCustomMp3 = false;

  public preload(hasCustomMp3: boolean): void {
    if (typeof window === "undefined") return;
    this.hasCustomMp3 = hasCustomMp3;
    if (!hasCustomMp3 || this.audioEl) return;

    const el = new Audio("/audio/theme.mp3?v=2");
    el.loop = true;
    el.preload = "auto";
    el.volume = 0.65;
    el.setAttribute("playsinline", "true");
    this.audioEl = el;
  }

  public async start(hasCustomMp3 = this.hasCustomMp3): Promise<boolean> {
    if (typeof window === "undefined") return false;
    if (this.isPlayingState) return true;
    this.hasCustomMp3 = hasCustomMp3;

    if (hasCustomMp3) {
      if (!this.audioEl) {
        this.preload(true);
      }
      const el = this.audioEl;
      if (el) {
        try {
          // Must invoke play() synchronously inside click/tap call stack for mobile browsers
          await el.play();
          this.isPlayingState = true;
          return true;
        } catch {
          // Fall through cleanly if browser blocks playback
          this.isPlayingState = false;
          return false;
        }
      }
    }

    return this.startSoftAmbientSynth();
  }

  private startSoftAmbientSynth(): boolean {
    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextCtor) return false;

      if (!this.audioCtx) {
        this.audioCtx = new AudioContextCtor();
      }
      if (this.audioCtx.state === "suspended") {
        void this.audioCtx.resume();
      }

      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.audioCtx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(
        0.18,
        this.audioCtx.currentTime + 1.0
      );
      this.masterGain.connect(this.audioCtx.destination);

      this.isPlayingState = true;

      const chords = [
        [261.63, 329.63, 392.0, 523.25],
        [220.0, 261.63, 329.63, 440.0],
        [174.61, 220.0, 261.63, 349.23],
        [196.0, 246.94, 293.66, 392.0],
      ];
      let chordIndex = 0;

      const schedulePhrase = () => {
        if (!this.isPlayingState || !this.audioCtx || !this.masterGain) return;
        const notes = chords[chordIndex % chords.length];
        chordIndex += 1;

        notes.forEach((freq, idx) => {
          if (!this.audioCtx || !this.masterGain) return;
          const now = this.audioCtx.currentTime + idx * 0.45;
          const osc = this.audioCtx.createOscillator();
          const noteGain = this.audioCtx.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);

          noteGain.gain.setValueAtTime(0.0001, now);
          noteGain.gain.exponentialRampToValueAtTime(0.32, now + 0.12);
          noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

          osc.connect(noteGain);
          noteGain.connect(this.masterGain);

          osc.start(now);
          osc.stop(now + 3.3);
        });
      };

      schedulePhrase();
      this.loopTimer = window.setInterval(schedulePhrase, 4200);
      return true;
    } catch {
      return false;
    }
  }

  public pause(): void {
    this.isPlayingState = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.loopTimer !== null) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.masterGain && this.audioCtx) {
      try {
        this.masterGain.gain.setValueAtTime(
          this.masterGain.gain.value || 0.001,
          this.audioCtx.currentTime
        );
        this.masterGain.gain.exponentialRampToValueAtTime(
          0.0001,
          this.audioCtx.currentTime + 0.35
        );
      } catch {
        // Ignore ramp errors if context closed
      }
    }
  }

  public async resume(): Promise<boolean> {
    if (this.isPlayingState) return true;
    if (this.hasCustomMp3) {
      if (!this.audioEl) {
        this.preload(true);
      }
      if (this.audioEl) {
        try {
          await this.audioEl.play();
          this.isPlayingState = true;
          return true;
        } catch {
          return false;
        }
      }
    }
    return this.startSoftAmbientSynth();
  }

  public destroy(): void {
    this.pause();
    if (this.audioCtx) {
      void this.audioCtx.close();
      this.audioCtx = null;
    }
  }
}

export const ambientAudio = new AmbientAudioController();
