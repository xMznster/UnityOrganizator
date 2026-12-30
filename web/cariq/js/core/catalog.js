// Der Fahrzeugkatalog, verknüpft und geprüft. Die Datei ist dieselbe wie in der iPhone-App (cariq/App/Resources/Catalog).

export const RARITIES = ["common", "uncommon", "rare", "epic", "legendary", "mythic"];
/** So oft muss ein Auto erkannt werden, bis es in der Garage steht. */
export const NEEDED = { common: 2, uncommon: 2, rare: 3, epic: 4, legendary: 5, mythic: 6 };
export const CATEGORIES = ["engine", "boost", "exhaust", "gearbox", "drive", "chassis", "tuning", "history", "motorsport"];

function index(list) {
  const map = new Map();
  for (const x of list) { if (map.has(x.id)) throw new Error(`Katalog: ${x.id} ist doppelt`); map.set(x.id, x); }
  return map;
}

export function loadCatalog(file) {
  if (file.schema !== 1) throw new Error(`Katalog: Schema ${file.schema} ist unbekannt`);
  const makers = index(file.manufacturers), models = index(file.models), engines = index(file.engines), lessons = index(file.lessons || []);
  index(file.powertrains);
  const link = (map, id, from) => { const x = map.get(id); if (!x) throw new Error(`Katalog: ${from} verweist auf ${id}`); return x; };

  const vehicles = file.generations.map((g) => {
    const model = link(models, g.modelID, g.id), maker = link(makers, model.manufacturerID, model.id);
    const shortName = g.code ? `${model.name} ${g.code}` : model.name;
    return {
      id: g.id, g, model, maker, shortName, fullName: `${maker.name} ${shortName}`,
      years: g.productionEnd == null ? `seit ${g.productionStart}` : g.productionEnd === g.productionStart ? `${g.productionStart}` : `${g.productionStart}–${g.productionEnd}`,
      hero: g.photos.find((p) => p.view === "front") || g.photos[0], variants: [],
    };
  });
  const byID = index(vehicles);
  const variants = file.powertrains.map((p) => {
    const v = { id: p.id, badge: p.badge, p, e: link(engines, p.engineID, p.id), ps: Math.round(p.powerKW * 1.3596216) };
    link(byID, p.generationID, p.id).variants.push(v);
    return v;
  });
  const byMaker = new Map(file.manufacturers.map((m) => [m.id, vehicles.filter((v) => v.maker.id === m.id)]));
  return {
    version: file.version, makers: file.manufacturers, vehicles, variants, lessons: file.lessons || [], workshop: file.workshop || {},
    maker: (id) => makers.get(id), vehicle: (id) => byID.get(id), lesson: (id) => lessons.get(id), of: (id) => byMaker.get(id) || [],
  };
}

/** Ohne Akzente und Großschreibung, damit „citroen“ auch Citroën findet. */
export const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const ROMAN = ["", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii"];
/** Jedes Suchwort muss vorkommen; „Golf 7“ findet auch den Golf VII. */
export const matches = (words, name) => words.every((w) => plain(name).includes(w) || (ROMAN[w] && plain(name).split(" ").includes(ROMAN[w])));
