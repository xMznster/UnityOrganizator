# Spritelathe FAQ

For buyers. Can be pasted into the itch.io page, a devlog post, or a reply.
`[VERIFY]` marks statements that depend on the finished build and must be checked before publishing.

## Basics

**1. What is Spritelathe?**
A tool that renders 3D models as pixel-art sprite sheets. You load a model, choose camera, directions, animation and style, and export a PNG sheet with a JSON file.

**2. Who is it for?**
2D game developers who can find or make a 3D model faster than they can draw every direction by hand. Game jam teams. People who want to turn CC0 3D packs or Mixamo animations into sprites.

**3. Which engines does it work with?**
Any engine that can cut a uniform grid: Godot, Unity, GameMaker, Phaser, PixiJS, Defold, LÖVE, MonoGame and others. The sheet is a plain PNG. Every frame has the same size. The JSON lists frame size, clips and directions.

**4. Does it use generative AI?**
No. The tool contains no generative AI and does not invent images. It renders the model you load. The source code was written with AI assistance; that is disclosed on the itch.io page.

**5. Are my models uploaded anywhere?**
No. Loading, rendering and export happen in your browser on your computer. There is no account and no server that receives your files.

## Input

**6. Which file formats can I load?**
GLB, glTF, FBX and OBJ. GLB is the most reliable, because it is one file with textures inside.

**7. Can I use Mixamo animations?**
Yes. Download the character and the animations as FBX and drop the files in together. Animation files that are separate from the model are supported. Mixamo's own terms decide what you may do with the result; read them.

**8. My glTF has separate .bin and texture files. What do I do?**
Drop all files in together: the `.gltf`, the `.bin` and the images. Or convert to GLB first.

**9. My model has no animation. Is that a problem?**
No. You get a static sprite in every direction. This is the normal case for props, vehicles and buildings.

**10. Is there a size limit for models?**
No fixed limit. The renderer runs on the CPU, so very detailed models render slowly. Models made for games work best. [VERIFY: give a tested triangle count if one is known.]

## Output

**11. What exactly do I get?**
A PNG sprite sheet on a uniform grid, a JSON file that describes it, and a GIF preview. Pro adds normal-map and depth-map sheets, single frames as ZIP, and Aseprite-style JSON.

**12. How is the sheet laid out?**
All frames have the same size. Each row is one direction, each column is one frame of the animation. [VERIFY against a real export.] The JSON states frame width, frame height, rows and columns.

**13. Which palettes are included?**
PICO-8, Game Boy, DawnBringer, Endesga and Sweetie 16. You can also use your own palette or let the tool reduce the colours automatically.

**14. What are the normal and depth maps for?**
For 2D lighting in engines that support it, for example Godot's 2D lights or Unity's 2D renderer with normal maps. They are optional. Pro only.

**15. Will I get the same result next week or on another computer?**
Yes. The renderer is deterministic and does not use the GPU. The same model, settings and Spritelathe version give the same pixels.

## Free and Pro

**16. What does the free version include?**
The browser app with frames up to 96 px, 1, 4 or 8 directions, one clip per export, and PNG, JSON and GIF export.

**17. What does Pro add?**
An offline app in one HTML file, frames up to 512 px, 16 and 32 directions, all clips in one export, batch export, normal and depth maps, frames as ZIP, Aseprite-style JSON, a command-line tool, an MCP server, an agent skill, and all 1.x updates.

**18. Is Pro a subscription?**
No. You pay once. USD 9 is the minimum; itch.io lets you pay more if you want to.

**19. Can I use sprites from the free version in a commercial game?**
Yes. No attribution is needed. [VERIFY: the free version adds no watermark.] The licence of the 3D model you used still applies.

**20. Do I have to credit Spritelathe?**
No.

**21. Are updates included?**
All 1.x updates are included. Download the new zip from the itch.io page or your itch.io library.

## Pro, technical

**22. How do I install Pro?**
Unzip the download and open `spritelathe.html` in your browser. There is no installer. [VERIFY file name.]

**23. Does Pro need an internet connection?**
No. [VERIFY: the Pro HTML file makes no network requests.]

**24. Does it run on Windows, macOS and Linux?**
The app runs in a current desktop browser on all three. The command-line tool and the MCP server need Node.js 18 or newer. [VERIFY which systems and browsers were actually tested.]

**25. What is the command-line tool for?**
For rendering sheets from a script, for example in a build step, without opening the app. It uses the same renderer and gives the same pixels as the app.

**26. What is the MCP server for?**
It lets an AI coding agent that supports the Model Context Protocol render sprite sheets with Spritelathe on your machine. If you do not use such agents, you can ignore it.

**27. Does it work on a phone or tablet?**
It is made for desktop browsers. It may open on a tablet, but that is not tested. [VERIFY]

## Buying and support

**28. How do I get a refund?**
Payments are handled by itch.io. Contact itch.io support at https://itch.io/support with your purchase e-mail address.

**29. I bought Pro but cannot find the download.**
Look for the e-mail from support@itch.io; it links to your download page. If you bought while logged in, the purchase is in your itch.io library. Otherwise use itch.io's "Resend my download links" form on https://itch.io/docs/buying/already-bought

**30. Where do I report a bug?**
In the comments on the itch.io page. Please name the file format, your browser, and what you expected. One person maintains Spritelathe in their spare time, so replies can take a few days.

**31. Can I get the source code?**
The Pro download includes the source. You may read and change it for your own use. You may not redistribute it. [VERIFY: the Pro zip contains readable source, not only a bundled file.]
