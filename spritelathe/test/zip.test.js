import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { unzipSync } from 'fflate';
import { createZip } from '../src/core/codecs/zip.js';
import { encodePng } from '../src/core/codecs/png.js';

const TMP = fileURLToPath(new URL('../.tmp/test/zip/', import.meta.url));
mkdirSync(TMP, { recursive: true });
const has = (tool, args) => spawnSync(tool, args).status === 0;
const HAS_UNZIP = has('unzip', ['-v']);
const HAS_PYTHON = has('python3', ['-c', 'import zipfile']);

function lcg(seed) {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

function sample() {
  const rnd = lcg(5);
  const noise = new Uint8Array(5000);
  for (let i = 0; i < noise.length; i++) noise[i] = rnd() * 256;
  const png = encodePng({ width: 4, height: 4, rgba: new Uint8ClampedArray(64).fill(200) });
  return [
    { name: 'readme.txt', data: 'Spritelathe export\n'.repeat(200) },
    { name: 'frames/walk_S_00.png', data: png },
    { name: 'frames/noise.bin', data: noise },
    { name: 'empty.txt', data: '' },
    { name: 'meta/über – sprite ✓.json', data: '{"name":"日本語"}' },
    { name: 'zeros.bin', data: new Uint8Array(100000) },
  ];
}

const bytesOf = (data) => (typeof data === 'string' ? new TextEncoder().encode(data) : data);
const same = (a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)) === 0;

test('round trip through an independent reader (fflate unzipSync)', () => {
  const entries = sample();
  const zip = createZip(entries);
  const back = unzipSync(zip);
  assert.deepEqual(Object.keys(back), entries.map((e) => e.name));
  for (const entry of entries) assert.ok(same(back[entry.name], bytesOf(entry.data)), entry.name);
});

test('compressible data is deflated, incompressible data is stored', () => {
  const entries = sample();
  const zip = createZip(entries);
  assert.ok(zip.length < 12000, `archive is ${zip.length} bytes for 100 kB of zeros + 5 kB noise`);
  const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  const methods = {};
  // walk the central directory
  const eocd = zip.length - 22;
  assert.equal(view.getUint32(eocd, true), 0x06054b50);
  assert.equal(view.getUint16(eocd + 10, true), entries.length);
  let at = view.getUint32(eocd + 16, true);
  for (let i = 0; i < entries.length; i++) {
    assert.equal(view.getUint32(at, true), 0x02014b50);
    const nameLength = view.getUint16(at + 28, true);
    const name = new TextDecoder().decode(zip.subarray(at + 46, at + 46 + nameLength));
    methods[name] = view.getUint16(at + 10, true);
    assert.equal(view.getUint16(at + 8, true) & 0x0800, 0x0800, 'UTF-8 flag');
    assert.equal(view.getUint16(at + 12, true), 0, 'time 00:00:00');
    assert.equal(view.getUint16(at + 14, true), 0x21, 'date 1980-01-01');
    const local = view.getUint32(at + 42, true);
    assert.equal(view.getUint32(local, true), 0x04034b50);
    at += 46 + nameLength;
  }
  assert.equal(at, eocd);
  assert.equal(methods['readme.txt'], 8);
  assert.equal(methods['zeros.bin'], 8);
  assert.equal(methods['frames/noise.bin'], 0);
  assert.equal(methods['empty.txt'], 0);
  // level 0 stores everything
  const stored = createZip(entries, { level: 0 });
  assert.ok(stored.length > 105000);
  assert.ok(same(unzipSync(stored)['zeros.bin'], new Uint8Array(100000)));
});

test('identical input gives identical bytes; no clock or time zone involved', () => {
  const a = createZip(sample());
  const b = createZip(sample());
  assert.ok(same(a, b));
  const saved = process.env.TZ;
  process.env.TZ = 'Pacific/Kiritimati';
  const c = createZip(sample());
  process.env.TZ = saved;
  assert.ok(same(a, c));
});

test('empty archive and directory entries', () => {
  const empty = createZip([]);
  assert.equal(empty.length, 22);
  assert.deepEqual(Object.keys(unzipSync(empty)), []);
  const zip = createZip([{ name: 'frames/' }, { name: 'frames/a.txt', data: 'a' }]);
  const back = unzipSync(zip);
  assert.ok(same(back['frames/a.txt'], bytesOf('a')));
});

test('names: backslashes are normalised, unsafe and duplicate names are rejected', () => {
  const zip = createZip([{ name: 'a\\b.txt', data: 'x' }]);
  assert.deepEqual(Object.keys(unzipSync(zip)), ['a/b.txt']);
  for (const name of ['', '/abs.txt', '../up.txt', 'a/../b.txt', 'C:/x.txt', 'a//b.txt', './a.txt']) {
    assert.throws(() => createZip([{ name, data: 'x' }]), /name|safe relative path/, name);
  }
  assert.throws(() => createZip([{ name: 'a.txt', data: 'x' }, { name: 'a.txt', data: 'y' }]), /duplicate/);
  assert.throws(() => createZip([{ name: 'a.txt', data: 5 }]), /Uint8Array or a string/);
  assert.throws(() => createZip([{ name: 'a.txt' }]), /Uint8Array or a string/);
  assert.throws(() => createZip('nope'), /array/);
  assert.throws(() => createZip([], { level: 11 }), /level/);
  assert.throws(() => createZip([{ name: 'd/', data: 'x' }]), /directory/);
});

test('typed array views and ArrayBuffers are accepted', () => {
  const buffer = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]).buffer;
  const zip = createZip([
    { name: 'view', data: new Uint8Array(buffer, 2, 3) },
    { name: 'clamped', data: new Uint8ClampedArray([9, 9]) },
    { name: 'buffer', data: buffer },
  ]);
  const back = unzipSync(zip);
  assert.deepEqual(Array.from(back.view), [3, 4, 5]);
  assert.deepEqual(Array.from(back.clamped), [9, 9]);
  assert.equal(back.buffer.length, 8);
});

test('unzip -t accepts the archive', { skip: HAS_UNZIP ? false : 'unzip is not installed' }, () => {
  const file = `${TMP}sample.zip`;
  writeFileSync(file, createZip(sample()));
  const out = execFileSync('unzip', ['-t', file]).toString();
  assert.match(out, /No errors detected in compressed data/);
  assert.equal((out.match(/ OK/g) || []).length, 6);
  const listing = execFileSync('unzip', ['-l', file]).toString();
  assert.match(listing, /1980-01-01 00:00/);
  assert.match(listing, /frames\/walk_S_00\.png/);
  const text = execFileSync('unzip', ['-p', file, 'readme.txt']).toString();
  assert.equal(text, 'Spritelathe export\n'.repeat(200));
  const emptyFile = `${TMP}dirs.zip`;
  writeFileSync(emptyFile, createZip([{ name: 'frames/' }, { name: 'frames/a.txt', data: 'a' }]));
  assert.match(execFileSync('unzip', ['-t', emptyFile]).toString(), /No errors detected/);
});

test('python3 zipfile reads names, contents, CRCs and dates', { skip: HAS_PYTHON ? false : 'python3 is not installed' }, () => {
  const entries = sample();
  const file = `${TMP}python.zip`;
  writeFileSync(file, createZip(entries));
  const script = [
    'import sys, json, zipfile, hashlib',
    'z = zipfile.ZipFile(sys.argv[1])',
    'bad = z.testzip()',
    'out = {"bad": bad, "files": [[i.filename, i.file_size, i.compress_type, list(i.date_time), hashlib.sha256(z.read(i)).hexdigest()] for i in z.infolist()]}',
    'print(json.dumps(out))',
  ].join('\n');
  const result = JSON.parse(execFileSync('python3', ['-I', '-c', script, file]).toString());
  assert.equal(result.bad, null);
  assert.equal(result.files.length, entries.length);
  result.files.forEach(([name, size, , date, sha], i) => {
    const want = bytesOf(entries[i].data);
    assert.equal(name, entries[i].name);
    assert.equal(size, want.length);
    assert.deepEqual(date, [1980, 1, 1, 0, 0, 0]);
    assert.equal(sha, execFileSync('python3', ['-I', '-c', 'import sys,hashlib;print(hashlib.sha256(sys.stdin.buffer.read()).hexdigest())'], { input: want }).toString().trim());
  });
});
