# SEO notes for Spritelathe

Small and fixed. Set it once, then leave it.

## Title and description

Use on the landing page (`<title>`, `og:title`) and wherever a title is asked for.

Title (47 characters):

```
Spritelathe: 3D model to pixel-art sprite sheet
```

Meta description (151 characters, limit 155):

```
Turn GLB, glTF, FBX or OBJ models into pixel-art sprite sheets in 1 to 32 directions. Free in the browser, nothing uploaded. Offline Pro version USD 9.
```

Canonical URL of the landing page: `https://xmznster.github.io/UnityOrganizator/spritelathe/`
Free app: `https://xmznster.github.io/UnityOrganizator/spritelathe/app/`

## Keywords and what the searcher wants

No search-volume numbers are given, because none were measured. The list is ordered by how closely the phrase matches what Spritelathe does.

| Phrase | Intent | Where it should appear |
|---|---|---|
| 3d model to sprite sheet | Has a model, wants a sheet now. Closest match. | Title, first paragraph, itch.io tagline |
| 3d to pixel art | Wants the look, may not know the word "sprite sheet". | Title, first paragraph |
| 3d to 2d sprite converter | Looking for a tool, comparing options. | Landing page heading, itch.io tag `converter` |
| pixel art sprite sheet generator | Looking for a tool. May expect AI; the page must say clearly it renders a model. | Description, FAQ |
| 8 direction sprite sheet / 8-directional sprites | Top-down or isometric game, stuck on drawing directions. | Feature list ("1, 4, 8, 16 or 32 directions") |
| isometric sprite generator / isometric sprites from 3d | Isometric game, needs props and characters. | Feature list, screenshot alt text |
| mixamo to sprite sheet | Has Mixamo animations, wants 2D frames. | FAQ only, with the honest wording: FBX with separate animation files is supported but was not tested with Mixamo exports. Do not use it in titles, tags or feature lists until it is tested. |
| fbx to sprite sheet / glb to sprite sheet | Has a specific file, wants conversion. | Feature list (all four formats written out) |
| pre-rendered sprites tool | Knows the technique, wants a tool for it. | One sentence on the landing page |
| blender sprite sheet render alternative | Tried it in Blender, wants something simpler. | FAQ only. Do not put "Blender" in tags. |
| normal map sprite sheet | Wants 2D lighting. | Pro feature list |
| sprite sheet for godot / unity / gamemaker / phaser | Needs to know the output works in their engine. | FAQ, support replies. Only Phaser and PixiJS loading was tested; say "any engine that can slice a grid" for the others. |
| sprite sheet cli / sprite sheet mcp server | Developer automating a build or using a coding agent. | Pro feature list, README |

Rules:

- Write each phrase once in natural sentences. Do not repeat phrases to fill space.
- Every image gets alt text that says what is shown, for example "A walk cycle rendered in eight directions as one sprite sheet".
- Do not use competitor names as keywords or tags.
- On itch.io, tags matter more than text. The ten tags are in `itch-page.md`.

## Free directories and lists

Only places that cost nothing. Each URL was opened on 2026-12-04. "Confirmed" means the page loaded and what it is could be read. What could not be confirmed is marked.

| Place | URL | Status | Notes |
|---|---|---|---|
| itch.io tools listing | https://itch.io/tools | Confirmed | Automatic once the page is Public, has a cover and meets the indexing rules. Nothing to submit. |
| itch.io community, Release Announcements board | https://itch.io/board/10022/release-announcements | URL and board title confirmed | One post at launch. [VERIFY] the board's posting rules before posting; they were not read. |
| magictools (curated list on GitHub) | https://github.com/ellisonleao/magictools | Confirmed | Accepts pull requests. Has a Graphics section with spritesheet tools. Paid and partly free tools are allowed and get a marker. Entries must be game-dev specific, use HTTPS and be placed alphabetically. Needs a GitHub pull request. |
| AlternativeTo | https://alternativeto.net/ | Site confirmed | Describes itself as "crowd-sourced and free". [VERIFY] the exact steps and rules for adding an application; they were not readable. |
| Lospec pixel art software list | https://lospec.com/pixel-art-software-list | URL confirmed | [VERIFY] whether and how new tools can be suggested; not confirmed. |
| Official MCP registry | https://registry.modelcontextprotocol.io/ | URL confirmed | Only relevant for the MCP server. [VERIFY] submission rules, and whether a server that is part of a paid download may be listed. |
| Hacker News, Show HN | https://news.ycombinator.com/showhn.html | URL confirmed (rules page) | Optional, one post. Read the rules on that page first. |

Not listed on purpose: paid directories, "submit to 100 sites" services, link exchanges. They do not help and some harm.

If none of this is done, the itch.io page and the landing page still work. The directories are optional.
