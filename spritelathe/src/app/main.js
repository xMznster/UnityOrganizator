// Spritelathe browser app: wires the engine (src/core, src/three) to the page.

import {
  STYLE_PRESETS, TIERS, defaultConfig, validateConfig, mergeConfig, setOption, applyTier, applyStylePreset,
  applyCameraPreset, preparePalette, renderPreviewFrame,
} from '../core/index.js';
import { loadModel } from '../three/loaders.js';
import { createSceneAdapter } from '../three/scene-adapter.js';
import {
  h, $, $$, clear, debounce, toast, initTooltips, downloadBytes, readFiles, filesFromDrop, extensionOf, baseNameOf, safeName,
  formatCount, prefersReducedMotion,
} from './ui.js';
import { availableSamples, loadSample } from './samples.js';
import { createPreview } from './preview.js';
import { createSettings } from './settings.js';
import { createExporter, createSheetView } from './exporter.js';
import { openHelpDialog, openProDialog, siteInfo } from './help.js';

/* global __TIER__, __VERSION__ */
const TIER = __TIER__;
const STORE_KEY = 'spritelathe.settings.v1';
const THUMB_SIZE = 48;

const state = {
  config: applyTier(defaultConfig(), TIER).config,
  adapter: null,
  model: null,        // { name, format, warnings, sampleId }
  autoName: 'sprite', // export name the app chose itself (replaced when the model changes)
  ui: { bg: 'checker', bgColor: '#5b6777', view: 'single' },
  prepared: null,
  result: null,
  loading: false,
};

// ---------------------------------------------------------------------------
// Persistence
// ---------------------------------------------------------------------------

function restore() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORE_KEY));
    if (!stored || typeof stored !== 'object') return;
    if (stored.config) state.config = applyTier(validateConfig(stored.config).config, TIER).config;
    if (stored.ui && typeof stored.ui === 'object') {
      if (['checker', 'dark', 'light', 'custom'].indexOf(stored.ui.bg) >= 0) state.ui.bg = stored.ui.bg;
      if (/^#[0-9a-f]{6}$/i.test(stored.ui.bgColor || '')) state.ui.bgColor = stored.ui.bgColor;
      if (stored.ui.view === 'all' || stored.ui.view === 'single') state.ui.view = stored.ui.view;
    }
    if (typeof stored.autoName === 'string') state.autoName = stored.autoName;
  } catch (error) { /* no storage (private mode, file:// in some browsers): start from defaults */ }
}

const persist = debounce(() => {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ config: state.config, ui: state.ui, autoName: state.autoName }));
  } catch (error) { /* settings are simply not remembered */ }
}, 300);

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

function defaultClip(adapter, preferred) {
  const names = adapter.clips.map((c) => c.name);
  if (preferred && names.indexOf(preferred) >= 0) return preferred;
  for (const pattern of [/walk/i, /run/i, /idle/i]) {
    const hit = names.find((n) => pattern.test(n));
    if (hit) return hit;
  }
  return names[0];
}

// Keep animation.clips to clips this model has: at least one, exactly one in the free version.
function fitClips(config, preferred) {
  if (!state.adapter) return config;
  const names = state.adapter.clips.map((c) => c.name);
  if (names.length === 0) return config;
  let clips = config.animation.clips.filter((c) => names.indexOf(c) >= 0);
  if (clips.length === 0) clips = [defaultClip(state.adapter, preferred)];
  if (TIERS[TIER].maxClips === 1) clips = clips.slice(0, 1);
  if (clips.length === config.animation.clips.length && clips.every((c, i) => c === config.animation.clips[i])) return config;
  return mergeConfig(config, { animation: { clips } });
}

/** Take a new config: validate, apply the tier, store, and refresh everything that shows it. */
function commit(next, opts = {}) {
  const checked = validateConfig(next);
  const tiered = applyTier(fitClips(checked.config, opts.preferredClip), TIER);
  if (opts.report) {
    const problems = checked.issues.filter((i) => i.kind !== 'clamped').map((i) => i.message);
    if (problems.length) toast(`Some settings were not understood and were left at their defaults: ${problems.slice(0, 3).join(' ')}`, 'warn');
    for (const message of tiered.limited.slice(0, 4)) toast(message, 'warn');
  }
  state.config = tiered.config;
  persist();
  settings.sync();
  markStyle();
  preview.setConfig(state.config, Boolean(opts.immediate));
  exporter.markStale();
  scheduleThumbs();
}

// ---------------------------------------------------------------------------
// Stage: preview, view switch, zoom, background
// ---------------------------------------------------------------------------

const stageView = $('#stage-view');
const stageInfo = $('#stage-info');
const dirSelect = $('#dir-select');
const clipSelect = $('#preview-clip');
const busy = $('#stage-busy');
let infoText = '';
let dirKey = '';

function setBusy(text, isError) {
  busy.hidden = !text;
  busy.classList.toggle('is-error', Boolean(isError));
  $('#stage-busy-text').textContent = text || '';
}

const preview = createPreview({
  canvas: $('#preview-canvas'),
  cells: $('#preview-cells'),
  wrap: $('#preview-wrap'),
  viewport: stageView,
  onPrepared(prepared, error) {
    state.prepared = prepared;
    if (error) {
      setBusy(`The preview could not be rendered: ${error.message}`, true);
      return;
    }
    if (!state.loading) setBusy('');
    const plan = prepared.plan;
    const key = plan.directions.map((d) => d.name).join(',');
    if (key !== dirKey) {
      dirKey = key;
      clear(dirSelect);
      plan.directions.forEach((d) => dirSelect.append(h('option', { value: String(d.index) }, `${d.name}  (${d.index + 1}/${plan.directions.length})`)));
    }
    dirSelect.value = String(preview.state.direction);
    const clipKey = plan.clips.map((c) => c.name).join('\n');
    if (clipSelect.dataset.key !== clipKey) {
      clipSelect.dataset.key = clipKey;
      clear(clipSelect);
      plan.clips.forEach((c) => clipSelect.append(h('option', { value: String(c.index) }, c.name)));
    }
    clipSelect.value = String(preview.state.clip);
    $('#clip-picker').hidden = plan.clips.length < 2 || state.ui.view === 'sheet';
    showPlan(plan);
    document.body.dataset.ready = '1';
  },
  onFrame(info) {
    const plan = state.prepared.plan;
    const direction = plan.directions[info.direction];
    const text = state.ui.view === 'all'
      ? `${plan.directions.length} directions · frame ${info.frame + 1}/${info.frameCount} · ${plan.frameWidth}×${plan.frameHeight}`
      : `${direction ? direction.name : ''} · frame ${info.frame + 1}/${info.frameCount} · ${plan.frameWidth}×${plan.frameHeight}`;
    if (text !== infoText && state.ui.view !== 'sheet') {
      infoText = text;
      stageInfo.textContent = text;
    }
    updateZoomLabel();
  },
  onSelectDirection(index) {
    preview.setDirection(index);
    dirSelect.value = String(index);
    setView('single');
  },
});

const sheetView = createSheetView({
  scroll: $('#sheet-scroll'), canvas: $('#sheet-canvas'), empty: $('#sheet-empty'), picker: $('#sheet-picker'), select: $('#sheet-select'),
});

function showPlan(plan) {
  const perDirection = plan.frameCount / plan.directions.length;
  const sheet = plan.sheets[0];
  const more = plan.sheets.length > 1 ? ` (+${plan.sheets.length - 1} more)` : '';
  clear($('#export-plan')).append(
    h('span', null, `${plan.directions.length} direction${plan.directions.length === 1 ? '' : 's'} × ${perDirection} frame${perDirection === 1 ? '' : 's'} = `),
    h('strong', null, `${plan.frameCount} frames`), h('br'),
    h('span', null, `Sheet ${sheet.width} × ${sheet.height} px${more}`));
}

function updateZoomLabel() {
  const label = state.ui.view === 'sheet' ? sheetView.zoomLabel() : `${preview.state.appliedZoom}x`;
  const node = $('#zoom-fit');
  if (node.textContent !== (label || 'Fit')) node.textContent = label || 'Fit';
}

function setView(view) {
  state.ui.view = view;
  for (const button of $$('[data-view]')) button.setAttribute('aria-pressed', String(button.dataset.view === view));
  const isSheet = view === 'sheet';
  $('#preview-wrap').hidden = isSheet;
  $('#sheet-view').hidden = !isSheet;
  $('#btn-play').hidden = isSheet;
  $('.ctl--dir').hidden = isSheet || view === 'all';
  $('#clip-picker').hidden = isSheet || !state.prepared || state.prepared.plan.clips.length < 2;
  $('#sheet-picker').hidden = !isSheet || sheetView.count() < 2;
  preview.setVisible(!isSheet);
  if (isSheet) {
    sheetView.refit();
    infoText = '';
    stageInfo.textContent = state.result ? `${state.result.sheets[0].width}×${state.result.sheets[0].height} px · drag to pan` : '';
  } else {
    preview.setView(view);
    persist();
  }
  updateZoomLabel();
}

function setBackground(bg, color) {
  state.ui.bg = bg;
  if (color) state.ui.bgColor = color;
  stageView.dataset.bg = bg;
  stageView.style.setProperty('--stage-custom', state.ui.bgColor);
  for (const button of $$('.bgbtn[data-bg]')) {
    if (button.tagName === 'BUTTON') button.setAttribute('aria-pressed', String(button.dataset.bg === bg));
    else button.classList.toggle('is-active', bg === 'custom');
  }
  $('.bgbtn--custom').style.setProperty('--swatch', state.ui.bgColor);
  persist();
}

function setPlaying(playing) {
  preview.setPlaying(playing);
  const button = $('#btn-play');
  button.setAttribute('aria-pressed', String(playing));
  button.setAttribute('aria-label', playing ? 'Pause' : 'Play');
}

function zoom(delta) {
  if (state.ui.view === 'sheet') sheetView.zoomBy(delta);
  else preview.zoomBy(delta);
  updateZoomLabel();
}

// ---------------------------------------------------------------------------
// Style gallery with live thumbnails
// ---------------------------------------------------------------------------

const styleButtons = new Map();
let thumbKey = '';
let thumbRun = 0;

function buildStyles() {
  const host = clear($('#style-gallery'));
  for (const id of Object.keys(STYLE_PRESETS)) {
    const preset = STYLE_PRESETS[id];
    const canvas = h('canvas', { class: 'sl-pixelated style__thumb', width: THUMB_SIZE, height: THUMB_SIZE, 'aria-hidden': 'true' });
    const button = h('button', {
      class: 'style', type: 'button', 'data-style': id, 'aria-pressed': 'false', 'data-help': preset.description,
      onclick: () => commit(applyStylePreset(state.config, id), { immediate: true }),
    }, h('span', { class: 'style__art sl-checker' }, canvas), h('span', { class: 'style__name' }, preset.label));
    styleButtons.set(id, { button, canvas });
    host.append(button);
  }
}

// A preset is "active" when applying it again would change nothing.
function markStyle() {
  const current = JSON.stringify(state.config);
  let active = null;
  for (const id of styleButtons.keys()) {
    if (active === null && JSON.stringify(applyTier(applyStylePreset(state.config, id), TIER).config) === current) active = id;
  }
  for (const [id, entry] of styleButtons) entry.button.setAttribute('aria-pressed', String(id === active));
}

function hiddenParts() {
  return state.adapter ? state.adapter.meshes.filter((m) => !m.visible).map((m) => m.name) : [];
}

const scheduleThumbs = debounce(() => {
  if (!state.adapter || !state.prepared) return;
  const clip = state.prepared.plan.clips[preview.state.clip] || state.prepared.plan.clips[0];
  const c = state.config;
  const key = JSON.stringify([state.model && state.model.name, c.camera, c.frame.zoom, c.animation.static, c.animation.lockRoot, clip.name, hiddenParts()]);
  if (key === thumbKey) return;
  thumbKey = key;
  thumbRun += 1;
  const run = thumbRun;
  const adapter = state.adapter;
  const time = clip.times[Math.floor(clip.frameCount / 3)] || 0;
  const ids = Array.from(styleButtons.keys());
  const next = () => {
    const id = ids.shift();
    if (!id || run !== thumbRun || adapter !== state.adapter) return;
    if (exporter.isRunning()) { // a render owns the adapter; continue afterwards
      ids.unshift(id);
      setTimeout(next, 250);
      return;
    }
    try {
      let config = applyStylePreset(state.config, id);
      config = mergeConfig(config, {
        frame: { width: THUMB_SIZE, height: THUMB_SIZE, padding: 1 },
        animation: { clips: clip.source ? [clip.source] : [], static: clip.source === null },
      });
      config = applyTier(config, TIER).config;
      const prepared = preparePalette(adapter, config, { maxFrames: 2 });
      const direction = prepared.plan.directions.length > 4 ? 1 : 0; // a 3/4 view shows shading best
      const frame = renderPreviewFrame(adapter, config, { time, direction, prepared });
      styleButtons.get(id).canvas.getContext('2d', { willReadFrequently: true }).putImageData(new ImageData(new Uint8ClampedArray(frame.rgba), frame.width, frame.height), 0, 0);
    } catch (error) { /* a thumbnail that cannot be drawn stays empty; the main preview reports the error */ }
    setTimeout(next, 0);
  };
  next();
}, 350);

// ---------------------------------------------------------------------------
// Model
// ---------------------------------------------------------------------------

function showModel() {
  const card = clear($('#model-card'));
  const summary = clear($('#model-summary'));
  const model = state.model;
  if (!model) return;
  const stats = state.adapter.stats;
  const clips = state.adapter.clips.length;
  summary.append(h('strong', { class: 'topbar__file' }, model.name),
    h('span', { class: 'sl-muted sl-mono' }, `${formatCount(stats.triangles)} tris · ${clips} clip${clips === 1 ? '' : 's'}`));
  card.append(h('div', null,
    h('div', { class: 'modelcard' },
      h('div', { class: 'modelcard__name', title: model.name }, model.name),
      h('dl', { class: 'modelcard__stats sl-mono' },
        h('div', null, h('dt', null, 'Triangles'), h('dd', null, formatCount(stats.triangles))),
        h('div', null, h('dt', null, 'Meshes'), h('dd', null, String(stats.meshes))),
        h('div', null, h('dt', null, 'Clips'), h('dd', null, String(clips))),
        h('div', null, h('dt', null, 'Format'), h('dd', null, String(model.format || '').toUpperCase() || '-')))),
    model.warnings.length
      ? h('ul', { class: 'notes notes--warn', id: 'model-warnings' }, model.warnings.map((w) => h('li', null, w)))
      : null,
    h('button', { class: 'sl-drop modeldrop', type: 'button', onclick: () => $('#file-input').click() },
      h('strong', null, 'Open model'), h('span', null, 'or drop files anywhere'),
      h('span', { class: 'sl-help' }, 'GLB · glTF + .bin + textures · FBX + animation FBX · OBJ + .mtl'))));
  // parts
  const parts = clear($('#parts-list'));
  const meshes = state.adapter.meshes;
  for (const mesh of meshes) {
    const input = h('input', { type: 'checkbox', checked: mesh.visible, 'data-mesh': String(mesh.id) });
    input.addEventListener('change', () => {
      state.adapter.setMeshVisible(mesh.id, input.checked);
      partsChanged();
    });
    parts.append(h('label', { class: 'part' }, input, h('span', { class: 'part__name', title: mesh.name }, mesh.name || `Mesh ${mesh.id + 1}`),
      h('span', { class: 'part__tris sl-mono' }, formatCount(mesh.triangles))));
  }
  if (meshes.length > 1) {
    parts.append(h('button', {
      class: 'sl-btn sl-btn--sm sl-btn--ghost', type: 'button', onclick: () => {
        for (const mesh of meshes) state.adapter.setMeshVisible(mesh.id, true);
        for (const input of $$('input', parts)) input.checked = true;
        partsChanged();
      },
    }, 'Show all parts'));
  }
  for (const button of $$('#sample-list .sample')) button.setAttribute('aria-pressed', String(button.dataset.sample === model.sampleId));
}

function partsChanged() {
  if (state.adapter.meshes.every((m) => !m.visible)) toast('Every part is hidden: the sprite will be empty.', 'warn');
  preview.refresh();
  exporter.markStale();
  scheduleThumbs();
}

/** files: [{ name, data }] */
async function openModel(files, opts = {}) {
  if (state.loading) return;
  if (exporter.isRunning()) {
    toast('A render is running. Wait for it to finish or cancel it, then open the model.', 'warn');
    return;
  }
  state.loading = true;
  setBusy(opts.label || 'Loading model');
  await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
  try {
    const model = await loadModel(files);
    const adapter = createSceneAdapter(model.object3d, model.clips);
    if (adapter.stats.triangles === 0) throw new Error(`${model.mainFile} contains no triangles to render.`);
    const old = state.adapter;
    state.adapter = adapter;
    state.model = {
      name: model.mainFile, format: model.format, sampleId: opts.sampleId || null,
      warnings: model.warnings.concat(adapter.warnings).filter((w, i, all) => all.indexOf(w) === i),
    };
    state.result = null;
    thumbKey = '';
    preview.setModel(adapter);
    settings.setModel(adapter);
    showModel();
    let next = state.config;
    if (next.export.name === state.autoName || next.export.name === 'sprite') {
      state.autoName = safeName(baseNameOf(model.mainFile));
      next = setOption(next, 'export.name', state.autoName);
    }
    state.loading = false;
    commit(next, { immediate: true, preferredClip: opts.defaultClip });
    if (old && old.dispose) old.dispose();
    if (state.model.warnings.length && !opts.quiet) toast(`${model.mainFile} loaded with ${state.model.warnings.length} note${state.model.warnings.length === 1 ? '' : 's'}. See the Model panel.`, 'warn');
    if (state.ui.view === 'sheet') setView('single');
  } catch (error) {
    state.loading = false;
    setBusy(state.adapter ? '' : `No model loaded. ${error.message}`, !state.adapter);
    toast(error && error.message ? error.message : 'The model could not be loaded.', 'danger');
  }
}

async function openSample(sample, quiet) {
  if (state.loading || exporter.isRunning()) return;
  setBusy(`Loading ${sample.name}`);
  try {
    const file = await loadSample(sample);
    await openModel([file], { label: `Loading ${sample.name}`, sampleId: sample.id, defaultClip: sample.defaultClip, quiet });
  } catch (error) {
    setBusy(state.adapter ? '' : error.message, !state.adapter);
    toast(error.message, 'danger');
  }
}

function buildSamples() {
  const host = clear($('#sample-list'));
  for (const sample of availableSamples()) {
    host.append(h('button', {
      class: 'sample', type: 'button', 'data-sample': sample.id, 'aria-pressed': 'false', onclick: () => openSample(sample),
    }, h('span', { class: 'sample__name' }, sample.name), h('span', { class: 'sample__kind' }, sample.kind === 'character' ? 'animated' : 'prop')));
  }
}

async function loadSettingsFile(file) {
  try {
    const parsed = JSON.parse(new TextDecoder().decode(file.data));
    const config = parsed && parsed.config && parsed.frames ? parsed.config : parsed; // a Spritelathe sheet JSON carries its config
    if (!config || typeof config !== 'object' || Array.isArray(config)) throw new Error('it is not a settings object');
    const known = Object.keys(defaultConfig());
    if (!Object.keys(config).some((k) => known.indexOf(k) >= 0)) throw new Error('it holds no Spritelathe settings');
    commit(config, { immediate: true, report: true });
    toast(`Settings loaded from ${file.name}.`, 'ok');
  } catch (error) {
    toast(`${file.name} could not be read as settings: ${error.message}`, 'danger');
  }
}

/** Anything the user opened or dropped: a model with its files, a settings JSON, or a palette. */
async function openUserFiles(fileList) {
  const list = Array.from(fileList);
  if (list.length === 0) return;
  const extensions = list.map((f) => extensionOf(f.name));
  const hasModel = extensions.some((e) => ['glb', 'gltf', 'fbx', 'obj'].indexOf(e) >= 0);
  if (!hasModel && list.length === 1 && ['hex', 'gpl', 'pal'].indexOf(extensions[0]) >= 0) {
    settings.importPalette(list[0]);
    return;
  }
  let files;
  try {
    files = await readFiles(list);
  } catch (error) {
    toast('The files could not be read. If you dropped a folder, try selecting the files instead.', 'danger');
    return;
  }
  if (!hasModel && list.length === 1 && extensions[0] === 'json') {
    loadSettingsFile(files[0]);
    return;
  }
  openModel(files);
}

// ---------------------------------------------------------------------------
// Settings panel and exporter
// ---------------------------------------------------------------------------

const settings = createSettings({
  root: $('#settings'),
  tier: TIER,
  getConfig: () => state.config,
  change: (path, value) => commit(setOption(state.config, path, value)),
  patch: (partial) => commit(mergeConfig(state.config, partial), { immediate: true }),
  cameraPreset: (id) => commit(applyCameraPreset(state.config, id), { immediate: true }),
  locked: (topic) => openProDialog(topic),
});

const exporter = createExporter({
  tier: TIER,
  getAdapter: () => state.adapter,
  getConfig: () => state.config,
  hiddenParts,
  sheetView,
  onLocked: (topic) => openProDialog(topic),
  onBusy(running) {
    // the render job poses the model through the same adapter: nothing else may pose it meanwhile
    preview.suspend(running);
    $('#parts-list').inert = running;
    $('#sample-list').inert = running;
  },
  onRendered(result) {
    state.result = result;
    setView('sheet');
    toast(`Sheet rendered: ${result.stats.frames} frames in ${(result.elapsed / 1000).toFixed(1)} s.`, 'ok');
  },
});

function render() {
  if (!state.adapter || exporter.isRunning()) return;
  setTab('export');
  exporter.render();
}

// ---------------------------------------------------------------------------
// Tabs (phone layout)
// ---------------------------------------------------------------------------

function setTab(tab) {
  $('#layout').dataset.tab = tab;
  for (const button of $$('.tabs__tab')) button.setAttribute('aria-selected', String(button.dataset.tab === tab));
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

function helpSheetInfo() {
  if (!state.prepared) return null;
  const plan = state.prepared.plan;
  const sheet = plan.layout && plan.layout.sheets ? plan.layout.sheets[0] : null;
  const columns = sheet && sheet.columns ? sheet.columns : Math.round(plan.sheets[0].width / plan.frameWidth);
  const rows = sheet && sheet.rows ? sheet.rows : Math.round(plan.sheets[0].height / plan.frameHeight);
  return { frameWidth: plan.frameWidth, frameHeight: plan.frameHeight, columns, rows, fps: state.config.animation.fps, name: plan.name };
}

function bind() {
  const fileInput = $('#file-input');
  $('#btn-open').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    const files = Array.from(fileInput.files);
    fileInput.value = '';
    openUserFiles(files);
  });
  $('#btn-help').addEventListener('click', () => openHelpDialog(helpSheetInfo()));
  const proButton = $('#btn-pro');
  if (TIER === 'free') {
    proButton.hidden = false;
    proButton.addEventListener('click', () => openProDialog(null));
  }

  for (const button of $$('[data-view]')) button.addEventListener('click', () => setView(button.dataset.view));
  for (const button of $$('[data-action="render"]')) button.addEventListener('click', render);
  $('#zoom-in').addEventListener('click', () => zoom(1));
  $('#zoom-out').addEventListener('click', () => zoom(-1));
  $('#zoom-fit').addEventListener('click', () => zoom(0));
  $('#btn-play').addEventListener('click', () => setPlaying(!preview.state.playing));
  $('#dir-prev').addEventListener('click', () => stepDirection(-1));
  $('#dir-next').addEventListener('click', () => stepDirection(1));
  dirSelect.addEventListener('change', () => preview.setDirection(Number(dirSelect.value)));
  clipSelect.addEventListener('change', () => {
    preview.setClip(Number(clipSelect.value));
    thumbKey = '';
    scheduleThumbs();
  });
  for (const button of $$('button.bgbtn')) button.addEventListener('click', () => setBackground(button.dataset.bg));
  const bgColor = $('#bg-color');
  bgColor.addEventListener('input', () => setBackground('custom', bgColor.value));
  bgColor.addEventListener('click', () => setBackground('custom', bgColor.value));

  for (const button of $$('.tabs__tab')) button.addEventListener('click', () => setTab(button.dataset.tab));

  // settings file
  const settingsInput = $('#settings-input');
  $('#btn-save-settings').addEventListener('click', () => {
    downloadBytes(`${safeName(state.config.export.name)}.spritelathe.json`, 'application/json',
      new TextEncoder().encode(`${JSON.stringify(state.config, null, 2)}\n`));
  });
  $('#btn-load-settings').addEventListener('click', () => settingsInput.click());
  settingsInput.addEventListener('change', async () => {
    const files = await readFiles(settingsInput.files);
    settingsInput.value = '';
    if (files[0]) loadSettingsFile(files[0]);
  });
  $('#btn-reset').addEventListener('click', () => {
    const before = state.config;
    const fresh = mergeConfig(defaultConfig(), { animation: { clips: before.animation.clips }, export: { name: before.export.name } });
    commit(fresh, { immediate: true });
    const note = toast('All settings are back to their defaults.', 'ok', 8000);
    note.querySelector('.sl-toast__text').after(h('button', {
      class: 'sl-btn sl-btn--sm', type: 'button', onclick: () => {
        commit(before, { immediate: true });
        note.remove();
      },
    }, 'Undo'));
  });

  // drag and drop anywhere
  const veil = $('#dropveil');
  let depth = 0;
  const hasFiles = (event) => event.dataTransfer && Array.from(event.dataTransfer.types || []).indexOf('Files') >= 0;
  window.addEventListener('dragenter', (event) => {
    if (!hasFiles(event)) return;
    event.preventDefault();
    depth += 1;
    veil.hidden = false;
  });
  window.addEventListener('dragover', (event) => {
    if (!hasFiles(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  });
  window.addEventListener('dragleave', (event) => {
    if (!hasFiles(event)) return;
    depth = Math.max(0, depth - 1);
    if (depth === 0) veil.hidden = true;
  });
  window.addEventListener('drop', async (event) => {
    if (!hasFiles(event)) return;
    event.preventDefault();
    depth = 0;
    veil.hidden = true;
    const intoBatch = TIER === 'pro' && event.target instanceof Element && event.target.closest('#batch');
    const files = await filesFromDrop(event.dataTransfer);
    if (intoBatch) exporter.addBatchFiles(await readFiles(files));
    else openUserFiles(files);
  });

  // keyboard
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (document.querySelector('dialog[open]')) return;
    const target = event.target instanceof Element ? event.target : document.body;
    const tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) return;
    const onControl = tag === 'BUTTON' || tag === 'A' || tag === 'SUMMARY';
    if (event.key === ' ' || event.code === 'Space') {
      if (onControl) return; // Space activates the focused control
      event.preventDefault();
      setPlaying(!preview.state.playing);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      stepDirection(event.key === 'ArrowLeft' ? -1 : 1);
    } else if (event.key === ',' || event.key === '.') {
      if (preview.state.playing) setPlaying(false);
      preview.stepFrame(event.key === ',' ? -1 : 1);
    } else if (event.key === '+' || event.key === '=') zoom(1);
    else if (event.key === '-') zoom(-1);
    else if (event.key === '0') zoom(0);
    else if (event.key === 'o' || event.key === 'O') fileInput.click();
    else if (event.key === 'r' || event.key === 'R') render();
  });
}

function stepDirection(delta) {
  if (!state.prepared || state.ui.view === 'sheet') return;
  preview.setDirection(preview.state.direction + delta);
  dirSelect.value = String(preview.state.direction);
}

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------

function start() {
  restore();
  initTooltips();
  buildStyles();
  buildSamples();
  bind();
  settings.sync();
  markStyle();
  setBackground(state.ui.bg);
  $('#bg-color').value = state.ui.bgColor;
  setView(state.ui.view);
  if (prefersReducedMotion()) setPlaying(false);
  // read-only handle for support and for the end-to-end tests
  window.spritelathe = {
    version: __VERSION__,
    tier: TIER,
    get config() { return JSON.parse(JSON.stringify(state.config)); },
    get plan() { return state.prepared ? state.prepared.plan : null; },
    get result() { return state.result; },
    site: siteInfo(),
  };
  const samples = availableSamples();
  const first = samples.find((s) => s.id === 'knight') || samples[0];
  if (first) openSample(first, true);
  else setBusy('Open a model to start.', false);
}

start();
