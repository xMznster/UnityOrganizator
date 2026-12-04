# Landing page images

Every image here is a placeholder drawn by `spritelathe/brand/tools/build-brand.mjs`.
Replace each one with a real Spritelathe render. Keep the file name and the pixel size,
so `index.html` needs no change to its `width` and `height` attributes.

After replacing the six gallery images:

1. Update the `alt` text in `index.html` (remove "Layout of" and "Sample render pending").
2. Delete the `<p class="note">` paragraph at the end of the gallery section.
3. Set `"status": "final"` in `manifest.json`.
4. Run the brand build only with `--no-placeholders`, or it overwrites the real images.

Rules for all images:

- PNG, sRGB, exact pixel size from the table.
- Scale sprites up by whole numbers only (2x, 3x, 4x), nearest neighbour. No blur.
- Background `#14181F`, or the transparency checkerboard `#1D222B` / `#252B36`.
- Real output of the app only. No hand-painted fixes. No AI-generated images.
- Use models you may show publicly (CC0 or your own). Note the source in the commit message.
- No engine logos, no third-party brand names in the picture.

## Gallery (`assets/gallery/`)

| File | Size (px) | What it must show |
|---|---|---|
| `knight-walk-8dir.png` | 960 x 720 | A humanoid character walk cycle as one sheet: 8 rows (directions) by 8 columns (frames), 64 px frames, top-down or isometric camera, 1 px outline. The whole grid is visible. |
| `taxi-isometric-8dir.png` | 960 x 720 | A static vehicle or prop with the isometric camera: 8 directions, one frame each, in a 4 by 2 grid. Shows that non-animated models work. |
| `mage-palettes.png` | 960 x 720 | One frame of one character, six times in a 3 by 2 grid, each with a different palette: PICO-8, Game Boy, DawnBringer 16, Endesga 32, Sweetie 16, auto-reduced. Label each cell with the palette name. |
| `knight-style-steps.png` | 960 x 720 | One frame, four times in a row: flat render, cel bands, cel bands with 1 px outline, palette with ordered dithering. Label each step. |
| `skeleton-normal-depth.png` | 960 x 720 | Three rows of 6 frames with the same grid: colour sheet, normal-map sheet, depth-map sheet. Label the rows. (Pro feature.) |
| `rogue-side-run.png` | 960 x 720 | A side view run cycle: 1 direction, 8 frames in one row, 96 px frames. Platformer use case. |

The names (knight, taxi, mage, skeleton, rogue) describe the planned subject. A different
model is fine if the picture still shows what the table says. Keep the file name anyway.

## Other page images (`assets/`)

| File | Size (px) | What it must show |
|---|---|---|
| `hero.png` | 1200 x 900 | Left: the source 3D model, shaded, clearly 3D. Right: the sprite sheet made from it (8 directions by 6 frames). An arrow between them. Transparent or `#14181F` background. The current picture uses a blocky robot rendered by `brand/tools/minirender.mjs`, not by the app. |
| `og.png` | 1200 x 630 | Social card: logo, the line "Turn 3D models into pixel-art sprite sheets.", a strip of sprites. Keep text inside the middle 1080 x 510 px. No transparency. |

## Icons (`assets/ui/`, `assets/brand/`)

These are final, not placeholders. They are written by the brand build script. Edit the
script, not the SVG files.
