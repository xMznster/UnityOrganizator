// Zeichnet web/falter/icons/logos/*.png aus js/logos.js. Aufruf: NODE_PATH=$(npm root -g) node tools/falter-logos.cjs
const { chromium } = require("playwright"), path = require("path"), fs = require("fs"), root = path.join(__dirname, "../web/falter");
(async () => {
  const { LOGOS, logoSvg } = await import(path.join(root, "js/logos.js")), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 180, height: 180 } });
  fs.mkdirSync(path.join(root, "icons/logos"), { recursive: true });
  for (const l of LOGOS) { await p.setContent(`<style>body{margin:0}svg{display:block;width:180px}</style>${logoSvg(l.id)}`); await p.screenshot({ path: path.join(root, `icons/logos/${l.id}.png`) }); }
  await b.close();
})();
