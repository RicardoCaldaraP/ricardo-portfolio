/**
 * Sound manager. Everything is synthesized with the Web Audio API.
 *
 * Design principles:
 *   - Layer multiple simple oscillators + filtered noise to build richer
 *     timbres than a single tone can achieve.
 *   - Randomize pitch/gain per play by a few percent so nothing feels
 *     robotic when triggered rapidly.
 *   - Route everything through a small synthesized reverb (a decaying
 *     white-noise impulse response fed into a ConvolverNode) so sounds
 *     have a natural spatial tail without heavy assets.
 */

class SoundManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private enabled = false;
  private unlocked = false;

  // Music state
  private musicEnabled = false;
  private musicPlaying = false;
  private musicPad: OscillatorNode[] = [];
  private musicMasterGain: GainNode | null = null;
  private musicMelodyTimer: number | null = null;
  private musicChordTimer: number | null = null;
  private currentChordIndex = 0;
  /** 0..1 — user-controlled music volume. Default 0.5. */
  private musicVolume = 0.5;

  // Optional user-provided audio file
  private preferredMusicUrl: string | null = null;
  private musicAudioBuffer: AudioBuffer | null = null;
  private musicAudioLoading = false;
  private musicAudioSource: AudioBufferSourceNode | null = null;
  /** true = a valid audio file has been decoded and should be used instead of synth */
  private useFileForMusic = false;

  isEnabled(): boolean {
    return this.enabled;
  }

  isMusicEnabled(): boolean {
    return this.musicEnabled;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (enabled) {
      this.ensureContext();
      this.resumeIfSuspended();
    }
  }

  setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (enabled) {
      this.ensureContext();
      this.resumeIfSuspended();
      // If a music file was preferred but not loaded yet, kick off loading
      // and start (either the file when it lands, or the synth immediately).
      void this.tryLoadMusicFile();
      this.startMusic();
    } else {
      this.stopMusic();
    }
  }

  /**
   * Register a URL to try first before falling back to synthesized music.
   * If the file loads successfully it becomes the default music source.
   * If the fetch or decode fails (e.g. 404), the synth loop is used.
   */
  setPreferredMusicUrl(url: string | null): void {
    this.preferredMusicUrl = url;
    // Best-effort preload — non-blocking
    if (url) void this.tryLoadMusicFile();
  }

  private async tryLoadMusicFile(): Promise<void> {
    if (
      !this.preferredMusicUrl ||
      this.musicAudioBuffer !== null ||
      this.musicAudioLoading
    ) {
      return;
    }
    this.ensureContext();
    if (!this.ctx) return;
    this.musicAudioLoading = true;
    try {
      const res = await fetch(this.preferredMusicUrl);
      if (!res.ok) return; // 404 → synth fallback
      const arrayBuffer = await res.arrayBuffer();
      const buffer = await this.ctx.decodeAudioData(arrayBuffer);
      this.musicAudioBuffer = buffer;
      this.useFileForMusic = true;
      // If music was requested and is currently playing the synth version,
      // seamlessly hand off to the file so the user gets what they asked for.
      if (this.musicEnabled && this.musicPlaying) {
        this.stopMusic();
        this.startMusic();
      }
    } catch {
      /* ignore — synth fallback */
    } finally {
      this.musicAudioLoading = false;
    }
  }

  /** Volume from 0..1. Applied to the music bus in real time. */
  setMusicVolume(v: number): void {
    this.musicVolume = Math.max(0, Math.min(1, v));
    if (this.musicMasterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.musicMasterGain.gain.cancelScheduledValues(now);
      this.musicMasterGain.gain.setValueAtTime(
        this.musicMasterGain.gain.value,
        now,
      );
      this.musicMasterGain.gain.linearRampToValueAtTime(this.musicVolume, now + 0.12);
    }
  }

  getMusicVolume(): number {
    return this.musicVolume;
  }

  /**
   * Called from the first user gesture (click/keydown/touchstart) so the
   * AudioContext is allowed to start. Safe to call multiple times.
   */
  unlock(): void {
    if (this.unlocked) return;
    this.ensureContext();
    this.resumeIfSuspended();
    this.unlocked = true;
  }

  private resumeIfSuspended(): void {
    if (this.ctx?.state === 'suspended') {
      this.ctx.resume().catch(() => {
        /* ignore */
      });
    }
  }

  private ensureContext(): void {
    if (this.ctx) return;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new Ctx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.5;
      this.masterGain.connect(this.ctx.destination);

      // A tiny synthetic reverb — pumps a bit of ambience into every sound
      // for warmth without any external asset.
      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this.buildImpulseResponse(0.9, 2.4);
      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.28;
      this.convolver.connect(this.reverbSend).connect(this.masterGain);
    } catch {
      /* AudioContext unavailable — silently no-op */
    }
  }

  /**
   * Synthesizes a short decaying-noise impulse response — the input for
   * the reverb ConvolverNode. Sounds close enough to a small room to make
   * synthesized ticks/clicks feel physical rather than dry.
   */
  private buildImpulseResponse(duration: number, decay: number): AudioBuffer {
    const ctx = this.ctx!;
    const length = ctx.sampleRate * duration;
    const buf = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = buf.getChannelData(c);
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env;
      }
    }
    return buf;
  }

  /* ------------------------------ Primitives ------------------------------ */

  private randomize(base: number, variance = 0.05): number {
    return base * (1 + (Math.random() - 0.5) * variance * 2);
  }

  /**
   * A short pitched click — filtered noise burst that behaves like a
   * finger tapping wood or a switch flicking.
   */
  private playClick(when: number, freq: number, gain: number, decay = 0.06): void {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    // Filtered noise: short burst through a bandpass at `freq`
    const buffer = ctx.createBuffer(1, 1400, 44100);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const env = Math.pow(1 - i / data.length, 3);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq;
    bp.Q.value = 4;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(gain, when + 0.003);
    g.gain.exponentialRampToValueAtTime(0.001, when + decay);

    src.connect(bp).connect(g);
    g.connect(this.masterGain);
    if (this.convolver) g.connect(this.convolver);
    src.start(when);
    src.stop(when + decay + 0.02);
  }

  /**
   * A slow filtered-noise creak — for hinges, paper turning, etc.
   */
  private playCreak(when: number, duration: number, gain: number, startFreq = 700, endFreq = 1200): void {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    const length = Math.max(1, Math.floor(duration * ctx.sampleRate));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      const env = Math.sin((Math.PI * i) / length) * 0.6 + 0.4 * Math.pow(1 - i / length, 1.2);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(startFreq, when);
    bp.frequency.exponentialRampToValueAtTime(endFreq, when + duration);
    bp.Q.value = 6;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(gain, when + 0.03);
    g.gain.linearRampToValueAtTime(0, when + duration);

    src.connect(bp).connect(g);
    g.connect(this.masterGain);
    if (this.convolver) g.connect(this.convolver);
    src.start(when);
    src.stop(when + duration + 0.02);
  }

  /**
   * A grounded thud — low sine tone + very-low-passed noise for weight.
   */
  private playThud(when: number, gain: number): void {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    // Low-frequency sine
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, when);
    osc.frequency.exponentialRampToValueAtTime(70, when + 0.18);
    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(gain * 0.7, when);
    oscGain.gain.exponentialRampToValueAtTime(0.001, when + 0.22);
    osc.connect(oscGain);
    oscGain.connect(this.masterGain);
    if (this.convolver) oscGain.connect(this.convolver);
    osc.start(when);
    osc.stop(when + 0.24);

    // Low-passed noise thump
    const buffer = ctx.createBuffer(1, 4200, 44100);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const env = Math.pow(1 - i / data.length, 3.5);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 320;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain * 0.85, when);
    g.gain.exponentialRampToValueAtTime(0.001, when + 0.18);
    src.connect(lp).connect(g);
    g.connect(this.masterGain);
    if (this.convolver) g.connect(this.convolver);
    src.start(when);
    src.stop(when + 0.22);
  }

  /* ------------------------------ Public events ------------------------------ */

  /** A soft wood tap — used for door hover. */
  playDoorHover(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.playClick(now, this.randomize(3200, 0.12), 0.14, 0.06);
    this.playClick(now + 0.006, this.randomize(1800, 0.15), 0.09, 0.05);
  }

  /** Handle click + creak + thud — used for opening a door. */
  playDoorOpen(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    // Metal-ish latch click
    this.playClick(now, this.randomize(2600, 0.08), 0.22, 0.08);
    // Wood creak of the hinge
    this.playCreak(now + 0.02, 0.32, 0.14, this.randomize(750, 0.1), this.randomize(1400, 0.08));
    // Body of the door catching air / hitting frame
    this.playThud(now + 0.28, 0.32);
  }

  /** Two-burst paper corner turn — used when a modal opens or closes. */
  playPaperFlip(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Two overlapping paper bursts of slightly different tone
    for (let n = 0; n < 2; n++) {
      const at = now + n * 0.045;
      const buffer = ctx.createBuffer(1, 5200, 44100);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const env = Math.sin((Math.PI * i) / data.length) * Math.pow(1 - i / data.length, 1.2);
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = n === 0 ? 2400 : 3600;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = n === 0 ? 4200 : 5400;
      bp.Q.value = 0.8;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(0.16, at + 0.006);
      g.gain.exponentialRampToValueAtTime(0.001, at + 0.16);
      src.connect(hp).connect(bp).connect(g);
      g.connect(this.masterGain);
      if (this.convolver) g.connect(this.convolver);
      src.start(at);
      src.stop(at + 0.18);
    }
  }

  /** Tiny mode-switch tick — used by the sound toggle itself. */
  playToggleClick(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.playClick(now, 1500, 0.14, 0.06);
  }

  /* ------------------------------- Music ---------------------------------- */

  /**
   * Cheerful loop. Movement matters — a static drone always feels sad, so
   * this version has:
   *   - A C major CHORD PROGRESSION (I - V - vi - IV: C - G - Am - F).
   *     Three pad oscillators glide between chord voicings every ~5 seconds
   *     for constant harmonic motion.
   *   - A brighter, faster music-box melody in the C5-C6 octave, with a
   *     bell-like tone (fundamental + 2nd harmonic + subtle 3rd), short
   *     decay, biased toward the current chord's tones.
   *   - A soft bass root note on each chord change to anchor the harmony.
   *   - Much less reverb send so the sound doesn't feel distant / lonely.
   */

  private readonly chordProgression: number[][] = [
    // Voice-led triads in a compact range so glides between them stay small
    [130.81, 164.81, 196.0],   // C major   — C3 E3 G3
    [123.47, 146.83, 196.0],   // G major   — B2 D3 G3
    [130.81, 164.81, 220.0],   // A minor   — C3 E3 A3
    [130.81, 174.61, 220.0],   // F major   — C3 F3 A3
  ];

  private readonly bassProgression: number[] = [
    65.41, // C2 — root of C
    98.0,  // G2 — root of G
    110.0, // A2 — root of Am
    87.31, // F2 — root of F
  ];

  private startMusic(): void {
    if (this.musicPlaying || !this.ctx || !this.masterGain) return;
    if (this.useFileForMusic && this.musicAudioBuffer) {
      this.startFileMusic();
      return;
    }
    this.startSynthMusic();
  }

  private startFileMusic(): void {
    if (!this.ctx || !this.masterGain || !this.musicAudioBuffer) return;
    this.musicPlaying = true;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0, now);
    bus.gain.linearRampToValueAtTime(this.musicVolume, now + 1.4);
    bus.connect(this.masterGain);
    this.musicMasterGain = bus;

    const src = ctx.createBufferSource();
    src.buffer = this.musicAudioBuffer;
    src.loop = true;
    src.connect(bus);
    src.start();
    this.musicAudioSource = src;
  }

  private startSynthMusic(): void {
    if (this.musicPlaying || !this.ctx || !this.masterGain) return;
    this.musicPlaying = true;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    this.currentChordIndex = 0;

    // Music bus with user-controlled volume — fade in
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0, now);
    bus.gain.linearRampToValueAtTime(this.musicVolume, now + 2);
    bus.connect(this.masterGain);
    this.musicMasterGain = bus;

    // A dedicated (small) reverb send just for the music — pad breathes
    // gently but the melody doesn't feel far away.
    if (this.convolver) {
      const send = ctx.createGain();
      send.gain.value = 0.12;
      bus.connect(send).connect(this.convolver);
    }

    // Warm static lowpass over the pad (no LFO — that was the horror)
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2200;
    lp.Q.value = 0.4;

    const padMix = ctx.createGain();
    padMix.gain.value = 0.11;
    lp.connect(padMix).connect(bus);

    // Three triangle oscillators — they'll glide between chord voicings
    const firstChord = this.chordProgression[0];
    for (let i = 0; i < 3; i++) {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = firstChord[i];
      osc.detune.value = (Math.random() - 0.5) * 4;
      osc.connect(lp);
      osc.start();
      this.musicPad.push(osc);
    }

    // Kick off both schedulers
    this.musicMelodyTimer = window.setTimeout(() => this.scheduleMelodyNote(), 1200);
    this.musicChordTimer = window.setTimeout(() => this.scheduleChordChange(), 5000);
  }

  /** Glide the pad oscillators to the next chord's voicing over 1.6s. */
  private scheduleChordChange(): void {
    if (!this.musicPlaying || !this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    this.currentChordIndex = (this.currentChordIndex + 1) % this.chordProgression.length;
    const chord = this.chordProgression[this.currentChordIndex];

    // Smoothly glide each oscillator to its new note — no clicks
    this.musicPad.forEach((osc, i) => {
      const target = chord[i];
      osc.frequency.cancelScheduledValues(now);
      osc.frequency.setValueAtTime(osc.frequency.value, now);
      osc.frequency.exponentialRampToValueAtTime(target, now + 1.6);
    });

    // Play the bass root of the new chord
    this.playBassNote(this.bassProgression[this.currentChordIndex]);

    this.musicChordTimer = window.setTimeout(() => this.scheduleChordChange(), 5200);
  }

  private playBassNote(freq: number): void {
    if (!this.ctx || !this.musicMasterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
    osc.connect(g).connect(this.musicMasterGain);
    osc.start(now);
    osc.stop(now + 2.0);
  }

  private scheduleMelodyNote(): void {
    if (!this.musicPlaying) return;

    // Pick notes from the current chord's tones (safe) or nearby scale
    // notes (motion). Everything in C major key across all four chords.
    const chord = this.chordProgression[this.currentChordIndex];
    // Shift chord tones up two octaves for music-box register
    const chordTones = chord.map((f) => f * 4);   // ~C5 range
    const higherChord = chord.map((f) => f * 8);  // ~C6 range for sparkle
    const scale = [523.25, 587.33, 659.25, 698.46, 784, 880, 987.77];
    // 60% chord tones, 25% higher octave chord tone, 15% scale note
    const roll = Math.random();
    let freq: number;
    if (roll < 0.6) freq = chordTones[Math.floor(Math.random() * chordTones.length)];
    else if (roll < 0.85) freq = higherChord[Math.floor(Math.random() * higherChord.length)];
    else freq = scale[Math.floor(Math.random() * scale.length)];

    // 15% silences so it doesn't feel mechanical
    if (Math.random() > 0.15) this.playMelodyNote(freq);
    // Faster tempo — 0.9-1.9s
    const delay = 900 + Math.random() * 1000;
    this.musicMelodyTimer = window.setTimeout(() => this.scheduleMelodyNote(), delay);
  }

  /** Music-box tone: fundamental + 2nd harmonic (bell) + subtle 3rd. */
  private playMelodyNote(freq: number): void {
    if (!this.ctx || !this.musicMasterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Fundamental — triangle, warm and cheerful
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
    gain.connect(this.musicMasterGain);

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 1.2);

    // 2nd harmonic — bell shimmer
    const harm = ctx.createOscillator();
    harm.type = 'sine';
    harm.frequency.value = freq * 2;
    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0, now);
    harmGain.gain.linearRampToValueAtTime(0.07, now + 0.005);
    harmGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
    harm.connect(harmGain).connect(this.musicMasterGain);
    harm.start(now);
    harm.stop(now + 0.9);

    // 3rd harmonic — subtle sparkle at the top
    const spark = ctx.createOscillator();
    spark.type = 'sine';
    spark.frequency.value = freq * 3;
    const sparkGain = ctx.createGain();
    sparkGain.gain.setValueAtTime(0, now);
    sparkGain.gain.linearRampToValueAtTime(0.03, now + 0.005);
    sparkGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    spark.connect(sparkGain).connect(this.musicMasterGain);
    spark.start(now);
    spark.stop(now + 0.5);
  }

  private stopMusic(): void {
    if (!this.musicPlaying) return;
    this.musicPlaying = false;
    if (this.musicMelodyTimer !== null) {
      clearTimeout(this.musicMelodyTimer);
      this.musicMelodyTimer = null;
    }
    if (this.musicChordTimer !== null) {
      clearTimeout(this.musicChordTimer);
      this.musicChordTimer = null;
    }
    if (this.musicMasterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.musicMasterGain.gain.cancelScheduledValues(now);
      this.musicMasterGain.gain.setValueAtTime(this.musicMasterGain.gain.value, now);
      this.musicMasterGain.gain.linearRampToValueAtTime(0, now + 1.2);
    }
    const pad = this.musicPad.slice();
    const src = this.musicAudioSource;
    this.musicPad = [];
    this.musicMasterGain = null;
    this.musicAudioSource = null;
    setTimeout(() => {
      for (const osc of pad) {
        try { osc.stop(); } catch { /* ignore */ }
      }
      if (src) {
        try { src.stop(); } catch { /* ignore */ }
      }
    }, 1400);
  }
}

export const sound = new SoundManager();

/**
 * Attach one-shot listeners to unlock the AudioContext on the first user
 * gesture. Browsers block AudioContext.start() until then, so unless we
 * unlock here the first hover-triggered sound would silently fail.
 */
export function installAudioUnlock(): void {
  if (typeof window === 'undefined') return;
  const onGesture = () => {
    sound.unlock();
    window.removeEventListener('pointerdown', onGesture);
    window.removeEventListener('keydown', onGesture);
    window.removeEventListener('touchstart', onGesture);
  };
  window.addEventListener('pointerdown', onGesture, { once: true });
  window.addEventListener('keydown', onGesture, { once: true });
  window.addEventListener('touchstart', onGesture, { once: true });
}
