# Plan und Stand

| | Meilenstein | Stand |
|---|---|---|
| 1 | Fundament, Navigation, Designsystem, Startbildschirm | fertig |
| 2 | Fahrzeugdatenbank, Detailseiten, Lernkategorien | begonnen: 122 Autos mit Fotos, Detailseiten, 1.475 Motorversionen für 121 Autos. Es fehlen Technik-Lektionen |
| 3 | Quiz-Engine, Fragetypen, Schwierigkeit | begonnen: Autos erkennen, Motor-Experte, Facelift oder nicht, drei Stufen, Wiederholung je Thema. Es fehlen die übrigen Modi |
| 4 | XP, Level, Erfolge, Serie | begonnen: XP, Level, Serie, Tagesaufgaben, Tagesbonus. Es fehlen Erfolge, Titel, Wochenmissionen |
| 5 | Garage | begonnen: Freischalten, Filter. Es fehlt das Freischalten über Lernziele |
| 6 | Werkstatt-Tycoon | offen, der Tab sagt das |
| 7 | Feinschliff, Barrierefreiheit, Leistung | laufend |

Aus Meilenstein 2 bis 5 ist so viel vorgezogen, dass auf dem Startbildschirm jeder Knopf wirklich etwas tut.

## Fehlt und wird in der App nicht vorgetäuscht

- **Weltweite Rangliste:** braucht Konten und Server. Bis dahin vergleicht „Diese Woche“ mit den eigenen Wochen.
- **Motordaten des Ford Mustang I:** kein Artikel mit brauchbaren kW-Angaben. Die Detailseite sagt das.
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

1. Vergleiche: Welches Auto ist stärker, schneller, hat mehr Hubraum? Die Daten dafür sind jetzt da
2. Technik-Lektionen: Turbo, Getriebe, Antrieb
3. Erfolge und Titel
