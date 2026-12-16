// Classroom-safe Web Audio API engine for backsound music, SFX, and physics demos
class ClassroomSoundEngine {
  private ctx: AudioContext | null = null;
  private activeOsc: OscillatorNode | null = null;
  private activeGain: GainNode | null = null;

  private bgmTimer: number | null = null;
  private bgmEnabled = false;
  private sfxEnabled = true;
  private bgmStep = 0;

  // Cheerful C-major pentatonic melody notes (Hz)
  private readonly BGM_MELODY = [
    523.25, // C5
    659.25, // E5
    783.99, // G5
    659.25, // E5
    587.33, // D5
    659.25, // E5
    523.25, // C5
    392.0,  // G4
    440.0,  // A4
    523.25, // C5
    659.25, // E5
    587.33, // D5
    523.25, // C5
    392.0,  // G4
    440.0,  // A4
    523.25, // C5
  ];

  private readonly BGM_BASS = [
    261.63, // C4
    0,
    196.0,  // G3
    0,
    220.0,  // A3
    0,
    196.0,  // G3
    0,
    174.61, // F3
    0,
    261.63, // C4
    0,
    196.0,  // G3
    0,
    261.63, // C4
    0,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public isBgmPlaying(): boolean {
    return this.bgmEnabled;
  }

  public isSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
  }

  public startBacksound(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.bgmEnabled) return;

    this.bgmEnabled = true;
    const playStep = () => {
      if (!this.bgmEnabled) return;
      const audioCtx = this.ensureContext();
      if (!audioCtx) return;

      const idx = this.bgmStep % this.BGM_MELODY.length;
      const melodyFreq = this.BGM_MELODY[idx];
      const bassFreq = this.BGM_BASS[idx];
      const now = audioCtx.currentTime;

      // Soft marimba-like melody voice
      if (melodyFreq > 0) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(melodyFreq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.045, now + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.38);
      }

      // Soft warm bass accompaniment
      if (bassFreq > 0) {
        const bassOsc = audioCtx.createOscillator();
        const bassGain = audioCtx.createGain();
        bassOsc.type = 'triangle';
        bassOsc.frequency.setValueAtTime(bassFreq, now);

        bassGain.gain.setValueAtTime(0.0001, now);
        bassGain.gain.linearRampToValueAtTime(0.032, now + 0.04);
        bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);

        bassOsc.connect(bassGain);
        bassGain.connect(audioCtx.destination);
        bassOsc.start(now);
        bassOsc.stop(now + 0.5);
      }

      this.bgmStep += 1;
    };

    playStep();
    this.bgmTimer = window.setInterval(playStep, 430);
  }

  public stopBacksound(): void {
    this.bgmEnabled = false;
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  public toggleBacksound(): boolean {
    if (this.bgmEnabled) {
      this.stopBacksound();
      return false;
    }
    this.startBacksound();
    return true;
  }

  public playClickPop(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(840, now + 0.05);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  public playSuccessChime(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5
    notes.forEach((freq, idx) => {
      const start = ctx.currentTime + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.3);
    });
  }

  public playTryAgainTone(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const notes = [330, 261.63];
    notes.forEach((freq, idx) => {
      const start = ctx.currentTime + idx * 0.11;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.08, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.2);
    });
  }

  public playCelebrationFanfare(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, idx) => {
      const start = ctx.currentTime + idx * 0.11;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.12, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.45);
    });
  }

  public playSourceEffect(itemId: string, fallbackFreq = 440): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (itemId === 'gitar') {
      // Plucked major chord arpeggio
      [329.63, 415.3, 493.88, 659.25].forEach((f, idx) => {
        const t = ctx.currentTime + idx * 0.055;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.12, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.48);
      });
      return;
    }

    if (itemId === 'gendang') {
      // Two warm drum beats with pitch drop
      [0, 0.22].forEach((offset) => {
        const t = ctx.currentTime + offset;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(175, t);
        osc.frequency.exponentialRampToValueAtTime(68, t + 0.16);
        gain.gain.setValueAtTime(0.24, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.24);
      });
      return;
    }

    if (itemId === 'bel') {
      // School bell double ring
      [0, 0.24].forEach((offset) => {
        this.playShortSample(880, 'sine', 0.3, 0.14);
        window.setTimeout(() => {
          if (offset > 0) this.playShortSample(1046.5, 'sine', 0.35, 0.12);
        }, offset * 1000);
      });
      return;
    }

    if (itemId === 'peluit') {
      // Referee whistle trill
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1320, now);
      lfo.frequency.setValueAtTime(28, now);
      lfoGain.gain.setValueAtTime(65, now);

      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.03);
      gain.gain.setValueAtTime(0.11, now + 0.38);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      lfo.start(now);
      osc.stop(now + 0.52);
      lfo.stop(now + 0.52);
      return;
    }

    if (itemId === 'petir') {
      this.playThunderRumble();
      return;
    }

    this.playShortSample(fallbackFreq, 'triangle', 0.4, 0.14);
  }

  public stopContinuous(): void {
    try {
      if (this.activeGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.activeGain.gain.cancelScheduledValues(now);
        this.activeGain.gain.setValueAtTime(this.activeGain.gain.value, now);
        this.activeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      }
      if (this.activeOsc && this.ctx) {
        this.activeOsc.stop(this.ctx.currentTime + 0.09);
      }
    } catch {
      // Ignore already stopped oscillators
    }
    this.activeOsc = null;
    this.activeGain = null;
  }

  public startContinuousTone(
    frequency: number,
    amplitudePercent: number,
    mediumFactor = 1
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.stopContinuous();

    if (mediumFactor <= 0 || amplitudePercent <= 0) {
      return;
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);

    const safeVolume = Math.min(
      0.22,
      (amplitudePercent / 100) * 0.2 * mediumFactor
    );
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.002, safeVolume),
      ctx.currentTime + 0.06
    );

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();

    this.activeOsc = osc;
    this.activeGain = gain;
  }

  public updateContinuousTone(
    frequency: number,
    amplitudePercent: number,
    mediumFactor = 1
  ): void {
    if (!this.ctx || !this.activeOsc || !this.activeGain) return;
    if (mediumFactor <= 0 || amplitudePercent <= 0) {
      this.stopContinuous();
      return;
    }
    const now = this.ctx.currentTime;
    this.activeOsc.frequency.setTargetAtTime(frequency, now, 0.03);
    const safeVolume = Math.min(
      0.22,
      (amplitudePercent / 100) * 0.2 * mediumFactor
    );
    this.activeGain.gain.setTargetAtTime(
      Math.max(0.002, safeVolume),
      now,
      0.03
    );
  }

  public playShortSample(
    frequency: number,
    waveform: OscillatorType = 'sine',
    durationSec = 0.45,
    volume = 0.16,
    echoDelaySec = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const triggerPulse = (startOffset: number, pulseGain: number) => {
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = waveform;
      osc.frequency.setValueAtTime(frequency, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(pulseGain, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + durationSec + 0.02);
    };

    triggerPulse(0, volume);
    if (echoDelaySec > 0) {
      triggerPulse(echoDelaySec, volume * 0.45);
    }
  }

  public playThunderRumble(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const duration = 1.4;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] =
        (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.55));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(210, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }
}

export const soundEngine = new ClassroomSoundEngine();
