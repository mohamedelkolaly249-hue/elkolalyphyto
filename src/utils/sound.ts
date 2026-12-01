class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  setEnabled(val: boolean) {
    this.enabled = val;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private tone(freq: number, duration: number, type: OscillatorType = 'sine', delay = 0, gainPeak = 0.08) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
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
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.tone(580, 0.07, 'triangle', 0, 0.04);
  }

  playReveal() {
    this.tone(440, 0.25, 'sine', 0, 0.05);
    this.tone(659.25, 0.3, 'sine', 0.06, 0.05);
  }

  playCorrect() {
    this.tone(523.25, 0.22, 'triangle', 0, 0.07);
    this.tone(659.25, 0.24, 'triangle', 0.09, 0.07);
    this.tone(783.99, 0.36, 'sine', 0.18, 0.08);
  }

  playIncorrect() {
    this.tone(240, 0.22, 'sawtooth', 0, 0.04);
    this.tone(195, 0.32, 'triangle', 0.12, 0.05);
  }

  playTick() {
    this.tone(880, 0.045, 'sine', 0, 0.025);
  }

  playTimeUp() {
    this.tone(440, 0.2, 'sawtooth', 0, 0.05);
    this.tone(330, 0.25, 'sawtooth', 0.16, 0.05);
    this.tone(247, 0.4, 'sawtooth', 0.34, 0.06);
  }

  playSteal() {
    this.tone(523.25, 0.12, 'triangle', 0, 0.06);
    this.tone(783.99, 0.22, 'triangle', 0.1, 0.07);
  }

  playDoublePoints() {
    this.tone(587.33, 0.18, 'triangle', 0, 0.07);
    this.tone(739.99, 0.18, 'triangle', 0.08, 0.07);
    this.tone(880, 0.35, 'triangle', 0.16, 0.08);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => this.tone(n, 0.55, 'triangle', idx * 0.12, 0.08));
  }
}

export const soundEngine = new SoundEngine();
