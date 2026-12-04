# Spritelathe

Turn 3D models into pixel-art sprite sheets.

Spritelathe loads a 3D model (GLB, glTF, FBX, OBJ), renders it from 1 to 32 directions for
every animation frame with a CPU renderer written in JavaScript, and writes a uniform-grid
sprite sheet (PNG) with JSON metadata and a GIF preview. Cel bands, 1 px outlines, palette
reduction and ordered dithering give the pixel-art look. There is no GPU code, no server
and no generative AI.

One engine runs in three places:

- **Browser app.** Free version on the landing page and on itch.io (frames up to 96 px,
  1 / 4 / 8 directions, one clip per export, PNG + JSON + GIF).
- **Pro download** (one-time USD 9 on itch.io): the app as one offline HTML file without
  limits (up to 512 px, 16 / 32 directions, all clips, batch, normal and depth maps, frames
  as ZIP, Aseprite-style JSON), a command-line tool, an MCP server and an agent skill.

Version 1.0.0. Not published yet: the itch.io page does not exist, `site.config.js` has no
`itchUrl`, and the legal page has unfilled owner fields.

## Folder map

```
spritelathe/
  src/core/        the engine: rasterizer, shading, palettes, camera, sheet layout, config,
                   PNG / GIF / ZIP codecs. Pure ES modules, no DOM, no Node.js APIs.
  src/three/       the only code that imports three.js: loaders and the scene adapter
  src/app/         browser app (bundled by esbuild into the free and the Pro build)
  src/cli/         spritelathe.js (command-line tool), mcp.js (MCP stdio server)
  agent/           SKILL.md, mcp.json.example, AGENTS-snippet.md (shipped with Pro)
  samples/         15 CC0 sample models, LICENSES.md, licence files of the packs
  test/            node --test suites, golden hashes (test/golden/)
  test/e2e/        Playwright checks: run.mjs (the built app), engines.mjs (Phaser, PixiJS)
  tools/           build.mjs, build-cli.mjs, package.mjs, make-store-assets.mjs, dev tools
  docs/            ARCHITECTURE.md, CLI.md, IMPORT.md, PRO-README.md, UNTESTED.md
  marketing/       itch.io page text, FAQ, devlog, support replies, pricing notes, SEO notes
  brand/           logo, icons, BRAND.md, brand/tools/build-brand.mjs
  store/           itch.io cover, five screenshots, demo GIF (generated)
  research/        market notes from before the build
  dist/            build output (committed): the two zips for itch.io and dist/pro/
  LICENSE.md       licence of Spritelathe itself (proprietary, source-available to buyers)
  THIRD-PARTY.md   licences of three.js, fflate, jpeg-js; sample and palette credits (generated)
../web/spritelathe/  the deployed site: index.html (landing page), legal.html, site.config.js,
                     assets/ (hero, social card, gallery), app/ (the free build, generated)
```

`docs/ARCHITECTURE.md` describes the data contracts and the pipeline.

## Requirements

Node.js 18 or newer (developed and tested with Node.js 22 on Linux) and `npm install`.
Runtime dependencies: `three`, `fflate`, `jpeg-js`. Development: `esbuild`, and `phaser`
(3), `phaser4` (an alias of Phaser 4) and `pixi.js` for the engine check. The browser checks
use Playwright with Chromium, which must already be installed on the machine; it is not a
dependency of this package.

## Build

Run from `spritelathe/`, in this order:

```bash
node tools/build.mjs       # ../web/spritelathe/app/ (free build)
                           # dist/spritelathe-web-1.0.0.zip (itch.io HTML5 upload)
                           # dist/pro/spritelathe.html (Pro single file)
node tools/build-cli.mjs   # dist/pro/cli/spritelathe.mjs, dist/pro/cli/spritelathe-mcp.mjs, dist/pro/agent/
node tools/package.mjs     # THIRD-PARTY.md, dist/spritelathe-pro-1.0.0.zip, then tests the zip
```

`build-cli.mjs` checks both bundles in an empty folder. `package.mjs` unpacks the zip into
an empty folder, runs the command-line examples of the buyer README there, talks to the MCP
server, opens `spritelathe.html` from `file://` in Chromium with the network blocked,
renders a sheet and compares it byte by byte with the command-line tool's file.
`node tools/package.mjs --verify-source` also runs `npm install` in the zip's `source/`
folder and rebuilds the command-line tool from it (needs the npm registry).

One unit test fails when `dist/pro/cli` is older than `src/cli`, so run `build-cli.mjs`
after every change to the command-line code.

## Test

```bash
node --test                    # unit and integration tests, no browser, no network
node test/e2e/run.mjs          # the built app in Chromium (run tools/build.mjs first)
node test/e2e/engines.mjs      # Phaser 3, Phaser 4 and PixiJS 8 load the exported sheets
```

The two e2e scripts are skipped by `node --test` and are run by hand before a release.
`docs/UNTESTED.md` lists what these tests do not cover.

## Pictures

```bash
node tools/make-store-assets.mjs            # everything below
node tools/make-store-assets.mjs --renders  # hero, social card, gallery, cover, demo GIF
node tools/make-store-assets.mjs --shots    # app screenshots (needs the built app)
```

Writes `../web/spritelathe/assets/hero.png`, `og.png`, `assets/gallery/*.png`,
`store/cover.png`, `store/screenshot-1.png` to `screenshot-5.png` and `store/demo.gif`.
Every sprite in them is rendered by the engine from a CC0 sample model; the screenshots are
taken from the built app. Look at each picture after running it.
`node brand/tools/build-brand.mjs` rebuilds the logo and icons and does not touch these.

## How a release works

1. Set the version in `package.json`, in `TOOL_VERSION` (`src/core/pipeline.js`) and in
   `../web/spritelathe/site.config.js`. The file names of the zips follow `package.json`;
   `WEB_ZIP` in `test/e2e/run.mjs` and the texts in `marketing/` name `1.0.0` literally.
2. Build in the order above.
3. Run the three test commands. Update `docs/UNTESTED.md` if what was tested changed.
4. If the look of the output or the app changed, run `tools/make-store-assets.mjs` and look
   at the pictures.
5. Commit, including `dist/` and `../web/spritelathe/app/`. The site is whatever is in
   `web/spritelathe/` on the published branch.
6. On itch.io upload `dist/spritelathe-web-<version>.zip` (played in the browser) and
   `dist/spritelathe-pro-<version>.zip` (paid download). `marketing/itch-page.md` says what
   to type into every field of the form; `marketing/devlog-launch.md` has the posts.
7. When the itch.io page exists, put its address into `itchUrl` in
   `../web/spritelathe/site.config.js` and build again: the "Get Pro" buttons of the landing
   page and the app turn into links, and the buyer README names the page.

## Status

Honest state of 1.0.0 on 2026-12-04. Details in `docs/UNTESTED.md`.

Works and is tested (Chromium and Node.js 22 on Linux only):

- Engine, app, command-line tool and MCP server: 260 `node --test` tests and 20 browser
  tests of the built app.
- The app and the command-line tool wrote byte-identical files in three compared jobs, and
  again in the package test.
- The Aseprite-style JSON loads in Phaser 3.90.0, Phaser 4.2.1 and PixiJS 8.23.0 (frames,
  animations, drawn pixels). Phaser needs `load.atlas`; `createFromAseprite` does not work
  with it, and PixiJS needs the "hash" form.
- The Pro zip works from a clean folder, offline.

Not tested:

- Firefox, Safari, real phones, Windows, macOS, Node.js versions other than 22.
- A real MCP client, a real itch.io page and embed, and whether itch.io accepts a priced
  file on a donation-mode HTML5 page (`marketing/itch-page.md` has plans A, B and C).
- Binary FBX and Mixamo exports. GLB is the only format tested with real models.
- Godot, Unity, GameMaker and every engine other than Phaser and PixiJS.
- Models above about 10 000 triangles and very large jobs. Rendering runs on the main
  thread; a big job makes the page slow to respond.

Open before launch, for the owner: the `[VERIFY]` items in `marketing/` (itch.io form
labels, tax), the owner's name in `LICENSE.md`, the address fields in
`../web/spritelathe/legal.html`, the name check in `brand/BRAND.md`.

## Licence

Spritelathe is proprietary: see `LICENSE.md`. Buyers may use it commercially and may read
and change the source for their own use; they may not redistribute it. Third-party parts
keep their own licences: see `THIRD-PARTY.md`.
