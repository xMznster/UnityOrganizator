#!/usr/bin/env node
// Build the Pro command-line tools: two self-contained files that need nothing but Node 18+.
//
//   node tools/build-cli.mjs [--out <dir>] [--no-verify]
//
//   --out <dir>    write to <dir>/cli and <dir>/agent instead of dist/pro (the tests use it)
//   --no-verify    skip the clean-folder check
//
//   dist/pro/cli/spritelathe.mjs       the command-line tool   (src/cli/spritelathe.js)
//   dist/pro/cli/spritelathe-mcp.mjs   the MCP server          (src/cli/mcp.js)
//   dist/pro/agent/                    a copy of agent/ (skill, MCP config example, AGENTS snippet)
//
// After bundling, each file is copied alone into an empty temporary folder with one sample
// model and run there, so a bundle that still needs node_modules fails the build.

import { spawnSync } from 'node:child_process';
import { chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { builtinModules } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const outFlag = argv.indexOf('--out');
if (outFlag >= 0 && !argv[outFlag + 1]) {
  console.error('usage: node tools/build-cli.mjs [--out <dir>] [--no-verify]');
  process.exit(2);
}
const BASE = outFlag >= 0 ? resolve(argv[outFlag + 1]) : join(ROOT, 'dist/pro');
const OUT = join(BASE, 'cli');
const AGENT_OUT = join(BASE, 'agent');
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));

const targets = [
  { entry: 'src/cli/spritelathe.js', file: 'spritelathe.mjs' },
  { entry: 'src/cli/mcp.js', file: 'spritelathe-mcp.mjs' },
];

async function bundle() {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  for (const target of targets) {
    const outfile = join(OUT, target.file);
    // The entry files start with "#!/usr/bin/env node"; esbuild keeps that line first.
    const result = await build({
      absWorkingDir: ROOT,
      entryPoints: [target.entry],
      outfile,
      bundle: true,
      platform: 'node',
      format: 'esm',
      target: 'node18',
      minify: false,
      legalComments: 'none',
      charset: 'ascii',
      logLevel: 'warning',
      metafile: true,
      banner: { js: `// Spritelathe ${pkg.version} - ${target.file}. Needs Node 18 or newer, nothing else. Licence: see LICENSE.md.` },
    });
    const external = Object.values(result.metafile.outputs).flatMap((o) => o.imports).filter((i) => i.external && !i.path.startsWith('node:') && builtinModules.indexOf(i.path) < 0);
    if (external.length) throw new Error(`${target.file} still imports ${external.map((i) => i.path).join(', ')}`);
    const text = readFileSync(outfile, 'utf8');
    if (!text.startsWith('#!/usr/bin/env node\n')) throw new Error(`${target.file} does not start with the node shebang`);
    chmodSync(outfile, 0o755);
    console.log(`${target.file}: ${(statSync(outfile).size / 1024).toFixed(0)} kB`);
  }
}

function copyAgentFiles() {
  const from = join(ROOT, 'agent');
  rmSync(AGENT_OUT, { recursive: true, force: true });
  mkdirSync(AGENT_OUT, { recursive: true });
  if (!existsSync(from)) throw new Error('agent/ is missing');
  cpSync(from, AGENT_OUT, { recursive: true });
  console.log(`agent files: ${readdirSync(AGENT_OUT).join(', ')}`);
}

function run(cwd, args, input) {
  const done = spawnSync(process.execPath, args, { cwd, input, encoding: 'utf8', env: { PATH: process.env.PATH || '', NODE_PATH: '' }, timeout: 120000 });
  if (done.error) throw done.error;
  return done;
}

// Each bundle alone in an empty folder with one model: no package.json, no node_modules anywhere above it.
function verify() {
  const dir = mkdtempSync(join(tmpdir(), 'spritelathe-clean-'));
  try {
    cpSync(join(ROOT, 'samples/knight.glb'), join(dir, 'knight.glb'));

    cpSync(join(OUT, 'spritelathe.mjs'), join(dir, 'spritelathe.mjs'));
    const version = run(dir, ['spritelathe.mjs', '--version']);
    if (version.status !== 0 || version.stdout.trim() !== pkg.version) throw new Error(`spritelathe.mjs --version: ${version.stdout}${version.stderr}`);
    const render = run(dir, ['spritelathe.mjs', 'render', 'knight.glb', '--clips', 'Walking_A', '--directions', '4', '--size', '32', '--out', 'out', '--json']);
    if (render.status !== 0) throw new Error(`spritelathe.mjs render failed: ${render.stderr}`);
    const summary = JSON.parse(render.stdout);
    if (!summary.ok || summary.frameCount < 4 || !existsSync(join(dir, 'out', 'knight.png'))) throw new Error('spritelathe.mjs render wrote no sheet');
    rmSync(join(dir, 'spritelathe.mjs'));
    rmSync(join(dir, 'out'), { recursive: true });

    cpSync(join(OUT, 'spritelathe-mcp.mjs'), join(dir, 'spritelathe-mcp.mjs'));
    const lines = [
      { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'build-check', version: '0' } } },
      { jsonrpc: '2.0', method: 'notifications/initialized' },
      { jsonrpc: '2.0', id: 2, method: 'tools/list' },
      { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'render_sprites', arguments: { model: 'knight.glb', out: 'out', clips: ['Idle'], directions: 4, size: 32 } } },
    ].map((m) => JSON.stringify(m)).join('\n') + '\n';
    const mcp = run(dir, ['spritelathe-mcp.mjs'], lines);
    if (mcp.status !== 0) throw new Error(`spritelathe-mcp.mjs exited with ${mcp.status}: ${mcp.stderr}`);
    const replies = mcp.stdout.trim().split('\n').map((line) => JSON.parse(line));
    const call = replies.find((r) => r.id === 3);
    if (!call || !call.result || call.result.isError || !call.result.content.some((c) => c.type === 'image')) throw new Error(`spritelathe-mcp.mjs render_sprites failed: ${mcp.stdout.slice(0, 400)}`);
    if (!existsSync(join(dir, 'out', 'knight.png'))) throw new Error('spritelathe-mcp.mjs wrote no sheet');
    console.log(`verified in a clean folder (${dir}): CLI render (${summary.frameCount} frames) and MCP render_sprites, Node ${process.version}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

await bundle();
copyAgentFiles();
if (argv.indexOf('--no-verify') < 0) verify();
