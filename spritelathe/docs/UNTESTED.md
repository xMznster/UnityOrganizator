# Tested and untested

Status of version 1.0.0 on 2026-12-04. The rule of the project: what is not verified is
listed here and is not claimed anywhere else.

## What was run

Everything below ran on one setup: Linux x64, Node.js 22, Chromium (Playwright build).

- `node --test`: unit and integration tests of the core, the loaders, the scene adapter,
  the command-line tool and the MCP server, with golden hashes of rendered sheets.
- `node test/e2e/run.mjs`: the built free app (served over HTTP) and the Pro single file
  (opened from `file://` with the network blocked) in Chromium at 1440 x 900 and in a
  390 x 844 touch emulation: loading, preview, render, downloads, limits, batch, palette
  import, a dropped multi-file glTF.
- Browser against Node: three jobs (knight with default settings; robot with the gritty
  dither preset, isometric, 4 directions, shadow; taxi turntable with the PICO-8 palette)
  were rendered in Chromium and with the Node renderer. The PNG files were byte-identical.
- `node test/e2e/engines.mjs`: sheets written by the command-line tool were loaded in
  Phaser 3.90.0, Phaser 4.2.1 and PixiJS 8.23.0 inside Chromium. Frames, animations and
  drawn pixels were compared with the sheet. Details in the next section.
- `node tools/package.mjs`: the Pro zip is unpacked into an empty folder; the app is opened
  there from `file://` with the network blocked and renders a sheet; the command-line
  examples of the README run there; the MCP server answers `tools/list` and renders.
- The landing page: no console errors, no external or failed requests at 390 and 1440 px.

## Engines

Tested (in Chromium, WebGL renderers):

| Engine | Route | Result |
|---|---|---|
| Phaser 3.90.0 and 4.2.1 | `load.spritesheet` with the cell size (no JSON; what the free app's Help shows) | works |
| Phaser 3.90.0 and 4.2.1 | `load.atlas` with `<name>.aseprite.json`, "hash" and "array" form, plus `anims.generateFrameNames` | works, also with `sheet.trim`, cell spacing, margin and one sheet per clip |
| PixiJS 8.23.0 | `Assets.load('<name>.aseprite.json')`, "hash" form | works: textures and ready-made `animations` |

Known not to work, and documented as such:

- Phaser `load.aseprite` + `anims.createFromAseprite`. That function looks frames up by
  number (`frames["0"]`), as in an Aseprite export with `{frame}` as the item name.
  Spritelathe names frames (`Walking_A_S_00`), so no animation is created. Use `load.atlas`.
- PixiJS with the "array" form. PixiJS's `Spritesheet` reads the "hash" form only.

Seen during the check, not a fault of the sheet: Phaser's Canvas renderer (not its default
WebGL renderer) repeats the last pixel row of a trimmed frame one row further down.

Never run: Godot, Unity, GameMaker, Aseprite's own importer, Defold, LÖVE, MonoGame or any
other engine. The import steps for Godot, Unity and GameMaker in the Help, in `GUIDE.md` and
in `marketing/support-replies.md` were written without running those engines. No importer
for the native JSON (`<name>.json`) exists; only its content was checked. Normal and depth
maps were never used for lighting in an engine.

## Platforms never run

- Firefox, Safari, any browser on Windows or macOS, any real phone or tablet. The phone
  layout was only seen in Chromium's emulation.
- The command-line tool and MCP server on Windows, macOS, ARM, or any Node.js version other
  than 22 (the bundles target Node.js 18).
- Identical pixels across JavaScript engines other than V8 (SpiderMonkey, JavaScriptCore),
  across operating systems and CPU architectures. The scene adapter uses `Math.sin` /
  `Math.cos` (rounded to 1e-9) and three.js skinning, which could differ in the last bits.
- A real MCP client (Claude Code, Cursor, Codex, ...). The server is tested by scripted
  JSON-RPC over stdio only.
- A real itch.io page: the HTML5 embed, the cross-origin iframe it uses (downloads from a
  cross-origin iframe are tested locally), the upload limits, the per-file price.

## Model formats

- **Binary FBX and Mixamo FBX** (skeleton scale, `mixamorig:` bone names, root motion with
  `lockRoot`). FBX is covered by a small hand-written ASCII FBX 7.4 file with one animation
  file next to it, in Node only.
- **OBJ + MTL** is covered by a hand-written quad with a texture, in Node only.
- **Multi-file glTF** (.gltf + .bin + textures) is tested in the browser with the knight;
  other glTF variants are not.
- **Draco- and meshopt-compressed glTF, KTX2 / Basis textures, WebP textures** are not
  supported (PNG and JPEG only).
- **Morph-target animation, multiple skeletons, instanced meshes, vertex-colour-only models,
  alpha-tested foliage** in a full job.
- **Models whose clips reach further** than the 24 poses per clip sampled for the shared
  framing: a fast, short extreme pose between two samples could touch the frame edge.

## Scale and limits

- **Large models** (more than about 10 000 triangles; the samples have at most 5 934) and
  **large jobs** (512 px frames, 32 directions, hundreds of frames): memory use and time are
  not measured. The largest job in the tests is 32 directions x 4 frames at 256 px. All
  frames are held in memory until the sheet is written.
- **Rendering runs on the main thread.** The job yields between frames, and cancelling is
  tested, but a large job can make the page slow to respond. There is no worker.
- **Sheets near the 16384 px limit** and the error message shown when a job exceeds it.
- **GIF previews for big jobs** (the scale is lowered automatically above 4096 px; the
  result was not looked at).

## Looked at, not measured

- Visual quality was judged by eye on the sample models at 48, 64 and 96 px, and on the
  pictures written by `tools/make-store-assets.mjs` (knight, mage, rogue, barbarian,
  skeleton, robot, taxi, gold chest).
- The style presets were tuned on a few models only. Presets with a fixed palette
  (`gameboy`, `pico8`, `retro8`, `mono`) shift hues of some materials noticeably (grey
  steel turns lavender in PICO-8, orange turns salmon in Sweetie 16).
- GIF playback was checked with ImageMagick (`identify`, `-coalesce`) and by looking at the
  first frame; indexed PNG output was decoded with our own decoder, with ImageMagick and by
  Chromium (as textures in Phaser and PixiJS).

## Known gaps in behaviour

- `preparePalette` builds an automatic palette from at most 24 frames by default, so a live
  preview can differ slightly in colour from the final export (exact with
  `maxFrames: Infinity`).
- Inner lines are dithered together with the surfaces; only the outer outline and the
  ground shadow are kept solid.
- With a preset or custom palette a fixed outline colour that is not in the palette is
  mapped to the nearest palette colour (a warning is returned).
- The ground-shadow colour is not reserved in automatic palettes; it takes the nearest
  palette colour.
- Loop detection (`animation.loop: 'auto'`) compares the first and last pose only.
