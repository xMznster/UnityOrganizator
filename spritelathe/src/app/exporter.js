// Export: full render with progress and cancel, the sheet viewer, downloads, and the
// Pro batch mode.

import { renderJob, createZip } from '../core/index.js';
import { loadModel, MODEL_EXTENSIONS } from '../three/loaders.js';
import { createSceneAdapter } from '../three/scene-adapter.js';
import { h, $, clear, toast, blobUrl, downloadBytes, formatBytes, readFiles, extensionOf, baseNameOf, safeName } from './ui.js';

// Give the browser a turn at most every ~12 ms instead of after every frame: the UI
// stays live and large jobs do not pay the 4 ms timer clamp per frame.
function makeYield() {
  const channel = new MessageChannel();
  let waiting = null;
  channel.port1.onmessage = () => {
    const resolve = waiting;
    waiting = null;
    if (resolve) resolve();
  };
  let last = performance.now();
  return () => {
    if (performance.now() - last < 12) return Promise.resolve();
    return new Promise((resolve) => {
      waiting = () => {
        last = performance.now();
        resolve();
      };
      channel.port2.postMessage(0);
    });
  };
}

const KIND = { 'image/png': 'PNG', 'application/json': 'JSON', 'image/gif': 'GIF', 'application/zip': 'ZIP', 'text/plain': 'TXT' };

// ---------------------------------------------------------------------------
// Sheet viewer: integer zoom, drag to pan
// ---------------------------------------------------------------------------

export function createSheetView({ scroll, canvas, empty, picker, select }) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let sheets = [];
  let current = null;
  let zoom = 0; // 0 = fit
  let applied = 1;

  function fitZoom() {
    const fit = Math.min((scroll.clientWidth - 24) / current.width, (scroll.clientHeight - 24) / current.height);
    if (fit >= 1) return Math.floor(fit);
    return Math.max(0.125, Math.floor(fit * 8) / 8);
  }

  function applyZoom() {
    if (!current) return;
    applied = zoom > 0 ? zoom : fitZoom();
    canvas.style.width = `${Math.round(current.width * applied)}px`;
    canvas.style.height = `${Math.round(current.height * applied)}px`;
    scroll.style.setProperty('--sl-checker-size', `${Math.max(4, Math.round(applied * 4))}px`);
  }

  function draw(index) {
    current = sheets[index] || null;
    if (!current) return;
    canvas.width = current.width;
    canvas.height = current.height;
    ctx.putImageData(new ImageData(new Uint8ClampedArray(current.rgba), current.width, current.height), 0, 0);
    canvas.setAttribute('aria-label', `Sprite sheet ${current.label}, ${current.width} by ${current.height} pixels`);
    applyZoom();
  }

  // drag to pan (mouse and pen; touch pans natively)
  let drag = null;
  scroll.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch' || event.button !== 0) return;
    drag = { x: event.clientX, y: event.clientY, left: scroll.scrollLeft, top: scroll.scrollTop };
    scroll.setPointerCapture(event.pointerId);
    scroll.classList.add('is-dragging');
  });
  scroll.addEventListener('pointermove', (event) => {
    if (!drag) return;
    scroll.scrollLeft = drag.left - (event.clientX - drag.x);
    scroll.scrollTop = drag.top - (event.clientY - drag.y);
  });
  const endDrag = () => {
    drag = null;
    scroll.classList.remove('is-dragging');
  };
  scroll.addEventListener('pointerup', endDrag);
  scroll.addEventListener('pointercancel', endDrag);
  scroll.addEventListener('wheel', (event) => {
    if (!event.ctrlKey || !current) return;
    event.preventDefault();
    api.zoomBy(event.deltaY < 0 ? 1 : -1);
  }, { passive: false });
  select.addEventListener('change', () => draw(Number(select.value)));
  if (typeof ResizeObserver === 'function') new ResizeObserver(() => zoom === 0 && applyZoom()).observe(scroll);

  const api = {
    /** @param {Array<{ label: string, width: number, height: number, rgba: Uint8ClampedArray }>} list */
    show(list) {
      sheets = list;
      clear(select);
      list.forEach((sheet, index) => select.append(h('option', { value: String(index) }, `${sheet.label} (${sheet.width} x ${sheet.height})`)));
      picker.dataset.count = String(list.length);
      empty.hidden = list.length > 0;
      scroll.hidden = list.length === 0;
      zoom = 0;
      draw(0);
    },
    hasSheet: () => sheets.length > 0,
    count: () => sheets.length,
    zoomBy(delta) {
      if (!current) return;
      if (delta === 0) zoom = 0;
      else if (delta > 0) zoom = Math.min(32, applied < 1 ? 1 : Math.floor(applied) + 1);
      else zoom = applied <= 1 ? Math.max(0.125, applied / 2) : Math.ceil(applied) - 1;
      applyZoom();
    },
    zoomLabel: () => (current ? `${applied >= 1 ? applied : applied.toFixed(3).replace(/0+$/, '')}x` : ''),
    refit: applyZoom,
  };
  scroll.hidden = true;
  return api;
}

// ---------------------------------------------------------------------------
// Export pane
// ---------------------------------------------------------------------------

/**
 * @param {{
 *   tier: 'free' | 'pro',
 *   getAdapter: () => object | null, getConfig: () => object,
 *   hiddenParts: () => string[],
 *   sheetView: object, onRendered: (result: object) => void, onLocked: (topic: string) => void,
 *   onBusy: (running: boolean) => void     a render owns the adapter while it runs
 * }} api
 */
export function createExporter(api) {
  const runBox = $('#export-run');
  const progressBox = $('#export-progress');
  const progressText = $('#export-progress-text');
  const bar = $('#export-bar');
  const resultBox = $('#export-result');
  const cancelButton = $('#btn-cancel');
  let running = false;
  let cancelRequested = false;
  let urls = [];
  let staleNote = null;

  cancelButton.addEventListener('click', () => {
    cancelRequested = true;
    progressText.textContent = 'Cancelling';
  });

  function setRunning(on, label) {
    running = on;
    runBox.hidden = on;
    progressBox.hidden = !on;
    document.body.classList.toggle('is-rendering', on);
    api.onBusy(on);
    if (on) {
      bar.value = 0;
      progressText.textContent = label;
    }
  }

  function releaseUrls() {
    for (const url of urls) URL.revokeObjectURL(url);
    urls = [];
  }

  function fileRow(file) {
    const url = blobUrl(file.data, file.mime);
    urls.push(url);
    return h('li', { class: 'file' },
      h('span', { class: 'sl-badge file__kind' }, KIND[file.mime] || extensionOf(file.name).toUpperCase()),
      h('span', { class: 'file__name', title: file.name }, file.name),
      h('span', { class: 'file__size sl-mono' }, formatBytes(file.data.length)),
      h('a', { class: 'sl-btn sl-btn--sm file__get', href: url, download: file.name, 'aria-label': `Download ${file.name}` }, 'Download'));
  }

  function showResult(result) {
    releaseUrls();
    clear(resultBox);
    resultBox.hidden = false;
    const zipName = `${result.plan.name}.zip`;
    staleNote = h('p', { class: 'export__stale', hidden: true }, 'Settings changed since this render. Render again to update the files.');
    const plan = result.plan;
    resultBox.append(
      h('div', { class: 'export__done' },
        h('strong', null, `${result.stats.frames} frames rendered`),
        h('span', { class: 'sl-muted' }, ` \u00b7 ${plan.directions.length} direction${plan.directions.length === 1 ? '' : 's'}, ${result.frameWidth} x ${result.frameHeight} px${result.stats.colors ? `, ${result.stats.colors} colours` : ''}`)),
      staleNote,
      h('ul', { class: 'files', id: 'file-list' }, result.files.map(fileRow)),
      h('button', {
        class: 'sl-btn sl-btn--outline sl-btn--block', type: 'button', id: 'btn-zip',
        onclick: () => downloadBytes(zipName, 'application/zip', createZip(result.files.map((f) => ({ name: f.name, data: f.data })))),
      }, 'Download all (.zip)'));
    const warnings = result.warnings.filter((w, i, all) => all.indexOf(w) === i);
    if (warnings.length) {
      resultBox.append(h('ul', { class: 'notes notes--warn' }, warnings.map((w) => h('li', null, w))));
    }
  }

  async function render() {
    const adapter = api.getAdapter();
    if (running || !adapter) return;
    cancelRequested = false;
    setRunning(true, 'Rendering');
    const started = performance.now();
    try {
      const result = await renderJob(adapter, api.getConfig(), {
        onProgress(done, total, stage) {
          bar.max = total;
          bar.value = done;
          progressText.textContent = stage === 'render' ? `Rendering frame ${Math.min(done + 1, total - 2)} of ${total - 2}`
            : stage === 'palette' ? 'Reducing colours' : 'Writing files';
        },
        shouldCancel: () => cancelRequested,
        yield: makeYield(),
      });
      result.elapsed = performance.now() - started;
      showResult(result);
      const sheets = [];
      for (const sheet of result.sheets) sheets.push({ label: sheet.name, width: sheet.width, height: sheet.height, rgba: sheet.rgba });
      for (const sheet of result.normalSheets || []) sheets.push({ label: `${sheet.name} (normal)`, width: sheet.width, height: sheet.height, rgba: sheet.rgba });
      for (const sheet of result.depthSheets || []) sheets.push({ label: `${sheet.name} (depth)`, width: sheet.width, height: sheet.height, rgba: sheet.rgba });
      api.sheetView.show(sheets);
      api.onRendered(result);
    } catch (error) {
      if (error && (error.code === 'CANCELLED' || error.name === 'AbortError')) toast('Render cancelled.', 'info');
      else toast(`The sheet could not be rendered: ${error.message}`, 'danger');
    } finally {
      setRunning(false);
    }
  }

  // ---- batch (Pro) ----------------------------------------------------------------
  const batchBox = $('#batch');
  let batchFiles = [];

  function batchModels() {
    return batchFiles.filter((f) => MODEL_EXTENSIONS.indexOf(extensionOf(f.name)) >= 0);
  }

  function buildBatch() {
    clear(batchBox);
    batchBox.hidden = false;
    if (api.tier !== 'pro') {
      batchBox.append(h('div', { class: 'batch batch--locked' },
        h('div', { class: 'batch__head' }, h('h3', { class: 'pane__sub' }, 'Batch'),
          h('button', { class: 'sl-badge sl-badge--pro probadge', type: 'button', 'data-pro': 'batch', 'aria-label': 'Pro: what the Pro version adds', onclick: () => api.onLocked('batch') }, 'Pro')),
        h('p', { class: 'sl-help' }, 'Render many models with the same settings into one ZIP.')));
      return;
    }
    const input = h('input', { class: 'sl-sr-only', type: 'file', multiple: true, id: 'batch-input', tabindex: '-1', 'aria-label': 'Add models to the batch' });
    input.addEventListener('change', async () => {
      const added = await readFiles(input.files);
      input.value = '';
      api.addBatchFiles(added);
    });
    const models = batchModels();
    const list = h('ul', { class: 'batch__list', id: 'batch-list' }, models.map((file) => h('li', null,
      h('span', { class: 'file__name', title: file.name }, file.name),
      h('span', { class: 'file__size sl-mono' }, formatBytes(file.data.length)),
      h('button', {
        class: 'sl-btn sl-btn--ghost sl-btn--sm', type: 'button', 'aria-label': `Remove ${file.name}`,
        onclick: () => {
          batchFiles = batchFiles.filter((f) => f !== file);
          buildBatch();
        },
      }, 'Remove'))));
    const extras = batchFiles.length - models.length;
    batchBox.append(h('div', { class: 'batch' },
      h('div', { class: 'batch__head' }, h('h3', { class: 'pane__sub' }, 'Batch'),
        models.length ? h('span', { class: 'sl-badge' }, `${models.length} model${models.length === 1 ? '' : 's'}`) : null),
      h('p', { class: 'sl-help' }, 'Render many models with the current settings into one ZIP with a folder per model. Every .glb, .gltf, .fbx or .obj file is one model; .bin, .mtl and texture files are shared. Clips are matched by name: a model without the selected clips renders all of its clips.'),
      models.length ? list : null,
      extras > 0 ? h('p', { class: 'sl-help' }, `${extras} resource file${extras === 1 ? '' : 's'} (buffers, textures) added.`) : null,
      h('div', { class: 'sl-cluster' },
        h('button', { class: 'sl-btn sl-btn--sm', type: 'button', id: 'btn-batch-add', onclick: () => input.click() }, 'Add models'),
        models.length ? h('button', { class: 'sl-btn sl-btn--sm sl-btn--ghost', type: 'button', onclick: () => { batchFiles = []; buildBatch(); } }, 'Clear') : null,
        input),
      models.length ? h('button', { class: 'sl-btn sl-btn--outline sl-btn--block', type: 'button', id: 'btn-batch-run', onclick: runBatch }, `Render ${models.length} model${models.length === 1 ? '' : 's'} (.zip)`) : null,
      h('div', { id: 'batch-result' })));
  }

  async function runBatch() {
    const models = batchModels();
    if (running || models.length === 0) return;
    const resources = batchFiles.filter((f) => models.indexOf(f) < 0);
    const base = api.getConfig();
    const hidden = api.hiddenParts();
    cancelRequested = false;
    setRunning(true, 'Batch: loading');
    const entries = [];
    const report = [];
    const used = new Set();
    let cancelled = false;
    try {
      for (let i = 0; i < models.length; i++) {
        const file = models[i];
        let name = safeName(baseNameOf(file.name), 'model');
        for (let n = 2; used.has(name.toLowerCase()); n++) name = `${safeName(baseNameOf(file.name), 'model')}_${n}`;
        used.add(name.toLowerCase());
        let adapter = null;
        try {
          progressText.textContent = `Batch ${i + 1} of ${models.length}: loading ${file.name}`;
          await new Promise((resolve) => setTimeout(resolve, 0));
          const model = await loadModel([file, ...resources], { main: file.name });
          adapter = createSceneAdapter(model.object3d, model.clips);
          for (const mesh of adapter.meshes) if (hidden.indexOf(mesh.name) >= 0) adapter.setMeshVisible(mesh.id, false);
          const names = adapter.clips.map((c) => c.name);
          const clips = base.animation.clips.filter((c) => names.indexOf(c) >= 0);
          const config = JSON.parse(JSON.stringify(base));
          config.animation.clips = clips;
          config.export.name = name;
          const result = await renderJob(adapter, config, {
            onProgress(done, total) {
              bar.max = models.length;
              bar.value = i + done / total;
              progressText.textContent = `Batch ${i + 1} of ${models.length}: ${file.name}, frame ${Math.min(done + 1, total - 2)} of ${total - 2}`;
            },
            shouldCancel: () => cancelRequested,
            yield: makeYield(),
          });
          for (const out of result.files) entries.push({ name: `${name}/${out.name}`, data: out.data });
          report.push({ name: file.name, ok: true, text: `${result.stats.frames} frames, ${result.files.length} files` });
        } catch (error) {
          if (error && (error.code === 'CANCELLED' || error.name === 'AbortError')) {
            cancelled = true;
            break;
          }
          report.push({ name: file.name, ok: false, text: error.message });
        } finally {
          if (adapter && adapter.dispose) adapter.dispose();
        }
      }
    } finally {
      setRunning(false);
    }
    const box = clear($('#batch-result'));
    if (cancelled) {
      toast('Batch cancelled.', 'info');
      return;
    }
    box.append(h('ul', { class: 'notes' }, report.map((r) => h('li', { class: r.ok ? 'is-ok' : 'is-bad' }, h('strong', null, r.name), `: ${r.text}`))));
    if (entries.length) {
      const zip = createZip(entries);
      const url = blobUrl(zip, 'application/zip');
      urls.push(url);
      box.append(h('a', { class: 'sl-btn sl-btn--primary sl-btn--block', href: url, download: 'spritelathe-batch.zip', id: 'batch-download' },
        `Download batch ZIP (${formatBytes(zip.length)})`));
      toast(`Batch finished: ${report.filter((r) => r.ok).length} of ${models.length} models rendered.`, 'ok');
    } else {
      toast('The batch produced no files. See the list for the reason.', 'danger');
    }
  }

  api.addBatchFiles = (files) => {
    const known = new Set(batchFiles.map((f) => f.name.toLowerCase()));
    for (const file of files) {
      if (known.has(file.name.toLowerCase())) batchFiles = batchFiles.filter((f) => f.name.toLowerCase() !== file.name.toLowerCase());
      batchFiles.push(file);
    }
    buildBatch();
  };
  buildBatch();

  return {
    render,
    isRunning: () => running,
    markStale() {
      if (staleNote) staleNote.hidden = false;
    },
    addBatchFiles: api.addBatchFiles,
  };
}
