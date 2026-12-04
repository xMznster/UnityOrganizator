## Use the sheet in your engine

Every sheet is a uniform grid: all cells have the frame size, one row per direction, one
column per frame. Rows start with the model facing the viewer and turn clockwise: S, SW, W,
NW, N, NE, E, SE for 8 directions. A model without animation is one row with one frame per
direction. Several clips in one sheet sit side by side in the same rows. The numbers you
need are in `<name>.json`:

| Field | Meaning |
|---|---|
| `frame.width`, `frame.height` | size of one cell in pixels |
| `sheets[0].columns`, `sheets[0].rows` | cells per row, number of rows |
| `sheets[0].image`, `.width`, `.height` | the PNG and its size |
| `directions[]` | `index`, `name` (S, SW, ...) and camera `yaw` of every row |
| `clips[]` | `name`, `frameCount`, `fps`, `loop`, and `ranges` with the first and last frame index per direction |
| `frames[]` | every cell: `name`, `clip`, `direction`, `frame`, `x`, `y`, `w`, `h` |
| `layout.padding`, `layout.margin` | spacing between cells and around the sheet (0 unless you set them) |
| `trim` | offset of the cells inside the untrimmed frame when `sheet.trim` is on, otherwise `null` |

In every engine: switch texture filtering to nearest / point and turn texture compression
off, or the pixels blur.

What was tested: the Phaser and PixiJS code below runs in an automated check (Phaser 3.90.0,
Phaser 4.2.1, PixiJS 8.23.0). The Godot, Unity and GameMaker steps were not run in those
engines by us. If a step does not match your engine version, slice the PNG by cell size in
whatever way your engine offers; nothing else is needed.

### Phaser 3 and 4

Grid only (works with the free app too). Example: 64 x 64 cells, 9 frames per direction, 8 fps.

```js
// game config: { pixelArt: true }
this.load.spritesheet('knight', 'knight.png', { frameWidth: 64, frameHeight: 64 });

// frames are numbered row by row: row r starts at r * columns
this.anims.create({
  key: 'walk-S',
  frames: this.anims.generateFrameNumbers('knight', { start: 0 * 9, end: 0 * 9 + 8 }),
  frameRate: 8, repeat: -1
});
this.add.sprite(100, 100, 'knight').play('walk-S');
```

With the Aseprite-style JSON (Pro), load sheet and JSON as an atlas. Frames are named
`<clip>_<direction>_<two-digit frame>`, for example `Walking_A_SW_03`:

```js
this.load.atlas('knight', 'knight.png', 'knight.aseprite.json');

this.anims.create({
  key: 'Walking_A_SW',
  frames: this.anims.generateFrameNames('knight', { prefix: 'Walking_A_SW_', start: 0, end: 8, zeroPad: 2 }),
  frameRate: 8, repeat: -1
});
```

Both forms of the JSON ("hash", the default, and "array") load with `load.atlas`. Do not use
`load.aseprite` with `anims.createFromAseprite`: that function expects frames named by
number and creates no animations from this file. `meta.frameTags` lists one tag per clip and
direction (`Walking_A_SW`) with its first and last frame, if you want to create the
animations in a loop.

### PixiJS 8

Needs the Aseprite-style JSON in the "hash" form (the default). PixiJS finds the PNG through
`meta.image`, so keep both files in one folder.

```js
const sheet = await PIXI.Assets.load('knight.aseprite.json');
sheet.textureSource.scaleMode = 'nearest';

const sprite = new PIXI.AnimatedSprite(sheet.animations['Walking_A_SW']);
sprite.animationSpeed = 8 / 60;   // clip fps / ticker fps
sprite.play();
app.stage.addChild(sprite);

// a single frame
const still = new PIXI.Sprite(sheet.textures['Walking_A_S_00']);
```

PixiJS does not read the "array" form.

### Godot 4 (not run by us)

1. Copy the PNG into the project. In Project Settings > Rendering > Textures set Default
   Texture Filter to Nearest.
2. Add an AnimatedSprite2D, create a SpriteFrames resource and open it.
3. Choose "Add frames from sprite sheet", set Horizontal to the number of columns and
   Vertical to the number of rows, then select the frames of one row for each animation.
4. Set the animation speed to the clip's `fps`.

### Unity (not run by us)

1. Select the PNG. Texture Type: Sprite (2D and UI). Sprite Mode: Multiple. Filter Mode:
   Point (no filter). Compression: None.
2. Open the Sprite Editor, Slice > Type: Grid By Cell Size, Pixel Size = the frame size,
   then Slice and Apply.
3. Select the frames of one row and drag them into the scene to create an animation clip.
   Set its sample rate to the clip's `fps`.

### GameMaker (not run by us)

1. Create a sprite, click Edit Image, then Image > Import Strip Image and choose the PNG.
2. Set Frame Width and Frame Height to the frame size, Frames per Row to the number of
   columns and Number of Frames to the frames of one direction. Use the vertical cell
   offset to pick the row.
3. Set the sprite speed to the clip's `fps`. Repeat for each direction. Or set
   `sheet.layout` to `strip` (one long row), or export the frames as a ZIP
   (`export.framesZip`) and drag the frames of one direction into a sprite.

### Other engines

Slice by cell size. For a hand-written importer, `frames[]` in `<name>.json` gives every
rectangle, and `clips[].ranges` gives the first and last index into `frames[]` for every
clip and direction.
