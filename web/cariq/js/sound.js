// Spielt immer nur eine Motoraufnahme. Die Datei wird vorab als Ganzes geladen: Safari fragt Audio sonst stückweise an,
// was der Offline-Speicher nicht beantworten kann, und erlaubt Ton nur direkt beim Antippen.
import { SOUNDS } from "./ui.js";
const ready = new Map(), audio = new Audio();
export const player = { playing: null, changed: () => {} };
const set = (file) => { if (player.playing !== file) { player.playing = file; player.changed(); } };
audio.addEventListener("ended", () => set(null));
audio.addEventListener("pause", () => set(null));

export function prepare(file) {
  if (!ready.has(file)) ready.set(file, fetch(SOUNDS + file).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then((b) => { const url = URL.createObjectURL(new Blob([b], { type: "audio/mp4" })); ready.set(file, url); return url; }).catch((e) => { ready.delete(file); throw e; }));
  return Promise.resolve(ready.get(file));
}
export function stop() { audio.pause(); set(null); }
export async function toggle(file) {
  if (player.playing === file) return stop();
  audio.pause();
  let url = ready.get(file); if (typeof url !== "string") url = await prepare(file);
  audio.src = url; set(file);
  try { await audio.play(); } catch (e) { if (e.name !== "AbortError") { set(null); throw e; } }
}
