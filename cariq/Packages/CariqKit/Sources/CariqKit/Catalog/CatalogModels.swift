import Foundation

// The automotive database schema. Tables are flat and linked by ID, so entries can be added,
// replaced or shipped remotely without touching the app:
//
//   Manufacturer ← VehicleModel ← Generation ← Powertrain → Engine
//                                      ↑
//                                    Photo

public enum VerificationStatus: String, Codable, Sendable {
    /// Compared with the linked source and found to match.
    case verified
    /// Parts of the entry could be confirmed, `verificationNote` says which.
    case partial
    /// Not confirmed. The UI must label it.
    case unverified
}

public struct SourceReference: Codable, Hashable, Sendable {
    public var title: String
    public var url: URL
    public var retrieved: String

    public init(title: String, url: URL, retrieved: String) {
        self.title = title
        self.url = url
        self.retrieved = retrieved
    }
}

public struct Manufacturer: Codable, Identifiable, Hashable, Sendable {
    public var id: String
    public var name: String
    /// ISO 3166 country code.
    public var country: String
    public var founded: Int
    public var logo: Photo?
    public var sources: [SourceReference]
}

public struct VehicleModel: Codable, Identifiable, Hashable, Sendable {
    public var id: String
    public var manufacturerID: String
    public var name: String
}

public enum BodyStyle: String, Codable, CaseIterable, Sendable {
    case sedan, wagon, hatchback, liftback, coupe, convertible, suv
}

public enum Segment: String, Codable, CaseIterable, Sendable {
    case compact, midsize, executive, sports, muscle, supercar, suv
}

public enum Rarity: String, Codable, CaseIterable, Comparable, Sendable {
    case common, uncommon, rare, epic, legendary, mythic

    public static func < (a: Rarity, b: Rarity) -> Bool {
        allCases.firstIndex(of: a)! < allCases.firstIndex(of: b)!
    }

    /// How often a car has to be recognised before it moves into the garage.
    public var recognitionsToUnlock: Int {
        switch self {
        case .common, .uncommon: 2
        case .rare: 3
        case .epic: 4
        case .legendary: 5
        case .mythic: 6
        }
    }
}

public struct Generation: Codable, Identifiable, Hashable, Sendable {
    public var id: String
    public var modelID: String
    /// Factory code or number, e.g. "B8". Empty when a model had a single generation.
    public var code: String
    public var productionStart: Int
    /// `nil` while the car is still being built.
    public var productionEnd: Int?
    public var faceliftYear: Int?
    public var bodyStyles: [BodyStyle]
    public var segment: Segment
    public var rarity: Rarity
    public var photos: [Photo]
    /// Close-ups cut out of `photos`; they share author, licence and `pageURL` with the whole picture.
    public var details: [Photo]?
    public var sound: Sound?
    public var sources: [SourceReference]
    public var verification: VerificationStatus
    public var verificationNote: String?
    /// Where the powertrains of this car come from. `nil` when none are listed.
    public var engineSource: SourceReference?
}

public struct Photo: Codable, Hashable, Sendable {
    public enum View: String, Codable, Sendable { case front, rear, logo, detail, headlight, grille, taillight }

    /// File name inside the photo folder.
    public var file: String
    public var view: View
    /// Whether the picture shows the facelifted car. `nil`: not determined.
    public var facelift: Bool?
    public var author: String
    public var license: String
    public var licenseURL: URL?
    public var pageURL: URL
}

/// A recording of engine and exhaust.
public struct Sound: Codable, Hashable, Sendable {
    /// File name inside the sound folder.
    public var file: String
    /// The version that was recorded, e.g. "M5".
    public var version: String
    /// Layout of the recorded engine as in `Engine.layout`, e.g. "V10".
    public var layout: String
    public var author: String
    public var license: String
    public var licenseURL: URL?
    public var pageURL: URL
}

public enum FuelType: String, Codable, Sendable {
    case petrol, diesel, electric, hybrid, plugInHybrid
}

public enum Induction: String, Codable, Sendable {
    case naturallyAspirated, turbo, biturbo, supercharged, twincharged, quadTurbo, none
}

public enum Drive: String, Codable, Sendable {
    case front, rear, all
}

/// An engine as a technical object. Output is deliberately missing: it belongs to a `Powertrain`,
/// because the same engine has different figures depending on car and year. Everything the source does not state is `nil`.
public struct Engine: Codable, Identifiable, Hashable, Sendable {
    public var id: String
    public var manufacturerID: String
    /// Engine codes under which the source lists it, e.g. "BKD" or "S54 B32".
    public var codes: [String]
    /// Engine family, e.g. "VW EA888".
    public var family: String?
    public var displacementCC: Int?
    public var cylinders: Int?
    /// Arrangement and cylinder count: R4, V6, VR6, B6 (boxer), W16.
    public var layout: String?
    public var fuel: FuelType
    public var induction: Induction?
}

/// One engine in one car. Figures are the best ones the source gives across bodies and gearboxes.
public struct Powertrain: Codable, Identifiable, Hashable, Sendable {
    public var id: String
    public var generationID: String
    public var engineID: String
    public var badge: String
    /// Driven wheels as standard.
    public var drive: Drive?
    /// `nil` when the source gives no years for this variant.
    public var productionStart: Int?
    public var productionEnd: Int?
    public var powerKW: Int
    public var torqueNm: Int?
    public var zeroToHundred: Double?
    public var topSpeedKmh: Int?
    public var verification: VerificationStatus

    /// Metric horsepower, derived so that kW and PS can never disagree.
    public var powerPS: Int { Int((Double(powerKW) * 1.359_621_6).rounded()) }
}

/// A short text about one piece of technology with questions to go with it.
public struct Lesson: Codable, Identifiable, Hashable, Sendable {
    public enum Category: String, Codable, CaseIterable, Sendable {
        case engine, boost, exhaust, gearbox, drive, chassis, tuning, history, motorsport
    }

    public struct Section: Codable, Hashable, Sendable {
        public var heading: String
        public var text: String
    }

    public struct Item: Codable, Hashable, Sendable {
        public var prompt: String
        public var answer: String
        public var wrong: [String]
        public var explanation: String
    }

    public var id: String
    public var category: Category
    public var title: String
    public var summary: String
    public var sections: [Section]
    /// Progress is stored by position: append new questions, never reorder.
    public var questions: [Item]
    public var photo: Photo
    public var sources: [SourceReference]
}

/// The file format of `catalog.json`.
public struct CatalogFile: Codable, Sendable {
    public static let supportedSchema = 1

    public var schema: Int
    public var version: String
    public var manufacturers: [Manufacturer]
    public var models: [VehicleModel]
    public var generations: [Generation]
    public var engines: [Engine]
    public var powertrains: [Powertrain]
    /// Optional: catalogues from before the lessons have none.
    public var lessons: [Lesson]?
    /// Optional: photos for the workshop by `Workshop.Area`, and "hall" for the whole.
    public var workshop: [String: Photo]?
}
