# Spritelathe: final report

Status on 2026-12-04: the product is built, tested and packaged. It is not live.
Going live needs the steps in section F, which only the owner can do.

## A. The business

Spritelathe turns 3D models (GLB, glTF, FBX, OBJ) into pixel-art sprite sheets
for 2D game developers. It is sold on itch.io: a free browser app, and a Pro
download for USD 9.

Why this one: 21 opportunities were researched (`research/OPPORTUNITIES.md`).
Almost all fail the same way: an unknown seller who does no marketing gets no
traffic. itch.io's top-selling tools list is the one place where new,
AI-assisted entrants in this exact category show buyer traction (similar tools
at USD 15 to 20 with 8 to 102 ratings). The closest rival has no macOS or
browser version; Spritelathe runs in any browser and costs less.

## B. The product

- Browser app: live animated preview, 10 style presets, 6 camera presets,
  1 to 32 directions, 19 palettes, dithering, outlines, export to PNG, JSON,
  GIF and ZIP. Nothing is uploaded.
- Command-line tool and MCP server for build scripts and coding agents.
- Landing page, legal page draft, itch.io listing texts, FAQ, support replies,
  cover, five screenshots, demo GIF.

Tested: 260 unit tests, 20 browser tests, 21 Phaser and PixiJS loading checks,
all passing. A Chromium browser and Node wrote byte-identical files in three
jobs. The Pro zip was unpacked into a clean folder and run offline.

Not tested (full list in `docs/UNTESTED.md`): Firefox, Safari, real phones,
Windows, macOS, Node versions other than 22, a real MCP client, the real
itch.io embed and payment flow, Godot, Unity and GameMaker import, Mixamo and
binary FBX files, models above about 6,000 triangles. No independent code
review was done after the build.

## C. The money

- Price: USD 9, one time. itch.io's documented fees leave about USD 7.54 per
  sale before tax (`marketing/pricing.md`).
- Costs: none. No server, no domain, no subscription. Nothing was spent.
- No forecast. Sales figures do not exist for any comparable itch.io product;
  rating counts are only a proxy. With no marketing, expect few sales, possibly
  none.
- Open question: itch.io's docs say browser-playable pages take payments only
  as donations. Whether one page can hold the free app and a USD 9 Pro file is
  unconfirmed. `marketing/itch-page.md` gives Plan A and two fallbacks.

## D. Automation

- Payment, download delivery, EU VAT and refunds: itch.io.
- Hosting: GitHub Pages deploys `web/spritelathe/` on every merge to `main`.
- Support: FAQ and paste-ready replies in `marketing/`.
- Reporting: itch.io's dashboard and sale e-mails. Nothing custom.
- Manual: uploading a new zip to itch.io for each update.

## E. Launch

Everything to paste or upload is prepared:

- `dist/spritelathe-web-1.0.0.zip`: the free app for itch.io's browser embed.
- `dist/spritelathe-pro-1.0.0.zip`: the Pro download.
- `store/`: cover, screenshots, demo GIF.
- `marketing/itch-page.md`: every form field in order.

## F. Your next 15 minutes

1. Merge the branch `claude/overnight-business-build-1a7vsr` into `main`.
   The landing page and free app then go live at
   https://xmznster.github.io/UnityOrganizator/spritelathe/
2. Create an itch.io account and a new project. Follow
   `marketing/itch-page.md` top to bottom: paste the texts, upload the two
   zips and the images from `store/`, choose "Collected by itch.io".
3. Paste the itch.io page URL into `web/spritelathe/site.config.js` and
   commit to `main`. The "Get Pro" buttons become links.
4. Fill in your name, address and e-mail in `web/spritelathe/legal.html` and
   your name in `LICENSE.md`.

Later, before the first payout: itch.io's tax interview, and business
registration in Germany. Ask a tax adviser; none of the legal or tax text here
was reviewed by a professional.
