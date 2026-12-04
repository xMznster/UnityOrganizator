# Devlog posts

Where: itch.io > Dashboard > Spritelathe > Edit > Devlog > "New post". Paste title and body. Post type for the launch: "Major update or launch". [VERIFY] the post type label on the form.

The launch post has no open `[VERIFY]` items. The two later drafts are templates: their `[VERIFY]` fields are blanks for you to fill in when that release exists.

---

## Launch post

Title:

```
Spritelathe 1.0: 3D models to pixel-art sprite sheets
```

Body:

```
Spritelathe 1.0 is out.

It turns a 3D model into a pixel-art sprite sheet. I built it because drawing a character in eight directions takes me much longer than finding a usable 3D model, for example from a CC0 pack.

What 1.0 does:

- Loads GLB, glTF, FBX and OBJ. Animations can come from separate files.
- Camera presets: side, top-down, isometric, top. 1 to 32 directions.
- Style: cel bands, 1 px outlines, palettes (PICO-8, Game Boy and others, or your own), ordered dithering, ground shadow.
- Exports a uniform-grid PNG sheet with JSON, plus a GIF preview.

How it is built:

- It runs in the browser. Models are not uploaded. There is no account.
- The renderer is plain JavaScript on the CPU. The same settings give the same pixels each time; in my tests Chrome and the command-line tool wrote identical files.
- There is no generative AI in the tool. The code was written with AI assistance, and the page is marked accordingly.

The free version runs on this page: frames up to 96 px, up to 8 directions, one clip per export.

Pro is a one-time purchase from USD 9: an offline single-file app, frames up to 512 px, 16 and 32 directions, all clips in one export, batch export, normal and depth maps, a command-line tool and an MCP server.

Known limits: large frames in many directions take time on the CPU, and the page can be slow to respond while a big sheet renders. So far it is tested in Chromium-based browsers on Linux only; reports from Firefox, Safari, Windows and macOS are welcome. GLB is the best-tested format. FBX with separate animation files is supported but was not tested with Mixamo exports.

Bug reports are welcome in the comments. I work on this alone, so replies can take a few days.
```

(About 250 words.)

---

## Later update draft 1: bug-fix release

Title:

```
Spritelathe 1.0.1: fixes
```

Body:

```
Spritelathe 1.0.1 is a bug-fix release.

Fixed:

- [VERIFY: one line per fix, in plain words. Example: "FBX files exported from Blender 4 with embedded textures now load."]
- [VERIFY]

Nothing changes in your settings or exports. The same settings still give the same pixels as in 1.0.0. [VERIFY: remove this sentence if a fix changed the rendered output, and say what changed instead.]

The free version on this page is already updated. Pro owners: download the new zip from this page or from your itch.io library and replace the old folder.

Thank you to everyone who reported problems in the comments.
```

---

## Later update draft 2: feature release

Title:

```
Spritelathe 1.1: [VERIFY: name the one main change]
```

Body:

```
Spritelathe 1.1 is available.

New:

- [VERIFY: feature, one sentence, what it is for.]
- [VERIFY]

Changed:

- [VERIFY, or delete this section.]

The update is free for everyone who bought Pro. Download the new zip from this page or from your itch.io library. The price for new buyers stays at USD 9. [VERIFY: delete this sentence if the price changed.]

If something that worked in 1.0 does not work now, please tell me in the comments and include the model format and your browser.
```
