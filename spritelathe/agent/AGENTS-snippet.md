## Sprites from 3D models (Spritelathe)

Use Spritelathe to turn 3D models (.glb, .gltf, .fbx, .obj) into pixel-art sprite sheets.
It is a single Node script (Node 18+), deterministic, no GPU and no network:
`node /path/to/spritelathe.mjs` (written `spritelathe` below). If the `spritelathe` MCP
server is configured, use its tools instead: `inspect_model`, `render_sprites`,
`list_presets`, `describe_options`.

1. Inspect first; clip and mesh names differ per model:
   `spritelathe info model.glb` (add `--json` to parse it)
2. Render only what is needed:
   `spritelathe render model.glb --clips Walking_A --camera topdown30 --directions 8 --size 64 --out sprites/model --contact --json`
3. Look at `sprites/model/model.contact.png` (enlarged, labelled preview; `render_sprites`
   returns the same picture) and check: nothing touches a cell edge, the sprite is readable,
   the first row faces the viewer, poses change along each row. Adjust and re-render.

Recipes:

- 8-direction top-down walk cycle: `--camera topdown30 --directions 8 --clips <walk clip>`
- side-view platformer: `--camera side --directions 1 --set camera.startAngle=270` (faces right)
- isometric building or prop: `--preset isoprop --size 96` (keep its 4 directions)
- looks: `--preset clean | soft16 | bold | flat | gameboy | pico8 | gritty | retro8 | mono`
- palette: `--palette <id or .hex/.gpl/.pal/.png file>` or `--colors <n>` for an automatic one
- leave meshes out: `--hide Sword,Cape`; a whole folder: `spritelathe batch models/ --out sprites/`
- anything else: `--set group.key=value`; `spritelathe options` lists every option,
  `spritelathe presets` and `spritelathe palettes` list the ids

Rules: directions are 1, 4, 8, 16 or 32. Put `--preset` before `--palette` / `--set`
(a preset resets the look). Sheet rows are directions (S, SW, W, NW, N, NE, E, SE for 8;
S = facing the viewer), columns are frames, cells are uniform (`--size`). Output per job:
`<name>.png`, `<name>.json`, `<name>.aseprite.json` (Phaser / PixiJS), `<name>.gif`.
Exit codes: 0 ok, 1 job failed, 2 wrong usage; error messages suggest the closest valid name.
