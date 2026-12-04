#!/usr/bin/env node
// Spritelathe MCP server: lets coding agents (Claude Code, Cursor, Codex, ...) inspect 3D
// models and bake sprite sheets. Model Context Protocol over stdio: JSON-RPC 2.0, one
// message per line. stdout carries protocol messages only; logs go to stderr.

import { statSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { configJsonSchema, describeSchema, getOption } from '../core/index.js';
import {
  TOOL_VERSION, ToolError,
  applyShortcut, closest, consoleToStderr, contactSheet, defaultConfig, describeModel, mergeConfig, modelText, openModel, optionsText,
  palettesText, presetsText, runJob, stemOf, summaryText, usageError,
} from './common.js';

const PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const HELP = `Spritelathe MCP server ${TOOL_VERSION}

Speaks the Model Context Protocol on stdin / stdout; it is started by an MCP client, not by hand.
Tools: inspect_model, render_sprites, list_presets, describe_options.

Claude Code:  claude mcp add spritelathe -- node /path/to/spritelathe-mcp.mjs
Cursor (.cursor/mcp.json) and Claude Code (.mcp.json):
  { "mcpServers": { "spritelathe": { "command": "node", "args": ["/path/to/spritelathe-mcp.mjs"] } } }

Relative paths in tool calls are resolved against the directory the server was started in.`;

const INSTRUCTIONS = 'Spritelathe bakes 3D models (.glb, .gltf, .fbx, .obj) into pixel-art sprite sheets with a deterministic CPU renderer. '
  + 'Typical flow: inspect_model to learn the clip and mesh names, then render_sprites, then look at the returned contact sheet image and adjust. '
  + 'list_presets shows the style presets, camera presets and palettes; describe_options documents every option of the free-form config. '
  + 'Relative paths are resolved against the working directory of the server.';

// ---------------------------------------------------------------------------
// Tool definitions; every enum and range comes from the engine's schema
// ---------------------------------------------------------------------------

function buildTools() {
  const schema = describeSchema();
  const option = (path) => getOption(path);
  const width = option('frame.width');
  const height = option('frame.height');
  const fps = option('animation.fps');
  const colors = option('palette.colors');
  const configSchema = configJsonSchema();
  const modelPath = 'Path to the model file (.glb, .gltf, .fbx or .obj). Relative paths are resolved against the server\'s working directory.';
  const extraFiles = 'Further files the model needs that are not next to it (textures, .bin, .mtl), or animation packs such as one Mixamo FBX per animation. '
    + 'Files next to a .gltf / .obj / .fbx model are found automatically.';
  return [
    {
      name: 'inspect_model',
      description: 'Read a 3D model and report its animation clips (names and durations), meshes, triangle and vertex counts, bounds and loader warnings. '
        + 'Call it before render_sprites to get the exact clip names (for `clips`) and mesh names (for `hide`).',
      inputSchema: {
        type: 'object',
        additionalProperties: false,
        required: ['path'],
        properties: {
          path: { type: 'string', description: modelPath },
          files: { type: 'array', items: { type: 'string' }, description: extraFiles },
        },
      },
    },
    {
      name: 'render_sprites',
      description: 'Render a 3D model into a pixel-art sprite sheet (one row per direction, one column per animation frame) and write the files to a folder: '
        + 'the sheet PNG, <name>.json metadata, an Aseprite-style JSON for Phaser / PixiJS, and an animated GIF preview. '
        + 'Returns a text summary with the written paths and an enlarged contact sheet image of the result; look at it to check framing, readability and colours. '
        + 'Settings are applied in this order: preset, camera, config, then the other named arguments. '
        + 'Models without animation are rendered as a turntable (one frame per direction). The same input always gives the same pixels.',
      inputSchema: {
        type: 'object',
        additionalProperties: false,
        required: ['model', 'out'],
        properties: {
          model: { type: 'string', description: modelPath },
          out: { type: 'string', description: 'Output folder; created when missing. Existing files with the same names are overwritten.' },
          files: { type: 'array', items: { type: 'string' }, description: extraFiles },
          preset: {
            type: 'string',
            enum: schema.stylePresets.map((p) => p.id),
            description: `Style preset (the look). ${schema.stylePresets.map((p) => `${p.id}: ${p.label}`).join('; ')}. Default: clean. "isoprop" also switches the camera to isometric30 with 4 directions.`,
          },
          camera: {
            type: 'string',
            enum: schema.cameraPresets.map((p) => p.id),
            description: `Camera preset. ${schema.cameraPresets.map((p) => `${p.id}: ${p.label}`).join('; ')}. Default: ${option('camera.preset').default}.`,
          },
          size: { type: 'integer', minimum: width.min, maximum: width.max, description: `Frame width and height in pixels (square). Default ${width.default}. Typical: 32, 48, 64, 96.` },
          width: { type: 'integer', minimum: width.min, maximum: width.max, description: 'Frame width in pixels, for frames that are not square (overrides size).' },
          height: { type: 'integer', minimum: height.min, maximum: height.max, description: 'Frame height in pixels, for frames that are not square (overrides size).' },
          directions: {
            type: 'integer',
            enum: option('camera.directions').values.map((e) => e.value),
            description: `Number of evenly spaced view directions; each becomes a row of the sheet. Default ${option('camera.directions').default}. Starting with the model facing the viewer (S), then turning clockwise: S, SW, W, NW, N, NE, E, SE.`,
          },
          clips: { type: 'array', items: { type: 'string' }, description: 'Animation clips to render, in sheet order (exact names from inspect_model). Default: every clip of the model.' },
          fps: { type: 'number', minimum: fps.min, maximum: fps.max, description: `Frames per second sampled from the animation. Default ${fps.default}. Lower = fewer frames per clip.` },
          palette: {
            type: 'string',
            description: `Palette preset id (${schema.palettes.map((p) => p.id).join(', ')}) or the path of a palette file (.hex, .gpl, .pal or a palette .png). Default: an automatic palette built for this model.`,
          },
          colors: { type: 'integer', minimum: colors.min, maximum: colors.max, description: `Use an automatic palette with at most this many colours (default ${colors.default}).` },
          hide: { type: 'array', items: { type: 'string' }, description: 'Names of meshes to leave out (from inspect_model), for example a weapon or a cape.' },
          name: { type: 'string', maxLength: option('export.name').maxLength, description: 'Base name of the written files. Default: the model\'s file name without extension.' },
          config: {
            type: 'object',
            description: 'Free-form partial config for everything else, grouped as { group: { key: value } }, e.g. { "light": { "bands": 4 }, "outline": { "outlineColor": "#000000" } }. '
              + 'Validated by the engine: unknown keys and wrong types are rejected with a hint. describe_options lists every option.',
            additionalProperties: false,
            properties: configSchema.properties,
          },
        },
      },
    },
    {
      name: 'list_presets',
      description: 'List the style presets (looks), camera presets (view angles) and built-in palettes that render_sprites accepts, with a short description of each.',
      inputSchema: { type: 'object', additionalProperties: false, properties: {} },
    },
    {
      name: 'describe_options',
      description: 'Document the options of the render_sprites `config` argument: type, default, allowed range or values, and what each one does. Pass `group` to get one group only.',
      inputSchema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          group: { type: 'string', enum: schema.groups.map((g) => g.id), description: `One option group. ${schema.groups.map((g) => `${g.id}: ${g.doc}`).join(' ')}` },
        },
      },
    },
  ];
}

const TOOLS = buildTools();
const TOOL_BY_NAME = new Map(TOOLS.map((t) => [t.name, t]));

// ---------------------------------------------------------------------------
// Argument checking against the tool's own input schema (top level only; `config`
// is checked by the engine, which gives better messages)
// ---------------------------------------------------------------------------

function typeOf(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  if (typeof value === 'number') return Number.isInteger(value) ? 'integer' : 'number';
  return typeof value;
}

function checkArguments(tool, args) {
  if (args === undefined || args === null) args = {};
  if (typeOf(args) !== 'object') throw usageError(`The arguments of ${tool.name} must be an object.`);
  const schema = tool.inputSchema;
  const known = Object.keys(schema.properties);
  for (const key of Object.keys(args)) {
    if (known.indexOf(key) < 0) {
      const hits = closest(key, known, 2);
      throw usageError(`Unknown argument "${key}" for ${tool.name}${hits.length ? `; did you mean ${hits.map((h) => `"${h}"`).join(' or ')}?` : ''} (arguments: ${known.join(', ') || 'none'}).`);
    }
  }
  for (const key of schema.required || []) {
    if (args[key] === undefined || args[key] === null || args[key] === '') throw usageError(`${tool.name} needs the argument "${key}".`);
  }
  const clean = {};
  for (const key of known) {
    const value = args[key];
    if (value === undefined || value === null) continue;
    const spec = schema.properties[key];
    const got = typeOf(value);
    const ok = spec.type === got || (spec.type === 'number' && got === 'integer');
    if (!ok) throw usageError(`The argument "${key}" must be ${spec.type === 'array' ? 'a list of strings' : `of type ${spec.type}`} (got ${JSON.stringify(value)}).`);
    if (spec.type === 'array' && value.some((item) => typeof item !== 'string')) throw usageError(`The argument "${key}" must be a list of strings.`);
    if (spec.enum && spec.enum.indexOf(value) < 0) {
      const hits = closest(String(value), spec.enum.map(String), 2);
      throw usageError(`The argument "${key}" must be one of ${spec.enum.join(', ')} (got ${JSON.stringify(value)})${hits.length ? `; did you mean ${hits.map((h) => `"${h}"`).join(' or ')}?` : ''}.`);
    }
    if (typeof value === 'number' && ((spec.minimum !== undefined && value < spec.minimum) || (spec.maximum !== undefined && value > spec.maximum))) {
      throw usageError(`The argument "${key}" must be between ${spec.minimum} and ${spec.maximum} (got ${value}).`);
    }
    clean[key] = value;
  }
  return clean;
}

// ---------------------------------------------------------------------------
// Tools
// ---------------------------------------------------------------------------

// The model loaded last is kept: an agent usually renders the same model several times.
let cached = null;

async function getModel(path, files, cwd) {
  const paths = [path].concat(files || []).map((p) => resolve(cwd, p));
  let key = '';
  try {
    key = paths.map((p) => {
      const s = statSync(p);
      return `${p}|${s.size}|${s.mtimeMs}`;
    }).join('\n');
  } catch {
    key = '';
  }
  if (cached && key !== '' && cached.key === key) {
    cached.model.reset();
    return cached.model;
  }
  cached = null;
  const model = await openModel(paths, cwd);
  if (key !== '') cached = { key, model };
  return model;
}

const text = (value) => ({ type: 'text', text: value });

async function inspectModel(args, ctx) {
  const model = await getModel(args.path, args.files, ctx.cwd);
  const info = describeModel(model);
  return { content: [text(modelText(info))] };
}

async function renderSprites(args, ctx) {
  let config = defaultConfig();
  if (args.preset !== undefined) config = applyShortcut(config, 'preset', args.preset, ctx.cwd);
  if (args.camera !== undefined) config = applyShortcut(config, 'camera', args.camera, ctx.cwd);
  if (args.config !== undefined) config = mergeConfig(config, args.config);
  for (const key of ['size', 'width', 'height', 'directions', 'clips', 'fps', 'colors', 'palette', 'name']) {
    if (args[key] !== undefined) config = applyShortcut(config, key, args[key], ctx.cwd);
  }
  const model = await getModel(args.model, args.files, ctx.cwd);
  const named = args.name !== undefined || (args.config && args.config.export && typeof args.config.export.name === 'string');
  if (!named) config = mergeConfig(config, { export: { name: stemOf(model.path) } });
  const summary = await runJob(model, config, {
    out: resolve(ctx.cwd, args.out),
    hide: args.hide || [],
    keepResult: true,
    hooks: {
      yield: () => new Promise((done) => setImmediate(done)),
      shouldCancel: () => ctx.cancelled(),
      onProgress: (done, total) => ctx.progress(done, total),
    },
  });
  const sheet = contactSheet(summary.result);
  const body = `${summaryText(summary)}\n\n${sheet.note}`;
  return {
    content: [
      text(body),
      { type: 'image', data: Buffer.from(sheet.png).toString('base64'), mimeType: 'image/png' },
    ],
  };
}

const HANDLERS = {
  inspect_model: inspectModel,
  render_sprites: renderSprites,
  list_presets: async () => ({ content: [text(`${presetsText()}\n\n${palettesText()}`)] }),
  describe_options: async (args) => ({
    content: [text(`${optionsText(args.group)}\n\nPass these to render_sprites as config: { "<group>": { "<key>": value } }, for example { "light": { "bands": 4 } }.`)],
  }),
};

// ---------------------------------------------------------------------------
// JSON-RPC over stdio
// ---------------------------------------------------------------------------

const log = (message) => process.stderr.write(`[spritelathe-mcp] ${message}\n`);

function rpcError(code, message, data) {
  const error = new Error(message);
  error.rpc = { code, message };
  if (data !== undefined) error.rpc.data = data;
  return error;
}

/**
 * Create a server. `send(message)` receives every outgoing protocol message (an object).
 * Returns { handleLine(text): Promise<void>, idle(): Promise<void> }.
 */
export function createServer({ send, cwd = process.cwd() }) {
  const inFlight = new Map(); // request id -> { cancelled: boolean }
  let queue = Promise.resolve(); // tool calls run one at a time: they share the cached model
  let pending = 0;
  let idleWaiters = [];

  const settle = () => {
    pending--;
    if (pending === 0) {
      for (const done of idleWaiters) done();
      idleWaiters = [];
    }
  };

  async function callTool(params, id) {
    if (params === null || typeof params !== 'object' || typeof params.name !== 'string') throw rpcError(-32602, 'tools/call needs params.name');
    const tool = TOOL_BY_NAME.get(params.name);
    if (!tool) {
      const hits = closest(params.name, TOOLS.map((t) => t.name), 2);
      throw rpcError(-32602, `Unknown tool: ${params.name}${hits.length ? ` (did you mean ${hits.join(' or ')}?)` : ''}`);
    }
    const state = { cancelled: false };
    inFlight.set(id, state);
    const token = params._meta && (typeof params._meta.progressToken === 'string' || typeof params._meta.progressToken === 'number') ? params._meta.progressToken : undefined;
    let lastProgress = 0;
    const ctx = {
      cwd,
      cancelled: () => state.cancelled,
      progress(done, total) {
        if (token === undefined) return;
        const now = Date.now();
        if (done < total && now - lastProgress < 250) return;
        lastProgress = now;
        send({ jsonrpc: '2.0', method: 'notifications/progress', params: { progressToken: token, progress: done, total } });
      },
    };
    const run = async () => {
      try {
        if (state.cancelled) throw new ToolError('The job was cancelled.');
        const args = checkArguments(tool, params.arguments);
        return await HANDLERS[tool.name](args, ctx);
      } catch (error) {
        const message = error instanceof ToolError ? error.message : `Unexpected error: ${error && error.message ? error.message : error}`;
        if (!(error instanceof ToolError)) log(`${tool.name} failed: ${error && error.stack ? error.stack : error}`);
        return { content: [text(`Error: ${message}`)], isError: true };
      } finally {
        inFlight.delete(id);
      }
    };
    const result = queue.then(run);
    queue = result.then(() => undefined, () => undefined);
    return result;
  }

  async function dispatch(message) {
    const { method, params, id } = message;
    switch (method) {
      case 'initialize': {
        const wanted = params && typeof params.protocolVersion === 'string' ? params.protocolVersion : '';
        return {
          protocolVersion: PROTOCOL_VERSIONS.indexOf(wanted) >= 0 ? wanted : PROTOCOL_VERSIONS[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: 'spritelathe', title: 'Spritelathe', version: TOOL_VERSION },
          instructions: INSTRUCTIONS,
        };
      }
      case 'ping':
        return {};
      case 'tools/list':
        return { tools: TOOLS };
      case 'tools/call':
        return callTool(params, id);
      default:
        throw rpcError(-32601, `Method not found: ${method}`);
    }
  }

  function notification(message) {
    if (message.method === 'notifications/cancelled' && message.params && inFlight.has(message.params.requestId)) {
      inFlight.get(message.params.requestId).cancelled = true;
    }
    // notifications/initialized and anything else: nothing to do, and notifications are never answered
  }

  // One JSON-RPC message -> its response object, or null when none is due.
  async function handleMessage(message) {
    if (message === null || typeof message !== 'object' || Array.isArray(message)) {
      return { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid Request: expected a JSON-RPC object' } };
    }
    const hasId = typeof message.id === 'string' || typeof message.id === 'number';
    if (typeof message.method !== 'string') {
      // a response to a request of ours (we send none), or junk
      if (message.result !== undefined || message.error !== undefined) return null;
      return { jsonrpc: '2.0', id: hasId ? message.id : null, error: { code: -32600, message: 'Invalid Request: no method' } };
    }
    if (message.jsonrpc !== '2.0') {
      return { jsonrpc: '2.0', id: hasId ? message.id : null, error: { code: -32600, message: 'Invalid Request: jsonrpc must be "2.0"' } };
    }
    if (!hasId) {
      notification(message);
      return null;
    }
    try {
      return { jsonrpc: '2.0', id: message.id, result: await dispatch(message) };
    } catch (error) {
      if (error && error.rpc) return { jsonrpc: '2.0', id: message.id, error: error.rpc };
      log(`internal error in ${message.method}: ${error && error.stack ? error.stack : error}`);
      return { jsonrpc: '2.0', id: message.id, error: { code: -32603, message: `Internal error: ${error && error.message ? error.message : error}` } };
    }
  }

  async function handleLine(line) {
    const trimmed = line.trim();
    if (trimmed === '') return;
    pending++;
    try {
      let message;
      try {
        message = JSON.parse(trimmed);
      } catch (error) {
        send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: `Parse error: ${error.message}` } });
        return;
      }
      if (Array.isArray(message)) {
        if (message.length === 0) {
          send({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid Request: empty batch' } });
          return;
        }
        const responses = (await Promise.all(message.map(handleMessage))).filter((r) => r !== null);
        if (responses.length) send(responses);
        return;
      }
      const response = await handleMessage(message);
      if (response) send(response);
    } finally {
      settle();
    }
  }

  return {
    handleLine,
    idle: () => (pending === 0 ? Promise.resolve() : new Promise((done) => idleWaiters.push(done))),
  };
}

function serve() {
  consoleToStderr();
  const send = (message) => process.stdout.write(`${JSON.stringify(message)}\n`);
  const server = createServer({ send });
  let buffer = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    buffer += chunk;
    let at;
    while ((at = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, at);
      buffer = buffer.slice(at + 1);
      server.handleLine(line).catch((error) => log(`unexpected: ${error && error.stack ? error.stack : error}`));
    }
  });
  process.stdin.on('end', () => {
    const rest = buffer;
    buffer = '';
    server.handleLine(rest).catch(() => {}).then(() => server.idle()).then(() => {
      process.exitCode = 0;
    });
  });
  process.stdout.on('error', (error) => {
    if (error && error.code === 'EPIPE') process.exit(0);
  });
  process.on('uncaughtException', (error) => log(`uncaught: ${error && error.stack ? error.stack : error}`));
  process.on('unhandledRejection', (error) => log(`unhandled: ${error && error.stack ? error.stack : error}`));
  log(`Spritelathe MCP server ${TOOL_VERSION} ready (working directory ${process.cwd()})`);
}

const flag = process.argv[2];
if (flag === '--help' || flag === '-h') {
  process.stderr.write(`${HELP}\n`);
} else if (flag === '--version' || flag === '-V') {
  process.stderr.write(`${TOOL_VERSION}\n`);
} else {
  serve();
}
