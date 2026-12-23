// Falter – Texte für Benachrichtigungen. Klassisches Skript, weil App und Service Worker es gemeinsam nutzen.
// Bekommt nur eine kleine Zusammenfassung (keine Namen von Gewohnheiten) und gibt { title, body } zurück.
(function (g) {
  const pick = (l, seed) => l[Math.abs(seed) % l.length];
  g.falterMessage = function (sum, now) {
    now = now || new Date();
    const h = now.getHours(), seed = Math.floor(now.getTime() / 864e5) * 7 + h, x = sum || {}, who = x.name ? x.name + ", " : "", up = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    const d = new Date(now.getTime() - (x.dayStart ?? 3) * 36e5), key = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const same = x.d === key, total = same ? x.total : 0, goal = x.goal || 70, left = Math.max(0, goal - total), met = same && x.met, slips = same ? x.slips : 0;
    // Serie, wie sie heute steht: gestern verfehlt heißt null
    const gap = x.d ? Math.round((Date.parse(key) - Date.parse(x.d)) / 864e5) : 0, streak = gap <= 0 ? x.streak || 0 : gap === 1 && x.met ? x.streak : 0;
    if (gap >= 2) return pick([
      { title: "Der Garten steht noch", body: `${gap} Tage ohne dich. Ein einziger Haken reicht, um wieder drin zu sein.` },
      { title: "Unkraut wächst von allein", body: "Blumen nicht. Komm zurück und mach eine Sache. Nur eine." },
    ], seed);
    if (h < 11) return pick([
      { title: up(who + "aufstehen, Bett, Push-ups"), body: "Drei Minuten. Danach hast du schon mehr geschafft als die meisten." },
      { title: "Lauf heute nichts hinterher", body: `Bau weiter. Ziel: ${goal} Punkte.${streak ? ` Serie: ${streak} ${streak === 1 ? "Tag" : "Tage"}.` : ""}` },
      { title: "Der Tag ist noch leer", body: "Fang mit etwas an, das wehtut. Der Rest wird dann leicht." },
      { title: "Disziplin schlägt Laune", body: `Du musst keine Lust haben. Du musst nur anfangen. ${goal} Punkte warten.` },
      { title: "Guten Morgen, Gärtner", body: streak > 2 ? `${streak} Tage am Stück. Heute wird Nummer ${streak + 1}.` : "Heute fängt eine neue Serie an." },
    ], seed);
    if (met) return pick([
      { title: "Tagesziel steht", body: x.harvest && !x.harvested ? `Deine Ernte liegt bereit: ${x.harvest} Punkte.` : "Alles ab jetzt ist Bonus für den Rang." },
      { title: "Sauber gearbeitet", body: `${total} Punkte heute. ${x.next ? `Bis ${x.next} fehlen noch ${x.missing}.` : "Halt das Niveau."}` },
      { title: "Schau mal in den Garten", body: "Da fliegt einer. Du bist ihm nicht mal nachgelaufen." },
    ], seed);
    if (h < 18) return pick([
      { title: total > 0 ? `${total} von ${goal}` : "Halbzeit, null Punkte", body: total > 0 ? `Noch ${left}. Such dir eine Sache aus und mach sie jetzt.` : "Der Tag ist nicht verloren, er hat nur noch nicht angefangen. Eine Sache. Jetzt." },
      { title: "Handy weg, raus gehen", body: "Zehn Minuten draußen zählen auch. Danach abhaken." },
      { title: x.boss ? `Plage: ${x.boss}` : "Kurzer Check", body: x.boss ? "Sie lebt von allem, was du aufschiebst. Hau drauf." : `Noch ${left} Punkte bis zum Ziel.` },
      { title: slips ? "Ein Ausrutscher ist kein Absturz" : "Bisher keine Ausrutscher", body: slips ? "Zwei gute Dinge und das Unkraut ist weg." : "Bleib dabei, die weiße Weste gibt Bonus." },
    ], seed);
    if (streak > 1) return pick([
      { title: `${streak} Tage stehen auf dem Spiel`, body: `Dir fehlen ${left} Punkte. Das schaffst du vor dem Schlafen.` },
      { title: "Lass die Serie nicht reißen", body: `Noch ${left} Punkte. Lesen, Notiz, morgen planen.` },
    ], seed);
    return pick([
      { title: "Tag abschließen", body: total > 0 ? `${total} Punkte. Schreib noch auf, was heute gut war.` : "Schreib wenigstens einen Satz. Morgen fällt es dir leichter." },
      { title: "Bevor du ins Bett gehst", body: `Noch ${left} Punkte bis zum Ziel. Notiz und Erfolgsmomente zählen auch.` },
      { title: "Ehrlich eintragen", body: "Auch das, was nicht gut lief. Nur so funktioniert es." },
    ], seed);
  };
})(typeof self !== "undefined" ? self : globalThis);
