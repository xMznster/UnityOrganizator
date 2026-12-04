// Decode PNG / JPEG texture bytes to straight RGBA without a DOM.
//
// Written for Node (no createImageBitmap / canvas there), but it has no Node built-ins:
// PNG goes through the project's own fflate-based codec and JPEG through jpeg-js, both
// plain JavaScript. loaders.js uses it in the browser too, so a texture decodes to the
// same bytes in the app, the CLI and the MCP server.

import jpeg from 'jpeg-js';
import { decodePng } from '../core/codecs/png.js';

/** 'png' | 'jpeg' | 'webp' | 'gif' | 'bmp' | 'tga' | null, from the first bytes. */
export function sniffImageType(bytes) {
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'png';
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpeg';
  if (bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46
    && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return 'webp';
  if (bytes.length >= 4 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38) return 'gif';
  if (bytes.length >= 2 && bytes[0] === 0x42 && bytes[1] === 0x4d) return 'bmp';
  return null;
}

/**
 * Decode an encoded image.
 * @param {Uint8Array | ArrayBuffer} input  PNG or JPEG file bytes
 * @returns {{ width: number, height: number, data: Uint8ClampedArray }} RGBA, row 0 = top row.
 * Throws an Error with a readable message for other formats or broken files.
 */
export function decodeImage(input) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const type = sniffImageType(bytes);
  if (type === 'png') {
    const image = decodePng(bytes);
    return { width: image.width, height: image.height, data: image.rgba };
  }
  if (type === 'jpeg') {
    const image = jpeg.decode(bytes, { useTArray: true, formatAsRGBA: true, tolerantDecoding: true, maxMemoryUsageInMB: 1024 });
    return {
      width: image.width,
      height: image.height,
      data: new Uint8ClampedArray(image.data.buffer, image.data.byteOffset, image.data.byteLength),
    };
  }
  throw new Error(type ? `${type.toUpperCase()} images cannot be decoded here (use PNG or JPEG)` : 'unknown image format (use PNG or JPEG)');
}
