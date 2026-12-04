# Spritelathe Pro {{VERSION}}

Turn 3D models into pixel-art sprite sheets. Thank you for buying Pro.

Everything runs on your computer. Nothing in this download connects to a server, and
nothing is uploaded.

## What is inside

| Path | What it is |
|---|---|
| `spritelathe.html` | The app. One file, works offline. Open it in your browser. |
| `cli/spritelathe.mjs` | Command-line tool for terminals and build scripts. Needs Node.js. |
| `cli/spritelathe-mcp.mjs` | MCP server for AI coding agents. Needs Node.js. |
| `agent/SKILL.md` | Skill file that teaches an agent to use Spritelathe. |
| `agent/mcp.json.example` | MCP configuration to copy. |
| `agent/AGENTS-snippet.md` | Paragraph to paste into a project's `AGENTS.md`. |
| `samples/` | 15 sample models (CC0, public domain) with their licence files. |
| `GUIDE.md` | Full manual: every command and option, config files, MCP setup, engine import. |
| `source/` | Readable source code of the engine, the app, the command-line tool and the MCP server. |
| `LICENSE.md` | What you may and may not do with Spritelathe. |
| `THIRD-PARTY.md` | Licences of the open-source parts and credits for the sample models. |

## Start the app

1. Unzip the download anywhere.
2. Double-click `spritelathe.html`. It opens in your browser. There is no installer.
3. Click "Open model", or drop files anywhere on the page: GLB, glTF with its `.bin` and
   textures, FBX (with separate animation FBX files in the same drop), or OBJ with `.mtl`.
   Four sample models are built in.
4. Pick a style, a camera and the number of directions. Click "Render sheet" and download
   the files, one by one or as a ZIP.

Pro has no limits: frames up to 512 px, 16 and 32 directions, all clips in one sheet,
batch rendering of many models, normal-map and depth-map sheets, frames as ZIP and
Aseprite-style JSON. "Help" in the app explains the sheet layout and how to import it
into an engine.

## Command-line tool: quick start

Install [Node.js](https://nodejs.org) 18 or newer. Nothing else: no `npm install`.
Open a terminal in the unzipped folder:

```bash
node cli/spritelathe.mjs --version
node cli/spritelathe.mjs info samples/knight.glb
```

`info` lists the animation clips and meshes of a model. Then render:

```bash
# 8-direction top-down walk cycle, 64 px frames, PICO-8 colours
node cli/spritelathe.mjs render samples/knight.glb --camera topdown30 --directions 8 --size 64 --clips Walking_A --palette pico-8 --out sprites/

# isometric building: 2:1 isometric view from four corners with a ground shadow
node cli/spritelathe.mjs render samples/building_A.glb --preset isoprop --size 96 --out sprites/house
```

The first command writes into `sprites/`:

| File | Content |
|---|---|
| `knight.png` | the sprite sheet: one row per direction, one column per frame, 64 x 64 cells |
| `knight.json` | frames, clips, directions, pivot, palette and the settings used |
| `knight.aseprite.json` | Aseprite-style atlas for Phaser and PixiJS |
| `knight.gif` | animated preview |

More: `node cli/spritelathe.mjs --help`, and `GUIDE.md` for every command (`render`,
`batch`, `info`, `presets`, `palettes`, `options`, `schema`), config files and exit codes.

## MCP server: setup

The MCP server lets an AI coding agent inspect a model, render sprites and look at the
result. Its tools are `inspect_model`, `render_sprites`, `list_presets` and
`describe_options`.

Put this into your MCP client's configuration (for Claude Code: `.mcp.json` in the project
root; for Cursor: `.cursor/mcp.json`) and replace the path with the real, absolute one:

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

The same text is in `agent/mcp.json.example`. For Claude Code you can also run
`claude mcp add spritelathe -- node /path/to/cli/spritelathe-mcp.mjs`, and copy
`agent/SKILL.md` to `.claude/skills/spritelathe/SKILL.md`. `GUIDE.md` has the steps for
Codex and other clients.

## What was tested

Honest status of version {{VERSION}}:

- The app is tested in Chromium-based browsers (Chrome, Edge). Firefox and Safari were not
  tested yet.
- The command-line tool and the MCP server are tested with Node.js 22 on Linux. They are
  plain Node.js scripts for Node.js 18 or newer; Windows and macOS were not tested yet.
- The MCP server passes automated protocol tests. It was not tried with a real agent
  application yet.
- The app (Chromium) and the command-line tool (Node.js) wrote byte-identical files for
  the same model and settings in our tests.
- The Aseprite-style JSON loads in Phaser 3, Phaser 4 and PixiJS 8 (tested). The import
  steps for Godot, Unity and GameMaker were not run in those engines.
- GLB is the best-tested model format. FBX with separate animation files is supported but
  was not tested with Mixamo exports. Textures must be PNG or JPEG; Draco or meshopt
  compression and KTX2 textures are not supported.
- Rendering runs on the CPU. Large frames in many directions take time, and the app can be
  slow to respond while a big sheet renders.

If something does not work on your system, please report it (see Support).

## Licence, in short

- You may use Spritelathe, and everything you make with it, in private and commercial
  projects. No credit is needed.
- You may read and change the source code for your own use.
- You may not redistribute, resell or publish Spritelathe or changed versions of it.
- The licence of each 3D model you render still applies to the sprites made from it.
- The sample models are CC0.

The full text is in `LICENSE.md`. It is the text that counts.

## Updates

A Pro purchase includes all 1.x versions. Download the new zip from the itch.io page or
your itch.io library and replace this folder.

## Links and support

- Free browser version and overview: {{SITE_URL}}
- Updates and your download: {{ITCH_LINE}}
- Questions and bug reports: the comments on the Spritelathe page on itch.io. Please name
  the model format, your browser or Node.js version, and what you expected. One person
  maintains Spritelathe in their spare time, so replies can take a few days.
- Payment and download problems: https://itch.io/support
