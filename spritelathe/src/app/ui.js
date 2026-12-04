// Small DOM helpers shared by the app modules: element builder, toasts, dialogs,
// tooltips, downloads and file reading. No framework.

/** h('button', { class: 'x', onclick: fn, dataset: { a: 1 } }, 'text', child) */
export function h(tag, attrs, ...children) {
  const node = document.createElement(tag);
  if (attrs) {
    for (const key of Object.keys(attrs)) {
      const value = attrs[key];
      if (value === undefined || value === null || value === false) continue;
      if (key === 'class') node.className = value;
      else if (key === 'dataset') Object.assign(node.dataset, value);
      else if (key === 'style' && typeof value === 'object') Object.assign(node.style, value);
      else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2), value);
      else if (key === 'text') node.textContent = value;
      else if (key === 'checked' || key === 'value' || key === 'disabled' || key === 'hidden' || key === 'selected' || key === 'open') node[key] = value;
      else node.setAttribute(key, value === true ? '' : String(value));
    }
  }
  append(node, children);
  return node;
}

function append(node, children) {
  for (const child of children) {
    if (child === undefined || child === null || child === false) continue;
    if (Array.isArray(child)) append(node, child);
    else node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
}

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export function clear(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
  return node;
}

let idCounter = 0;
export function uid(prefix = 'sl') {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

export function debounce(fn, ms) {
  let timer = 0;
  const wrapped = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
  wrapped.cancel = () => clearTimeout(timer);
  return wrapped;
}

export function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(n < 10240 ? 1 : 0)} KB`;
  return `${(n / 1048576).toFixed(1)} MB`;
}

export function formatCount(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// ---------------------------------------------------------------------------
// Toasts
// ---------------------------------------------------------------------------

/** kind: 'info' | 'ok' | 'warn' | 'danger' */
export function toast(message, kind = 'info', ms) {
  const host = $('#toasts');
  const node = h('div', { class: `sl-toast${kind === 'info' ? '' : ` sl-toast--${kind}`}` },
    h('span', { class: 'sl-toast__text' }, message),
    h('button', { class: 'toastx', type: 'button', 'aria-label': 'Dismiss', onclick: () => node.remove() }, '×'));
  host.append(node);
  while (host.children.length > 4) host.firstChild.remove();
  const life = ms || (kind === 'danger' ? 12000 : kind === 'warn' ? 8000 : 4000);
  setTimeout(() => node.remove(), life);
  return node;
}

// ---------------------------------------------------------------------------
// Dialogs (native <dialog>: focus trap, Escape and backdrop come with it)
// ---------------------------------------------------------------------------

export function openDialog({ title, body, wide = false, actions = [] }) {
  const titleId = uid('dlg');
  const dialog = h('dialog', { class: `dlg${wide ? ' dlg--wide' : ''}`, 'aria-labelledby': titleId });
  const close = () => dialog.close();
  dialog.append(
    h('div', { class: 'dlg__head' },
      h('h2', { class: 'dlg__title', id: titleId }, title),
      h('button', { class: 'sl-btn sl-btn--ghost sl-btn--icon', type: 'button', 'aria-label': 'Close', onclick: close }, '×')),
    h('div', { class: 'dlg__body' }, body),
    h('div', { class: 'dlg__foot' }, actions, h('button', { class: 'sl-btn', type: 'button', onclick: close }, 'Close')),
  );
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener('close', () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}

// ---------------------------------------------------------------------------
// Tooltips: one floating element, shown for [data-help] on hover and keyboard focus
// ---------------------------------------------------------------------------

export function initTooltips() {
  const tip = $('#tooltip');
  let current = null;
  let timer = 0;
  const hide = () => {
    clearTimeout(timer);
    current = null;
    tip.hidden = true;
  };
  const show = (target) => {
    const text = target.getAttribute('data-help');
    if (!text) return;
    tip.textContent = text;
    tip.hidden = false;
    const r = target.getBoundingClientRect();
    const t = tip.getBoundingClientRect();
    let left = r.left + r.width / 2 - t.width / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - t.width - 8));
    let top = r.top - t.height - 8;
    if (top < 8) top = r.bottom + 8;
    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
  };
  const enter = (event, delay) => {
    const target = event.target instanceof Element ? event.target.closest('[data-help]') : null;
    if (target === current) return;
    hide();
    if (!target) return;
    current = target;
    timer = setTimeout(() => current === target && show(target), delay);
  };
  document.addEventListener('pointerover', (event) => {
    if (event.pointerType === 'touch') return;
    enter(event, 350);
  });
  document.addEventListener('focusin', (event) => {
    if (event.target instanceof Element && event.target.matches(':focus-visible')) enter(event, 100);
  });
  document.addEventListener('focusout', hide);
  document.addEventListener('pointerdown', hide);
  document.addEventListener('keydown', (event) => event.key === 'Escape' && hide());
  window.addEventListener('scroll', hide, true);
}

// ---------------------------------------------------------------------------
// Downloads: Blob URLs on real <a download> links. This works in sandboxed and
// cross-origin iframes (itch.io) where window.open or navigation would be blocked.
// ---------------------------------------------------------------------------

export function blobUrl(data, mime) {
  return URL.createObjectURL(new Blob([data], { type: mime || 'application/octet-stream' }));
}

export function downloadBytes(name, mime, data) {
  const url = blobUrl(data, mime);
  const link = h('a', { href: url, download: name, style: { display: 'none' } });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

// ---------------------------------------------------------------------------
// Files
// ---------------------------------------------------------------------------

/** FileList / File[] -> [{ name, data: Uint8Array }] */
export async function readFiles(fileList) {
  const files = Array.from(fileList);
  return Promise.all(files.map(async (file) => ({ name: file.name, data: new Uint8Array(await file.arrayBuffer()) })));
}

function readEntries(reader) {
  return new Promise((resolve, reject) => reader.readEntries(resolve, reject));
}

async function walkEntry(entry, out) {
  if (entry.isFile) {
    out.push(await new Promise((resolve, reject) => entry.file(resolve, reject)));
  } else if (entry.isDirectory) {
    const reader = entry.createReader();
    for (;;) {
      const batch = await readEntries(reader);
      if (batch.length === 0) break;
      for (const child of batch) await walkEntry(child, out);
    }
  }
}

/** Files of a drop, including the contents of dropped folders. */
export async function filesFromDrop(dataTransfer) {
  const items = dataTransfer.items ? Array.from(dataTransfer.items) : [];
  const entries = items.map((item) => (item.kind === 'file' && item.webkitGetAsEntry ? item.webkitGetAsEntry() : null));
  if (entries.some((e) => e && e.isDirectory)) {
    const out = [];
    for (const entry of entries) if (entry) await walkEntry(entry, out);
    return out;
  }
  return Array.from(dataTransfer.files || []);
}

export function extensionOf(name) {
  const dot = name.lastIndexOf('.');
  return dot < 0 ? '' : name.slice(dot + 1).toLowerCase();
}

export function baseNameOf(name) {
  const file = name.split(/[\\/]/).pop();
  const dot = file.lastIndexOf('.');
  return dot > 0 ? file.slice(0, dot) : file;
}

export function safeName(text, fallback = 'sprite') {
  const clean = String(text).replace(/[^A-Za-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 64);
  return clean || fallback;
}

export function prefersReducedMotion() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}
