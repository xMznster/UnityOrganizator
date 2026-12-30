# Plan und Stand

| | Meilenstein | Stand |
|---|---|---|
| 1 | Fundament, Navigation, Designsystem, Startbildschirm | fertig |
| 2 | Fahrzeugdatenbank, Detailseiten, Lernkategorien | begonnen: 122 Autos mit Fotos, Detailseiten, 1.481 Motorversionen für alle 122, 32 Lektionen mit 128 Fragen zu Technik, Tuning, Geschichte und Motorsport |
| 3 | Quiz-Engine, Fragetypen, Schwierigkeit | fertig: Autos erkennen, Motor-Experte, Vergleiche, Facelift oder nicht, Technik, Endlos-Modus, Details am Foto (Scheinwerfer, Grill, Rückleuchte), Auto zu technischen Daten, Auto am Motorsound, drei Stufen, Wiederholung je Thema |
| 4 | XP, Level, Erfolge, Serie | fertig: XP, Level, Titel, 44 Erfolge, Serie, Tagesaufgaben, Wochenmissionen, Tagesbonus |
| 5 | Garage | Freischalten, Filter, 14 besondere Autos über Lernziele |
| 6 | Werkstatt-Tycoon | 7 Bereiche mit je 5 Stufen, Kosten und Voraussetzungen, Kundenaufträge mit passenden Fragen |
| 7 | Feinschliff, Barrierefreiheit, Leistung | laufend |

Aus Meilenstein 2 bis 5 ist so viel vorgezogen, dass auf dem Startbildschirm jeder Knopf wirklich etwas tut.

## Fehlt und wird in der App nicht vorgetäuscht

- **Weltweite Rangliste:** braucht Konten und Server. Bis dahin vergleicht „Diese Woche“ mit den eigenen Wochen.
- **Märkte:** Die Motordaten folgen den deutschen Tabellen. US- und Japan-Versionen fehlen oft.
- **Motorgeräusche für alle Autos:** Bisher haben zwölf Autos eine Aufnahme. Infrage kommt nur, was sicher zu einer Baureihe gehört und in Titel oder Beschreibung keinen Nachrüst-Auspuff nennt.
  Weitere passende Dateien stehen als `WANTED` in `tools/sounds.py`; Wikimedia Commons gab sie beim Bauen nicht heraus (HTTP 429). Mehrere stammen aus YouTube-Videos unter CC BY, deren Lizenz Commons noch nicht gegengeprüft hat.
- **Cloud, Push, Abos, Mehrspieler:** vorbereitet durch `ProgressRepository` und den austauschbaren Katalog, nicht gebaut.

## Risiken

| Risiko | Umgang |
|---|---|
| Falsche Fahrzeugdaten | Quelle und Prüfstatus an jedem Eintrag, automatischer Abgleich |
| Falsch einsortierte Fotos | Sichtprüfung, Quelle ist unter jedem Foto verlinkt |
| Bildrechte im öffentlichen Repository | nur freie Lizenzen, das Werkzeug lehnt andere ab |
| Kein Mac | CI baut, testet und liefert die IPA. Signieren läuft am PC |
| App-Größe bei Tausenden Autos | WebP, später Katalog und Fotos nachladen |

## Als Nächstes

Die geplanten Bausteine ohne Server sind gebaut. Sinnvoll wären jetzt:

1. App auf einem echten iPhone durchspielen, bisher lief sie nur im Simulator
2. Mehr Autos, dazu passende Aufnahmen
3. Entscheiden, ob Konten und Server gewünscht sind; davon hängen Rangliste, Cloud und Mehrspieler ab
