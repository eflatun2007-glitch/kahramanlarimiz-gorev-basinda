// Zero-dependency Web Audio API sound effects tailored for kids

class GameAudio {
  private ctx: AudioContext | null = null;
  private enabled = true;

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setEnabled(val: boolean) {
    this.enabled = val;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.14
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  public playPickup() {
    this.playTone(440, 0, 0.08, 'sine', 0.07);
    this.playTone(587.33, 0.03, 0.09, 'sine', 0.05);
  }

  public playCorrect() {
    // Cheerful ascending major chime (C5 - E5 - G5 - C6)
    this.playTone(523.25, 0, 0.22, 'triangle', 0.14);
    this.playTone(659.25, 0.08, 0.24, 'triangle', 0.14);
    this.playTone(783.99, 0.16, 0.26, 'triangle', 0.15);
    this.playTone(1046.5, 0.25, 0.42, 'sine', 0.13);
  }

  public playWrong() {
    // Soft, friendly encouraging descending double tone
    this.playTone(310, 0, 0.16, 'sine', 0.11);
    this.playTone(255, 0.12, 0.22, 'sine', 0.10);
  }

  public playVictory() {
    // Joyful celebratory march-like melody
    const notes: Array<[number, number, number, OscillatorType]> = [
      [523.25, 0.00, 0.16, 'triangle'],
      [523.25, 0.16, 0.14, 'triangle'],
      [659.25, 0.30, 0.20, 'triangle'],
      [783.99, 0.50, 0.24, 'triangle'],
      [659.25, 0.76, 0.14, 'triangle'],
      [783.99, 0.90, 0.22, 'triangle'],
      [1046.5, 1.12, 0.55, 'sine'],
      [523.25, 1.12, 0.55, 'triangle'],
      [659.25, 1.12, 0.55, 'triangle'],
    ];
    for (const [freq, offset, dur, type] of notes) {
      this.playTone(freq, offset, dur, type, 0.12);
    }
  }
}

export const gameAudio = new GameAudio();
