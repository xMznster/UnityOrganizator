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
        case .manufacturer(let id): catalog.manufacturer(id)?.name ?? id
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

extension DailyChallenge {
    func title(in catalog: Catalog) -> String {
        switch kind {
        case .correctAnswers: "\(goal) Autos richtig erkennen"
        case .perfectRound: "Eine Runde ohne Fehler"
        case .manufacturerRound(let id): "Eine Runde \(catalog.manufacturer(id)?.name ?? id)"
        }
    }

    var focus: Focus {
        if case .manufacturerRound(let id) = kind { .manufacturer(id) } else { .mixed }
    }

    var symbol: String {
        switch kind {
        case .correctAnswers: "scope"
        case .perfectRound: "seal"
        case .manufacturerRound: "flag.checkered"
        }
    }
}

extension Double {
    /// "82 %"
    var percent: String { formatted(.percent.precision(.fractionLength(0)).locale(Locale(identifier: "de_DE"))) }
}

extension Int {
    var grouped: String { formatted(.number.locale(Locale(identifier: "de_DE"))) }
}
