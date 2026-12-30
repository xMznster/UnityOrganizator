import CariqKit
import SwiftUI

// German names for catalogue values. The package itself stays free of display text.

extension BodyStyle {
    var title: String {
        switch self {
        case .sedan: "Limousine"
        case .wagon: "Kombi"
        case .hatchback: "Schrägheck"
        case .liftback: "Fließheck"
        case .coupe: "Coupé"
        case .convertible: "Cabrio"
        case .suv: "SUV"
        }
    }
}

extension Segment {
    var title: String {
        switch self {
        case .compact: "Kompaktklasse"
        case .midsize: "Mittelklasse"
        case .executive: "Obere Mittelklasse"
        case .sports: "Sportwagen"
        case .muscle: "Muscle Car"
        case .supercar: "Supersportwagen"
        case .suv: "SUV"
        }
    }
}

extension Rarity {
    var title: String {
        switch self {
        case .common: "Gewöhnlich"
        case .uncommon: "Ungewöhnlich"
        case .rare: "Selten"
        case .epic: "Episch"
        case .legendary: "Legendär"
        case .mythic: "Mythisch"
        }
    }

    var color: Color {
        switch self {
        case .common: Color(hex: 0x9AA3AD)
        case .uncommon: Color(hex: 0x6FBF8B)
        case .rare: Color(hex: 0x5B9BE6)
        case .epic: Color(hex: 0xA983E0)
        case .legendary: Color(hex: 0xE8964A)
        case .mythic: Color(hex: 0xE5575C)
        }
    }
}

extension VerificationStatus {
    var title: String {
        switch self {
        case .verified: "Mit Quelle abgeglichen"
        case .partial: "Teilweise abgeglichen"
        case .unverified: "Nicht geprüft"
        }
    }

    var symbol: String {
        switch self {
        case .verified: "checkmark.seal.fill"
        case .partial: "checkmark.seal"
        case .unverified: "questionmark.circle"
        }
    }
}

extension Manufacturer {
    var countryName: String { Locale(identifier: "de_DE").localizedString(forRegionCode: country) ?? country }
}

extension Focus {
    func title(in catalog: Catalog) -> String {
        switch self {
        case .mixed: "Alle Marken"
        case .review: "Wiederholen"
        case .engines: "Motor-Experte"
        case .compare: "Vergleiche"
        case .technology: "Wissensquiz"
        case .lesson(let id): catalog.lesson(id)?.title ?? id
        case .job(let job): job.title
        case .endless: "Endlos"
        case .facelift: "Facelift oder nicht?"
        case .details: "Details erkennen"
        case .specs: "Technische Daten"
        case .sounds: "Motorsound"
        case .manufacturer(let id): catalog.manufacturer(id)?.name ?? id
        }
    }
}

extension Difficulty {
    var title: String {
        switch self {
        case .beginner: "Einsteiger"
        case .advanced: "Kenner"
        case .expert: "Profi"
        }
    }

    var explanation: String {
        switch self {
        case .beginner: "Neue Autos zuerst nach Marke. Die Antworten unterscheiden sich deutlich."
        case .advanced: "Neue Autos zuerst nach Marke. Danach stehen die nächsten Verwandten zur Wahl."
        case .expert: "Immer die genaue Baureihe, ohne Baujahre. Die anderen Themen mischen sich dazu, 50 % mehr XP."
        }
    }
}

extension FuelType {
    var title: String {
        switch self {
        case .petrol: "Benziner"
        case .diesel: "Diesel"
        case .hybrid: "Hybrid"
        case .plugInHybrid: "Plug-in-Hybrid"
        case .electric: "Elektro"
        }
    }
}

extension Drive {
    var title: String {
        switch self {
        case .front: "Vorderrad"
        case .rear: "Hinterrad"
        case .all: "Allrad"
        }
    }
}

extension Engine {
    /// "R4" becomes "Reihenmotor, 4 Zylinder"; V6, VR6 and W16 are names of their own.
    static func layoutTitle(_ layout: String) -> String {
        switch layout.first {
        case "R": "Reihenmotor, \(layout.dropFirst()) Zylinder"
        case "B": "Boxer, \(layout.dropFirst()) Zylinder"
        default: layout
        }
    }
}

extension EngineVariant {
    /// "2015–2018", "seit 2020" or nothing when the source gives no years.
    var years: String? {
        guard let start = powertrain.productionStart else { return nil }
        guard let end = powertrain.productionEnd else { return "seit \(start)" }
        return start == end ? "\(start)" : "\(start)–\(end)"
    }

    /// Everything the questions ask for, in one line.
    var summary: String {
        [powertrain.powerPS.grouped + " PS", engine.displacementCC.map { $0.grouped + " cm³" },
         engine.layout.map(Engine.layoutTitle), engine.codes.isEmpty ? nil : engine.codes.joined(separator: ", ")]
            .compactMap(\.self).joined(separator: " · ")
    }
}

extension Question {
    /// The car, where the question is not about recognising it.
    var context: String? {
        let name = vehicle?.fullName ?? ""
        return switch kind {
        case .manufacturer, .generation, .detail, .specs, .sound, .compare: nil
        case .lesson(let lesson, _): lesson.title
        case .facelift, .strongest: name
        case .engine(_, let variant): name.contains(variant.badge) ? name : "\(name), \(variant.badge)"
        }
    }

    var prompt: String {
        switch kind {
        case .manufacturer: "Von welcher Marke ist es?"
        case .generation: "Welches Auto ist das?"
        case .detail:
            switch photo.view {
            case .grille: "Zu welchem Auto gehört dieser Grill?"
            case .taillight: "Zu welchem Auto gehört diese Rückleuchte?"
            default: "Zu welchem Auto gehört dieser Scheinwerfer?"
            }
        case .specs: "Welches Auto hat diese Daten?"
        case .sound: "Welches Auto klingt so?"
        case .facelift: "Vor oder nach dem Facelift?"
        case .strongest: "Welche Version hat am meisten PS?"
        case .compare(let metric): metric.prompt
        case .lesson(let lesson, let item): lesson.questions[item].prompt
        case .engine(.power, _): "Wie viel PS hat diese Version?"
        case .engine(.displacement, _): "Wie viel Hubraum hat der Motor?"
        case .engine(.code, _): "Welcher Motorcode passt?"
        case .engine(.layout, _): "Wie ist der Motor gebaut?"
        }
    }

    func title(of option: Option) -> String {
        switch kind {
        case .manufacturer, .generation, .detail, .specs, .sound, .strongest, .compare, .lesson, .engine(.code, _): option.title
        case .facelift: option.id == Self.afterFacelift ? "Nach dem Facelift" : "Vor dem Facelift"
        case .engine(.power, _): (Int(option.title)?.grouped ?? option.title) + " PS"
        case .engine(.displacement, _): (Int(option.title)?.grouped ?? option.title) + " cm³"
        case .engine(.layout, _): Engine.layoutTitle(option.title)
        }
    }

    /// Shown below the verdict.
    func explanation(correct: Bool) -> String? {
        switch kind {
        case .manufacturer: correct ? vehicle.map { "\($0.fullName), \($0.years)" } : nil
        case .generation, .detail, .strongest, .compare: nil
        case .specs(let variant): "Die Daten gehören zur Version \(variant.badge)\(variant.years.map { ", \($0)" } ?? "")."
        case .sound(let sound): "Aufgenommen wurde: \(sound.version), \(Engine.layoutTitle(sound.layout))."
        case .lesson(let lesson, let item): lesson.questions[item].explanation
        case .facelift: vehicle?.generation.faceliftYear.map { "Das Facelift kam \($0)." }
        case .engine(_, let variant): variant.summary
        }
    }

    func verdict(correct: Bool) -> String {
        if correct { return "Richtig, +\(xp) XP" }
        if kind.isRecognition, let vehicle { return "Das ist der \(vehicle.fullName), \(vehicle.years)." }
        return "Richtig wäre: \(options.first { $0.id == answerID }.map(title) ?? "")"
    }
}

extension Focus {
    /// One line on what a topic is about; empty for rounds about recognising cars.
    var explanation: String {
        switch self {
        case .engines: "Leistung, Hubraum, Bauform und Motorcode"
        case .compare: "Zwei Autos: Welches ist stärker oder schneller?"
        case .facelift: "Erkenne die Modellpflege am Foto"
        case .details: "Scheinwerfer, Grill und Rückleuchten"
        case .specs: "Leistung, Hubraum und Tempo: Finde das Auto"
        case .sounds: "Erkenne Autos am Klang, mit echten Aufnahmen"
        case .technology: "Fragen aus allen Lektionen"
        case .lesson: "Fragen zu dieser Lektion"
        case .job(let job): job.area.topics
        case .endless: "Fragen aus allem, bis \(Economy.endlessLives) Antworten falsch sind"
        case .mixed, .manufacturer, .review: ""
        }
    }

    var symbol: String {
        switch self {
        case .engines: "engine.combustion"
        case .compare: "arrow.left.and.right"
        case .facelift: "arrow.triangle.2.circlepath"
        case .details: "headlight.high.beam"
        case .specs: "list.bullet.rectangle"
        case .sounds: "speaker.wave.2"
        case .technology, .lesson: "gearshape.2"
        case .job: "wrench.and.screwdriver"
        case .endless: "infinity"
        case .mixed, .manufacturer, .review: "car.side"
        }
    }
}

extension Workshop.Area {
    var title: String { texts.title }
    /// What the jobs of this area ask about.
    var topics: String { texts.topics }
    /// The equipment that comes with a level, 1…5.
    func equipment(at level: Int) -> String? { texts.equipment.indices.contains(level - 1) ? texts.equipment[level - 1] : nil }

    fileprivate var texts: (title: String, topics: String, equipment: [String], jobs: [String]) {
        switch self {
        case .engine: ("Motorenwerkstatt", "Motoren und Aufladung",
                       ["Werkzeugwagen", "Hebebühne", "Motorkran", "Zylinderkopfbank", "Motorenbau"],
                       ["Ölwechsel", "Kühlsystem spülen", "Motorlager tauschen", "Zylinderkopf überholen", "Motor revidieren"])
        case .exhaust: ("Auspuffwerkstatt", "Abgastechnik",
                        ["Schweißgerät", "Rohrbieger", "Abgastester", "WIG-Schweißplatz", "Eigene Anlagen"],
                        ["Auspuff abdichten", "Endschalldämpfer tauschen", "Krümmer erneuern", "Abgasanlage anpassen", "Edelstahlanlage bauen"])
        case .wheels: ("Räder und Fahrwerk", "Fahrwerk, Bremsen, Antrieb",
                       ["Montiermaschine", "Wuchtmaschine", "Achsvermessung", "Bremsenprüfstand", "Fahrwerksabstimmung"],
                       ["Reifen wechseln", "Räder auswuchten", "Achsen vermessen", "Bremsen erneuern", "Sportfahrwerk abstimmen"])
        case .diagnostics: ("Diagnose", "Getriebe, Abgas, Aufladung",
                            ["Lesegerät", "Diagnose-Laptop", "Oszilloskop", "Steuergeräteplatz", "Elektroniklabor"],
                            ["Fehlerspeicher auslesen", "Sensoren prüfen", "Kabelbaum prüfen", "Steuergerät tauschen", "Sporadischen Fehler finden"])
        case .paint: ("Lackiererei", "Generationen und Facelifts",
                      ["Poliermaschine", "Smart-Repair-Platz", "Lackierkabine", "Mischanlage", "Trockenkammer"],
                      ["Kratzer polieren", "Steinschläge ausbessern", "Stoßstange lackieren", "Kotflügel lackieren", "Komplett lackieren"])
        case .testing: ("Testfahrten", "Fahrleistungen und Fahrwerk",
                        ["GPS-Messgerät", "Teststrecke gemietet", "Telemetrie", "Boxengasse", "Eigene Teststrecke"],
                        ["Probefahrt", "Beschleunigung messen", "Bremsweg messen", "Rundenzeit fahren", "Auto für die Rennstrecke abstimmen"])
        case .dyno: ("Leistungsprüfstand", "Motoren und Leistung",
                     ["Rollenprüfstand", "Kühlgebläse", "Allradprüfstand", "Kennfeldplatz", "Klimakammer"],
                     ["Leistung messen", "Drehmoment aufzeichnen", "Leistungsverlust suchen", "Kennfeld abstimmen", "Volllastlauf fahren"])
        }
    }
}

extension Workshop.Job {
    var title: String {
        // A new workshop only has this kind of job; three identical ones side by side would look broken.
        if area == .engine, level == 1 { return ["Ölwechsel", "Luftfilter tauschen", "Motorlauf prüfen"][id % 3] }
        return area.texts.jobs[level - 1]
    }
}

extension Workshop.Obstacle {
    var text: String {
        switch self {
        case .playerLevel(let level): "Ab Level \(level)"
        case .area(let area, let level): "Erst \(area.title) auf Stufe \(level)"
        case .credits(let missing): "Es fehlen \(missing.grouped) Credits"
        }
    }
}

extension Lesson.Category {
    var title: String {
        switch self {
        case .engine: "Motor"
        case .boost: "Aufladung"
        case .exhaust: "Abgas"
        case .gearbox: "Getriebe"
        case .drive: "Antrieb"
        case .chassis: "Fahrwerk und Bremsen"
        case .tuning: "Tuning"
        case .history: "Geschichte"
        case .motorsport: "Motorsport"
        }
    }
}

extension Level {
    private static let titles = ["Fahrschüler", "Autofan", "Schrauber", "Gutachter", "Werksfahrer", "Testpilot", "Chefingenieur", "Legende"]
    var titleName: String { Self.titles[title] }
    var nextTitle: String? { nextTitleLevel.map { "\(Self.titles[title + 1]) ab Level \($0)" } }
}

extension EngineVariant {
    /// Name and figure for a data sheet; what the source does not state is missing.
    var sheet: [(name: String, value: String)] {
        [("Leistung", powertrain.powerPS.grouped + " PS"),
         ("Drehmoment", powertrain.torqueNm.map { $0.grouped + " Nm" }),
         ("Hubraum", engine.displacementCC.map { $0.grouped + " cm³" }),
         ("Motor", engine.layout.map(Engine.layoutTitle)),
         ("0 auf 100", powertrain.zeroToHundred.map { $0.oneDecimal + " s" }),
         ("Spitze", powertrain.topSpeedKmh.map { "\($0) km/h" }),
         ("Antrieb", powertrain.drive?.title)].compactMap { name, value in value.map { (name, $0) } }
    }
}

extension Photo.View {
    var spokenName: String {
        switch self {
        case .front: "Foto des Autos von vorn"
        case .rear: "Foto des Autos von hinten"
        case .headlight: "Nahaufnahme eines Scheinwerfers"
        case .grille: "Nahaufnahme eines Grills"
        case .taillight: "Nahaufnahme einer Rückleuchte"
        case .logo: "Logo"
        case .detail: "Foto zum Thema"
        }
    }
}

extension SpecialGoal {
    func title(in catalog: Catalog) -> String {
        switch self {
        case .lessons(let category): "Schaffe alle Lektionen im Bereich „\(category.title)“"
        case .manufacturer(let id): "Erkenne alle Autos von \(catalog.manufacturer(id)?.name ?? id)"
        case .topic(.details, let goal): "Beantworte \(goal) Detailfragen richtig"
        case .topic(.engines, let goal): "Beantworte \(goal) Motorfragen richtig"
        case .topic(.compare, let goal): "Beantworte \(goal) Vergleiche richtig"
        case .topic(_, let goal): "Beantworte \(goal) Wissensfragen richtig"
        case .endless(let goal): "Schaffe \(goal) richtige Antworten in einer Endlos-Runde"
        case .perfectRounds(let goal): "Schaffe \(goal) fehlerfreie Runden"
        case .streak(let goal): "Lerne \(goal) Tage in Folge"
        case .jobs(let goal): "Erledige \(goal) Aufträge in der Werkstatt"
        }
    }
}

extension Achievement {
    var title: String {
        switch kind {
        case .recognisedCars: "\(goal) Autos erkannt"
        case .garage: goal == 1 ? "Erstes Auto in der Garage" : "\(goal) Autos in der Garage"
        case .legends: goal == 1 ? "Eine Legende in der Garage" : "\(goal) Legenden in der Garage"
        case .completeBrands: goal == 1 ? "Eine Marke komplett erkannt" : "\(goal) Marken komplett erkannt"
        case .correctAnswers: "\(goal.grouped) richtige Antworten"
        case .perfectRounds: goal == 1 ? "Erste fehlerfreie Runde" : "\(goal) fehlerfreie Runden"
        case .streak: "\(goal) Tage in Folge gelernt"
        case .topic(.engines): "\(goal) Motorfragen richtig"
        case .topic(.compare): "\(goal) Vergleiche richtig"
        case .topic(.facelift): "\(goal) Facelifts richtig"
        case .topic(.details): "\(goal) Details richtig"
        case .topic(.specs): "\(goal) Datenblätter richtig"
        case .topic(.sounds): "\(goal) Autos am Klang erkannt"
        case .topic: "\(goal) Fragen richtig"
        case .jobs: goal == 1 ? "Erster Auftrag erledigt" : "\(goal) Aufträge erledigt"
        case .endless: "\(goal) richtig im Endlos-Modus"
        case .workshopLevels: "Werkstatt mit \(goal) Ausbaustufen"
        case .lessons: goal == 1 ? "Erste Lektion geschafft" : "\(goal) Lektionen geschafft"
        }
    }

    var symbol: String {
        switch kind {
        case .recognisedCars: "eye"
        case .garage: "door.garage.closed"
        case .legends: "crown"
        case .completeBrands: "checkmark.seal"
        case .correctAnswers: "scope"
        case .perfectRounds: "seal"
        case .streak: "flame"
        case .topic(let focus): focus.symbol
        case .lessons: "book"
        case .jobs: "key"
        case .endless: "infinity"
        case .workshopLevels: "wrench.and.screwdriver"
        }
    }
}

extension Question.Metric {
    var prompt: String {
        switch self {
        case .power: "Welches hat mehr PS?"
        case .torque: "Welches hat mehr Drehmoment?"
        case .displacement: "Welches hat mehr Hubraum?"
        case .sprint: "Welches ist schneller auf 100?"
        case .topSpeed: "Welches fährt schneller?"
        }
    }

    func text(for variant: EngineVariant) -> String {
        guard let value = value(of: variant) else { return "–" }
        return switch self {
        case .power: "\(Int(value).grouped) PS"
        case .torque: "\(Int(value).grouped) Nm"
        case .displacement: "\(Int(value).grouped) cm³"
        case .sprint: "\(value.oneDecimal) s"
        case .topSpeed: "\(Int(value)) km/h"
        }
    }
}

extension Recommendation.Reason {
    var text: String {
        switch self {
        case .due(let count): count == 1 ? "1 Auto ist fällig" : "\(count) Autos sind fällig"
        case .weak(let accuracy): "Trefferquote \(accuracy.percent)"
        case .untouched: "Noch nicht begonnen"
        case .almostDone(let missing): missing == 1 ? "Noch 1 Auto fehlt" : "Noch \(missing) Autos fehlen"
        }
    }
}

extension WeeklyMission {
    var title: String {
        switch kind {
        case .correctAnswers: "\(goal) Fragen richtig beantworten"
        case .learningDays: "An \(goal) Tagen lernen"
        case .topicRounds: "\(goal) Runden zu Themen wie Wissen, Motoren oder Details"
        case .jobs: "\(goal) Aufträge in der Werkstatt erledigen"
        case .perfectRounds: "\(goal) Runden ohne Fehler"
        }
    }

    var symbol: String {
        switch kind {
        case .correctAnswers: "scope"
        case .learningDays: "calendar"
        case .topicRounds: "gearshape.2"
        case .jobs: "key"
        case .perfectRounds: "seal"
        }
    }

    /// What the play button starts.
    func focus(in workshop: Workshop) -> Focus {
        switch kind {
        case .correctAnswers, .learningDays, .perfectRounds: .mixed
        case .topicRounds: .technology
        case .jobs: workshop.jobs.first.map(Focus.job) ?? .mixed
        }
    }
}

extension DailyChallenge {
    func title(in catalog: Catalog) -> String {
        switch kind {
        case .correctAnswers: "\(goal) Fragen richtig beantworten"
        case .perfectRound: "Eine Runde ohne Fehler"
        case .manufacturerRound(let id): "Eine Runde \(catalog.manufacturer(id)?.name ?? id)"
        case .topicRound(let focus): "Eine Runde „\(focus.title(in: catalog))“"
        }
    }

    var focus: Focus {
        switch kind {
        case .manufacturerRound(let id): .manufacturer(id)
        case .topicRound(let focus): focus
        case .correctAnswers, .perfectRound: .mixed
        }
    }

    var symbol: String {
        switch kind {
        case .correctAnswers: "scope"
        case .perfectRound: "seal"
        case .manufacturerRound: "flag.checkered"
        case .topicRound(let focus): focus.symbol
        }
    }
}

extension Double {
    /// "82 %"
    var percent: String { formatted(.percent.precision(.fractionLength(0)).locale(Locale(identifier: "de_DE"))) }
}

extension Double {
    /// "4,5"
    var oneDecimal: String { formatted(.number.precision(.fractionLength(1)).locale(Locale(identifier: "de_DE"))) }
}

extension Int {
    var grouped: String { formatted(.number.locale(Locale(identifier: "de_DE"))) }
}
