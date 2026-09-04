/**
 * Web Audio API Trap Metal Sound Generator & Audio Controller
 * Ensures immediate, visceral audio playback for all tracks in any browser environment
 */

class TrapMetalAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private currentTrackId: string | null = null;
  private timerId: number | null = null;
  private gainNode: GainNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private distortionNode: WaveShaperNode | null = null;
  private volume: number = 0.8;
  private listeners: Array<(state: { isPlaying: boolean; trackId: string | null; currentTime: number }) => void> = [];
  private currentTime: number = 0;
  private trackDuration: number = 160;

  constructor() {
    // Lazy initialized on first user interaction to comply with browser autoplay policies
  }

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();

      // Master Gain
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);

      // Analyser for UI visualizers
      this.analyserNode = this.ctx.createAnalyser();
      this.analyserNode.fftSize = 64;

      // Heavy WaveShaper Distortion Curve for guitar chugs
      this.distortionNode = this.ctx.createWaveShaper();
      this.distortionNode.curve = this.makeDistortionCurve(45);
      this.distortionNode.oversample = '4x';

      this.gainNode.connect(this.analyserNode);
      this.analyserNode.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private makeDistortionCurve(amount: number = 40): Float32Array {
    const k = typeof amount === 'number' ? amount : 50;
    const n_samples = 44100;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  public subscribe(cb: (state: { isPlaying: boolean; trackId: string | null; currentTime: number }) => void) {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }

  private notify() {
    this.listeners.forEach((l) =>
      l({
        isPlaying: this.isPlaying,
        trackId: this.currentTrackId,
        currentTime: this.currentTime,
      })
    );
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyserNode;
  }

  public playTrack(trackId: string, duration: number = 160, bpm: number = 140, key: string = 'E Minor') {
    this.initContext();
    if (!this.ctx || !this.gainNode) return;

    if (this.currentTrackId === trackId && this.isPlaying) {
      return;
    }

    this.stopPlayback();
    this.currentTrackId = trackId;
    this.trackDuration = duration;
    this.currentTime = 0;
    this.isPlaying = true;
    this.notify();

    // Start audio synthesis loop representing Thraxx trap metal guitar riff & 808
    this.startTrapMetalLoop(bpm, key);

    // Track timer
    this.timerId = window.setInterval(() => {
      this.currentTime += 1;
      if (this.currentTime >= this.trackDuration) {
        this.currentTime = 0; // loop
      }
      this.notify();
    }, 1000);
  }

  public pause() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.notify();
  }

  public resume() {
    if (!this.currentTrackId) return;
    this.initContext();
    this.isPlaying = true;
    this.startTrapMetalLoop(140, 'E Minor');

    this.timerId = window.setInterval(() => {
      this.currentTime += 1;
      if (this.currentTime >= this.trackDuration) {
        this.currentTime = 0;
      }
      this.notify();
    }, 1000);
    this.notify();
  }

  public seek(seconds: number) {
    this.currentTime = Math.max(0, Math.min(this.trackDuration, seconds));
    this.notify();
  }

  public stopPlayback() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.notify();
  }

  /**
   * Generates aggressive rhythmic pulses:
   * Heavy 808 bass slides + distorted guitar power chord chugs + hi-hat bursts + gun-cock FX
   */
  private startTrapMetalLoop(bpm: number, key: string) {
    if (!this.ctx || !this.gainNode || !this.distortionNode) return;

    const intervalMs = (60 / bpm) * 1000;
    let step = 0;

    // Pitch mapping according to key
    const baseFreq = key.includes('F#') ? 46.25 : key.includes('C#') ? 34.65 : key.includes('C') ? 32.7 : key.includes('G') ? 49.0 : 41.2; // E1 ~ 41.2Hz

    const loopStep = () => {
      if (!this.isPlaying || !this.ctx || !this.gainNode || !this.distortionNode) return;

      const now = this.ctx.currentTime;

      // 1. Pounding 808 Bass on beats 0, 4, 7, 10
      if (step % 4 === 0 || step % 16 === 10) {
        this.trigger808(baseFreq, now);
      }

      // 2. Heavy Distorted Guitar Chug (Power Chords)
      if (step % 2 === 0) {
        const chordFreq = baseFreq * 2 * (step % 8 === 6 ? 1.059 : 1); // slight half-step evil riff
        this.triggerGuitarChug(chordFreq, now);
      }

      // 3. Crisp Trap Hi-Hats & Snare
      this.triggerHiHat(now, step % 8 === 4 ? 0.3 : 0.15);

      // Hard Snare on beats 4 and 12
      if (step % 8 === 4) {
        this.triggerSnare(now);
      }

      step = (step + 1) % 32;

      if (this.isPlaying) {
        setTimeout(loopStep, intervalMs / 2); // 8th note resolution
      }
    };

    loopStep();
  }

  private trigger808(freq: number, time: number) {
    if (!this.ctx || !this.gainNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Pitch drop envelope for massive 808 punch
    osc.frequency.setValueAtTime(freq * 2.8, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.08);
    osc.frequency.setValueAtTime(freq, time + 0.35);

    gain.gain.setValueAtTime(0.7, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.45);

    osc.connect(gain);
    gain.connect(this.gainNode);

    osc.start(time);
    osc.stop(time + 0.5);
  }

  private triggerGuitarChug(freq: number, time: number) {
    if (!this.ctx || !this.gainNode || !this.distortionNode) return;

    // Dual detuned saw oscillators for thick heavy thrash tone
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, time);

    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(freq * 1.5, time); // 5th power chord

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, time);
    filter.frequency.exponentialRampToValueAtTime(250, time + 0.15);

    subGain.gain.setValueAtTime(0.25, time);
    subGain.gain.exponentialRampToValueAtTime(0.01, time + 0.18);

    osc1.connect(this.distortionNode);
    osc2.connect(this.distortionNode);
    this.distortionNode.connect(filter);
    filter.connect(subGain);
    subGain.connect(this.gainNode);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + 0.2);
    osc2.stop(time + 0.2);
  }

  private triggerHiHat(time: number, volume: number) {
    if (!this.ctx || !this.gainNode) return;
    // High-pass filtered noise
    const bufferSize = this.ctx.sampleRate * 0.05;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 7000;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.gainNode);

    noise.start(time);
    noise.stop(time + 0.05);
  }

  private triggerSnare(time: number) {
    if (!this.ctx || !this.gainNode) return;
    // Snare tone + noise snap
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, time);
    osc.frequency.exponentialRampToValueAtTime(60, time + 0.1);

    oscGain.gain.setValueAtTime(0.4, time);
    oscGain.gain.exponentialRampToValueAtTime(0.01, time + 0.1);

    osc.connect(oscGain);
    oscGain.connect(this.gainNode);

    osc.start(time);
    osc.stop(time + 0.12);

    // Snare snap noise
    const bufferSize = this.ctx.sampleRate * 0.12;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.35, time);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.12);

    noise.connect(noiseGain);
    noiseGain.connect(this.gainNode);

    noise.start(time);
    noise.stop(time + 0.13);
  }

  // Gun cock FX for interactive button feel
  public playGunCock() {
    this.initContext();
    if (!this.ctx || !this.gainNode) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.setValueAtTime(660, now + 0.04);
    osc.frequency.setValueAtTime(880, now + 0.08);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(this.gainNode);

    osc.start(now);
    osc.stop(now + 0.16);
  }
}

export const audioEngine = new TrapMetalAudioEngine();
