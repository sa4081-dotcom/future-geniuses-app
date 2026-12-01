// Synthesized interactive game-show audio using Web Audio API only.
// Guarantees zero overlapping sounds and instant cancellation on stop/mute.

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private activeNodes: Set<{ stop?: () => void; disconnect: () => void }> = new Set();
  private activeTimers: Set<number> = new Set();
  private droneGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.85 : 0;
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 2.5;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (!next) {
      this.stopAll();
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(next ? 0.85 : 0, this.ctx.currentTime, 0.01);
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public unlock(): void {
    this.ensureContext();
  }

  public stopAll(): void {
    for (const id of this.activeTimers) {
      window.clearTimeout(id);
    }
    this.activeTimers.clear();

    if (this.droneGain && this.ctx) {
      try {
        this.droneGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.droneGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.015);
      } catch {
        // Ignore cleanup errors
      }
    }
    for (const osc of this.droneOscs) {
      try {
        osc.stop(this.ctx ? this.ctx.currentTime + 0.03 : 0);
      } catch {
        // Already stopped
      }
    }
    this.droneOscs = [];
    this.droneGain = null;

    for (const node of this.activeNodes) {
      try {
        if (node.stop) node.stop();
      } catch {
        // Already stopped
      }
      try {
        node.disconnect();
      } catch {
        // Ignore disconnect error
      }
    }
    this.activeNodes.clear();
  }

  private trackNode<T extends { stop?: () => void; disconnect: () => void }>(node: T, lifetimeMs: number): T {
    this.activeNodes.add(node);
    const timer = window.setTimeout(() => {
      this.activeNodes.delete(node);
      try {
        node.disconnect();
      } catch {
        // Ignore
      }
    }, lifetimeMs);
    this.activeTimers.add(timer);
    return node;
  }

  private scheduleTimer(fn: () => void, delayMs: number): void {
    const id = window.setTimeout(() => {
      this.activeTimers.delete(id);
      fn();
    }, delayMs);
    this.activeTimers.add(id);
  }

  // Starts/updates the suspenseful studio bed during active 30s countdown
  public startCountdownBed(): void {
    this.stopAll();
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);

    const bedGain = ctx.createGain();
    bedGain.gain.setValueAtTime(0.001, now);
    bedGain.gain.linearRampToValueAtTime(0.16, now + 0.25);

    filter.connect(bedGain);
    bedGain.connect(this.masterGain);

    // Suspenseful open-fifth minor studio bed (D2 + A2 + F3)
    const freqs = [73.42, 110.0, 174.61];
    const oscs: OscillatorNode[] = [];

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      const subGain = ctx.createGain();
      subGain.gain.value = idx === 0 ? 0.5 : 0.35;
      osc.connect(subGain);
      subGain.connect(filter);
      osc.start(now);
      oscs.push(osc);
      this.activeNodes.add(osc);
    });

    this.droneGain = bedGain;
    this.droneOscs = oscs;
    this.activeNodes.add(filter);
    this.activeNodes.add(bedGain);
  }

  // Triggered once per second (30 down to 1) while countdown is running.
  // Escalates speed, pitch, and volume smoothly, becoming sharply faster & louder in the final 5 seconds.
  public playCountdownSecond(secondsLeft: number): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    // Ensure bed is running
    if (this.droneOscs.length === 0) {
      this.startCountdownBed();
    }

    const now = ctx.currentTime;
    const progress = (30 - secondsLeft) / 29; // 0.0 -> 1.0

    // Raise drone tension slightly as seconds drop
    if (this.droneGain) {
      const targetBedVol = secondsLeft <= 5 ? 0.28 : 0.14 + progress * 0.1;
      this.droneGain.gain.setTargetAtTime(targetBedVol, now, 0.08);
    }
    this.droneOscs.forEach((osc, idx) => {
      const baseFreqs = [73.42, 110.0, 174.61];
      const semitoneLift = secondsLeft <= 5 ? 1.12 : 1 + progress * 0.06;
      osc.frequency.setTargetAtTime(baseFreqs[idx] * semitoneLift, now, 0.08);
    });

    // Sub-pulse density & loudness curve:
    // 30..16s -> 2 pulses/sec
    // 15..6s  -> 3 pulses/sec
    // 5..1s   -> 5 rapid urgent pulses/sec + high louder alert accents
    const pulses = secondsLeft <= 5 ? 5 : secondsLeft <= 15 ? 3 : 2;
    const intervalMs = Math.floor(1000 / pulses);

    for (let p = 0; p < pulses; p++) {
      this.scheduleTimer(() => {
        if (!this.enabled) return;
        this.fireSuspensePulse(secondsLeft, p === 0, progress);
      }, p * intervalMs);
    }
  }

  private fireSuspensePulse(secondsLeft: number, isDownbeat: boolean, progress: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const isFinalFive = secondsLeft <= 5;
    const isMidTension = secondsLeft <= 15 && secondsLeft > 5;

    // 1. Deep heartbeat / tympani pulse on downbeats (and rapid double-thump in final 5s)
    if (isDownbeat || isFinalFive) {
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = 'sine';
      const startPitch = isFinalFive ? 155 : isMidTension ? 125 : 105;
      bassOsc.frequency.setValueAtTime(startPitch, now);
      bassOsc.frequency.exponentialRampToValueAtTime(48, now + 0.14);

      const bassVol = isFinalFive ? (isDownbeat ? 0.52 : 0.36) : 0.22 + progress * 0.18;
      bassGain.gain.setValueAtTime(0.001, now);
      bassGain.gain.linearRampToValueAtTime(bassVol, now + 0.01);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

      bassOsc.connect(bassGain);
      bassGain.connect(this.masterGain);
      bassOsc.start(now);
      bassOsc.stop(now + 0.17);
      this.trackNode(bassOsc, 220);
      this.trackNode(bassGain, 220);
    }

    // 2. Sharp suspense clock/synth tick (gets higher, brighter, and louder)
    const tickOsc = ctx.createOscillator();
    const tickGain = ctx.createGain();
    tickOsc.type = isFinalFive ? 'sawtooth' : 'triangle';

    const baseTickPitch = isFinalFive
      ? isDownbeat
        ? 1174.66 // D6
        : 987.77 // B5
      : isMidTension
        ? isDownbeat
          ? 783.99 // G5
          : 659.25 // E5
        : isDownbeat
          ? 587.33 // D5
          : 440.0; // A4

    tickOsc.frequency.setValueAtTime(baseTickPitch, now);
    tickOsc.frequency.exponentialRampToValueAtTime(baseTickPitch * 0.85, now + 0.08);

    const tickVol = isFinalFive
      ? isDownbeat
        ? 0.34
        : 0.24
      : isMidTension
        ? 0.16 + progress * 0.08
        : 0.1 + progress * 0.06;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = isFinalFive ? 1800 : 1200;
    filter.Q.value = 1.4;

    tickGain.gain.setValueAtTime(0.001, now);
    tickGain.gain.linearRampToValueAtTime(tickVol, now + 0.006);
    tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    tickOsc.connect(filter);
    filter.connect(tickGain);
    tickGain.connect(this.masterGain);
    tickOsc.start(now);
    tickOsc.stop(now + 0.1);
    this.trackNode(tickOsc, 150);
    this.trackNode(filter, 150);
    this.trackNode(tickGain, 150);
  }

  // 2. Correct answer: bright ascending game-show victory fanfare + synthesized applause
  public playCorrect(): void {
    this.stopAll();
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    // Celebratory ascending arpeggio: C5 -> E5 -> G5 -> C6 -> E6
    const notes = [
      { freq: 523.25, time: 0.0, dur: 0.22 },
      { freq: 659.25, time: 0.09, dur: 0.22 },
      { freq: 783.99, time: 0.18, dur: 0.24 },
      { freq: 1046.5, time: 0.28, dur: 0.65 },
      { freq: 1318.51, time: 0.32, dur: 0.6 },
    ];

    notes.forEach(({ freq, time, dur }) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc1.type = 'triangle';
      osc2.type = 'sawtooth';
      osc1.frequency.setValueAtTime(freq, now + time);
      osc2.frequency.setValueAtTime(freq * 1.003, now + time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(3400, now + time);

      gain.gain.setValueAtTime(0.001, now + time);
      gain.gain.linearRampToValueAtTime(0.24, now + time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain!);

      osc1.start(now + time);
      osc2.start(now + time);
      osc1.stop(now + time + dur + 0.02);
      osc2.stop(now + time + dur + 0.02);

      this.trackNode(osc1, (time + dur + 0.1) * 1000);
      this.trackNode(osc2, (time + dur + 0.1) * 1000);
      this.trackNode(filter, (time + dur + 0.1) * 1000);
      this.trackNode(gain, (time + dur + 0.1) * 1000);
    });

    // Synthesized warm crowd applause starting right at the peak chord
    if (this.noiseBuffer) {
      const applauseStart = now + 0.22;
      const applauseDur = 1.9;

      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = this.noiseBuffer;

      const bandFilter = ctx.createBiquadFilter();
      bandFilter.type = 'bandpass';
      bandFilter.frequency.setValueAtTime(1750, applauseStart);
      bandFilter.Q.setValueAtTime(0.7, applauseStart);

      const applauseGain = ctx.createGain();
      applauseGain.gain.setValueAtTime(0.001, applauseStart);
      applauseGain.gain.linearRampToValueAtTime(0.26, applauseStart + 0.18);
      applauseGain.gain.setValueAtTime(0.24, applauseStart + 0.85);
      applauseGain.gain.exponentialRampToValueAtTime(0.001, applauseStart + applauseDur);

      noiseSrc.connect(bandFilter);
      bandFilter.connect(applauseGain);
      applauseGain.connect(this.masterGain);

      noiseSrc.start(applauseStart);
      noiseSrc.stop(applauseStart + applauseDur + 0.05);
      this.trackNode(noiseSrc, 2300);
      this.trackNode(bandFilter, 2300);
      this.trackNode(applauseGain, 2300);

      // Individual foreground hand-clap bursts for realistic classroom applause texture
      for (let i = 0; i < 16; i++) {
        const delayMs = 240 + i * 95 + Math.random() * 40;
        this.scheduleTimer(() => {
          if (!this.enabled || !this.ctx || !this.masterGain || !this.noiseBuffer) return;
          const t = this.ctx.currentTime;
          const clap = this.ctx.createBufferSource();
          clap.buffer = this.noiseBuffer;
          const f = this.ctx.createBiquadFilter();
          f.type = 'bandpass';
          f.frequency.value = 1200 + Math.random() * 1400;
          f.Q.value = 1.8;
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.001, t);
          g.gain.linearRampToValueAtTime(0.18 * (1 - i / 22), t + 0.004);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
          clap.connect(f);
          f.connect(g);
          g.connect(this.masterGain);
          clap.start(t, Math.random() * 0.5, 0.07);
          this.trackNode(clap, 120);
          this.trackNode(f, 120);
          this.trackNode(g, 120);
        }, delayMs);
      }
    }
  }

  // 3. Wrong answer: dramatic descending game-show loss motif
  public playWrong(): void {
    this.stopAll();
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const steps = [
      { freq: 311.13, time: 0.0, dur: 0.24 }, // Eb4
      { freq: 277.18, time: 0.22, dur: 0.24 }, // C#4
      { freq: 246.94, time: 0.44, dur: 0.26 }, // B3
      { freq: 146.83, time: 0.68, dur: 0.72 }, // D3 deep dramatic resolve
    ];

    steps.forEach(({ freq, time, dur }) => {
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      sub.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + time);
      sub.frequency.setValueAtTime(freq * 0.5, now + time);

      // Slight expressive downward bend on final note
      if (time > 0.6) {
        osc.frequency.linearRampToValueAtTime(freq * 0.94, now + time + dur);
        sub.frequency.linearRampToValueAtTime(freq * 0.47, now + time + dur);
      }

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(950, now + time);
      filter.frequency.exponentialRampToValueAtTime(320, now + time + dur);

      gain.gain.setValueAtTime(0.001, now + time);
      gain.gain.linearRampToValueAtTime(0.32, now + time + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur);

      osc.connect(filter);
      sub.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(now + time);
      sub.start(now + time);
      osc.stop(now + time + dur + 0.02);
      sub.stop(now + time + dur + 0.02);

      this.trackNode(osc, (time + dur + 0.1) * 1000);
      this.trackNode(sub, (time + dur + 0.1) * 1000);
      this.trackNode(filter, (time + dur + 0.1) * 1000);
      this.trackNode(gain, (time + dur + 0.1) * 1000);
    });
  }

  // 4. Time's up: short dramatic ending tone
  public playTimeout(): void {
    this.stopAll();
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const hits = [
      { freq: 440.0, time: 0.0, dur: 0.22 },
      { freq: 293.66, time: 0.2, dur: 0.55 },
    ];

    hits.forEach(({ freq, time, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + time);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.88, now + time + dur);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now + time);
      filter.frequency.exponentialRampToValueAtTime(420, now + time + dur);

      gain.gain.setValueAtTime(0.001, now + time);
      gain.gain.linearRampToValueAtTime(0.32, now + time + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(now + time);
      osc.stop(now + time + dur + 0.02);

      this.trackNode(osc, (time + dur + 0.1) * 1000);
      this.trackNode(filter, (time + dur + 0.1) * 1000);
      this.trackNode(gain, (time + dur + 0.1) * 1000);
    });
  }

  // 5. Transition to a new question: crisp dramatic chime
  public playTransition(): void {
    this.stopAll();
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const notes = [
      { freq: 440.0, time: 0.0, dur: 0.16 },
      { freq: 659.25, time: 0.08, dur: 0.28 },
    ];

    notes.forEach(({ freq, time, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + time);

      gain.gain.setValueAtTime(0.001, now + time);
      gain.gain.linearRampToValueAtTime(0.2, now + time + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur);

      osc.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(now + time);
      osc.stop(now + time + dur + 0.02);

      this.trackNode(osc, (time + dur + 0.1) * 1000);
      this.trackNode(gain, (time + dur + 0.1) * 1000);
    });
  }
}

export const soundEngine = new SoundEngine();
