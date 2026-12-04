# Paste-ready support replies

Ten replies for the messages most likely to arrive in the itch.io comments. Copy the text in the code block, change what is in CAPITALS, post.

Assumed in several replies and to be checked once against a real export: the sheet has one row per direction and one column per frame, and the JSON names frame width and height. [VERIFY] The JSON field names quoted below (`frameWidth`, `frameHeight`) are placeholders. [VERIFY] Replace them with the real names from an exported file.

---

## 1. "My FBX does not load" / "The model is invisible or broken"

```
Thanks for reporting this. FBX is the least predictable of the four formats, because every exporter writes it differently. Three things to try, in this order:

1. If the file came from Mixamo, download it again with "Format: FBX Binary" and "With Skin" for the character. Animations can be "Without Skin".
2. If you have Blender: File > Import > FBX, then File > Export > glTF 2.0 with format "glTF Binary (.glb)". Load the GLB in Spritelathe. GLB is the most reliable format.
3. Very old FBX files (ASCII, or FBX versions before 7.x) often fail to load. Step 2 fixes those too.

If it still fails, please tell me: where the file is from, which program exported it, your browser, and the error text if one is shown. If the model is free to share, a link helps a lot.
```

## 2. "The colours look washed out / too dark / different from Blender"

```
That is usually one of three things:

1. Palette. If a palette is selected, every colour is mapped to the nearest palette colour. Set the palette to "none" to see the model's own colours, then pick a palette that fits.
2. Light and bands. Cel bands split the shading into a few steps. Fewer bands look flatter. Try a different band count and raise contrast or saturation under the colour adjustments.
3. The model itself. Some models store colour in ways that look different outside the program they were made in, for example very shiny or metallic materials. Lowering "metallic" in the 3D program and exporting again as GLB helps.

If the sheet looks right in Spritelathe but washed out or blurry in your engine, the engine is filtering or compressing the texture. Set the texture filter to "Nearest" or "Point" and turn compression off.

If none of this helps, please post a screenshot of the preview and name the palette you used.
```

[VERIFY] the option names "none", band count, contrast and saturation match the app's labels.

## 3. "How do I import the sheet into Godot?"

```
For Godot 4:

1. Copy the PNG into your project folder.
2. Project > Project Settings > Rendering > Textures > Default Texture Filter: set to "Nearest". This keeps pixels sharp.
3. Add an AnimatedSprite2D node. In the Inspector, under Animation > Sprite Frames, choose "New SpriteFrames" and click it to open the SpriteFrames panel.
4. In the panel, click the grid icon "Add frames from sprite sheet" and pick the PNG.
5. Set Horizontal to the number of columns (frames per direction) and Vertical to the number of rows (directions). Both numbers are in the JSON file that came with the sheet.
6. Click the frames of one row in order, then "Add Frames". That is one direction.
7. Make a new animation for each other row, for example "walk_down", "walk_left", and repeat step 6.
8. Set the FPS of each animation to the frame rate you used in Spritelathe.

In Godot 3 the node is called AnimatedSprite and the filter is turned off per texture in the Import tab ("Filter" off, then "Reimport").
```

## 4. "How do I import the sheet into Unity?"

```
For Unity with the 2D Sprite package installed (Window > Package Manager > Unity Registry > 2D Sprite):

1. Copy the PNG into the Assets folder and select it.
2. In the Inspector set: Texture Type "Sprite (2D and UI)", Sprite Mode "Multiple", Filter Mode "Point (no filter)", Compression "None". Set Pixels Per Unit to your game's value, for example the frame height.
3. Click Apply, then "Sprite Editor".
4. In the Sprite Editor: Slice > Type "Grid By Cell Size". Enter the frame width and height from the JSON file. Click Slice, then Apply.
5. In the Project window, open the arrow next to the PNG. The frames are numbered row by row. One row is one direction.
6. Select the frames of one row and drag them into the Scene. Unity asks where to save the animation clip and creates it with an Animator.
7. Open Window > Animation > Animation and set the sample rate of the clip to the frame rate you used in Spritelathe.

Repeat steps 6 and 7 for the other directions.
```

## 5. "How do I import the sheet into GameMaker?"

```
For current GameMaker versions:

1. Asset Browser > right-click Sprites > Create > Sprite.
2. In the sprite window click "Edit Image".
3. In the image editor menu: Image > Import Strip Image, and pick the PNG.
4. Enter the values from the JSON file: Frame Width and Frame Height, Frames per Row = number of columns, Number of Frames = the frames of the direction you want. Use the cell offset fields to start at the row of that direction (Vertical Cell Offset 0 is the first row, 1 the second, and so on).
5. Click Convert. Close the image editor.
6. Set the sprite's speed (Fps) to the frame rate you used in Spritelathe.
7. Repeat for the other directions, one sprite per direction, for example spr_knight_walk_down.

To keep pixels sharp: Game Options > your target platform > Graphics > turn off "Interpolate colours between pixels".

Tip for Pro: export the frames as ZIP. Then you can drag the frames of one direction straight into a sprite.
```

## 6. "How do I use the sheet in Phaser?"

```
For Phaser 3. The numbers come from the JSON file next to the sheet. This example assumes 64x64 frames and 8 frames per direction.

In the game config, add:  pixelArt: true

In preload():
  this.load.spritesheet('knight', 'knight.png', { frameWidth: 64, frameHeight: 64 });

In create():
  // Row 0 = first direction: frames 0 to 7. Row 1 = frames 8 to 15, and so on.
  this.anims.create({
    key: 'walk_dir0',
    frames: this.anims.generateFrameNumbers('knight', { start: 0, end: 7 }),
    frameRate: 12,
    repeat: -1
  });
  this.add.sprite(100, 100, 'knight').play('walk_dir0');

The first frame of row r is r multiplied by the number of columns.

With Pro you can export Aseprite-style JSON and load both files as an atlas instead:
  this.load.atlas('knight', 'knight.png', 'knight.json');
Then use the frame names from the JSON file.

PixiJS reads the same Aseprite-style JSON:
  const sheet = await PIXI.Assets.load('knight.json');
```

[VERIFY] the Aseprite-style export loads with `load.atlas` in Phaser and `Assets.load` in PixiJS; test once with a real export.

## 7. "I want a refund"

```
No problem. itch.io handles all payments for this page, so I cannot send money back myself. Please write to itch.io support at https://itch.io/support and include the e-mail address you used for the purchase. If they ask me to confirm, I will.

If something did not work, I would like to know what it was, so I can fix it. But you do not need to give a reason.
```

[VERIFY] itch.io's creator docs that were read for this kit do not describe the refund process. This reply only says what is certain: itch.io holds the payment and has a support contact.

## 8. "I paid but I cannot find my download"

```
Your purchase is stored by itch.io and tied to your e-mail address.

1. Search your inbox and spam folder for a mail from support@itch.io. It has a link to your download page.
2. If you were logged in to itch.io when you bought, open your library on itch.io. Spritelathe is listed there.
3. If you cannot find the mail, open https://itch.io/docs/buying/already-bought , enter your e-mail address and use "Resend my download links".
4. If that does not work, itch.io support can find the purchase: https://itch.io/support

I cannot see your e-mail address or send files myself, so these steps are the fastest way.
```

## 9. "Can I use the sprites in a commercial game? Do I have to credit you?"

```
Yes, you can use everything you make with Spritelathe in commercial projects, with the free version and with Pro. You do not have to credit Spritelathe.

One thing to check: the 3D model you rendered has its own licence, and that licence still applies to the sprites. CC0 models are free for any use. Models from stores or from Mixamo have their own terms.

What the licence does not allow is sharing or reselling Spritelathe itself, or publishing changed versions of it. The full text is in LICENSE.md in the download.
```

## 10. "It is slow" / "The page freezes while exporting"

```
Spritelathe renders on the CPU, not on the graphics card. That is what makes the output identical on every machine, but it costs time. Render time grows with frame size, number of directions, number of frames and the detail of the model.

To make it faster:

1. Use the frame size you need in the game. 64 px renders about four times faster than 128 px.
2. Start with 4 or 8 directions and one clip. Raise the numbers when the look is right.
3. Lower the frame rate. Pixel-art animations often look right at 8 to 12 frames per second.
4. Use a low-poly model. A model with hundreds of thousands of triangles gains nothing at 64 px.

If the export never finishes, please tell me the model's file size, the settings and your browser.
```

---

## Short extra lines

Use when a comment needs only one sentence.

- Feature request: `Thanks, that is a reasonable request. I have noted it. I cannot promise a date, because I work on this alone.`
- Bug confirmed: `Confirmed, I can reproduce it. I will post in the devlog when it is fixed.`
- Question already in the FAQ: `Short answer: ANSWER. There is more on this in the FAQ on the page.`
