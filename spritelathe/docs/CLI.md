# Spritelathe command-line tool and MCP server

Part of Spritelathe Pro. Two self-contained scripts bake 3D models into pixel-art sprite
sheets without a browser:

| File | What it is |
|---|---|
| `cli/spritelathe.mjs` | command-line tool for build scripts and terminals |
| `cli/spritelathe-mcp.mjs` | MCP server for AI coding agents (Claude Code, Cursor, Codex, ...) |
| `agent/SKILL.md` | Claude Code skill that teaches an agent to use either one |
| `agent/mcp.json.example` | MCP configuration for Claude Code and Cursor |
| `agent/AGENTS-snippet.md` | paragraph to paste into `AGENTS.md` for other agents |

Both scripts use the same engine as the browser app: a CPU renderer with no GPU and no
network access. The same model and settings give byte-identical files on every run.

## Install

1. Install [Node.js](https://nodejs.org) 18 or newer (`node --version`). The scripts were tested with Node.js 22 on Linux.
2. Unzip the Pro download anywhere. Nothing else is needed: no `npm install`, no `node_modules`.
3. Run it:

```bash
node /path/to/cli/spritelathe.mjs --version
node /path/to/cli/spritelathe.mjs render knight.glb --out sprites/
```

The examples below write `spritelathe` for `node /path/to/cli/spritelathe.mjs`. To get that
short name, add an alias (`alias spritelathe='node /path/to/cli/spritelathe.mjs'`), or on
macOS / Linux link the file into your `PATH` (it is executable and starts with a Node shebang):
`ln -s /path/to/cli/spritelathe.mjs /usr/local/bin/spritelathe`.

## Quick start

```bash
spritelathe info knight.glb
spritelathe render knight.glb --camera topdown30 --directions 8 --size 64 --clips Walking_A --palette pico-8 --out sprites/
```

The second command writes into `sprites/`:

| File | Content |
|---|---|
| `knight.png` | the sprite sheet: one row per direction, one column per frame, uniform 64 x 64 cells |
| `knight.json` | Spritelathe metadata: frames, clips, directions, pivot, palette, the config used |
| `knight.aseprite.json` | Aseprite-style atlas (loads in Phaser and PixiJS, see "Use the sheet in your engine") |
| `knight.gif` | animated preview |

## Commands

```
spritelathe render <model> [more files...] [options]
spritelathe batch <folder or models...> [options]
spritelathe info <model> [--json]
spritelathe presets | palettes | options [group] | schema
spritelathe --help | --version
```

### render

Renders one model. Formats: `.glb`, `.gltf`, `.fbx`, `.obj`. Extra files after the model are
textures, `.bin` / `.mtl` files, or animation packs (for example one FBX per animation:
their clips are added to the first model; this was not tested with Mixamo exports). For `.gltf`, `.obj` and `.fbx` the
`.bin`, `.mtl`, `.png` and `.jpg` files in the model's folder are picked up automatically.

`spritelathe knight.glb ...` without the word `render` also works.

| Option | Meaning |
|---|---|
| `-o, --out <dir>` | output folder, created when missing (default `./sprites`) |
| `-c, --config <file>` | config file, see [Config file](#config-file) |
| `-p, --preset <id>` | style preset: `clean`, `soft16`, `bold`, `flat`, `gameboy`, `pico8`, `gritty`, `isoprop`, `retro8`, `mono` |
| `--camera <id>` | camera preset: `side`, `topdown30`, `topdown45`, `isometric`, `isometric30`, `top` |
| `-s, --size <n>` or `<w>x<h>` | frame size in pixels, 8 to 512, e.g. `64` or `48x64` |
| `-d, --directions <n>` | 1, 4, 8, 16 or 32 view directions |
| `--clips <a,b,c>` | animation clips to render, in sheet order (default: all). Case does not matter |
| `--fps <n>` | frames per second sampled from the animation (default 8) |
| `--palette <id or file>` | a palette preset (`spritelathe palettes`) or a `.hex`, `.gpl`, `.pal` or palette `.png` file |
| `--colors <n>` | automatic palette with at most n colours (2 to 256) |
| `--hide <mesh,mesh>` | leave these meshes out (names from `spritelathe info`) |
| `--set <group.key=value>` | set any option; repeatable. `spritelathe options` lists them |
| `--name <base name>` | base name of the written files (default: the model's file name) |
| `--contact` | also write `<name>.contact.png`, an enlarged labelled preview |
| `--json` | print the result as JSON on stdout |
| `-q, --quiet` | print nothing but errors |

`--flag value` and `--flag=value` are both accepted.

**Order.** Config files are applied first, then every flag in the order given, so later
flags override earlier ones and the config file. `--size 64 --set frame.width=96` gives
96 x 64; the other way round gives 64 x 64. A style preset resets the look (light,
outline, colour, palette, shadow) before applying its own values, so put `--preset` first
and fine-tune after it. `--colors` switches to an automatic palette, `--palette` to a
fixed one; the later of the two wins.

**`--set`.** The value is parsed by the option's type: numbers, `true` / `false`, one of
the listed values, text, or a comma-separated list (`--set animation.clips=Idle,Walking_A`).
A bare key works when it exists in only one group (`--set bands=4`). Numbers outside the
range are clamped and reported as a warning.

Examples:

```bash
# 8-direction top-down walk cycle, 64 px, PICO-8 colours
spritelathe render knight.glb --camera topdown30 --directions 8 --size 64 --clips Walking_A --palette pico-8 --out sprites/

# isometric building: 2:1 isometric view from four corners with a ground shadow
spritelathe render house.glb --preset isoprop --size 96 --out sprites/house

# side-view platformer character facing right
spritelathe render knight.glb --camera side --directions 1 --set camera.startAngle=270 --clips Idle,Running_A --out sprites/

# Game Boy look, no sword and shield, 4 frames per clip, plus normal maps
spritelathe render knight.glb --preset gameboy --hide 1H_Sword,Round_Shield --set animation.frameCount=4 --set render.normalMap=true

# for scripts: machine-readable result
spritelathe render knight.glb --clips Idle --json > result.json
```

`--json` prints one object:

```json
{
  "ok": true,
  "model": "/abs/knight.glb",
  "out": "/abs/sprites",
  "name": "knight",
  "files": [{ "path": "/abs/sprites/knight.png", "name": "knight.png", "mime": "image/png", "bytes": 25386 }],
  "sheets": [{ "file": "knight.png", "path": "/abs/sprites/knight.png", "width": 576, "height": 512 }],
  "sheet": { "width": 576, "height": 512 },
  "frame": { "width": 64, "height": 64 },
  "frameCount": 72,
  "framesPerDirection": 9,
  "clips": [{ "name": "Walking_A", "frames": 9, "fps": 8, "loop": true, "duration": 1.0667 }],
  "directions": ["S", "SW", "W", "NW", "N", "NE", "E", "SE"],
  "directionCount": 8,
  "camera": { "preset": "topdown30", "pitch": 30, "startAngle": 0 },
  "colors": 16,
  "hidden": [],
  "warnings": [],
  "elapsedMs": 640
}
```

`files` lists every file written (more entries than shown here). `sheet` is the first
sheet; with `sheet.perClip` there is one per clip in `sheets`. With `--contact` a
`contact` object (`path`, `width`, `height`, `scale`, `note`) is added. On failure
`--json` prints `{ "ok": false, "error": "...", "exitCode": 1 }`.

Reading the sheet: rows are directions from top to bottom, starting with the model facing
the viewer (S) and turning clockwise (S, SW, W, NW, N, NE, E, SE for 8 directions); columns
are frames, clips side by side in the order given. Every cell has the frame size, so any
engine can slice it by cell size. A model without animation becomes a turntable: one frame
per direction in a single row.

### batch

```bash
spritelathe batch models/ --preset soft16 --directions 4 --out sprites/
spritelathe batch hero.glb enemy.glb props/ --size 48 --json
```

Renders every model found in the given folders (and the listed files) with the same
settings. Each model gets its own sub-folder of `--out`, named after the file, and its
files carry that name. Takes the same options as `render` except `--name`, plus
`--recursive` to search sub-folders too (hidden folders and `node_modules` are skipped).

A model that fails (unreadable file, a clip it does not have, ...) is reported on stderr
and the rest still run; the exit code is then 1. Mesh names passed to `--hide` that a
model does not have only give a warning. `--json` prints
`{ "ok", "out", "total", "succeeded", "failed", "models": [ per-model result or { "ok": false, "model", "error" } ] }`.

### info

```bash
spritelathe info knight.glb
spritelathe info knight.glb --json
```

Shows the format, triangle, vertex, mesh and material counts, the bounding box of the rest
pose, every animation clip with its duration in seconds, every mesh with its counts, and
loader warnings. Use it to find the names for `--clips` and `--hide`.

### presets, palettes, options, schema

| Command | Output |
|---|---|
| `spritelathe presets` | style presets and camera presets with descriptions |
| `spritelathe palettes` | built-in palettes with their colour counts |
| `spritelathe options` | every option: path, type, default, range or values, help. `spritelathe options light` shows one group |
| `spritelathe schema` | JSON Schema of the config file (for editor completion and validation) |

`presets`, `palettes` and `options` take `--json`. These lists are generated from the
engine, so they always match the version you run.

## Config file

A config file is one JSON object with a group per topic. Every key is optional; what is
missing keeps its default. Unknown keys and wrong types are errors (with a suggestion),
numbers out of range are clamped with a warning.

```bash
spritelathe render knight.glb --config knight.sprites.json --out sprites/
```

A typical file:

```json
{
  "version": 1,
  "frame": { "width": 64, "height": 64 },
  "camera": { "preset": "topdown30", "directions": 8 },
  "animation": { "clips": ["Idle", "Walking_A", "Running_A"], "fps": 8 },
  "palette": { "mode": "preset", "preset": "endesga-32" },
  "export": { "gif": false, "framesZip": true }
}
```

Complete example: every option with its default value. `spritelathe options` explains
each one.

```json
{
  "version": 1,
  "frame": {
    "width": 64,
    "height": 64,
    "padding": 2,
    "zoom": 1
  },
  "camera": {
    "preset": "topdown30",
    "pitch": 30,
    "startAngle": 0,
    "directions": 8,
    "clockwise": true
  },
  "animation": {
    "clips": [],
    "maxClips": 0,
    "static": false,
    "fps": 8,
    "frameCount": 0,
    "maxFrames": 64,
    "loop": "auto",
    "lockRoot": true
  },
  "light": {
    "lightAzimuth": -40,
    "lightElevation": 50,
    "lightSpace": "camera",
    "lightIntensity": 1.15,
    "ambient": 0.25,
    "bands": 3,
    "shadowDarkness": 0.55,
    "hueShift": 0.4,
    "rim": 0,
    "rimWidth": 0.3
  },
  "outline": {
    "outline": "outside",
    "outlineNeighbors": 4,
    "outlineColor": "auto",
    "outlineDarken": 0.7,
    "innerLines": true,
    "innerObject": true,
    "innerObjectDepth": 0.025,
    "innerDepth": 0.06,
    "innerNormal": 0,
    "innerColor": "auto",
    "innerDarken": 0.45
  },
  "color": {
    "saturation": 1,
    "contrast": 1,
    "brightness": 0,
    "hue": 0
  },
  "palette": {
    "mode": "auto",
    "colors": 24,
    "preset": "endesga-32",
    "custom": [],
    "dither": "none",
    "ditherStrength": 0.5
  },
  "shadow": {
    "shadow": false,
    "shadowColor": "#000000",
    "shadowOpacity": 0.35,
    "shadowScale": 0.9,
    "shadowMinRatio": 0.3
  },
  "render": {
    "supersample": 3,
    "downsample": "dominant",
    "coverage": 0.5,
    "cleanup": true,
    "normalMap": false,
    "depthMap": false
  },
  "sheet": {
    "layout": "auto",
    "perClip": false,
    "padding": 0,
    "margin": 0,
    "powerOfTwo": false,
    "columns": 0,
    "trim": false
  },
  "export": {
    "name": "sprite",
    "indexedPng": true,
    "nativeJson": true,
    "asepriteJson": "hash",
    "gif": true,
    "gifScale": 2,
    "gifBackground": "transparent",
    "framesZip": false,
    "paletteFile": "none"
  }
}
```

Notes:

- `camera.preset` sets `pitch` and `startAngle`; give those yourself and the preset becomes `custom`.
- `palette.mode`: `auto` (best `palette.colors` colours for this model), `preset` (`palette.preset`),
  `custom` (`palette.custom`, a list of `#rrggbb`), `none` (truecolour).
- `export.name` is the base name of the files; without it (and without `--name`) the model's file name is used.
- The config used for a job is stored in `<name>.json`, so a result can be reproduced.
- A `"$schema"` key is allowed and ignored. Save `spritelathe schema > spritelathe.schema.json`
  and point to it for completion in your editor.

## MCP server

`cli/spritelathe-mcp.mjs` is a [Model Context Protocol](https://modelcontextprotocol.io)
server over stdio. An agent can inspect a model, render sprites and look at the result.

| Tool | Arguments | Returns |
|---|---|---|
| `inspect_model` | `path`, optional `files` | clips with durations, meshes, counts, bounds, warnings |
| `render_sprites` | `model`, `out`, optional `files`, `preset`, `camera`, `size`, `width`, `height`, `directions`, `clips`, `fps`, `palette`, `colors`, `hide`, `name`, `config` | a text summary with the written file paths, and a PNG contact sheet of the result |
| `list_presets` | none | style presets, camera presets, palettes |
| `describe_options` | optional `group` | every option of `config` with type, default, range and help |

`render_sprites` applies `preset`, then `camera`, then the free-form `config` object (same
shape as a config file), then the other named arguments. The contact sheet is an enlarged
(nearest neighbour), labelled picture of the frames, at most 1600 px on a side and under
1 MB; for long clips or many directions it shows an evenly spaced selection and says so.
The files on disk are always complete.

Relative paths are resolved against the directory the server was started in (normally
the project root). Use absolute paths when in doubt.

### Claude Code

```bash
claude mcp add spritelathe -- node /path/to/cli/spritelathe-mcp.mjs
```

or put `agent/mcp.json.example` into the project root as `.mcp.json`:

```json
{
  "mcpServers": {
    "spritelathe": {
      "command": "node",
      "args": ["/path/to/cli/spritelathe-mcp.mjs"]
    }
  }
}
```

For the skill, copy `agent/SKILL.md` to `.claude/skills/spritelathe/SKILL.md` in the
project (or to `~/.claude/skills/spritelathe/SKILL.md` for all projects). The skill works
with the MCP server or with the command-line tool alone.

### Cursor

Put the same JSON into `.cursor/mcp.json` in the project (or `~/.cursor/mcp.json` for
all projects), then enable the server in Cursor's MCP settings.

### Codex

Add to `~/.codex/config.toml`:

```toml
[mcp_servers.spritelathe]
command = "node"
args = ["/path/to/cli/spritelathe-mcp.mjs"]
```

and paste `agent/AGENTS-snippet.md` into the project's `AGENTS.md`.

### Other clients

Any MCP client that can start a stdio server works: command `node`, argument the path of
`spritelathe-mcp.mjs`. The server supports protocol versions 2024-11-05 to 2025-11-25,
answers `initialize`, `ping`, `tools/list` and `tools/call`, reports progress when the
client sends a progress token and stops a job on `notifications/cancelled`. It writes
protocol messages to stdout and its log to stderr.

## Exit codes

| Code | Meaning |
|---|---|
| 0 | success |
| 1 | the job failed: a file is missing or unreadable, a model cannot be loaded, the output cannot be written, or at least one model of a batch failed |
| 2 | wrong usage: unknown command, flag, option, preset, palette, clip or mesh name; invalid value; invalid config file |

Error messages go to stderr and suggest the closest valid name:

```
$ spritelathe render knight.glb --clips Walk
spritelathe: The model has no animation clip "Walk"; did you mean "Walking_A"? (clips: Idle, Walking_A, ...)
```

## Limits

- Frame size 8 to 512 px; 1, 4, 8, 16 or 32 directions; a sheet can be at most 16384 px on a side
  (use `sheet.perClip` or fewer clips for very large jobs).
- Textures must be PNG or JPEG. Draco / meshopt-compressed glTF and KTX2 textures are not supported.
- GLB is the best-tested format. FBX and OBJ are covered by small test files only.
- See `docs/UNTESTED.md` for what has not been verified.
