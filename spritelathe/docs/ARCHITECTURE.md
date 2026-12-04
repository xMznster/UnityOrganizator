# Spritelathe architecture

Spritelathe turns a 3D model (GLB, glTF, FBX, OBJ) into pixel-art sprite sheets:
N directions x animation frames, with cel shading, outlines, palette reduction and
dithering. One rendering core runs in three places: the browser app, a Node CLI and
an MCP server for coding agents.

The renderer is a **CPU rasterizer written in plain JavaScript**. No WebGL, no GPU.
The same input and settings must give the same pixels every time, and the goal is the same
pixels on every machine. Measured so far: Chromium and Node.js 22 on Linux wrote
byte-identical files in three jobs; other engines and systems are not verified (see
`docs/UNTESTED.md`), so public texts must not promise more than that. To keep it
possible, nothing in `src/core` may use `Math.random()`, time,
or floating-point shortcuts that differ between engines (stick to plain arithmetic
and `Math.fround`-free typed arrays; avoid `Math.sin/cos` results in loops where a
table computed once will do).

## Layout

```
spritelathe/
  src/core/            pure ES modules: no DOM, no Node built-ins, no three.js
    math.js            small vec3 / mat4 helpers
    raster.js          triangle soup -> G-buffer (albedo, normal, depth, ids, coverage)
    shade.js           G-buffer -> truecolor RGBA frame (light, bands, outlines, shadow)
    palette.js         colour utilities (sRGB <-> OKLab), quantizer, mapper, dithering
    palettes-data.js   named preset palettes
    camera.js          view presets, direction angles, framing
    sheet.js           frame layout, trimming, metadata exporters
    config.js          config schema, defaults, validation, style presets, tier limits
    pipeline.js        planJob / renderJob: adapter + config -> frames + sheets
    codecs/png.js      PNG encode + decode
    codecs/gif.js      animated GIF encode
    codecs/zip.js      ZIP writer
                       (compression everywhere comes from the bundled `fflate` library, MIT)
  src/three/           the only code that imports three.js
    loaders.js         ArrayBuffer(s) + file names -> { object3d, clips }
    scene-adapter.js   object3d + clips -> SceneAdapter (see below)
    node-image.js      Node only: decode PNG / JPEG texture bytes to RGBA
  src/app/             browser UI (ES modules, bundled by esbuild)
  src/cli/             spritelathe.js (CLI), mcp.js (MCP stdio server)
  samples/             CC0 sample models (licences in samples/LICENSES.md)
  test/                node --test unit tests, test/e2e Playwright tests
  tools/               build.mjs (app), build-cli.mjs (CLI + MCP), package.mjs (Pro zip),
                       make-store-assets.mjs (landing page and store pictures), dev tools
  store/               itch.io cover, screenshots and demo GIF (made by make-store-assets.mjs)
  docs/                this file, CLI.md, IMPORT.md, PRO-README.md (buyer README), UNTESTED.md
  dist/                build output (zips for itch.io)
web/spritelathe/       deployed static site: landing page + free browser build
```

## Data contracts

### TriangleSoup (one posed frame of the model)

```js
{
  positions: Float32Array,   // xyz per vertex, world space, Y up, after skinning and morph targets
  normals:   Float32Array,   // xyz per vertex, world space, unit length
  uvs:       Float32Array | null,   // uv per vertex (glTF convention: v=0 at top of image)
  colors:    Float32Array | null,   // rgba per vertex, sRGB 0..1
  indices:   Uint32Array,    // 3 per triangle
  triMaterial: Uint16Array,  // material index per triangle
  triObject:   Uint16Array,  // mesh / primitive id per triangle (used for inner outlines)
  vertexCount, triangleCount
}
```

### Material

```js
{
  name: string,
  color: [r, g, b],          // sRGB 0..1 (base colour factor)
  opacity: number,           // 0..1
  map: { width, height, data: Uint8ClampedArray /* RGBA, sRGB */ } | null,
  emissive: [r, g, b],       // sRGB 0..1
  doubleSided: boolean,
  alphaTest: number,         // 0 = off; pixels with alpha below are discarded
  transparent: boolean,      // true -> alpha-tested at 0.5 (no blending: this is pixel art)
  unlit: boolean,
  useVertexColors: boolean
}
```

### SceneAdapter (built by src/three/scene-adapter.js, consumed by pipeline.js)

```js
{
  clips: [{ name, duration }],                 // seconds
  materials: Material[],
  stats: { vertices, triangles, meshes, skinned: boolean },
  // Union of bounds over the given clips, sampled `samples` times each (static pose if clips is empty).
  bounds({ clips: string[], samples: number, lockRoot: boolean }) -> { min:[x,y,z], max:[x,y,z] },
  // Pose the model. clip = null -> rest / static pose. Returns a soup whose buffers are reused
  // between calls (copy if you need to keep it).
  sample(clip: string | null, time: number, { lockRoot: boolean }) -> TriangleSoup
}
```

`lockRoot` removes horizontal root motion (walk cycles that travel forward stay in place).
The core never sees three.js types; tests can pass a hand-made adapter.

### View

```js
{
  yaw: degrees,        // rotation of the camera around the model's Y axis; 0 = looking at the model's front (+Z faces camera)
  pitch: degrees,      // 0 = side view, 90 = straight down
  center: [x, y, z],   // world point at the centre of the frame
  worldHeight: number, // world units covered by the frame height (orthographic)
  width, height        // output frame size in pixels
}
```

### Rendered frame

```js
{ width, height,
  rgba: Uint8ClampedArray,            // final sprite (after palette + dither)
  normal: Uint8ClampedArray | null,   // tangent-space style normal map, same size (when requested)
  depth:  Uint8ClampedArray | null,   // greyscale depth, same size (when requested)
  clip: string | null, clipIndex, direction: number, frame: number, time: number }
```

## Pipeline

`renderJob(adapter, config, hooks)` in `pipeline.js`:

1. `planJob(adapter, config)` -> directions (yaw list), clips, frame times, one shared
   framing (centre + worldHeight) computed from the union bounds of everything that will
   be rendered, so the sprite never jitters between frames or directions.
2. For each clip / frame / direction: `adapter.sample` -> `raster.js` at
   `supersample` x resolution -> `shade.js` -> downsample to frame size -> truecolor frame.
3. Palette stage over **all** frames together: build or load the palette once, then map
   and dither every frame with it (stable palette across the sheet).
4. Outlines are drawn at output resolution (after downsampling) so they are exactly
   1 px wide.
5. `sheet.js` lays frames out (rows = directions, columns = frames, per clip or all in
   one sheet) and writes metadata.

Hooks: `onProgress(done, total)`, `shouldCancel()`; the job yields to the event loop
between frames so the browser UI stays responsive.

## Config

One JSON object, versioned (`version: 1`), validated and defaulted by `config.js`.
Unknown keys are rejected with a readable error, numbers are clamped. Top-level groups:
`frame`, `camera`, `animation`, `light`, `outline`, `color`, `palette`, `shadow`,
`render`, `sheet`, `export`. `config.js` is the single source of truth for defaults,
ranges, enum values and human labels; the app builds its controls from it, the CLI
builds its flags and `--help` from it, the MCP server builds its JSON schema from it.

Style presets (named partial configs) also live in `config.js`.

### Tiers

`TIERS.free` and `TIERS.pro` in `config.js` are plain limit tables. `applyTier(config,
tier)` clamps a config and returns `{ config, limited: [messages] }`. The browser build
is compiled twice by esbuild with `define: { __TIER__: '"free"' | '"pro"' }`. CLI and
MCP server are Pro only.

| | Free (browser) | Pro |
|---|---|---|
| Frame size | up to 96 px | up to 512 px |
| Directions | 1, 4, 8 | 1, 4, 8, 16, 32 |
| Clips per export | 1 | all |
| Batch (many models) | no | yes |
| Normal + depth maps | no | yes |
| Frames as ZIP, Aseprite-style JSON | no | yes |
| CLI + MCP server + agent skill | no | yes |

## Outputs

- Sprite sheet PNG, uniform grid cells (any engine can slice by cell size).
- JSON metadata: native format, plus Aseprite-style "hash" and "array" JSON. Checked by
  `test/e2e/engines.mjs`: Phaser 3 and 4 load both forms with `load.atlas`, PixiJS 8 loads
  the "hash" form with `Assets.load`. Phaser's `createFromAseprite` does not work with it
  (frames are named, not numbered).
- Animated GIF preview, individual frames as ZIP, normal-map and depth-map sheets.

Engine-specific project files (Godot `.tres`, Unity `.meta`) are deliberately **not**
generated: they cannot be verified in the build environment, and a uniform grid sheet
can be sliced by cell size in any engine that has a grid slicer.

## Testing rules

- `node --test` must pass with no network and no browser.
- `node test/e2e/run.mjs` (built app in Chromium) and `node test/e2e/engines.mjs` (Phaser
  and PixiJS load the exports) need Playwright and are run by hand before a release.
- Rendering tests compare against golden hashes or small golden PNGs in `test/golden/`.
- Anything that cannot be verified here is listed in `docs/UNTESTED.md`, never claimed.
