import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SoundService {
  readonly muted = signal<boolean>(true);
  private ctx: AudioContext | null = null;

  toggleMute(): void {
    this.muted.update((v) => !v);
    if (!this.muted()) {
      this.playClick();
    }
  }

  private getContext(): AudioContext | null {
    if (this.muted() || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx?.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playHover(): void {
    this.tone(520, 0.035, 'sine', 0.025);
  }

  playClick(): void {
    this.tone(680, 0.05, 'triangle', 0.04);
  }

  playFlip(): void {
    this.tone(440, 0.06, 'sine', 0.035);
  }

  playMatch(): void {
    this.tone(587.33, 0.08, 'sine', 0.045);
    setTimeout(() => this.tone(880, 0.12, 'sine', 0.045), 75);
  }

  playMismatch(): void {
    this.tone(220, 0.12, 'sawtooth', 0.025);
  }

  private tone(freq: number, duration: number, type: OscillatorType, gainVal: number): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }
}
