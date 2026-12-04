// Sample models. The manifest is compiled into the bundle (__SAMPLES__); the model bytes
// come from data embedded in the page (single-file Pro build) or from samples/<file>.

/* global __SAMPLES__ */

export const SAMPLES = __SAMPLES__;

function fromBase64(text) {
  const binary = atob(text);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function embedded(file) {
  const store = typeof window !== 'undefined' ? window.__SPRITELATHE_SAMPLES__ : null;
  return store && typeof store[file] === 'string' ? store[file] : null;
}

/** Samples that can be loaded in this build (everything in the web build, the embedded ones in the single file). */
export function availableSamples() {
  const store = typeof window !== 'undefined' ? window.__SPRITELATHE_SAMPLES__ : null;
  return store ? SAMPLES.filter((s) => typeof store[s.file] === 'string') : SAMPLES;
}

/** @returns {Promise<{ name: string, data: Uint8Array }>} */
export async function loadSample(sample) {
  const inline = embedded(sample.file);
  if (inline) return { name: sample.file, data: fromBase64(inline) };
  let response;
  try {
    response = await fetch(`samples/${sample.file}`);
  } catch (error) {
    throw new Error(`The sample "${sample.name}" could not be fetched. Open your own model instead.`);
  }
  if (!response.ok) throw new Error(`The sample "${sample.name}" is missing (HTTP ${response.status}).`);
  return { name: sample.file, data: new Uint8Array(await response.arrayBuffer()) };
}
