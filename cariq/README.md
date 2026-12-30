# CARIQ

Autos erkennen lernen: native iPhone-App in Swift und SwiftUI, offline, ohne Konto.

| Dokument | Inhalt |
|---|---|
| [docs/ARCHITEKTUR.md](docs/ARCHITEKTUR.md) | Aufbau, Datenbankschema, Navigation, Abläufe, Gestaltung |
| [docs/PLAN.md](docs/PLAN.md) | Meilensteine, Stand, Risiken, was noch fehlt |

## Bauen und testen

- **Xcode:** `CARIQ.xcodeproj` öffnen, ab Xcode 16, iOS 18 oder neuer.
- **Logik testen, auch unter Linux:** `swift test --package-path Packages/CariqKit`
- **CI:** `.github/workflows/cariq.yml` testet die Logik, baut die App, spielt sie im Simulator durch und legt Screenshots und eine unsignierte IPA ab.

## Aufs iPhone ohne Mac

Unter GitHub → Actions → CARIQ → letzter Lauf liegt `CARIQ-unsigned-ipa`. Die IPA muss vor dem Installieren mit
deiner Apple-ID signiert werden, zum Beispiel mit Sideloadly oder AltStore am PC. Mit einer kostenlosen Apple-ID gilt
die Signatur 7 Tage, danach neu signieren.

## Autos hinzufügen

1. Zeile in `tools/vehicles.py`, Commons-Kategorien in `tools/categories.py`
2. `python3 tools/find_photos.py <Arbeitsordner> <id>` zeichnet einen Kontaktabzug mit Kandidaten
3. Auswahl in `tools/photo_picks.py` eintragen
4. `python3 tools/build_catalog.py <Arbeitsordner>` lädt Fotos und Lizenzangaben, gleicht die Bauzeit ab und schreibt `App/Resources/Catalog`

Am App-Code ändert sich dabei nichts. Voraussetzung: Python 3.10 oder neuer mit Pillow, für Motorsounds dazu ffmpeg.

## Fotos und Motorsounds

Alle Fotos und Motorsounds sind echte Aufnahmen unter freier Lizenz, fast alle von Wikimedia Commons, der BMW M3 von archive.org. Urheber und Lizenz stehen in
`catalog.json`, in der App beim Auto und gesammelt unter Profil → Quellen und Lizenzen. Dieses Repository ist
öffentlich: **Pressefotos oder Bilder aus der Google-Suche gehören hier nicht hinein**, auch wenn die App privat bleibt.
Wer eigene Bilder nutzen will, macht zuerst das Repository privat.
