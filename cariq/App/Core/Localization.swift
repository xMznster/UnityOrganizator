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
        case .facelift: "Facelift oder nicht?"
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
        case .expert: "Immer die genaue Baureihe, ohne Baujahre. Motor- und Facelift-Fragen mischen sich dazu, 50 % mehr XP."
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
        switch kind {
        case .manufacturer, .generation: nil
        case .facelift, .strongest: vehicle.fullName
        case .engine(_, let variant):
            vehicle.fullName.contains(variant.badge) ? vehicle.fullName : "\(vehicle.fullName), \(variant.badge)"
        }
    }

    var prompt: String {
        switch kind {
        case .manufacturer: "Von welcher Marke ist es?"
        case .generation: "Welches Auto ist das?"
        case .facelift: "Vor oder nach dem Facelift?"
        case .strongest: "Welche Version hat am meisten PS?"
        case .engine(.power, _): "Wie viel PS hat diese Version?"
        case .engine(.displacement, _): "Wie viel Hubraum hat der Motor?"
        case .engine(.code, _): "Welcher Motorcode passt?"
        case .engine(.layout, _): "Wie ist der Motor gebaut?"
        }
    }

    func title(of option: Option) -> String {
        switch kind {
        case .manufacturer, .generation, .strongest, .engine(.code, _): option.title
        case .facelift: option.id == Self.afterFacelift ? "Nach dem Facelift" : "Vor dem Facelift"
        case .engine(.power, _): (Int(option.title)?.grouped ?? option.title) + " PS"
        case .engine(.displacement, _): (Int(option.title)?.grouped ?? option.title) + " cm³"
        case .engine(.layout, _): Engine.layoutTitle(option.title)
        }
    }

    /// Shown below the verdict.
    func explanation(correct: Bool) -> String? {
        switch kind {
        case .manufacturer: correct ? "\(vehicle.fullName), \(vehicle.years)" : nil
        case .generation, .strongest: nil
        case .facelift: vehicle.generation.faceliftYear.map { "Das Facelift kam \($0)." }
        case .engine(_, let variant): variant.summary
        }
    }

    func verdict(correct: Bool) -> String {
        if correct { return "Richtig, +\(xp) XP" }
        if kind.isRecognition { return "Das ist der \(vehicle.fullName), \(vehicle.years)." }
        return "Richtig wäre: \(options.first { $0.id == answerID }.map(title) ?? "")"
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
        case .topicRound(let focus): focus == .engines ? "engine.combustion" : "arrow.triangle.2.circlepath"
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
