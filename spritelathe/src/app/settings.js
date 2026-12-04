// The settings panel. Every control is generated from SCHEMA / GROUPS in core/config.js,
// so labels, help texts, ranges, enum values and tier limits cannot drift from the engine.

import {
  GROUPS, SCHEMA, CAMERA_PRESETS, PALETTES, getPalette, parsePalette, paletteFromImage, paletteToHexList, decodePng,
} from '../core/index.js';
import { h, clear, uid, toast, readFiles, extensionOf } from './ui.js';

const OPEN_GROUPS = ['frame', 'camera', 'animation'];
const OPEN_KEY = 'spritelathe.groups.v1';

function readOpenGroups() {
  try {
    const stored = JSON.parse(localStorage.getItem(OPEN_KEY));
    if (Array.isArray(stored)) return stored;
  } catch (error) { /* storage is unavailable or empty: use the defaults */ }
  return OPEN_GROUPS;
}

function trimNumber(value, step) {
  const digits = step >= 1 ? 0 : step >= 0.1 ? 1 : step >= 0.01 ? 2 : 3;
  const text = Number(value).toFixed(digits);
  return digits ? text.replace(/\.?0+$/, '') : text;
}

/**
 * @param {{
 *   root: HTMLElement, tier: 'free' | 'pro',
 *   getConfig: () => object,
 *   change: (path: string, value: any) => void,          one option changed
 *   patch: (partial: object) => void,                    several options at once
 *   cameraPreset: (id: string) => void,
 *   locked: (topic: string) => void                      a Pro-only control was clicked
 * }} api
 */
export function createSettings(api) {
  const { root, tier } = api;
  const updaters = [];
  let adapter = null;
  let clipHost = null;
  const openGroups = new Set(readOpenGroups());

  const value = (option) => api.getConfig()[option.group][option.key];

  function proBadge(topic, hint) {
    return h('button', {
      class: 'sl-badge sl-badge--pro probadge', type: 'button', 'data-pro': topic, 'data-help': hint || 'Part of the Pro version. Click to see what Pro adds.',
      'aria-label': `Pro${hint ? `: ${hint}` : ''}. What the Pro version adds`, onclick: (event) => {
        event.preventDefault();
        event.stopPropagation();
        api.locked(topic);
      },
    }, 'Pro');
  }

  function row(option, control, extra) {
    const helpId = uid('help');
    const help = h('p', { class: 'sl-help row__helptext', id: helpId, hidden: true }, option.help);
    const helpButton = h('button', {
      class: 'row__helpbtn', type: 'button', 'aria-label': `About ${option.label}`, 'aria-expanded': 'false', 'aria-controls': helpId,
      onclick: () => {
        help.hidden = !help.hidden;
        helpButton.setAttribute('aria-expanded', String(!help.hidden));
      },
    }, '?');
    return h('div', { class: `row row--${option.type}`, 'data-path': option.path },
      h('div', { class: 'row__label' },
        h('label', { for: control.id, 'data-help': option.help }, option.label), helpButton, extra),
      h('div', { class: 'row__control' }, control.node),
      help);
  }

  // ---- number / int ---------------------------------------------------------------
  function numberRow(option) {
    const rule = option.tiers[tier];
    const max = rule && rule.max !== undefined ? rule.max : option.max;
    const id = uid('opt');
    const range = h('input', {
      class: 'sl-range', type: 'range', min: option.min, max, step: option.step, 'aria-label': option.label, tabindex: '-1',
    });
    const number = h('input', {
      class: 'sl-input sl-input--num', type: 'number', id, min: option.min, max, step: option.step, inputmode: option.type === 'int' ? 'numeric' : 'decimal',
    });
    const paint = (v) => range.style.setProperty('--sl-fill', `${((v - option.min) / (max - option.min)) * 100}%`);
    const push = (raw) => {
      const v = Number(raw);
      if (raw === '' || v !== v) return;
      api.change(option.path, option.type === 'int' ? Math.round(v) : v);
    };
    range.addEventListener('input', () => {
      number.value = trimNumber(range.value, option.step);
      paint(Number(range.value));
      push(range.value);
    });
    number.addEventListener('input', () => push(number.value));
    const settle = () => {
      number.value = trimNumber(value(option), option.step);
    };
    number.addEventListener('change', settle);
    number.addEventListener('blur', settle);
    updaters.push(() => {
      const v = value(option);
      range.value = String(v);
      paint(v);
      if (document.activeElement !== number) number.value = trimNumber(v, option.step);
    });
    const badge = rule && rule.max !== undefined ? proBadge(option.path, `Free: up to ${max}. Pro: up to ${option.max}.`) : null;
    return row(option, { id, node: [range, number] }, badge);
  }

  // ---- boolean --------------------------------------------------------------------
  function booleanRow(option) {
    const rule = option.tiers[tier];
    const fixed = rule && rule.fixed !== undefined;
    const id = uid('opt');
    const input = h('input', { class: 'sl-switch', type: 'checkbox', id, role: 'switch' });
    if (fixed) {
      input.setAttribute('aria-disabled', 'true');
      input.addEventListener('click', (event) => {
        event.preventDefault();
        api.locked(option.path);
      });
    } else {
      input.addEventListener('change', () => api.change(option.path, input.checked));
    }
    updaters.push(() => {
      input.checked = Boolean(value(option));
    });
    const node = row(option, { id, node: input }, fixed ? proBadge(option.path) : null);
    if (fixed) node.classList.add('row--locked');
    return node;
  }

  // ---- enum -----------------------------------------------------------------------
  function enumRow(option) {
    const rule = option.tiers[tier];
    if (rule && rule.values) return segmentedRow(option, rule.values);
    const fixed = rule && rule.fixed !== undefined;
    const id = uid('opt');
    const select = h('select', { class: 'sl-select', id },
      option.values.map((entry) => h('option', { value: String(entry.value) }, entry.label)));
    if (fixed) {
      // the choices stay visible; picking a Pro one explains what Pro adds and snaps back
      select.addEventListener('change', () => {
        select.value = String(value(option));
        api.locked(option.path);
      });
    } else {
      select.addEventListener('change', () => {
        const entry = option.values.find((e) => String(e.value) === select.value);
        api.change(option.path, entry.value);
      });
    }
    updaters.push(() => {
      select.value = String(value(option));
    });
    const node = row(option, { id, node: select }, fixed ? proBadge(option.path) : null);
    if (fixed) node.classList.add('row--locked');
    return node;
  }

  // enum as buttons; values outside `allowed` are visible but locked
  function segmentedRow(option, allowed) {
    const id = uid('opt');
    const buttons = option.values.map((entry) => {
      const isLocked = allowed && allowed.indexOf(entry.value) < 0;
      const button = h('button', {
        class: `sl-seg__item${isLocked ? ' is-locked' : ''}`, type: 'button', 'data-value': String(entry.value),
        'aria-pressed': 'false', title: entry.label,
        'aria-label': isLocked ? `${entry.label} (Pro)` : entry.label,
        onclick: () => (isLocked ? api.locked(option.path) : api.change(option.path, entry.value)),
      }, String(entry.value), isLocked ? h('span', { class: 'lock', 'aria-hidden': 'true' }, 'Pro') : null);
      if (isLocked) button.dataset.locked = 'true';
      return button;
    });
    const group = h('div', { class: 'sl-seg seg--fill', id, role: 'group', 'aria-label': option.label }, buttons);
    updaters.push(() => {
      const v = String(value(option));
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.value === v));
    });
    return row(option, { id, node: group });
  }

  // ---- colour ---------------------------------------------------------------------
  function colorRow(option) {
    const id = uid('opt');
    const keyword = option.keywords[0] || null;
    let last = /^#/.test(option.default) ? option.default : '#1a1c2c';
    const picker = h('input', { class: 'colorpick', type: 'color', id });
    const hex = h('span', { class: 'sl-mono colorhex' });
    picker.addEventListener('input', () => {
      last = picker.value;
      api.change(option.path, picker.value);
    });
    let keywordBox = null;
    const nodes = [picker, hex];
    if (keyword) {
      keywordBox = h('input', { type: 'checkbox' });
      keywordBox.addEventListener('change', () => api.change(option.path, keywordBox.checked ? keyword : last));
      nodes.unshift(h('label', { class: 'sl-check colorauto' }, keywordBox, keyword === 'auto' ? 'Auto' : 'Transparent'));
    }
    updaters.push(() => {
      const v = value(option);
      const isKeyword = keyword !== null && v === keyword;
      if (keywordBox) keywordBox.checked = isKeyword;
      if (!isKeyword) last = v;
      picker.value = last;
      picker.disabled = isKeyword;
      hex.textContent = isKeyword ? '' : v;
    });
    return row(option, { id, node: h('div', { class: 'colorctl' }, nodes) });
  }

  // ---- text -----------------------------------------------------------------------
  function stringRow(option) {
    const id = uid('opt');
    const input = h('input', { class: 'sl-input', type: 'text', id, maxlength: option.maxLength, spellcheck: 'false', autocomplete: 'off' });
    input.addEventListener('input', () => api.change(option.path, input.value));
    updaters.push(() => {
      if (document.activeElement !== input) input.value = value(option);
    });
    return row(option, { id, node: input });
  }

  // ---- camera presets -------------------------------------------------------------
  function cameraPresetRow(option) {
    const id = uid('opt');
    const buttons = Object.keys(CAMERA_PRESETS).map((presetId) => {
      const label = CAMERA_PRESETS[presetId].label;
      const cut = label.indexOf(' (');
      return h('button', {
        class: 'campreset', type: 'button', 'data-preset': presetId, 'aria-pressed': 'false',
        onclick: () => api.cameraPreset(presetId),
      }, h('strong', null, cut > 0 ? label.slice(0, cut) : label), cut > 0 ? h('span', null, label.slice(cut + 2, -1)) : null);
    });
    updaters.push(() => {
      const v = value(option);
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.preset === v));
    });
    const node = row(option, { id, node: h('div', { class: 'campresets', id, role: 'group', 'aria-label': option.label }, buttons) });
    node.classList.add('row--stack');
    return node;
  }

  // ---- animation clips ------------------------------------------------------------
  function clipsRow(option) {
    const id = uid('opt');
    clipHost = h('div', { class: 'clips', id, role: 'group', 'aria-label': 'Animation clips' });
    const single = tier === 'free';
    const node = row(option, { id, node: clipHost }, single ? proBadge('animation.maxClips', 'Free: one clip per sheet. Pro: all clips in one export.') : null);
    node.classList.add('row--stack');
    updaters.push(() => {
      const config = api.getConfig();
      const chosen = config.animation.clips;
      clipHost.classList.toggle('is-off', config.animation.static);
      for (const input of clipHost.querySelectorAll('input')) {
        input.checked = chosen.length === 0 ? !single || input.dataset.index === '0' : chosen.indexOf(input.value) >= 0;
      }
    });
    return node;
  }

  function buildClips() {
    if (!clipHost) return;
    clear(clipHost);
    const clips = adapter ? adapter.clips : [];
    if (clips.length === 0) {
      clipHost.append(h('p', { class: 'sl-help' }, adapter
        ? 'This model has no animation. It is rendered as a turntable: one frame per direction.'
        : 'Open a model to see its clips.'));
      return;
    }
    const single = tier === 'free';
    const name = uid('clip');
    const list = h('div', { class: 'clips__list' });
    clips.forEach((clip, index) => {
      const input = h('input', { type: single ? 'radio' : 'checkbox', name, value: clip.name, 'data-index': String(index) });
      input.addEventListener('change', () => {
        if (single) {
          api.change('animation.clips', [clip.name]);
          return;
        }
        const picked = Array.from(list.querySelectorAll('input')).filter((el) => el.checked).map((el) => el.value);
        if (picked.length === 0) {
          input.checked = true;
          toast('At least one clip stays selected. Use "Ignore animation" for a turntable.', 'info');
          return;
        }
        api.change('animation.clips', picked);
      });
      list.append(h('label', { class: 'clip' }, input, h('span', { class: 'clip__name' }, clip.name),
        h('span', { class: 'clip__time sl-mono' }, `${clip.duration.toFixed(2)} s`)));
    });
    clipHost.append(list);
    if (!single && clips.length > 1) {
      clipHost.append(h('div', { class: 'clips__tools' },
        h('button', { class: 'sl-btn sl-btn--sm', type: 'button', onclick: () => api.change('animation.clips', clips.map((c) => c.name)) }, 'Select all'),
        h('button', { class: 'sl-btn sl-btn--sm', type: 'button', onclick: () => api.change('animation.clips', [clips[0].name]) }, 'Only the first')));
    } else if (single && clips.length > 1) {
      clipHost.append(h('p', { class: 'sl-help' }, 'The free version exports one clip per sheet.'));
    }
  }

  // ---- palette --------------------------------------------------------------------
  function swatches(colors, limit = 64) {
    const strip = h('span', { class: 'swatches', 'aria-hidden': 'true' });
    for (const color of colors.slice(0, limit)) strip.append(h('i', { style: { background: color } }));
    return strip;
  }

  function palettePresetRow(option) {
    const id = uid('opt');
    const buttons = PALETTES.map((palette) => h('button', {
      class: 'palette', type: 'button', 'data-palette': palette.id, 'aria-pressed': 'false',
      title: palette.author ? `${palette.name} by ${palette.author}` : palette.name,
      onclick: () => api.patch({ palette: { mode: 'preset', preset: palette.id } }),
    }, h('span', { class: 'palette__name' }, palette.name, h('span', { class: 'palette__count sl-mono' }, String(palette.colors.length))),
    swatches(palette.colors)));
    updaters.push(() => {
      const v = value(option);
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.palette === v));
    });
    const node = row(option, { id, node: h('div', { class: 'palettes', id, role: 'group', 'aria-label': option.label }, buttons) });
    node.classList.add('row--stack');
    return node;
  }

  function applyCustomPalette(palette, name) {
    const colors = paletteToHexList(palette);
    if (colors.length === 0) throw new Error('No colours found.');
    api.patch({ palette: { mode: 'custom', custom: colors } });
    toast(`${name}: ${colors.length} colours loaded as the custom palette.`, 'ok');
  }

  async function importPaletteFile(file) {
    try {
      const [entry] = await readFiles([file]);
      if (extensionOf(entry.name) === 'png') {
        applyCustomPalette(paletteFromImage(decodePng(entry.data)), entry.name);
      } else {
        const parsed = parsePalette(new TextDecoder().decode(entry.data), entry.name);
        applyCustomPalette(parsed.palette, parsed.name);
      }
    } catch (error) {
      toast(`${file.name} could not be read as a palette: ${String(error.message).replace(/^parsePalette:\s*/, '')}`, 'danger');
    }
  }

  function paletteCustomRow(option) {
    const id = uid('opt');
    const strip = h('div', { class: 'custompal__strip' });
    const text = h('textarea', {
      class: 'sl-textarea sl-mono', id, rows: 3, spellcheck: 'false',
      placeholder: 'Paste colours: #1a1c2c, #5d275d ... or the text of a .hex, .gpl or .pal file',
    });
    const fileInput = h('input', { class: 'sl-sr-only', type: 'file', accept: '.hex,.gpl,.pal,.txt,.png,image/png,text/plain', tabindex: '-1', 'aria-label': 'Import palette file', id: 'palette-file' });
    fileInput.addEventListener('change', () => {
      if (fileInput.files[0]) importPaletteFile(fileInput.files[0]);
      fileInput.value = '';
    });
    const use = () => {
      try {
        const parsed = parsePalette(text.value, 'Pasted palette');
        applyCustomPalette(parsed.palette, 'Pasted palette');
        text.value = '';
      } catch (error) {
        toast(`These colours could not be read: ${String(error.message).replace(/^parsePalette:\s*/, '')}`, 'danger');
      }
    };
    updaters.push(() => {
      const colors = value(option);
      clear(strip);
      if (colors.length) strip.append(swatches(colors, 256), h('span', { class: 'sl-help' }, `${colors.length} colours`));
      else strip.append(h('span', { class: 'sl-help' }, 'No custom colours yet.'));
    });
    const node = row(option, {
      id,
      node: h('div', { class: 'custompal' }, strip, text,
        h('div', { class: 'sl-cluster' },
          h('button', { class: 'sl-btn sl-btn--sm', type: 'button', onclick: use, id: 'palette-use' }, 'Use pasted colours'),
          h('button', { class: 'sl-btn sl-btn--sm', type: 'button', onclick: () => fileInput.click() }, 'Import .hex / .gpl / .pal / PNG'),
          fileInput)),
    });
    node.classList.add('row--stack');
    return node;
  }

  function paletteModeRow(option) {
    const id = uid('opt');
    const select = h('select', { class: 'sl-select', id },
      option.values.map((entry) => h('option', { value: entry.value }, entry.label)));
    select.addEventListener('change', () => {
      const config = api.getConfig();
      if (select.value === 'custom' && config.palette.custom.length === 0) {
        // an empty custom list is not a valid palette: start from the current preset
        const seed = getPalette(config.palette.preset);
        api.patch({ palette: { mode: 'custom', custom: seed ? seed.colors.slice() : ['#000000', '#ffffff'] } });
      } else {
        api.change(option.path, select.value);
      }
    });
    updaters.push(() => {
      select.value = value(option);
    });
    return row(option, { id, node: select });
  }

  // ---- assemble -------------------------------------------------------------------
  const SPECIAL = {
    'camera.preset': cameraPresetRow,
    'camera.directions': (option) => segmentedRow(option, (option.tiers[tier] || {}).values || null),
    'animation.clips': clipsRow,
    'palette.mode': paletteModeRow,
    'palette.preset': palettePresetRow,
    'palette.custom': paletteCustomRow,
  };
  // rows that only matter for some values of another option
  const WHEN = {
    'palette.colors': (c) => c.palette.mode === 'auto',
    'palette.preset': (c) => c.palette.mode === 'preset',
    'palette.custom': (c) => c.palette.mode === 'custom',
    'palette.dither': (c) => c.palette.mode !== 'none',
    'palette.ditherStrength': (c) => c.palette.mode !== 'none' && c.palette.dither !== 'none',
    'sheet.columns': (c) => c.sheet.layout === 'grid',
    'export.gifScale': (c) => c.export.gif,
    'export.gifBackground': (c) => c.export.gif,
  };

  function build() {
    clear(root);
    updaters.length = 0;
    for (const group of GROUPS) {
      const body = h('div', { class: 'group__body' });
      for (const option of SCHEMA) {
        if (option.group !== group.id) continue;
        const rule = option.tiers[tier];
        // the free clip limit is expressed by the clip list itself (one clip at a time)
        if (option.path === 'animation.maxClips' && rule && rule.fixed !== undefined) continue;
        const make = SPECIAL[option.path]
          || (option.type === 'int' || option.type === 'number' ? numberRow
            : option.type === 'boolean' ? booleanRow
              : option.type === 'enum' ? enumRow
                : option.type === 'color' ? colorRow
                  : option.type === 'string' ? stringRow : null);
        if (!make) continue;
        const node = make(option);
        const when = WHEN[option.path];
        if (when) updaters.push(() => { node.hidden = !when(api.getConfig()); });
        body.append(node);
      }
      const details = h('details', { class: 'group', 'data-group': group.id, open: openGroups.has(group.id) },
        h('summary', { class: 'group__head' }, h('span', { class: 'group__name' }, group.label), h('span', { class: 'group__doc' }, group.doc)),
        body);
      details.addEventListener('toggle', () => {
        if (details.open) openGroups.add(group.id);
        else openGroups.delete(group.id);
        try {
          localStorage.setItem(OPEN_KEY, JSON.stringify(Array.from(openGroups)));
        } catch (error) { /* private mode: the open state is simply not remembered */ }
      });
      root.append(details);
    }
    buildClips();
  }

  build();

  return {
    sync() {
      for (const update of updaters) update();
    },
    setModel(next) {
      adapter = next;
      buildClips();
    },
    importPalette: importPaletteFile,
  };
}
