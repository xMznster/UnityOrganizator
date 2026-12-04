# Spritelathe on itch.io: what to type in every field

Work top to bottom. Text in code blocks is meant to be pasted as it is.
`[VERIFY]` marks things nobody could confirm from itch.io's documentation. Everything that depends on the repository (file names, what is in the zips, what was tested) was checked against the 1.0.0 build on 2026-12-04 and is no longer marked. Check each remaining `[VERIFY]` on the real form.

Sources read on 2026-12-04: itch.io creator docs "Getting started", "Pricing", "Payments", "Getting indexed", "Quality guidelines", "HTML5", "Sales", "Access control", and the buyer page "How to access your purchase". The docs do not list every form label. Where a label below comes from memory of the form and not from the docs, it is marked.

Before you start, in this order:

1. Create the itch.io account and confirm the e-mail address.
2. Dashboard > "Create new project". New pages start as Draft, so nothing is public until you choose it.

---

## 1. Title

```
Spritelathe
```

## 2. Project URL

itch.io generates it from the title. Keep or set:

```
spritelathe
```

Result: `https://YOURNAME.itch.io/spritelathe`. The slug only has to be unique within your own account.

## 3. Short description or tagline

```
Turn 3D models into pixel-art sprite sheets. Runs in your browser, nothing is uploaded.
```

(87 characters.)

## 4. Classification

```
Tools
```

Docs list games, tabletop, comics, books, soundtracks and assets by name and say "Other" exists. "Tools" is a real category on the site (https://itch.io/tools) but the dropdown label was not in the docs I could read. [VERIFY] the option is called "Tools".

## 5. Kind of project

```
HTML
```

The form describes it as a ZIP or HTML file that is played in the browser. This puts the free app on the page itself.

### How "free in the browser, Pro download from USD 9" is set up

Documented facts:

- "Currently all HTML5 games on itch.io are set up to only take payments as donations." So an HTML project cannot use the "Paid" pricing mode.
- Individual files can carry their own minimum price. A buyer gets a file only if the payment meets that file's minimum.

Settings that give the wanted result (Plan A):

1. Kind of project: HTML.
2. Pricing: "$0 or donate". Suggested donation: `9.00`. (See section 7.)
3. Upload the web build zip and tick "This file will be played in the browser". It stays free.
4. Upload the Pro zip. On that upload row set a minimum price of `9.00` for this file. On the form this is a per-file price control on the upload row. [VERIFY] exact label; from memory it reads "Set a different price for this file".
5. Save, open the page in a private browser window, and check: the app plays without paying, and the Pro zip shows "USD 9.00 or more" and is not downloadable for free.

[VERIFY] Plan A works. The docs confirm both halves (HTML projects are donation-only, files can have own minimum prices) but do not say in one place that a priced file is allowed on a donation-mode HTML project. Test step 5 decides it.

Fallback if Plan A is not available (Plan B, two pages):

- Page 1 "Spritelathe": kind HTML, pricing "No payments", only the web build. Everything else as in this document. Add a first line to the description: `Pro version: https://YOURNAME.itch.io/spritelathe-pro`
- Page 2 "Spritelathe Pro": kind "Downloadable", pricing "Paid", minimum price `9.00`, only the Pro zip, same description, same tags, same cover. Add a first line: `Try the free version in your browser: https://YOURNAME.itch.io/spritelathe`

Minimal fallback (Plan C, one page): kind "Downloadable", pricing "Paid" `9.00`, only the Pro zip. The free app is then not playable on itch.io; the description links to https://xmznster.github.io/UnityOrganizator/spritelathe/app/ instead.

## 6. Release status

```
Released
```

[VERIFY] option name. The docs I read do not list the release status options.

## 7. Pricing

Plan A:

- Mode: `$0 or donate`
- Suggested donation: `9.00` (USD)
- Per-file minimum on the Pro zip: `9.00`

Buyers can always pay more than the minimum. That is what "USD 9 or more" means.

Do not tick any option that gives the Pro file away as a demo. The checkbox "This file is a demo and can be downloaded for free" is only relevant on paid projects; leave it off for the Pro zip.

## 8. Uploads

A project needs at least one upload. Build the two zips first (in `spritelathe/`): `node tools/build.mjs`, `node tools/build-cli.mjs`, `node tools/package.mjs`. Both files are then in `spritelathe/dist/`.

| File | Display name | Flags |
|---|---|---|
| `dist/spritelathe-web-1.0.0.zip` (about 1.1 MB, 17 files) | `Spritelathe (free, browser)` | Tick "This file will be played in the browser". No platform flags. No price. |
| `dist/spritelathe-pro-1.0.0.zip` | `Spritelathe Pro 1.0.0 (offline app, CLI, MCP server)` | Minimum price `9.00`. Not a demo. Platforms: see below. |

What is inside the Pro zip: `spritelathe.html` (the offline app), `cli/spritelathe.mjs`, `cli/spritelathe-mcp.mjs`, `agent/` (skill, MCP config example, AGENTS snippet), `README.md`, `GUIDE.md`, `LICENSE.md`, `THIRD-PARTY.md`, `samples/` (15 CC0 models with their licences) and `source/` (readable source code).

Rules for the web build zip, from the HTML5 docs:

- ZIP only. No rar, 7z or tar.gz.
- Must contain a file called `index.html`. In `spritelathe-web-1.0.0.zip` it is at the top level (an automated test checks this).
- At most 1,000 files after extraction, 500 MB in total, 200 MB per file, paths up to 240 characters.
- Use relative paths only. Paths starting with `/` fail. File names are case sensitive.
- Requests to other domains must use HTTPS. Spritelathe makes none.

Platforms for the Pro zip: itch.io's quality guidelines say to select a platform only if "you have a program that runs directly on the respective operating system or device", and only platforms you have tested. The Pro zip holds an HTML file and Node.js scripts, not executables. Honest setting: tick no platform. If the upload row has a "kind of file" dropdown, choose the entry for non-executable files. [VERIFY] the dropdown and its entries; from memory there is an "Other" entry.

## 9. Embed options

- Embed mode: `Click to launch in fullscreen`. The app is a tool with panels and needs the whole window. No viewport size is needed in this mode.
- If you prefer "Embed in page": width `1280`, height `720`, and tick "Fullscreen button". The app was opened at 1280x720 (and at 960x600) in Chromium: no scrollbars, all main controls on screen. It was never run inside a real itch.io embed, so look at the page once after uploading.
- Mobile friendly: leave it unticked for now. The phone layout was only checked in a desktop browser's phone emulation, not on a real phone. Tick it after you opened the app on a phone and could export a sheet. If unticked, phone visitors see a warning but can still try.
- Orientation (only shown with Mobile friendly): `Landscape`. [VERIFY] the option exists; the HTML5 docs page does not mention it.
- Scrollbars: leave off. The app does its own scrolling. [VERIFY] by looking at the embedded page.
- "Automatically start on page load": leave off. The default is click to start.
- SharedArrayBuffer support: leave off. The renderer does not need it. [VERIFY] the option exists; the HTML5 docs page does not mention it.

## 10. Cover image and screenshots

- Cover: `store/cover.png`, 630x500. The docs ask for a 315:250 ratio, minimum 315x250, and suggest 630x500. A cover is required for search indexing.
- Screenshots: upload `store/screenshot-1.png` to `store/screenshot-5.png` (each 1440x900). The docs recommend 3 to 5.
- All files are in `spritelathe/store/`. They are made by `node tools/make-store-assets.mjs` from the real app and the CC0 sample models. Nothing in them is drawn by hand.
- `store/demo.gif` (640x172, about 0.7 MB) shows five sample characters walking and turning through all 8 directions. Use it in the description or as an extra screenshot. [VERIFY] that the screenshot upload accepts an animated GIF; if not, put it into the description with the image button.

The screenshots, in upload order:

1. `screenshot-1.png`: the free app with the knight loaded and the enlarged preview.
2. `screenshot-2.png`: the same knight in all 8 directions.
3. `screenshot-3.png`: the rendered sheet (8 directions by 9 frames) with its PNG, JSON and GIF downloads.
4. `screenshot-4.png`: the mage with the PICO-8 style and the palette list open.
5. `screenshot-5.png`: Pro, opened from the file, after a batch of four models.

More pictures for the description, if you want them, are the six gallery images of the landing page in `web/spritelathe/assets/gallery/` (960x720): walk cycle sheet, isometric taxi, six palettes, style steps, normal and depth maps, side view run cycle.

## 11. Description

Paste the HTML from the last section of this file. See the note there about images.

## 12. Genre

Only shown for games. Skip it if the form hides it for Tools.

## 13. Tags (10)

Type these and pick the suggested tag each time. All ten are existing tags on itch.io's tools pages (checked 2026-12-04, with the number of tools listed under each).

```
Pixel Art
Sprites
Sprite Sheet
3D
2D
Animation
Isometric
converter
game-development
asset-pipeline
```

Counts: Pixel Art 3,848; 2D 4,443; 3D 2,396; Sprites 1,429; Animation 1,356; game-development 1,268; Sprite Sheet 404; converter 261; Isometric 186; asset-pipeline 27.

Why these: a buyer searches for the result ("pixel art", "sprites", "sprite sheet"), then for the input ("3D"), then for the view they need ("isometric"). Rules from the quality guidelines that were followed: prefer suggested tags, no synonyms (so `gamedev` and `spritesheet` are left out because `game-development` and `Sprite Sheet` are in), no product name, no platform names, no engine names the tool does not target.

## 14. AI generation disclosure

The section is on the project's edit page. The docs call it "the AI Disclosure section". Projects with a disclosure appear on itch.io's "AI Assisted" browse page.

Answers:

- Does the project contain material produced with generative AI: `Yes`
- Which kind: `Code`

[VERIFY] the exact question and checkbox labels. From memory the choices are Graphics, Sound, Text & Dialog, Code. The docs I could read confirm the section exists but not its labels.

[VERIFY, owner decision] The logo, cover and store text in this kit were also produced with AI assistance. If the form asks about the page's graphics or text, tick those too. When in doubt, disclose more.

Honest note. It is already inside the description below; keep it there:

```
AI disclosure: the source code of Spritelathe was written with AI assistance and is marked on itch.io as AI Assisted (Code). The tool itself contains no generative AI. It does not invent images. Every sprite is rendered from the 3D model you load, by a fixed software renderer that gives the same pixels for the same settings.
```

## 15. App store links and custom noun

Leave empty.

## 16. Community

```
Comments
```

Choose comments, not a discussion board. One comment thread is less to look after. Support happens there. [VERIFY] option labels; from memory "Disabled", "Comments", "Discussion board".

## 17. Visibility and access

1. Leave it on `Draft` while filling in the form. Save. Use "View page" to check everything.
2. Do the payment steps below.
3. Switch to `Public`. Leave "Disable new downloads & purchases" and "Unlisted in search & browse" unticked. Either one removes the page from search.

What the docs say about being found: the page must be Public, have a cover image, and be purchasable, downloadable or playable. A seller's first project may wait in a review queue, usually a few business days. Do not delete and recreate the page while waiting; the docs say that delays it further.

## 18. Getting paid: "Collected by itch.io" and the tax interview

Where: user menu > Settings > "Seller settings" (docs wording: "User settings > Seller settings").

1. Payment mode: choose `Collected by itch.io, paid later`. itch.io is then the merchant of record, collects and remits EU VAT, and carries chargebacks. You do no VAT work for these sales. The other mode, "Direct to you", makes you the seller and responsible for VAT; do not pick it.
2. Complete the tax interview. You need a tax identification number. Without one, the docs say a default 30 % US withholding applies. Non-US sellers may get a lower rate under a tax treaty. [VERIFY] which number to enter and the treaty rate for Germany with a tax adviser; this document is not tax advice.
3. Add a payout method: PayPal or Payoneer.
4. Revenue share: default 10 % to itch.io. You can change it between 0 % and 100 %. Leaving 10 % is fine.

Payout rules from the docs: at least USD 5.00 available; money becomes available 7 days after a purchase (sometimes up to 30); payout review takes at least 7 days, typically 10 to 14; tax information is validated after the first payout request; a one-time USD 3.00 tax identity verification fee is deducted; payouts are in USD.

[VERIFY, owner] Income from sales is taxable income in Germany and may need a business registration (Gewerbeanmeldung) and small-business status (Kleinunternehmerregelung). Ask a tax adviser.

---

## Description HTML

How to paste: in the description editor, open the HTML or source view, paste, switch back. [VERIFY] the editor has a source button; if not, paste the visible text and re-apply "Header 2" from the formatting menu.

Images: the `img` tags below are slots. The file paths will not load on itch.io. For each one, delete the tag and use the editor's image button to upload the named file from `spritelathe/store/` in the same spot.

Table: if the editor drops the table, use the list version given right after the HTML.

```html
<p><img src="store/screenshot-1.png" alt="The Spritelathe app with a knight model loaded: style presets on the left, the enlarged pixel-art preview in the middle, settings on the right"></p>

<p><strong>Spritelathe turns 3D models into pixel-art sprite sheets.</strong> Drop in a model, pick a camera and a number of directions, choose a style, and export a sheet your 2D engine can read.</p>

<p>It is for 2D game developers who can find or make a 3D model faster than they can draw eight directions by hand. It works with any engine that can slice a grid, because the output is a plain PNG grid plus JSON.</p>

<p>The free version runs on this page. Nothing is uploaded. There is no account.</p>

<h2>What it does</h2>
<ul>
<li><strong>Input:</strong> GLB, glTF, FBX or OBJ. Animations can come from separate files. GLB is the best-tested format.</li>
<li><strong>Camera:</strong> side, top-down, isometric or top view. 1, 4, 8, 16 or 32 directions.</li>
<li><strong>Animation:</strong> pick clips and a frame rate.</li>
<li><strong>Style:</strong> cel shading bands, 1 px outlines, ordered dithering, colour adjustments, ground shadow.</li>
<li><strong>Palettes:</strong> PICO-8, Game Boy, DawnBringer, Endesga, Sweetie 16, your own palette, or automatic colour reduction.</li>
<li><strong>Output:</strong> a uniform-grid sprite sheet as PNG with a JSON description, and a GIF preview. Pro adds normal and depth maps, single frames as ZIP, and Aseprite-style JSON that Phaser and PixiJS load as an atlas.</li>
</ul>

<p><img src="store/screenshot-2.png" alt="The same knight shown from eight directions at once"></p>

<h2>How it works</h2>
<ul>
<li>It runs in your browser. Your models stay on your computer.</li>
<li>The renderer is a software renderer written in JavaScript. It does not use the GPU and uses no random numbers. The same model and settings give the same pixels each time. In my tests Chrome and the command-line tool wrote identical files.</li>
<li>There is no generative AI in the tool. Sprites are rendered from the model you load.</li>
<li>Pro also includes a command-line tool and an MCP server, so build scripts and AI coding agents can render sheets without the app.</li>
</ul>

<p><img src="store/screenshot-3.png" alt="A finished sprite sheet of the knight walk cycle, 8 directions by 9 frames, with download buttons for PNG, JSON and GIF"></p>

<h2>Free and Pro</h2>
<table>
<tr><th></th><th>Free (on this page)</th><th>Pro (download, USD 9 or more, one time)</th></tr>
<tr><td>Where it runs</td><td>In the browser, online</td><td>Offline, one HTML file</td></tr>
<tr><td>Largest frame size</td><td>96 px</td><td>512 px</td></tr>
<tr><td>Directions</td><td>1, 4, 8</td><td>1, 4, 8, 16, 32</td></tr>
<tr><td>Clips per export</td><td>One</td><td>All clips in one export</td></tr>
<tr><td>Batch export</td><td>No</td><td>Yes</td></tr>
<tr><td>Sheet PNG, JSON, GIF preview</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Normal map and depth map</td><td>No</td><td>Yes</td></tr>
<tr><td>Frames as ZIP</td><td>No</td><td>Yes</td></tr>
<tr><td>Aseprite-style JSON</td><td>No</td><td>Yes</td></tr>
<tr><td>Command-line tool, MCP server, agent skill</td><td>No</td><td>Yes</td></tr>
<tr><td>Updates</td><td>This page always has the current version</td><td>All 1.x updates</td></tr>
</table>

<p>Sprites made with the free version are yours and can be used in commercial games. There is no watermark.</p>

<p><img src="store/screenshot-4.png" alt="A mage model in the PICO-8 style, eight directions, with the list of palettes open"></p>

<h2>Requirements</h2>
<ul>
<li>A current desktop browser. Tested in Chromium-based browsers (Chrome, Edge). Firefox, Safari and phones were not tested yet.</li>
<li>No graphics card is needed. Large frames and many directions take longer, because rendering runs on the CPU.</li>
<li>For the command-line tool and the MCP server (Pro): Node.js 18 or newer (tested with Node.js 22 on Linux).</li>
<li>A 3D model you are allowed to use. Sample models are included.</li>
</ul>

<h2>Installing Pro</h2>
<ul>
<li>Download the Pro zip from this page after buying.</li>
<li>Unzip it anywhere.</li>
<li>Open <code>spritelathe.html</code> in your browser. That is the whole app. It works without an internet connection.</li>
<li>For the command-line tool, install Node.js 18 or newer. <code>README.md</code> in the zip lists the commands and the MCP server setup.</li>
</ul>

<p><img src="store/screenshot-5.png" alt="Spritelathe Pro after a batch render of four models, with the download button for the batch ZIP"></p>

<h2>Licence, in short</h2>
<ul>
<li>You may use Spritelathe, and everything you make with it, in commercial projects. No attribution is needed.</li>
<li>You may read and change the source code for your own use. It is in the Pro download.</li>
<li>You may not redistribute, resell or publish Spritelathe or changed versions of it.</li>
<li>The licences of your 3D models still apply to the sprites you render from them. Check them.</li>
<li>The included sample models are CC0. The full text is in <code>LICENSE.md</code> in the download.</li>
</ul>

<h2>AI disclosure</h2>
<p>The source code of Spritelathe was written with AI assistance and is marked on itch.io as AI Assisted (Code). The tool itself contains no generative AI. It does not invent images. Every sprite is rendered from the 3D model you load, by a fixed software renderer that gives the same pixels for the same settings.</p>

<h2>Support</h2>
<p>Questions and bug reports: please use the comments on this page. Spritelathe is made by one person in their spare time, so answers can take a few days. For payment and download problems, itch.io support is faster: <code>https://itch.io/support</code></p>
```

Checked for the HTML above on 2026-12-04: the Pro zip contains `spritelathe.html` and `README.md`; only Chromium-based browsers were tested, and the text says so; sample models are included in both versions (7 in the free app, 4 inside the Pro app, 15 in the Pro zip's `samples/` folder); the free version adds no watermark; the Pro app makes no network requests (tested from a local file with the network blocked).

### Free and Pro as a list (use if the table does not survive)

```html
<ul>
<li><strong>Free, on this page:</strong> frames up to 96 px. 1, 4 or 8 directions. One clip per export. Sheet PNG, JSON and GIF preview.</li>
<li><strong>Pro, download, USD 9 or more, one time:</strong> offline app in one HTML file. Frames up to 512 px. 16 and 32 directions. All clips in one export. Batch export. Normal and depth maps. Frames as ZIP. Aseprite-style JSON. Command-line tool, MCP server and agent skill. All 1.x updates.</li>
</ul>
```

---

## After the page is public

- Post the launch devlog from `devlog-launch.md` (Edit project > Devlog). Devlog posts are indexed.
- Nothing else is required. `optional-posts.md` has optional texts.
