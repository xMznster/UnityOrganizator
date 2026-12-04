# Optional posts

**Everything in this file is optional.** The itch.io page works without any of it. Nothing here has to be posted.

These texts would appear under your own name or account. Whether you post them, where, and when is your decision alone. If you post, read the rules of the place first; many communities limit self-promotion, and some ask you to say when a tool was built with AI assistance. All three texts already say so.

Rules that keep it from being spam:

- Post each text once, in one place. Do not cross-post the same text to many subreddits.
- Only post where you would also read and answer replies.
- Replace `LINK` with your itch.io page address. Do not use link shorteners.
- Do not ask for upvotes, ratings or shares.

---

## 1. Subreddit post ("I made a tool")

Fits communities that allow tool announcements. Check the sidebar rules of the subreddit first. [VERIFY] the rules of the subreddit you choose; none were checked for this file.

Title:

```
I made a tool that renders 3D models as pixel-art sprite sheets (free in the browser)
```

Body:

```
I can't draw a character in eight directions, but I can find a CC0 3D model. So I built Spritelathe.

You drop in a GLB, glTF, FBX or OBJ file, pick a camera (side, top-down, isometric, top) and 1 to 8 directions, choose a palette and outline, and export a PNG sheet on a uniform grid with a JSON file. It works with any engine that can slice a grid.

Some details:

- It runs in the browser. Nothing is uploaded, no account.
- The renderer is CPU-only JavaScript with no random numbers, so the same settings give the same pixels each time.
- No generative AI inside the tool. It only renders your model. The code itself was written with AI assistance, which I want to be open about.

The browser version is free (frames up to 96 px, up to 8 directions). There is a paid offline version with larger frames, more directions, normal maps and a CLI.

LINK

I'm one person doing this as a hobby. So far it is tested in Chromium-based browsers only. If a model fails to load, tell me the format and where it came from, and I'll look at it.
```

---

## 2. Mastodon or Bluesky post

Under 300 characters, so it fits both.

```
I made Spritelathe: it renders 3D models (GLB, FBX, OBJ) as pixel-art sprite sheets in 1 to 32 directions. Runs in the browser, nothing uploaded. No generative AI inside; the code was written with AI help. Free version on itch.io: LINK
#gamedev #pixelart
```

Attach one image: `store/screenshot-2.png`. Add alt text: `The Spritelathe app showing a pixel-art knight from eight directions, rendered from a 3D model.`

---

## 3. Engine forum post

For a "tools" or "resources" section of an engine forum, if the forum has one and allows it. [VERIFY] the forum's rules. Change the engine name and keep the import steps for that engine only; they are in `support-replies.md`.

Title:

```
Spritelathe: turn 3D models into sprite sheets for ENGINE (browser tool)
```

Body:

```
Hello,

I made a small tool that may be useful for 2D projects in ENGINE. Spritelathe renders a 3D model as a pixel-art sprite sheet: 1, 4 or 8 directions, side, top-down or isometric view, with palettes and 1 px outlines.

The output is a PNG on a uniform grid, one row per direction, one column per frame, plus a JSON file with the frame size. Importing into ENGINE:

PASTE THE STEPS FOR THIS ENGINE FROM support-replies.md

The tool runs in the browser and does not upload your model. The browser version is free. A paid offline version adds larger frames, 16 and 32 directions, normal and depth maps and a command-line tool.

For transparency: there is no generative AI in the tool, it only renders the model you give it. The source code was written with AI assistance.

LINK

If the import steps above are wrong for the current ENGINE version, please correct me and I will update them.
```
