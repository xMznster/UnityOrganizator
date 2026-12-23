// Falter – kurze Klänge, komplett synthetisch. Abschaltbar in den Einstellungen.
let ac = null, out = null, enabled = true;
export const setSound = (v) => (enabled = v);
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
function ready() {
  if (!enabled || document.hidden) return false;
  if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return false; try { navigator.audioSession && (navigator.audioSession.type = "ambient"); } catch {} ac = new C(); out = ac.createGain(); out.gain.value = 0.5; const c = ac.createDynamicsCompressor(); out.connect(c); c.connect(ac.destination); }
  if (ac.state !== "running") ac.resume(); return true;
}
function note(f, at, d, v = 0.2, type = "triangle", to = f) {
  const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + 0.02);
}
function hiss(at, d, v, f, q = 1) { const t = ac.currentTime + at, n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; n.buffer = b; const l = ac.createBiquadFilter(), g = ac.createGain(); l.type = "bandpass"; l.frequency.value = f; l.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); n.connect(l); l.connect(g); g.connect(out); n.start(t); }
const hz = (n) => 392 * Math.pow(2, n / 12);
const S = {
  // je mehr heute schon geschafft ist, desto höher der Ton
  good: (n = 0) => { const p = PENTA[Math.min(n, 10)]; note(hz(p), 0, 0.5, 0.22, "sine"); note(hz(p + 12), 0.05, 0.4, 0.1); hiss(0, 0.05, 0.12, 2600); },
  bad: () => { note(150, 0, 0.45, 0.3, "sawtooth", 62); hiss(0, 0.25, 0.25, 320, 0.7); },
  undo: () => note(300, 0, 0.12, 0.1, "sine", 220),
  tick: () => hiss(0, 0.025, 0.1, 3200, 2),
  buy: () => { hiss(0, 0.12, 0.3, 480, 0.8); note(196, 0.02, 0.25, 0.25, "sine", 120); note(hz(12), 0.12, 0.35, 0.14); note(hz(16), 0.2, 0.4, 0.12); },
  coin: () => [0, 4, 7, 12, 16].forEach((n, i) => note(hz(n + 5), i * 0.055, 0.3, 0.12, "sine")),
  goal: () => [0, 4, 7, 12, 7, 12, 16].forEach((n, i) => note(hz(n), i * 0.09, 0.55, 0.18)),
  up: () => { [0, 7, 12, 16, 19, 24].forEach((n, i) => note(hz(n - 5), i * 0.1, 0.9, 0.17)); hiss(0.5, 0.7, 0.08, 6000, 0.6); },
  no: () => { note(180, 0, 0.12, 0.18, "square", 160); note(150, 0.1, 0.16, 0.16, "square", 130); },
  gong: () => { for (const [f, v] of [[98, 0.4], [147, 0.2], [233, 0.13], [311, 0.09]]) note(f, 0, 2.6, v, "sine"); hiss(0, 0.3, 0.12, 900, 0.5); },
  hit: () => { hiss(0, 0.09, 0.4, 900, 0.7); note(240, 0, 0.14, 0.24, "square", 90); },
};
export function sfx(name, ...a) { try { if (ready()) S[name](...a); } catch {} }
