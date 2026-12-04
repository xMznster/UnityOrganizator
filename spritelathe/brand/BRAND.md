# Spritelathe brand

Short reference for anyone who writes copy, draws a screenshot or styles a page for Spritelathe.

## Name

**Spritelathe**. One word, capital S only. Not "SpriteLathe", not "Sprite Lathe".
In the wordmark it is all lower case: `spritelathe`.

Why this name:

- A lathe is a machine tool. It turns a workpiece and cuts it into shape. Spritelathe turns a
  3D model (1, 4, 8, 16 or 32 directions) and cuts sprites from it. The picture and the
  product do the same thing.
- A lathe is exact and repeatable. The same setup gives the same part. That matches the
  deterministic renderer: the same settings give the same pixels on every machine.
- A machine tool is not an art generator. The name says "tool for your own material", which
  fits a product with no generative AI inside.
- "Sprite" comes first, so the name says what you get before it says how.

One-line description, used everywhere: **Turn 3D models into pixel-art sprite sheets.**

[VERIFY] Before launch, check that the name is free: itch.io project URL, GitHub, npm package
name, and a trademark search (EUIPO, USPTO) in software classes.

## Logo

The mark is a 16 x 16 pixel drawing: an amber block (the workpiece) on a dark turntable.
Pixels fly off its upper right side. Everything sits on one pixel grid.

| File | Use |
|---|---|
| `logo/lockup.svg` | Mark + wordmark for dark backgrounds. The default. |
| `logo/lockup-on-light.svg` | Mark + wordmark for light backgrounds. |
| `logo/mark.svg`, `logo/mark-on-light.svg` | Mark alone, when space is square or small. |
| `logo/mark-mono.svg` | One colour (`currentColor`). For stamps, print, watermarks. |
| `logo/wordmark.svg`, `logo/wordmark-on-light.svg` | Text alone. Only where the mark is already visible nearby. |
| `icon/favicon.svg`, `icon/favicon-32.png` | Browser tab. |
| `icon/app-icon.svg`, `icon/app-icon-512.png` | App icon with rounded tile. |
| `icon/maskable-icon.svg`, `icon/maskable-icon-512.png` | PWA maskable icon (full bleed, safe zone kept). |
| `icon/apple-touch-icon.svg`, `icon/apple-touch-icon-180.png` | iOS home screen. |

Rules:

- Scale by whole numbers of the pixel grid: the lockup is 77 x 16 cells, so 154 x 32,
  231 x 48, 308 x 64. Never a size that gives half pixels. Keep `shape-rendering="crispEdges"`;
  for PNG copies use nearest-neighbour scaling.
- Smallest sizes: mark 16 px, lockup 16 px high (77 px wide).
- Clear space: 2 grid cells on every side (4 px at 32 px height).
- Dark version on backgrounds darker than `#3D4655`, light version on anything lighter.
  On photos or busy art, put the logo on a `#14181F` tile first.
- Do not recolour, rotate, outline, add shadows or glows, stretch, or redraw with smooth curves.
  Do not set the name in another font next to the mark.
- In the wordmark, "sprite" is bone white and "lathe" is amber. Do not swap them.

All files are generated. To change the logo, edit the pixel maps in `tools/build-brand.mjs`
and run `node brand/tools/build-brand.mjs` from `spritelathe/`. It does not touch the hero,
social card and gallery images of the landing page: those are real renders written by
`node tools/make-store-assets.mjs`.

## Colours

Dark only. One accent. The CSS tokens live in `src/app/theme.css` (`--sl-*`); the landing
page uses a copy at `web/spritelathe/css/theme.css`.

### Core

| Name | Hex | Token | Use |
|---|---|---|---|
| Ink | `#0D0F13` | `--sl-bg` | Page background |
| Sunken | `#090B0E` | `--sl-bg-sunken` | Inputs, code blocks, footer |
| Tile | `#14181F` | `--sl-surface` | Panels, cards, icon tile |
| Surface 2 | `#1B2029` | `--sl-surface-2` | Raised rows, hover |
| Surface 3 | `#242A35` | `--sl-surface-3` | Default buttons |
| Border | `#2B323E` | `--sl-border` | Hairlines |
| Border strong | `#3D4655` | `--sl-border-strong` | Control outlines, grid lines |
| Text | `#ECEAE4` | `--sl-text` | Body text, headings |
| Text 2 | `#A9B0BD` | `--sl-text-2` | Secondary text |
| Text 3 | `#8A93A3` | `--sl-text-3` | Hints, captions |
| Bone | `#F4EFE4` | (logo only) | "sprite" in the wordmark, turntable rim |

### Accent: Spark amber

| Name | Hex | Token | Use |
|---|---|---|---|
| Amber | `#FFB238` | `--sl-accent` | Primary buttons, links, "lathe" in the wordmark |
| Amber hover | `#FFC764` | `--sl-accent-hover` | Hover state, edge highlight in the mark |
| Amber light | `#FFD98A` | (logo only) | Top face of the workpiece |
| Amber pale | `#FFEFC4` | (logo only) | Top edge highlight |
| Amber dark | `#B8700F` | `--sl-accent-press` | Shaded face, button ledge, amber on light backgrounds |
| Amber ink | `#1B1204` | `--sl-accent-ink` | Text on amber |

### Support

Only for focus rings and states. Never as decoration.

| Name | Hex | Token |
|---|---|---|
| Coolant blue | `#5CC8FF` | `--sl-focus`, `--sl-info` |
| OK green | `#6BD98C` | `--sl-ok` |
| Warning yellow | `#FFD84D` | `--sl-warn` |
| Danger red | `#FF6B5E` | `--sl-danger` |
| Steel | `#8792A6` / `#A7B0C0` | (illustrations only) |
| Plate | `#2C3442` | (turntable in the mark) |
| Checker | `#1D222B` / `#252B36` | `--sl-checker-a`, `--sl-checker-b` |

Contrast on Ink `#0D0F13`: Text about 15.8:1, Text 2 about 8.6:1, Text 3 about 6.0:1,
Amber about 10.6:1. Amber ink on Amber is about 10:1. All pass WCAG AA for body text.
Amber is the only saturated colour on a screen. If two things are amber, one of them is wrong.

## Type

- System fonts only. Nothing is loaded from a network. UI: `system-ui` stack. Numbers, labels,
  code: `ui-monospace` stack. See `--sl-font` and `--sl-font-mono`.
- Small labels: monospace, upper case, 0.08 to 0.1 em letter spacing, 12 px.
- The pixel font in `tools/pixelfont.mjs` is for the wordmark and for text inside images.
  Do not use it for running text.

## Shape

- Corners are nearly square: 2 px on controls, 4 px on cards, 8 px on large images.
- Depth is a hard 2 or 3 px ledge under a button, not a soft shadow or glow.
- No gradients except the pixel dither strip (`assets/ui/dither-fade.svg`).
- Sprites are always shown at whole-number zoom with `image-rendering: pixelated`
  (class `sl-pixelated`), on the checkerboard (`sl-checker`) when they have transparency.

## Voice

Plain, specific English. Written for a developer in the middle of a task.

- Short sentences. One fact per sentence.
- Say what it does, in numbers where there are numbers: "frames up to 96 px",
  "1, 4 or 8 directions", "one-time USD 9".
- No hype words: not "revolutionary", "magic", "blazing", "seamless", "effortless", "unleash".
- No exclamation marks. No emoji.
- No made-up proof: no testimonials, user counts, "trusted by", ratings or countdowns
  unless they are real and can be linked.
- Say limits out loud. "The CPU renderer is slower than a GPU for huge scenes."
- Not AI art. Say so directly when it comes up: "No generative AI. Sprites are rendered from
  your own model."
- British spelling in product copy: colour, licence (noun), centre.
- Use the same words every time:

| Write | Not |
|---|---|
| sprite sheet | spritesheet, atlas (unless you mean a packed atlas) |
| directions | angles, rotations, views |
| clip | animation track, take |
| frame size | resolution |
| cel bands | toon steps |
| the free app / Pro | Lite, Basic, Premium, Plus |
| nothing is uploaded | 100% private, secure |
| one-time USD 9 | only $9!, lifetime deal |

Buttons name the action: "Open the free app", "Get Pro on itch.io", "Export sheet".
Error messages say what happened and what to do next: "This FBX has no mesh. Load the
character file first, then add this file as an animation."

German texts (Impressum, Datenschutz) use "du" and the same plain style.
