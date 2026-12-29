# Plan und Stand

| | Meilenstein | Stand |
|---|---|---|
| 1 | Fundament, Navigation, Designsystem, Startbildschirm | fertig |
| 2 | Fahrzeugdatenbank, Detailseiten, Lernkategorien | begonnen: 122 Autos mit Fotos, Detailseiten, 1.481 Motorversionen für alle 122, 20 Technik-Lektionen mit 80 Fragen. Es fehlen Tuning, Geschichte, Motorsport |
| 3 | Quiz-Engine, Fragetypen, Schwierigkeit | begonnen: Autos erkennen, Motor-Experte, Vergleiche, Facelift oder nicht, Technik, Endlos-Modus, drei Stufen, Wiederholung je Thema. Es fehlen Details am Foto und Motorgeräusche |
| 4 | XP, Level, Erfolge, Serie | fertig: XP, Level, Titel, 38 Erfolge, Serie, Tagesaufgaben, Wochenmissionen, Tagesbonus |
| 5 | Garage | begonnen: Freischalten, Filter. Es fehlt das Freischalten über Lernziele |
| 6 | Werkstatt-Tycoon | 7 Bereiche mit je 5 Stufen, Kosten und Voraussetzungen, Kundenaufträge mit passenden Fragen |
| 7 | Feinschliff, Barrierefreiheit, Leistung | laufend |

Aus Meilenstein 2 bis 5 ist so viel vorgezogen, dass auf dem Startbildschirm jeder Knopf wirklich etwas tut.

## Fehlt und wird in der App nicht vorgetäuscht

- **Weltweite Rangliste:** braucht Konten und Server. Bis dahin vergleicht „Diese Woche“ mit den eigenen Wochen.
- **Märkte:** Die Motordaten folgen den deutschen Tabellen. US- und Japan-Versionen fehlen oft.
- **Motorgeräusche:** es braucht Aufnahmen mit klarer Lizenz.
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

1. Lektionen zu Tuning, Geschichte und Motorsport
2. Quiz mit Details am Foto: Scheinwerfer, Grill, Felgen
3. Besondere Autos über Lernziele freischalten
