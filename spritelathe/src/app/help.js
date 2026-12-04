// Help panel and the "what Pro adds" dialog.

import { TIERS } from '../core/index.js';
import { h, openDialog } from './ui.js';

/* global __TIER__, __VERSION__ */

export function siteInfo() {
  const site = typeof window !== 'undefined' && window.SPRITELATHE_SITE ? window.SPRITELATHE_SITE : {};
  const itchUrl = typeof site.itchUrl === 'string' && /^https?:\/\//i.test(site.itchUrl.trim()) ? site.itchUrl.trim() : '';
  return { itchUrl, priceUsd: typeof site.priceUsd === 'number' ? site.priceUsd : null };
}

/** The itch.io link, or the plain "coming soon" line while no URL is configured. */
export function proLink(className = 'sl-btn sl-btn--primary') {
  const { itchUrl, priceUsd } = siteInfo();
  if (!itchUrl) return h('span', { class: 'prosoon', 'data-pro-soon': '' }, 'Pro version: coming soon on itch.io');
  return h('a', { class: className, href: itchUrl, target: '_blank', rel: 'noopener', 'data-pro-link': '' },
    priceUsd ? `Get Pro on itch.io (USD ${priceUsd}, one time)` : 'Get Pro on itch.io');
}

const TOPICS = {
  'frame.width': 'Frames larger than 96 px are part of Pro.',
  'frame.height': 'Frames larger than 96 px are part of Pro.',
  'camera.directions': '16 and 32 directions are part of Pro.',
  'animation.maxClips': 'Exporting several clips into one sheet is part of Pro.',
  'render.normalMap': 'Normal-map sheets are part of Pro.',
  'render.depthMap': 'Depth-map sheets are part of Pro.',
  'export.framesZip': 'Single frames as a ZIP are part of Pro.',
  'export.asepriteJson': 'Aseprite-style JSON (for Phaser and PixiJS loaders) is part of Pro.',
  batch: 'Batch rendering of many models is part of Pro.',
};

export function openProDialog(topic) {
  const free = TIERS.free;
  const pro = TIERS.pro;
  const body = h('div', { class: 'prodlg' },
    topic && TOPICS[topic] ? h('p', { class: 'prodlg__topic' }, TOPICS[topic]) : null,
    h('p', null, 'The free version is complete for single sprites and has no watermark. Pro adds:'),
    h('ul', { class: 'prodlg__list' },
      h('li', null, `Frames up to ${pro.maxFrameSize} px (free: ${free.maxFrameSize} px)`),
      h('li', null, `${pro.directions.slice(-2).join(' and ')} directions (free: ${free.directions.join(', ')})`),
      h('li', null, 'All animation clips in one export (free: one clip per sheet)'),
      h('li', null, 'Batch mode: many models, same settings, one ZIP'),
      h('li', null, 'Normal-map and depth-map sheets'),
      h('li', null, 'Single frames as ZIP and Aseprite-style JSON'),
      h('li', null, 'Command-line tool, MCP server and agent skill for automated pipelines'),
      h('li', null, 'A single HTML file that works offline')),
    h('p', { class: 'prodlg__cta' }, proLink()));
  return openDialog({ title: 'Spritelathe Pro', body });
}

function kbd(text) {
  return h('kbd', { class: 'sl-kbd' }, text);
}

function section(title, ...children) {
  return h('section', { class: 'help__section' }, h('h3', null, title), children);
}

/** @param {{ frameWidth: number, frameHeight: number, columns: number, rows: number, fps: number, name: string } | null} sheet */
export function openHelpDialog(sheet) {
  const s = sheet || { frameWidth: 64, frameHeight: 64, columns: 9, rows: 8, fps: 8, name: 'sprite' };
  const cell = `${s.frameWidth} x ${s.frameHeight}`;
  const body = h('div', { class: 'help' },
    section('How it works',
      h('ol', null,
        h('li', null, h('strong', null, 'Open a model. '), 'Click "Open model" or drop files anywhere: GLB, glTF with its .bin and textures, FBX (add separate animation FBX files in the same drop), or OBJ with .mtl. GLB is the best-tested format. Nothing is uploaded; the model stays in this browser tab.'),
        h('li', null, h('strong', null, 'Pick a look. '), 'Choose a style, the camera, the number of directions and the clip. The preview shows the exact frames of the export. Hide spare weapons under Model > Parts.'),
        h('li', null, h('strong', null, 'Render the sheet. '), 'Download the PNG, the JSON and the GIF one by one or as one ZIP.')),
      h('p', null, 'The renderer runs on the CPU and uses no random numbers: the same model, settings and Spritelathe version give the same pixels each time. In our tests a Chromium browser and the command-line tool (Node.js) wrote identical files. Other browsers were not compared.')),
    section('Import the sheet into your engine',
      h('p', null, 'The sheet is a uniform grid: one row per direction, one column per frame. With the current settings a cell is ',
        h('strong', { class: 'sl-mono' }, `${cell} px`), `, the sheet has ${s.columns} column${s.columns === 1 ? '' : 's'} and ${s.rows} row${s.rows === 1 ? '' : 's'}, and plays at ${s.fps} frames per second. The JSON file lists every frame, clip and direction.`),
      h('h4', null, 'Godot 4'),
      h('ol', null,
        h('li', null, 'Copy the PNG into the project. In Project Settings > Rendering > Textures set Default Texture Filter to Nearest.'),
        h('li', null, 'Add an AnimatedSprite2D, create a SpriteFrames resource and open it.'),
        h('li', null, `Choose "Add frames from sprite sheet", set Horizontal to ${s.columns} and Vertical to ${s.rows}, then select the frames of one row for each animation.`),
        h('li', null, `Set the animation speed to ${s.fps} FPS.`)),
      h('h4', null, 'Unity'),
      h('ol', null,
        h('li', null, 'Select the PNG. Texture Type: Sprite (2D and UI). Sprite Mode: Multiple. Filter Mode: Point (no filter). Compression: None.'),
        h('li', null, `Open the Sprite Editor, Slice > Type: Grid By Cell Size, Pixel Size ${cell}, then Slice and Apply.`),
        h('li', null, `Select the frames of one row and drag them into the scene to create an animation clip. Set its sample rate to ${s.fps}.`)),
      h('h4', null, 'GameMaker'),
      h('ol', null,
        h('li', null, 'Create a sprite, click Edit Image, then Image > Import Strip Image and choose the PNG.'),
        h('li', null, `Set Frame Width ${s.frameWidth}, Frame Height ${s.frameHeight}, Frames per Row ${s.columns} and Number of Frames ${s.columns} for one direction. Use the vertical cell offset to pick the row.`),
        h('li', null, `Set the sprite speed to ${s.fps} frames per second. Repeat for each direction, or set Sheet layout to "Single row" to get one long strip.`)),
      h('h4', null, 'Phaser 3'),
      h('pre', { class: 'help__code' }, [
        `// game config: { pixelArt: true }`,
        `this.load.spritesheet('${s.name}', '${s.name}.png', { frameWidth: ${s.frameWidth}, frameHeight: ${s.frameHeight} });`,
        ``,
        `// row = direction index, ${s.columns} frames per row`,
        `this.anims.create({`,
        `  key: 'walk-0',`,
        `  frames: this.anims.generateFrameNumbers('${s.name}', { start: 0 * ${s.columns}, end: 0 * ${s.columns} + ${s.columns - 1} }),`,
        `  frameRate: ${s.fps}, repeat: -1`,
        `});`,
      ].join('\n'))),
    section('Keyboard',
      h('dl', { class: 'help__keys' },
        h('dt', null, kbd('Space')), h('dd', null, 'Play or pause the preview'),
        h('dt', null, kbd('←'), ' ', kbd('→')), h('dd', null, 'Previous or next direction'),
        h('dt', null, kbd(','), ' ', kbd('.')), h('dd', null, 'Previous or next frame (while paused)'),
        h('dt', null, kbd('+'), ' ', kbd('-'), ' ', kbd('0')), h('dd', null, 'Zoom in, zoom out, zoom to fit'),
        h('dt', null, kbd('O')), h('dd', null, 'Open model'),
        h('dt', null, kbd('R')), h('dd', null, 'Render sheet'))),
    section('Licence',
      h('p', null, 'Sprites you render with Spritelathe are yours. You may use them in free and commercial games without credit, as far as the licence of your 3D model allows it. The app itself may not be resold or redistributed.'),
      h('p', null, `Spritelathe ${__VERSION__}, ${__TIER__ === 'pro' ? 'Pro' : 'Free'} version. Built with three.js (MIT), fflate (MIT) and jpeg-js (BSD-3-Clause).`)),
    section('Sample credits',
      h('p', null, 'The sample models are in the public domain (CC0 1.0). Thank you to their authors:'),
      h('ul', null,
        h('li', null, 'Knight, Mage, Skeleton warrior, Taxi, Building and Chest: KayKit packs by Kay Lousberg (Adventurers, Skeletons, City Builder Bits, Dungeon Remastered)'),
        h('li', null, 'Robot: "RobotExpressive" by Tomás Laulhé (Quaternius), modified by Don McCurdy'))),
    __TIER__ === 'free' ? section('Pro version', h('p', null, 'Larger frames, 16 and 32 directions, all clips at once, batch mode, normal and depth maps, a command-line tool and an MCP server.'), h('p', null, proLink('sl-btn sl-btn--outline'))) : null);
  return openDialog({ title: 'Help', body, wide: true });
}
