# Plan und Stand

| | Meilenstein | Stand |
|---|---|---|
| 1 | Fundament, Navigation, Designsystem, Startbildschirm | fertig |
| 2 | Fahrzeugdatenbank, Detailseiten, Lernkategorien | begonnen: Schema, Autos mit Fotos, Detailseiten. Es fehlen Motoren und Technik-Lektionen |
| 3 | Quiz-Engine, Fragetypen, Schwierigkeit | begonnen: Marke und Baureihe erkennen, Wiederholung. Es fehlen 7 der 8 Modi und die Stufen |
| 4 | XP, Level, Erfolge, Serie | begonnen: XP, Level, Serie, Tagesaufgaben, Tagesbonus. Es fehlen Erfolge, Titel, Wochenmissionen |
| 5 | Garage | begonnen: Freischalten, Filter. Es fehlen Motordaten und Freischalten über Lernziele |
| 6 | Werkstatt-Tycoon | offen, der Tab sagt das |
| 7 | Feinschliff, Barrierefreiheit, Leistung | laufend |

Aus Meilenstein 2 bis 5 ist so viel vorgezogen, dass auf dem Startbildschirm jeder Knopf wirklich etwas tut.

## Fehlt und wird in der App nicht vorgetäuscht

- **Weltweite Rangliste:** braucht Konten und Server. Bis dahin vergleicht „Diese Woche“ mit den eigenen Wochen.
- **Motordaten:** Tabellen sind da, Daten nicht. Jede Angabe braucht eine Quelle je Baujahr und Markt.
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

1. Motoren und Antriebe für Audi A4 und A5, BMW 3er und Mercedes C-Klasse mit Quellen
2. Frage „Facelift oder nicht?“ (die Fotos sind schon markiert) und „Motor-Experte“
3. Schwierigkeitsstufen
