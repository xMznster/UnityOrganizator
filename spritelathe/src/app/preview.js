// Live preview: one palette per config (preparePalette), frames rendered on demand with
// renderPreviewFrame inside animation frames, under a time budget, and cached. The
// preview shows exactly the frames the export will contain (same framing, same times).

import { preparePalette, renderPreviewFrame } from '../core/index.js';

const FRAME_BUDGET_MS = 14;
const CACHE_BYTES = 96 * 1024 * 1024;
const QUICK_PALETTE_FRAMES = 6;

/**
 * @param {{
 *   canvas: HTMLCanvasElement, cells: HTMLElement, wrap: HTMLElement, viewport: HTMLElement,
 *   onPrepared: (prepared: object | null, error: Error | null) => void,
 *   onFrame: (info: { frame: number, frameCount: number, direction: number }) => void,
 *   onSelectDirection: (index: number) => void
 * }} opts
 */
export function createPreview(opts) {
  const { canvas, cells, wrap, viewport } = opts;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const state = {
    adapter: null,
    config: null,
    prepared: null,
    cache: new Map(),
    cacheBytes: 0,
    view: 'single',
    direction: 0,
    clip: 0,
    playing: true,
    frame: 0,
    clock: 0,          // animation time in seconds
    lastTick: 0,
    zoom: 0,           // 0 = fit
    appliedZoom: 1,
    dirty: true,
    visible: true,
    suspended: false,  // a full render owns the adapter: its pose buffers must not be touched
    pending: false,
    revision: 0,
    cols: 1,
    layoutKey: '',
  };
  let prepareTimer = 0;
  let refineTimer = 0;
  let raf = 0;

  function dropCache() {
    state.cache.clear();
    state.cacheBytes = 0;
  }

  // Frames sampled for an automatic palette: fewer for large frames, fewer still while dragging.
  function paletteFrames(config, quick) {
    const area = config.frame.width * config.frame.height;
    const full = Math.max(2, Math.min(24, Math.round((24 * 4096 * 2) / area)));
    return quick ? Math.min(QUICK_PALETTE_FRAMES, full) : full;
  }

  function prepare(quick) {
    if (!state.adapter || !state.config) return;
    if (state.suspended) {
      state.pending = true;
      return;
    }
    try {
      state.prepared = preparePalette(state.adapter, state.config, { maxFrames: paletteFrames(state.config, quick) });
      dropCache();
      const plan = state.prepared.plan;
      if (state.direction >= plan.directions.length) state.direction = 0;
      if (state.clip >= plan.clips.length) state.clip = 0;
      state.dirty = true;
      state.revision += 1;
      opts.onPrepared(state.prepared, null);
    } catch (error) {
      state.prepared = null;
      opts.onPrepared(null, error);
    }
    schedule();
  }

  /** The config or the model changed. `immediate` skips the debounce (model load, preset click). */
  function invalidate(immediate) {
    clearTimeout(prepareTimer);
    clearTimeout(refineTimer);
    if (state.suspended) {
      state.pending = true;
      return;
    }
    if (immediate) {
      prepare(false);
      return;
    }
    // quick palette while the user is dragging, the full one once they pause
    prepareTimer = setTimeout(() => requestAnimationFrame(() => prepare(true)), 40);
    refineTimer = setTimeout(() => requestAnimationFrame(() => prepare(false)), 420);
  }

  function frameImage(direction, frame) {
    const key = direction * 4096 + frame;
    let image = state.cache.get(key);
    if (image) return image;
    const plan = state.prepared.plan;
    const clip = plan.clips[state.clip];
    const result = renderPreviewFrame(state.adapter, state.config, {
      clip: state.clip, time: clip.times[frame], direction, prepared: state.prepared,
    });
    image = new ImageData(new Uint8ClampedArray(result.rgba), result.width, result.height);
    if (state.cacheBytes + image.data.length > CACHE_BYTES) dropCache();
    state.cache.set(key, image);
    state.cacheBytes += image.data.length;
    return image;
  }

  function layout() {
    const plan = state.prepared.plan;
    const fw = plan.frameWidth;
    const fh = plan.frameHeight;
    const count = state.view === 'all' ? plan.directions.length : 1;
    const availW = Math.max(40, viewport.clientWidth - 24);
    const availH = Math.max(40, viewport.clientHeight - 24);
    // choose the column count that allows the largest integer zoom
    let best = { cols: 1, zoom: 0 };
    for (let cols = 1; cols <= count; cols++) {
      const rows = Math.ceil(count / cols);
      const fit = Math.min(availW / (cols * fw), availH / (rows * fh));
      const empty = cols * rows - count;
      const score = fit - empty * 0.001;
      if (score > best.zoom + 1e-9) best = { cols, zoom: score };
    }
    const cols = best.cols;
    const rows = Math.ceil(count / cols);
    const fit = Math.min(availW / (cols * fw), availH / (rows * fh));
    const fitZoom = fit >= 1 ? Math.floor(fit) : Math.max(0.25, Math.floor(fit * 4) / 4);
    const zoom = state.zoom > 0 ? state.zoom : fitZoom;
    const key = `${state.view}|${fw}|${fh}|${count}|${cols}|${zoom}`;
    state.cols = cols;
    state.appliedZoom = zoom;
    if (key === state.layoutKey) return;
    state.layoutKey = key;
    canvas.width = cols * fw;
    canvas.height = rows * fh;
    canvas.style.width = `${cols * fw * zoom}px`;
    canvas.style.height = `${rows * fh * zoom}px`;
    wrap.style.setProperty('--sl-checker-size', `${Math.max(4, zoom * 4)}px`);
    // overlay buttons in the all-directions view: click a cell to open that direction
    cells.hidden = state.view !== 'all';
    cells.textContent = '';
    if (state.view === 'all') {
      cells.style.gridTemplateColumns = `repeat(${cols}, ${fw * zoom}px)`;
      cells.style.gridAutoRows = `${fh * zoom}px`;
      for (const direction of plan.directions) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'stage__cell';
        button.setAttribute('aria-label', `Show direction ${direction.name}`);
        const label = document.createElement('span');
        label.textContent = direction.name;
        button.append(label);
        button.addEventListener('click', () => opts.onSelectDirection(direction.index));
        cells.append(button);
      }
    }
    state.dirty = true;
  }

  function draw(now) {
    const plan = state.prepared.plan;
    const clip = plan.clips[state.clip];
    if (state.playing && clip.frameCount > 1) {
      if (state.lastTick) state.clock += Math.min(0.25, (now - state.lastTick) / 1000);
      const frame = Math.floor(state.clock * clip.fps) % clip.frameCount;
      if (frame !== state.frame) {
        state.frame = frame;
        state.dirty = true;
      }
    }
    state.lastTick = now;
    if (state.frame >= clip.frameCount) state.frame = 0;
    layout();
    if (!state.dirty) return;
    const fw = plan.frameWidth;
    const fh = plan.frameHeight;
    const started = performance.now();
    let complete = true;
    if (state.view === 'all') {
      const order = plan.directions.map((d) => d.index);
      // the selected direction first, so it never lags
      order.sort((a, b) => (a === state.direction ? -1 : b === state.direction ? 1 : a - b));
      for (const index of order) {
        const key = index * 4096 + state.frame;
        if (!state.cache.has(key) && performance.now() - started > FRAME_BUDGET_MS) {
          complete = false;
          continue;
        }
        ctx.putImageData(frameImage(index, state.frame), (index % state.cols) * fw, Math.floor(index / state.cols) * fh);
      }
    } else {
      ctx.putImageData(frameImage(state.direction, state.frame), 0, 0);
    }
    state.dirty = !complete;
    canvas.dataset.rev = String(state.revision);
    canvas.dataset.frame = String(state.frame);
    opts.onFrame({ frame: state.frame, frameCount: clip.frameCount, direction: state.direction });
  }

  function tick(now) {
    raf = 0;
    if (!state.prepared || !state.visible || state.suspended) return;
    try {
      draw(now);
    } catch (error) {
      state.prepared = null;
      opts.onPrepared(null, error);
      return;
    }
    const clip = state.prepared.plan.clips[state.clip];
    if (state.dirty || (state.playing && clip.frameCount > 1)) schedule();
  }

  function schedule() {
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function touch() {
    state.dirty = true;
    state.layoutKey = '';
    schedule();
  }

  if (typeof ResizeObserver === 'function') new ResizeObserver(touch).observe(viewport);
  window.addEventListener('resize', touch);

  return {
    state,
    setModel(adapter) {
      state.adapter = adapter;
      state.prepared = null;
      state.direction = 0;
      state.clip = 0;
      state.frame = 0;
      state.clock = 0;
      dropCache();
    },
    setConfig(config, immediate) {
      state.config = config;
      invalidate(immediate || !state.prepared);
    },
    /** Something outside the config changed what the model looks like (part visibility). */
    refresh() {
      invalidate(true);
    },
    /** While suspended the preview does not touch the adapter (a render job is using it). */
    suspend(on) {
      state.suspended = on;
      if (on) return;
      state.lastTick = 0;
      if (state.pending) {
        state.pending = false;
        prepare(false);
      } else {
        touch();
      }
    },
    setView(view) {
      state.view = view;
      touch();
    },
    setVisible(visible) {
      state.visible = visible;
      if (visible) {
        state.lastTick = 0;
        touch();
      }
    },
    setDirection(index) {
      if (!state.prepared) return;
      const count = state.prepared.plan.directions.length;
      state.direction = ((index % count) + count) % count;
      touch();
    },
    setClip(index) {
      if (!state.prepared || !state.prepared.plan.clips[index]) return;
      state.clip = index;
      state.frame = 0;
      state.clock = 0;
      dropCache();
      touch();
    },
    setPlaying(playing) {
      state.playing = playing;
      state.lastTick = 0;
      if (!playing) state.clock = state.prepared ? state.frame / state.prepared.plan.clips[state.clip].fps : 0;
      schedule();
    },
    stepFrame(delta) {
      if (!state.prepared) return;
      const clip = state.prepared.plan.clips[state.clip];
      state.frame = (((state.frame + delta) % clip.frameCount) + clip.frameCount) % clip.frameCount;
      state.clock = state.frame / clip.fps;
      touch();
    },
    /** delta: +1 / -1 steps the integer zoom, 0 returns to fit. */
    zoomBy(delta) {
      if (delta === 0) state.zoom = 0;
      else state.zoom = Math.max(1, Math.min(32, Math.round(state.appliedZoom) + delta));
      touch();
    },
    /** Pose time of the frame on screen (for thumbnails). */
    currentTime() {
      if (!state.prepared) return 0;
      const clip = state.prepared.plan.clips[state.clip];
      return clip.times[Math.min(state.frame, clip.frameCount - 1)] || 0;
    },
  };
}
