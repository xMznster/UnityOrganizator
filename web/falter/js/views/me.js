// Falter – Ansicht "Ich": Gärtner, Level, Attribute, Talente, Garderobe, Falter-Sammlung.
import { app } from "../ctx.js";
import { icon, esc, on, sheet, toast, plural } from "../ui.js";
import { sfx } from "../sfx.js";
import { attrFlower, falter } from "../emblems.js";
import { longDate } from "../model.js";
import { PERKS, perkRank, FALTER, falterProgress, TITLES } from "../score.js";
import { SKINS, LOOKS } from "../world/creatures.js";

const n = (v) => Math.round(v).toLocaleString("de-DE");
export function render() {
  const { s, ev } = app, l = ev.level, got = Object.keys(ev.falter).length, nx = TITLES.find(([x]) => x > l.n);
  return `<div class="stage tall" data-a="stage"></div><header class="top"><span class="sp"></span><button class="round solid" data-a="wardrobe" aria-label="Garderobe">${icon("t-shirt")}</button><button class="round solid" data-a="settings" aria-label="Einstellungen">${icon("gear-six")}</button></header>
  <div class="panel me"><section class="who"><h1>${esc(s.profile.name) || "Gärtner"}</h1><p class="sub">${ev.title}${nx ? `, ab Level ${nx[0]} ${nx[1]}` : ""}</p><div class="lvl"><b>${l.n}</b><div><div class="bar"><i style="width:${l.prog * 100}%"></i></div><span>${n(l.into)} von ${n(l.need)} bis Level ${l.n + 1}</span></div></div>
      <div class="facts"><div><b>${ev.streak}</b><span>${ev.streak === 1 ? "Tag" : "Tage"} Serie</span></div><div><b>${ev.best}</b><span>beste Serie</span></div><div><b>${ev.counters.kills}</b><span>${ev.counters.kills === 1 ? "Plage" : "Plagen"} besiegt</span></div></div></section>
    <section><div class="head"><h2>Woraus du bestehst</h2></div><p class="sub">Jede gute Sache lässt ein Blütenblatt wachsen.</p>${attrFlower(ev.attrs)}</section>
    <section><div class="head"><h2>Talente</h2><span class="tpts${ev.talents ? " on" : ""}">${ev.talents ? `${plural(ev.talents, "Punkt", "Punkte")} frei` : "kein Punkt frei"}</span></div><p class="sub">Mit jedem Level kommt ein Punkt dazu. Talente wirken ab dem Tag, an dem du sie nimmst.</p>
      <ul class="perks">${PERKS.map((p) => { const r = perkRank(s, p.id), max = r >= p.max; return `<li class="${r ? "has" : ""}">${icon(p.icon)}<div><b>${p.name}</b><span>${p.text(Math.min(p.max, Math.max(1, r)))}</span><span class="lv">${Array.from({ length: p.max }, (_, i) => `<i class="${i < r ? "on" : ""}"></i>`).join("")}</span></div>${max ? `<em>voll</em>` : `<button class="round ${ev.talents ? "fill" : ""}" data-a="perk|${p.id}" ${ev.talents ? "" : `aria-disabled="true"`} aria-label="${p.name} lernen">${icon("plus")}</button>`}</li>`; }).join("")}</ul></section>
    <section><div class="head"><h2>Falter</h2><span class="sub">${got} von ${FALTER.length}</span></div><p class="sub">Man kann sie nicht kaufen und nicht fangen. Sie kommen, wenn der Garten stimmt.</p>
      <div class="coll">${FALTER.map((f) => { const d = ev.falter[f.id], [a, z] = falterProgress(ev, f.id); return `<button data-a="fal|${f.id}" class="${d ? "got" : ""}">${falter(f.id)}<b>${d ? f.name : "Noch fort"}</b>${d ? "" : `<span class="pg"><i style="width:${Math.min(100, (a / z) * 100)}%"></i></span>`}</button>`; }).join("")}</div></section></div>`;
}
const HAIR = ["#1c1512", "#3b2417", "#6e4226", "#a8662e", "#d9a550", "#efd9a0", "#b5402a", "#8c8c94", "#ff7ac0", "#5ac8f0", "#8fdc5a", "#8a5ae0"], CLOTH = ["#e8371e", "#ff8a2b", "#ffb800", "#5fa83c", "#1f7a6c", "#2c7be0", "#2c4a7c", "#6a3fb0", "#ff8fc0", "#f4efe2", "#8a8f98", "#1d1b22"];
const dots = (key, list, cur) => `<div class="sw">${list.map((c, i) => `<button data-a="look|${key}|${key === "skin" ? i : c}" style="--c:${c}" class="${String(cur) === String(key === "skin" ? i : c) ? "on" : ""}" aria-label="Farbe ${i + 1}"></button>`).join("")}</div>`;
const opts = (key, list, cur, lvl) => `<div class="chips">${list.map(([id, name, l]) => `<button data-a="look|${key}|${id}" class="${cur === id ? "on" : ""}${l > lvl ? " locked" : ""}">${l > lvl ? icon("lock-simple") : ""}${name}${l > lvl ? `<small>Level ${l}</small>` : ""}</button>`).join("")}</div>`;
export const lookForm = () => { const l = app.s.profile.look, v = app.ev.level.n; return `<h3>Haut</h3>${dots("skin", SKINS, l.skin)}<h3>Frisur</h3>${opts("hair", LOOKS.hair, l.hair, v)}<h3>Haarfarbe</h3>${dots("hairColor", HAIR, l.hairColor)}<h3>Kopf</h3>${opts("hat", LOOKS.hat, l.hat, v)}<h3>In der Hand</h3>${opts("tool", LOOKS.tool, l.tool, v)}<h3>Oberteil</h3>${dots("top", CLOTH, l.top)}<h3>Latzhose</h3>${dots("legs", CLOTH, l.legs)}`; };
on({
  wardrobe: () => { document.getElementById("view").scrollTop = 0; sheet("wardrobe", lookForm, { title: "Garderobe", bare: true, cls: "half" }); },
  look: (a) => { const [k, v] = a.split("|"), o = LOOKS[k]?.find((x) => x[0] === v); if (o && o[2] > app.ev.level.n) { sfx("no"); return toast(`${o[1]} gibt es ab Level ${o[2]}.`, { ic: "lock-simple" }); } app.commit((s) => { s.profile.look[k] = k === "skin" ? +v : v; }); sfx("tick"); app.world?.gard?.wave(); },
  perk: (id) => { const p = PERKS.find((x) => x.id === id); if (app.ev.talents < 1) return; app.commit((s) => s.perks.push({ id, d: app.today })); sfx("up"); toast(`${p.name}: ${p.text(perkRank(app.s, id))}`, { ic: p.icon }); },
  fal: (id) => { const f = FALTER.find((x) => x.id === id), d = app.ev.falter[id], [a, z] = falterProgress(app.ev, id); sheet("fal", () => `<div class="fbig${d ? "" : " off"}">${falter(id, { flap: !!d })}</div><p class="lead">${d ? `Gekommen am ${longDate(d)}.` : "Dieser Falter war noch nicht hier."}</p><dl class="calc"><div><dt>${f.how}</dt><dd>${n(Math.min(a, z))} / ${n(z)}</dd></div></dl>`, { title: d ? f.name : "Unbekannter Falter", cls: "small" }); },
});
