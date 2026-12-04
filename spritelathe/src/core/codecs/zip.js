// ZIP writer. The container is written here rather than by fflate's zipSync because
// zipSync stamps entries with the local time zone of the machine; this writer uses
// one fixed timestamp, so identical input gives identical bytes everywhere.
// Compression is fflate's deflate (a zlib stream with its wrapper removed).

import { zlibSync } from 'fflate';
import { crc32 } from './png.js';

// 1980-01-01 00:00:00, the earliest time a ZIP entry can carry.
const DOS_TIME = 0;
const DOS_DATE = (0 << 9) | (1 << 5) | 1;
const UTF8_FLAG = 0x0800;
const MAX_ENTRIES = 65535;
const MAX_SIZE = 0xffffffff;

function entryBytes(data, name) {
  if (typeof data === 'string') return new TextEncoder().encode(data);
  if (data instanceof Uint8Array) return data;
  if (data instanceof ArrayBuffer) return new Uint8Array(data);
  if (ArrayBuffer.isView(data)) return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  throw new TypeError(`createZip: entry "${name}" needs data as a Uint8Array or a string`);
}

function entryName(name) {
  if (typeof name !== 'string' || name === '') throw new TypeError('createZip: every entry needs a name');
  const clean = name.replace(/\\/g, '/');
  const parts = clean.split('/');
  if (clean.startsWith('/') || /^[A-Za-z]:/.test(clean) || parts.includes('..') || parts.includes('.') ||
      parts.slice(0, -1).includes('') || clean.includes('\0')) {
    throw new Error(`createZip: "${name}" is not a safe relative path`);
  }
  return clean;
}

/**
 * Build a ZIP archive.
 *
 * Entries keep their order. Each one is deflated, or stored when deflate does not
 * make it smaller (PNG files, for instance). Names are UTF-8 with forward slashes; a
 * name ending in '/' is a directory entry. All entries are dated 1980-01-01 00:00,
 * so the same input always gives the same bytes.
 *
 * @param {Array<{ name: string, data: Uint8Array | string }>} entries
 * @param {{ level?: number }} [opts]  deflate level 0..9 (default 9; 0 stores everything)
 * @returns {Uint8Array}
 */
export function createZip(entries, opts = {}) {
  if (!Array.isArray(entries)) throw new TypeError('createZip: entries must be an array');
  if (entries.length > MAX_ENTRIES) throw new RangeError(`createZip: at most ${MAX_ENTRIES} entries are supported`);
  const level = opts.level ?? 9;
  if (!Number.isInteger(level) || level < 0 || level > 9) throw new RangeError('createZip: level must be 0..9');

  const encoder = new TextEncoder();
  const seen = new Set();
  const files = [];
  let offset = 0;
  let centralSize = 0;
  for (const entry of entries) {
    const name = entryName(entry?.name);
    if (seen.has(name)) throw new Error(`createZip: duplicate entry name "${name}"`);
    seen.add(name);
    const nameBytes = encoder.encode(name);
    if (nameBytes.length > 65535) throw new RangeError(`createZip: the name "${name.slice(0, 40)}..." is too long`);
    const isDirectory = name.endsWith('/');
    const data = isDirectory && entry.data == null ? new Uint8Array(0) : entryBytes(entry.data, name);
    if (isDirectory && data.length > 0) throw new Error(`createZip: directory entry "${name}" cannot have data`);
    let body = data;
    let method = 0;
    if (level > 0 && data.length > 0) {
      const z = zlibSync(data, { level });
      // zlib = 2 byte header + raw deflate + 4 byte Adler-32.
      if (z.length - 6 < data.length) {
        body = z.subarray(2, z.length - 4);
        method = 8;
      }
    }
    const file = { nameBytes, data, body, method, crc: crc32(data), offset, isDirectory };
    files.push(file);
    offset += 30 + nameBytes.length + body.length;
    centralSize += 46 + nameBytes.length;
    if (data.length > MAX_SIZE || offset > MAX_SIZE) throw new RangeError('createZip: archives over 4 GB are not supported');
  }

  const out = new Uint8Array(offset + centralSize + 22);
  const view = new DataView(out.buffer);
  let at = 0;
  for (const file of files) {
    view.setUint32(at, 0x04034b50, true);
    view.setUint16(at + 4, file.method === 8 ? 20 : 10, true);
    view.setUint16(at + 6, UTF8_FLAG, true);
    view.setUint16(at + 8, file.method, true);
    view.setUint16(at + 10, DOS_TIME, true);
    view.setUint16(at + 12, DOS_DATE, true);
    view.setUint32(at + 14, file.crc, true);
    view.setUint32(at + 18, file.body.length, true);
    view.setUint32(at + 22, file.data.length, true);
    view.setUint16(at + 26, file.nameBytes.length, true);
    view.setUint16(at + 28, 0, true);
    out.set(file.nameBytes, at + 30);
    out.set(file.body, at + 30 + file.nameBytes.length);
    at += 30 + file.nameBytes.length + file.body.length;
  }
  for (const file of files) {
    view.setUint32(at, 0x02014b50, true);
    view.setUint16(at + 4, 20, true); // made by: MS-DOS attribute convention, spec 2.0
    view.setUint16(at + 6, file.method === 8 ? 20 : 10, true);
    view.setUint16(at + 8, UTF8_FLAG, true);
    view.setUint16(at + 10, file.method, true);
    view.setUint16(at + 12, DOS_TIME, true);
    view.setUint16(at + 14, DOS_DATE, true);
    view.setUint32(at + 16, file.crc, true);
    view.setUint32(at + 20, file.body.length, true);
    view.setUint32(at + 24, file.data.length, true);
    view.setUint16(at + 28, file.nameBytes.length, true);
    // extra length, comment length, disk number, internal attributes: all zero
    view.setUint32(at + 38, file.isDirectory ? 0x10 : 0, true);
    view.setUint32(at + 42, file.offset, true);
    out.set(file.nameBytes, at + 46);
    at += 46 + file.nameBytes.length;
  }
  view.setUint32(at, 0x06054b50, true);
  view.setUint16(at + 8, files.length, true);
  view.setUint16(at + 10, files.length, true);
  view.setUint32(at + 12, centralSize, true);
  view.setUint32(at + 16, offset, true);
  return out;
}
