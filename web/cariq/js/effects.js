// Kurze Effekte aus der Werkstatt, direkt im Browser erzeugt: keine Dateien, keine Lizenzen, sofort offline.
// Web Audio folgt am iPhone dem Stummschalter, die Motoraufnahmen (sound.js) nicht. Das ist so gewollt.
let ctx, out, hiss;

const EFFECTS = {
  /** Blinkerrelais: ein trockenes Klicken. */
  tap: (t) => { noise(t, 0.02, 0.9, "bandpass", 3200); tone(t, 0.03, 0.3, "square", 1500, 900); },
  /** Zentralverriegelung: zwei helle Töne aufwärts. */
  right: (t) => { bell(t, 784, 0.2); bell(t + 0.09, 1175, 0.24); },
  /** Motor abgewürgt: zwei dumpfe Schläge. */
  wrong: (t) => { tone(t, 0.13, 0.42, "triangle", 190, 120); tone(t + 0.12, 0.22, 0.42, "triangle", 140, 62); noise(t, 0.05, 0.1, "lowpass", 500); },
  done: (t) => [523, 659, 784].forEach((f, i) => bell(t + i * 0.1, f, 0.2)),
  perfect: (t) => { [523, 659, 784, 1047].forEach((f, i) => bell(t + i * 0.09, f, 0.2)); bell(t + 0.42, 1319, 0.2); bell(t + 0.42, 1568, 0.14); },
  /** Hochschalten: drei Gänge, dann der Akkord. */
  level: (t) => { rev(t, 0.2, 70, 150); rev(t + 0.22, 0.2, 90, 180); rev(t + 0.44, 0.34, 110, 260); [784, 988, 1175, 1568].forEach((f, i) => bell(t + 0.74 + i * 0.05, f, 0.17)); },
  /** Neues Auto: Anlasser, dann springt der Motor an. */
  unlock: (t) => { for (let i = 0; i < 5; i++) { tone(t + i * 0.1, 0.08, 0.3, "sawtooth", 95, 70, 700); noise(t + i * 0.1, 0.05, 0.1, "bandpass", 900); } rev(t + 0.52, 0.28, 60, 190); rev(t + 0.8, 0.6, 190, 62); bell(t + 0.9, 1047, 0.16); bell(t + 1, 1568, 0.16); },
  /** Münzen. */
  coins: (t) => [0, 0.07, 0.15, 0.24].forEach((d, i) => { bell(t + d, 1976 + i * 220, 0.12, 0.16); bell(t + d, 2960 + i * 330, 0.06, 0.12); }),
  /** Ratsche, dann sitzt die Schraube. */
  build: (t) => { for (let i = 0; i < 7; i++) { noise(t + i * 0.055, 0.016, 0.34, "bandpass", 2400 + i * 160); tone(t + i * 0.055, 0.015, 0.1, "square", 700, 500); } tone(t + 0.45, 0.16, 0.5, "triangle", 170, 80); bell(t + 0.46, 1245, 0.2); },
};
export const NAMES = Object.keys(EFFECTS);

const envelope = (t, length, level, attack = 0.004) => { const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(level, t + Math.min(attack, length / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + length); g.connect(out); return g; };
function tone(t, length, level, type, from, to, cut) {
  const o = ctx.createOscillator(); let into = envelope(t, length, level);
  if (cut) { const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = cut; f.connect(into); into = f; }
  o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + length); o.connect(into); o.start(t); o.stop(t + length + 0.02);
}
const bell = (t, f, level, length = 0.34) => { tone(t, length, level, "sine", f, f); tone(t, length / 2, level / 4, "sine", f * 2.01, f * 2.01); };
const rev = (t, length, from, to) => { tone(t, length, 0.3, "sawtooth", from, to, 520); tone(t, length, 0.22, "square", from / 2, to / 2, 380); };
function noise(t, length, level, type, frequency) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); s.buffer = hiss; f.type = type; f.frequency.value = frequency; s.connect(f); f.connect(envelope(t, length, level, 0.002)); s.start(t, Math.random() * 0.5, length + 0.02);
}
/** Hängt alles an einen Audio-Kontext; die Prüfung nutzt dafür einen, der nicht über den Lautsprecher spielt. */
export function connect(context) {
  ctx = context; out = ctx.createDynamicsCompressor(); out.threshold.value = -12; out.connect(ctx.destination);
  hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
export const schedule = (name, t) => EFFECTS[name](t);

export const effects = { on: true };
/** Muss aus einem Antippen heraus laufen, sonst lässt Safari keinen Ton zu. Ein fehlender Effekt stört nie die App. */
export async function play(name) {
  if (!effects.on) return;
  try {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; connect(new C()); }
    // Nach einem Anruf oder im Hintergrund hält iOS den Ton an.
    const asked = performance.now(); if (ctx.state !== "running") await ctx.resume();
    if (performance.now() - asked < 400) schedule(name, ctx.currentTime + 0.01);
  } catch (e) { console.warn("Effekt nicht abgespielt", e); }
}
