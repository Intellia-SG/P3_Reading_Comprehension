import { speech } from './speech';

class GameSfxManager {
  private ctx: AudioContext | null = null;

  private getCtx(): AudioContext | null {
    if (typeof window === 'undefined' || !speech.isEnabled()) return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      try {
        this.ctx = new AC();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.09,
    delay = 0,
    endFreq?: number
  ): void {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public pop(): void {
    this.tone(520, 0.09, 'sine', 0.08, 0, 780);
  }

  public snap(): void {
    this.tone(360, 0.06, 'triangle', 0.1, 0, 620);
    this.tone(720, 0.08, 'sine', 0.07, 0.04, 900);
  }

  public correct(): void {
    this.tone(523.25, 0.12, 'triangle', 0.09, 0);
    this.tone(659.25, 0.12, 'triangle', 0.09, 0.08);
    this.tone(783.99, 0.22, 'sine', 0.1, 0.16);
  }

  public wrong(): void {
    this.tone(240, 0.15, 'sawtooth', 0.055, 0, 170);
    this.tone(185, 0.22, 'triangle', 0.07, 0.1, 130);
  }

  public wobble(): void {
    this.tone(220, 0.12, 'triangle', 0.08, 0, 140);
    this.tone(160, 0.16, 'triangle', 0.07, 0.09, 200);
    this.tone(140, 0.2, 'sawtooth', 0.04, 0.18, 95);
  }

  public unlock(): void {
    this.tone(440, 0.1, 'triangle', 0.08, 0);
    this.tone(554.37, 0.1, 'triangle', 0.08, 0.07);
    this.tone(659.25, 0.1, 'triangle', 0.09, 0.14);
    this.tone(880, 0.3, 'sine', 0.1, 0.21);
  }

  public domino(index = 0): void {
    const pitch = 300 + Math.min(index, 8) * 60;
    this.tone(pitch, 0.07, 'square', 0.045, 0, pitch * 0.75);
  }

  public tick(): void {
    this.tone(920, 0.035, 'square', 0.025, 0, 700);
  }

  public combo(level = 2): void {
    const base = 440 + Math.min(level, 5) * 65;
    this.tone(base, 0.1, 'triangle', 0.08, 0);
    this.tone(base * 1.25, 0.12, 'triangle', 0.09, 0.06);
    this.tone(base * 1.5, 0.2, 'sine', 0.1, 0.12);
  }

  public fanfare(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.tone(n, idx === 3 ? 0.42 : 0.14, 'triangle', 0.09, idx * 0.09);
    });
  }
}

export const sfx = new GameSfxManager();
