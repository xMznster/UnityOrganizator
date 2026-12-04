# Untested

What has NOT been verified so far. Everything else that is claimed is covered by
`node --test` (Node 22, Linux x64) or was looked at in `.tmp/preview/`.

## Never run

- **Browser execution.** No part of the core, the loaders (`src/three/loaders.js`) or the
  scene adapter has been run in a browser. Texture decoding in the browser path
  (`createImageBitmap` / canvas instead of `node-image.js`) is unverified.
- **Cross-engine determinism.** Golden hashes were produced and checked on V8 (Node 22)
  only. Identical pixels on SpiderMonkey (Firefox) and JavaScriptCore (Safari) are a design
  goal, not a measured fact. The scene adapter uses `Math.sin` / `Math.cos` (rounded to
  1e-9) and three.js skinning, both of which could differ in the last bits.
- **Other CPU architectures / operating systems** (ARM, Windows, macOS).
- **Phaser 3 and PixiJS loading the Aseprite-style JSON.** The JSON is checked for internal
  consistency (rectangles, frame tags, `animations` map) but was never loaded by either
  engine, nor by Aseprite, Godot or Unity importers.
- **The native JSON in any engine.** No importer for it exists yet.

## Model formats

- **Binary FBX and Mixamo FBX** (skeleton scale, `mixamorig:` bone names, root motion with
  `lockRoot`). Only the bundled GLB samples went through the pipeline.
- **ASCII FBX, OBJ + MTL, multi-file glTF (.gltf + .bin + textures)** through the pipeline.
- **Draco- and meshopt-compressed glTF, KTX2 / Basis textures, WebP textures.**
- **Morph-target animation, multiple skeletons, instanced meshes, vertex-colour-only models,
  alpha-tested foliage** in a full job.
- **Models whose clips have different skeleton reach** than the sampled 24 poses per clip
  used for the shared framing: a fast, short extreme pose between two samples could touch
  the frame edge.

## Scale and limits

- **Large models** (more than about 10 000 triangles), **large jobs** (512 px frames, 32
  directions, hundreds of frames): memory use and time are not measured. All frames are
  held in memory until the sheet is written.
- **Sheets near the 16384 px limit** and the error message shown when a job exceeds it.
- **GIF previews for big jobs** (the scale is lowered automatically above 4096 px; the
  result was not looked at).
- **Cancelling from a real UI** and UI responsiveness with the default `setTimeout(0)` pause.

## Looked at, not measured

- Visual quality was judged by eye on the knight, robot, taxi, building and chest samples
  at 48, 64 and 96 px. The mage, skeleton, rogue, barbarian and the other props were not
  rendered through `renderJob`.
- The style presets were tuned on those five models only. Presets with a fixed palette
  (`gameboy`, `pico8`, `retro8`, `mono`) shift hues of some materials noticeably (grey
  steel turns lavender in PICO-8, orange turns salmon in Sweetie 16).
- GIF playback was checked with ImageMagick (`identify`, `-coalesce`): frame count, delays,
  disposal and decoded pixels. No browser or image viewer was used.
- Indexed PNG output was decoded with our own decoder and with ImageMagick, not with
  engine importers.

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
