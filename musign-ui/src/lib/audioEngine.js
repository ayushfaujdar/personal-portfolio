// Self-contained Web Audio API synthesizer for BGM ambiance & UI SFX presets
// Mirrors musign's Sound Panel (9 SFX presets + multi-track ambient loop) without external tracking.

class MusignAudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.loopTimer = null;
    this.isPlaying = false;
    this.sfxMode = 'soft';
    this.step = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.28;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  startAmbient(baseFreq = 110, bpm = 118) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.stopAmbient();
    this.isPlaying = true;
    this.step = 0;
    const intervalMs = Math.round((60 / bpm / 2) * 1000);
    const scale = [1, 1.189, 1.335, 1.498, 1.782, 2];

    const tick = () => {
      if (!this.isPlaying || !this.ctx) return;
      const now = this.ctx.currentTime;
      const ratio = scale[(this.step * 2 + (this.step % 3)) % scale.length];

      // Warm sub/pad pulse
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = this.step % 4 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(baseFreq * ratio, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(this.step % 4 === 0 ? 780 : 480, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.42);
      this.step += 1;
    };

    tick();
    this.loopTimer = window.setInterval(tick, intervalMs);
  }

  stopAmbient() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  playSfx(modeOverride) {
    const mode = modeOverride || this.sfxMode;
    if (mode === 'off') return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const profiles = {
      soft: { type: 'sine', f1: 520, f2: 390, dur: 0.09, amp: 0.12 },
      tick: { type: 'triangle', f1: 1200, f2: 650, dur: 0.035, amp: 0.14 },
      bubble: { type: 'sine', f1: 380, f2: 760, dur: 0.11, amp: 0.14 },
      wood: { type: 'triangle', f1: 420, f2: 240, dur: 0.06, amp: 0.16 },
      pop: { type: 'sine', f1: 680, f2: 180, dur: 0.075, amp: 0.15 },
      chime: { type: 'sine', f1: 1046.5, f2: 1567.98, dur: 0.22, amp: 0.1 },
      glass: { type: 'sine', f1: 1760, f2: 1320, dur: 0.18, amp: 0.08 },
      key: { type: 'square', f1: 880, f2: 440, dur: 0.03, amp: 0.06 },
    };

    const p = profiles[mode] || profiles.soft;
    osc.type = p.type;
    osc.frequency.setValueAtTime(p.f1, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, p.f2), now + p.dur);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(p.amp, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);

    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + p.dur + 0.02);
  }
}

export const audioEngine = new MusignAudioEngine();
