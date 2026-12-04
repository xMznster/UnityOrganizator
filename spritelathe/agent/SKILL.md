---
name: spritelathe
description: Turn 3D models (.glb, .gltf, .fbx, .obj) into pixel-art sprite sheets with Spritelathe - directional walk cycles, isometric props and buildings, turntables, palette-limited sprites, plus JSON metadata for Phaser, PixiJS and other engines. Use when the user asks to bake, render or convert a 3D model or animation into sprites, a sprite sheet, a spritesheet atlas or pixel art, or to batch-convert a folder of models.
---

# Spritelathe: 3D model to pixel-art sprite sheet

Spritelathe renders a model from N directions x animation frames with a deterministic
CPU renderer (same input and settings = same bytes, no GPU, no network). There are two
ways to drive it; prefer the MCP tools when the `spritelathe` MCP server is connected,
otherwise run the CLI with Bash.

- MCP tools: `inspect_model`, `render_sprites`, `list_presets`, `describe_options`
- CLI: `node /path/to/spritelathe.mjs <command>` (Node 18+; written `spritelathe` below)

## Workflow

1. **Inspect first.** Clip and mesh names differ per model; never guess them.
   `spritelathe info model.glb` (or `inspect_model`) lists clips with durations, meshes,
   triangle counts and bounds.
2. **Render** with the smallest job that answers the request (one or two clips, not all).
3. **Look at the result.** With MCP, `render_sprites` returns a contact sheet image.
   With the CLI, add `--contact` and open `<out>/<name>.contact.png` with the Read tool.
   Never open the raw sheet to judge it: it is tiny. The contact sheet is enlarged and labelled.
4. **Adjust and re-render** (same `--out` overwrites), then tell the user which files were written.

## Commands

```bash
spritelathe info knight.glb                       # clips, meshes, counts, bounds (--json)
spritelathe render knight.glb --clips Walking_A --camera topdown30 --directions 8 --size 64 --out sprites/knight --contact
spritelathe batch models/ --preset soft16 --directions 4 --out sprites/     # one sub-folder per model
spritelathe presets        # style and camera presets
spritelathe palettes       # built-in palettes
spritelathe options [group]  # every option: type, default, range, help
spritelathe schema         # JSON Schema of the config file
```

Render flags: `--out <dir>`, `--preset <style>`, `--camera <view>`, `--size <n|WxH>`,
`--directions <1|4|8|16|32>`, `--clips <a,b>`, `--fps <n>`, `--palette <id|file>`,
`--colors <n>`, `--hide <mesh,mesh>`, `--name <base>`, `--config <file.json>`,
`--set group.key=value` (any option, repeatable), `--contact`, `--json`, `--quiet`.
Later flags override earlier ones and the config file. Add `--json` when you need to
parse the result (files, sheet size, frame count, clips, directions, warnings).

Each job writes `<name>.png` (the sheet: one row per direction, one column per frame,
uniform cells), `<name>.json` (frames, clips, directions, pivot), `<name>.aseprite.json`
(Aseprite-style atlas for Phaser / PixiJS) and `<name>.gif` (preview).

## Picking camera and preset

| The user asks for | Use |
|---|---|
| 8-direction top-down walk cycle (RPG) | `--camera topdown30 --directions 8 --clips <walk clip> --size 64` (`topdown45` for a steeper view) |
| 4-direction RPG character | `--camera topdown30 --directions 4` (rows S, W, N, E) |
| Side-view / platformer character | `--camera side --directions 1 --set camera.startAngle=270` (faces right; mirror in the engine for left) |
| Isometric building or prop | `--preset isoprop --size 96` (2:1 isometric, 4 corner views, ground shadow). Keep 4 directions: with 8, every second view is face-on, not isometric |
| Isometric character | `--camera isometric30 --directions 4` or `8`, plus a style preset |
| Vehicle or turret, smooth rotation | `--directions 16` or `32` |
| Item icon | `--directions 1 --camera topdown30 --size 32` |
| Game Boy / PICO-8 / 1-bit look | `--preset gameboy`, `--preset pico8`, `--preset mono` |
| 16-bit console look | `--preset soft16` |
| Strong outline for busy backgrounds | `--preset bold` |
| A specific palette | `--palette <id>` (see `palettes`) or `--palette file.hex` (.hex, .gpl, .pal, palette .png) |
| Fewer colours | `--colors 8` |
| Without the weapon / cape | `--hide <mesh names from info>` |
| Fewer / more frames | `--fps 6` or `--set animation.frameCount=4` (exact frames per clip) |
| Normal or depth maps | `--set render.normalMap=true`, `--set render.depthMap=true` |
| One sheet per clip, single frames | `--set sheet.perClip=true`, `--set export.framesZip=true` |

Direction order (sheet rows, top to bottom) with 8 directions: S, SW, W, NW, N, NE, E, SE.
S means the model faces the viewer. Models without animation are rendered as a turntable:
one frame per direction in a single row. Typical sizes: 32 (small), 48, 64 (default), 96-128 (large).

Style presets reset the look (light, outline, colour, palette, shadow), so put `--preset`
first and fine-tune after it with `--set` / `--palette` / `--colors`.

## Checking the contact sheet

Read the image and check:

- **Clipping:** no sprite touches the edge of its shaded cell. If it does, lower `--set frame.zoom=0.9` or raise `--size`.
- **Too small / too much empty space:** raise `frame.zoom` (above 1 may cut long weapons) or hide the mesh that inflates the bounds.
- **Readability:** silhouette and face readable at this size? Try a larger `--size`, `--preset bold`, or fewer colours.
- **Directions:** the first row / cell (S) faces the viewer; rows turn as labelled.
- **Animation:** poses change from column to column; a walk stays in place (`animation.lockRoot`, on by default).
- **Colours:** fixed palettes shift hues (grey steel turns lavender in PICO-8). If that is wrong, use an automatic palette (`--colors 16`) or another preset.

The contact sheet thins out long clips and many directions; its caption says what is shown.
The sheet on disk always has every frame.

## Common mistakes

- Guessing clip names. `Walk` is not `Walking_A`; run `info` first. Errors suggest the closest name.
- Rendering every clip of a character when one was asked for (slow, huge sheet). Pass `--clips`.
- `--directions 6` or other counts: only 1, 4, 8, 16, 32 exist.
- Inventing flags such as `--frame-size`: it is `--size`. Anything without a named flag is `--set group.key=value`; `options` lists them all.
- Putting `--preset` after `--palette` / `--set light...`: the preset resets those. Preset first.
- `--colors` switches to an automatic palette; do not combine it with `--palette` expecting both.
- Expecting engine project files: Spritelathe writes PNG + JSON. Uniform cells import everywhere with "slice by cell size" (cell = frame size; rows = directions).
- Relative paths: the CLI resolves them against the shell's directory, the MCP server against the directory it was started in. Use absolute paths when unsure.
- Exit codes: 0 ok, 1 the job failed (missing or unreadable file, a batch model failed), 2 wrong usage (unknown flag, option, preset, clip; invalid config).

## Config files

For repeatable builds put the settings in a JSON file (partial is fine) and pass `--config`:

```json
{
  "version": 1,
  "frame": { "width": 64, "height": 64 },
  "camera": { "preset": "topdown30", "directions": 8 },
  "animation": { "clips": ["Idle", "Walking_A"], "fps": 8 },
  "palette": { "mode": "preset", "preset": "endesga-32" },
  "export": { "gif": false }
}
```

With MCP, the same object goes into the `config` argument of `render_sprites`.
