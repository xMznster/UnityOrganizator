// Preset palettes. Every third-party palette was checked value by value against the
// .hex download on lospec.com (https://lospec.com/palette-list/<id>.hex) on 2026-12-04.
// Colour lists are kept in the order Lospec publishes them. The "Spritelathe" ramps
// are our own: lightness steps in OKLab with a hue shift from cool shadows to warm
// highlights.

/**
 * @type {ReadonlyArray<{ id: string, name: string, author: string, colors: string[], source: string }>}
 */
export const PALETTES = [
  {
    id: 'pico-8',
    name: 'PICO-8',
    author: 'Lexaloffle Games (Joseph White)',
    source: 'https://lospec.com/palette-list/pico-8',
    colors: [
      '#000000', '#1d2b53', '#7e2553', '#008751', '#ab5236', '#5f574f', '#c2c3c7', '#fff1e8',
      '#ff004d', '#ffa300', '#ffec27', '#00e436', '#29adff', '#83769c', '#ff77a8', '#ffccaa',
    ],
  },
  {
    id: 'dawnbringer-16',
    name: 'DawnBringer 16',
    author: 'DawnBringer',
    source: 'https://lospec.com/palette-list/dawnbringer-16',
    colors: [
      '#140c1c', '#442434', '#30346d', '#4e4a4e', '#854c30', '#346524', '#d04648', '#757161',
      '#597dce', '#d27d2c', '#8595a1', '#6daa2c', '#d2aa99', '#6dc2ca', '#dad45e', '#deeed6',
    ],
  },
  {
    id: 'dawnbringer-32',
    name: 'DawnBringer 32',
    author: 'DawnBringer',
    source: 'https://lospec.com/palette-list/dawnbringer-32',
    colors: [
      '#000000', '#222034', '#45283c', '#663931', '#8f563b', '#df7126', '#d9a066', '#eec39a',
      '#fbf236', '#99e550', '#6abe30', '#37946e', '#4b692f', '#524b24', '#323c39', '#3f3f74',
      '#306082', '#5b6ee1', '#639bff', '#5fcde4', '#cbdbfc', '#ffffff', '#9badb7', '#847e87',
      '#696a6a', '#595652', '#76428a', '#ac3232', '#d95763', '#d77bba', '#8f974a', '#8a6f30',
    ],
  },
  {
    id: 'sweetie-16',
    name: 'Sweetie 16',
    author: 'GrafxKid',
    source: 'https://lospec.com/palette-list/sweetie-16',
    colors: [
      '#1a1c2c', '#5d275d', '#b13e53', '#ef7d57', '#ffcd75', '#a7f070', '#38b764', '#257179',
      '#29366f', '#3b5dc9', '#41a6f6', '#73eff7', '#f4f4f4', '#94b0c2', '#566c86', '#333c57',
    ],
  },
  {
    id: 'endesga-32',
    name: 'Endesga 32',
    author: 'ENDESGA',
    source: 'https://lospec.com/palette-list/endesga-32',
    colors: [
      '#be4a2f', '#d77643', '#ead4aa', '#e4a672', '#b86f50', '#733e39', '#3e2731', '#a22633',
      '#e43b44', '#f77622', '#feae34', '#fee761', '#63c74d', '#3e8948', '#265c42', '#193c3e',
      '#124e89', '#0099db', '#2ce8f5', '#ffffff', '#c0cbdc', '#8b9bb4', '#5a6988', '#3a4466',
      '#262b44', '#181425', '#ff0044', '#68386c', '#b55088', '#f6757a', '#e8b796', '#c28569',
    ],
  },
  {
    id: 'endesga-64',
    name: 'Endesga 64',
    author: 'ENDESGA',
    source: 'https://lospec.com/palette-list/endesga-64',
    colors: [
      '#ff0040', '#131313', '#1b1b1b', '#272727', '#3d3d3d', '#5d5d5d', '#858585', '#b4b4b4',
      '#ffffff', '#c7cfdd', '#92a1b9', '#657392', '#424c6e', '#2a2f4e', '#1a1932', '#0e071b',
      '#1c121c', '#391f21', '#5d2c28', '#8a4836', '#bf6f4a', '#e69c69', '#f6ca9f', '#f9e6cf',
      '#edab50', '#e07438', '#c64524', '#8e251d', '#ff5000', '#ed7614', '#ffa214', '#ffc825',
      '#ffeb57', '#d3fc7e', '#99e65f', '#5ac54f', '#33984b', '#1e6f50', '#134c4c', '#0c2e44',
      '#00396d', '#0069aa', '#0098dc', '#00cdf9', '#0cf1ff', '#94fdff', '#fdd2ed', '#f389f5',
      '#db3ffd', '#7a09fa', '#3003d9', '#0c0293', '#03193f', '#3b1443', '#622461', '#93388f',
      '#ca52c9', '#c85086', '#f68187', '#f5555d', '#ea323c', '#c42430', '#891e2b', '#571c27',
    ],
  },
  {
    id: 'aap-64',
    name: 'AAP-64',
    author: 'Adigun A. Polack',
    source: 'https://lospec.com/palette-list/aap-64',
    colors: [
      '#060608', '#141013', '#3b1725', '#73172d', '#b4202a', '#df3e23', '#fa6a0a', '#f9a31b',
      '#ffd541', '#fffc40', '#d6f264', '#9cdb43', '#59c135', '#14a02e', '#1a7a3e', '#24523b',
      '#122020', '#143464', '#285cc4', '#249fde', '#20d6c7', '#a6fcdb', '#ffffff', '#fef3c0',
      '#fad6b8', '#f5a097', '#e86a73', '#bc4a9b', '#793a80', '#403353', '#242234', '#221c1a',
      '#322b28', '#71413b', '#bb7547', '#dba463', '#f4d29c', '#dae0ea', '#b3b9d1', '#8b93af',
      '#6d758d', '#4a5462', '#333941', '#422433', '#5b3138', '#8e5252', '#ba756a', '#e9b5a3',
      '#e3e6ff', '#b9bffb', '#849be4', '#588dbe', '#477d85', '#23674e', '#328464', '#5daf8d',
      '#92dcba', '#cdf7e2', '#e4d2aa', '#c7b08b', '#a08662', '#796755', '#5a4e44', '#423934',
    ],
  },
  {
    id: 'resurrect-64',
    name: 'Resurrect 64',
    author: 'Kerrie Lake',
    source: 'https://lospec.com/palette-list/resurrect-64',
    colors: [
      '#2e222f', '#3e3546', '#625565', '#966c6c', '#ab947a', '#694f62', '#7f708a', '#9babb2',
      '#c7dcd0', '#ffffff', '#6e2727', '#b33831', '#ea4f36', '#f57d4a', '#ae2334', '#e83b3b',
      '#fb6b1d', '#f79617', '#f9c22b', '#7a3045', '#9e4539', '#cd683d', '#e6904e', '#fbb954',
      '#4c3e24', '#676633', '#a2a947', '#d5e04b', '#fbff86', '#165a4c', '#239063', '#1ebc73',
      '#91db69', '#cddf6c', '#313638', '#374e4a', '#547e64', '#92a984', '#b2ba90', '#0b5e65',
      '#0b8a8f', '#0eaf9b', '#30e1b9', '#8ff8e2', '#323353', '#484a77', '#4d65b4', '#4d9be6',
      '#8fd3ff', '#45293f', '#6b3e75', '#905ea9', '#a884f3', '#eaaded', '#753c54', '#a24b6f',
      '#cf657f', '#ed8099', '#831c5d', '#c32454', '#f04f78', '#f68181', '#fca790', '#fdcbb0',
    ],
  },
  {
    id: 'apollo',
    name: 'Apollo',
    author: 'AdamCYounis',
    source: 'https://lospec.com/palette-list/apollo',
    colors: [
      '#172038', '#253a5e', '#3c5e8b', '#4f8fba', '#73bed3', '#a4dddb', '#19332d', '#25562e',
      '#468232', '#75a743', '#a8ca58', '#d0da91', '#4d2b32', '#7a4841', '#ad7757', '#c09473',
      '#d7b594', '#e7d5b3', '#341c27', '#602c2c', '#884b2b', '#be772b', '#de9e41', '#e8c170',
      '#241527', '#411d31', '#752438', '#a53030', '#cf573c', '#da863e', '#1e1d39', '#402751',
      '#7a367b', '#a23e8c', '#c65197', '#df84a5', '#090a14', '#10141f', '#151d28', '#202e37',
      '#394a50', '#577277', '#819796', '#a8b5b2', '#c7cfcc', '#ebede9',
    ],
  },
  {
    id: 'nintendo-gameboy-bgb',
    name: 'Game Boy DMG greens (BGB)',
    author: 'Nintendo hardware; values from the BGB emulator',
    source: 'https://lospec.com/palette-list/nintendo-gameboy-bgb',
    colors: [
      '#081820', '#346856', '#88c070', '#e0f8d0',
    ],
  },
  {
    id: 'kirokaze-gameboy',
    name: 'Kirokaze Gameboy',
    author: 'Kirokaze',
    source: 'https://lospec.com/palette-list/kirokaze-gameboy',
    colors: [
      '#332c50', '#46878f', '#94e344', '#e2f3e4',
    ],
  },
  {
    id: 'ice-cream-gb',
    name: 'Ice Cream GB',
    author: 'Kerrie Lake',
    source: 'https://lospec.com/palette-list/ice-cream-gb',
    colors: [
      '#7c3f58', '#eb6b6f', '#f9a875', '#fff6d3',
    ],
  },
  {
    id: 'color-graphics-adapter',
    name: 'CGA 16 colours',
    author: 'IBM',
    source: 'https://lospec.com/palette-list/color-graphics-adapter',
    colors: [
      '#000000', '#555555', '#aaaaaa', '#ffffff', '#0000aa', '#5555ff', '#00aa00', '#55ff55',
      '#00aaaa', '#55ffff', '#aa0000', '#ff5555', '#aa00aa', '#ff55ff', '#aa5500', '#ffff55',
    ],
  },
  {
    id: '1bit-black-and-white',
    name: '1-bit black and white',
    author: 'Traditional',
    source: 'https://lospec.com/palette-list/1bit-black-and-white',
    colors: [
      '#000000', '#ffffff',
    ],
  },
  {
    id: 'spritelathe-ember-8',
    name: 'Spritelathe Ember 8',
    author: 'Spritelathe',
    source: 'Spritelathe',
    colors: [
      '#29081a', '#5a092a', '#8b172d', '#b73726', '#da6121', '#f1913e', '#fdc278', '#fdf1d7',
    ],
  },
  {
    id: 'spritelathe-moss-8',
    name: 'Spritelathe Moss 8',
    author: 'Spritelathe',
    source: 'Spritelathe',
    colors: [
      '#001c1f', '#003e39', '#006049', '#008254', '#3ba25e', '#82bf72', '#beda97', '#f1f5de',
    ],
  },
  {
    id: 'spritelathe-tide-8',
    name: 'Spritelathe Tide 8',
    author: 'Spritelathe',
    source: 'Spritelathe',
    colors: [
      '#14122a', '#222b5b', '#254a8a', '#1e6eb0', '#2095cd', '#4abbe1', '#87deef', '#def8f9',
    ],
  },
  {
    id: 'spritelathe-slate-8',
    name: 'Spritelathe Slate 8',
    author: 'Spritelathe',
    source: 'Spritelathe',
    colors: [
      '#14161a', '#293138', '#3f5054', '#5b6f6d', '#7e8f86', '#a6afa1', '#cfcfc3', '#f4f1ee',
    ],
  },
  {
    id: 'spritelathe-quartet-32',
    name: 'Spritelathe Quartet 32',
    author: 'Spritelathe',
    source: 'Spritelathe',
    colors: [
      '#29081a', '#5a092a', '#8b172d', '#b73726', '#da6121', '#f1913e', '#fdc278', '#fdf1d7',
      '#001c1f', '#003e39', '#006049', '#008254', '#3ba25e', '#82bf72', '#beda97', '#f1f5de',
      '#14122a', '#222b5b', '#254a8a', '#1e6eb0', '#2095cd', '#4abbe1', '#87deef', '#def8f9',
      '#14161a', '#293138', '#3f5054', '#5b6f6d', '#7e8f86', '#a6afa1', '#cfcfc3', '#f4f1ee',
    ],
  },
];

/** Preset by id, or null. */
export function getPalette(id) {
  return PALETTES.find((p) => p.id === id) ?? null;
}
