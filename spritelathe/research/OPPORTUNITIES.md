# Opportunities researched, and why Spritelathe was chosen

Research date: 3 December 2026. Written by the AI agent that scored the research.

The brief: research at least ten business ideas for a solo owner who wants realistic revenue and minimal ongoing work and will do no marketing. Score them, pick one, build it.

Nothing in this document promises revenue. Most ideas fail because nobody would find the product. The chosen one is the best of a weak field, not a safe bet.

## 1. Method

- **Round 1.** Sixteen opportunity types, from paid browser tools and store plugins to games, asset stores, templates, search-driven sites and AI services. A separate agent with live web access researched each one. It recorded demand evidence with source URLs, competitors, prices, how buyers would find the product with no marketing, the owner's steps, what can be tested in this build environment, and the most likely failure.
- **Round 2.** Round 1 showed one common failure: no distribution. Round 2 tested four tools for AI coding agents that build games, to be sold on itch.io, and studied itch.io as a channel for a first-time seller.
- **Market scrape.** itch.io's list of top-selling tools (108 entries) and the store pages of six sprite tools were saved and read.
- **Scoring.** All 21 candidates were then scored on nine criteria.

Figures that a researcher saw only in a search-result snippet are marked as such in the data files (section 8).

## 2. Scoring system

Scores run from 1 to 10. 10 is best for the owner. Total = sum of (weight x score) / 10, so the maximum is 100.

| Criterion | Weight | Why this weight |
|---|---|---|
| Realistic revenue potential (Rev) | 20 | It is the goal of the project. |
| Low initial investment (Inv) | 5 | Almost every idea costs nothing up front, so it separates few of them. |
| Automation potential (Auto) | 8 | Checkout, delivery and sales tax must run without the owner. Most platforms do this. |
| Low maintenance (Maint) | 12 | The owner wants minimal ongoing work. Updates and support mail are the hidden cost of most ideas. |
| Short time to first revenue (Time) | 8 | It matters, but a slow channel that exists beats a fast one that does not. |
| Scalability (Scale) | 5 | Only relevant once first sales exist. |
| Low operational complexity (Ops) | 7 | Accounts, identity checks, a published home address, legal exposure. |
| Reaches buyers without marketing (Reach) | 20 | Added. The owner will do no marketing, and 12 of the 16 round-1 ideas name missing discovery as their most likely failure. |
| Can be built and verified here (Verif) | 15 | Added. Unity and Godot could not be run in the build environment. A product that cannot be run here reaches the owner untested. |

The first seven are the owner's criteria. The last two were added because the evidence showed they decide the outcome. How the three heaviest were scored:

- **Rev**: do buyers pay a small or new seller for this once they see it, and how much? 1-2: the same thing is free from strong providers, or income depends on a threshold most sellers never reach. 3-4: people pay small sums, but free substitutes are strong or sales per seller are thin. 5-6: several small or new sellers show paying buyers at USD 10 to 20.
- **Reach**: does the channel show the product to buyers with no action by the owner? 1: a new github.io page against established domains. 2-3: a marketplace where measured new entrants stay near zero. 4-5: a marketplace where recent small entrants in the same category are listed and rated.
- **Verif**: 1-2: cannot be run here. 3-6: runs, but its core value cannot be checked (legal correctness, real bank files, sound, engine import). 7-9: product and output can be tested end to end, except a real purchase.

No idea scored above 5 on Rev or Reach.

The researchers' own scores (eight criteria) are in `data/research_all.json`. They were not copied. Every row was scored again against these rules, from the same evidence. Main differences: distribution now has its own column instead of pulling revenue down, so Rev rose by a point where people clearly pay someone (B1, B2, D1, E1, F1, F2, H2) and by two for G1. Verif fell where the core value could not be checked. E2 fell from 5 to 2 because Godot could not be run after all.

## 3. All opportunities, scored

IDs A1 to H2 are the round-1 keys in `data/research_all.json`. R1 to R4 are the four agent tools in `data/round2.json`, all meant to be sold on itch.io. Sorted by total.

| ID | Opportunity | Rev | Inv | Auto | Maint | Time | Scale | Ops | Reach | Verif | Total | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| SL | **Spritelathe**: 3D model to pixel-art sprite sheets, free in browser, Pro on itch.io | 5 | 9 | 9 | 6 | 4 | 5 | 7 | 5 | 8 | **61.5** | Chosen. Recent small entrants in this category show ratings. One direct rival has more features. |
| H2 | Price book and estimate tool for tradespeople | 3 | 10 | 9 | 8 | 2 | 4 | 8 | 1 | 8 | 51.0 | Easy to build and keep, but its buyers shop on Etsy and in app stores. |
| C1 | HTML5 game on web game portals | 2 | 10 | 7 | 7 | 2 | 6 | 6 | 4 | 7 | 50.3 | The portal brings test players but pays nothing before a curated "Full Launch". |
| B1 | Chrome extension: table exporter | 3 | 7 | 8 | 6 | 3 | 6 | 5 | 3 | 8 | 50.0 | 2026 entrants for the same keyword have 5 to 165 users. |
| F1 | Search-driven calculator site with affiliate links | 3 | 9 | 9 | 6 | 2 | 6 | 7 | 1 | 9 | 49.9 | Fully buildable, but 1.74% of new pages reach Google's top 10 within a year. |
| D2 | Code-generated asset packs on itch.io | 2 | 9 | 9 | 8 | 3 | 4 | 7 | 2 | 6 | 47.6 | Free CC0 packs exist, and asset buyers can filter out AI-assisted pages. |
| E1 | Spreadsheet downloads on Etsy or Gumroad | 3 | 5 | 8 | 6 | 3 | 4 | 4 | 4 | 6 | 46.3 | Etsy has buyers but needs a fee, an ID check and many listings. |
| R2 | Low-poly 3D model generator for coding agents | 2 | 9 | 9 | 6 | 3 | 5 | 7 | 3 | 5 | 46.2 | Kiln (free, MIT) already does it. The nearest paid product shows 1 rating. |
| R3 | Music generator for coding agents | 3 | 9 | 9 | 7 | 3 | 5 | 7 | 3 | 2 | 44.9 | Similar generators show 0 to 3 ratings. Nobody could listen to the output here. |
| R1 | 2D art generator for coding agents | 2 | 9 | 9 | 5 | 3 | 5 | 7 | 3 | 4 | 43.5 | Pixelbolt (free, MIT) covers the core. |
| A2 | Utility-bill generator for German landlords | 3 | 10 | 8 | 4 | 2 | 5 | 5 | 1 | 7 | 42.3 | Early favourite. Dropped: five near-identical 2026 entrants. |
| F2 | Local bank-statement converter | 4 | 10 | 8 | 4 | 2 | 6 | 7 | 1 | 4 | 41.7 | People pay for this, but local-only rivals show no traction. Real statements cannot be tested. |
| H1 | Accessibility-statement generator (German BFSG) | 2 | 10 | 9 | 5 | 2 | 3 | 6 | 1 | 6 | 40.5 | Free generators exist and most small shops are exempt. |
| B2 | WordPress plugin (WooCommerce shared stock) | 3 | 10 | 6 | 3 | 2 | 6 | 5 | 2 | 5 | 39.0 | About 80% of new plugins stay under 10 installs. Highest support load. |
| A1 | German e-invoice tool, one-time licence | 2 | 10 | 8 | 4 | 2 | 5 | 6 | 1 | 5 | 38.0 | Already free from Lexware, firma.de and the tax office. |
| E2 | Godot game template on itch.io | 2 | 9 | 8 | 4 | 3 | 4 | 7 | 3 | 2 | 38.0 | Needs Godot, which could not be run here. |
| D1 | Unity Asset Store editor tool | 4 | 10 | 7 | 3 | 2 | 6 | 5 | 3 | 1 | 37.8 | Real paying demand, but nothing can be compiled or run without the Unity Editor. |
| R4 | Editor-free Unity toolkit for coding agents | 2 | 9 | 9 | 3 | 3 | 5 | 6 | 2 | 2 | 35.4 | At least five free tools already exist. Output cannot be checked against Unity. |
| G1 | AI bill-check service for tenants (with backend) | 4 | 4 | 6 | 3 | 2 | 5 | 2 | 1 | 2 | 28.9 | Needs a billed API account, a backend, and carries legal-advice risk. |
| C2 | Roblox experience | 2 | 5 | 7 | 3 | 1 | 6 | 3 | 1 | 1 | 25.1 | Cannot be run here. No source of first players. |
| G2 | Automated faceless video channel | 1 | 7 | 3 | 3 | 1 | 4 | 3 | 2 | 2 | 23.4 | YouTube's policy excludes templated automated channels from monetisation. |

The fifth round-2 study covers itch.io as a channel. It is not a product, so it has no row.

## 4. Evidence

### Spritelathe (chosen)

A browser tool that renders a 3D model into pixel-art sprite sheets. Free tier in the browser. Pro is a USD 9 download on itch.io: offline app, large frames, 16 and 32 directions, batch, normal maps, a command line and an MCP server for build scripts and coding agents.

What itch.io's list of top-selling tools showed on 3 December 2026 (https://itch.io/tools/top-sellers):

- 20 of the 108 entries are sprite or pixel-art tools for people. 5 are MCP bridges for coding agents.
- **Pixor**, the direct rival (3D model in, sprite sheet out): position 41, USD 19.99, 8 ratings, AI-assisted code disclosed. Version 2 is about two months old. Windows and Linux; the page says "macOS early 2027". https://frakassets.itch.io/pixor
- **PixZels**: position 30, USD 15, 85 ratings, 105 comment threads, AI-assisted code disclosed, oldest visible devlog March 2026. It builds 8- and 16-direction sprites from 2D pixel art, not from a 3D file. https://pixel-salvaje.itch.io/pixzels
- **PixelOver**: position 40, USD 19.99, 102 ratings. Established, also on Steam. Turns 2D art and 3D models into pixel art. https://deakcor.itch.io/pixelover
- **Puck's Pixelizer**: position 63, USD 19.99, 45 ratings. It pixelates textures on 3D models. A neighbour, not a sprite-sheet tool. https://puszke.itch.io/pucks-pixelizer
- **Miso Editor**: position 72, USD 14.81 on sale, 1 rating, Windows only. Image or 3D model to sprites in 1 to 64 directions. https://robe-of-fire.itch.io/miso-editor
- **Stacko**: position 103 three days after publishing, no ratings yet. A low-poly modeller that also exports sprite sheets. https://nibstudio.itch.io/stacko
- Cheap and free entries are listed too: Fantasy Name Forge at USD 1.99 (position 61), and PixelPrep (78) and DelveInk (93) with no minimum price. https://markkerr66.itch.io/fantasy-name-forge , https://pj88.itch.io/pixelprep , https://pj88.itch.io/delveink

What itch.io's documentation says about the channel:

- Default revenue share 10%, plus a processor fee of about USD 0.30 + 2.9%. A USD 9 sale then nets about USD 7.54 before any withholding. With "Collected by itch.io", itch.io is the merchant of record and collects and remits VAT. Payout from USD 5, after a 7-day hold and a review of typically 10 to 14 days. A tax interview is required, with a one-time USD 3 identity check. Without a valid tax ID, 30% is withheld. https://itch.io/docs/creators/payments
- A new seller's first paid project is reviewed before it appears in search and browse, "generally within a few business days". https://itch.io/docs/creators/getting-indexed
- Every project is asked to disclose generative-AI use. Spritelathe's code was written by an AI agent, so its page must say "AI Assisted, Code". Such projects also appear on an "AI Assisted" browse page. Pixor and PixZels carry the label and still show in the top-sellers list. https://itch.io/docs/creators/quality-guidelines

### H2. Price book and estimate tool for tradespeople (51.0)

- One-off tools sell at low volume: Etsy price-book spreadsheets at USD 3.47 to 25.21 (sales counts not visible), and an iOS estimate app at USD 7.99 with 17 ratings. https://www.etsy.com/listing/4540604148 , https://apps.apple.com/us/app/id955265977?l=en-us
- Free substitutes sit on strong domains. https://www.housecallpro.com/handyman/templates-calculators/estimate-template/
- Cakedesk, a comparable one-time-licence app (EUR 69): its founder reported trouble finding users despite weekly marketing. https://www.capterra.com/p/10018986/Cakedesk/
- Why it lost: its buyers search on Etsy and in app stores. A github.io page reaches none of them.

### C1. HTML5 game on web game portals (50.3)

- CrazyGames shares ad revenue only after "Full Launch". Ads are off during the 7 to 21 day Basic Launch. Payout starts at EUR 100. https://docs.crazygames.com/faq/
- The only yield figure found: eight games, 451,327 plays, EUR 556.92, about EUR 1.2 per 1,000 plays. The same guide calls the median close to zero. https://app.cinevva.com/guides/web-game-monetization
- Why it lost: the portal does bring test players without marketing. But a first game built in one night must beat the portal's retention benchmarks to earn anything, and that cannot be tested here.

### B1. Chrome extension: table exporter (50.0)

- Table Capture, the incumbent, has 200,000 users. https://chromewebstore.google.com/detail/iebpjdmgckacbodjpijphcplhebcmeop
- Entrants created in 2026 for "export table to csv" show 5, 6, 7, 20 and 165 users. https://chromewebstore.google.com/search/export%20table%20to%20csv
- 85% of Chrome extensions have fewer than 1,000 installs. https://www.debugbear.com/blog/chrome-extension-statistics
- Lemon Squeezy, the usual checkout for such tools, takes no new sign-ups and closes on 31 March 2027. https://www.lemonsqueezy.com/blog/2026-update
- Why it lost: with so few users there is nobody to convert. It also needs a USD 5 fee and publishes the owner's name and address.

### F1. Search-driven calculator site (49.9)

- Demand is real: 1,553,745 plug-in solar units were registered in Germany at the end of October 2026. https://kleineskraftwerk.de/blogs/magazin/solarstromrekord-balkonkraftwerke-2026
- 1.74% of new pages reach Google's top 10 within a year. https://ahrefs.com/blog/how-long-does-it-take-to-rank/
- Searches with an AI summary had an 8% click rate on results, against 15% without. https://www.searchenginejournal.com/pew-research-confirms-google-ai-overviews-is-eroding-web-ecosystem/551825/
- Why it lost: Google is its only channel, the site would live in a github.io subfolder with no links, and a sale pays a commission of about 3%.

### D2. Code-generated asset packs on itch.io (47.6)

- UI and icon packs sell at USD 1 to 20. https://itch.io/game-assets/top-sellers/tag-icons
- 102,085 asset pages are tagged "No AI", 2,969 "AI Assisted". https://itch.io/game-assets/tag-ai-generated
- Kenney's UI pack is free and CC0. https://kenney.nl/assets/ui-pack
- Why it lost: same store as Spritelathe, wrong shelf. Asset buyers want hand-made art, and AI disclosure is strictly enforced for assets.

### E1. Spreadsheet downloads on Etsy or Gumroad (46.3)

- German template shops on Etsy show 546 and 192 lifetime sales across all their products (from search snippets). https://www.etsy.com/be/shop/AcDigitaleProdukte
- Gumroad lists a seller in its marketplace only after USD 100 of real sales and a review of about three weeks. https://gumroad.com/help/article/79-gumroad-discover
- Etsy needs a set-up fee of about USD 15 to 30 and a photo-ID check. Since 22 October 2026 it bans fully automated listings. https://www.digitalcommerce360.com/2026/10/26/etsy-ai-policy/
- Why it lost: the only channel with buyers needs money, identity paperwork and far more than one listing.

### The early favourite and round 2, in brief

**A2, the landlord utility-bill generator,** looked best after round 1: a legal deadline every year and proven small payments. It was dropped when the lead agent found at least five near-identical 2026 entrants with their own domains (Umlagepilot, KlarAbrechnung, Nebenkostenwerk, Nebenkosten-Fix, Nebenkosten-Guru). Only Nebenkosten-Guru is in the data files (https://nebenkosten-guru.de). The other four were found afterwards and their pages were not saved.

**Round 2** scored its four agent tools 3, 3, 4 and 3 out of 10. Free projects already cover each one: Pixelbolt for 2D art (https://github.com/skulitom/Pixelbolt), Kiln and Chisel for 3D (https://github.com/instruktlabs/kiln , https://github.com/EYamanS/chisel), tunemend and others for music (https://github.com/mcpads/tunemend), unity-mcp-server and at least four more for Unity projects (https://registry.npmjs.org/unity-mcp-server). The channel study found 89 tools under itch.io's "mcp" tag. Only 28 are on that tag's top-sellers list, and 14 of those belong to one seller. https://itch.io/tools/top-sellers/tag-mcp

## 5. Why Spritelathe won

1. **It has a channel with visible buyers.** itch.io's tool lists are the only channel found tonight where recent small entrants, some with AI-assisted code, show ratings from buyers. Sprite tools are the clearest case among tools made for people.
2. **It can be built and checked here.** The renderer runs on the CPU and gives the same pixels for the same input. The output is images, which tests can compare. It needs no game engine, GPU, account or API key.
3. **It needs little upkeep.** A static browser app and a zip. No server, no personal data, no legal text, no yearly update. itch.io handles checkout, delivery and VAT.
4. **There is a gap, but it is narrow.** Price: USD 9 against USD 15 to 20. macOS: Pixor has no Mac download until early 2027, and a browser tool runs on a Mac today (not tested on a real Mac). An MCP server: Pixor's page mentions a command line but no MCP server.

The lead does not depend on the two added criteria. Scored on the owner's seven alone, Spritelathe still ranks first (60.8 against 56.9 for H2). Lowering its two most judgment-heavy scores, Rev and Reach, by one point each leaves 57.5, still first.

## 6. What would have to be true for it to make money

1. **itch.io indexes the page.** The docs say a few business days. Round 1 cites community reports of one to three weeks.
2. **Buyers find it there without promotion.** The top-sellers list follows sales, so the first sales must come from tag, search and browse pages. This is the weakest link. Every rated rival promotes itself in some way: frequent devlogs, a tutorial site, a Steam page, an existing following. The free version on GitHub Pages will not rank in search. It is a demo to link from the store page, not a source of visitors.
3. **The store page shows good output.** Buyers judge a sprite tool by its screenshots within seconds.
4. **Enough buyers prefer cheaper and simpler.** Pixor does more for USD 19.99 and ships a new version every week or two. A tool that never changes will fall behind.
5. **The free tier leaves a reason to pay.** It must be good enough to try, and limited enough that large frames, more directions and batch export are worth USD 9.
6. **The owner answers a bug report now and then.** 3D files vary, and unanswered "my model does not load" comments stop sales. Light work, not zero.
7. **The payout paperwork passes:** a tax interview with a German tax ID, and a PayPal or Payoneer account.

Each sale nets about USD 7.54. How many sales there will be is unknown, and this document does not estimate it.

## 7. What we do not know

- **What any product on the list sells.** itch.io shows no sales figures. List position, rating counts and comment counts are proxies, and they do not move together. Aseprite MCP Pro sits at position 26 with 2 ratings. Miso Editor has 1 rating, yet its seller reports first place among paid Windows tools over 30 days. The only hint of scale: the seller of Puck's Pixelizer (45 ratings) wrote of requesting "over 100" Steam keys for itch.io buyers.
- **The earnings reports found for ordinary itch.io sellers are small.** A maker of games and game-dev tools reports about USD 100 a year (2024). An asset seller reports about USD 50 from some 20 sales. https://spiralatlas.github.io/how-much-i-get-paid-for-my-games-and-game-dev-tools-on-itchio , https://itch.io/post/1501549
- **How big the category is.** One in five entries on one list on one day is not a market size, and itch.io does not publish how the list is ranked. The round-2 channel study expects few sales for an unknown seller who does no promotion. Nothing in the sprite-tool evidence contradicts that.
- **Whether the gap holds.** Pixor already has 4 to 32 directions, normal and depth maps, a command line, export for Aseprite, Godot, Unity and GameMaker, a library of free models, and a new version every week or two. It also promises the same pixels every time. Pixor and PixZels can both be run in the browser on their store pages (what those versions can export was not checked). Miso Editor has an MCP mode. So determinism, the browser and MCP are each matched by a rival, and the macOS gap closes in early 2027.
- **Whether a silent seller can sell.** No example was found of a paid itch.io tool that sold with no promotion at all. Part of the itch.io audience also avoids AI-assisted products.
- **What could not be tested here:** a real purchase and download, real Mac and Windows machines, the range of FBX files in the wild, import into Unity or Godot.
- **German tax and trade-registration duties** for this income were not researched. Ask a tax adviser before the first payout.
- **Corrections to tonight's own notes.** An earlier summary counted every comment twice (PixZels 220, Puck's Pixelizer 166, Miso Editor 62, Pixor 40). The saved pages show 105 and 79 comment threads for the first two, and 31 and 20 posts for the last two, half or more of them by the sellers. The same summary called five tools "3D model to sprite" converters. Only Pixor is built around that one job. PixelOver and Miso Editor include it among other functions, PixZels starts from 2D pixel art, and Puck's Pixelizer only pixelates textures.
- **The scores are judgments** made by AI agents after one night of desk research. The order below first place changes with the weights.

## 8. Where the evidence is

- `data/research_all.json`: round 1. Sixteen records with demand evidence, competitors, prices, owner steps, failure mode, unknowns and the researchers' own scores.
- `data/round2.json`: round 2. Five records: four agent tools and the itch.io channel study.
- `data/itch_top_selling_tools_2026-12-03.json`: the 108 top-selling tools in order, and the facts read from six sprite-tool pages.
