# Spritelathe FAQ

For buyers. Can be pasted into the itch.io page, a devlog post, or a reply.
Every statement here was checked against the 1.0.0 build on 2026-12-04. Where something was not tested, the answer says so. No `[VERIFY]` items are left in this file.

## Basics

**1. What is Spritelathe?**
A tool that renders 3D models as pixel-art sprite sheets. You load a model, choose camera, directions, animation and style, and export a PNG sheet with a JSON file.

**2. Who is it for?**
2D game developers who can find or make a 3D model faster than they can draw every direction by hand. Game jam teams. People who want to turn CC0 3D packs or their own animated models into sprites.

**3. Which engines does it work with?**
Any engine that can cut a uniform grid by cell size. The sheet is a plain PNG. Every frame has the same size. The JSON lists frame size, clips and directions. What we tested ourselves: Phaser 3 and Phaser 4 load the grid and Pro's Aseprite-style JSON, and PixiJS 8 loads the Aseprite-style JSON. The Help has import steps for Godot, Unity and GameMaker; we did not run those engines.

**4. Does it use generative AI?**
No. The tool contains no generative AI and does not invent images. It renders the model you load. The source code was written with AI assistance; that is disclosed on the itch.io page.

**5. Are my models uploaded anywhere?**
No. Loading, rendering and export happen in your browser on your computer. There is no account and no server that receives your files.

## Input

**6. Which file formats can I load?**
GLB, glTF, FBX and OBJ. GLB is the most reliable, because it is one file with textures inside, and it is the best-tested format: all sample models are GLB. FBX and OBJ are covered by small test files only. Textures must be PNG or JPEG. Draco or meshopt compression and KTX2 textures are not supported.

**7. Can I use Mixamo animations?**
FBX with separate animation files is supported, but it was not tested with Mixamo exports. Drop the character FBX and the animation FBX files in together; each animation file becomes a clip. Try it in the free version before you buy. If it fails, converting to GLB (for example with Blender) usually helps. Mixamo's own terms decide what you may do with the result; read them.

**8. My glTF has separate .bin and texture files. What do I do?**
Drop all files in together: the `.gltf`, the `.bin` and the images. Or convert to GLB first.

**9. My model has no animation. Is that a problem?**
No. You get a static sprite in every direction. This is the normal case for props, vehicles and buildings.

**10. Is there a size limit for models?**
No fixed limit. The renderer runs on the CPU, so very detailed models render slowly. Models made for games work best. The sample models have up to about 6,000 triangles. Models above about 10,000 triangles were not measured.

## Output

**11. What exactly do I get?**
A PNG sprite sheet on a uniform grid, a JSON file that describes it, and a GIF preview. Pro adds normal-map and depth-map sheets, single frames as ZIP, and Aseprite-style JSON.

**12. How is the sheet laid out?**
All frames have the same size. Each row is one direction, each column is one frame of the animation. The first row is the model facing the viewer; for 8 directions the rows are S, SW, W, NW, N, NE, E, SE. A model without animation becomes a single row with one frame per direction. With several clips in one export (Pro) the clips sit side by side in the same rows. The JSON states the frame size (`frame.width`, `frame.height`), the grid (`sheets[0].columns`, `sheets[0].rows`), the directions and, for every clip, its frame count and `fps`.

**13. Which palettes are included?**
19 palettes are built in, among them PICO-8, Game Boy greens, DawnBringer 16 and 32, Endesga 32 and 64 and Sweetie 16. You can also use your own palette (paste hex colours or load a palette file) or let the tool reduce the colours automatically.

**14. What are the normal and depth maps for?**
For 2D lighting in engines that support normal maps on sprites. They are optional. Pro only. The maps have the same grid as the colour sheet. We did not test them inside an engine.

**15. Will I get the same result next week or on another computer?**
The renderer does not use the GPU and uses no random numbers, so the same model, settings and Spritelathe version give the same pixels each time. In our tests a Chromium browser and the command-line tool (Node.js 22) on Linux wrote byte-identical files. Firefox, Safari, Windows and macOS were not compared, so identical output there is expected but not confirmed.

## Free and Pro

**16. What does the free version include?**
The browser app with frames up to 96 px, 1, 4 or 8 directions, one clip per export, and PNG, JSON and GIF export.

**17. What does Pro add?**
An offline app in one HTML file, frames up to 512 px, 16 and 32 directions, all clips in one export, batch export, normal and depth maps, frames as ZIP, Aseprite-style JSON, a command-line tool, an MCP server, an agent skill, and all 1.x updates.

**18. Is Pro a subscription?**
No. You pay once. USD 9 is the minimum; itch.io lets you pay more if you want to.

**19. Can I use sprites from the free version in a commercial game?**
Yes. No attribution is needed. The free version adds no watermark. The licence of the 3D model you used still applies.

**20. Do I have to credit Spritelathe?**
No.

**21. Are updates included?**
All 1.x updates are included. Download the new zip from the itch.io page or your itch.io library.

## Pro, technical

**22. How do I install Pro?**
Unzip `spritelathe-pro-1.0.0.zip` and open `spritelathe.html` in your browser. There is no installer. `README.md` in the zip explains the rest.

**23. Does Pro need an internet connection?**
No. `spritelathe.html` holds the whole app and four sample models. Its content security policy forbids network requests, and it is tested from a local file with the network blocked. The command-line tool and the MCP server make no network requests either.

**24. Does it run on Windows, macOS and Linux?**
It should, but only Linux was tested. The app was tested in a Chromium-based browser on Linux. The command-line tool and the MCP server are plain Node.js scripts for Node.js 18 or newer and were tested with Node.js 22 on Linux. Windows, macOS, Firefox and Safari were not tested yet. Nothing in the download is specific to one operating system.

**25. What is the command-line tool for?**
For rendering sheets from a script, for example in a build step, without opening the app. It uses the same renderer as the app; in our tests both wrote identical files.

**26. What is the MCP server for?**
It lets an AI coding agent that supports the Model Context Protocol render sprite sheets with Spritelathe on your machine. It is covered by automated protocol tests; it was not tried with a real agent application yet. If you do not use such agents, you can ignore it.

**27. Does it work on a phone or tablet?**
It is made for desktop browsers. The layout adapts to a phone-sized screen, and that was checked in a desktop browser's phone emulation at 390 px width. No real phone or tablet was tested.

## Buying and support

**28. How do I get a refund?**
Payments are handled by itch.io. Contact itch.io support at https://itch.io/support with your purchase e-mail address.

**29. I bought Pro but cannot find the download.**
Look for the e-mail from support@itch.io; it links to your download page. If you bought while logged in, the purchase is in your itch.io library. Otherwise use itch.io's "Resend my download links" form on https://itch.io/docs/buying/already-bought

**30. Where do I report a bug?**
In the comments on the itch.io page. Please name the file format, your browser, and what you expected. One person maintains Spritelathe in their spare time, so replies can take a few days.

**31. Can I get the source code?**
Yes. The Pro download includes the readable source of the engine, the app, the command-line tool and the MCP server in the folder `source/`. You may read and change it for your own use. You may not redistribute it. `source/README.md` shows how to rebuild the command-line tool after a change.
