export type ScaleType = 'slendro' | 'pelog';
export type EnsembleStyle = 'javanese' | 'balinese';

export interface NoteDefinition {
  cipher: string;
  name: string;
  shortName: string;
  cents: number;
  freqHz: number;
  keyHint: string;
}

export const SLENDRO_NOTES: NoteDefinition[] = [
  { cipher: '1', name: 'Barang (Ji)', shortName: 'Ji', cents: 0, freqHz: 264.0, keyHint: 'A' },
  { cipher: '2', name: 'Gulu (Ro)', shortName: 'Ro', cents: 238, freqHz: 302.9, keyHint: 'S' },
  { cipher: '3', name: 'Dhadha (Lu)', shortName: 'Lu', cents: 478, freqHz: 348.0, keyHint: 'D' },
  { cipher: '5', name: 'Lima (Ma)', shortName: 'Ma', cents: 720, freqHz: 400.2, keyHint: 'F' },
  { cipher: '6', name: 'Nem (Nem)', shortName: 'Nem', cents: 958, freqHz: 459.1, keyHint: 'G' },
  { cipher: '1̇', name: 'Barang Tinggi', shortName: 'Ji̇', cents: 1200, freqHz: 528.0, keyHint: 'H' },
  { cipher: '2̇', name: 'Gulu Tinggi', shortName: 'Rȯ', cents: 1438, freqHz: 605.8, keyHint: 'J' },
];

export const PELOG_NOTES: NoteDefinition[] = [
  { cipher: '1', name: 'Penunggul (Ji)', shortName: 'Ji', cents: 0, freqHz: 260.0, keyHint: 'A' },
  { cipher: '2', name: 'Gulu (Ro)', shortName: 'Ro', cents: 135, freqHz: 281.1, keyHint: 'S' },
  { cipher: '3', name: 'Dhadha (Lu)', shortName: 'Lu', cents: 285, freqHz: 306.5, keyHint: 'D' },
  { cipher: '4', name: 'Pélog (Pat)', shortName: 'Pat', cents: 555, freqHz: 358.2, keyHint: 'F' },
  { cipher: '5', name: 'Lima (Ma)', shortName: 'Ma', cents: 690, freqHz: 387.3, keyHint: 'G' },
  { cipher: '6', name: 'Nem (Nem)', shortName: 'Nem', cents: 835, freqHz: 421.1, keyHint: 'H' },
  { cipher: '7', name: 'Barang (Pi)', shortName: 'Pi', cents: 1065, freqHz: 481.0, keyHint: 'J' },
];

class GamelanAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private reverbSend: GainNode | null = null;
  private isMuted = false;
  private volume = 0.8;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 4;
      this.compressor.attack.value = 0.005;
      this.compressor.release.value = 0.15;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume;

      // Subtle pendopo acoustic room ambience using short feedback delay network
      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.22;

      const delayL = this.ctx.createDelay();
      delayL.delayTime.value = 0.055;
      const delayR = this.ctx.createDelay();
      delayR.delayTime.value = 0.083;

      const fbL = this.ctx.createGain();
      fbL.gain.value = 0.28;
      const fbR = this.ctx.createGain();
      fbR.gain.value = 0.26;

      const roomFilter = this.ctx.createBiquadFilter();
      roomFilter.type = 'lowpass';
      roomFilter.frequency.value = 2600;

      this.reverbSend.connect(delayL);
      this.reverbSend.connect(delayR);
      delayL.connect(fbL);
      fbL.connect(delayR);
      delayR.connect(fbR);
      fbR.connect(delayL);

      delayL.connect(roomFilter);
      delayR.connect(roomFilter);
      roomFilter.connect(this.compressor);

      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.02);
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.02);
    }
  }

  private routeNode(node: AudioNode, sendAmount = 0.22): void {
    if (!this.compressor || !this.reverbSend || !this.ctx) return;
    node.connect(this.compressor);
    if (sendAmount > 0) {
      const send = this.ctx.createGain();
      send.gain.value = sendAmount;
      node.connect(send);
      send.connect(this.reverbSend);
    }
  }

  public playSaron(freqHz: number, style: EnsembleStyle = 'javanese', octaveShift = 1): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const baseFreq = freqHz * octaveShift;

    const noteGain = ctx.createGain();
    const decay = style === 'balinese' ? 1.5 : 2.1;
    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.linearRampToValueAtTime(0.42, now + 0.004);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    // Primary bronze bar harmonic
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(baseFreq, now);
    osc1.connect(noteGain);

    // Inharmonic bar overtone (2.756x characteristic of rectangular bronze bar)
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(baseFreq * 2.756, now);
    const over2Gain = ctx.createGain();
    over2Gain.gain.setValueAtTime(0.18, now);
    over2Gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc2.connect(over2Gain);
    over2Gain.connect(noteGain);

    // High metallic shimmer partial
    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(baseFreq * 5.4, now);
    const over3Gain = ctx.createGain();
    over3Gain.gain.setValueAtTime(0.06, now);
    over3Gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc3.connect(over3Gain);
    over3Gain.connect(noteGain);

    // Balinese paired pengisep/pengumbang ombak shimmer (~6 Hz beat)
    if (style === 'balinese') {
      const oscPair = ctx.createOscillator();
      oscPair.type = 'sine';
      oscPair.frequency.setValueAtTime(baseFreq + 6.2, now);
      const pairGain = ctx.createGain();
      pairGain.gain.setValueAtTime(0.65, now);
      oscPair.connect(pairGain);
      pairGain.connect(noteGain);
      oscPair.start(now);
      oscPair.stop(now + decay + 0.05);
    }

    // Wooden mallet transient click
    const clickOsc = ctx.createOscillator();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(baseFreq * 4.2, now);
    clickOsc.frequency.exponentialRampToValueAtTime(baseFreq * 1.4, now + 0.018);
    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(0.24, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);
    clickOsc.connect(clickGain);
    clickGain.connect(noteGain);

    this.routeNode(noteGain, 0.28);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    clickOsc.start(now);

    osc1.stop(now + decay + 0.05);
    osc2.stop(now + 0.32);
    osc3.stop(now + 0.12);
    clickOsc.stop(now + 0.03);
  }

  public playBonang(freqHz: number, style: EnsembleStyle = 'javanese', highOctave = false): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const baseFreq = freqHz * (highOctave ? 2 : 1);
    const decay = style === 'balinese' ? 1.35 : 1.9;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.linearRampToValueAtTime(0.36, now + 0.012);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    // Kettle gong fundamental + octave harmonic
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(baseFreq, now);
    osc1.connect(noteGain);

    const oscOct = ctx.createOscillator();
    oscOct.type = 'sine';
    oscOct.frequency.setValueAtTime(baseFreq * 2.0, now);
    const octGain = ctx.createGain();
    octGain.gain.setValueAtTime(0.32, now);
    octGain.gain.exponentialRampToValueAtTime(0.001, now + decay * 0.55);
    oscOct.connect(octGain);
    octGain.connect(noteGain);

    const oscKettle = ctx.createOscillator();
    oscKettle.type = 'sine';
    oscKettle.frequency.setValueAtTime(baseFreq * 2.96, now);
    const kettleGain = ctx.createGain();
    kettleGain.gain.setValueAtTime(0.11, now);
    kettleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    oscKettle.connect(kettleGain);
    kettleGain.connect(noteGain);

    if (style === 'balinese') {
      const pair = ctx.createOscillator();
      pair.type = 'sine';
      pair.frequency.setValueAtTime(baseFreq + 5.0, now);
      const pg = ctx.createGain();
      pg.gain.value = 0.55;
      pair.connect(pg);
      pg.connect(noteGain);
      pair.start(now);
      pair.stop(now + decay + 0.05);
    }

    this.routeNode(noteGain, 0.34);

    osc1.start(now);
    oscOct.start(now);
    oscKettle.start(now);

    osc1.stop(now + decay + 0.05);
    oscOct.stop(now + decay * 0.6);
    oscKettle.stop(now + 0.3);
  }

  public playKenong(freqHz: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const decay = 2.8;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.linearRampToValueAtTime(0.45, now + 0.015);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    const f1 = ctx.createOscillator();
    f1.type = 'sine';
    f1.frequency.setValueAtTime(freqHz * 0.5, now);
    f1.connect(noteGain);

    const f2 = ctx.createOscillator();
    f2.type = 'sine';
    f2.frequency.setValueAtTime(freqHz, now);
    const f2g = ctx.createGain();
    f2g.gain.setValueAtTime(0.4, now);
    f2g.gain.exponentialRampToValueAtTime(0.001, now + 1.4);
    f2.connect(f2g);
    f2g.connect(noteGain);

    const f3 = ctx.createOscillator();
    f3.type = 'sine';
    f3.frequency.setValueAtTime(freqHz * 1.49, now);
    const f3g = ctx.createGain();
    f3g.gain.setValueAtTime(0.14, now);
    f3g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
    f3.connect(f3g);
    f3g.connect(noteGain);

    this.routeNode(noteGain, 0.38);

    f1.start(now);
    f2.start(now);
    f3.start(now);
    f1.stop(now + decay + 0.05);
    f2.stop(now + 1.45);
    f3.stop(now + 0.7);
  }

  public playKempul(freqHz: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const baseFreq = freqHz * 0.35;
    const decay = 3.2;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.linearRampToValueAtTime(0.48, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    const partials = [
      { mult: 1.0, amp: 1.0 },
      { mult: 1.5, amp: 0.38 },
      { mult: 2.02, amp: 0.25 },
      { mult: 2.94, amp: 0.1 },
    ];

    partials.forEach(({ mult, amp }) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * mult, now);
      const pg = ctx.createGain();
      pg.gain.value = amp;
      osc.connect(pg);
      pg.connect(noteGain);
      osc.start(now);
      osc.stop(now + decay + 0.05);
    });

    this.routeNode(noteGain, 0.4);
  }

  public playGongAgeng(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const fundamental = 64.0;
    const decay = 5.8;

    const masterGong = ctx.createGain();
    masterGong.gain.setValueAtTime(0.001, now);
    masterGong.gain.linearRampToValueAtTime(0.75, now + 0.065);
    masterGong.gain.exponentialRampToValueAtTime(0.001, now + decay);

    // Characteristic ombak (slow breathing pulse ~1.55 Hz)
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 1.55;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 0.18;
    const ombakGain = ctx.createGain();
    ombakGain.gain.value = 0.85;
    lfo.connect(lfoDepth);
    lfoDepth.connect(ombakGain.gain);
    masterGong.connect(ombakGain);

    const modes = [
      { ratio: 1.0, amp: 0.9, dur: decay },
      { ratio: 1.018, amp: 0.5, dur: decay }, // Natural paired shimmer inside single gong
      { ratio: 1.51, amp: 0.36, dur: 3.4 },
      { ratio: 2.0, amp: 0.24, dur: 2.8 },
      { ratio: 2.41, amp: 0.12, dur: 1.5 },
    ];

    modes.forEach(({ ratio, amp, dur }) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(fundamental * ratio, now);
      const pg = ctx.createGain();
      pg.gain.setValueAtTime(amp, now);
      pg.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(pg);
      pg.connect(masterGong);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    });

    // Soft padded mallet thump
    const thump = ctx.createOscillator();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(110, now);
    thump.frequency.exponentialRampToValueAtTime(48, now + 0.12);
    const thumpG = ctx.createGain();
    thumpG.gain.setValueAtTime(0.38, now);
    thumpG.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    thump.connect(thumpG);
    thumpG.connect(masterGong);

    this.routeNode(ombakGain, 0.45);

    lfo.start(now);
    thump.start(now);
    lfo.stop(now + decay + 0.05);
    thump.stop(now + 0.2);
  }

  public playKendhang(stroke: 'dhung' | 'tak' | 'ketipung'): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (stroke === 'dhung') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(68, now + 0.13);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.68, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

      osc.connect(gain);
      this.routeNode(gain, 0.14);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (stroke === 'ketipung') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(290, now);
      osc.frequency.exponentialRampToValueAtTime(155, now + 0.065);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.45, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      osc.connect(gain);
      this.routeNode(gain, 0.12);
      osc.start(now);
      osc.stop(now + 0.2);
    } else {
      // Crisp Tak leather slap
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.035);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);

      // Filtered noise burst for finger snap texture
      const bufferSize = Math.floor(ctx.sampleRate * 0.05);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1850;
      filter.Q.value = 1.6;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.35, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      noise.connect(filter);
      filter.connect(noiseGain);

      this.routeNode(gain, 0.12);
      this.routeNode(noiseGain, 0.12);

      osc.start(now);
      noise.start(now);
      osc.stop(now + 0.1);
    }
  }

  public playGender(freqHz: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const decay = 2.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.001, now + decay);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freqHz, now);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freqHz * 2.0, now);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.14, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    osc1.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    this.routeNode(gain, 0.35);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + decay + 0.05);
    osc2.stop(now + 0.95);
  }

  public playSuling(freqHz: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dur = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.14);
    gain.gain.setValueAtTime(0.22, now + dur - 0.28);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freqHz * 2, now);

    // Subtle flute vibrato
    const vib = ctx.createOscillator();
    vib.type = 'sine';
    vib.frequency.value = 5.4;
    const vibG = ctx.createGain();
    vibG.gain.value = 4.5;
    vib.connect(vibG);
    vibG.connect(osc.frequency);

    osc.connect(gain);
    this.routeNode(gain, 0.4);

    osc.start(now);
    vib.start(now);
    osc.stop(now + dur + 0.05);
    vib.stop(now + dur + 0.05);
  }

  public playScalePreview(scale: ScaleType, style: EnsembleStyle = 'javanese'): void {
    const notes = scale === 'slendro' ? SLENDRO_NOTES.slice(0, 5) : PELOG_NOTES;
    notes.forEach((n, idx) => {
      window.setTimeout(() => {
        this.playSaron(n.freqHz, style, 1);
      }, idx * 240);
    });
  }
}

export const gamelanAudio = new GamelanAudioEngine();
