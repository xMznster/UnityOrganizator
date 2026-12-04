// The MCP server, run as a real process and spoken to over stdio: source (src/cli/mcp.js) and bundle.

import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, isAbsolute, join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { CAMERA_PRESETS, SCHEMA, STYLE_PRESETS, TOOL_VERSION, configJsonSchema, decodePng, getOption } from '../src/core/index.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SERVER = join(ROOT, 'src/cli/mcp.js');
const SAMPLES = join(ROOT, 'samples');
const WORK = join(ROOT, '.tmp/test/mcp');

/** A minimal MCP client: newline-delimited JSON-RPC over the child's stdio. */
class Client {
  constructor(script, cwd, env = process.env) {
    this.child = spawn(process.execPath, [script], { cwd, env, stdio: ['pipe', 'pipe', 'pipe'] });
    this.messages = []; // everything the server wrote, parsed, in order
    this.waiters = [];
    this.stderr = '';
    this.nextId = 1;
    this.buffer = '';
    this.exited = new Promise((done) => this.child.on('exit', (code) => done(code)));
    this.child.stderr.on('data', (chunk) => { this.stderr += chunk; });
    this.child.stdout.setEncoding('utf8');
    this.child.stdout.on('data', (chunk) => {
      this.buffer += chunk;
      let at;
      while ((at = this.buffer.indexOf('\n')) >= 0) {
        const line = this.buffer.slice(0, at);
        this.buffer = this.buffer.slice(at + 1);
        // stdout must carry nothing but protocol messages: every line has to parse
        const message = JSON.parse(line);
        this.messages.push(message);
        this.waiters = this.waiters.filter((w) => !w(message));
      }
    });
  }

  raw(line) {
    this.child.stdin.write(`${line}\n`);
  }

  /** Resolves with the first message (already received or future) for which `match` is true. */
  waitFor(match, from = 0) {
    const seen = this.messages.slice(from).find(match);
    if (seen) return Promise.resolve(seen);
    return new Promise((done, fail) => {
      const timer = setTimeout(() => fail(new Error(`no matching message within 120 s; stderr: ${this.stderr}`)), 120000);
      this.waiters.push((message) => {
        if (!match(message)) return false;
        clearTimeout(timer);
        done(message);
        return true;
      });
    });
  }

  send(method, params) {
    const id = this.nextId++;
    const message = { jsonrpc: '2.0', id, method };
    if (params !== undefined) message.params = params;
    this.raw(JSON.stringify(message));
    return { id, response: this.waitFor((m) => !Array.isArray(m) && m.id === id && (m.result !== undefined || m.error !== undefined)) };
  }

  async request(method, params) {
    const reply = await this.send(method, params).response;
    assert.equal(reply.jsonrpc, '2.0');
    return reply;
  }

  notify(method, params) {
    const message = { jsonrpc: '2.0', method };
    if (params !== undefined) message.params = params;
    this.raw(JSON.stringify(message));
  }

  async call(name, args) {
    const reply = await this.request('tools/call', { name, arguments: args });
    assert.equal(reply.error, undefined, JSON.stringify(reply.error));
    return reply.result;
  }

  async handshake(version = '2025-06-18') {
    const reply = await this.request('initialize', { protocolVersion: version, capabilities: {}, clientInfo: { name: 'spritelathe-test', version: '1.0.0' } });
    this.notify('notifications/initialized');
    return reply;
  }

  async close() {
    this.child.stdin.end();
    return this.exited;
  }
}

const png = (bytes) => decodePng(new Uint8Array(bytes));
const textOf = (result) => result.content.filter((c) => c.type === 'text').map((c) => c.text).join('\n');
const pathsIn = (text) => text.split('\n').map((line) => /^\s+(\S.*) \(\d+ bytes\)$/.exec(line)).filter(Boolean).map((m) => m[1]);

// Is `schema` a well-formed JSON Schema object of the kind MCP clients accept for tool input?
function checkSchema(schema, where) {
  assert.ok(schema !== null && typeof schema === 'object' && !Array.isArray(schema), `${where}: a schema is an object`);
  const types = ['object', 'array', 'string', 'number', 'integer', 'boolean', 'null'];
  if (schema.type !== undefined) assert.ok(types.includes(schema.type), `${where}: type "${schema.type}"`);
  if (schema.description !== undefined) assert.equal(typeof schema.description, 'string', `${where}: description`);
  if (schema.enum !== undefined) {
    assert.ok(Array.isArray(schema.enum) && schema.enum.length > 0, `${where}: enum`);
    assert.equal(new Set(schema.enum).size, schema.enum.length, `${where}: enum values are unique`);
    for (const value of schema.enum) {
      if (schema.type === 'string') assert.equal(typeof value, 'string', `${where}: enum value ${value}`);
      if (schema.type === 'integer') assert.ok(Number.isInteger(value), `${where}: enum value ${value}`);
    }
  }
  for (const key of ['minimum', 'maximum', 'maxLength', 'maxItems']) if (schema[key] !== undefined) assert.equal(typeof schema[key], 'number', `${where}: ${key}`);
  if (schema.minimum !== undefined && schema.maximum !== undefined) assert.ok(schema.minimum <= schema.maximum, `${where}: minimum <= maximum`);
  if (schema.pattern !== undefined) assert.doesNotThrow(() => new RegExp(schema.pattern), `${where}: pattern`);
  if (schema.additionalProperties !== undefined) assert.equal(typeof schema.additionalProperties, 'boolean', `${where}: additionalProperties`);
  if (schema.type === 'object' && schema.properties !== undefined) {
    assert.ok(typeof schema.properties === 'object' && !Array.isArray(schema.properties), `${where}: properties`);
    for (const key of Object.keys(schema.properties)) checkSchema(schema.properties[key], `${where}.${key}`);
  }
  if (schema.required !== undefined) {
    assert.ok(Array.isArray(schema.required), `${where}: required`);
    for (const key of schema.required) assert.ok(schema.properties && key in schema.properties, `${where}: required "${key}" is a property`);
  }
  if (schema.type === 'array') checkSchema(schema.items, `${where}[]`);
  const known = ['$schema', 'title', 'type', 'const', 'default', 'description', 'enum', 'minimum', 'maximum', 'maxLength', 'maxItems', 'pattern', 'additionalProperties', 'properties', 'required', 'items'];
  for (const key of Object.keys(schema)) assert.ok(known.includes(key), `${where}: keyword "${key}"`);
}

before(() => {
  rmSync(WORK, { recursive: true, force: true });
  mkdirSync(WORK, { recursive: true });
});

describe('MCP protocol', () => {
  let client;
  before(async () => {
    client = new Client(SERVER, ROOT);
  });
  after(async () => {
    assert.equal(await client.close(), 0, 'the server exits cleanly when stdin closes');
    for (const message of client.messages.flat()) assert.equal(message.jsonrpc, '2.0');
  });

  test('initialize negotiates the protocol version', async () => {
    const reply = await client.handshake('2024-11-05');
    assert.equal(reply.result.protocolVersion, '2024-11-05');
    assert.deepEqual(reply.result.serverInfo.name, 'spritelathe');
    assert.equal(reply.result.serverInfo.version, TOOL_VERSION);
    assert.ok(reply.result.capabilities.tools, 'announces tools');
    assert.equal(typeof reply.result.instructions, 'string');
    for (const version of ['2025-03-26', '2025-06-18', '2025-11-25']) {
      const again = await client.request('initialize', { protocolVersion: version, capabilities: {}, clientInfo: { name: 't', version: '0' } });
      assert.equal(again.result.protocolVersion, version);
    }
    // a version the server does not know: it answers with one it supports
    const other = await client.request('initialize', { protocolVersion: '2099-01-01', capabilities: {}, clientInfo: { name: 't', version: '0' } });
    assert.match(other.result.protocolVersion, /^20\d\d-\d\d-\d\d$/);
    assert.notEqual(other.result.protocolVersion, '2099-01-01');
  });

  test('ping, and notifications get no answer', async () => {
    const before = client.messages.length;
    client.notify('notifications/initialized');
    client.notify('notifications/something_unknown', { a: 1 });
    const reply = await client.request('ping');
    assert.deepEqual(reply.result, {});
    assert.equal(client.messages.length, before + 1, 'only the ping was answered');
  });

  test('tools/list: four tools with valid JSON Schema input, generated from the engine', async () => {
    const reply = await client.request('tools/list');
    const tools = reply.result.tools;
    assert.deepEqual(tools.map((t) => t.name), ['inspect_model', 'render_sprites', 'list_presets', 'describe_options']);
    for (const tool of tools) {
      assert.match(tool.name, /^[a-z_]+$/);
      assert.ok(typeof tool.description === 'string' && tool.description.length > 40, tool.name);
      assert.equal(tool.inputSchema.type, 'object');
      checkSchema(tool.inputSchema, tool.name);
    }
    const render = tools.find((t) => t.name === 'render_sprites').inputSchema;
    assert.deepEqual(render.required, ['model', 'out']);
    for (const key of ['model', 'out', 'preset', 'camera', 'size', 'directions', 'clips', 'palette', 'hide', 'config']) assert.ok(key in render.properties, key);
    assert.deepEqual(render.properties.preset.enum, Object.keys(STYLE_PRESETS));
    assert.deepEqual(render.properties.camera.enum, Object.keys(CAMERA_PRESETS));
    assert.deepEqual(render.properties.directions.enum, getOption('camera.directions').values.map((v) => v.value));
    assert.equal(render.properties.size.minimum, getOption('frame.width').min);
    assert.equal(render.properties.size.maximum, getOption('frame.width').max);
    // the free-form config is the engine's own schema: every option, nothing else
    assert.deepEqual(render.properties.config.properties, JSON.parse(JSON.stringify(configJsonSchema().properties)));
    let options = 0;
    for (const group of Object.values(render.properties.config.properties)) options += Object.keys(group.properties || {}).length;
    assert.equal(options, SCHEMA.length);
    const describe = tools.find((t) => t.name === 'describe_options').inputSchema;
    assert.deepEqual(describe.properties.group.enum, Object.keys(configJsonSchema().properties).filter((key) => key !== 'version'));
  });

  test('protocol errors: parse error, invalid request, unknown method, unknown tool', async () => {
    let from = client.messages.length;
    client.raw('{"jsonrpc":"2.0","id":77,"method":');
    let reply = await client.waitFor((m) => m.error !== undefined, from);
    assert.equal(reply.id, null);
    assert.equal(reply.error.code, -32700);

    from = client.messages.length;
    client.raw('this is not json at all');
    reply = await client.waitFor((m) => m.error !== undefined, from);
    assert.equal(reply.error.code, -32700);

    from = client.messages.length;
    client.raw('42');
    reply = await client.waitFor((m) => m.error !== undefined, from);
    assert.deepEqual([reply.id, reply.error.code], [null, -32600]);

    from = client.messages.length;
    client.raw('{"id":5,"method":"ping"}');
    reply = await client.waitFor((m) => m.id === 5, from);
    assert.equal(reply.error.code, -32600);

    reply = await client.request('resources/list');
    assert.equal(reply.error.code, -32601);
    assert.match(reply.error.message, /resources\/list/);

    reply = await client.request('tools/call', { name: 'render_sprite', arguments: {} });
    assert.equal(reply.error.code, -32602);
    assert.match(reply.error.message, /render_sprites/);

    reply = await client.request('tools/call', {});
    assert.equal(reply.error.code, -32602);

    // still alive
    assert.deepEqual((await client.request('ping')).result, {});
  });

  test('a JSON-RPC batch is answered with a batch', async () => {
    const from = client.messages.length;
    client.raw(JSON.stringify([
      { jsonrpc: '2.0', id: 'a', method: 'ping' },
      { jsonrpc: '2.0', method: 'notifications/initialized' },
      { jsonrpc: '2.0', id: 'b', method: 'nope' },
    ]));
    const reply = await client.waitFor((m) => Array.isArray(m), from);
    assert.equal(reply.length, 2);
    assert.deepEqual(reply.find((r) => r.id === 'a').result, {});
    assert.equal(reply.find((r) => r.id === 'b').error.code, -32601);
  });

  test('inspect_model', async () => {
    const result = await client.call('inspect_model', { path: 'samples/knight.glb' });
    assert.notEqual(result.isError, true);
    const text = textOf(result);
    assert.match(text, /5296 triangles, 4957 vertices, 10 meshes/);
    assert.match(text, /Walking_A\s+1\.07 s/);
    assert.match(text, /Knight_Cape\s+84 tris\s+56 verts/);
    assert.match(text, /bounds\s+min \[/);
  });

  test('list_presets and describe_options', async () => {
    const presets = textOf(await client.call('list_presets', {}));
    for (const id of [...Object.keys(STYLE_PRESETS), ...Object.keys(CAMERA_PRESETS), 'pico-8', 'endesga-32']) assert.ok(presets.includes(id), id);
    const all = textOf(await client.call('describe_options', {}));
    for (const option of SCHEMA) assert.ok(all.includes(option.path), option.path);
    const one = textOf(await client.call('describe_options', { group: 'outline' }));
    assert.ok(one.includes('outline.outlineColor') && !one.includes('light.bands'));
    const bad = await client.call('describe_options', { group: 'outlines' });
    assert.equal(bad.isError, true);
    assert.match(textOf(bad), /did you mean "outline"/);
  });

  test('render_sprites writes the files and returns a contact sheet image', async () => {
    const out = join(WORK, 'walk');
    const result = await client.call('render_sprites', {
      model: 'samples/knight.glb', out: '.tmp/test/mcp/walk', clips: ['Walking_A'], directions: 4, size: 32, preset: 'pico8',
    });
    assert.notEqual(result.isError, true, textOf(result));
    const text = textOf(result);
    assert.match(text, /36 frames of 32x32 px: 4 directions x 9 frames, 16 colours/);
    assert.match(text, /sheet: knight\.png 288x128 px/);
    assert.match(text, /Contact sheet \d+x\d+ px, sprites enlarged \dx/);
    const paths = pathsIn(text);
    assert.deepEqual(paths.map((p) => p.slice(out.length + 1)).sort(), ['knight.aseprite.json', 'knight.gif', 'knight.json', 'knight.png']);
    for (const path of paths) {
      assert.ok(isAbsolute(path) && path.startsWith(out), `${path}: relative paths are resolved against the server's working directory`);
      assert.ok(existsSync(path), path);
    }
    const sheet = png(readFileSync(join(out, 'knight.png')));
    assert.deepEqual([sheet.width, sheet.height], [288, 128]);

    const images = result.content.filter((c) => c.type === 'image');
    assert.equal(images.length, 1);
    assert.equal(images[0].mimeType, 'image/png');
    assert.match(images[0].data, /^[A-Za-z0-9+/]+=*$/);
    const bytes = Buffer.from(images[0].data, 'base64');
    assert.ok(bytes.length < 1000000, `contact sheet is ${bytes.length} bytes`);
    const contact = png(bytes);
    assert.ok(contact.width >= 4 * 32 * 2 && contact.width <= 1600 && contact.height <= 1600, `${contact.width}x${contact.height}`);
    const [, w, h, scale] = /Contact sheet (\d+)x(\d+) px, sprites enlarged (\d)x/.exec(text).map(Number);
    assert.deepEqual([contact.width, contact.height], [w, h]);
    assert.ok(scale >= 2, 'small sprites are enlarged');
    // the sprite pixels are in the picture: it uses more than the three background shades
    const colours = new Set();
    for (let i = 0; i < contact.rgba.length; i += 4) colours.add((contact.rgba[i] << 16) | (contact.rgba[i + 1] << 8) | contact.rgba[i + 2]);
    assert.ok(colours.size > 8, `${colours.size} colours`);
  });

  test('render_sprites: config object, hide, palette, name; later named arguments win over config', async () => {
    const result = await client.call('render_sprites', {
      model: join(SAMPLES, 'knight.glb'),
      out: join(WORK, 'cfg'),
      camera: 'side',
      config: { frame: { width: 24, height: 40 }, animation: { clips: ['Idle'], frameCount: 2 }, export: { gif: false, asepriteJson: 'none' }, camera: { directions: 8 } },
      directions: 1,
      palette: 'nintendo-gameboy-bgb',
      hide: ['Knight_Cape'],
      name: 'sir',
    });
    const text = textOf(result);
    assert.notEqual(result.isError, true, text);
    assert.match(text, /2 frames of 24x40 px: 1 direction x 2 frames, 4 colours, camera side \(pitch 0\)/);
    assert.match(text, /hidden meshes: Knight_Cape/);
    assert.deepEqual(readdirSync(join(WORK, 'cfg')).sort(), ['sir.json', 'sir.png']);
    const sheet = png(readFileSync(join(WORK, 'cfg', 'sir.png')));
    assert.deepEqual([sheet.width, sheet.height], [48, 40]);
    png(Buffer.from(result.content.find((c) => c.type === 'image').data, 'base64'));
  });

  test('render_sprites: a static model, and a large job stays under 1 MB', async () => {
    const chest = await client.call('render_sprites', { model: 'samples/chest.glb', out: join(WORK, 'chest'), preset: 'isoprop' });
    assert.match(textOf(chest), /4 frames of 64x64 px: 4 directions x 1 frame/);
    assert.match(textOf(chest), /One frame per direction/);
    const big = await client.call('render_sprites', { model: 'samples/knight.glb', out: join(WORK, 'big'), size: 128, config: { palette: { mode: 'none' } } });
    assert.notEqual(big.isError, true, textOf(big));
    const bytes = Buffer.from(big.content.find((c) => c.type === 'image').data, 'base64');
    assert.ok(bytes.length < 1000000, `${bytes.length} bytes`);
    const contact = png(bytes);
    assert.ok(contact.width <= 1600 && contact.height <= 1600);
    assert.match(textOf(big), /the sheet on disk has every frame/);
  });

  test('bad arguments give a tool error, not a crash', async () => {
    const cases = [
      [{ out: 'x' }, /needs the argument "model"/],
      [{ model: 'samples/knight.glb' }, /needs the argument "out"/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), frame_size: 64 }, /Unknown argument "frame_size".*did you mean "size"/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), size: '64' }, /"size" must be of type integer/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), size: 4096 }, /"size" must be between 8 and 512/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), directions: 6 }, /"directions" must be one of 1, 4, 8, 16, 32/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), preset: 'gameboi' }, /did you mean "gameboy"/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), clips: 'Idle' }, /"clips" must be a list of strings/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), clips: ['Walk'] }, /no animation clip "Walk"; did you mean "Walking_A"/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), hide: ['Cape'] }, /no mesh "Cape"; did you mean "Knight_Cape"/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), palette: 'nope' }, /neither a palette preset nor a palette file/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), config: { light: { bandz: 3 } } }, /Unknown option "bandz" in light; did you mean light\.bands/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), config: { light: { bands: 'three' } } }, /light\.bands must be a number/],
      [{ model: 'samples/knight.glb', out: join(WORK, 'bad'), config: [] }, /"config" must be of type object/],
      [{ model: 'samples/missing.glb', out: join(WORK, 'bad') }, /File not found: .*missing\.glb/],
      [{ model: 'package.json', out: join(WORK, 'bad') }, /not a model file/],
    ];
    for (const [args, pattern] of cases) {
      const result = await client.call('render_sprites', args);
      assert.equal(result.isError, true, JSON.stringify(args));
      assert.match(textOf(result), pattern);
      assert.ok(result.content.every((c) => c.type === 'text'));
    }
    assert.ok(!existsSync(join(WORK, 'bad')), 'nothing is written for a rejected call');
    const broken = join(WORK, 'broken.glb');
    writeFileSync(broken, 'garbage');
    const result = await client.call('inspect_model', { path: broken });
    assert.equal(result.isError, true);
    assert.match(textOf(result), /Cannot load broken\.glb/);
    const none = await client.request('tools/call', { name: 'inspect_model' });
    assert.equal(none.result.isError, true);
    assert.deepEqual((await client.request('ping')).result, {});
  });

  test('a ping is answered while a render is running; progress is reported; a job can be cancelled', async () => {
    const from = client.messages.length;
    const job = client.send('tools/call', { name: 'render_sprites', arguments: { model: 'samples/knight.glb', out: join(WORK, 'long'), directions: 16, size: 96 }, _meta: { progressToken: 'p1' } });
    await client.waitFor((m) => m.method === 'notifications/progress', from);
    const ping = await client.request('ping');
    assert.deepEqual(ping.result, {});
    const done = () => client.messages.slice(from).some((m) => m.id === job.id);
    assert.equal(done(), false, 'the ping came back before the render finished');
    client.notify('notifications/cancelled', { requestId: job.id, reason: 'test' });
    const reply = await job.response;
    assert.equal(reply.result.isError, true);
    assert.match(textOf(reply.result), /cancelled/);
    const progress = client.messages.slice(from).filter((m) => m.method === 'notifications/progress');
    assert.ok(progress.length >= 1);
    for (const p of progress) {
      assert.equal(p.params.progressToken, 'p1');
      assert.ok(p.params.progress <= p.params.total);
    }
    // the cached model still renders correctly afterwards
    const next = await client.call('render_sprites', { model: 'samples/knight.glb', out: join(WORK, 'after'), clips: ['Idle'], directions: 1, size: 16 });
    assert.notEqual(next.isError, true, textOf(next));
  });

  test('stderr has the log, stdout only protocol messages', () => {
    assert.match(client.stderr, /Spritelathe MCP server .* ready/);
  });
});

describe('MCP server results match the command-line tool', () => {
  test('same settings, same bytes', async () => {
    const client = new Client(SERVER, ROOT);
    await client.handshake();
    const a = join(WORK, 'same-mcp');
    const b = join(WORK, 'same-cli');
    const result = await client.call('render_sprites', { model: 'samples/knight.glb', out: a, clips: ['Running_A'], directions: 8, size: 48, preset: 'soft16', camera: 'topdown45' });
    assert.notEqual(result.isError, true);
    await client.close();
    const done = spawnSync(process.execPath, [join(ROOT, 'src/cli/spritelathe.js'), 'render', 'samples/knight.glb', '--out', b, '--clips', 'Running_A', '--directions', '8',
      '--size', '48', '--preset', 'soft16', '--camera', 'topdown45', '--quiet'], { cwd: ROOT, encoding: 'utf8' });
    assert.equal(done.status, 0, done.stderr);
    const files = readdirSync(a).sort();
    assert.deepEqual(files, readdirSync(b).sort());
    for (const file of files) assert.ok(readFileSync(join(a, file)).equals(readFileSync(join(b, file))), file);
  });
});

describe('MCP bundle', () => {
  const built = join(WORK, 'bundle');
  let clean;
  let client;
  let source;

  before(async () => {
    const done = spawnSync(process.execPath, [join(ROOT, 'tools/build-cli.mjs'), '--out', built, '--no-verify'], { cwd: ROOT, encoding: 'utf8' });
    assert.equal(done.status, 0, done.stderr);
    clean = mkdtempSync(join(tmpdir(), 'spritelathe-mcp-test-'));
    cpSync(join(built, 'cli', 'spritelathe-mcp.mjs'), join(clean, 'spritelathe-mcp.mjs'));
    cpSync(join(SAMPLES, 'knight.glb'), join(clean, 'knight.glb'));
    client = new Client(join(clean, 'spritelathe-mcp.mjs'), clean, { PATH: process.env.PATH || '', NODE_PATH: '' });
    source = new Client(SERVER, ROOT);
  });
  after(async () => {
    assert.equal(await client.close(), 0);
    await source.close();
    rmSync(clean, { recursive: true, force: true });
  });

  test('handshake and the same tools as the source', async () => {
    const reply = await client.handshake('2024-11-05');
    assert.equal(reply.result.protocolVersion, '2024-11-05');
    assert.equal(reply.result.serverInfo.version, TOOL_VERSION);
    await source.handshake('2024-11-05');
    const tools = (await client.request('tools/list')).result.tools;
    assert.deepEqual(tools, (await source.request('tools/list')).result.tools);
    for (const tool of tools) checkSchema(tool.inputSchema, tool.name);
  });

  test('render_sprites in a clean folder: files on disk and a PNG image block', async () => {
    const result = await client.call('render_sprites', { model: 'knight.glb', out: 'sprites', clips: ['Walking_A'], directions: 4, size: 32 });
    assert.notEqual(result.isError, true, textOf(result));
    const paths = pathsIn(textOf(result));
    assert.equal(paths.length, 4);
    for (const path of paths) assert.ok(existsSync(path) && path.includes(join('sprites', 'knight')), path);
    const sheet = png(readFileSync(paths.find((p) => p.endsWith('knight.png'))));
    assert.deepEqual([sheet.width, sheet.height], [288, 128]);
    const image = result.content.find((c) => c.type === 'image');
    const contact = png(Buffer.from(image.data, 'base64'));
    assert.ok(contact.width > 288 && contact.height > 128);
    const same = await source.call('render_sprites', { model: 'samples/knight.glb', out: join(WORK, 'bundle-ref'), clips: ['Walking_A'], directions: 4, size: 32 });
    assert.equal(image.data, same.content.find((c) => c.type === 'image').data, 'bundle and source draw the same contact sheet');
  });

  test('inspect_model, tool errors and parse errors', async () => {
    assert.match(textOf(await client.call('inspect_model', { path: 'knight.glb' })), /5296 triangles/);
    const bad = await client.call('render_sprites', { model: 'knight.glb', out: 'x', clips: ['Walk'] });
    assert.equal(bad.isError, true);
    const from = client.messages.length;
    client.raw('{oops');
    const reply = await client.waitFor((m) => m.error !== undefined, from);
    assert.equal(reply.error.code, -32700);
    assert.equal((await client.request('nope')).error.code, -32601);
    assert.deepEqual((await client.request('ping')).result, {});
  });
});
