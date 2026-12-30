// Eine Lernrunde: Frage, Antworten, Rückmeldung, Zusammenfassung.
import { html, icon, photo, gauge, track, tile, soundButton, head, PHOTOS } from "./ui.js";
import * as R from "./core/round.js";
import * as P from "./core/progress.js";
import * as T from "./text.js";
import * as sound from "./sound.js";
import { achievementRow } from "./views.js";

export class Game {
  constructor(app, focus) { this.app = app; this.focus = focus; this.start(); }
  get q() { return this.qs[this.i]; }
  get lives() { return Math.max(0, P.ECONOMY.lives - (this.r.total - this.r.correct)); }
  start() {
    const { cat, p } = this.app;
    this.before = P.level(p.xp).number; this.i = 0; this.chosen = null; this.done = false; this.r = P.newResult(); this.run = (this.run || 0) + 1;
    this.qs = R.buildRound(cat, this.focus, p, this.app.today(), Math.random); this.ready();
  }
  /** Lädt vor, was gleich gebraucht wird. */
  ready() {
    for (const q of this.qs.slice(this.i, this.i + 3)) {
      for (const p of [q.photo, R.wholePhoto(q), ...q.options.map((o) => o.photo)]) if (p) new Image().src = PHOTOS + p.file;
      if (q.kind === "sound") sound.prepare(q.sound.file).catch(() => {});
    }
  }
  choose(id) {
    if (this.chosen != null || this.done || !this.q.options.some((o) => o.id === id)) return;
    P.answer(this.app.p, this.q, id, this.app.today(), Date.now(), this.r);
    this.chosen = id; this.app.save();
  }
  next() {
    if (this.chosen == null || this.done) return;
    sound.stop();
    if (this.focus === "endless") {
      if (!this.lives) return this.end();
      if (this.i + 1 === this.qs.length) this.qs.push(...R.endless(this.app.cat, this.qs.length / R.LENGTH, this.app.p, this.app.today(), Math.random));
    }
    if (this.i + 1 < this.qs.length) { this.i++; this.chosen = null; this.ready(); } else this.end();
  }
  end() {
    if (this.done) return; this.done = true; sound.stop();
    P.finishRound(this.app.cat, this.app.p, this.focus, this.app.today(), Date.now(), this.r);
    P.refillJobs(this.app.cat, this.app.p, Math.random); this.app.save();
  }
  /** Eine abgebrochene Endlos-Runde zählt mit dem, was erreicht wurde. */
  leave() { sound.stop(); if (this.focus === "endless" && this.r.total && !this.done) this.end(); }

  view() { return this.done ? this.summary() : this.question(); }

  bar() {
    const n = this.i + (this.chosen == null ? 0 : 1);
    return html`<header class="rbar"><button class="round" data-act="quit" aria-label="Runde beenden">${icon("x")}</button>
      ${this.focus === "endless"
        ? html`<span class="lives" role="img" aria-label="Noch ${this.lives} Fehler erlaubt">${[0, 1, 2].map((l) => icon("heart", l < this.lives ? "fill" : "off"))}</span><b class="num">${this.r.correct} richtig</b>`
        : html`${track(n, this.qs.length)}<b class="num" aria-label="Frage ${this.i + 1} von ${this.qs.length}">${this.i + 1}/${this.qs.length}</b>`}</header>`;
  }
  question() {
    const q = this.q, open = this.chosen == null;
    return html`<section class="play" data-key="${this.run}-${this.i}">${this.bar()}${q.kind === "compare" ? this.duel(q, open) : this.choices(q, open)}${open ? "" : this.feedback(q)}</section>`;
  }
  media(q, open) {
    if (open && q.kind === "specs") return html`<dl class="sheet" data-key="m">${T.sheet(q.variant).map(([n, v]) => html`<div><dt>${n}</dt><dd class="num">${v}</dd></div>`)}</dl>`;
    if (open && q.kind === "sound") return html`<div class="listen" data-key="s">${soundButton(q.sound.file, sound.player.playing === q.sound.file, "big")}<span>Antippen und zuhören</span></div>`;
    const p = open ? q.photo : R.wholePhoto(q);
    return html`<div class="pic" data-key="p">${photo(p, { alt: T.VIEW[p.view] || "", eager: true })}${q.kind === "sound" && soundButton(q.sound.file, sound.player.playing === q.sound.file)}</div>`;
  }
  choices(q, open) {
    const ctx = T.context(q);
    return html`<div class="media">${this.media(q, open)}</div><div class="ask">${ctx && html`<p>${ctx}</p>`}<h1>${T.prompt(q)}</h1></div>
      <div class="opts">${q.options.map((o) => {
        const right = o.id === q.answerID, state = open ? "" : right ? "right" : o.id === this.chosen ? "wrong" : "dim", sub = !open && o.variant ? `${T.num(o.variant.ps)} PS` : o.subtitle;
        return html`<button class="opt ${state}" data-act="choose" data-arg="${o.id}" ${open ? "" : html`disabled`}><span><b>${T.optionTitle(q, o)}</b>${sub && html`<small class="num">${sub}</small>`}</span>${(state === "right" && icon("check")) || (state === "wrong" && icon("x"))}</button>`;
      })}</div>`;
  }
  duel(q, open) {
    return html`<div class="ask"><h1>${T.prompt(q)}</h1></div><div class="duel">${q.options.map((o) => {
      const right = o.id === q.answerID, state = open ? "" : right ? "right" : o.id === this.chosen ? "wrong" : "";
      return html`<button class="rival ${state}" data-act="choose" data-arg="${o.id}" ${open ? "" : html`disabled`}>${photo(o.photo, { eager: true })}<span class="cap"><span><b>${o.title}</b>${o.subtitle && html`<small>${o.subtitle}</small>`}</span>${!open && html`<strong class="num">${T.metricText(q.metric, o.variant)}</strong>`}</span>${state && html`<em>${icon(right ? "check" : "x")}</em>`}</button>`;
    })}</div>`;
  }
  feedback(q) {
    const right = this.chosen === q.answerID, text = T.explanation(q, right);
    return html`<footer class="feedback" role="status"><p class="${right ? "good" : ""}"><b>${T.verdict(q, right, R.xpOf(q))}</b></p>${text && html`<p class="sub">${text}</p>`}<button class="btn" data-act="next">Weiter</button></footer>`;
  }
  summary() {
    const { cat, p } = this.app, r = this.r, lv = P.level(p.xp), endless = this.focus === "endless", job = r.jobPay != null, lines = [];
    if (job) lines.push(r.jobPay > 0 ? [1, `Auftrag erledigt. Der Kunde zahlt ${T.num(r.jobPay)} Credits.`] : [0, "Zu viele Fehler, der Kunde zahlt nicht. Der nächste wartet schon."]);
    if (endless) lines.push(r.isRecord ? [1, "Das ist dein neuer Rekord."] : [0, `Dein Rekord liegt bei ${r.record}.`]);
    if (lv.number > this.before) lines.push([1, lv.title !== T.titleAt(this.before) ? `Level ${lv.number}, neuer Titel: ${lv.title}` : `Du bist jetzt Level ${lv.number}.`]);
    else if (P.isPerfect(r) && !endless) lines.push([1, `Fehlerfrei. Dafür gibt es ${P.ECONOMY.perfectXP} XP extra.`]);
    else if (!job && !endless) lines.push([0, "Was falsch war, kommt bald wieder dran."]);
    return html`<section class="play over" data-key="over-${this.run}"><div class="scroll">${gauge(lv, "large")}<h1>${endless ? `${r.correct} richtig` : `${r.correct} von ${r.total} richtig`}</h1>${lines.map(([hot, t]) => html`<p class="${hot ? "hot" : "sub"}">${t}</p>`)}
      <div class="two"><div class="card stat"><b class="num">+${T.num(r.xp)}</b><span>XP</span></div><div class="card stat"><b class="num">+${T.num(r.credits)}</b><span>Credits</span></div></div>
      ${r.achievements.length > 0 && html`${head(r.achievements.length === 1 ? "Neuer Erfolg" : "Neue Erfolge")}<div class="card rows">${r.achievements.map((a) => achievementRow(this.app, a))}</div>`}
      ${r.unlocked.length > 0 && html`${head("Neu in der Garage")}<div class="grid">${r.unlocked.map((id) => tile(cat.vehicle(id), T.RARITY[cat.vehicle(id).g.rarity]))}</div>`}</div>
      <footer>${job ? html`<button class="btn" data-act="quit">Zurück zur Werkstatt</button>` : html`<button class="btn" data-act="again">Noch eine Runde</button><button class="plain" data-act="quit">Fertig</button>`}</footer></section>`;
  }
}
