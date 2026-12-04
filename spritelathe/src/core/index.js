// Public API of the Spritelathe core. Pure ES modules: no DOM, no Node built-ins, no three.js.

export {
  CONFIG_VERSION, GROUPS, SCHEMA, STYLE_PRESETS, CAMERA_PRESETS, TIERS,
  defaultConfig, validateConfig, mergeConfig, applyTier, applyStylePreset, applyCameraPreset,
  describeSchema, configJsonSchema, getOption, setOption, styleFromConfig, configFromStyle, configPaletteColors,
} from './config.js';
export { TOOL_VERSION, planJob, renderJob, preparePalette, renderPreviewFrame } from './pipeline.js';
export { STYLE_DEFAULTS, resolveStyle, renderFrame, createScratch, groundFromSoup } from './render.js';
export {
  DIRECTION_COUNTS, PITCH_PRESETS, directionYaws, directionNames, directions, yawName, frameBounds, groundFromBounds,
} from './camera.js';
export {
  hexToRgb, rgbToHex, paletteFromHexList, paletteToHexList, srgbToOklab, oklabToSrgb, buildPalette, applyPalette,
  nearestPaletteIndex, parsePalette, paletteFromImage, serializePalette,
} from './palette.js';
export { PALETTES, getPalette } from './palettes-data.js';
export { layoutSheet, composeSheet, trimBounds, cropFrames, toNativeJson, toAsepriteJson } from './sheet.js';
export { encodePng, decodePng } from './codecs/png.js';
export { encodeGif } from './codecs/gif.js';
export { createZip } from './codecs/zip.js';
