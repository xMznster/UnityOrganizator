# Architektur

## Ausgangslage im Repository

Das Repository enthält mehrere unabhängige Projekte: die native App Unity Vault (`App/`, `Packages/VaultKit`), Web-Apps
(`web/`) und Werkzeuge. CARIQ liegt deshalb eigenständig unter `cariq/` und teilt keinen Code. Übernommen ist das
bewährte Muster von Unity Vault: SwiftUI-App plus reines Swift-Paket, das auch unter Linux getestet wird.

Nativ statt Web, wie gewünscht: Es gibt bereits eine macOS-CI, die eine IPA liefert, also braucht es keinen eigenen Mac.

## Schichten

```
App/Features/*        SwiftUI-Ansichten, ohne Regeln und ohne Fahrzeugdaten
App/Core/AppModel     einzige Quelle für den Zustand, wendet Regeln an und speichert
App/Core/*            ProgressRepository (SwiftData), PhotoStore, deutsche Bezeichnungen
Packages/CariqKit     Katalog, Fragen, Wiederholung, Fortschritt, Belohnungen: reine Werte und Funktionen
App/Resources/Catalog catalog.json und Fotos, erzeugt von tools/
```

- **Zustand:** `AppModel` ist `@Observable` und kommt über das Environment in die Ansichten. Ein ViewModel pro Bildschirm gibt
  es nicht, weil die Ansichten nur anzeigen, was `CariqKit` berechnet. Kurzlebiges, etwa die aktuelle Frage, bleibt `@State`.
- **Abhängigkeiten** (Katalog, Fotos, Speicher, Uhr) setzt nur `CariqApp.swift` zusammen. Die UI-Tests nutzen einen Speicher im RAM.
- **Speichern** nach jeder Antwort, nicht erst am Rundenende. Je Auto und je Tag eine Zeile, damit ein späterer Sync nur
  Geändertes überträgt. Schlägt das Speichern fehl, zeigt die App das an.
- **Zeit:** `Day` ist ein Kalendertag in der Zeitzone des Nutzers. Zurückgestellte Uhren zahlen keinen Bonus doppelt.

## Datenbankschema

```
Manufacturer 1─n VehicleModel 1─n Generation 1─n Photo
                                  Generation 1─n Powertrain n─1 Engine
```

| Tabelle | Wichtige Felder |
|---|---|
| Manufacturer | Name, Land, Gründung, Logo, Quellen |
| VehicleModel | Hersteller, Name |
| Generation | Baureihe, Bauzeit, Facelift-Jahr, Karosserien, Klasse, Seltenheit, Quellen, Prüfstatus |
| Photo | Datei, Ansicht, vor oder nach Facelift, Urheber, Lizenz, Seite. `Generation.details` sind Ausschnitte daraus, die Bereiche stehen in `tools/details.py`. Felgen fehlen mit Absicht: Sie sind Ausstattung und verraten das Auto nicht |
| Sound | Höchstens eine Aufnahme je Generation: Version, Bauform des Motors, Urheber, Lizenz, Seite. Auswahl und Startsekunde stehen in `tools/sounds.py` |
| Engine | Kennbuchstaben, Familie, Hubraum, Bauform, Zylinder, Kraftstoff, Aufladung |
| Powertrain | Generation, Motor, Bezeichnung, Antrieb, Zeitraum, kW, Nm, 0–100, Spitze, Prüfstatus. Die Quelle steht einmal an der Generation |

Leistung und Drehmoment stehen absichtlich nur in `Powertrain`: Derselbe Motorcode leistet je nach Auto, Baujahr und Markt
Unterschiedliches. PS wird aus kW berechnet.

`tools/engines.py` liest die Motortabellen der deutschen Wikipedia und sucht jede Zeile in der englischen wieder. Steht sie in
beiden gleich, ist der Status `verified`, sonst `partial`. Passen kW und PS einer Zeile nicht zusammen, fällt sie weg. Autos ohne
Tabelle stehen als Liste im Werkzeug; dort muss jeder Wert im Artikeltext vorkommen, sonst wird er nicht übernommen.

Eine Motorfrage wird nur gestellt, wenn der Katalog genau eine richtige Antwort zulässt. Den „2.0 TDI“ im Golf V gab es mit
mehreren Leistungen, also fragt niemand danach. Motor- und Facelift-Wissen zählt getrennt (`engines/…`, `facelift/…`, `details/…`, `specs/…`, `sounds/…`) und
schaltet keine Autos frei.

Bei **Technische Daten** darf keine der falschen Antworten eine Version haben, auf die Leistung und Hubraum ebenfalls passen.
Beim **Motorsound** haben die vier Autos verschiedene Bauformen, erst Profis müssen gleiche unterscheiden. Das Thema startet nur,
wer es selbst wählt: Es taucht weder in gemischten Runden noch in Tagesaufgaben auf.

**Lektionen** stehen als Text in `tools/lessons.py` und landen im Katalog. Zu jeder gehören Ausdrücke, die im Quellartikel vorkommen
müssen; fehlt einer, bricht der Katalogbau ab. So fällt auf, wenn eine Zahl nicht (mehr) belegt ist.

`Catalog` prüft beim Laden Schema-Version, doppelte IDs und fehlende Verknüpfungen. `catalog.json` ist versioniert und kann
später durch eine heruntergeladene Fassung ersetzt werden, der Bildordner ebenso.

**Genauigkeit:** `build_catalog.py` vergleicht jede Bauzeit mit der Infobox der Wikipedia. Nur ein exakter Treffer wird
„abgeglichen“, sonst „teilweise“ oder „nicht geprüft“, und die App zeigt das an. Facelift-Jahr, Karosserien und Klasse sind von Hand
eingetragen. Die Einordnung der Fotos folgt den Commons-Kategorien und einer Sichtprüfung der Kontaktabzüge.

## Navigation und Abläufe

**Werkstatt** (`Progress/Workshop.swift`): Geld kommt nur durch Antworten, nie durch Warten. Ein Auftrag ist eine Runde mit dem Fokus
`.job`; `RoundBuilder` mischt Fragen, die zum Bereich passen. Fortschritt pro Frage zählt dabei wie in jeder anderen Runde.

**Tagesaufgaben und Wochenmissionen** folgen allein aus dem Datum, ohne Server. Ihr Stand wird aus `DayStats` gerechnet, abgeholte
Missionen stehen beim Montag der Woche. **Erfolge** werden nach jeder Runde aus dem Fortschritt abgeleitet und nur mit Datum gespeichert.

Fünf Tabs: Start, Lernen, Garage, Werkstatt, Profil. Eine Lernrunde öffnet sich von überall als Vollbild (`startRound`).

1. **Täglich:** Start → Tagesbonus → Weiterlernen → 8 Fotos → Ergebnis → Aufgabe abholen
2. **Gezielt:** Lernen → Marke → üben, oder Auto → Fotos, Daten, Quelle
3. **Sammeln:** Auto oft genug erkannt → Garage

Fragen: unbekannte Autos beginnen mit der Marke, danach wird die Baureihe gefragt. Falsche Antworten sind möglichst ähnliche
Autos (gleiches Modell, dann Marke, dann Klasse). Wiederholung nach Leitner mit 0, 1, 3, 7, 16 und 35 Tagen; ein Fehler setzt auf 0.

## Belohnungen

Alle Werte stehen in `Rewards.swift`. Richtige Antwort 8 oder 12 XP und 5 Credits, fehlerfreie Runde +30 XP. Level n kostet
100 + 50·(n−1) XP. Die Serie zählt Tage mit Antworten, nicht mit App-Starts. Es gibt keinen Weg, XP ohne Lernen zu bekommen.

## Gestaltung

Dunkle Garage, die Fotos sind das Licht. Flächen in Anthrazit, **ein** Akzent: Selektivgelb, die Farbe alter Rallye- und
Nebelscheinwerfer. Überschriften in der breiten SF Pro, nah am Schriftzug auf einer Heckklappe. Erkennungszeichen ist der
Drehzahlmesser als Level-Anzeige, auch im App-Icon. Farbe trägt sonst nur Bedeutung: richtig, falsch, Seltenheit.

## Web-Version (`web/cariq/`)

- Reines JavaScript ohne Framework und Build-Schritt. `js/core/` enthält die Spielregeln (Gegenstück zu CariqKit, getestet in `web/test/cariq.test.mjs`), `js/views.js` und `js/game.js` die Oberfläche, `js/text.js` die Texte.
- **Regeln stehen doppelt**, in Swift und in JavaScript. Wer Belohnungen, Fragen oder Ziele ändert, ändert beide.
- Katalog, Fotos und Sounds liegen nur einmal im Repository: `web/cariq/catalog` ist ein Verweis auf `cariq/App/Resources/Catalog`, der Workflow `pages.yml` kopiert den Inhalt beim Veröffentlichen.
- Offline: Die App selbst liegt sofort im Speicher, Fotos und Sounds nach dem ersten Ansehen oder über „Alles laden“ im Profil. Wird eine Mediendatei unter gleichem Namen ersetzt, muss `MEDIA` in `sw.js` (und `js/app.js`) hochgezählt werden.
- Soundeffekte erzeugt `js/effects.js` zur Laufzeit mit Web Audio, es gibt dafür keine Dateien. Die native App hat keine.
- Der Fortschritt liegt in `localStorage`. Safari kann ihn löschen, deshalb gibt es Sichern und Laden als Datei.
- Schrift Archivo (SIL OFL 1.1), Symbole Lucide (ISC).
